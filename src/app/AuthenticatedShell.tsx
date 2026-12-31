/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { type ComponentType, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import ChunkErrorBoundary from '../components/ChunkErrorBoundary';
import type { CaFinalCaseId } from '../components/CaFinalCommandCenter';
import type { DeskLaunchRequest } from './screens/AuditDeskScreen';
import { StorageWarningBanner } from './components/StorageWarningBanner';
import { applyReadingPrefs, loadReadingPrefs } from '../components/ReadingPreferencesControls';
import { useAppRouter } from './hooks/useAppRouter';
import { useAuth } from '../context/AuthContext';
import { PaymentModal } from '../components/payments/PaymentModal';
import { LockedModuleScreen } from '../components/payments/LockedModuleScreen';
import type { LegalDocTab } from '../components/LegalDocsModal';
import type { PaidModuleId } from '../lib/plans';
import {
  NEW_YEAR_FREE_AUDIT_GAME_IDS,
  formatInr,
  getPlanForModule,
  isAuditGameFreeNow,
  isNewYearFreeEventActive,
} from '../lib/plans';
import { CaGameId, getGameById } from '../data/caGamesCatalog';
import {
  getSpecializedByCaFinalCaseId,
  getSpecializedByGameId,
} from '../data/specializedRegistry';
import type {
  CaLevel,
  ClauseCheckerCategory,
  ClauseCompletionResult,
} from '../types/clauseChecker';
import type { RiskControlResult } from '../data/workbenches/riskControlData';
import type { FirmCareerState } from '../types/careerHub';
import {
  clearStorageError,
  exportWorkspaceBackup,
  getClauseResults,
  getFirmCareerState,
  getSa330Result,
  getSavedLevelPreference,
  setSavedLevelPreference,
  importWorkspaceBackup,
  listSavedGames,
  saveClauseResult,
  saveSa330Result,
  SavedGameSlot,
  StorageErrorEvent,
  subscribeStorageError,
} from '../utils/saveManager';
import {
  CLOUD_SYNC_EVENT,
  type CloudSyncState,
  getSyncState,
  initCloudSyncForUser,
  subscribeSyncState,
  teardownCloudSync,
  triggerManualCloudSync,
} from '../utils/cloudSync';
import { getAllMistakes } from '../utils/mistakeTracker';

function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (firstErr) {
      const msg = firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (/dynamically imported module|loading chunk|failed to fetch/i.test(msg)) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return factory();
      }
      throw firstErr;
    }
  });
}

const LegalDocsModal = lazyWithRetry(() =>
  import('../components/LegalDocsModal').then((m) => ({
    default: m.LegalDocsModal,
  }))
);

const PaymentResultPage = lazyWithRetry(() =>
  import('../components/payments/PaymentResultPage').then((m) => ({
    default: m.PaymentResultPage,
  }))
);
const CaPracticeStudio = lazyWithRetry(() =>
  import('../components/CaPracticeStudio').then((m) => ({
    default: m.CaPracticeStudio,
  }))
);
const AuditCampaignDashboard = lazyWithRetry(() =>
  import('../components/AuditCampaignDashboard').then((m) => ({
    default: m.AuditCampaignDashboard,
  }))
);
const HowToPlayTutorial = lazyWithRetry(() =>
  import('../components/HowToPlayTutorial').then((m) => ({
    default: m.HowToPlayTutorial,
  }))
);
const CaFinalLabShell = lazyWithRetry(() =>
  import('../components/CaFinalCommandCenter').then((m) => ({
    default: m.CaFinalLabShell,
  }))
);
const ClauseCheckerWorkbench = lazyWithRetry(
  () => import('../components/workbenches/ClauseCheckerWorkbench')
);
const RiskControlWorkbench = lazyWithRetry(
  () => import('../components/workbenches/RiskControlWorkbench')
);
const SpecializedScreen = lazyWithRetry(() =>
  import('./screens/SpecializedScreen').then((m) => ({
    default: m.SpecializedScreen,
  }))
);
const AuditDeskScreen = lazyWithRetry(() =>
  import('./screens/AuditDeskScreen').then((m) => ({
    default: m.AuditDeskScreen,
  }))
);
const FmInterDeskShell = lazyWithRetry(
  () => import('../components/fm-inter/FmInterDeskShell')
);
const FmFinalDeskShell = lazyWithRetry(
  () => import('../components/fm-final/FmFinalDeskShell')
);
const SeniorMentorDrawer = lazyWithRetry(
  () => import('../components/SeniorMentorDrawer')
);
const MistakeReviewModal = lazyWithRetry(() =>
  import('../components/MistakeReviewModal').then((m) => ({
    default: m.MistakeReviewModal,
  }))
);

function ScreenFallback({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`p-8 text-center text-sm ${
        dark ? 'text-slate-400' : 'text-slate-500'
      }`}
    >
      {label}
    </div>
  );
}

export default function AuthenticatedShell() {
  const {
    user,
    profile,
    orders,
    isAdmin,
    hasFullModuleAccess,
    paymentModal,
    openPaymentModal,
    closePaymentModal,
    signOutUser,
    deleteMyAccount,
    resendVerification,
    pendingStripeBanner,
    dismissStripeBanner,
    paymentResult,
    dismissPaymentResult,
  } = useAuth();

  const [storageError, setStorageError] = useState<StorageErrorEvent | null>(null);
  const [firmCareer, setFirmCareer] = useState<FirmCareerState>(() => getFirmCareerState());
  const [clauseResults, setClauseResults] = useState<
    Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>>
  >(() => getClauseResults());
  const [sa330Result, setSa330Result] = useState<RiskControlResult | null>(() => getSa330Result());
  const [savedGames, setSavedGames] = useState<SavedGameSlot[]>(() => listSavedGames());
  const [showTutorialModal, setShowTutorialModal] = useState(false);
  const [showMistakeModal, setShowMistakeModal] = useState(false);
  const [syncState, setSyncState] = useState<CloudSyncState>(() => getSyncState());
  const [activeMistakesCount, setActiveMistakesCount] = useState<number>(() => {
    try {
      return getAllMistakes().filter((m) => !m.reviewed).length;
    } catch {
      return 0;
    }
  });
  const [legalModalTab, setLegalModalTab] = useState<LegalDocTab | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteStep, setDeleteStep] = useState<1 | 2>(1);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const sessionSeqRef = useRef(1);
  const [deskLaunch, setDeskLaunch] = useState<DeskLaunchRequest | null>(null);

  const openDeleteModal = useCallback(() => {
    setDeleteStep(1);
    setDeleteConfirmText('');
    setDeleteError(null);
    setDeleteBusy(false);
    setDeleteModalOpen(true);
  }, []);

  const closeDeleteModal = useCallback(() => {
    if (deleteBusy) return;
    setDeleteModalOpen(false);
    setDeleteStep(1);
    setDeleteConfirmText('');
    setDeleteError(null);
  }, [deleteBusy]);

  const handleConfirmDeleteAccount = useCallback(async () => {
    if (deleteConfirmText.trim() !== 'DELETE') {
      setDeleteError('Please type DELETE in capital letters to confirm permanent deletion.');
      return;
    }
    setDeleteBusy(true);
    setDeleteError(null);
    const result = await deleteMyAccount();
    setDeleteBusy(false);
    if (!result.ok) {
      setDeleteError(result.error ?? 'Unable to delete your account right now.');
      return;
    }
    setDeleteModalOpen(false);
    setDeleteStep(1);
    setDeleteConfirmText('');
  }, [deleteConfirmText, deleteMyAccount]);

  const refreshSaves = useCallback(() => setSavedGames(listSavedGames()), []);
  const {
    screen,
    activeSpecializedClient,
    returnToCaFinal,
    activeClauseCategory,
    navigateTo,
  } = useAppRouter(refreshSaves);

  useEffect(() => subscribeStorageError((err) => setStorageError(err)), []);
  useEffect(() => {
    applyReadingPrefs(loadReadingPrefs());
  }, []);

  const refreshActiveMistakes = useCallback(() => {
    try {
      setActiveMistakesCount(getAllMistakes().filter((m) => !m.reviewed).length);
    } catch {
      // ignore malformed saves
    }
  }, []);

  useEffect(() => subscribeSyncState((next) => setSyncState(next)), []);

  useEffect(() => {
    if (!user?.uid) {
      teardownCloudSync();
      return;
    }
    initCloudSyncForUser(user.uid);
    const onCloudSynced = () => {
      setSavedGames(listSavedGames());
      setFirmCareer(getFirmCareerState());
      setClauseResults(getClauseResults());
      setSa330Result(getSa330Result());
      refreshActiveMistakes();
    };
    window.addEventListener(CLOUD_SYNC_EVENT, onCloudSynced);
    return () => {
      window.removeEventListener(CLOUD_SYNC_EVENT, onCloudSynced);
    };
  }, [user?.uid, refreshActiveMistakes]);

  const handleSyncNow = useCallback(() => {
    void triggerManualCloudSync();
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    const warm = () => {
      if (cancelled) return;
      void import('../components/CaPracticeStudio');
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warm, { timeout: 1500 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(warm, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [user]);

  const handleExportBackup = useCallback(() => {
    const json = exportWorkspaceBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ca-practice-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, []);

  const handleImportBackup = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      const result = importWorkspaceBackup(rawJson);
      if (!result.ok) return { ok: false, message: result.error };
      setSavedGames(listSavedGames());
      setFirmCareer(getFirmCareerState());
      setClauseResults(getClauseResults());
      setSa330Result(getSa330Result());
      return {
        ok: true,
        message: `Restored ${result.savesImported} save file(s) and ${result.clientsImported} signed-off case(s).`,
      };
    },
    []
  );

  const handleReturnStudio = useCallback(() => {
    setSavedGames(listSavedGames());
    navigateTo({ screen: 'studio', returnToCaFinal: false });
  }, [navigateTo]);

  const handleReturnHome = useCallback(() => {
    setSavedGames(listSavedGames());
    navigateTo({ screen: 'home', returnToCaFinal: false });
  }, [navigateTo]);

  const handleOpenCorpLawTab = useCallback(
    (
      tab: 'private' | 'public' | 'llp_foreign' | 'ca_final' | 'filing_desk',
      level: 'CA_INTER' | 'CA_FINAL'
    ) => {
      setSavedLevelPreference(level);
      try {
        sessionStorage.setItem('ca_corp_initial_hub_tab', tab);
        sessionStorage.setItem('ca_corp_active_level', level);
      } catch {
        // ignore storage errors
      }
      navigateTo({
        screen: 'specialized',
        specializedClient: 'corp-affairs',
        returnToCaFinal: false,
      });
    },
    [navigateTo]
  );

  const handleStartNewGame = useCallback(
    ({
      gameId,
      slotName,
      practiceMode,
    }: {
      gameId: CaGameId;
      slotName: string;
      practiceMode: boolean;
    }) => {
      if (gameId === 'fm-inter-investors-desk') {
        setSavedLevelPreference('CA_INTER');
        navigateTo({ screen: 'fm-inter' });
        return;
      }
      if (gameId === 'fm-final-advisory') {
        setSavedLevelPreference('CA_FINAL');
        navigateTo({ screen: 'fm-final-advisory' });
        return;
      }
      if (gameId === 'corp-affairs') {
        navigateTo({
          screen: 'specialized',
          specializedClient: 'corp-affairs',
          returnToCaFinal: false,
        });
        return;
      }

      const hasFullAudit = hasFullModuleAccess('audit');
      const isFreeAuditNow = isAuditGameFreeNow(gameId);
      if (!isFreeAuditNow && !hasFullAudit) {
        openPaymentModal(getPlanForModule('audit'), 'plans');
        return;
      }

      if (gameId === 'audit-desk-ca-final') {
        navigateTo({ screen: 'ca-final' });
        return;
      }
      if (gameId === 'sa330-control-room') {
        navigateTo({ screen: 'sa330' });
        return;
      }
      const specializedEntry = getSpecializedByGameId(gameId);
      if (specializedEntry) {
        navigateTo({
          screen: 'specialized',
          specializedClient: specializedEntry.clientId,
          returnToCaFinal: false,
        });
        return;
      }
      if (
        gameId === 'clause-checker-caro' ||
        gameId === 'clause-checker-ethics' ||
        gameId === 'clause-checker-company'
      ) {
        const cat: ClauseCheckerCategory =
          gameId === 'clause-checker-ethics'
            ? 'ethics'
            : gameId === 'clause-checker-company'
              ? 'company'
              : 'caro';
        navigateTo({ screen: 'clause-checker', clauseCategory: cat });
        return;
      }
      sessionSeqRef.current += 1;
      setDeskLaunch({
        mode: 'new',
        gameId,
        slotName,
        practiceMode,
        sessionKey: sessionSeqRef.current,
      });
      navigateTo({ screen: 'desk' });
    },
    [hasFullModuleAccess, navigateTo, openPaymentModal]
  );

  const handleLoadSavedGame = useCallback(
    (slot: SavedGameSlot) => {
      if (!isAuditGameFreeNow(slot.gameId) && !hasFullModuleAccess('audit')) {
        openPaymentModal(getPlanForModule('audit'), 'plans');
        return;
      }
      sessionSeqRef.current += 1;
      setDeskLaunch({ mode: 'load', slot, sessionKey: sessionSeqRef.current });
      navigateTo({ screen: 'desk' });
    },
    [hasFullModuleAccess, navigateTo, openPaymentModal]
  );

  const handleLaunchUnlockedModule = useCallback(
    (moduleId: PaidModuleId) => {
      if (moduleId === 'audit') {
        navigateTo({ screen: 'home' });
        return;
      }
      if (moduleId === 'fm') {
        navigateTo({ screen: 'fm-inter' });
        return;
      }
      navigateTo({
        screen: 'specialized',
        specializedClient: 'corp-affairs',
        returnToCaFinal: false,
      });
    },
    [navigateTo]
  );

  if (!user) return null;

  const globalComplianceModals = (
    <>
      {legalModalTab !== null && (
        <Suspense fallback={null}>
          <LegalDocsModal
            isOpen
            initialTab={legalModalTab}
            onClose={() => setLegalModalTab(null)}
          />
        </Suspense>
      )}
      {deleteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={closeDeleteModal}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-6 shadow-2xl space-y-4 text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <h2 id="delete-account-title" className="text-lg font-bold text-rose-700">
                Delete Account Permanently
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {deleteStep === 1
                  ? 'Under India’s DPDP Act, 2023, you may permanently erase your account. This removes your profile, active entitlements, linked order records, and sign-in credentials from our database and authentication system. This action cannot be undone.'
                  : 'Final confirmation: Type DELETE below to permanently remove your Chartered Seed Studio account.'}
              </p>
            </div>

            {deleteStep === 2 && (
              <div className="space-y-1.5">
                <label htmlFor="confirm-delete-input" className="block text-xs font-semibold text-slate-700">
                  Type <span className="font-mono text-rose-700">DELETE</span> to confirm
                </label>
                <input
                  id="confirm-delete-input"
                  type="text"
                  autoComplete="off"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="DELETE"
                  disabled={deleteBusy}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
              </div>
            )}

            {deleteError && (
              <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                {deleteError}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={deleteBusy}
                onClick={closeDeleteModal}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              {deleteStep === 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setDeleteError(null);
                    setDeleteStep(2);
                  }}
                  className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  disabled={deleteBusy || deleteConfirmText.trim() !== 'DELETE'}
                  onClick={() => void handleConfirmDeleteAccount()}
                  className="rounded-lg bg-rose-700 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deleteBusy ? 'Deleting...' : 'Delete Permanently'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );

  const paymentModalEl = (
    <>
      <PaymentModal
        open={paymentModal.open}
        initialPlanId={paymentModal.planId}
        initialTab={paymentModal.tab}
        onClose={closePaymentModal}
        onLaunchModule={handleLaunchUnlockedModule}
        onOpenLegal={(tab) => setLegalModalTab(tab)}
      />
      {globalComplianceModals}
      <Suspense fallback={null}>
        <SeniorMentorDrawer
          activeScreen={screen}
          activeClientId={activeSpecializedClient}
          activeClauseCategory={activeClauseCategory}
        />
      </Suspense>
      {showMistakeModal && (
        <Suspense fallback={null}>
          <MistakeReviewModal
            open={showMistakeModal}
            onClose={() => {
              setShowMistakeModal(false);
              refreshActiveMistakes();
            }}
            syncState={syncState}
            onSyncNow={handleSyncNow}
            onMistakesChanged={setActiveMistakesCount}
          />
        </Suspense>
      )}
    </>
  );

  const paymentNoticeBanner = pendingStripeBanner ? (
    <div
      role={pendingStripeBanner.ok ? 'status' : 'alert'}
      className={`px-4 py-2.5 text-xs flex items-center justify-between gap-4 border-b ${
        pendingStripeBanner.ok
          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
          : 'bg-rose-50 border-rose-200 text-rose-900'
      }`}
    >
      <span>{pendingStripeBanner.message}</span>
      <button
        type="button"
        onClick={dismissStripeBanner}
        className="font-semibold underline cursor-pointer shrink-0"
      >
        Dismiss
      </button>
    </div>
  ) : null;

  const storageWarningBanner = (
    <>
      {paymentNoticeBanner}
      <StorageWarningBanner
        storageError={storageError}
        onExportBackup={handleExportBackup}
        onDismiss={clearStorageError}
      />
    </>
  );

  if (paymentResult) {
    return (
      <div className="audit-lab-root overflow-x-clip">
        <ChunkErrorBoundary resetKey="payment-result" label="Payment Receipt">
          <Suspense fallback={<ScreenFallback label="Loading payment receipt..." />}>
            <PaymentResultPage
              result={paymentResult}
              onBackToStudio={() => {
                dismissPaymentResult();
                navigateTo({ screen: 'studio' });
              }}
              onLaunchModule={(moduleId) => {
                dismissPaymentResult();
                handleLaunchUnlockedModule(moduleId);
              }}
              onRetryPayment={() => {
                dismissPaymentResult();
                openPaymentModal('monthly-all-access', 'plans');
              }}
              onOpenBillingHistory={() => {
                dismissPaymentResult();
                openPaymentModal('monthly-all-access', 'history');
              }}
            />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'ca-final') {
    if (!hasFullModuleAccess('audit')) {
      return (
        <>
          <LockedModuleScreen
            moduleId="audit"
            onUnlock={() => openPaymentModal(getPlanForModule('audit'), 'plans')}
            onBackToStudio={() => navigateTo({ screen: 'studio' })}
          />
          {paymentModalEl}
        </>
      );
    }
    const hasInterGraduated = savedGames.some((s) => s.phase === 'won');
    return (
      <div className="audit-lab-root min-h-screen bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
        {storageWarningBanner}
        <ChunkErrorBoundary resetKey="ca-final" label="CA Final Command Center">
          <Suspense fallback={<ScreenFallback label="Loading Audit Workbench..." />}>
            <CaFinalLabShell
              firmCareer={firmCareer}
              hasInterGraduated={hasInterGraduated}
              onLaunchCaseFile={(caseId: CaFinalCaseId) => {
                const entry = getSpecializedByCaFinalCaseId(caseId);
                if (!entry) return;
                navigateTo({
                  screen: 'specialized',
                  specializedClient: entry.clientId,
                  returnToCaFinal: true,
                });
              }}
              onReturnHome={handleReturnStudio}
            />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'clause-checker') {
    if (!hasFullModuleAccess('audit')) {
      return (
        <>
          <LockedModuleScreen
            moduleId="audit"
            onUnlock={() => openPaymentModal(getPlanForModule('audit'), 'plans')}
            onBackToStudio={() => navigateTo({ screen: 'studio' })}
          />
          {paymentModalEl}
        </>
      );
    }
    const savedPref = getSavedLevelPreference();
    const resolvedLevel: CaLevel = savedPref === 'ALL' ? 'BOTH' : savedPref;
    return (
      <div className="audit-lab-root min-h-screen bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
        {storageWarningBanner}
        <ChunkErrorBoundary
          resetKey={`clause-${activeClauseCategory}-${resolvedLevel}`}
          label="Clause Checker Workbench"
        >
          <Suspense fallback={<ScreenFallback label="Loading Clause Checker Workbench..." />}>
            <ClauseCheckerWorkbench
              key={`${activeClauseCategory}-${resolvedLevel}`}
              category={activeClauseCategory}
              examLevel={resolvedLevel}
              onReturnHome={handleReturnHome}
              onComplete={(result) => setClauseResults(saveClauseResult(result))}
            />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'sa330') {
    if (!hasFullModuleAccess('audit')) {
      return (
        <>
          <LockedModuleScreen
            moduleId="audit"
            onUnlock={() => openPaymentModal(getPlanForModule('audit'), 'plans')}
            onBackToStudio={() => navigateTo({ screen: 'studio' })}
          />
          {paymentModalEl}
        </>
      );
    }
    return (
      <div className="audit-lab-root min-h-screen bg-[#0B1220] text-slate-100 overflow-x-clip">
        {storageWarningBanner}
        <ChunkErrorBoundary resetKey="sa330-control-room" label="SA 330 — The Control Room">
          <Suspense fallback={<ScreenFallback dark label="Loading SA 330 — The Control Room..." />}>
            <RiskControlWorkbench
              onReturnHome={handleReturnHome}
              onComplete={(result) => setSa330Result(saveSa330Result(result))}
            />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'specialized') {
    if (activeSpecializedClient !== 'corp-affairs' && !hasFullModuleAccess('audit')) {
      return (
        <>
          <LockedModuleScreen
            moduleId="audit"
            onUnlock={() => openPaymentModal(getPlanForModule('audit'), 'plans')}
            onBackToStudio={() => navigateTo({ screen: 'studio' })}
          />
          {paymentModalEl}
        </>
      );
    }
    return (
      <div className="audit-lab-root min-h-screen overflow-x-clip">
        <ChunkErrorBoundary
          resetKey={`specialized-${activeSpecializedClient}`}
          label="Deshmukh & Associates Client Workbench"
        >
          <Suspense fallback={<ScreenFallback label="Loading Client Audit File..." />}>
            <SpecializedScreen
              clientId={activeSpecializedClient}
              returnToCaFinal={returnToCaFinal}
              firmCareer={firmCareer}
              storageWarningBanner={storageWarningBanner}
              onFirmCareerChange={setFirmCareer}
              onExitToCaFinal={() => navigateTo({ screen: 'ca-final', returnToCaFinal: false })}
              onExitHome={
                activeSpecializedClient === 'corp-affairs'
                  ? handleReturnStudio
                  : handleReturnHome
              }
            />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'fm-inter') {
    return (
      <div className="audit-lab-root overflow-x-clip">
        {storageWarningBanner}
        <ChunkErrorBoundary resetKey="fm-inter" label="FM Investor's Desk">
          <Suspense fallback={<ScreenFallback label="Loading Financial Management Desk..." />}>
            <FmInterDeskShell onBack={handleReturnStudio} />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'fm-final-advisory') {
    return (
      <div className="audit-lab-root overflow-x-clip">
        {storageWarningBanner}
        <ChunkErrorBoundary resetKey="fm-final-advisory" label="CA Final AFM Advisory Desk">
          <Suspense fallback={<ScreenFallback label="Loading CA Final AFM Advisory Desk..." />}>
            <FmFinalDeskShell onBack={handleReturnStudio} />
          </Suspense>
        </ChunkErrorBoundary>
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'studio') {
    return (
      <div className="audit-lab-root overflow-x-clip">
        {storageWarningBanner}
        <ChunkErrorBoundary resetKey="studio" label="Chartered Seed Studio">
          <Suspense fallback={<ScreenFallback label="Loading Studio..." />}>
            <CaPracticeStudio
              savedGames={savedGames}
              firmCareer={firmCareer}
              onOpenAuditHub={() => {
                setSavedLevelPreference('CA_INTER');
                navigateTo({ screen: 'home' });
              }}
              onOpenCaFinal={() => {
                setSavedLevelPreference('CA_FINAL');
                navigateTo({ screen: 'ca-final' });
              }}
              onOpenCorpLawTab={handleOpenCorpLawTab}
              onResumeSavedGame={handleLoadSavedGame}
              onQuickStartGame={(gameId) => {
                const game = getGameById(gameId);
                handleStartNewGame({
                  gameId,
                  slotName: `${game.saCode} — Quick Start`,
                  practiceMode: false,
                });
              }}
              onOpenHowToPlay={() => setShowTutorialModal(true)}
              onExportBackup={handleExportBackup}
              onImportBackup={handleImportBackup}
              userDisplayName={profile?.displayName ?? user.displayName ?? undefined}
              userEmail={user.email ?? undefined}
              emailVerified={user.emailVerified}
              isAdmin={isAdmin}
              ordersCount={orders.length}
              hasModuleAccess={hasFullModuleAccess}
              onOpenPayment={openPaymentModal}
              onSignOut={() => void signOutUser()}
              onResendVerification={resendVerification}
              onOpenLegal={(tab) => setLegalModalTab(tab)}
              onRequestDeleteAccount={openDeleteModal}
              syncState={syncState}
              onSyncNow={handleSyncNow}
              activeMistakesCount={activeMistakesCount}
              onOpenMistakeReview={() => setShowMistakeModal(true)}
            />
          </Suspense>
        </ChunkErrorBoundary>
        {showTutorialModal && (
          <Suspense fallback={null}>
            <HowToPlayTutorial
              isOpen={showTutorialModal}
              onClose={() => setShowTutorialModal(false)}
            />
          </Suspense>
        )}
        {paymentModalEl}
      </div>
    );
  }

  if (screen === 'home') {
    const hasFullAudit = hasFullModuleAccess('audit');
    return (
      <div className="audit-lab-root overflow-x-clip">
        {!hasFullAudit && (
          <div className="bg-[#0F2942] text-white border-b border-slate-700 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-slate-200 leading-snug">
              {isNewYearFreeEventActive() ? (
                <>
                  <strong className="text-emerald-300 font-semibold">New Year Free Access (Jan 1–5 IST):</strong>{' '}
                  {NEW_YEAR_FREE_AUDIT_GAME_IDS.size} bonus Audit &amp; Ethics modules are unlocked free for everyone, plus the 21-WP Statutory Desk.
                </>
              ) : (
                <>
                  <strong className="text-emerald-300 font-semibold">Free flagship included:</strong>{' '}
                  The Audit Desk — Full Statutory Engagement (21 working papers, SA 200–706). {NEW_YEAR_FREE_AUDIT_GAME_IDS.size} bonus modules unlock free every year from Jan 1–5 (IST).
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => openPaymentModal('monthly-all-access', 'plans')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <span>Unlock Pro · {formatInr(99)}/30 days</span>
            </button>
          </div>
        )}
        {storageWarningBanner}
        <ChunkErrorBoundary resetKey="home" label="Audit Hub">
          <Suspense fallback={<ScreenFallback label="Loading Audit Hub..." />}>
            <AuditCampaignDashboard
              firmCareer={firmCareer}
              savedGames={savedGames}
              clauseResults={clauseResults}
              sa330Result={sa330Result}
              onLaunchLevel={(levelId) => {
                const game = getGameById(levelId);
                handleStartNewGame({
                  gameId: levelId,
                  slotName: `${game.saCode} — Campaign`,
                  practiceMode: false,
                });
              }}
              onResumeSavedGame={handleLoadSavedGame}
              onOpenCaFinal={() => {
                if (!hasFullAudit) {
                  openPaymentModal('monthly-all-access', 'plans');
                  return;
                }
                setSavedLevelPreference('CA_FINAL');
                navigateTo({ screen: 'ca-final' });
              }}
              onBackToStudio={() => navigateTo({ screen: 'studio' })}
              onOpenHowToPlay={() => setShowTutorialModal(true)}
            />
          </Suspense>
        </ChunkErrorBoundary>
        {showTutorialModal && (
          <Suspense fallback={null}>
            <HowToPlayTutorial
              isOpen={showTutorialModal}
              onClose={() => setShowTutorialModal(false)}
            />
          </Suspense>
        )}
        {paymentModalEl}
      </div>
    );
  }

  return (
    <div className="audit-lab-root min-h-screen overflow-x-clip">
      <ChunkErrorBoundary resetKey={`desk-${deskLaunch?.sessionKey ?? 0}`} label="Audit Desk">
        <Suspense fallback={<ScreenFallback label="Loading Audit Desk..." />}>
          <AuditDeskScreen
            key={deskLaunch?.sessionKey ?? 0}
            launchRequest={deskLaunch}
            storageWarningBanner={storageWarningBanner}
            onReturnHome={handleReturnHome}
            onExportBackup={handleExportBackup}
            onSavedGamesChange={setSavedGames}
          />
        </Suspense>
      </ChunkErrorBoundary>
      {paymentModalEl}
    </div>
  );
}
