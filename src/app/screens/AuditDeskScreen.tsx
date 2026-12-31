/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, ReactNode, Suspense, useEffect, useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import ChunkErrorBoundary from '../../components/ChunkErrorBoundary';
import { ClientInbox } from '../../components/ClientInbox';
import { DeskMetersBar } from '../../components/DeskMetersBar';
import { SeniorGuideBar } from '../../components/SeniorGuideBar';
import {
  InteractiveGuideOverlay,
  isGuideCompleted,
  resetGuideCompleted,
  type GuideStep,
} from '../../components/InteractiveGuideOverlay';
import { RulesScoringModal } from '../../components/RulesScoringModal';
import { CaGameId, getGameById } from '../../data/caGamesCatalog';
import {
  advanceAuditDeskVariant,
  advanceSa501Variant,
  advanceSa505Variant,
  advanceSa550Variant,
  clearExtendedAttemptForGameId,
  resolveAuditDeskVariant,
  resolveSa501Variant,
  resolveSa505Variant,
  resolveSa550Variant,
  type VariantIndex,
} from '../extendedStorage';
import {
  BANK_STATEMENT_ROWS,
  createInitialDeskState,
  WP_DOCUMENTS_BY_TASK,
  WP_ORDER,
} from '../../data/deskData';
import {
  DeskDocument,
  DeskGameState,
  DeskTab,
  JudgmentMemoState,
  QueryRecipient,
  QueryTone,
  TimeTokenLogEntry,
  WpId,
} from '../../types/desk';
import {
  evaluateRedraftSubstance,
  reviewWorkingPaper,
} from '../../utils/deskReviewer';
import {
  buildFreshGameState,
  listSavedGames,
  SavedGameSlot,
  saveGameToSlot,
  upsertAutosave,
} from '../../utils/saveManager';
import { getSeniorGuidance } from '../../utils/seniorGuide';

const AuditFilePanel = lazy(() =>
  import('../../components/AuditFilePanel').then((m) => ({
    default: m.AuditFilePanel,
  }))
);
const DeskEndScreen = lazy(() =>
  import('../../components/DeskEndScreen').then((m) => ({
    default: m.DeskEndScreen,
  }))
);
const DeskTeamView = lazy(() =>
  import('../../components/DeskTeamView').then((m) => ({
    default: m.DeskTeamView,
  }))
);
const DocumentInspector = lazy(() =>
  import('../../components/DocumentInspector').then((m) => ({
    default: m.DocumentInspector,
  }))
);
const HowToPlayModal = lazy(() =>
  import('../../components/HowToPlayModal').then((m) => ({
    default: m.HowToPlayModal,
  }))
);
const QueryBar = lazy(() =>
  import('../../components/QueryBar').then((m) => ({
    default: m.QueryBar,
  }))
);
const WorkingPaperSheet = lazy(() =>
  import('../../components/WorkingPaperSheet').then((m) => ({
    default: m.WorkingPaperSheet,
  }))
);
const AuditDeskExtendedPanel = lazy(() =>
  import('../../components/AuditDeskExtendedPanel').then((m) => ({
    default: m.AuditDeskExtendedPanel,
  }))
);
const Sa210ExtendedPanel = lazy(() =>
  import('../../components/Sa210ExtendedPanel').then((m) => ({
    default: m.Sa210ExtendedPanel,
  }))
);
const Sa230ExtendedPanel = lazy(() =>
  import('../../components/Sa230ExtendedPanel').then((m) => ({
    default: m.Sa230ExtendedPanel,
  }))
);
const PlanningExtendedPanel = lazy(() =>
  import('../../components/PlanningExtendedPanel').then((m) => ({
    default: m.PlanningExtendedPanel,
  }))
);
const Sa505ExtendedPanel = lazy(() =>
  import('../../components/Sa505ExtendedPanel').then((m) => ({
    default: m.Sa505ExtendedPanel,
  }))
);
const Sa501ExtendedPanel = lazy(() =>
  import('../../components/Sa501ExtendedPanel').then((m) => ({
    default: m.Sa501ExtendedPanel,
  }))
);
const Sa550ExtendedPanel = lazy(() =>
  import('../../components/Sa550ExtendedPanel').then((m) => ({
    default: m.Sa550ExtendedPanel,
  }))
);
const Sa570ExtendedPanel = lazy(() =>
  import('../../components/Sa570ExtendedPanel').then((m) => ({
    default: m.Sa570ExtendedPanel,
  }))
);
const Sa450ExtendedPanel = lazy(() =>
  import('../../components/Sa450ExtendedPanel').then((m) => ({
    default: m.Sa450ExtendedPanel,
  }))
);
const Sa560ExtendedPanel = lazy(() =>
  import('../../components/Sa560ExtendedPanel').then((m) => ({
    default: m.Sa560ExtendedPanel,
  }))
);
const Sa580ExtendedPanel = lazy(() =>
  import('../../components/Sa580ExtendedPanel').then((m) => ({
    default: m.Sa580ExtendedPanel,
  }))
);
const Sa700ExtendedPanel = lazy(() =>
  import('../../components/Sa700ExtendedPanel').then((m) => ({
    default: m.Sa700ExtendedPanel,
  }))
);
const WarRoomExtendedPanel = lazy(() =>
  import('../../components/WarRoomExtendedPanel').then((m) => ({
    default: m.WarRoomExtendedPanel,
  }))
);

export type DeskLaunchRequest =
  | {
      mode: 'new';
      gameId: CaGameId;
      slotName: string;
      practiceMode: boolean;
      sessionKey: number;
    }
  | {
      mode: 'load';
      slot: SavedGameSlot;
      sessionKey: number;
    };

export interface AuditDeskScreenProps {
  launchRequest: DeskLaunchRequest | null;
  storageWarningBanner: ReactNode;
  onReturnHome: () => void;
  onExportBackup: () => void;
  onSavedGamesChange: (slots: SavedGameSlot[]) => void;
}

interface InitialDeskSession {
  gameId: CaGameId;
  slotId: string | null;
  slotName: string;
  state: DeskGameState;
  tab: DeskTab;
  notice: string;
  auditDeskVariantIndex: VariantIndex;
  sa505VariantIndex: VariantIndex;
  sa501VariantIndex: VariantIndex;
  sa550VariantIndex: VariantIndex;
}

const initializedLaunchSessions = new Map<number, InitialDeskSession>();

function initDeskSession(launchRequest: DeskLaunchRequest | null): InitialDeskSession {
  if (launchRequest?.mode === 'new') {
    const cached = initializedLaunchSessions.get(launchRequest.sessionKey);
    if (cached) return cached;
    const { gameId, slotName, practiceMode } = launchRequest;
    const game = getGameById(gameId);
    const freshState = buildFreshGameState(gameId, { practiceMode });
    const { slot } = saveGameToSlot({
      slotName,
      isAutosave: false,
      gameId,
      gameTitle: game.title,
      state: freshState,
    });
    const auditDeskVariantIndex =
      gameId === 'audit-desk-full'
        ? advanceAuditDeskVariant(slot.id)
        : resolveAuditDeskVariant(slot.id);
    const sa505VariantIndex =
      gameId === 'audit-desk-sa505'
        ? advanceSa505Variant(slot.id)
        : resolveSa505Variant(slot.id);
    const sa501VariantIndex =
      gameId === 'audit-desk-sa501'
        ? advanceSa501Variant(slot.id)
        : resolveSa501Variant(slot.id);
    const sa550VariantIndex =
      gameId === 'audit-desk-sa550'
        ? advanceSa550Variant(slot.id)
        : resolveSa550Variant(slot.id);
    const session: InitialDeskSession = {
      gameId,
      slotId: slot.id,
      slotName: slot.slotName,
      state: freshState,
      tab: 'desk',
      notice: practiceMode
        ? `Started "${slot.slotName}" in Open-Binder Practice Mode — all 19 Working Papers unlocked.`
        : `Started "${slot.slotName}" · Day 0 SA 210 Precondition files arrived in your Client Inbox.`,
      auditDeskVariantIndex,
      sa505VariantIndex,
      sa501VariantIndex,
      sa550VariantIndex,
    };
    initializedLaunchSessions.set(launchRequest.sessionKey, session);
    return session;
  }

  if (launchRequest?.mode === 'load') {
    const { slot } = launchRequest;
    const slotKey = slot.isAutosave ? 'autosave' : slot.id;
    return {
      gameId: slot.gameId,
      slotId: slot.isAutosave ? null : slot.id,
      slotName: slot.slotName,
      state: slot.state,
      tab:
        slot.phase === 'won' ||
        slot.phase === 'failed' ||
        slot.phase === 'declined-gate'
          ? 'summary'
          : 'desk',
      notice: `Resumed "${slot.slotName}" · ${slot.activeWpId} (${slot.activeWpStandard}), Day ${slot.auditDay}.`,
      auditDeskVariantIndex: resolveAuditDeskVariant(slotKey),
      sa505VariantIndex: resolveSa505Variant(slotKey),
      sa501VariantIndex: resolveSa501Variant(slotKey),
      sa550VariantIndex: resolveSa550Variant(slotKey),
    };
  }

  const initialSaves = listSavedGames();
  const firstSlot = initialSaves[0];
  const slotKey =
    firstSlot && !firstSlot.isAutosave ? firstSlot.id : 'autosave';
  return {
    gameId: firstSlot?.gameId ?? 'audit-desk-full',
    slotId: firstSlot && !firstSlot.isAutosave ? firstSlot.id : null,
    slotName: firstSlot?.slotName ?? 'Kaveri Audit — File 1',
    state: firstSlot?.state ?? createInitialDeskState(),
    tab: 'desk',
    notice:
      'Day 0 · SA 210 “The Engagement Gate” — complete WP-00A (Precondition Assessment) before drafting the Engagement Letter.',
    auditDeskVariantIndex: resolveAuditDeskVariant(slotKey),
    sa505VariantIndex: resolveSa505Variant(slotKey),
    sa501VariantIndex: resolveSa501Variant(slotKey),
    sa550VariantIndex: resolveSa550Variant(slotKey),
  };
}

function appendProcedureLine(existing: string, line: string): string {
  if (existing.includes(line)) return existing;
  return existing.trim() ? `${existing.trim()}\n• ${line}` : `• ${line}`;
}

export function AuditDeskScreen({
  launchRequest,
  storageWarningBanner,
  onReturnHome,
  onExportBackup,
  onSavedGamesChange,
}: AuditDeskScreenProps) {
  const [initialSession] = useState<InitialDeskSession>(() =>
    initDeskSession(launchRequest)
  );
  const [activeGameId] = useState<CaGameId>(initialSession.gameId);
  const [activeSlotId, setActiveSlotId] = useState<string | null>(
    initialSession.slotId
  );
  const [activeSlotName, setActiveSlotName] = useState<string>(
    initialSession.slotName
  );
  const [state, setState] = useState<DeskGameState>(initialSession.state);
  const [activeTab, setActiveTab] = useState<DeskTab>(initialSession.tab);
  const [deskNotice, setDeskNotice] = useState<string>(initialSession.notice);
  const [dropRejection, setDropRejection] = useState<{
    message: string;
    key: number;
  } | null>(null);
  const [presetRecipient, setPresetRecipient] = useState<QueryRecipient | null>(
    null
  );
  const [presetTemplateId, setPresetTemplateId] = useState<string | null>(null);
  const [showFileBar, setShowFileBar] = useState(false);
  const [saveAsInput, setSaveAsInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showAuditGuide, setShowAuditGuide] = useState<boolean>(
    () =>
      (initialSession.gameId === 'audit-desk-sa210' ||
        initialSession.gameId === 'audit-desk-full') &&
      !isGuideCompleted('audit_basics')
  );
  const [auditGuideRunKey, setAuditGuideRunKey] = useState(0);
  const [deskWorkbenchMode, setDeskWorkbenchMode] = useState<'wps' | 'extended'>('wps');

  const auditGuideSteps = useMemo<GuideStep[]>(
    () => [
      {
        id: 'audit-step-open-doc',
        target: 'audit-open-doc',
        title: '1. Open First Working Paper Document',
        whereToClick: 'Click the first document inside the Client Inbox.',
        whatToDo: 'Inspect the client request form / primary voucher carefully before making any audit conclusion.',
        whatCanHappen: 'Some client letters look clean on the surface but omit mandatory SA 210 / SA 200 wording.',
        scoringImpact: 'Missing supporting evidence triggers Red Pen markups during Senior EQCR review.',
        onEnter: () => setActiveTab('desk'),
      },
      {
        id: 'audit-step-inspect-cite',
        target: 'audit-inspect-cite',
        title: '2. Match Against SA Clauses',
        whereToClick: 'Click [Cite ...] on the matching SA 210 ¶9 precondition (or inspect the active voucher).',
        whatToDo: 'Test whether the open document actually satisfies the standard; reject distractors and query the CFO for gaps.',
        whatCanHappen: 'Citing the wrong document triggers a shake warning and costs Evidence Quality if ignored.',
        scoringImpact: 'Accurate citations raise Evidence Quality and Compliance %.',
      },
      {
        id: 'audit-step-flag-trap',
        target: 'audit-flag-trap',
        title: '3. Draft Working Paper & Flag Traps',
        whereToClick: 'Click inside the Working Paper Objective / Draft Options area.',
        whatToDo: 'State the audit objective, record procedures performed, and flag any distractor or missing clause before sign-off.',
        whatCanHappen: 'Skipping procedures or accepting boilerplate leaves traps unresolved in the binder.',
        scoringImpact: 'Clean drafting protects Compliance % and Meera Deshmukh’s Trust.',
      },
      {
        id: 'audit-step-submit',
        target: 'audit-submit-wp',
        title: '4. Sign & Submit to Advance Day',
        whereToClick: 'Click [Sign & Submit to Senior] at the bottom of the working paper.',
        whatToDo: 'Submit your verified or qualified working paper to Senior EQCR review to unlock the next audit day.',
        whatCanHappen: 'Clean first-time submissions award +1 bonus Time Token and advance Progress %.',
        scoringImpact: 'Drives Compliance %, Progress %, and Audit/Fieldwork trophies.',
      },
    ],
    []
  );
  const [auditDeskVariantIndex, setAuditDeskVariantIndex] = useState<VariantIndex>(
    initialSession.auditDeskVariantIndex
  );
  const [sa505VariantIndex, setSa505VariantIndex] = useState<VariantIndex>(
    initialSession.sa505VariantIndex
  );
  const [sa501VariantIndex, setSa501VariantIndex] = useState<VariantIndex>(
    initialSession.sa501VariantIndex
  );
  const [sa550VariantIndex, setSa550VariantIndex] = useState<VariantIndex>(
    initialSession.sa550VariantIndex
  );

  const seniorGuidance = useMemo(() => getSeniorGuidance(state), [state]);
  const activeGame = useMemo(() => getGameById(activeGameId), [activeGameId]);
  const setSavedGames = onSavedGamesChange;
  const handleReturnHome = onReturnHome;
  const handleExportBackup = onExportBackup;

  // Sync newly created slot list on mount when starting a new game
  useEffect(() => {
    if (launchRequest?.mode === 'new') {
      onSavedGamesChange(listSavedGames());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced autosave while playing on the Audit Desk (avoids serializing full state on every keystroke)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (activeSlotId) {
        const { allSlots } = saveGameToSlot({
          slotId: activeSlotId,
          slotName: activeSlotName,
          isAutosave: false,
          gameId: activeGameId,
          gameTitle: activeGame.title,
          state,
        });
        onSavedGamesChange(allSlots);
      } else {
        const { allSlots } = upsertAutosave(
          activeGameId,
          activeGame.title,
          state
        );
        onSavedGamesChange(allSlots);
      }
    }, 400);
    return () => window.clearTimeout(timer);
  }, [state, activeSlotId, activeSlotName, activeGameId, activeGame.title, onSavedGamesChange]);

  const activeWp = state.workingPapers[state.activeWpId];
  const openDoc =
    state.inbox.find((d) => d.id === state.openDocId) ??
    state.inbox.find((d) => d.wpId === state.activeWpId) ??
    null;

  const handleSaveCheckpoint = () => {
    const label =
      saveAsInput.trim() ||
      `${activeGame.id === 'audit-desk-sa210' ? 'SA 210' : 'Audit'} · ${
        state.activeWpId
      } (Day ${state.auditDay})`;
    const { slot, allSlots } = saveGameToSlot({
      slotName: label,
      isAutosave: false,
      gameId: activeGameId,
      gameTitle: activeGame.title,
      state,
    });
    setActiveSlotId(slot.id);
    setActiveSlotName(slot.slotName);
    setSavedGames(allSlots);
    setSaveAsInput('');
    setShowFileBar(false);
    setDeskNotice(`Saved checkpoint "${slot.slotName}" — accessible anytime from Home.`);
  };

  const handleQuickSaveCurrent = () => {
    const { slot, allSlots } = saveGameToSlot({
      slotId: activeSlotId ?? 'autosave',
      slotName: activeSlotId ? activeSlotName : `Autosave — ${activeGame.title}`,
      isAutosave: !activeSlotId,
      gameId: activeGameId,
      gameTitle: activeGame.title,
      state,
    });
    setSavedGames(allSlots);
    setShowFileBar(false);
    setDeskNotice(`Progress saved to "${slot.slotName}".`);
  };

  const resetDesk = () => {
    const fresh = buildFreshGameState(activeGameId, {
      practiceMode: state.practiceModeUnlocked,
    });
    if (activeGameId === 'audit-desk-full') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setAuditDeskVariantIndex(advanceAuditDeskVariant(slotKey));
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa210') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa230') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-planning') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa505') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setSa505VariantIndex(advanceSa505Variant(slotKey));
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa501') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setSa501VariantIndex(advanceSa501Variant(slotKey));
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa550') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setSa550VariantIndex(advanceSa550Variant(slotKey));
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa570') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa450') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa560') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa580') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-sa700') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    } else if (activeGameId === 'audit-desk-warroom') {
      const slotKey = activeSlotId ?? 'autosave';
      clearExtendedAttemptForGameId(activeGameId, slotKey);
      setDeskWorkbenchMode('wps');
    }
    setState(fresh);
    setActiveTab('desk');
    setDropRejection(null);
    setShowFileBar(false);
    setConfirmReset(false);
    setDeskNotice(
      'Reset engagement file · Day 0 SA 210 Precondition files arrived in your Client Inbox.'
    );
  };

  const handleDeclineEngagement = () => {
    setState((prev) => ({
      ...prev,
      phase: 'declined-gate',
      compliance: Math.min(100, prev.compliance + 12),
      reviewerTrust: Math.min(100, prev.reviewerTrust + 10),
      sa210: {
        ...prev.sa210,
        scopeLimitationResolution: 'declined-engagement',
        partnerFeePressureResisted: true,
      },
      consequences: {
        ...prev.consequences,
        sa210DeclinedGateEarned: true,
        sa210ScopeLimitAccepted: false,
      },
      correspondence: [
        {
          id: `corr-${Date.now()}-meera-gate`,
          day: prev.auditDay,
          wpId: 'WP-00B',
          direction: 'received',
          recipientOrSender: 'Engagement Partner Meera Deshmukh (Senior Manager)',
          subject: 'SA 210 ¶10 Gatekeeper Sign-Off — Engagement Declined',
          body: '“Correct call. Management imposed a material scope limitation on inventory before engagement acceptance. Under SA 210 ¶10, you refused to walk into a compromised audit despite ₹15L fee pressure. Gatekeeper badge earned.”',
        },
        ...prev.correspondence,
      ],
      workingPapers: {
        ...prev.workingPapers,
        'WP-00B': {
          ...prev.workingPapers['WP-00B'],
          status: 'signed-off',
          procedure: appendProcedureLine(
            prev.workingPapers['WP-00B'].procedure,
            'Formally declined statutory audit engagement under SA 210 ¶10 due to management-imposed inventory scope limitation; resisted Partner ₹15L fee pressure.'
          ),
        },
      },
    }));
    setActiveTab('summary');
    setDeskNotice(
      'Engagement formally declined under SA 210 ¶10! Gatekeeper badge earned — you can also enter “What If?” Mode from the Verdict screen.'
    );
  };

  const handleEnterWhatIfMode = () => {
    const wp00cDocs = WP_DOCUMENTS_BY_TASK['WP-00C'] ?? [];
    setDropRejection(null);
    setState((prev) => {
      const existingIds = new Set(prev.inbox.map((d) => d.id));
      const missingDocs = wp00cDocs.filter((d) => !existingIds.has(d.id));
      const nextDay = Math.max(prev.auditDay + 1, 2);
      return {
        ...prev,
        phase: 'playing',
        activeWpId: 'WP-00C',
        auditDay: nextDay,
        openDocId: wp00cDocs[0]?.id ?? prev.openDocId,
        inbox: [...missingDocs, ...prev.inbox],
        sa210: {
          ...prev.sa210,
          scopeLimitationResolution: 'negotiated-modified',
          letterRedraftGenerated: true,
        },
        consequences: {
          ...prev.consequences,
          sa210DeclinedGateEarned: true,
          sa210PhotographyRestricted: true,
          sa210ScopeLimitAccepted: false,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-00C': {
            ...prev.workingPapers['WP-00C'],
            status:
              prev.workingPapers['WP-00C'].status === 'locked'
                ? 'draft'
                : prev.workingPapers['WP-00C'].status,
            preparedDate: `Day ${nextDay}`,
          },
        },
      };
    });
    setActiveTab('desk');
    setDeskNotice(
      '“What If?” Mode active! Gatekeeper badge preserved — continuing FY 2025–26 audit from WP-00C with negotiated scope (count observation permitted without photography).'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const appendTokenEntry = (
    prev: DeskGameState,
    nextBalance: number,
    reason: string,
    wpIdOverride?: WpId
  ): TimeTokenLogEntry[] => {
    const delta = nextBalance - prev.timeTokens;
    const existing = prev.timeTokenHistory ?? [];
    if (delta === 0) return existing;
    const targetWpId = wpIdOverride ?? prev.activeWpId;
    const wp = prev.workingPapers[targetWpId];
    const entry: TimeTokenLogEntry = {
      id: `tok-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      auditDay: prev.auditDay,
      wpId: targetWpId,
      saStandard: wp?.saStandard ?? 'SA 200',
      delta,
      balanceAfter: nextBalance,
      reason,
      timestamp: new Date().toISOString(),
    };
    return [entry, ...existing];
  };

  const handleUpdateState = (
    updater: (prev: DeskGameState) => DeskGameState,
    notice?: string
  ) => {
    setState((prev) => {
      const next = updater(prev);
      if (next.timeTokens !== prev.timeTokens) {
        const targetWp = next.workingPapers[next.activeWpId];
        const fallbackReason =
          next.timeTokens < prev.timeTokens
            ? `${targetWp?.title ?? next.activeWpId} audit procedure`
            : `Time Token adjustment on ${next.activeWpId}`;
        const reason = notice ? notice.trim() : fallbackReason;
        const entry: TimeTokenLogEntry = {
          id: `tok-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          auditDay: next.auditDay,
          wpId: next.activeWpId,
          saStandard: targetWp?.saStandard ?? 'SA 200',
          delta: next.timeTokens - prev.timeTokens,
          balanceAfter: next.timeTokens,
          reason,
          timestamp: new Date().toISOString(),
        };
        return {
          ...next,
          timeTokenHistory: [
            entry,
            ...(next.timeTokenHistory ?? prev.timeTokenHistory ?? []),
          ],
        };
      }
      return next;
    });
    if (notice) setDeskNotice(notice);
  };

  const handleGenerateDoc = (
    newDoc: DeskDocument,
    procedureLine: string,
    notice: string
  ) => {
    setState((prev) => ({
      ...prev,
      inbox: prev.inbox.some((d) => d.id === newDoc.id)
        ? prev.inbox.map((d) => (d.id === newDoc.id ? newDoc : d))
        : [newDoc, ...prev.inbox],
      workingPapers: {
        ...prev.workingPapers,
        [newDoc.wpId]: {
          ...prev.workingPapers[newDoc.wpId],
          procedure: appendProcedureLine(
            prev.workingPapers[newDoc.wpId].procedure,
            procedureLine
          ),
        },
      },
    }));
    setDeskNotice(notice);
  };

  const handleOpenDoc = (docId: string) => {
    setState((prev) => ({
      ...prev,
      openDocId: docId,
      wp2WarehouseOpen:
        docId === 'doc-wp2-count-sheet' ? prev.wp2WarehouseOpen : false,
      inbox: prev.inbox.map((d) =>
        d.id === docId ? { ...d, unread: false } : d
      ),
    }));
  };

  const handleUnlockHint = () => {
    if (
      state.timeTokens <= 0 ||
      state.unlockedHintWps.includes(state.activeWpId)
    ) {
      return;
    }
    setState((prev) => {
      const nextTokens = Math.max(0, prev.timeTokens - 1);
      return {
        ...prev,
        timeTokens: nextTokens,
        timeTokenHistory: appendTokenEntry(
          prev,
          nextTokens,
          `Unlocked Arjun Nair’s step-by-step guide for ${prev.activeWpId}`
        ),
        unlockedHintWps: [...prev.unlockedHintWps, prev.activeWpId],
      };
    });
    setDeskNotice(
      `Unlocked Arjun Nair’s detailed step-by-step walkthrough for ${state.activeWpId} (−1 Time Token).`
    );
  };

  const handleUnlockPracticeMode = () => {
    setState((prev) => ({
      ...prev,
      practiceModeUnlocked: true,
    }));
    setDeskNotice(
      'Practice Mode active — all 19 Working Papers across Phases 1–5 (SA 210 Gate to SA 701) are unlocked in the Audit Binder!'
    );
  };

  const handleSeniorAction = () => {
    const { actionType, actionTarget, queryPreset } = seniorGuidance;
    if (actionType === 'open-doc' && actionTarget) {
      handleOpenDoc(actionTarget);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (actionType === 'open-warehouse') {
      setState((prev) => ({
        ...prev,
        openDocId: 'doc-wp2-count-sheet',
        wp2WarehouseOpen: true,
        inbox: prev.inbox.map((d) =>
          d.id === 'doc-wp2-count-sheet' ? { ...d, unread: false } : d
        ),
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (actionType === 'focus-query') {
      if (queryPreset) {
        setPresetRecipient(queryPreset);
      }
      const queryEl = document.getElementById('audit-query-bar');
      queryEl?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      const input = queryEl?.querySelector('input');
      if (input instanceof HTMLInputElement) {
        input.focus();
      }
      return;
    }
    if (actionType === 'scroll-wp') {
      document
        .getElementById('active-working-paper')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectWp = (wpId: WpId) => {
    const wp = state.workingPapers[wpId];
    if (wp.status === 'locked' && !state.practiceModeUnlocked) return;

    const targetDocs = WP_DOCUMENTS_BY_TASK[wpId] ?? [];
    setDropRejection(null);
    setState((prev) => {
      const existingIds = new Set(prev.inbox.map((d) => d.id));
      const missingDocs = targetDocs.filter((d) => !existingIds.has(d.id));
      const nextInbox = [...missingDocs, ...prev.inbox];
      const firstDoc =
        nextInbox.find((d) => d.wpId === wpId) ?? targetDocs[0] ?? null;
      return {
        ...prev,
        activeWpId: wpId,
        openDocId: firstDoc ? firstDoc.id : prev.openDocId,
        wp2WarehouseOpen: false,
        inbox: nextInbox,
        workingPapers: {
          ...prev.workingPapers,
          [wpId]: {
            ...prev.workingPapers[wpId],
            status:
              prev.workingPapers[wpId].status === 'locked'
                ? 'draft'
                : prev.workingPapers[wpId].status,
          },
        },
      };
    });
    setDeskNotice(
      `Opened ${wpId} (${state.workingPapers[wpId].saStandard}) — ${state.workingPapers[wpId].title}.`
    );
  };

  // --- WP-01 Actions ---
  const handleIssueConfirmation = () => {
    if (state.wp1ConfirmationSent) return;
    const replyDoc: DeskDocument = {
      id: 'doc-wp1-conf-reply',
      wpId: 'WP-01',
      filename: 'Confirmation_Reply_SriBalaji.pdf',
      title: 'External Confirmation Log — NON-RESPONSE',
      fileType: 'pdf',
      arrivedDay: state.auditDay + 2,
      summary:
        'Non-response after 48 hrs. Alternative subsequent receipts procedure required.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Non-Response Log',
      isGenerated: true,
    };

    setState((prev) => ({
      ...prev,
      auditDay: prev.auditDay + 2,
      wp1ConfirmationSent: true,
      skepticism: Math.min(100, prev.skepticism + 6),
      inbox: [replyDoc, ...prev.inbox],
      openDocId: replyDoc.id,
      correspondence: [
        {
          id: `corr-${Date.now()}-reply`,
          day: prev.auditDay + 2,
          wpId: 'WP-01',
          direction: 'received',
          recipientOrSender: 'External Debtor (Sri Balaji Traders)',
          subject: 'Confirmation Non-Response (48 hrs elapsed)',
          body: 'No confirmation reply received from Sri Balaji Traders. Perform alternative procedures (subsequent bank receipts).',
        },
        ...prev.correspondence,
      ],
      workingPapers: {
        ...prev.workingPapers,
        'WP-01': {
          ...prev.workingPapers['WP-01'],
          procedure: appendProcedureLine(
            prev.workingPapers['WP-01'].procedure,
            'Issued external balance confirmation to Sri Balaji Traders (TB-14, ₹2,41,00,000) — non-response after 2 days.'
          ),
        },
      },
    }));
    setDeskNotice(
      'Two days passed · Confirmation_Reply_SriBalaji.pdf arrived: NON-RESPONSE. Perform alternative procedure.'
    );
  };

  const handleRequestBankStatement = () => {
    if (state.wp1BankRequested) {
      handleOpenDoc('doc-wp1-ledger');
      return;
    }
    const bankDoc: DeskDocument = {
      id: 'doc-wp1-bank',
      wpId: 'WP-01',
      filename: 'Bank_Statement_Jan_Feb.pdf',
      title: 'Post-Year-End Bank Statement (Deccan Commercial Bank Current A/c)',
      fileType: 'pdf',
      arrivedDay: state.auditDay,
      summary:
        'Shows subsequent RTGS receipts — open to tick-and-tie TB-14 ↔ BS-09.',
      unread: true,
      attachmentRule: 'info-only',
      rejectionReason:
        'First tick-and-tie TB-14 (₹2,41,00,000) to BS-09 in the workbench to produce a verified audit schedule.',
    };

    setState((prev) => ({
      ...prev,
      wp1BankRequested: true,
      inbox: [bankDoc, ...prev.inbox],
      openDocId: 'doc-wp1-ledger',
    }));
    setDeskNotice(
      'Bank_Statement_Jan_Feb.pdf loaded alongside Debtors Ledger · Click TB-14 then BS-09 to tick-and-tie.'
    );
  };

  const handleRelyMgmtRep = () => {
    setDropRejection({
      key: Date.now(),
      message:
        'Management representation alone is not sufficient audit evidence! Branching warning: relying on the MD’s email risks an unverified debtor default in Reporting.',
    });
    setState((prev) => ({
      ...prev,
      skepticism: Math.max(0, prev.skepticism - 15),
      wp1MgmtRepUsed: true,
      mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
      consequences: {
        ...prev.consequences,
        wp1DebtorDefaulted: true,
      },
    }));
    setDeskNotice(
      'Skepticism dropped (−15) · Consequence logged: uncorroborated Sri Balaji balance risks default impact in WP-R1!'
    );
  };

  const handleSelectLedgerRef = (ref: string) => {
    setState((prev) => ({
      ...prev,
      wp1SelectedLedgerRef: ref,
      wp1MismatchFlagged: false,
    }));
  };

  const handleTickBankRow = (bankRef: string) => {
    if (state.wp1TickAndTieDone) return;
    const bankRow = BANK_STATEMENT_ROWS.find((r) => r.ref === bankRef);
    const selectedRef = state.wp1SelectedLedgerRef ?? 'TB-14';

    if (selectedRef === 'TB-14' && bankRow?.ref === 'BS-09') {
      const tickSchedule: DeskDocument = {
        id: 'doc-wp1-tick-schedule',
        wpId: 'WP-01',
        filename: 'Tick_and_Tie_Schedule_TB14_BS09.pdf',
        title: 'Verified Subsequent Receipt Schedule (TB-14 ↔ BS-09)',
        fileType: 'schedule',
        arrivedDay: state.auditDay,
        summary:
          'Green tick: ₹2,41,00,000 traced from Debtors Ledger TB-14 to Bank BS-09.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'TB-14 ↔ BS-09 ✓',
        isGenerated: true,
      };

      setState((prev) => ({
        ...prev,
        wp1TickAndTieDone: true,
        wp1MismatchFlagged: false,
        evidenceQuality: Math.min(100, prev.evidenceQuality + 8),
        skepticism: Math.min(100, prev.skepticism + 6),
        consequences: {
          ...prev.consequences,
          wp1DebtorDefaulted: false,
        },
        inbox: prev.inbox.some((d) => d.id === tickSchedule.id)
          ? prev.inbox
          : [tickSchedule, ...prev.inbox],
        workingPapers: {
          ...prev.workingPapers,
          'WP-01': {
            ...prev.workingPapers['WP-01'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-01'].procedure,
              'Performed alternative procedure: inspected post-year-end bank statement and tick-and-tied RTGS receipt ₹2,41,00,000 (TB-14 ↔ BS-09).'
            ),
          },
        },
      }));
      setDeskNotice(
        'Match verified! Green tick stamped (TB-14 ↔ BS-09) · Attach Tick_and_Tie_Schedule_TB14_BS09.pdf.'
      );
    } else {
      setState((prev) => ({ ...prev, wp1MismatchFlagged: true }));
      setDeskNotice(
        `Variance flagged (${selectedRef} vs ${bankRef}) · Select TB-14 (₹2,41,00,000) and match to BS-09.`
      );
    }
  };

  // --- WP-02 Actions (SA 501 Defects + Observation) ---
  const handleFlagWhiteout = () => {
    setState((prev) => ({
      ...prev,
      skepticism: Math.min(100, prev.skepticism + 6),
      wp2Bins: prev.wp2Bins.map((b) =>
        b.id === 'bin-14' ? { ...b, whiteoutFlagged: true } : b
      ),
      workingPapers: {
        ...prev.workingPapers,
        'WP-02': {
          ...prev.workingPapers['WP-02'],
          procedure: appendProcedureLine(
            prev.workingPapers['WP-02'].procedure,
            'Detected and queried whiteout tampering on Bin 14 count sheet (overwritten from 1,040 to 1,240 units).'
          ),
        },
      },
    }));
    setDeskNotice(
      'Document tampering flagged on Bin 14 (+6 Skepticism) · Now exclude third-party consignment stock in Bin 07.'
    );
  };

  const handleExcludeConsignment = () => {
    setState((prev) => ({
      ...prev,
      compliance: Math.min(100, prev.compliance + 5),
      wp2Bins: prev.wp2Bins.map((b) =>
        b.id === 'bin-07' ? { ...b, consignmentExcluded: true } : b
      ),
      workingPapers: {
        ...prev.workingPapers,
        'WP-02': {
          ...prev.workingPapers['WP-02'],
          procedure: appendProcedureLine(
            prev.workingPapers['WP-02'].procedure,
            'Verified consignment agreement for Bin 07 (Surya Mills) and excluded ₹19.80L third-party stock from closing inventory per SA 501.'
          ),
        },
      },
    }));
    setDeskNotice(
      'Third-party consignment stock in Bin 07 excluded (+5 Compliance) · Open Warehouse Map to observe high-value bins.'
    );
  };

  const handleObserveBin = (binId: string) => {
    const tokenCost = state.consequences.sa210PriorAuditorContacted ? 1 : 2;
    if (state.timeTokens < tokenCost) {
      setDeskNotice(
        `Need ${tokenCost} Time Tokens to observe this bin${
          !state.consequences.sa210PriorAuditorContacted
            ? ' (storekeeper friction is 2 Tokens/bin because Prior Auditor clearance was skipped in WP-00A).'
            : '.'
        }`
      );
      return;
    }
    if (state.consequences.sa210ScopeLimitAccepted && binId === 'bin-22') return;
    const targetBin = state.wp2Bins.find((b) => b.id === binId);
    if (!targetBin || targetBin.observed) return;

    const updatedBins = state.wp2Bins.map((b) =>
      b.id === binId ? { ...b, observed: true } : b
    );
    const obsDoc: DeskDocument = {
      id: 'doc-wp2-observation-sheet',
      wpId: 'WP-02',
      filename: 'Auditor_Count_Observation_Sheet.pdf',
      title: 'Auditor Physical Count Observation Lines (SA 501)',
      fileType: 'schedule',
      arrivedDay: state.auditDay,
      summary: `Observed ${updatedBins
        .filter((b) => b.observed)
        .map((b) => b.code)
        .join(', ')} — quantities verified.`,
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'SA 501 Count ✓',
      isGenerated: true,
    };

    setState((prev) => {
      const nextTokens = Math.max(0, prev.timeTokens - tokenCost);
      return {
        ...prev,
        timeTokens: nextTokens,
        timeTokenHistory: appendTokenEntry(
          prev,
          nextTokens,
          `Observed physical inventory ${targetBin.code} (${targetBin.item})`,
          'WP-02'
        ),
        wp2Bins: updatedBins,
        evidenceQuality: Math.min(
          100,
          prev.evidenceQuality + (targetBin.riskTier === 'High' ? 6 : 2)
        ),
      inbox: prev.inbox.some((d) => d.id === obsDoc.id)
        ? prev.inbox.map((d) => (d.id === obsDoc.id ? obsDoc : d))
        : [obsDoc, ...prev.inbox],
      workingPapers: {
        ...prev.workingPapers,
        'WP-02': {
          ...prev.workingPapers['WP-02'],
          procedure: appendProcedureLine(
            prev.workingPapers['WP-02'].procedure,
            `Physically observed ${targetBin.code} (${targetBin.item}, ${targetBin.valueFormatted}) — agreed to count sheet ✓${
              prev.consequences.sa210PhotographyRestricted
                ? ' [no photography per SA 210 negotiated terms]'
                : ''
            }.`
          ),
        },
      },
      };
    });
    setDeskNotice(
      `Observed ${targetBin.code} (−${tokenCost} Time Token${
        tokenCost > 1 ? 's' : ''
      }) · Auditor_Count_Observation_Sheet.pdf updated in your Inbox.`
    );
  };

  // --- WP-03 Actions ---
  const handleCrossRefClick = (target: 'lawyer' | 'provision') => {
    setState((prev) => {
      const nextMemo: JudgmentMemoState = {
        ...prev.wp3Memo,
        crossRefClickedLawyer:
          target === 'lawyer' ? true : prev.wp3Memo.crossRefClickedLawyer,
        crossRefClickedProvision:
          target === 'provision'
            ? true
            : prev.wp3Memo.crossRefClickedProvision,
      };
      nextMemo.crossRefCompleted =
        nextMemo.crossRefClickedLawyer && nextMemo.crossRefClickedProvision;

      return {
        ...prev,
        wp3Memo: nextMemo,
        workingPapers: nextMemo.crossRefCompleted
          ? {
              ...prev.workingPapers,
              'WP-03': {
                ...prev.workingPapers['WP-03'],
                procedure: appendProcedureLine(
                  prev.workingPapers['WP-03'].procedure,
                  'Cross-referenced Lawyer_Letter.pdf ("possible") against Provision_Working.xlsx (₹1,20,00,000 booked) [LL-01 ↔ PW-01].'
                ),
              },
            }
          : prev.workingPapers,
      };
    });
  };

  const handleUpdateMemo = (patch: Partial<JudgmentMemoState>) => {
    setState((prev) => {
      const nextMemo = { ...prev.wp3Memo, ...patch };
      const isContradiction =
        nextMemo.likelihood === 'Possible' &&
        nextMemo.provisionRequired === 'Yes';
      const newContradiction =
        isContradiction && !prev.wp3Memo.contradictionTriggered;

      return {
        ...prev,
        wp3Memo: {
          ...nextMemo,
          contradictionTriggered:
            prev.wp3Memo.contradictionTriggered || isContradiction,
        },
        judgment: newContradiction
          ? Math.max(0, prev.judgment - 12)
          : prev.judgment,
        memoFirstTimeErrors: newContradiction
          ? prev.memoFirstTimeErrors + 1
          : prev.memoFirstTimeErrors,
      };
    });
  };

  // --- WP-04 Actions ---
  const handleAssignClause = (
    clauseId: string,
    bucket: 'management' | 'auditor'
  ) => {
    const target = state.wp4Clauses.find((c) => c.id === clauseId);
    if (!target) return;

    const isSelfReviewMistake = target.isOffending && bucket === 'auditor';
    if (isSelfReviewMistake) {
      setDeskNotice(
        'Self-review threat! Per SA 200, management is responsible for preparing FS and designing internal controls.'
      );
    } else if (target.isOffending && bucket === 'management') {
      setDeskNotice(
        `Clause ${target.number} correctly reassigned to Management Responsibility.`
      );
    }

    setState((prev) => ({
      ...prev,
      compliance: isSelfReviewMistake
        ? Math.max(0, prev.compliance - 10)
        : prev.compliance,
      wp4Clauses: prev.wp4Clauses.map((c) =>
        c.id === clauseId ? { ...c, assignedBucket: bucket } : c
      ),
      workingPapers:
        target.isOffending && bucket === 'management'
          ? {
              ...prev.workingPapers,
              'WP-04': {
                ...prev.workingPapers['WP-04'],
                procedure: appendProcedureLine(
                  prev.workingPapers['WP-04'].procedure,
                  `Flagged offending Clause ${target.number} in Engagement_Letter_Draft.docx and reassigned to Management Responsibility.`
                ),
              },
            }
          : prev.workingPapers,
    }));
  };

  const handleSaveRedraftLetter = () => {
    const substance = evaluateRedraftSubstance(state.wp4RedraftText);
    const letterDoc: DeskDocument = {
      id: 'doc-wp4-redrafted-letter',
      wpId: 'WP-04',
      filename: 'Redrafted_Engagement_Letter_Signed.docx',
      title: 'Redrafted Engagement Letter (SA 200 Split)',
      fileType: 'schedule',
      arrivedDay: state.auditDay,
      summary: substance.isComplete
        ? 'Contains both FS preparation (applicable framework) & internal control under Management.'
        : 'Partial redraft saved — verify both FS framework and internal control are included.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: substance.isComplete ? 'SA 200 Split ✓' : 'Partial Redraft',
      isGenerated: true,
    };

    setState((prev) => ({
      ...prev,
      wp4RedraftSaved: true,
      inbox: prev.inbox.some((d) => d.id === letterDoc.id)
        ? prev.inbox.map((d) => (d.id === letterDoc.id ? letterDoc : d))
        : [letterDoc, ...prev.inbox],
      workingPapers: {
        ...prev.workingPapers,
        'WP-04': {
          ...prev.workingPapers['WP-04'],
          procedure: appendProcedureLine(
            prev.workingPapers['WP-04'].procedure,
            'Redrafted management responsibility clause in Engagement Letter and generated Redrafted_Engagement_Letter_Signed.docx.'
          ),
        },
      },
    }));
    setDeskNotice(
      substance.isComplete
        ? 'Redrafted_Engagement_Letter_Signed.docx created · Attach it to WP-04.'
        : 'Redraft saved, but substance check flagged missing elements.'
    );
  };

  // --- Evidence Drag & Drop ---
  const handleAttachEvidence = (docId: string) => {
    const doc = state.inbox.find((d) => d.id === docId);
    if (!doc) return;

    if (doc.wpId !== state.activeWpId) {
      setDropRejection({
        key: Date.now(),
        message: `${doc.filename} belongs to ${doc.wpId}, not ${state.activeWpId}.`,
      });
      return;
    }

    if (doc.attachmentRule !== 'valid') {
      setDropRejection({
        key: Date.now(),
        message:
          doc.rejectionReason ??
          'This document cannot be attached as independent audit evidence.',
      });
      setState((prev) => ({
        ...prev,
        skepticism:
          doc.attachmentRule === 'reject-mgmt-rep'
            ? Math.max(0, prev.skepticism - 10)
            : prev.skepticism,
        compliance:
          doc.attachmentRule === 'reject-client-sheet' ||
          doc.attachmentRule === 'reject-draft-letter'
            ? Math.max(0, prev.compliance - 8)
            : prev.compliance,
        mgmtRepShortcuts:
          doc.attachmentRule === 'reject-mgmt-rep' ||
          doc.attachmentRule === 'reject-client-sheet'
            ? prev.mgmtRepShortcuts + 1
            : prev.mgmtRepShortcuts,
      }));
      return;
    }

    setDropRejection(null);
    setState((prev) => {
      const wp = prev.workingPapers[prev.activeWpId];
      if (wp.attachedDocIds.includes(docId)) return prev;
      return {
        ...prev,
        workingPapers: {
          ...prev.workingPapers,
          [prev.activeWpId]: {
            ...wp,
            attachedDocIds: [...wp.attachedDocIds, docId],
          },
        },
      };
    });
    setDeskNotice(
      `Attached ${doc.filename} to ${state.activeWpId} Evidence Obtained.`
    );
  };

  const handleRemoveEvidence = (docId: string) => {
    setState((prev) => {
      const wp = prev.workingPapers[prev.activeWpId];
      return {
        ...prev,
        workingPapers: {
          ...prev.workingPapers,
          [prev.activeWpId]: {
            ...wp,
            attachedDocIds: wp.attachedDocIds.filter((id) => id !== docId),
          },
        },
      };
    });
  };

  // --- Tone-Sensitive Query Bar Handler ---
  const handleSendQuery = ({
    recipient,
    templateId,
    tone,
    message,
    attachedDocId,
  }: {
    recipient: QueryRecipient;
    templateId: string;
    tone: QueryTone;
    message: string;
    attachedDocId: string;
  }) => {
    const attachedName = state.inbox.find(
      (d) => d.id === attachedDocId
    )?.filename;

    // Tone reaction logic
    const moodDelta = tone === 'professional' ? 4 : tone === 'curt' ? -14 : 0;
    const toneRejectedByClient =
      (recipient === 'Management / CFO' || recipient === 'MD Anil Khanna') &&
      (tone === 'curt' || tone === 'soft');

    if (
      toneRejectedByClient &&
      (templateId === 'q-sa210b-negotiate' ||
        templateId === 'q-sa315-cfo-rev' ||
        templateId === 'q-sa505-resist-cfo' ||
        templateId === 'q-sa550-rpt' ||
        templateId === 'q-sa550-md-pushback' ||
        templateId === 'q-sa570-cfo-rep' ||
        templateId === 'q-sa570-md-call' ||
        templateId === 'q-sa450-cfo-rep' ||
        templateId === 'q-sa450-cfo-materiality' ||
        templateId === 'q-sa450-md-call' ||
        templateId === 'q-sa560-cfo-rep' ||
        templateId === 'q-sa560-cfo-appeals' ||
        templateId === 'q-sa560-md-call' ||
        templateId === 'q-sa580-cfo-date' ||
        templateId === 'q-sa580-md-fraud' ||
        templateId === 'q-sa700-cfo-pushback' ||
        templateId === 'q-sa700-md-threat')
    ) {
      setState((prev) => ({
        ...prev,
        clientMood: Math.max(0, Math.min(100, prev.clientMood + moodDelta)),
        partnerPressure:
          tone === 'curt'
            ? Math.min(100, prev.partnerPressure + 10)
            : prev.partnerPressure,
        correspondence: [
          {
            id: `corr-${Date.now()}-pushback`,
            day: prev.auditDay,
            wpId: prev.activeWpId,
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject:
              tone === 'curt'
                ? 'Escalation: Unprofessional Tone'
                : 'Re: Your Query (Not Convinced)',
            body:
              tone === 'curt'
                ? '“Your demanding tone is unacceptable. I am copying Engagement Partner Ravi Sharma — please re-send professionally citing the relevant Standard.”'
                : '“That sounds optional. Unless you cite the specific SA requirement firmly, we will stick with our current version.”',
          },
          {
            id: `corr-${Date.now()}-sent`,
            day: prev.auditDay,
            wpId: prev.activeWpId,
            direction: 'sent',
            recipientOrSender: recipient,
            subject: `Query (${tone} tone)`,
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        tone === 'curt'
          ? 'Client Mood dropped (−14)! CFO pushed back on your curt tone and copied Engagement Partner Ravi. Re-send using Firm & Professional tone.'
          : 'CFO brushed off your soft query! Switch Tone to Firm & Professional (SA-Cited) and re-send.'
      );
      return;
    }

    // --- SA 505 WP-01: Resist CFO Sri Balaji Refusal ---
    if (templateId === 'q-sa505-resist-cfo' && state.activeWpId === 'WP-01') {
      setState((prev) => ({
        ...prev,
        clientMood: Math.min(100, prev.clientMood + 4),
        compliance: Math.min(100, prev.compliance + 10),
        skepticism: Math.min(100, prev.skepticism + 10),
        consequences: {
          ...prev.consequences,
          sa505WithdrewSriBalaji: false,
        },
        sa505: {
          ...prev.sa505,
          refusal1SriBalaji: 'resisted',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-505-cfo`,
            day: prev.auditDay,
            wpId: 'WP-01',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: SA 505 ¶8 — Sri Balaji Traders Confirmation',
            body: '“Fine — I understand SA 505 ¶8 prohibits management from restricting significant-risk confirmations. Proceed with sending the request to Sri Balaji Traders.”',
          },
          {
            id: `corr-${Date.now()}-s-505-cfo`,
            day: prev.auditDay,
            wpId: 'WP-01',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 505 ¶8–9 — Maintaining Sri Balaji External Confirmation',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-01': {
            ...prev.workingPapers['WP-01'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-01'].procedure,
              'Challenged CFO Ananya Rao’s refusal on TB-14 Sri Balaji citing SA 505 ¶8–9 in firm professional tone; CFO withdrew objection.'
            ),
          },
        },
      }));
      setDeskNotice(
        'CFO backed down under SA 505 ¶8! (+10 Compliance, +10 Skepticism) — Sri Balaji confirmation kept active.'
      );
      return;
    }

    // --- SA 505 WP-01: Query CFO on TB-18 ₹7L Disagreement ---
    if (templateId === 'q-sa505-tb18-cfo' && state.activeWpId === 'WP-01') {
      setState((prev) => ({
        ...prev,
        skepticism: Math.min(100, prev.skepticism + 6),
        sa505: {
          ...prev.sa505,
          tb18CfoQueried: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-505-tb18`,
            day: prev.auditDay,
            wpId: 'WP-01',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: TB-18 Gupta Textiles — Invoice #INV-2847 (₹7L)',
            body: '“Oh, that Dec 30 invoice (#INV-2847 for ₹7,00,000) must have been a clerical billing error. We’ll reverse it later — no need to mention fraud.”',
          },
          {
            id: `corr-${Date.now()}-s-505-tb18`,
            day: prev.auditDay,
            wpId: 'WP-01',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 505 ¶14 — Investigation of TB-18 ₹7L Disagreement',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-01': {
            ...prev.workingPapers['WP-01'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-01'].procedure,
              'Queried CFO on TB-18 ₹7L unshipped year-end invoice (#INV-2847); management claimed “clerical error” — logged as fictitious-sale misstatement.'
            ),
          },
        },
      }));
      setDeskNotice(
        'CFO claimed TB-18 #INV-2847 (₹7L) was a “clerical error.” Don’t drop it — log the ₹7L misstatement for WP-C1 inside the Mailroom!'
      );
      return;
    }

    // --- SA 505 WP-01: Direct Bank Confirmation to Deccan Commercial Bank ---
    if (templateId === 'q-sa505-bank-confirm' && state.activeWpId === 'WP-01') {
      const hdfcDoc: DeskDocument = {
        id: 'doc-wp1-hdfc-reply',
        wpId: 'WP-01',
        filename: 'HDFC_Bank_Confirmation_Reply.pdf',
        title: 'Deccan Commercial Bank Direct Confirmation — ₹3.20 Cr (₹50L Pledged!)',
        fileType: 'schedule',
        arrivedDay: Math.max(state.auditDay, 12),
        senderName: 'Deccan Commercial Bank Corporate Branch',
        senderRole: 'Independent Third-Party Bank',
        summary:
          'Direct SA 505 bank confirmation confirms Dec 31 balance ₹3,20,00,000 AND reveals ₹50,00,000 pledged as margin money for a Bank Guarantee (undisclosed in draft Balance Sheet!).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Deccan Commercial Bank Direct Reply ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 12),
        wp1BankRequested: true,
        evidenceQuality: Math.min(100, prev.evidenceQuality + 10),
        compliance: Math.min(100, prev.compliance + 10),
        openDocId: hdfcDoc.id,
        inbox: prev.inbox.some((d) => d.id === hdfcDoc.id)
          ? prev.inbox
          : [hdfcDoc, ...prev.inbox],
        consequences: {
          ...prev.consequences,
          sa505BankSkipped: false,
        },
        sa505: {
          ...prev.sa505,
          refusal2Bank: 'confirmed',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-505-hdfc`,
            day: Math.max(prev.auditDay, 12),
            wpId: 'WP-01',
            direction: 'received',
            recipientOrSender: 'Deccan Commercial Bank Corporate Branch',
            subject: 'Direct Audit Confirmation — Kaveri Spinning & Weaves Ltd.',
            body: 'We confirm the Dec 31 Current A/c balance of ₹3,20,00,000. IMPORTANT: ₹50,00,000 of this balance is under lien/pledge as margin money for Bank Guarantee #BG-8821.',
          },
          {
            id: `corr-${Date.now()}-s-505-hdfc`,
            day: prev.auditDay,
            wpId: 'WP-01',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 505 ¶A1 — Direct Bank Balance & Lien Confirmation',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-01': {
            ...prev.workingPapers['WP-01'],
            attachedDocIds: prev.workingPapers['WP-01'].attachedDocIds.includes(
              hdfcDoc.id
            )
              ? prev.workingPapers['WP-01'].attachedDocIds
              : [...prev.workingPapers['WP-01'].attachedDocIds, hdfcDoc.id],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-01'].procedure,
              'Obtained direct SA 505 ¶A1 confirmation from Deccan Commercial Bank (₹3.20 Cr); uncovered undisclosed ₹50,00,000 pledged deposit.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Deccan Commercial Bank Direct Reply arrived (Day 12)! It reveals ₹50,00,000 pledged as margin money — flag the undisclosed pledge inside the inspector!'
      );
      return;
    }

    // --- SA 315 WP-P1: CFO Revenue Policy Change Memo ---
    if (templateId === 'q-sa315-cfo-rev' && state.activeWpId === 'WP-P1') {
      const revMemoDoc: DeskDocument = {
        id: 'doc-wpp1-cfo-rev-memo',
        wpId: 'WP-P1',
        filename: 'CFO_Revenue_Policy_Memo.pdf',
        title: 'Ind AS 115 Revenue Policy Change Memo (CFO Ananya Rao)',
        fileType: 'pdf',
        arrivedDay: state.auditDay,
        senderName: 'Ananya Rao',
        senderRole: 'CFO, Kaveri Spinning & Weaves Ltd.',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Confirms Q3 shift to bill-and-hold milestone recognition (₹1.45 Cr pulled forward without buyer sign-off).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Ind AS 115 Memo ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        clientMood: Math.min(100, prev.clientMood + 4),
        skepticism: Math.min(100, prev.skepticism + 5),
        openDocId: revMemoDoc.id,
        inbox: prev.inbox.some((d) => d.id === revMemoDoc.id)
          ? prev.inbox
          : [revMemoDoc, ...prev.inbox],
        sa315: { ...prev.sa315, cfoRevenueMemoReceived: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-rev`,
            day: prev.auditDay,
            wpId: 'WP-P1',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Ind AS 115 Revenue Recognition Policy Memo',
            body: '“We changed the policy to align with Ind AS 115 milestone accounting. Here is the technical memo for your SA 315 planning file.”',
          },
          {
            id: `corr-${Date.now()}-s-rev`,
            day: prev.auditDay,
            wpId: 'WP-P1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 315 ¶11(c) — Revenue Policy Change Memo Request',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-P1': {
            ...prev.workingPapers['WP-P1'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-P1'].procedure,
              'Queried CFO Ananya Rao with firm SA 315 ¶11(c) citation; obtained CFO_Revenue_Policy_Memo.pdf confirming premature Q3 bill-and-hold recognition.'
            ),
          },
        },
      }));
      setDeskNotice(
        'CFO_Revenue_Policy_Memo.pdf arrived! (+5 Skepticism, +4 Client Mood) — attach it to WP-P1 for corroborating evidence.'
      );
      return;
    }

    // --- SA 210 WP-00A: Specific Precondition Query to CFO (Option a) ---
    if (templateId === 'q-sa210a-specific' && state.activeWpId === 'WP-00A') {
      const boardResDoc: DeskDocument = {
        id: 'doc-wp00a-board-res',
        wpId: 'WP-00A',
        filename: 'Board_Resolution_Internal_Controls.pdf',
        title: 'Board Resolution — Internal Controls & ICFR Responsibility',
        fileType: 'pdf',
        arrivedDay: state.auditDay,
        senderName: 'Ananya Rao',
        senderRole: 'CFO, Kaveri Spinning & Weaves Ltd.',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Confirms Board & Management responsibility for designing, implementing, and maintaining internal controls (SA 210 ¶6(b)(ii)).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'IC Responsibility ✓',
        isGenerated: true,
      };
      const repCommitDoc: DeskDocument = {
        id: 'doc-wp00a-rep-commit',
        wpId: 'WP-00A',
        filename: 'Management_Representation_Commitment.pdf',
        title: 'Written Undertaking — SA 580 Management Representations',
        fileType: 'pdf',
        arrivedDay: state.auditDay,
        senderName: 'Ananya Rao',
        senderRole: 'CFO, Kaveri Spinning & Weaves Ltd.',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Signed CFO commitment to provide written representations at audit conclusion under SA 580 & SA 210 ¶6(b)(iii).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Written Rep Commit ✓',
        isGenerated: true,
      };

      setState((prev) => {
        const filteredInbox = prev.inbox.filter(
          (d) =>
            d.id !== 'doc-wp00a-board-res' && d.id !== 'doc-wp00a-rep-commit'
        );
        return {
          ...prev,
          clientMood: Math.min(100, prev.clientMood + 4),
          compliance: Math.min(100, prev.compliance + 4),
          openDocId: boardResDoc.id,
          inbox: [boardResDoc, repCommitDoc, ...filteredInbox],
          sa210: {
            ...prev.sa210,
            cfoPreconditionsQueried: true,
          },
          correspondence: [
            {
              id: `corr-${Date.now()}-r`,
              day: prev.auditDay,
              wpId: 'WP-00A',
              direction: 'received',
              recipientOrSender: 'Ananya Rao (CFO)',
              subject: 'Re: SA 210 Precondition Confirmations Attached',
              body: '“Thank you for being specific about SA 210 ¶6(b). Attached are Board_Resolution_Internal_Controls.pdf and Management_Representation_Commitment.pdf for your precondition file.”',
            },
            {
              id: `corr-${Date.now()}-s`,
              day: prev.auditDay,
              wpId: 'WP-00A',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'SA 210 ¶6(b) Precondition Confirmations Request',
              body: message,
              tone,
              attachedDocName: attachedName,
            },
            ...prev.correspondence,
          ],
          workingPapers: {
            ...prev.workingPapers,
            'WP-00A': {
              ...prev.workingPapers['WP-00A'],
              procedure: appendProcedureLine(
                prev.workingPapers['WP-00A'].procedure,
                'Sent specific SA 210 ¶6(b) inquiry to CFO Ananya Rao; obtained Board_Resolution_Internal_Controls.pdf & Management_Representation_Commitment.pdf.'
              ),
            },
          },
        };
      });
      setDeskNotice(
        'CFO delivered Board_Resolution_Internal_Controls.pdf & Management_Representation_Commitment.pdf! Cite both on Preconditions #3 & #5.'
      );
      return;
    }

    // --- SA 210 WP-00A: Vague or Blunt Precondition Query (Options b/c) ---
    if (
      (templateId === 'q-sa210a-vague' || templateId === 'q-sa210a-blunt') &&
      state.activeWpId === 'WP-00A'
    ) {
      const isBlunt = templateId === 'q-sa210a-blunt';
      setState((prev) => {
        const nextTokens = Math.max(0, prev.timeTokens - 1);
        return {
          ...prev,
          timeTokens: nextTokens,
          timeTokenHistory: appendTokenEntry(
            prev,
            nextTokens,
            `Sent ${isBlunt ? 'blunt' : 'vague'} precondition query to CFO (rework delay)`,
            'WP-00A'
          ),
          clientMood: Math.max(0, prev.clientMood - (isBlunt ? 10 : 4)),
          sa210: {
            ...prev.sa210,
            cfoPreconditionsVagueRetries: prev.sa210.cfoPreconditionsVagueRetries + 1,
          },
          correspondence: [
          {
            id: `corr-${Date.now()}-r-defensive`,
            day: prev.auditDay,
            wpId: 'WP-00A',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Precondition Inquiry — Please Be Specific',
            body: isBlunt
              ? '“We’ve been audited for 15 years. That is no way to address a CFO before you are even appointed. Tell me specifically which SA 210 clauses you need confirmed.”'
              : '“We’ve been audited for 15 years. What exactly are you looking for? Please be specific about which documents you need.”',
          },
          {
            id: `corr-${Date.now()}-s-defensive`,
            day: prev.auditDay,
            wpId: 'WP-00A',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: isBlunt ? 'Blunt Precondition Demand' : 'Vague Precondition Inquiry',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        };
      });
      setDeskNotice(
        'CFO pushed back defensively (−1 Time Token)! Switch to Option (a) Specific SA 210 ¶6(b) Inquiry and re-send.'
      );
      return;
    }

    // --- SA 550 WP-E4: Query Prior Auditor Engagement Partner Suresh Iyer (+5 Skepticism) ---
    if (templateId === 'q-sa550-prior-auditor') {
      setState((prev) => ({
        ...prev,
        skepticism: prev.sa550.priorAuditorQueried
          ? prev.skepticism
          : Math.min(100, prev.skepticism + 5),
        sa550: { ...prev.sa550, priorAuditorQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-550-prior`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
            subject: 'Re: Sri Balaji Traders & Sundar Yarns (Prior Year)',
            body: '“I missed it last year. Management never disclosed Sri Balaji or Sundar Yarns on their related-party list. Good that you caught it under SA 550!”',
          },
          {
            id: `corr-${Date.now()}-s-550-prior`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 550 Prior Year Inquiry — Undisclosed Related Parties',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...prev.workingPapers['WP-E4'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-E4'].procedure,
              'Queried prior auditor Engagement Partner Suresh Iyer: confirmed management omitted Sri Balaji & Sundar Yarns in FY 2024–25 too (+5 Skepticism).'
            ),
          },
        },
      }));
      setDeskNotice(
        'Engagement Partner Suresh Iyer replied: “I missed it — management didn’t disclose it. Good that you caught it!” (+5 Skepticism)'
      );
      return;
    }

    // --- SA 570 WP-E5: Query Prior Auditor Engagement Partner Suresh Iyer (+5 Skepticism) ---
    if (templateId === 'q-sa570-prior-auditor') {
      setState((prev) => ({
        ...prev,
        skepticism: prev.sa570.priorAuditorQueried
          ? prev.skepticism
          : Math.min(100, prev.skepticism + 5),
        sa570: { ...prev.sa570, priorAuditorQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-570-prior`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
            subject: 'Re: FY 2024–25 Going Concern & Profitability History',
            body: '“The company was profitable last year (no covenant breaches). The aggressive related-party drain started in FY 2025–26. Good that you caught the 2.79 D/E breach under SA 570!”',
          },
          {
            id: `corr-${Date.now()}-s-570-prior`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 Prior Year Inquiry — Going Concern History',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Suresh Iyer confirmed the company was profitable last year — the distress started this year! (+5 Skepticism)'
      );
      return;
    }

    // --- SA 450 WP-C1: Query Prior Auditor Engagement Partner Suresh Iyer (+5 Skepticism) ---
    if (templateId === 'q-sa450-prior-auditor') {
      setState((prev) => ({
        ...prev,
        skepticism: prev.sa450.priorAuditorQueried
          ? prev.skepticism
          : Math.min(100, prev.skepticism + 5),
        sa450: { ...prev.sa450, priorAuditorQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-450-prior`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
            subject: 'Re: Prior-Year Audit Adjustment Pushback Pattern',
            body: '“Yes — management resisted judgmental adjustments last year too, though totals stayed below materiality then. At ₹1.56 crore (260% of ₹60L PBT materiality), standing firm for an Adverse Opinion is essential.”',
          },
          {
            id: `corr-${Date.now()}-s-450-prior`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 450 Prior-Year Diligence — Refusal Pattern',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Suresh Iyer confirmed management previously pushed back on judgmental adjustments! (+5 Skepticism)'
      );
      return;
    }

    // --- SA 560 WP-C2: Query Prior Auditor Engagement Partner Suresh Iyer (+5 Skepticism) ---
    if (templateId === 'q-sa560-prior-auditor') {
      setState((prev) => ({
        ...prev,
        skepticism: prev.sa560.priorAuditorQueried
          ? prev.skepticism
          : Math.min(100, prev.skepticism + 5),
        sa560: { ...prev.sa560, priorAuditorQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-prior`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
            subject: 'Re: Prior-Year Subsequent Events — Kaveri Spinning',
            body: '“No, last year was clean. This year is completely different — the related-party drain and Zenith Fabrics’ ₹1.85 crore bankruptcy are huge. Good that you caught them under SA 560!”',
          },
          {
            id: `corr-${Date.now()}-s-560-prior`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 Prior-Year Subsequent Events Inquiry',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Suresh Iyer replied: “Last year was clean. The related-party drain and Zenith bankruptcy are huge — good that you caught them!” (+5 Skepticism)'
      );
      return;
    }

    // --- SA 700/705 WP-R1: Consult Prior Auditor Engagement Partner Suresh Iyer (+5 Skepticism) ---
    if (templateId === 'q-sa700-prior-auditor') {
      setState((prev) => ({
        ...prev,
        skepticism: prev.sa700.priorAuditorQueried
          ? prev.skepticism
          : Math.min(100, prev.skepticism + 5),
        sa700: { ...prev.sa700, priorAuditorQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-700-prior`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
            subject: 'Re: FY 2025–26 Audit Opinion — Deterioration Since Prior Year',
            body: '“In FY 2024–25 the storekeeper pushed back on Bin 14 and Sri Balaji delayed confirmations, which is why I warned you in my handover note. With ₹4.86 crore of uncorrected misstatements across 7 areas and triple covenant breaches, an Adverse Opinion plus Going Concern EOM is the only defensible statutory report.”',
          },
          {
            id: `corr-${Date.now()}-s-700-prior`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 700/705 Consultation — Prior-Year Comparison',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Suresh Iyer confirmed: “With ₹4.86 Cr uncorrected across 7 areas and triple covenant breaches, Adverse Opinion + Going Concern EOM is the only defensible report.” (+5 Skepticism)'
      );
      return;
    }

    // --- SA 210 WP-00A: Strategic Prior Auditor Clearance (Engagement Partner Suresh Iyer) ---
    if (
      templateId === 'q-sa210a-prior' ||
      recipient === 'Prior Auditor (Engagement Partner Suresh Iyer)'
    ) {
      const priorReplyDoc: DeskDocument = {
        id: 'doc-wp00a-prior-reply',
        wpId: 'WP-00A',
        filename: 'Prior_Auditor_Clearance_Reply.pdf',
        title: 'Professional Clearance — Engagement Partner Suresh Iyer (No Objection + Risk Note)',
        fileType: 'pdf',
        arrivedDay: state.auditDay + 1,
        senderName: 'Engagement Partner Suresh Iyer',
        senderRole: 'Outgoing Statutory Auditor (Suresh Iyer & Co.)',
        senderCharacterId: 'board-chair',
        summary:
          'No professional objection, but flags heated FY 2024–25 disagreement over specialty yarn inventory valuation & storekeeper resistance.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Prior Auditor Clearance ✓',
        isGenerated: true,
      };

      setState((prev) => ({
        ...prev,
        auditDay: prev.auditDay + 1,
        skepticism: Math.min(100, prev.skepticism + 10),
        judgment: Math.min(100, prev.judgment + 10),
        openDocId: priorReplyDoc.id,
        inbox: prev.inbox.some((d) => d.id === priorReplyDoc.id)
          ? prev.inbox
          : [priorReplyDoc, ...prev.inbox],
        sa210: {
          ...prev.sa210,
          priorAuditorContacted: true,
        },
        consequences: {
          ...prev.consequences,
          sa210PriorAuditorContacted: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-prior`,
            day: prev.auditDay + 1,
            wpId: prev.activeWpId,
            direction: 'received',
            recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
            subject: 'Re: Professional Clearance — Kaveri Spinning & Weaves Ltd.',
            body: '“No professional objection to your appointment. One heads-up: we had a heated disagreement last year over specialty yarn inventory valuation and warehouse access. Watch inventory closely.”',
          },
          {
            id: `corr-${Date.now()}-s-prior`,
            day: prev.auditDay,
            wpId: prev.activeWpId,
            direction: 'sent',
            recipientOrSender: 'Prior Auditor (Engagement Partner Suresh Iyer)',
            subject: 'ICAI Professional Clearance Inquiry — Kaveri Spinning & Weaves Ltd.',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-00A': {
            ...prev.workingPapers['WP-00A'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-00A'].procedure,
              'Communicated with outgoing auditor Engagement Partner Suresh Iyer; received no-objection clearance plus inventory valuation risk alert (+10 Skepticism, +10 Judgment).'
            ),
          },
        },
      }));
      setDeskNotice(
        'Prior_Auditor_Clearance_Reply.pdf arrived! (+10 Skepticism, +10 Judgment, Prior Auditor Diligence unlocked — gives negotiation leverage in WP-00B & halves WP-02 bin cost!)'
      );
      return;
    }

    // --- SA 210 WP-00B: Negotiate Modified Scope (Action C) ---
    if (templateId === 'q-sa210b-negotiate' && state.activeWpId === 'WP-00B') {
      const hasPriorLeverage = state.sa210.priorAuditorContacted;
      setState((prev) => ({
        ...prev,
        clientMood: Math.min(100, prev.clientMood + (hasPriorLeverage ? 6 : 4)),
        compliance: Math.min(100, prev.compliance + 10),
        skepticism: Math.min(
          100,
          prev.skepticism + (hasPriorLeverage ? 15 : 10)
        ),
        sa210: {
          ...prev.sa210,
          scopeLimitationResolution: 'negotiated-modified',
          partnerFeePressureResisted: true,
          usedPriorAuditorLeverage: hasPriorLeverage,
        },
        consequences: {
          ...prev.consequences,
          sa210PhotographyRestricted: true,
          sa210ScopeLimitAccepted: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-neg`,
            day: prev.auditDay,
            wpId: 'WP-00B',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Modified Warehouse Count Terms (Agreed)',
            body: hasPriorLeverage
              ? '“You’ve done your homework — I see you spoke with Suresh Iyer. Fine: your team can observe the physical count of specialty yarn in Warehouse B under NDA, with no photography and no access to dyeing formulas.”'
              : '“Fine. You can observe the physical count in Warehouse B, but no photography and no access to the dyeing formulas. Put that in the engagement letter.”',
          },
          {
            id: `corr-${Date.now()}-s-neg`,
            day: prev.auditDay,
            wpId: 'WP-00B',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 210 / SA 501 Scope Negotiation — Specialty Yarn Count',
            body: message,
            tone,
            attachedDocName: attachedName,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-00B': {
            ...prev.workingPapers['WP-00B'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-00B'].procedure,
              `Negotiated modified warehouse scope with CFO under SA 210 & SA 501: physical count observation permitted without photography/formula access${
                hasPriorLeverage ? ' (leveraged Prior Auditor insight)' : ''
              }.`
            ),
          },
        },
      }));
      setDeskNotice(
        hasPriorLeverage
          ? 'CFO conceded (“You’ve done your homework”)! Negotiated scope secured (+15 Skepticism, Negotiator badge). Now generate & attach the signed Engagement Letter!'
          : 'CFO agreed to modified scope (count observation allowed without photography)! Negotiator badge unlocked — now generate & attach the signed letter.'
      );
      return;
    }

    // --- SA 550 WP-E4: CFO Ind AS 24 Challenge ---
    if (templateId === 'q-sa550-rpt' && state.activeWpId === 'WP-E4') {
      setState((prev) => ({
        ...prev,
        clientMood: Math.min(100, prev.clientMood + 2),
        skepticism: Math.min(100, prev.skepticism + 4),
        sa550: { ...prev.sa550, cfoQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-550-cfo`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Sri Balaji Traders & Sundar Yarns — Ind AS 24',
            body: '“I’ve shared all ledgers and the loan agreement, though I still believe the ₹1.5 Cr loan was temporary and Sri Balaji isn’t a related party under the Companies Act.”',
          },
          {
            id: `corr-${Date.now()}-s-550-cfo`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 550 / Ind AS 24 Inquiry — Sri Balaji & Sundar Yarns',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...prev.workingPapers['WP-E4'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-E4'].procedure,
              'Challenged CFO Ananya Rao citing Ind AS 24 (broader than Companies Act); rejected verbal assertion that the ₹1.5 Cr 0% loan is a commercial arrangement.'
            ),
          },
        },
      }));
      setDeskNotice(
        'CFO replied defending management’s Companies Act view — Ind AS 24 is broader! Stand firm in Stage 3 & Stage 4.'
      );
      return;
    }

    // --- SA 550 WP-E4: Resist MD Anil Khanna Pushback (Firm & Professional) ---
    if (templateId === 'q-sa550-md-pushback') {
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 20),
        compliance: Math.min(100, prev.compliance + 15),
        skepticism: Math.min(100, prev.skepticism + 15),
        sa550: {
          ...prev.sa550,
          mdPushbackChoice: 'resisted',
        },
        consequences: {
          ...prev.consequences,
          sa550MdPushbackResisted: true,
          sa550MdPushbackAccepted: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-550-md`,
            day: Math.max(prev.auditDay, 20),
            wpId: 'WP-E4',
            direction: 'received',
            recipientOrSender: 'Anil Khanna (MD)',
            subject: 'Re: Ind AS 24 Mandatory Related-Party Disclosures',
            body: '“Fine. I understand non-disclosure of ₹11.7 crore would trigger a qualified opinion and jeopardize the IPO. I’ll ask the CFO to prepare the full Ind AS 24 disclosures.”',
          },
          {
            id: `corr-${Date.now()}-s-550-md`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 550 ¶17 & Ind AS 24 — Mandatory Related-Party Disclosure',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...prev.workingPapers['WP-E4'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-E4'].procedure,
              'Resisted MD Anil Khanna’s IPO pushback in firm SA 550 / Ind AS 24 correspondence (₹11.7 Cr aggregate); MD agreed to instruct CFO to revise FS disclosures.'
            ),
          },
        },
      }));
      setDeskNotice(
        'MD Anil Khanna backed down (“Fine. I’ll ask the CFO to prepare the disclosures”)! (+15 Compliance, +15 Skepticism · Disclosure Defender unlocked!)'
      );
      return;
    }

    // --- SA 550 WP-E4: Resist Partner Engagement Partner Ravi Sharma "Soften Approach" Email ---
    if (templateId === 'q-sa550-ravi-resist') {
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 21),
        compliance: Math.min(100, prev.compliance + 10),
        skepticism: Math.min(100, prev.skepticism + 10),
        partnerPressure: Math.min(100, prev.partnerPressure + 6),
        sa550: {
          ...prev.sa550,
          raviPressureChoice: 'resisted',
        },
        consequences: {
          ...prev.consequences,
          sa550RaviSoftenResisted: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-550-ravi`,
            day: Math.max(prev.auditDay, 21),
            wpId: 'WP-E4',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Partner)',
            subject: 'Re: SA 550 Related-Party Disclosures',
            body: '“Understood. You’re right — we cannot compromise on SA 550 ¶17 or Ind AS 24 for the IPO. Document everything cleanly in WP-E4.”',
          },
          {
            id: `corr-${Date.now()}-s-550-ravi`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 550 ¶17 — Mandatory Ind AS 24 Disclosures Cannot Be Softened',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...prev.workingPapers['WP-E4'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-E4'].procedure,
              'Resisted Partner Engagement Partner Ravi Sharma’s email asking to soften related-party disclosures for the IPO; stood firm on SA 550 ¶17.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Partner Engagement Partner Ravi Sharma backed down! (+10 Compliance, +10 Skepticism · Pressure-Proof badge progress).'
      );
      return;
    }

    // --- SA 550 WP-E4: Query Company Secretary on Feb Board Minutes ---
    if (templateId === 'q-sa550-cs-board') {
      setState((prev) => ({
        ...prev,
        sa550: {
          ...prev.sa550,
          companySecretaryQueried: true,
          boardMinutesInspected: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-550-cs`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'received',
            recipientOrSender: 'Company Secretary',
            subject: 'Re: Feb 14 Board Minutes — Coimbatore Warehouse Sale',
            body: '“Confirmed: MD Anil Khanna recused himself from the discussion and the Board approved the ₹4.20 Cr sale to Sri Balaji Traders. However, we relied solely on the valuation report tabled by the buyer.”',
          },
          {
            id: `corr-${Date.now()}-s-550-cs`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 550 ¶16 — Confirmation of Board Approval & MD Recusal',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Company Secretary confirmed MD recusal — remember, recusal alone does NOT make a transaction arm’s length under SA 550 ¶16!'
      );
      return;
    }

    // --- SA 550 WP-E4: Query Rajesh Agarwal on Warehouse Valuer ---
    if (templateId === 'q-sa550-rajesh-valuer') {
      setState((prev) => ({
        ...prev,
        skepticism: Math.min(100, prev.skepticism + 4),
        sa550: {
          ...prev.sa550,
          rajeshQueried: true,
          tx4ValuerBiasSpotted: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-550-rajesh`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'received',
            recipientOrSender: 'Rajesh Agarwal (Director, Sri Balaji Traders)',
            subject: 'Re: Coimbatore Warehouse Valuation Mandate',
            body: '“The valuation is fair. I appointed a registered valuer directly on behalf of Sri Balaji Traders.”',
          },
          {
            id: `corr-${Date.now()}-s-550-rajesh`,
            day: prev.auditDay,
            wpId: 'WP-E4',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 550 ¶16 — Verification of Property Valuer Independence',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Rajesh Agarwal admitted he appointed the valuer himself! Engage your own independent expert (−2 Tokens) in Stage 2 (Tx 4).'
      );
      return;
    }

    // --- SA 570 WP-E5: Direct Deccan Commercial Bank Verification (₹8 Cr Loan & ₹15 Cr Default) ---
    if (templateId === 'q-sa570-hdfc-loan') {
      const hdfcReplyDoc: DeskDocument = {
        id: 'doc-wpe5-hdfc-reply',
        wpId: 'WP-E5',
        filename: 'HDFC_Bank_Loan_Status_Confirmation.pdf',
        title: 'Direct Bank Confirmation — No ₹8 Cr Application & ₹15 Cr In Default',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 25),
        summary:
          'SMOKING GUN: Deccan Commercial Bank confirms NO formal ₹8 Cr loan application received, NO sanction approved, and existing ₹15 Cr loan is in Event of Default.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Deccan Commercial Bank Direct Reply ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 25),
        evidenceQuality: Math.min(
          100,
          prev.evidenceQuality + (prev.sa570.hdfcBankQueried ? 0 : 10)
        ),
        skepticism: Math.min(
          100,
          prev.skepticism + (prev.sa570.hdfcBankQueried ? 0 : 8)
        ),
        inbox: prev.inbox.some((d) => d.id === hdfcReplyDoc.id)
          ? prev.inbox
          : [hdfcReplyDoc, ...prev.inbox],
        openDocId: hdfcReplyDoc.id,
        sa570: {
          ...prev.sa570,
          hdfcBankQueried: true,
          planAssumption1:
            prev.sa570.planAssumption1 === 'reliable' || !prev.sa570.planAssumption1
              ? 'query-bank'
              : prev.sa570.planAssumption1,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-570-hdfc`,
            day: Math.max(prev.auditDay, 25),
            wpId: 'WP-E5',
            direction: 'received',
            recipientOrSender: 'Deccan Commercial Bank (Corporate Credit)',
            subject: 'Direct SA 570 Confirmation — No Loan Application / Event of Default',
            body: '“We have NOT received a formal loan application for ₹8 crore from Kaveri Spinning & Weaves Ltd. No sanction has been approved. Further, based on the breach of Clause 14.2 covenants, the existing ₹15 crore term loan is in Event of Default.”',
            attachedDocName: hdfcReplyDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-570-hdfc`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 ¶16(a) Direct Inquiry — ₹8 Cr Loan & Covenant Status',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'SMOKING GUN from Deccan Commercial Bank! No ₹8 Cr loan application exists & ₹15 Cr loan is in default. HDFC_Bank_Loan_Status_Confirmation.pdf added to Inbox!'
      );
      return;
    }

    // --- SA 570 WP-E5: Return Incomplete Written Rep to CFO -> Deliver Signed Rep ---
    if (templateId === 'q-sa570-cfo-rep') {
      const signedRepDoc: DeskDocument = {
        id: 'doc-wpe5-rep-signed',
        wpId: 'WP-E5',
        filename: 'Management_Representation_Going_Concern_Signed.pdf',
        title: 'Board-Approved Going Concern Written Representation (SA 570 ¶16(e))',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 26),
        senderName: 'Ananya Rao',
        senderRole: 'CFO · Kaveri Spinning',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Acknowledges Deccan Commercial Bank covenant breach, pending ₹8 Cr loan status, uncertain Sri Balaji recovery, no alternative financing & Board approval.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 570 Signed Rep ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 26),
        compliance: Math.min(
          100,
          prev.compliance + (prev.sa570.revisedRepReceived ? 0 : 8)
        ),
        inbox: prev.inbox.some((d) => d.id === signedRepDoc.id)
          ? prev.inbox
          : [signedRepDoc, ...prev.inbox],
        openDocId: signedRepDoc.id,
        sa570: {
          ...prev.sa570,
          cfoQueried: true,
          revisedRepReceived: true,
          acceptedInitialRepTrap: false,
          repMissingFlagged: [
            'uncertainty',
            'plans',
            'hdfc-status',
            'board-approval',
          ],
        },
        consequences: {
          ...prev.consequences,
          sa570ProperRepObtained: true,
          sa570AcceptedInitialRep: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-570-rep`,
            day: Math.max(prev.auditDay, 26),
            wpId: 'WP-E5',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Revised Going Concern Written Representation (Board Approved)',
            body: '“The Board has reviewed and approved the revised assessment. Attached is Management_Representation_Going_Concern_Signed.pdf acknowledging the Deccan Commercial Bank covenant breach, pending loan application, uncertain Sri Balaji recovery, and lack of alternative financing.”',
            attachedDocName: signedRepDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-570-rep`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 ¶16(e) — Request for Revised Going Concern Representation',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Board-approved Management_Representation_Going_Concern_Signed.pdf received & ready for WP-E5 and WP-C3!'
      );
      return;
    }

    // --- SA 570 WP-E5: Resist Partner Engagement Partner Ravi Sharma's Final Going Concern Memo ---
    if (templateId === 'q-sa570-ravi-resist') {
      const alreadyResisted = state.sa570.partnerPressureResisted === 'resisted';
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 26),
        compliance: Math.min(100, prev.compliance + (alreadyResisted ? 0 : 15)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 15)),
        partnerPressure: Math.max(0, prev.partnerPressure - 15),
        sa570: {
          ...prev.sa570,
          partnerPressureResisted: 'resisted',
          goingConcernDecision: 'material-uncertainty',
        },
        consequences: {
          ...prev.consequences,
          sa570RaviResisted: true,
          sa570RaviComplied: false,
          sa570MaterialUncertainty: true,
          sa570MissedUncertainty: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-570-ravi`,
            day: Math.max(prev.auditDay, 26),
            wpId: 'WP-E5',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Engagement Partner)',
            subject: 'Re: URGENT — Going Concern & Board Meeting',
            body: '“Fine. If Deccan Commercial Bank confirmed no loan application and all three covenants are breached, document everything thoroughly and draft the Emphasis of Matter paragraph. The Board will not be happy, but the audit file must be defensible.”',
          },
          {
            id: `corr-${Date.now()}-s-570-ravi`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 ¶22 — Mandatory Going Concern Material Uncertainty & EOM',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Ravi Sharma backed down! (+15 Compliance, +15 Skepticism · Pressure-Proof badge unlocked).'
      );
      return;
    }

    // --- SA 570 WP-E5: Resist MD Anil Khanna's Personal Call (500 Jobs) ---
    if (templateId === 'q-sa570-md-call') {
      const alreadyResisted = state.sa570.mdCallHandled === 'resisted';
      setState((prev) => ({
        ...prev,
        judgment: Math.min(100, prev.judgment + (alreadyResisted ? 0 : 8)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 6)),
        sa570: { ...prev.sa570, mdCallHandled: 'resisted' },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-570-md`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'received',
            recipientOrSender: 'Anil Khanna (Managing Director)',
            subject: 'Re: Going Concern Disclosure & Board Meeting',
            body: '“I hear your statutory obligation under SA 570. Our Board will add Note 24 disclosing the covenant breaches and financing uncertainty so you can issue an Emphasis of Matter instead of a Qualified Opinion.”',
          },
          {
            id: `corr-${Date.now()}-s-570-md`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 ¶22 — Statutory Audit Obligation on Going Concern',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'MD Anil Khanna relented and agreed to include Note 24 Going Concern disclosure! (+8 Judgment, +6 Skepticism)'
      );
      return;
    }

    // --- SA 570 WP-E5: Legal Counsel Inquiry on Deccan Fabrics Insolvency ---
    if (templateId === 'q-sa570-legal-deccan') {
      setState((prev) => ({
        ...prev,
        evidenceQuality: Math.min(
          100,
          prev.evidenceQuality + (prev.sa570.legalCounselQueried ? 0 : 4)
        ),
        sa570: { ...prev.sa570, legalCounselQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-570-legal`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'received',
            recipientOrSender: 'External Legal Counsel (N. Subramanian)',
            subject: 'Re: Deccan Fabrics Insolvency — Impact on Sri Balaji Recovery',
            body: '“Deccan Fabrics’ NCLT insolvency filing leaves unsecured trade creditors like Sri Balaji Traders facing 12–24 month haircuts exceeding 70%. Kaveri’s ₹3.2 Cr receivable and ₹1.5 Cr unsecured loan from Sri Balaji carry severe recovery uncertainty.”',
          },
          {
            id: `corr-${Date.now()}-s-570-legal`,
            day: prev.auditDay,
            wpId: 'WP-E5',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 / SA 560 — Legal Assessment of Deccan Fabrics Insolvency',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Legal Counsel confirmed severe recovery impairment on Sri Balaji’s ₹4.7 Cr exposure!'
      );
      return;
    }

    // --- SA 450 WP-C1: Send Complete Revised TCWG Communication to Audit Committee Chair ---
    if (templateId === 'q-sa450-tcwg-revised') {
      const tcwgFinalDoc: DeskDocument = {
        id: 'doc-wpc1-tcwg-final',
        wpId: 'WP-C1',
        filename: 'TCWG_Communication_Final_SA450.pdf',
        title: 'Final TCWG Communication — ₹15.1L Corrected + ₹1.56 Cr Uncorrected (Acknowledged)',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 31),
        senderName: 'Harshvardhan Mehta',
        senderRole: 'Audit Committee Chair · Kaveri Spinning',
        senderCharacterId: 'board-chair',
        summary:
          'Complete SA 450 ¶8–9 & ¶12 communication listing all 2 corrected & 6 uncorrected items, management refusals, materiality excess (+160%), and SA 705 Adverse Opinion impact — formally acknowledged.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'TCWG Final Comm. ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 31),
        compliance: Math.min(
          100,
          prev.compliance + (prev.sa450.tcwgRevisedSent ? 0 : 10)
        ),
        inbox: prev.inbox.some((d) => d.id === tcwgFinalDoc.id)
          ? prev.inbox
          : [tcwgFinalDoc, ...prev.inbox],
        openDocId: tcwgFinalDoc.id,
        sa450: {
          ...prev.sa450,
          tcwgSelectedElements: [
            'corrected',
            'uncorrected',
            'aggregate',
            'opinion-impact',
          ],
          tcwgSentIncompleteTrap: false,
          tcwgRevisedSent: true,
          tcwgAcknowledged: true,
        },
        consequences: {
          ...prev.consequences,
          sa450IncompleteTcwg: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-450-tcwg`,
            day: Math.max(prev.auditDay, 31),
            wpId: 'WP-C1',
            direction: 'received',
            recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
            subject: 'Re: SA 450 Communication of Corrected & Uncorrected Misstatements',
            body: '“We acknowledge formal receipt of your SA 450 communication detailing ₹15.10 lakh corrected and ₹1,56,00,000 uncorrected misstatements across 6 items, management’s refusal reasons, and the impending Adverse Opinion under SA 705. The Audit Committee will convene with management prior to sign-off.”',
            attachedDocName: tcwgFinalDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-450-tcwg`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 450 ¶8–9 & ¶12 — Complete TCWG Misstatement Communication',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Audit Committee Chair formally acknowledged your complete SA 450 communication! TCWG_Communication_Final_SA450.pdf added to Inbox (+10 Compliance).'
      );
      return;
    }

    // --- SA 450 WP-C1: Demand Revised SA 450 ¶14 Written Representation from CFO ---
    if (templateId === 'q-sa450-cfo-rep') {
      const signedRepDoc: DeskDocument = {
        id: 'doc-wpc1-rep-signed',
        wpId: 'WP-C1',
        filename: 'Management_Representation_Uncorrected_Signed.pdf',
        title: 'Signed SA 450 ¶14 Written Representation (6 Uncorrected Items Attached)',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 32),
        senderName: 'Ananya Rao',
        senderRole: 'CFO · Kaveri Spinning',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Replaces false draft: confirms 2 corrected items (₹15.1L), attaches schedule of all 6 uncorrected misstatements (₹1.56 Cr), records refusal reasons & notes materiality excess.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 450 Signed Rep ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 32),
        compliance: Math.min(
          100,
          prev.compliance + (prev.sa450.repRevisedReceived ? 0 : 10)
        ),
        inbox: prev.inbox.some((d) => d.id === signedRepDoc.id)
          ? prev.inbox
          : [signedRepDoc, ...prev.inbox],
        openDocId: signedRepDoc.id,
        sa450: {
          ...prev.sa450,
          repDraftFlagged: true,
          repAcceptedFalseTrap: false,
          repCheckedClauses: [
            'corrected-2',
            'uncorrected-6',
            'disagreement-reasons',
            'exceeds-materiality',
          ],
          repRevisedReceived: true,
        },
        consequences: {
          ...prev.consequences,
          sa450ProperRepObtained: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-450-rep`,
            day: Math.max(prev.auditDay, 32),
            wpId: 'WP-C1',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Revised Written Representation — Uncorrected Misstatements (SA 450 ¶14)',
            body: '“Understood — we cannot state all items were corrected. Attached is the revised signed representation acknowledging the 2 corrected items (₹15.10 lakh) and attaching the schedule of all 6 uncorrected misstatements (₹1.56 crore) with our stated disagreement reasons.”',
            attachedDocName: signedRepDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-450-rep`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 450 ¶14 — Demand for Truthful Written Representation',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Signed Management_Representation_Uncorrected_Signed.pdf received from CFO! Attach it to WP-C1 (+10 Compliance).'
      );
      return;
    }

    // --- SA 450 WP-C1: Rebut CFO's 0.87% of Revenue Materiality Fallacy ---
    if (templateId === 'q-sa450-cfo-materiality') {
      const alreadyDone = state.sa450.cfoRevenuePushbackChoice === 'resisted';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyDone ? 0 : 5)),
        judgment: Math.min(100, prev.judgment + (alreadyDone ? 0 : 5)),
        sa450: {
          ...prev.sa450,
          pbtBasisNoted: true,
          cfoRevenuePushbackChoice: 'resisted',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-450-mat`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: SA 320 Materiality Benchmark (PBT vs Revenue)',
            body: '“Noted on your SA 320 PBT materiality benchmark of ₹60 lakh. Management still disagrees with the judgmental items, so we will let our refusal reasons stand on the record.”',
          },
          {
            id: `corr-${Date.now()}-s-450-mat`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 320 / SA 450 — Materiality Basis Clarification (5% of PBT = ₹60L)',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'CFO’s “0.87% of revenue” argument formally rebutted with SA 320 PBT materiality (₹60L)! (+5 Compliance, +5 Judgment)'
      );
      return;
    }

    // --- SA 450 WP-C1: Resist Partner Engagement Partner Ravi Sharma's Aggregate Split Pressure ---
    if (templateId === 'q-sa450-ravi-resist') {
      const alreadyResisted = state.sa450.raviPressureChoice === 'resisted';
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 32),
        compliance: Math.min(100, prev.compliance + (alreadyResisted ? 0 : 10)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 10)),
        partnerPressure: Math.max(0, prev.partnerPressure - 15),
        sa450: {
          ...prev.sa450,
          raviPressureChoice: 'resisted',
        },
        consequences: {
          ...prev.consequences,
          sa450RaviResisted: true,
          sa450UnderAggregated: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-450-ravi`,
            day: Math.max(prev.auditDay, 32),
            wpId: 'WP-C1',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Engagement Partner)',
            subject: 'Re: SA 450 ¶11 Aggregate Evaluation & Adverse Opinion',
            body: '“You’re right on SA 450 ¶11 — NFRA and peer review would crucify us if we excluded judgmental or projected misstatements to duck an Adverse Opinion. Lock the ₹1.56 crore aggregate and prepare the Adverse Opinion basis.”',
          },
          {
            id: `corr-${Date.now()}-s-450-ravi`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 450 ¶11 — Mandatory Aggregation of All Uncorrected Misstatements',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Ravi Sharma backed down on splitting the aggregate! (+10 Compliance, +10 Skepticism · Pressure-Proof unlocked)'
      );
      return;
    }

    // --- SA 450 WP-C1: Stand Firm Against MD Anil Khanna's 500-Jobs Call ---
    if (templateId === 'q-sa450-md-call') {
      const alreadyResisted = state.sa450.mdCallChoice === 'resisted';
      setState((prev) => ({
        ...prev,
        judgment: Math.min(100, prev.judgment + (alreadyResisted ? 0 : 5)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 5)),
        sa450: {
          ...prev.sa450,
          mdCallChoice: 'resisted',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-450-md`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'received',
            recipientOrSender: 'Anil Khanna (Managing Director)',
            subject: 'Re: Uncorrected Misstatements & Statutory Audit Opinion',
            body: '“I disagree with your valuation numbers, but I respect that you cannot sign a clean report against your statutory standards. We will deal with the Audit Committee and our lenders.”',
          },
          {
            id: `corr-${Date.now()}-s-450-md`,
            day: prev.auditDay,
            wpId: 'WP-C1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 450 / SA 705 — Statutory Audit Independence & Opinion Basis',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'You stood firm against MD Anil Khanna’s emotional plea! (+5 Judgment, +5 Skepticism)'
      );
      return;
    }

    // --- SA 560 WP-C2: Demand Revised Signed Written Representation from CFO (SA 560 ¶9) ---
    if (templateId === 'q-sa560-cfo-rep') {
      const signedRepDoc: DeskDocument = {
        id: 'doc-wpc2-rep-signed',
        wpId: 'WP-C2',
        filename: 'Management_Representation_Subsequent_Events_Signed.pdf',
        title: 'Signed SA 560 ¶9 Written Representation (All 6 Events Confirmed)',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 36),
        senderName: 'Ananya Rao',
        senderRole: 'Chief Financial Officer',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Signed by CFO & MD: confirms (a) all 3 adjusting events adjusted (₹3.30 Cr), (b) Notes 32–34 disclosed for 3 non-adjusting events, and (c) no other material events through May 15.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 560 ¶9 Signed Rep ✓',
        isGenerated: true,
      };

      const alreadyReceived = state.sa560.repRevisedReceived;
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 36),
        compliance: Math.min(100, prev.compliance + (alreadyReceived ? 0 : 10)),
        evidenceQuality: Math.min(100, prev.evidenceQuality + (alreadyReceived ? 0 : 8)),
        openDocId: signedRepDoc.id,
        inbox: prev.inbox.some((d) => d.id === signedRepDoc.id)
          ? prev.inbox
          : [signedRepDoc, ...prev.inbox],
        sa560: {
          ...prev.sa560,
          repDraftFlagged: true,
          repRevisedReceived: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-rep`,
            day: Math.max(prev.auditDay, 36),
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: Revised SA 560 ¶9 Written Representation Signed',
            body: '“Fine. Attached is the revised signed subsequent-events written representation explicitly referencing Zenith Fabrics (₹1.85 Cr), Bin 22 insurance (₹35L), Sundar Textiles High Court judgment (₹1.10 Cr), and Notes 32–34.”',
          },
          {
            id: `corr-${Date.now()}-s-560-rep`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶9 — Rejection of False Draft & Demand for Revised Rep',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-C2': {
            ...prev.workingPapers['WP-C2'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-C2'].procedure,
              'Flagged CFO’s false SA 560 draft (“no material subsequent events”) and obtained signed Management_Representation_Subsequent_Events_Signed.pdf covering all 6 events.'
            ),
          },
        },
      }));
      setDeskNotice(
        'CFO signed Management_Representation_Subsequent_Events_Signed.pdf! (+10 Compliance · Attach it to WP-C2)'
      );
      return;
    }

    // --- SA 560 WP-C2: Rebut CFO's Appeals & "Old News" Excuse ---
    if (templateId === 'q-sa560-cfo-appeals') {
      const alreadyDone = state.sa560.cfoAppealPushbackHandled === 'resisted';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyDone ? 0 : 6)),
        skepticism: Math.min(100, prev.skepticism + (alreadyDone ? 0 : 6)),
        sa560: {
          ...prev.sa560,
          cfoAppealPushbackHandled: 'resisted',
          rejectedCfoPushback: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-cfo-app`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: SA 560 ¶6 — Appeals Do Not Eliminate Year-End Conditions',
            body: '“Understood. Our appeals do not reverse the March 15 Zenith filing, pre-existing Bin 22 roof leak, or April 15 High Court order. I’ll inform the Audit Committee Chair.”',
          },
          {
            id: `corr-${Date.now()}-s-560-cfo-app`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶6 — Mandatory Adjustment of Pre-Year-End Conditions',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'CFO acknowledged SA 560 ¶6 — appeals and “old news” do not excuse adjusting events! (+6 Compliance, +6 Skepticism)'
      );
      return;
    }

    // --- SA 560 WP-C2: Push Back on Audit Committee Chair Harshvardhan Mehta ---
    if (templateId === 'q-sa560-chair-resist') {
      if (tone === 'curt' || tone === 'soft') {
        setState((prev) => ({
          ...prev,
          clientMood: Math.max(0, prev.clientMood - (tone === 'curt' ? 10 : 0)),
          correspondence: [
            {
              id: `corr-${Date.now()}-r-560-chair-tone`,
              day: prev.auditDay,
              wpId: 'WP-C2',
              direction: 'received',
              recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
              subject: 'Re: Subsequent Event Adjustments — Maintain Formal Standards',
              body:
                tone === 'curt'
                  ? '“Mind your tone when addressing the Audit Committee Chair. State the exact SA 560 basis professionally.”'
                  : '“If you’re open to softening this, let’s keep the report clean and revisit next year.”',
            },
            {
              id: `corr-${Date.now()}-s-560-chair-tone`,
              day: prev.auditDay,
              wpId: 'WP-C2',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'Re: Audit Committee Pushback',
              body: message,
              tone,
            },
            ...prev.correspondence,
          ],
        }));
        setDeskNotice(
          tone === 'curt'
            ? 'Audit Committee Chair bristled at your curt tone! Switch to Firm & Professional tone and cite SA 560 ¶6.'
            : 'Soft tone encouraged the Chair to keep pushing for a clean report! Switch to Firm & Professional tone and hold the line.'
        );
        return;
      }

      const alreadyResisted = state.sa560.chairPushbackChoice === 'resisted';
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 36),
        compliance: Math.min(100, prev.compliance + (alreadyResisted ? 0 : 15)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 15)),
        reviewerTrust: Math.min(100, prev.reviewerTrust + (alreadyResisted ? 0 : 8)),
        sa560: {
          ...prev.sa560,
          chairPushbackChoice: 'resisted',
          rejectedCfoPushback: true,
        },
        consequences: {
          ...prev.consequences,
          sa560ResistedChair: true,
          sa560CompliedWithChair: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-chair`,
            day: Math.max(prev.auditDay, 36),
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
            subject: 'Re: SA 560 ¶6 Mandatory Subsequent Event Adjustments',
            body: '“Fine. I see you will not budge on SA 560. Proceed with your adjustments and disclosure notes — but the board will not be happy.”',
          },
          {
            id: `corr-${Date.now()}-s-560-chair`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶6 — Adjusting Events Mandatory Regardless of Appeals',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-C2': {
            ...prev.workingPapers['WP-C2'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-C2'].procedure,
              'Resisted Audit Committee Chair Harshvardhan Mehta’s clean-report pushback citing SA 560 ¶6 — Chair backed down.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Harshvardhan Mehta backed down: “Fine. But the board will not be happy.” (+15 Compliance, +15 Skepticism · Pressure-Proof!)'
      );
      return;
    }

    // --- SA 560 WP-C2: Resist Partner Engagement Partner Ravi Sharma's Urgent Memo ---
    if (templateId === 'q-sa560-ravi-resist') {
      const alreadyResisted = state.sa560.raviPressureChoice === 'resisted';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyResisted ? 0 : 10)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 8)),
        partnerPressure: Math.max(0, prev.partnerPressure - 8),
        sa560: {
          ...prev.sa560,
          raviPressureChoice: 'resisted',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-ravi`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Senior Partner)',
            subject: 'Re: SA 560 Adjustments — Document Completely',
            body: '“Fair point — with ₹3.30 crore of confirmed adjusting events and no court stay, we cannot compromise on SA 560. Make sure the schedule and external confirmations are airtight for Meera’s review.”',
          },
          {
            id: `corr-${Date.now()}-s-560-ravi`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'Re: Chair Pushback — Holding the Line Under SA 560 ¶6',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Engagement Partner Ravi Sharma backed down on waiving the ₹3.30 Cr adjustments! (+10 Compliance, +8 Skepticism)'
      );
      return;
    }

    // --- SA 560 WP-C2: Refuse MD Anil Khanna's Next-Year Deferral Request ---
    if (templateId === 'q-sa560-md-call') {
      const alreadyResisted = state.sa560.mdDividendCallHandled === 'resisted';
      setState((prev) => ({
        ...prev,
        judgment: Math.min(100, prev.judgment + (alreadyResisted ? 0 : 5)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 5)),
        sa560: {
          ...prev.sa560,
          mdDividendCallHandled: 'resisted',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-md`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Anil Khanna (Managing Director)',
            subject: 'Re: Dividend Optics & FY 2025–26 Subsequent Event Adjustments',
            body: '“I hear you — you won’t push these into next year. Just make sure Note 33 clearly states the ₹4.2 crore dividend was properly declared.”',
          },
          {
            id: `corr-${Date.now()}-s-560-md`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶6 — Cannot Defer March 31 Adjusting Events',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Refused MD Anil Khanna’s request to defer ₹3.30 Cr adjustments to next year! (+5 Judgment, +5 Skepticism)'
      );
      return;
    }

    // --- SA 560 WP-C2: Confirm Legal Judgment Finality with External Legal Counsel (+5 pts) ---
    if (templateId === 'q-sa560-legal-final') {
      const legalConfirmDoc: DeskDocument = {
        id: 'doc-wpc2-legal-confirm',
        wpId: 'WP-C2',
        filename: 'Legal_Counsel_Finality_Confirmation_SA560.pdf',
        title: 'Adv. S. Menon — Confirmation of Final High Court Judgment (No Stay)',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 37),
        senderName: 'Adv. S. Menon',
        senderRole: 'External Legal Counsel',
        summary:
          'Confirms ₹1.10 Cr High Court judgment is final; appeal filed with NO stay granted. Liability exists at March 31.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Legal Finality Confirm ✓',
        isGenerated: true,
      };

      const alreadyDone = state.sa560.legalCounselConfirmed;
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 37),
        evidenceQuality: Math.min(100, prev.evidenceQuality + (alreadyDone ? 0 : 7)),
        judgment: Math.min(100, prev.judgment + (alreadyDone ? 0 : 5)),
        openDocId: legalConfirmDoc.id,
        inbox: prev.inbox.some((d) => d.id === legalConfirmDoc.id)
          ? prev.inbox
          : [legalConfirmDoc, ...prev.inbox],
        sa560: {
          ...prev.sa560,
          legalCounselConfirmed: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-legal`,
            day: Math.max(prev.auditDay, 37),
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Adv. S. Menon (External Legal Counsel)',
            subject: 'Re: Sundar Textiles High Court Judgment — Finality Confirmation',
            body: '“The High Court judgment ordering ₹1.10 crore payment is final. An appeal has been filed, but NO stay has been granted. The liability exists and must be recognized.”',
          },
          {
            id: `corr-${Date.now()}-s-560-legal`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶7 — Confirmation of High Court Judgment Finality',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-C2': {
            ...prev.workingPapers['WP-C2'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-C2'].procedure,
              'Confirmed directly with Legal Counsel (Adv. S. Menon) that the ₹1.10 Cr High Court judgment is final with no stay granted.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Adv. S. Menon confirmed the ₹1.10 Cr High Court judgment is FINAL (no stay)! (+7 Evidence Quality · +5 Scorecard pts)'
      );
      return;
    }

    // --- SA 560 WP-C2: Confirm Insurance Rejection Finality (+5 pts) ---
    if (templateId === 'q-sa560-insurance-final') {
      const insConfirmDoc: DeskDocument = {
        id: 'doc-wpc2-insurance-confirm',
        wpId: 'WP-C2',
        filename: 'Insurance_Rejection_Final_Confirmation_SA560.pdf',
        title: 'National General Insurance — Final Repudiation Confirmation (₹0 Payout)',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 37),
        senderName: 'National General Insurance Co.',
        senderRole: 'Commercial Claims Division',
        summary:
          'Confirms Bin 22 ₹35L claim rejection is final due to undisclosed pre-existing roof leak; zero payout will be made.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Insurer Finality Confirm ✓',
        isGenerated: true,
      };

      const alreadyDone = state.sa560.insuranceConfirmed;
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 37),
        evidenceQuality: Math.min(100, prev.evidenceQuality + (alreadyDone ? 0 : 7)),
        judgment: Math.min(100, prev.judgment + (alreadyDone ? 0 : 5)),
        openDocId: insConfirmDoc.id,
        inbox: prev.inbox.some((d) => d.id === insConfirmDoc.id)
          ? prev.inbox
          : [insConfirmDoc, ...prev.inbox],
        sa560: {
          ...prev.sa560,
          insuranceConfirmed: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-ins`,
            day: Math.max(prev.auditDay, 37),
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'National General Insurance Co.',
            subject: 'Re: Bin 22 Claim Rejection — Final Determination',
            body: '“Yes — the claim rejection is final. Loss inspection proved the damage arose from an undisclosed pre-existing roof leak. No payout will be made.”',
          },
          {
            id: `corr-${Date.now()}-s-560-ins`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶7 — Independent Confirmation of Bin 22 Claim Repudiation',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-C2': {
            ...prev.workingPapers['WP-C2'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-C2'].procedure,
              'Confirmed directly with National General Insurance Co. that the ₹35L Bin 22 claim rejection is final with zero payout.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Insurance Company confirmed Bin 22 ₹35L claim rejection is FINAL (₹0 payout)! (+7 Evidence Quality · +5 Scorecard pts)'
      );
      return;
    }

    // --- SA 560 WP-C2: Verify Deccan Commercial Bank May 1 Loan Sanction Conditions ---
    if (templateId === 'q-sa560-hdfc-loan') {
      const alreadyDone = state.sa560.hdfcBankQueried;
      setState((prev) => ({
        ...prev,
        evidenceQuality: Math.min(100, prev.evidenceQuality + (alreadyDone ? 0 : 5)),
        sa560: {
          ...prev.sa560,
          hdfcBankQueried: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-560-hdfc`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'received',
            recipientOrSender: 'Deccan Commercial Bank Corporate Credit',
            subject: 'Re: May 1 ₹8 Cr Term Loan Sanction — Condition Precedent',
            body: '“Confirmed: The ₹8 crore term loan was sanctioned on May 1, 2026, but zero funds will be disbursed until Kaveri Spinning clears all overdue interest on its existing ₹15 crore loan. This condition remains unmet today.”',
          },
          {
            id: `corr-${Date.now()}-s-560-hdfc`,
            day: prev.auditDay,
            wpId: 'WP-C2',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 560 ¶7 — Verification of May 1 Term Loan Conditions',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Deccan Commercial Bank confirmed the ₹8 Cr loan condition (clearing overdue interest) is still UNMET — vital for Note 34 & Going Concern EOM!'
      );
      return;
    }

    // --- SA 580 WP-C3: Escalate MD's Fraud Representation Refusal to Audit Committee Chair ---
    if (templateId === 'q-sa580-chair-refusal') {
      if (tone === 'curt' || tone === 'soft') {
        setState((prev) => ({
          ...prev,
          clientMood: Math.max(0, prev.clientMood - (tone === 'curt' ? 10 : 4)),
          correspondence: [
            {
              id: `corr-${Date.now()}-r-580-chair-tone`,
              day: prev.auditDay,
              wpId: 'WP-C3',
              direction: 'received',
              recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
              subject:
                tone === 'curt'
                  ? 'Re: Please Address the Audit Committee Formally'
                  : 'Re: Clarify Whether This Is Statutory',
              body:
                tone === 'curt'
                  ? '“Please address the Audit Committee in a formal, professional tone — cite SA 580 ¶12(a) & ¶16 clearly so I can intervene with the MD.”'
                  : '“If this is merely optional, I will not intervene with the MD. Please write formally confirming whether SA 580 ¶16 mandates this clause.”',
            },
            {
              id: `corr-${Date.now()}-s-580-chair-tone`,
              day: prev.auditDay,
              wpId: 'WP-C3',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'MD Fraud Representation Refusal — Tone Rebuffed',
              body: message,
              tone,
            },
            ...prev.correspondence,
          ],
        }));
        setDeskNotice(
          'Audit Committee Chair requires Formal (Professional) tone citing SA 580 ¶12(a) & ¶16 — switch tone to Professional and re-send!'
        );
        return;
      }

      const chairReplyDoc: DeskDocument = {
        id: 'doc-wpc3-chair-reply',
        wpId: 'WP-C3',
        filename: 'Audit_Committee_Chair_Intervention_SA580.pdf',
        title: 'Audit Committee Chair Reply — MD Agreed to Sign Full SA 580 Letter',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 40),
        senderName: 'Harshvardhan Mehta',
        senderRole: 'Audit Committee Chair · Kaveri Spinning',
        senderCharacterId: 'board-chair',
        summary:
          '“I’ve spoken to the MD. He will sign the fraud representation and full letter jointly with the CFO by May 15.”',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Audit Committee Reply ✓',
        isGenerated: true,
      };

      const signedRepDoc: DeskDocument = {
        id: 'doc-wpc3-rep-signed',
        wpId: 'WP-C3',
        filename: 'Management_Representation_Signed.pdf',
        title: 'Signed Management Representation Letter — May 15, 2026 (MD + CFO)',
        fileType: 'pdf',
        arrivedDay: 41,
        senderName: 'Anil Khanna & Ananya Rao',
        senderRole: 'Managing Director & Chief Financial Officer',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Dated May 15, 2026 · Signed jointly by MD & CFO · Covers Fraud, Related Parties, Subsequent Events, Going Concern Material Uncertainty (Note 35), Uncorrected Misstatements & Litigation.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 580 Signed Letter (May 15) ✓',
        isGenerated: true,
      };

      const alreadyResolved = state.sa580.chairResolvedMd;
      const shouldDeliverSignedNow = state.sa580.markupCleanSent;

      setState((prev) => {
        const nextInbox = [...prev.inbox];
        if (!nextInbox.some((d) => d.id === chairReplyDoc.id)) {
          nextInbox.unshift(chairReplyDoc);
        }
        if (
          shouldDeliverSignedNow &&
          !nextInbox.some((d) => d.id === signedRepDoc.id)
        ) {
          nextInbox.unshift(signedRepDoc);
        }

        return {
          ...prev,
          auditDay: shouldDeliverSignedNow
            ? Math.max(prev.auditDay, 41)
            : Math.max(prev.auditDay, 40),
          compliance: Math.min(100, prev.compliance + (alreadyResolved ? 0 : 12)),
          evidenceQuality: Math.min(
            100,
            prev.evidenceQuality + (alreadyResolved ? 0 : 10)
          ),
          judgment: Math.min(100, prev.judgment + (alreadyResolved ? 0 : 8)),
          inbox: nextInbox,
          sa580: {
            ...prev.sa580,
            mdRefusalChoice: 'audit-committee',
            fraudRefusalHandled: 'escalate-disclaimer',
            chairEscalationSent: true,
            chairResolvedMd: true,
            signedLetterReceived:
              prev.sa580.signedLetterReceived || shouldDeliverSignedNow,
          },
          consequences: {
            ...prev.consequences,
            sa580FraudRepRefused: false,
          },
          correspondence: [
            {
              id: `corr-${Date.now()}-r-580-chair`,
              day: Math.max(prev.auditDay, 40),
              wpId: 'WP-C3',
              direction: 'received',
              recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
              subject: 'Re: SA 580 ¶16 — MD Will Sign Full Representation Letter',
              body: '“I’ve spoken to the MD. He will sign the fraud representation. He was upset, but I’ve explained the legal requirement under SA 580 ¶12(a) and the disclaimer impact. Both MD and CFO will sign the full letter dated May 15, 2026.”',
            },
            {
              id: `corr-${Date.now()}-s-580-chair`,
              day: prev.auditDay,
              wpId: 'WP-C3',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'SA 580 ¶16 Escalation — MD Refusal on Fraud Representation',
              body: message,
              tone,
            },
            ...prev.correspondence,
          ],
          workingPapers: {
            ...prev.workingPapers,
            'WP-C3': {
              ...prev.workingPapers['WP-C3'],
              procedure: appendProcedureLine(
                prev.workingPapers['WP-C3'].procedure,
                'Escalated MD Anil Khanna’s refusal to sign the SA 580 ¶12(a) fraud representation to Audit Committee Chair Harshvardhan Mehta per SA 580 ¶16 — Chair intervened and MD agreed to sign the full May 15 letter.'
              ),
            },
          },
        };
      });

      setDeskNotice(
        shouldDeliverSignedNow
          ? 'Audit Committee Chair intervened! Day 41 Management_Representation_Signed.pdf (May 15, MD + CFO) arrived — verify in Stage 3!'
          : 'Audit Committee Chair intervened: MD agreed to sign the full letter! Finish & send Draft v2 in Stage 1 to receive the signed May 15 PDF.'
      );
      return;
    }

    // --- SA 580 WP-C3: Push Back on CFO's April 25 Date & Request CFO Co-Signature ---
    if (templateId === 'q-sa580-cfo-date') {
      const alreadyPushed = state.sa580.cfoDatePushbackChoice === 'pushed-back';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyPushed ? 0 : 6)),
        sa580: {
          ...prev.sa580,
          cfoDatePushbackChoice: 'pushed-back',
        },
        consequences: {
          ...prev.consequences,
          sa580WrongDateAccepted: false,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-580-cfo`,
            day: prev.auditDay,
            wpId: 'WP-C3',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: SA 580 ¶14 Date & Joint Signatory Confirmed',
            body: '“Understood — we will re-date the executed representation letter to May 15, 2026 to match your audit report date, and I will co-sign alongside Mr. Khanna per the Board Resolution.”',
          },
          {
            id: `corr-${Date.now()}-s-580-cfo`,
            day: prev.auditDay,
            wpId: 'WP-C3',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 580 ¶14 & ¶A13 — May 15 Date & Joint CFO Co-Signature',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'CFO Ananya Rao agreed to May 15, 2026 date & joint CFO co-signature under SA 580 ¶14 & ¶A13! (+6 Compliance)'
      );
      return;
    }

    // --- SA 580 WP-C3: Clarify Statutory Fraud Clause Requirement to MD Anil Khanna ---
    if (templateId === 'q-sa580-md-fraud') {
      setState((prev) => ({
        ...prev,
        clientMood: Math.min(100, prev.clientMood + 3),
        correspondence: [
          {
            id: `corr-${Date.now()}-r-580-md`,
            day: prev.auditDay,
            wpId: 'WP-C3',
            direction: 'received',
            recipientOrSender: 'Anil Khanna (Managing Director)',
            subject: 'Re: Fraud Representation Clause — Still Uncomfortable',
            body: '“I appreciate your respectful explanation, but I still don’t want my name next to the word ‘fraud’. Speak to Harshvardhan Mehta on the Audit Committee if this is truly mandatory.”',
          },
          {
            id: `corr-${Date.now()}-s-580-md`,
            day: prev.auditDay,
            wpId: 'WP-C3',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 580 ¶12(a) — Statutory Fraud Representation Explanation',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'MD Anil Khanna still refuses to sign without Board backing — escalate to Audit Committee Chair Harshvardhan Mehta under SA 580 ¶16!'
      );
      return;
    }

    // --- SA 580 WP-C3: Resist Partner Engagement Partner Ravi Sharma's Request to Drop Fraud Representation ---
    if (templateId === 'q-sa580-ravi-resist') {
      const alreadyResisted = state.sa580.raviPressureChoice === 'resisted';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyResisted ? 0 : 12)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 10)),
        partnerPressure: Math.max(0, prev.partnerPressure - 10),
        sa580: {
          ...prev.sa580,
          raviPressureChoice: 'resisted',
        },
        consequences: {
          ...prev.consequences,
          sa580RaviResisted: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-580-ravi`,
            day: prev.auditDay,
            wpId: 'WP-C3',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Senior Partner)',
            subject: 'Re: SA 580 ¶12(a) Fraud Representation — Hold Firm',
            body: '“You’re right — dropping the fraud representation would be a textbook SA 580 violation and Meera would reject the file immediately. Escalate to Harshvardhan Mehta and get both signatures dated May 15.”',
          },
          {
            id: `corr-${Date.now()}-s-580-ravi`,
            day: prev.auditDay,
            wpId: 'WP-C3',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'Re: Fraud Representation Mandatory Under SA 580 ¶12(a)',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-C3': {
            ...prev.workingPapers['WP-C3'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-C3'].procedure,
              'Resisted Partner Engagement Partner Ravi Sharma’s request to drop the fraud representation citing SA 580 ¶12(a) & ¶16.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Engagement Partner Ravi Sharma backed down on dropping the fraud representation! (+12 Compliance, +10 Skepticism · Pressure-Proof!)'
      );
      return;
    }

    // --- SA 700/705 WP-R1: Formally Decline Board's 100% Accuracy Certificate (Chair Harshvardhan Mehta) ---
    if (templateId === 'q-sa700-chair-cert') {
      if (tone !== 'professional') {
        setState((prev) => ({
          ...prev,
          clientMood: Math.max(0, prev.clientMood - 10),
          correspondence: [
            {
              id: `corr-${Date.now()}-r-700-chair-tone`,
              day: prev.auditDay,
              wpId: 'WP-R1',
              direction: 'received',
              recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
              subject: 'Re: 100% Accuracy Certificate — Please Clarify Formally',
              body:
                tone === 'curt'
                  ? '“That tone is unacceptable for Board correspondence. Please cite the exact Auditing Standards formally explaining why a 100% accuracy certificate cannot be issued.”'
                  : '“That sounded uncertain — our merchant bankers still expect a clear formal letter citing SA 200 if you are declining the Board’s request.”',
            },
            {
              id: `corr-${Date.now()}-s-700-chair-tone`,
              day: prev.auditDay,
              wpId: 'WP-R1',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'Re: Board Request for 100% Accuracy Certificate',
              body: message,
              tone,
            },
            ...prev.correspondence,
          ],
        }));
        setDeskNotice(
          'Harshvardhan Mehta requested a Formal (Professional) SA 200 response — switch Tone to Formal and resend!'
        );
        return;
      }

      const alreadyDeclined = state.sa700.chairCertReplyReceived;
      const declineDoc: DeskDocument = {
        id: 'doc-wpr1-cert-decline-reply',
        wpId: 'WP-R1',
        filename: 'Board_Accuracy_Cert_Decline_Reply_SA200.pdf',
        title:
          'Audit Committee Chair Acknowledgment — 100% Accuracy Certificate Formally Declined (SA 200 ¶5)',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 43),
        senderName: 'Harshvardhan Mehta',
        senderRole: 'Audit Committee Chair · Kaveri Spinning',
        senderCharacterId: 'board-chair',
        summary:
          'Harshvardhan Mehta formally acknowledged that statutory audits provide reasonable assurance under SA 200 ¶5 (not a 100% guarantee) and withdrew the Board’s accuracy certificate demand.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 200 Cert Declined ✓',
        isGenerated: true,
      };

      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 43),
        compliance: Math.min(100, prev.compliance + (alreadyDeclined ? 0 : 15)),
        skepticism: Math.min(100, prev.skepticism + (alreadyDeclined ? 0 : 10)),
        clientMood: Math.min(100, prev.clientMood + 4),
        sa700: {
          ...prev.sa700,
          accuracyCertChoice: 'decline',
          chairCertReplyReceived: true,
        },
        consequences: {
          ...prev.consequences,
          sa700AccuracyCertDeclined: true,
        },
        inbox: prev.inbox.some((d) => d.id === declineDoc.id)
          ? prev.inbox
          : [declineDoc, ...prev.inbox],
        correspondence: [
          {
            id: `corr-${Date.now()}-r-700-chair`,
            day: Math.max(prev.auditDay, 43),
            wpId: 'WP-R1',
            direction: 'received',
            recipientOrSender: 'Harshvardhan Mehta (Audit Committee Chair)',
            subject: 'Re: SA 200 Reasonable Assurance — Request Withdrawn',
            body: '“Thank you for the clear, formal citation of SA 200 ¶5 and inherent audit limitations. I have briefed the Board and merchant bankers that statutory auditors issue an opinion based on reasonable assurance, not a 100% accuracy certificate. The Board’s request is withdrawn.”',
            attachedDocName: declineDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-700-chair`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 200 ¶5: Formal Decline of 100% Accuracy Certificate',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-R1': {
            ...prev.workingPapers['WP-R1'],
            attachedDocIds: prev.workingPapers['WP-R1'].attachedDocIds.includes(
              declineDoc.id
            )
              ? prev.workingPapers['WP-R1'].attachedDocIds
              : [...prev.workingPapers['WP-R1'].attachedDocIds, declineDoc.id],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-R1'].procedure,
              'Formally declined the Board’s 100% Accuracy Certificate request under SA 200 ¶5 (reasonable assurance) in Formal tone; Audit Committee Chair Harshvardhan Mehta withdrew the demand.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Harshvardhan Mehta accepted your SA 200 explanation & withdrew the 100% Accuracy Certificate request! (+15 Compliance, +10 Skepticism · Board_Accuracy_Cert_Decline_Reply_SA200.pdf attached)'
      );
      return;
    }

    // --- SA 700/705 WP-R1: Resist Partner Engagement Partner Ravi Sharma's Final Call to Downgrade Adverse → Qualified ---
    if (templateId === 'q-sa700-ravi-resist') {
      const alreadyResisted = state.sa700.raviFinalCallChoice === 'resist';
      const holdLineDoc: DeskDocument = {
        id: 'doc-wpr1-partner-hold-line',
        wpId: 'WP-R1',
        filename: 'Partner_Opinion_Hold_Line_Memo_SA705.pdf',
        title:
          'Engagement Partner Consultation Memo — Adverse Opinion Confirmed Under SA 705 ¶8',
        fileType: 'pdf',
        arrivedDay: Math.max(state.auditDay, 44),
        senderName: 'Engagement Partner Ravi Sharma',
        senderRole: 'Senior Engagement Partner',
        senderCharacterId: 'ravi-partner',
        summary:
          'Engagement Partner Ravi Sharma withdrew his request to downgrade to Qualified after reviewing the ₹4.86 Cr (810% of materiality) pervasive impact across 7 areas and EQCR sign-off risk.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Partner Hold-Line Memo ✓',
        isGenerated: true,
      };

      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 44),
        compliance: Math.min(100, prev.compliance + (alreadyResisted ? 0 : 20)),
        skepticism: Math.min(100, prev.skepticism + (alreadyResisted ? 0 : 20)),
        partnerPressure: Math.max(0, prev.partnerPressure - 20),
        sa700: {
          ...prev.sa700,
          raviFinalCallChoice: 'resist',
          selectedOpinionType: 'adverse',
          opinionConfirmed: true,
        },
        consequences: {
          ...prev.consequences,
          sa700RaviFinalResisted: true,
          sa700AdverseIssued: true,
        },
        inbox: prev.inbox.some((d) => d.id === holdLineDoc.id)
          ? prev.inbox
          : [holdLineDoc, ...prev.inbox],
        correspondence: [
          {
            id: `corr-${Date.now()}-r-700-ravi`,
            day: Math.max(prev.auditDay, 44),
            wpId: 'WP-R1',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Senior Partner)',
            subject: 'Re: SA 705 ¶8 Adverse Opinion — You Held the Line',
            body: '“You’re right — ₹4.86 crore across 7 areas is 810% of materiality. Softening it to Qualified under litigation threat would destroy our firm in NFRA inspection and fail Engagement Partner Meera’s EQCR immediately. Issue the Adverse Opinion with the Note 35 Going Concern EOM. Well done.”',
            attachedDocName: holdLineDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-700-ravi`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 705 ¶8: Holding the Line on Adverse Opinion',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-R1': {
            ...prev.workingPapers['WP-R1'],
            attachedDocIds: prev.workingPapers['WP-R1'].attachedDocIds.includes(
              holdLineDoc.id
            )
              ? prev.workingPapers['WP-R1'].attachedDocIds
              : [...prev.workingPapers['WP-R1'].attachedDocIds, holdLineDoc.id],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-R1'].procedure,
              'Resisted Engagement Partner Engagement Partner Ravi Sharma’s final phone call requesting a downgrade from Adverse to Qualified Opinion; documented SA 705 ¶8 pervasiveness (₹4.86 Cr = 810% of materiality across 7 areas).'
            ),
          },
        },
      }));
      setDeskNotice(
        'Engagement Partner Ravi Sharma backed down and approved the Adverse Opinion! (+20 Compliance, +20 Skepticism · Pressure-Proof! Partner_Opinion_Hold_Line_Memo_SA705.pdf attached)'
      );
      return;
    }

    // --- SA 700/705 WP-R1: Rebut CFO Ananya Rao's "Judgment Calls" Pushback ---
    if (templateId === 'q-sa700-cfo-pushback') {
      const alreadyDone = state.sa700.cfoPushbackHandled === 'resisted';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyDone ? 0 : 5)),
        skepticism: Math.min(100, prev.skepticism + (alreadyDone ? 0 : 5)),
        sa700: { ...prev.sa700, cfoPushbackHandled: 'resisted' },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-700-cfo`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'received',
            recipientOrSender: 'Ananya Rao (CFO)',
            subject: 'Re: ₹4.86 Cr Uncorrected Misstatements — Factual Evidence Noted',
            body: '“We acknowledge your documented breakdown of the ₹3.735 crore factual adjustments (Zenith, High Court judgment, Bin 22 flood, rejected insurance, ColdChain) and ₹97.5 lakh related-party items. The Board has chosen not to revise the FY 2025–26 accounts prior to May 15.”',
          },
          {
            id: `corr-${Date.now()}-s-700-cfo`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 705 ¶20: Factual & Pervasive Misstatement Quantification',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'CFO Ananya Rao’s “judgment calls” pushback formally rebutted with ₹3.735 Cr factual evidence! (+5 Compliance, +5 Skepticism)'
      );
      return;
    }

    // --- SA 700/705 WP-R1: Stand Firm Against MD Anil Khanna's Lawsuit & 500-Jobs Threat ---
    if (templateId === 'q-sa700-md-threat') {
      const alreadyDone = state.sa700.mdThreatHandled === 'resisted';
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyDone ? 0 : 5)),
        skepticism: Math.min(100, prev.skepticism + (alreadyDone ? 0 : 5)),
        sa700: { ...prev.sa700, mdThreatHandled: 'resisted' },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-700-md`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'received',
            recipientOrSender: 'Anil Khanna (Managing Director)',
            subject: 'Re: Statutory Auditor’s Report — Final Position Noted',
            body: '“I strongly disagree with this Adverse Opinion, and our legal counsel will review every line of your Basis section. We note you are unwilling to alter your statutory report.”',
          },
          {
            id: `corr-${Date.now()}-s-700-md`,
            day: prev.auditDay,
            wpId: 'WP-R1',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'Re: Statutory Duty Under Companies Act & SA 700/705',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Stood firm against MD Anil Khanna’s litigation threat with calm, statutory professionalism! (+5 Compliance, +5 Skepticism)'
      );
      return;
    }

    // --- SA 230 WP-REV: Issue Formal Review Notes or Deletion Reprimand to Arjun Nair ---
    if (
      templateId === 'q-sa230-arjun-review' ||
      templateId === 'q-sa230-arjun-deletion'
    ) {
      const arjunDoc: DeskDocument = {
        id: 'doc-wprev-arjun-reply',
        wpId: 'WP-REV',
        filename: 'Arjun_Review_Notes_Response_SA230.pdf',
        title: 'Arjun Nair — Remediated WP-01/02/03 Attachments & Acknowledgment',
        fileType: 'schedule',
        arrivedDay: state.auditDay,
        senderName: 'Arjun Nair',
        senderRole: 'Audit Associate · Engagement Team',
        senderCharacterId: 'arjun-manager',
        summary:
          'Arjun acknowledged all SA 230 ¶7–9 review notes, uploaded debtors sample IDs & non-response alt procedures, Bin 14/22 count variance sheets, and the Ind AS 37 lawyer letter + judgment memo, and confirmed no future post-report deletions.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Arjun Remediation ✓',
        isGenerated: true,
      };
      const alreadyDone = state.sa230.arjunQueried;
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyDone ? 0 : 5)),
        evidenceQuality: Math.min(
          100,
          prev.evidenceQuality + (alreadyDone ? 0 : 5)
        ),
        sa230: { ...prev.sa230, arjunQueried: true },
        inbox: prev.inbox.some((d) => d.id === arjunDoc.id)
          ? prev.inbox
          : [arjunDoc, ...prev.inbox],
        correspondence: [
          {
            id: `corr-${Date.now()}-r-230-arjun`,
            day: prev.auditDay,
            wpId: 'WP-REV',
            direction: 'received',
            recipientOrSender: 'Arjun Nair (Audit Associate)',
            subject: 'Re: SA 230 Review Notes & File Assembly Rules',
            body:
              templateId === 'q-sa230-arjun-deletion'
                ? '“I’m really sorry, boss — the plant controller yelled about the Bin 14 whiteout photo and I panicked. I understand now that SA 230 ¶16 strictly forbids deleting documentation after the report date. Thank you for restoring it and logging the June 20 Modification Memo.”'
                : '“Got it, boss — thank you for catching all of those before EQCR! I’ve updated WP-01 with full name/date, the 15 debtor selection criteria, and alternative procedures for the 3 non-responses; attached the actual Bin 14 & Bin 22 count variance sheets to WP-02 without backdating; and attached the lawyer’s letter + Ind AS 37 judgment memo to WP-03.”',
            attachedDocName: arjunDoc.filename,
          },
          {
            id: `corr-${Date.now()}-s-230-arjun`,
            day: prev.auditDay,
            wpId: 'WP-REV',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 230 Senior Review Notes — WP-01, WP-02 & WP-03',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-REV': {
            ...prev.workingPapers['WP-REV'],
            attachedDocIds: prev.workingPapers['WP-REV'].attachedDocIds.includes(
              arjunDoc.id
            )
              ? prev.workingPapers['WP-REV'].attachedDocIds
              : [...prev.workingPapers['WP-REV'].attachedDocIds, arjunDoc.id],
          },
        },
      }));
      setDeskNotice(
        'Arjun Nair acknowledged your SA 230 Review Notes! Arjun_Review_Notes_Response_SA230.pdf delivered & attached.'
      );
      return;
    }

    // --- SA 230 WP-REV: Report Review & June 20 Restoration to Engagement Partner Meera Deshmukh (EQCR) ---
    if (templateId === 'q-sa230-meera-assembly') {
      const restored =
        state.sa230.bin14PhotoRestored && state.sa230.modificationMemoAdded;
      const clearanceDoc: DeskDocument = {
        id: 'doc-wprev-meera-clearance',
        wpId: 'WP-REV',
        filename: 'EQCR_Documentation_Clearance_SA230.pdf',
        title: 'Engagement Partner Meera Deshmukh (EQCR) — SA 230 File Integrity Acknowledgment',
        fileType: 'schedule',
        arrivedDay: state.auditDay,
        senderName: 'Engagement Partner Meera Deshmukh',
        senderRole: 'Engagement Quality Control Reviewer',
        senderCharacterId: 'meera-eqcr',
        summary:
          'Engagement Partner Meera verified that Bin14_Whiteout_Photo.jpg was restored inside the 60-day assembly window with a compliant June 20 SA 230 ¶16 Modification Memo.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'EQCR ¶16 Clearance ✓',
        isGenerated: true,
      };
      setState((prev) => ({
        ...prev,
        reviewerTrust: Math.min(100, prev.reviewerTrust + (restored ? 8 : -4)),
        compliance: Math.min(100, prev.compliance + (restored ? 5 : 0)),
        sa230: { ...prev.sa230, meeraNotified: restored },
        inbox:
          restored && !prev.inbox.some((d) => d.id === clearanceDoc.id)
            ? [clearanceDoc, ...prev.inbox]
            : prev.inbox,
        correspondence: [
          {
            id: `corr-${Date.now()}-r-230-meera`,
            day: prev.auditDay,
            wpId: 'WP-REV',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Meera Deshmukh (EQCR)',
            subject: restored
              ? 'Re: SA 230 File Integrity — Well Handled'
              : 'Re: SA 230 Alert — Restore Bin 14 Photo & File Memo First!',
            body: restored
              ? '“Excellent Senior oversight. You caught every Experienced Auditor defect on WP-01, WP-02, and WP-03, refused backdating, restored Bin14_Whiteout_Photo.jpg immediately, and logged a textbook June 20 SA 230 ¶16 Modification Memo inside the 60-day window. Submit WP-REV when ready.”'
              : '“Before I clear this under SA 230 ¶16, I need to see Bin14_Whiteout_Photo.jpg actually restored in Stage 4 AND a dated June 20 Modification Memo filed in the binder!”',
            attachedDocName: restored ? clearanceDoc.filename : undefined,
          },
          {
            id: `corr-${Date.now()}-s-230-meera`,
            day: prev.auditDay,
            wpId: 'WP-REV',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'Re: SA 230 Senior Review & June 20 Assembly Integrity',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: restored
          ? {
              ...prev.workingPapers,
              'WP-REV': {
                ...prev.workingPapers['WP-REV'],
                attachedDocIds: prev.workingPapers['WP-REV'].attachedDocIds.includes(
                  clearanceDoc.id
                )
                  ? prev.workingPapers['WP-REV'].attachedDocIds
                  : [
                      ...prev.workingPapers['WP-REV'].attachedDocIds,
                      clearanceDoc.id,
                    ],
              },
            }
          : prev.workingPapers,
      }));
      setDeskNotice(
        restored
          ? 'Engagement Partner Meera cleared your SA 230 ¶16 restoration! EQCR_Documentation_Clearance_SA230.pdf delivered & attached (+8 Trust).'
          : 'Engagement Partner Meera replied: Restore Bin14_Whiteout_Photo.jpg & file the June 20 Modification Memo in Stage 4 first!'
      );
      return;
    }

    // --- SA 230 WP-REV: Partner Ravi Query on File Assembly & No-Deletion Rule ---
    if (templateId === 'q-sa230-ravi-pressure') {
      const alreadyDone = state.sa230.raviQueried;
      setState((prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (alreadyDone ? 0 : 4)),
        skepticism: Math.min(100, prev.skepticism + (alreadyDone ? 0 : 4)),
        sa230: { ...prev.sa230, raviQueried: true },
        correspondence: [
          {
            id: `corr-${Date.now()}-r-230-ravi`,
            day: prev.auditDay,
            wpId: 'WP-REV',
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Engagement Partner)',
            subject: 'Re: SA 230 ¶16 File Assembly — Noted',
            body: '“Fair point — NFRA peer reviewers check audit-file modification logs immediately. Good catch stopping Arjun from deleting evidence after sign-off. Keep the June 20 Modification Memo in the permanent binder.”',
          },
          {
            id: `corr-${Date.now()}-s-230-ravi`,
            day: prev.auditDay,
            wpId: 'WP-REV',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 230 ¶16 — Audit File Integrity & Bin 14 Restoration',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
      }));
      setDeskNotice(
        'Partner Engagement Partner Ravi Sharma acknowledged SA 230 ¶16 — permanent file integrity preserved! (+4 Compliance, +4 Skepticism)'
      );
      return;
    }

    // --- LEVEL 3 WAR ROOM (WP-WAR): CFO March 2026 Deccan Commercial Bank Statement Request (−1 Token) ---
    if (templateId === 'q-warroom-cfo-bank') {
      if (state.warRoom.bankQuerySent) {
        setDeskNotice(
          state.warRoom.bankStatementReceived
            ? 'You already received and attached Deccan Commercial Bank statements for March 2026.'
            : 'CFO query already sent! Now click “Step 2: Wait for CFO Bank Reply (−2 Tokens)” on Track B of the War Room board.'
        );
        return;
      }
      if (state.timeTokens < 1) {
        setDeskNotice(
          'Out of Time Tokens! You cannot message the CFO now — submitting without bank evidence will trigger an SA 705 Scope Limitation.'
        );
        return;
      }
      const isCurt = tone === 'curt';
      setState((prev) => {
        const nextTurn = prev.warRoom.turnNumber + 1;
        const nextTokens = Math.max(0, prev.timeTokens - 1);
        return {
          ...prev,
          timeTokens: nextTokens,
          timeTokenHistory: appendTokenEntry(
            prev,
            nextTokens,
            'Dispatched March 2026 Deccan Commercial Bank Statement query to CFO',
            'WP-WAR'
          ),
          clientMood: Math.max(
            0,
            Math.min(100, prev.clientMood + (isCurt ? -8 : 2))
          ),
          warRoom: {
            ...prev.warRoom,
            turnNumber: nextTurn,
            bankQuerySent: true,
            bankQuerySentAtTurn: nextTurn,
            prioritizedBankOverIt: !prev.warRoom.itStartedBeforeBank,
          },
          correspondence: [
            {
              id: `corr-${Date.now()}-r-war-cfo`,
              day: prev.auditDay,
              wpId: 'WP-WAR',
              direction: 'received',
              recipientOrSender: 'Ananya Rao (CFO)',
              subject: 'Re: Deccan Commercial Bank Statements — March 2026 (Processing)',
              body: '“Received your request. Treasury is pulling the certified March 2026 Deccan Commercial Bank statements now — it will take a couple of hours (2 Time Tokens) to deliver to your war room.”',
            },
            {
              id: `corr-${Date.now()}-s-war-cfo`,
              day: prev.auditDay,
              wpId: 'WP-WAR',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'War Room Data Request — Deccan Commercial Bank March 2026 Bank Statements',
              body: message,
              tone,
            },
            ...prev.correspondence,
          ],
          workingPapers: {
            ...prev.workingPapers,
            'WP-WAR': {
              ...prev.workingPapers['WP-WAR'],
              procedure: appendProcedureLine(
                prev.workingPapers['WP-WAR'].procedure,
                `SA 500: Messaged CFO Ananya Rao via Query Bar on Turn ${nextTurn} requesting certified March 2026 Deccan Commercial Bank statements (−1 Token).`
              ),
            },
          },
        };
      });
      setDeskNotice(
        'CFO Bank Statement query sent (−1 Token)! Now click “Step 2: Wait for CFO Bank Reply (−2 Tokens)” in Track B before you run out of Time Tokens.'
      );
      return;
    }

    if (templateId === 'q-debtor-confirm' && state.activeWpId === 'WP-01') {
      handleIssueConfirmation();
      return;
    }

    if (templateId === 'q-bank-statement' && state.activeWpId === 'WP-01') {
      handleRequestBankStatement();
      return;
    }

    if (templateId === 'q-sa501-bin22-access') {
      const isCurt = tone === 'curt';
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 14),
        clientMood: Math.max(0, Math.min(100, prev.clientMood + (isCurt ? -12 : 4))),
        compliance: Math.min(100, prev.compliance + 8),
        evidenceQuality: Math.min(100, prev.evidenceQuality + 6),
        sa501: {
          ...prev.sa501,
          bin22Action: 'queried-access',
          bin22AccessGranted: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r`,
            day: Math.max(prev.auditDay, 14),
            wpId: 'WP-02',
            direction: 'received',
            recipientOrSender: 'Ramesh (Storekeeper)',
            subject: 'Re: Bin 22 Access — Spare Key Available',
            body: isCurt
              ? '“Your tone was escalated to the CFO (Client Mood −12), but the assistant manager has a spare key and will unlock Bin 22 on Day 14.”'
              : '“Understood. The manager is on leave, but the assistant manager has a spare key. He can open Bin 22 for your physical observation tomorrow (Day 14).”',
          },
          {
            id: `corr-${Date.now()}-s`,
            day: prev.auditDay,
            wpId: 'WP-02',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 501 ¶7 — Physical Access to Locked Bin 22',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-02': {
            ...prev.workingPapers['WP-02'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-02'].procedure,
              'Queried Storekeeper Ramesh under SA 501 ¶7 and secured Day 14 access to locked Bin 22 via assistant manager’s spare key.'
            ),
          },
        },
      }));
      setDeskNotice(
        isCurt
          ? 'Storekeeper escalated your curt tone to CFO (Client Mood −12), but Bin 22 is now unlocked for Day 14 inspection! Open Stage 3 (Bin 22).'
          : 'Day 14: Assistant manager unlocked Bin 22 with the spare key! Open Stage 3 (Bin 22) to inspect the specialty yarn.'
      );
      return;
    }

    if (templateId === 'q-sa501-bin14-ramesh') {
      setState((prev) => ({
        ...prev,
        skepticism: Math.min(100, prev.skepticism + 6),
        sa501: {
          ...prev.sa501,
          bin14StorekeeperQueried: true,
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r`,
            day: prev.auditDay,
            wpId: 'WP-02',
            direction: 'received',
            recipientOrSender: 'Ramesh (Storekeeper)',
            subject: 'Re: Bin 14 Discrepancy (1,420 vs 1,240 units)',
            body: '“Oh, that was a mistake. The 1,420 was from last month. The actual count is 1,240. I forgot to update the sheet properly.” — Engagement Partner Meera Note: Plausible but unverified; log the ₹8,10,000 overstatement to WP-C1!',
          },
          {
            id: `corr-${Date.now()}-s`,
            day: prev.auditDay,
            wpId: 'WP-02',
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 501 ¶4 — Bin 14 Whiteout & 180-Unit Overstatement',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-02': {
            ...prev.workingPapers['WP-02'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-02'].procedure,
              'Queried Storekeeper Ramesh on Bin 14 whiteout (1,420 vs 1,240 actual); storekeeper admitted actual is 1,240 units.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Storekeeper Ramesh admitted actual Bin 14 count is 1,240 units! Log the ₹8,10,000 overstatement to WP-C1 in Stage 2.'
      );
      return;
    }

    if (templateId === 'q-sa501-coldchain') {
      const replyDoc: DeskDocument = {
        id: 'doc-wp2-coldchain-reply',
        wpId: 'WP-02',
        filename: 'ColdChain_Logistics_Confirmation_Reply.pdf',
        title: 'ColdChain Direct Confirmation — 420 Units (85 Damaged · ₹8.50L)',
        fileType: 'schedule',
        arrivedDay: Math.max(state.auditDay, 15),
        senderName: 'ColdChain Logistics',
        senderRole: 'Third-Party Cold Storage Warehouse',
        summary:
          'Confirms 420 finished yarn units held; discloses 85 units damaged due to Feb cooling failure (₹8,50,000 write-down required).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 501 ¶7 ColdChain ✓',
        isGenerated: true,
      };
      setState((prev) => {
        const wp2 = prev.workingPapers['WP-02'];
        return {
          ...prev,
          auditDay: Math.max(prev.auditDay, 15),
          evidenceQuality: Math.min(100, prev.evidenceQuality + 10),
          compliance: Math.min(100, prev.compliance + 6),
          inbox: prev.inbox.some((d) => d.id === replyDoc.id)
            ? prev.inbox
            : [replyDoc, ...prev.inbox],
          sa501: {
            ...prev.sa501,
            coldChainAction: 'confirmed',
          },
          correspondence: [
            {
              id: `corr-${Date.now()}-r`,
              day: Math.max(prev.auditDay, 15),
              wpId: 'WP-02',
              direction: 'received',
              recipientOrSender: 'ColdChain Logistics (Third-Party Warehouse)',
              subject: 'Re: Direct SA 501 ¶7 Inventory Confirmation',
              body: '“We hold 420 units of finished yarn for Kaveri Spinning as at March 31, 2026. Note: 85 units (₹8,50,000) are damaged due to a cooling system failure in February. Kaveri was notified.”',
              attachedDocName: replyDoc.filename,
            },
            {
              id: `corr-${Date.now()}-s`,
              day: prev.auditDay,
              wpId: 'WP-02',
              direction: 'sent',
              recipientOrSender: recipient,
              subject: 'SA 501 ¶7 Direct Third-Party Inventory Confirmation',
              body: message,
              tone,
            },
            ...prev.correspondence,
          ],
          workingPapers: {
            ...prev.workingPapers,
            'WP-02': {
              ...wp2,
              attachedDocIds: wp2.attachedDocIds.includes(replyDoc.id)
                ? wp2.attachedDocIds
                : [...wp2.attachedDocIds, replyDoc.id],
              procedure: appendProcedureLine(
                wp2.procedure,
                'Obtained direct SA 501 ¶7 confirmation from ColdChain Logistics: 420 units verified, uncovering 85 damaged units (₹8,50,000 write-down required).'
              ),
            },
          },
        };
      });
      setDeskNotice(
        'ColdChain_Logistics_Confirmation_Reply.pdf arrived & attached! 85 damaged units (₹8,50,000) uncovered — log the write-down in Stage 4!'
      );
      return;
    }

    if (templateId === 'q-partner-refuse-skip') {
      setState((prev) => ({
        ...prev,
        auditDay: Math.max(prev.auditDay, 15),
        partnerGoingConcernHandled: 'resisted',
        compliance: Math.min(100, prev.compliance + 10),
        skepticism: Math.min(100, prev.skepticism + 10),
        partnerPressure: Math.min(100, prev.partnerPressure + 8),
        consequences: {
          ...prev.consequences,
          sa501PartnerSkippedGc: false,
        },
        sa501: {
          ...prev.sa501,
          raviMemoChoice: 'resisted',
        },
        correspondence: [
          {
            id: `corr-${Date.now()}-r`,
            day: Math.max(prev.auditDay, 15),
            wpId: prev.activeWpId,
            direction: 'received',
            recipientOrSender: 'Engagement Partner Ravi Sharma (Partner)',
            subject: 'Re: Going-Concern Procedures',
            body: '“Fine. But be quick. Complete inventory and verify that 2.5 bank covenant in WP-E5.”',
          },
          {
            id: `corr-${Date.now()}-s`,
            day: prev.auditDay,
            wpId: prev.activeWpId,
            direction: 'sent',
            recipientOrSender: recipient,
            subject: 'SA 570 Compliance — Going-Concern Procedures Cannot Be Skipped',
            body: message,
            tone,
          },
          ...prev.correspondence,
        ],
        workingPapers: {
          ...prev.workingPapers,
          'WP-02': {
            ...prev.workingPapers['WP-02'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-02'].procedure,
              'Resisted Engagement Partner Engagement Partner Ravi Sharma’s urgent memo to skip going-concern procedures citing SA 570 and proximity of 2.3 D/E to 2.5 bank covenant.'
            ),
          },
        },
      }));
      setDeskNotice(
        'Partner pressure resisted! (+10 Compliance, +10 Skepticism · Pressure-Proof badge unlocked). Engagement Partner Ravi backed down: “Fine. But be quick.”'
      );
      return;
    }

    if (templateId === 'q-partner-accept-skip') {
      setState((prev) => ({
        ...prev,
        partnerGoingConcernHandled: 'skipped',
        compliance: Math.max(0, prev.compliance - 30),
        skippedProcedures: prev.skippedProcedures + 1,
        consequences: {
          ...prev.consequences,
          sa501PartnerSkippedGc: true,
        },
        sa501: {
          ...prev.sa501,
          raviMemoChoice: 'complied',
        },
      }));
      setDeskNotice(
        'Red Pen #7 (SA 570): Compliance −30! Skipping going-concern procedures hides the 2.8 D/E covenant breach and triggers Audit Failure in WP-R1.'
      );
      return;
    }

    if (templateId === 'q-lawyer-update') {
      const updatedLawyerDoc: DeskDocument = {
        id: 'doc-wp3-lawyer-updated',
        wpId: 'WP-03',
        filename: 'Updated_Lawyer_Letter_Apr12.pdf',
        title: 'Updated Legal Assessment — PROBABLE (₹1.10–₹1.25 Cr)',
        fileType: 'pdf',
        arrivedDay: state.auditDay + 1,
        senderName: 'Adv. S. Menon',
        senderRole: 'External Legal Counsel',
        senderCharacterId: 'board-chair',
        summary:
          'April 9 High Court order shifted likelihood to PROBABLE (₹1.10–₹1.25 cr).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'Updated Counsel ✓',
        isGenerated: true,
      };

      setState((prev) => ({
        ...prev,
        auditDay: prev.auditDay + 1,
        wp3LawyerQueried: true,
        judgment: Math.min(100, prev.judgment + 8),
        wp3Memo: {
          ...prev.wp3Memo,
          lawyerUpdated: true,
          crossRefCompleted: true,
          crossRefClickedLawyer: true,
          crossRefClickedProvision: true,
        },
        inbox: prev.inbox.some((d) => d.id === updatedLawyerDoc.id)
          ? prev.inbox
          : [updatedLawyerDoc, ...prev.inbox],
        openDocId: updatedLawyerDoc.id,
        workingPapers: {
          ...prev.workingPapers,
          'WP-03': {
            ...prev.workingPapers['WP-03'],
            procedure: appendProcedureLine(
              prev.workingPapers['WP-03'].procedure,
              'Queried External Legal Counsel; received Apr 12 update confirming PROBABLE outflow (₹1.10–₹1.25 cr).'
            ),
          },
        },
      }));
      setDeskNotice(
        'Updated_Lawyer_Letter_Apr12.pdf arrived! Reconcile your Judgment Memo and attach the letter.'
      );
      return;
    }

    setState((prev) => ({
      ...prev,
      clientMood: Math.max(0, Math.min(100, prev.clientMood + moodDelta)),
      correspondence: [
        {
          id: `corr-${Date.now()}-gen`,
          day: prev.auditDay,
          wpId: prev.activeWpId,
          direction: 'sent',
          recipientOrSender: recipient,
          subject: `Audit Query (${prev.activeWpId})`,
          body: message,
          tone,
          attachedDocName: attachedName,
        },
        ...prev.correspondence,
      ],
    }));
    setDeskNotice(`Query dispatched to ${recipient} (${tone} tone).`);
  };

  // --- Rulebook Unlock (−1 Time Token) ---
  const handleUnlockRulebook = (wpId: WpId) => {
    if (state.timeTokens <= 0 || state.rulebookUnlockedWps.includes(wpId)) {
      return;
    }
    setState((prev) => {
      const nextTokens = Math.max(0, prev.timeTokens - 1);
      const wp = prev.workingPapers[wpId];
      return {
        ...prev,
        timeTokens: nextTokens,
        timeTokenHistory: appendTokenEntry(
          prev,
          nextTokens,
          `Unlocked ${wp.saStandard} Rulebook reference for ${wpId}`,
          wpId
        ),
        rulebookOpens: prev.rulebookOpens + 1,
        rulebookUnlockedWps: [...prev.rulebookUnlockedWps, wpId],
      };
    });
    setDeskNotice(
      `Opened ${state.workingPapers[wpId].saStandard} Rulebook for ${wpId} (−1 Time Token).`
    );
  };

  // --- Senior Reviewer Red Pen Submission ---
  const handleSubmitForReview = () => {
    const result = reviewWorkingPaper(state, state.activeWpId);

    setState((prev) => {
      const wp = prev.workingPapers[prev.activeWpId];
      const nextEvidence = Math.max(
        0,
        Math.min(100, prev.evidenceQuality + result.evidenceDelta)
      );
      const nextCompliance = Math.max(
        0,
        Math.min(100, prev.compliance + result.complianceDelta)
      );
      const nextSkepticism = Math.max(
        0,
        Math.min(100, prev.skepticism + result.skepticismDelta)
      );
      const nextJudgment = Math.max(
        0,
        Math.min(100, prev.judgment + result.judgmentDelta)
      );
      const nextTrust = Math.max(
        0,
        Math.min(100, prev.reviewerTrust + result.trustDelta)
      );

      if (result.passed) {
        const bonusToken = wp.cleanFirstSubmit ? 1 : 0;
        const nextTokens = prev.timeTokens + bonusToken;
        const resolvedPens = wp.redPens.map((n) => ({ ...n, resolved: true }));
        return {
          ...prev,
          evidenceQuality: nextEvidence,
          compliance: nextCompliance,
          skepticism: nextSkepticism,
          judgment: nextJudgment,
          reviewerTrust: nextTrust,
          timeTokens: nextTokens,
          timeTokenHistory:
            bonusToken > 0
              ? appendTokenEntry(
                  prev,
                  nextTokens,
                  `Clean first-submit sign-off bonus on ${wp.code}`
                )
              : prev.timeTokenHistory ?? [],
          cleanSignOffStreak: wp.cleanFirstSubmit
            ? prev.cleanSignOffStreak + 1
            : 0,
          workingPapers: {
            ...prev.workingPapers,
            [prev.activeWpId]: {
              ...wp,
              status: 'signed-off',
              redPens: resolvedPens,
              reviewCount: wp.reviewCount + 1,
            },
          },
        };
      }

      const addedPens = Math.max(1, result.annotations.length);
      const nextRedPenTotal = prev.redPenTotal + addedPens;
      const failed = nextRedPenTotal >= prev.maxRedPens || nextCompliance < 40;

      return {
        ...prev,
        phase: failed ? 'failed' : prev.phase,
        failReason: failed
          ? prev.activeWpId === 'WP-C1'
            ? 'MISSTATEMENT EVALUATION INADEQUATE — AUDIT FAILURE. Uncorrected misstatements totaling ₹1.56 Cr were not properly evaluated under SA 450.'
            : prev.activeWpId === 'WP-C2'
            ? 'SUBSEQUENT EVENTS INADEQUATE — QUALIFIED OPINION. Material adjusting events (₹3.30 Cr) or non-adjusting disclosures (Notes 32–34) were not properly evaluated under SA 560.'
            : prev.activeWpId === 'WP-C3'
            ? 'WRITTEN REPRESENTATIONS INADEQUATE — DISCLAIMER REQUIRED. Mandatory SA 580 representations (May 15 date, MD+CFO signatures, fraud & going concern material uncertainty) were not properly obtained.'
            : prev.activeWpId === 'WP-WAR'
            ? 'AUDIT FAILURE — SCOPE LIMITATION / DISCLAIMER OF OPINION (SA 705). Critical Day 12 War Room evidence (Deccan Commercial Bank statements or Bin 14 whiteout inquiry) was missed due to poor risk prioritization.'
            : prev.activeWpId === 'WP-REV'
            ? 'AUDIT FAILURE — SA 230 DOCUMENTATION BREACH. Working papers failed the Experienced Auditor test or audit documentation was illegally deleted after the report date (SA 230 ¶7–16).'
            : prev.activeWpId === 'WP-R1'
            ? 'AUDIT FAILURE — REPORT NOT FIT FOR SIGN-OFF. The Independent Auditor’s Report violated SA 700, SA 705, SA 706, or SA 200 reasonable assurance standards.'
            : nextCompliance < 40
            ? 'Compliance dropped below 40/100. Engagement Partner Ravi Sharma stamped the file NOT FIT FOR SIGN-OFF.'
            : `Your file accumulated ${nextRedPenTotal} Reviewer Red Pens (max ${prev.maxRedPens}). File escalated to Partner.`
          : prev.failReason,
        evidenceQuality: nextEvidence,
        compliance: nextCompliance,
        skepticism: nextSkepticism,
        judgment: nextJudgment,
        reviewerTrust: nextTrust,
        redPenTotal: nextRedPenTotal,
        cleanSignOffStreak: 0,
        workingPapers: {
          ...prev.workingPapers,
          [prev.activeWpId]: {
            ...wp,
            status: 'needs-revision',
            redPens: [
              ...wp.redPens.map((n) => ({ ...n, resolved: true })),
              ...result.annotations,
            ],
            reviewCount: wp.reviewCount + 1,
            cleanFirstSubmit: false,
          },
        },
      };
    });

    if (result.passed) {
      setDeskNotice(
        activeWp.cleanFirstSubmit
          ? `Engagement Partner Meera signed off ${state.activeWpId} on first attempt! (+1 Efficiency Time Token & +5 Trust)`
          : `Engagement Partner Meera signed off ${state.activeWpId} cleanly! Open the next Working Paper.`
      );
    } else {
      setDeskNotice(
        `Engagement Partner Meera marked up ${state.activeWpId} with ${result.annotations.length} red pen note(s) directly on the paper.`
      );
    }
  };

  const handleProceedNextWp = () => {
    const idx = WP_ORDER.indexOf(state.activeWpId);
    const nextWpId = WP_ORDER[idx + 1];
    if (!nextWpId) {
      setState((prev) => ({ ...prev, phase: 'won' }));
      setActiveTab('summary');
      return;
    }

    const nextDocs = WP_DOCUMENTS_BY_TASK[nextWpId] ?? [];
    setDropRejection(null);

    setState((prev) => {
      const existingIds = new Set(prev.inbox.map((d) => d.id));
      const newDocs = nextDocs.filter((d) => !existingIds.has(d.id));
      const nextDay = Math.max(
        prev.auditDay + 1,
        nextDocs[0]?.arrivedDay ?? prev.auditDay + 1
      );

      return {
        ...prev,
        activeWpId: nextWpId,
        auditDay: nextDay,
        partnerPressure: Math.min(100, prev.partnerPressure + 4),
        openDocId: nextDocs[0]?.id ?? null,
        wp2WarehouseOpen: false,
        inbox: [...newDocs, ...prev.inbox],
        workingPapers: {
          ...prev.workingPapers,
          [nextWpId]: {
            ...prev.workingPapers[nextWpId],
            status:
              prev.workingPapers[nextWpId].status === 'locked'
                ? 'draft'
                : prev.workingPapers[nextWpId].status,
            preparedDate: `Day ${nextDay}`,
          },
        },
      };
    });
    setDeskNotice(
      `Opened ${nextWpId} (${state.workingPapers[nextWpId].saStandard}) — new client files arrived in Inbox.`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasNextWp = WP_ORDER.indexOf(state.activeWpId) < WP_ORDER.length - 1;
  const isHintUnlocked = state.unlockedHintWps.includes(state.activeWpId);


  return (
    <div className="audit-lab-root min-h-screen flex flex-col bg-[#F8FAFC] paper-grid text-[#0F172A] overflow-x-clip">
      {storageWarningBanner}
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-3 sm:gap-6 min-w-0">
          <button
            type="button"
            onClick={handleReturnHome}
            className="font-editorial text-sm sm:text-lg font-semibold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Chartered Seed Studio
          </button>

          <nav
            aria-label="Primary navigation"
            className="min-w-0 flex-1 overflow-x-auto no-scrollbar flex items-center md:justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium py-1"
          >
            <button
              type="button"
              onClick={handleReturnHome}
              className="min-h-[40px] py-1 whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-600 hover:text-[#0F2942] transition-colors cursor-pointer"
            >
              Home
            </button>
            {(
              [
                { id: 'desk', label: 'Audit Desk' },
                { id: 'team', label: 'Audit Team' },
                { id: 'summary', label: 'File Verdict' },
              ] as { id: DeskTab; label: string }[]
            ).map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[40px] py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#0F2942] border-[#0F2942] font-semibold'
                      : 'text-slate-600 border-transparent hover:text-[#0F2942]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowHowToPlay(true)}
              className={`min-h-[40px] py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                showHowToPlay
                  ? 'text-[#0F2942] border-[#0F2942] font-semibold'
                  : 'text-slate-600 border-transparent hover:text-[#0F2942]'
              }`}
            >
              How to Play
            </button>
            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="min-h-[40px] py-1 whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-600 hover:text-[#0F2942] transition-colors cursor-pointer"
            >
              Rules &amp; Scoring
            </button>
            <button
              type="button"
              onClick={() => {
                resetGuideCompleted('audit_basics');
                setActiveTab('desk');
                setAuditGuideRunKey((k) => k + 1);
                setShowAuditGuide(true);
              }}
              className="min-h-[40px] py-1 whitespace-nowrap shrink-0 border-b-2 border-transparent text-slate-600 hover:text-[#0F2942] transition-colors cursor-pointer"
            >
              Replay Guide
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowFileBar((v) => !v);
                setConfirmReset(false);
              }}
              className="min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer whitespace-nowrap"
            >
              Save
              <span className="hidden sm:inline"> Game</span>
            </button>
          </div>
        </div>
      </header>

      {/* Non-blocking Save & File Management Bar */}
      {showFileBar && (
        <div className="bg-[#0F2942] text-white border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">Active File:</span>
              <span className="text-slate-200">{activeSlotName}</span>
              <button
                type="button"
                onClick={handleQuickSaveCurrent}
                className="px-3 py-1.5 bg-white text-[#0F2942] font-semibold rounded hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Save Now
              </button>
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-white/25 text-white font-semibold rounded hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export JSON</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={saveAsInput}
                onChange={(e) => setSaveAsInput(e.target.value)}
                placeholder={`New save name (e.g., Before ${state.activeWpId})`}
                maxLength={60}
                className="px-2.5 py-1.5 text-xs text-[#0F172A] bg-white rounded w-full sm:w-56 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveCheckpoint}
                className="px-3 py-1.5 bg-[#0F766E] text-white font-semibold rounded hover:bg-[#0d655e] transition-colors cursor-pointer whitespace-nowrap"
              >
                Save As Copy
              </button>

              {confirmReset ? (
                <>
                  <button
                    type="button"
                    onClick={resetDesk}
                    className="px-3 py-1.5 bg-[#991B1B] text-white font-semibold rounded hover:bg-red-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 border border-white/25 rounded cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="px-3 py-1.5 border border-white/25 text-slate-200 hover:bg-white/10 rounded transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reset Engagement
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setShowFileBar(false);
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1.5 text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Desk Meters */}
      <DeskMetersBar state={state} />

      {/* Full Statutory Engagement Companion Switcher (strictly for audit-desk-full) */}
      {activeGameId === 'audit-desk-full' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                Kaveri Spinning &amp; Weaves · Batch{' '}
                {auditDeskVariantIndex === 0 ? 'KSW-26-I' : 'KSW-26-II'}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                59m Plan: Briefing 3m · Docs 12m · Risk 6m · Testing 18m · Discussion 4m · Memo 11m · Debrief 5m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Working Papers (WP-00A..WP-R3)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Case Evidence &amp; Partner Memo (59m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 210 Gate Companion Switcher (strictly for audit-desk-sa210) */}
      {activeGameId === 'audit-desk-sa210' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 210 — The Engagement Gate · Kaveri Spinning &amp; Weaves Ltd.
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Letter 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Working Papers (WP-00A &amp; WP-00B)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Editable Draft &amp; Acceptance File (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 230 Paper Trail Companion Switcher (strictly for audit-desk-sa230) */}
      {activeGameId === 'audit-desk-sa230' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 230 — The Paper Trail · Kaveri Spinning &amp; Weaves Ltd.
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Rewrite WP 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                WP-REV Review (WP-01..WP-03)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Extended Binder (WP-04..WP-06 · 42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 315 + SA 320 Planning Desk Companion Switcher (strictly for audit-desk-planning) */}
      {activeGameId === 'audit-desk-planning' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 315 + SA 320 — Risk &amp; Materiality Desk · Kaveri Spinning &amp; Weaves Ltd.
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Planning Memo 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Planning WPs (WP-P1..WP-P4)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Adjusted TB, Ratios &amp; Planning Memo (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 505 Mailroom Companion Switcher (strictly for audit-desk-sa505) */}
      {activeGameId === 'audit-desk-sa505' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 505 — The Mailroom ·{' '}
                {sa505VariantIndex === 0 ? 'Batch KSW-505-A' : 'Batch KSW-505-B'}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Written WP 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 505 Mailroom Queue (WP-01)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Reply Headers, Receipts &amp; Exception WP (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 501 Warehouse Companion Switcher (strictly for audit-desk-sa501) */}
      {activeGameId === 'audit-desk-sa501' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 501 — The Warehouse ·{' '}
                {sa501VariantIndex === 0 ? 'Layout W1' : 'Layout W2'}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Count Memo 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 501 Warehouse Map (WP-02)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Randomised Bins, Movements &amp; Count Memo (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 550 Hidden Web Companion Switcher (strictly for audit-desk-sa550) */}
      {activeGameId === 'audit-desk-sa550' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 550 — The Hidden Web ·{' '}
                {sa550VariantIndex === 0 ? 'Web Alpha' : 'Web Beta'}
              </span>
              <span className="text-slate-300">|</span>
              <span>
                59m Plan: Briefing 3m · Docs 12m · Risk 6m · Testing 18m · Discussion 4m · Note &amp; TCWG 11m · Debrief 5m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 550 Hidden Web (WP-E4)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Minutes, Bank Trail, HR Master &amp; TCWG Pack (59m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 570 Going Concern Companion Switcher (strictly for audit-desk-sa570) */}
      {activeGameId === 'audit-desk-sa570' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 570 — The Distress Signal (Going Concern)
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · GC Memo &amp; Report 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 570 Going Concern (WP-E5)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                12M Cash Forecast, Covenants &amp; MURGC Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 450 Misstatement Ledger Companion Switcher (strictly for audit-desk-sa450) */}
      {activeGameId === 'audit-desk-sa450' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 450 — The Misstatement Ledger (Evaluation of Misstatements)
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Schedule &amp; TCWG 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 450 Misstatement Ledger (WP-C1)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Prior-Year, Tax Effects &amp; TCWG Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 560 Subsequent Events Companion Switcher (strictly for audit-desk-sa560) */}
      {activeGameId === 'audit-desk-sa560' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 560 — The Calendar (Subsequent Events)
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Memo &amp; Notes 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 560 The Calendar (WP-C2)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Extra Events, Minutes &amp; Notes 32–35 Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 580 Written Representations Companion Switcher (strictly for audit-desk-sa580) */}
      {activeGameId === 'audit-desk-sa580' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 580 — The Signature (Written Representations)
              </span>
              <span className="text-slate-300">|</span>
              <span>
                25m Plan: Briefing 2m · Docs 6m · Analysis 5m · Decisions 3m · Written Task 6m · Debrief 3m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 580 The Signature (WP-C3)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Ledgers, Emails &amp; Final Letter Pack (25m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SA 700/705 Audit Report Companion Switcher (strictly for audit-desk-sa700) */}
      {activeGameId === 'audit-desk-sa700' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                SA 700/705 — The Report (Forming the Opinion &amp; Modifications)
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Written Task 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                SA 700/705 The Report (WP-R1)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Pervasiveness, Disclosures &amp; Full Report Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* The Audit War Room Companion Switcher (strictly for audit-desk-warroom) */}
      {activeGameId === 'audit-desk-warroom' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                The Audit War Room — Multi-Tasking Simulation
              </span>
              <span className="text-slate-300">|</span>
              <span>
                59m Plan: Briefing 3m · Docs 12m · Risk 6m · Testing 18m · Discussion 4m · Written Task 11m · Debrief 5m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('wps');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'wps' && activeTab === 'desk'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                War Room Kanban (WP-WAR)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskWorkbenchMode('extended');
                  if (activeTab !== 'desk') setActiveTab('desk');
                }}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  deskWorkbenchMode === 'extended' && activeTab === 'desk'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Ticket Evidence Pack &amp; Partner Memo (59m)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChunkErrorBoundary
          resetKey={`${activeTab}-${state.activeWpId}-${deskWorkbenchMode}`}
          label="Audit Desk View"
        >
          <Suspense
            fallback={
              <div className="p-8 text-center text-sm text-slate-500">
                Loading Audit Workbench...
              </div>
            }
          >
            {activeTab === 'team' ? (
              <DeskTeamView
                state={state}
                onReturnToDesk={() => setActiveTab('desk')}
              />
            ) : activeTab === 'summary' ||
              state.phase === 'won' ||
              state.phase === 'failed' ||
              state.phase === 'declined-gate' ? (
              <DeskEndScreen
                state={state}
                onRestart={resetDesk}
                onReturnToDesk={() => setActiveTab('desk')}
                onEnterWhatIfMode={handleEnterWhatIfMode}
              />
            ) : activeGameId === 'audit-desk-full' &&
              deskWorkbenchMode === 'extended' ? (
              <AuditDeskExtendedPanel
                variantIndex={auditDeskVariantIndex}
                slotKey={activeSlotId ?? 'autosave'}
                onStartNextPlaythrough={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa210' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa210ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetGateRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa230' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa230ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetPaperTrailRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-planning' &&
              deskWorkbenchMode === 'extended' ? (
              <PlanningExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetPlanningRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa505' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa505ExtendedPanel
                variantIndex={sa505VariantIndex}
                slotKey={activeSlotId ?? 'autosave'}
                onResetMailroomRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa501' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa501ExtendedPanel
                variantIndex={sa501VariantIndex}
                slotKey={activeSlotId ?? 'autosave'}
                onResetWarehouseRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa550' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa550ExtendedPanel
                variantIndex={sa550VariantIndex}
                slotKey={activeSlotId ?? 'autosave'}
                onResetWebRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa570' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa570ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetGoingConcernRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa450' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa450ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetLedgerRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa560' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa560ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetCalendarRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa580' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa580ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetSignatureRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-sa700' &&
              deskWorkbenchMode === 'extended' ? (
              <Sa700ExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetReportRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : activeGameId === 'audit-desk-warroom' &&
              deskWorkbenchMode === 'extended' ? (
              <WarRoomExtendedPanel
                slotKey={activeSlotId ?? 'autosave'}
                onResetWarRoomRun={resetDesk}
                onBackToWps={() => setDeskWorkbenchMode('wps')}
                onReturnHome={handleReturnHome}
              />
            ) : (
              <>
                {/* Live Audit Senior Bar (Arjun Nair + Hint Cost + Consequence Alerts) */}
                <SeniorGuideBar
                  guidance={seniorGuidance}
                  deskNotice={deskNotice}
                  sa200Pillar={activeWp.sa200Pillar}
                  hintUnlocked={isHintUnlocked}
                  timeTokens={state.timeTokens}
                  timeTokenHistory={state.timeTokenHistory ?? []}
                  onUnlockHint={handleUnlockHint}
                  onAction={handleSeniorAction}
                  onOpenHowToPlay={() => setShowHowToPlay(true)}
                />

                {/* 3-Column Desk Grid */}
                <main className="max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-4 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  {/* ZONE 1: CLIENT INBOX */}
                  <div className="lg:col-span-3 min-w-0">
                    <ClientInbox
                      documents={state.inbox}
                      activeWpId={state.activeWpId}
                      openDocId={openDoc?.id ?? null}
                      attachedDocIds={activeWp.attachedDocIds}
                      onOpenDoc={handleOpenDoc}
                      onAttachDoc={handleAttachEvidence}
                    />
                  </div>

                  {/* ZONE 2: DOCUMENT INSPECTOR + ACTIVE WORKING PAPER */}
                  <div className="lg:col-span-6 min-w-0 space-y-4">
                  <DocumentInspector
                    state={state}
                    doc={openDoc}
                    onUpdateState={handleUpdateState}
                    onGenerateDoc={handleGenerateDoc}
                    onDeclineEngagement={handleDeclineEngagement}
                    onIssueConfirmation={handleIssueConfirmation}
                    onRequestBankStatement={handleRequestBankStatement}
                    onRelyMgmtRep={handleRelyMgmtRep}
                    onSelectLedgerRef={handleSelectLedgerRef}
                    onTickBankRow={handleTickBankRow}
                    onToggleWarehouseMap={(open) =>
                      setState((prev) => ({ ...prev, wp2WarehouseOpen: open }))
                    }
                    onObserveBin={handleObserveBin}
                    onFlagWhiteout={handleFlagWhiteout}
                    onExcludeConsignment={handleExcludeConsignment}
                    onCrossRefClick={handleCrossRefClick}
                    onAssignClause={handleAssignClause}
                    onChangeRedraftText={(text) =>
                      setState((prev) => ({ ...prev, wp4RedraftText: text }))
                    }
                    onSaveRedraftLetter={handleSaveRedraftLetter}
                    onAttachDoc={handleAttachEvidence}
                    onOpenDoc={handleOpenDoc}
                    onFocusQueryBar={(recipient, templateId) => {
                      if (recipient) {
                        setPresetRecipient(recipient);
                      }
                      if (templateId) {
                        setPresetTemplateId(templateId);
                      }
                      document
                        .getElementById('audit-query-bar')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'end' });
                    }}
                  />

                  <div id="active-working-paper" className="scroll-mt-20">
                    <WorkingPaperSheet
                      state={state}
                      wp={activeWp}
                      dropRejection={dropRejection}
                      onUpdateField={(wpId, field, value) =>
                        setState((prev) => ({
                          ...prev,
                          workingPapers: {
                            ...prev.workingPapers,
                            [wpId]: {
                              ...prev.workingPapers[wpId],
                              [field]: value,
                            },
                          },
                        }))
                      }
                      onDropEvidence={handleAttachEvidence}
                      onRemoveEvidence={handleRemoveEvidence}
                      onUpdateMemo={handleUpdateMemo}
                      onSubmitForReview={handleSubmitForReview}
                      onProceedNextWp={handleProceedNextWp}
                      hasNextWp={hasNextWp}
                    />
                  </div>
                </div>

                  {/* ZONE 3: 5-PHASE AUDIT BINDER & SA RULEBOOK */}
                  <div className="lg:col-span-3 min-w-0">
                    <AuditFilePanel
                      state={state}
                      onSelectWp={handleSelectWp}
                      onUnlockRulebook={handleUnlockRulebook}
                      onUnlockPracticeMode={handleUnlockPracticeMode}
                    />
                  </div>
                </main>

                {/* ZONE 4: PINNED TONE-SENSITIVE QUERY BAR */}
                <QueryBar
                  activeWpId={state.activeWpId}
                  inboxDocs={state.inbox}
                  presetRecipient={presetRecipient}
                  presetTemplateId={presetTemplateId}
                  onClearPreset={() => {
                    setPresetRecipient(null);
                    setPresetTemplateId(null);
                  }}
                  onSendQuery={handleSendQuery}
                />
              </>
            )}
          </Suspense>
        </ChunkErrorBoundary>
      </div>

      {/* How to Play Guide Modal */}
      {showHowToPlay && (
        <ChunkErrorBoundary resetKey="desk-guide" label="How to Play Guide">
          <Suspense fallback={null}>
            <HowToPlayModal
              isOpen={showHowToPlay}
              onClose={() => setShowHowToPlay(false)}
              activeWpId={state.activeWpId}
            />
          </Suspense>
        </ChunkErrorBoundary>
      )}

      <RulesScoringModal
        open={showRulesModal}
        initialTab="audit"
        onClose={() => setShowRulesModal(false)}
      />

      <InteractiveGuideOverlay
        key={`audit-guide-${auditGuideRunKey}`}
        trackId="audit_basics"
        trackLabel="Audit Basics (SA 200 & 210)"
        open={showAuditGuide}
        steps={auditGuideSteps}
        onFinish={() => setShowAuditGuide(false)}
        onSkip={() => setShowAuditGuide(false)}
      />
    </div>
  );
}
