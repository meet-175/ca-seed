import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileSearch,
  Layers,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import type {
  CaseEngineMode,
  FinalCaseDefinition,
  PersistedFinalAttempt,
} from '../../data/final/types';
import type {
  FirmCareerState,
  SpecializedAuditResult,
} from '../../types/careerHub';
import { FinalCaseEngine } from './FinalCaseEngine';
import { evaluateCaseAttempt, type FinalScoreReport } from './scoring';
import {
  clearSavedAttempt,
  formatElapsedTime,
  loadSavedAttempt,
} from './storage';

const CAMPAIGN_STORAGE_PREFIX = 'ca_campaign_runner_v1_';

const DEFAULT_CAMPAIGN_CAREER_STATE: FirmCareerState = {
  schemaVersion: 1,
  globalAuditRisk: 0,
  standing: 'Clear Standing',
  completedClients: {},
  stats: {},
  rippleHistory: [],
};

export interface CampaignCarryOverFinding {
  id: string;
  stageIndex: number;
  stageId: string;
  stageCode: string;
  stageTitle: string;
  sourceType: 'testing-finding' | 'exhibit-note' | 'debrief-issue' | 'stage-outcome';
  label: string;
  detail: string;
  standardReference?: string;
  recordedAt: string;
}

export interface CampaignStageRecord {
  stageIndex: number;
  stageId: string;
  caseCode: string;
  title: string;
  score: number;
  maxScore: number;
  passed: boolean;
  elapsedSeconds: number;
  rippleDetail: string;
  breakdown?: {
    evidence: number;
    evidenceMax: number;
    calculations: number;
    calculationsMax: number;
    judgement: number;
    judgementMax: number;
    written: number;
    writtenMax: number;
    deductions: number;
  };
  completedAt: string;
}

export interface PersistedCampaignState {
  version: 1;
  campaignId: string;
  activeStageIndex: number;
  maxUnlockedStageIndex: number;
  stageRecords: Record<number, CampaignStageRecord>;
  carryOverFindings: CampaignCarryOverFinding[];
  showingSummary: boolean;
  startedAt: string;
  lastSavedAt: string;
  completedAt?: string;
}

export interface CampaignSummaryResult {
  campaignId: string;
  campaignTitle: string;
  stagesCount: number;
  completedStagesCount: number;
  /** Exact arithmetic mean of stage scores with no minimum score floor. */
  combinedScore: number;
  maxScore: number;
  passedStagesCount: number;
  totalElapsedSeconds: number;
  stageRecords: CampaignStageRecord[];
  carryOverFindings: CampaignCarryOverFinding[];
  completedAt: string;
}

export interface CampaignRunnerProps {
  /** Array of 4 FinalCaseDefinition stages executed sequentially. */
  stages: FinalCaseDefinition[];
  campaignId?: string;
  campaignTitle?: string;
  mode?: CaseEngineMode;
  careerState?: FirmCareerState;
  onStageComplete?: (stageIndex: number, result: SpecializedAuditResult) => void;
  onComplete?: (summary: CampaignSummaryResult) => void;
  onReturnHome?: () => void;
  returnLabel?: string;
}

function resolveCampaignId(
  campaignId: string | undefined,
  stages: FinalCaseDefinition[]
): string {
  if (campaignId && campaignId.trim().length > 0) {
    return campaignId.trim();
  }
  return stages.map((s) => s.id).join('__') || 'default-campaign';
}

function createFreshCampaignState(campaignId: string): PersistedCampaignState {
  const now = new Date().toISOString();
  return {
    version: 1,
    campaignId,
    activeStageIndex: 0,
    maxUnlockedStageIndex: 0,
    stageRecords: {},
    carryOverFindings: [],
    showingSummary: false,
    startedAt: now,
    lastSavedAt: now,
  };
}

function loadCampaignState(
  campaignId: string,
  stageCount: number
): { state: PersistedCampaignState; resumed: boolean; storageAvailable: boolean } {
  const fallback = createFreshCampaignState(campaignId);
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { state: fallback, resumed: false, storageAvailable: false };
    }
    const raw = window.localStorage.getItem(`${CAMPAIGN_STORAGE_PREFIX}${campaignId}`);
    if (!raw) {
      return { state: fallback, resumed: false, storageAvailable: true };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedCampaignState>;
    if (!parsed || parsed.campaignId !== campaignId) {
      return { state: fallback, resumed: false, storageAvailable: true };
    }

    const safeStageCount = Math.max(1, stageCount);
    const activeStageIndex =
      typeof parsed.activeStageIndex === 'number' &&
      parsed.activeStageIndex >= 0 &&
      parsed.activeStageIndex < safeStageCount
        ? parsed.activeStageIndex
        : 0;
    const maxUnlockedStageIndex =
      typeof parsed.maxUnlockedStageIndex === 'number' &&
      parsed.maxUnlockedStageIndex >= activeStageIndex &&
      parsed.maxUnlockedStageIndex < safeStageCount
        ? parsed.maxUnlockedStageIndex
        : activeStageIndex;

    const stageRecords: Record<number, CampaignStageRecord> = {};
    if (parsed.stageRecords && typeof parsed.stageRecords === 'object') {
      for (const [k, rec] of Object.entries(parsed.stageRecords)) {
        const idx = Number(k);
        if (Number.isInteger(idx) && idx >= 0 && idx < safeStageCount && rec) {
          stageRecords[idx] = rec;
        }
      }
    }

    const carryOverFindings = Array.isArray(parsed.carryOverFindings)
      ? parsed.carryOverFindings.filter(
          (item): item is CampaignCarryOverFinding =>
            Boolean(item && typeof item.id === 'string' && typeof item.label === 'string')
        )
      : [];

    const hydrated: PersistedCampaignState = {
      version: 1,
      campaignId,
      activeStageIndex,
      maxUnlockedStageIndex,
      stageRecords,
      carryOverFindings,
      showingSummary: Boolean(parsed.showingSummary),
      startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : fallback.startedAt,
      lastSavedAt: typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : fallback.lastSavedAt,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : undefined,
    };

    const hasProgress =
      hydrated.activeStageIndex > 0 ||
      hydrated.maxUnlockedStageIndex > 0 ||
      Object.keys(hydrated.stageRecords).length > 0 ||
      hydrated.carryOverFindings.length > 0;

    return { state: hydrated, resumed: hasProgress, storageAvailable: true };
  } catch {
    return { state: fallback, resumed: false, storageAvailable: false };
  }
}

function saveCampaignState(state: PersistedCampaignState): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    const payload: PersistedCampaignState = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(
      `${CAMPAIGN_STORAGE_PREFIX}${state.campaignId}`,
      JSON.stringify(payload)
    );
    return true;
  } catch {
    return false;
  }
}

function clearCampaignState(campaignId: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.removeItem(`${CAMPAIGN_STORAGE_PREFIX}${campaignId}`);
  } catch {
    // Ignore storage errors cleanly
  }
}

/**
 * Computes exact unfloored arithmetic average across all stages in the campaign.
 * No artificial score floor is applied.
 */
export function computeCampaignCombinedScore(
  stageRecords: Record<number, CampaignStageRecord>,
  totalStages: number
): number {
  if (totalStages <= 0) return 0;
  let sum = 0;
  for (let i = 0; i < totalStages; i += 1) {
    sum += stageRecords[i]?.score ?? 0;
  }
  return Math.round((sum / totalStages) * 10) / 10;
}

function extractCarryOverFindingsFromStage(
  stage: FinalCaseDefinition,
  stageIndex: number,
  attempt: PersistedFinalAttempt,
  report: FinalScoreReport,
  result: SpecializedAuditResult
): CampaignCarryOverFinding[] {
  const now = new Date().toISOString();
  const findings: CampaignCarryOverFinding[] = [];
  const exhibitMap = new Map(stage.exhibits.map((e) => [e.id, e]));
  const flaggedSet = new Set(attempt.flaggedExhibitIds);
  const sampleSet = new Set(attempt.selectedSampleIds);

  // 1. Testing workbook structured Condition / Criteria / Effect findings
  for (const slot of stage.testingWorkbook?.findingSlots ?? []) {
    const entry = attempt.testingFindings?.[slot.id];
    const cond = entry?.condition?.trim() ?? '';
    const crit = entry?.criteria?.trim() ?? '';
    const eff = entry?.effect?.trim() ?? '';
    if (cond || crit || eff) {
      const parts = [
        cond ? `Condition: ${cond}` : null,
        crit ? `Criteria: ${crit}` : null,
        eff ? `Effect: ${eff}` : null,
      ].filter(Boolean);
      findings.push({
        id: `${stage.id}::finding::${slot.id}`,
        stageIndex,
        stageId: stage.id,
        stageCode: stage.caseCode,
        stageTitle: stage.title,
        sourceType: 'testing-finding',
        label: slot.title,
        detail: parts.join(' | '),
        recordedAt: now,
      });
    }
  }

  // 2. Flagged exhibits with student notes (or key exhibits flagged by student)
  for (const exId of attempt.flaggedExhibitIds) {
    const exhibit = exhibitMap.get(exId);
    if (!exhibit) continue;
    const note = attempt.exhibitNotes?.[exId]?.trim() ?? '';
    if (note || exhibit.isKeyEvidence) {
      findings.push({
        id: `${stage.id}::exhibit::${exId}`,
        stageIndex,
        stageId: stage.id,
        stageCode: stage.caseCode,
        stageTitle: stage.title,
        sourceType: 'exhibit-note',
        label: `${exhibit.code} — ${exhibit.title}`,
        detail: note
          ? `Student Note: ${note}`
          : exhibit.summary,
        recordedAt: now,
      });
    }
  }

  // 3. Debrief issues tracked by the stage (flagging whether uncovered)
  for (const issue of stage.debriefIssues ?? []) {
    const decisionHit = (issue.detectionDecisionIds ?? []).some((id) =>
      report.judgement.items.some((item) => item.question.id === id && item.optionCorrect)
    );
    const calcHit = (issue.detectionCalculationIds ?? []).some((id) =>
      report.calculations.items.some((item) => item.question.id === id && item.isWithinTolerance)
    );
    const requiredExhibits = issue.detectionRequiredExhibitIds ?? [];
    const exhibitHit =
      requiredExhibits.length > 0 && requiredExhibits.every((id) => flaggedSet.has(id));
    const sampleHit = (issue.detectionSampleIds ?? []).some((id) => sampleSet.has(id));

    if (decisionHit || calcHit || exhibitHit || sampleHit) {
      findings.push({
        id: `${stage.id}::issue::${issue.id}`,
        stageIndex,
        stageId: stage.id,
        stageCode: stage.caseCode,
        stageTitle: stage.title,
        sourceType: 'debrief-issue',
        label: issue.title,
        detail: issue.summary,
        standardReference: issue.standardReference,
        recordedAt: now,
      });
    }
  }

  // 4. Fallback stage outcome summary if no granular items were flagged/recorded
  if (findings.length === 0) {
    findings.push({
      id: `${stage.id}::outcome`,
      stageIndex,
      stageId: stage.id,
      stageCode: stage.caseCode,
      stageTitle: stage.title,
      sourceType: 'stage-outcome',
      label: `${stage.caseCode} Stage Outcome (${result.score}/100)`,
      detail: result.rippleDetail,
      recordedAt: now,
    });
  }

  return findings;
}

export const CampaignRunner: React.FC<CampaignRunnerProps> = ({
  stages,
  campaignId: campaignIdProp,
  campaignTitle = '4-Stage Statutory Audit Campaign',
  mode: modeOverride,
  careerState,
  onStageComplete,
  onComplete,
  onReturnHome,
  returnLabel = 'Back to Hub',
}) => {
  const resolvedCampaignId = useMemo(
    () => resolveCampaignId(campaignIdProp, stages),
    [campaignIdProp, stages]
  );

  const initialLoad = useMemo(
    () => loadCampaignState(resolvedCampaignId, stages.length),
    [resolvedCampaignId, stages.length]
  );

  const [campaign, setCampaign] = useState<PersistedCampaignState>(initialLoad.state);
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(initialLoad.resumed);
  const [storageWarning, setStorageWarning] = useState<boolean>(!initialLoad.storageAvailable);
  const [carryOverOpen, setCarryOverOpen] = useState<boolean>(false);

  // Sync if campaignId or stages prop changes
  useEffect(() => {
    if (campaign.campaignId === resolvedCampaignId) return;
    const loaded = loadCampaignState(resolvedCampaignId, stages.length);
    setCampaign(loaded.state);
    setShowResumeBanner(loaded.resumed);
    setStorageWarning(!loaded.storageAvailable);
    setCarryOverOpen(false);
  }, [campaign.campaignId, resolvedCampaignId, stages.length]);

  // Persist campaign state to localStorage via try/catch helper
  useEffect(() => {
    const ok = saveCampaignState(campaign);
    if (!ok) {
      setStorageWarning(true);
    }
  }, [campaign]);

  const effectiveCareerState = careerState ?? DEFAULT_CAMPAIGN_CAREER_STATE;
  const activeStage = stages[campaign.activeStageIndex] ?? stages[0];

  const completedStagesCount = useMemo(
    () => stages.filter((_, idx) => Boolean(campaign.stageRecords[idx])).length,
    [stages, campaign.stageRecords]
  );

  const allStagesCompleted =
    stages.length > 0 && completedStagesCount === stages.length;

  const combinedScore = useMemo(
    () => computeCampaignCombinedScore(campaign.stageRecords, stages.length),
    [campaign.stageRecords, stages.length]
  );

  const priorFindings = useMemo(
    () =>
      campaign.carryOverFindings.filter(
        (f) => f.stageIndex < campaign.activeStageIndex
      ),
    [campaign.carryOverFindings, campaign.activeStageIndex]
  );

  const activeStageRecord = campaign.stageRecords[campaign.activeStageIndex];

  const buildSummary = useCallback(
    (
      recordsMap: Record<number, CampaignStageRecord>,
      findingsList: CampaignCarryOverFinding[],
      completedAtIso: string
    ): CampaignSummaryResult => {
      const orderedRecords = stages
        .map((_, idx) => recordsMap[idx])
        .filter((rec): rec is CampaignStageRecord => Boolean(rec));
      const totalElapsedSeconds = orderedRecords.reduce(
        (sum, r) => sum + r.elapsedSeconds,
        0
      );
      const passedStagesCount = orderedRecords.filter((r) => r.passed).length;
      return {
        campaignId: resolvedCampaignId,
        campaignTitle,
        stagesCount: stages.length,
        completedStagesCount: orderedRecords.length,
        combinedScore: computeCampaignCombinedScore(recordsMap, stages.length),
        maxScore: 100,
        passedStagesCount,
        totalElapsedSeconds,
        stageRecords: orderedRecords,
        carryOverFindings: findingsList,
        completedAt: completedAtIso,
      };
    },
    [stages, resolvedCampaignId, campaignTitle]
  );

  const handleStageEngineComplete = useCallback(
    (result: SpecializedAuditResult) => {
      if (!activeStage) return;
      const stageIdx = campaign.activeStageIndex;
      const stageMode = modeOverride ?? activeStage.mode ?? 'final';
      const loadedAttempt = loadSavedAttempt(activeStage, stageMode);
      const report = evaluateCaseAttempt(activeStage, loadedAttempt.attempt, stageMode);

      const newRecord: CampaignStageRecord = {
        stageIndex: stageIdx,
        stageId: activeStage.id,
        caseCode: activeStage.caseCode,
        title: activeStage.title,
        score: result.score,
        maxScore: result.maxScore,
        passed: result.passed,
        elapsedSeconds: loadedAttempt.attempt.elapsedSeconds,
        rippleDetail: result.rippleDetail,
        breakdown: {
          evidence: report.evidence.score,
          evidenceMax: report.evidence.maxScore,
          calculations: report.calculations.score,
          calculationsMax: report.calculations.maxScore,
          judgement: report.judgement.score,
          judgementMax: report.judgement.maxScore,
          written: report.written.score,
          writtenMax: report.written.maxScore,
          deductions: report.deductions.totalDeduction,
        },
        completedAt: result.completedAt,
      };

      const extractedFindings = extractCarryOverFindingsFromStage(
        activeStage,
        stageIdx,
        loadedAttempt.attempt,
        report,
        result
      );

      let nextSummary: CampaignSummaryResult | null = null;

      setCampaign((prev) => {
        const nextRecords: Record<number, CampaignStageRecord> = {
          ...prev.stageRecords,
          [stageIdx]: newRecord,
        };
        const preservedOtherStages = prev.carryOverFindings.filter(
          (f) => f.stageIndex !== stageIdx
        );
        const nextFindings = [...preservedOtherStages, ...extractedFindings];
        const nextUnlocked = Math.min(
          stages.length - 1,
          Math.max(prev.maxUnlockedStageIndex, stageIdx + 1)
        );
        const isNowAllComplete =
          stages.length > 0 &&
          stages.every((_, idx) => Boolean(nextRecords[idx]));
        const completedAtIso =
          isNowAllComplete && !prev.completedAt
            ? new Date().toISOString()
            : prev.completedAt;

        if (isNowAllComplete && completedAtIso) {
          nextSummary = buildSummary(nextRecords, nextFindings, completedAtIso);
        }

        return {
          ...prev,
          maxUnlockedStageIndex: nextUnlocked,
          stageRecords: nextRecords,
          carryOverFindings: nextFindings,
          completedAt: completedAtIso,
        };
      });

      onStageComplete?.(stageIdx, result);
      if (nextSummary) {
        onComplete?.(nextSummary);
      }
    },
    [
      activeStage,
      campaign.activeStageIndex,
      modeOverride,
      stages,
      buildSummary,
      onStageComplete,
      onComplete,
    ]
  );

  const handleSelectStage = (idx: number) => {
    if (idx < 0 || idx >= stages.length) return;
    if (idx > campaign.maxUnlockedStageIndex) return;
    setCampaign((prev) => ({
      ...prev,
      activeStageIndex: idx,
      showingSummary: false,
    }));
  };

  const handleAdvanceToNextStage = () => {
    const nextIdx = campaign.activeStageIndex + 1;
    if (nextIdx < stages.length) {
      setCampaign((prev) => ({
        ...prev,
        activeStageIndex: nextIdx,
        maxUnlockedStageIndex: Math.max(prev.maxUnlockedStageIndex, nextIdx),
        showingSummary: false,
      }));
    } else if (allStagesCompleted) {
      setCampaign((prev) => ({
        ...prev,
        showingSummary: true,
      }));
    }
  };

  const handleOpenSummary = () => {
    if (!allStagesCompleted) return;
    setCampaign((prev) => ({
      ...prev,
      showingSummary: true,
    }));
  };

  const handleRestartCampaign = () => {
    for (const stage of stages) {
      const stageMode = modeOverride ?? stage.mode ?? 'final';
      clearSavedAttempt(stage.id, stageMode);
    }
    clearCampaignState(resolvedCampaignId);
    const fresh = createFreshCampaignState(resolvedCampaignId);
    setCampaign(fresh);
    setShowResumeBanner(false);
    setCarryOverOpen(false);
  };

  if (stages.length === 0 || !activeStage) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-xl border border-slate-800 bg-slate-900 p-6 text-center space-y-3">
          <h2 className="text-lg font-semibold text-white">No Campaign Stages Loaded</h2>
          <p className="text-xs text-slate-400">
            Provide up to 4 FinalCaseDefinition stages to start this campaign.
          </p>
          {onReturnHome && (
            <button
              type="button"
              onClick={onReturnHome}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-sky-400 text-slate-950 hover:bg-sky-300 cursor-pointer"
            >
              {returnLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  const totalElapsedSeconds = stages.reduce(
    (sum, _, idx) => sum + (campaign.stageRecords[idx]?.elapsedSeconds ?? 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* Persistent 4-Stage Campaign Tracker Bar */}
      <div className="border-b border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{campaignTitle}</span>
              </span>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <span className="text-xs font-mono text-slate-300 tabular-nums">
                {completedStagesCount}/{stages.length} Stages Completed
              </span>
              {completedStagesCount > 0 && (
                <>
                  <span aria-hidden="true" className="text-slate-700">·</span>
                  <span className="text-xs font-mono text-emerald-300 tabular-nums">
                    Combined Avg (No Floor): {combinedScore.toFixed(1)}/100
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {priorFindings.length > 0 && !campaign.showingSummary && (
                <button
                  type="button"
                  onClick={() => setCarryOverOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-amber-500/40 bg-amber-950/30 text-amber-200 hover:bg-amber-950/50 cursor-pointer transition-colors"
                >
                  <FileSearch className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                  <span>
                    Carry-Over Findings ({priorFindings.length})
                  </span>
                  {carryOverOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              )}

              {allStagesCompleted && (
                <button
                  type="button"
                  onClick={handleOpenSummary}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                    campaign.showingSummary
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-emerald-500/50 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/40'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Campaign Summary</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleRestartCampaign}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reset Campaign</span>
              </button>
            </div>
          </div>

          {/* 4-Stage Stepper Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {stages.map((stage, idx) => {
              const rec = campaign.stageRecords[idx];
              const isUnlocked = idx <= campaign.maxUnlockedStageIndex;
              const isActive = !campaign.showingSummary && idx === campaign.activeStageIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => handleSelectStage(idx)}
                  className={`text-left px-3 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                    isActive
                      ? 'border-sky-400 bg-sky-950/40 text-white'
                      : rec
                        ? 'border-emerald-500/40 bg-emerald-950/20 text-slate-200 hover:bg-emerald-950/35 cursor-pointer'
                        : isUnlocked
                          ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 cursor-pointer'
                          : 'border-slate-800/80 bg-slate-900/40 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono">
                      <span className="text-sky-300 font-semibold">
                        Stage {idx + 1}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="truncate text-slate-400">{stage.caseCode}</span>
                    </div>
                    <div className="text-xs font-semibold truncate">{stage.title}</div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5 text-xs font-mono tabular-nums">
                    {rec ? (
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                          rec.passed
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                        {rec.score}
                      </span>
                    ) : isUnlocked ? (
                      <Play className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Resume & Storage Notices */}
          {showResumeBanner && (
            <div className="px-3.5 py-2 rounded-lg border border-sky-500/35 bg-sky-950/25 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-sky-100">
                Resumed saved campaign progress at{' '}
                <strong>
                  Stage {campaign.activeStageIndex + 1} of {stages.length}
                </strong>{' '}
                ({completedStagesCount} stage{completedStagesCount === 1 ? '' : 's'} scored).
              </span>
              <button
                type="button"
                onClick={() => setShowResumeBanner(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {storageWarning && (
            <div className="px-3.5 py-2 rounded-lg border border-amber-500/35 bg-amber-950/20 text-xs text-amber-200">
              Browser localStorage is unavailable; campaign progress stays active for this tab session only.
            </div>
          )}

          {/* Carry-Over Findings Drawer for Subsequent Stages */}
          {carryOverOpen && priorFindings.length > 0 && !campaign.showingSummary && (
            <div className="p-4 rounded-xl border border-amber-500/35 bg-slate-900 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-amber-200 flex items-center gap-2">
                    <BookmarkCheck className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>Carried-Over Findings from Earlier Stages</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Evidence notes, Condition/Criteria/Effect findings, and confirmed issues logged in prior stages.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCarryOverOpen(false)}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {priorFindings.map((finding) => (
                  <div
                    key={finding.id}
                    className="p-3 rounded-lg border border-slate-800 bg-slate-950/80 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-sky-300 font-semibold">
                        Stage {finding.stageIndex + 1} · {finding.stageCode}
                      </span>
                      {finding.standardReference && (
                        <span className="text-amber-300">{finding.standardReference}</span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-white">{finding.label}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{finding.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Post-Stage Advance Banner */}
          {!campaign.showingSummary && activeStageRecord && (
            <div className="px-4 py-2.5 rounded-lg border border-emerald-500/45 bg-emerald-950/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-xs text-emerald-100">
                <strong>
                  Stage {campaign.activeStageIndex + 1} Completed ({activeStageRecord.score}/100)
                </strong>
                {' · '}
                {campaign.activeStageIndex + 1 < stages.length
                  ? 'Review your Debrief below or continue to the next stage with your findings carried forward.'
                  : 'All campaign stages are complete. Open the Final Campaign Summary to review your combined score.'}
              </div>
              <button
                type="button"
                onClick={
                  campaign.activeStageIndex + 1 < stages.length
                    ? handleAdvanceToNextStage
                    : handleOpenSummary
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-emerald-400 text-slate-950 hover:bg-emerald-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {campaign.activeStageIndex + 1 < stages.length
                    ? `Proceed to Stage ${campaign.activeStageIndex + 2}`
                    : 'View Campaign Summary'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Body: Either Final Campaign Summary or Active Stage inside FinalCaseEngine */}
      {campaign.showingSummary && allStagesCompleted ? (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          {/* Summary Hero */}
          <section className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <Award className="w-9 h-9 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <div className="text-xs font-mono text-emerald-300 uppercase tracking-wider">
                  Campaign Complete · {stages.length} Stages Evaluated
                </div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-white">
                  {campaignTitle} — Final Summary
                </h1>
                <p className="text-xs text-slate-300">
                  Combined score is computed strictly as the arithmetic average of all {stages.length} stage scores with no minimum score floor.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <div className="text-right">
                <div className="text-xs font-mono text-slate-400">Combined Average</div>
                <div className="text-3xl font-bold font-mono tabular-nums text-white">
                  {combinedScore.toFixed(1)}
                  <span className="text-base font-normal text-slate-400">/100</span>
                </div>
              </div>
              <div className="text-right border-l border-slate-700 pl-6">
                <div className="text-xs font-mono text-slate-400">Total Time</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-slate-200 inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-400" aria-hidden="true" />
                  <span>{formatElapsedTime(totalElapsedSeconds)}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Per-Stage Score Cards */}
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sky-400" aria-hidden="true" />
              <span>Stage-by-Stage Performance Breakdown</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stages.map((stage, idx) => {
                const rec = campaign.stageRecords[idx];
                if (!rec) return null;
                return (
                  <div
                    key={stage.id}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono text-sky-300">
                          Stage {idx + 1} · {stage.caseCode}
                        </div>
                        <h3 className="text-sm font-semibold text-white">{stage.title}</h3>
                        <p className="text-xs text-slate-400">{stage.briefing.clientName}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`text-xl font-bold font-mono tabular-nums ${
                            rec.passed ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {rec.score}/100
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          {rec.passed ? 'Passed' : 'Below 50'} · {formatElapsedTime(rec.elapsedSeconds)}
                        </div>
                      </div>
                    </div>

                    {rec.breakdown && (
                      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-800 text-center text-[11px] font-mono tabular-nums">
                        <div className="p-1.5 rounded bg-slate-950">
                          <div className="text-slate-400">Evidence</div>
                          <div className="text-slate-100 font-semibold">
                            {rec.breakdown.evidence}/{rec.breakdown.evidenceMax}
                          </div>
                        </div>
                        <div className="p-1.5 rounded bg-slate-950">
                          <div className="text-slate-400">Calc</div>
                          <div className="text-slate-100 font-semibold">
                            {rec.breakdown.calculations}/{rec.breakdown.calculationsMax}
                          </div>
                        </div>
                        <div className="p-1.5 rounded bg-slate-950">
                          <div className="text-slate-400">Judgement</div>
                          <div className="text-slate-100 font-semibold">
                            {rec.breakdown.judgement}/{rec.breakdown.judgementMax}
                          </div>
                        </div>
                        <div className="p-1.5 rounded bg-slate-950">
                          <div className="text-slate-400">Written</div>
                          <div className="text-slate-100 font-semibold">
                            {rec.breakdown.written}/{rec.breakdown.writtenMax}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleSelectStage(idx)}
                        className="text-xs font-semibold text-sky-400 hover:text-sky-300 cursor-pointer"
                      >
                        Review Stage Debrief →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Cumulative Carry-Over Findings Trail */}
          <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <BookmarkCheck className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Cumulative Campaign Findings Ledger ({campaign.carryOverFindings.length})</span>
              </h2>
            </div>
            {campaign.carryOverFindings.length === 0 ? (
              <p className="text-xs text-slate-400">No findings carried over.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {campaign.carryOverFindings.map((finding) => (
                  <div
                    key={finding.id}
                    className="p-3.5 rounded-lg border border-slate-800 bg-slate-950 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-sky-300 font-semibold">
                        Stage {finding.stageIndex + 1} · {finding.stageCode}
                      </span>
                      {finding.standardReference && (
                        <span className="text-amber-300">{finding.standardReference}</span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-white">{finding.label}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{finding.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Summary Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartCampaign}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay Campaign</span>
            </button>
            {onReturnHome && (
              <button
                type="button"
                onClick={onReturnHome}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-md bg-sky-400 text-slate-950 hover:bg-sky-300 cursor-pointer"
              >
                <span>{returnLabel}</span>
              </button>
            )}
          </div>
        </main>
      ) : (
        <div className="flex-1">
          <FinalCaseEngine
            key={activeStage.id}
            caseData={activeStage}
            mode={modeOverride ?? activeStage.mode ?? 'final'}
            careerState={effectiveCareerState}
            onComplete={handleStageEngineComplete}
            onReturnHome={onReturnHome ?? handleRestartCampaign}
            returnLabel={returnLabel}
          />
        </div>
      )}
    </div>
  );
};

export default CampaignRunner;
