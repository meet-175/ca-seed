import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Cloud,
  CloudOff,
  Compass,
  CreditCard,
  Download,
  FileText,
  Globe,
  HelpCircle,
  LogOut,
  Play,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Shuffle,
  Sliders,
  Trash2,
  TrendingUp,
  Trophy,
  Upload,
  User,
  X,
} from 'lucide-react';
import type { CloudSyncState } from '../utils/cloudSync';
import type { ModuleId, PlanId } from '../lib/plans';
import {
  FREE_AUDIT_GAME_ID,
  MONTHLY_PRICE_INR,
  NEW_YEAR_FREE_AUDIT_GAME_IDS,
  formatInr,
  isNewYearFreeEventActive,
} from '../lib/plans';
import type { LegalDocTab } from './LegalDocsModal';
import { openCookiePreferences } from './CookieConsentBanner';
import { CaGameId } from '../data/caGamesCatalog';
import { BADGES } from '../data/badges';
import { FirmCareerState } from '../types/careerHub';
import {
  BADGE_UNLOCKED_EVENT,
  getBadgeState,
  getCorporateBadgeCounts,
} from '../utils/badgeManager';
import {
  SavedGameSlot,
  getSavedLevelPreference,
  setSavedLevelPreference,
} from '../utils/saveManager';
import {
  ReadingPreferencesControls,
  magneticHandlers,
  spotlightHandlers,
} from './ReadingPreferencesControls';
import { PWAInstallButton } from './pwa/PwaControls';
import { StudyStreakBar } from './StudyStreakBar';

const TrophyRoom = lazy(() =>
  import('./TrophyRoom').then((m) => ({ default: m.TrophyRoom }))
);

export type StudioLevel = 'CA_INTER' | 'CA_FINAL';
export type CorpLawHubTab = 'private' | 'public' | 'llp_foreign' | 'ca_final' | 'filing_desk';

export interface CaPracticeStudioProps {
  savedGames: SavedGameSlot[];
  firmCareer: FirmCareerState;
  onOpenAuditHub: () => void;
  onOpenCaFinal: () => void;
  onOpenCorpLawTab?: (tab: CorpLawHubTab, level: StudioLevel) => void;
  onResumeSavedGame: (slot: SavedGameSlot) => void;
  onQuickStartGame: (gameId: CaGameId) => void;
  onOpenHowToPlay: () => void;
  onExportBackup?: () => void;
  onImportBackup?: (rawJson: string) => { ok: boolean; message: string };
  userDisplayName?: string;
  userEmail?: string;
  emailVerified?: boolean;
  isAdmin?: boolean;
  ordersCount?: number;
  hasModuleAccess?: (moduleId: ModuleId) => boolean;
  onOpenPayment?: (planId?: PlanId, tab?: 'plans' | 'history') => void;
  onSignOut?: () => void;
  onResendVerification?: () => Promise<void>;
  onOpenLegal?: (tab: LegalDocTab) => void;
  onRequestDeleteAccount?: () => void;
  syncState?: CloudSyncState;
  onSyncNow?: () => void;
  activeMistakesCount?: number;
  onOpenMistakeReview?: () => void;
}

interface LaunchCardDef {
  id: string;
  title: string;
  description: string;
  tag: string;
  ctaLabel: string;
  testId?: string;
  isFreeFlagship?: boolean;
  moduleId: ModuleId;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  onLaunch: () => void;
}

interface SubjectSectionDef {
  id: 'audit' | 'law' | 'fm';
  title: string;
  paperLabel: string;
  accentBorder: string;
  iconBg: string;
  iconColor: string;
  ctaColor: string;
  trophyLine?: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  cards: LaunchCardDef[];
}

export const CaPracticeStudio: React.FC<CaPracticeStudioProps> = ({
  savedGames,
  firmCareer,
  onOpenAuditHub,
  onOpenCaFinal,
  onOpenCorpLawTab,
  onResumeSavedGame,
  onQuickStartGame,
  onOpenHowToPlay,
  onExportBackup,
  onImportBackup,
  userDisplayName,
  userEmail,
  emailVerified = true,
  isAdmin = false,
  ordersCount = 0,
  hasModuleAccess,
  onOpenPayment,
  onSignOut,
  onResendVerification,
  onOpenLegal,
  onRequestDeleteAccount,
  syncState,
  onSyncNow,
  activeMistakesCount = 0,
  onOpenMistakeReview,
}) => {
  const [activeLevel, setActiveLevel] = useState<StudioLevel>(() => {
    const saved = getSavedLevelPreference();
    return saved === 'CA_FINAL' ? 'CA_FINAL' : 'CA_INTER';
  });
  const [showProfilePopover, setShowProfilePopover] = useState<boolean>(false);
  const [showTrophyRoom, setShowTrophyRoom] = useState<boolean>(false);
  const [badgeRevision, setBadgeRevision] = useState<number>(0);
  const [backupNotice, setBackupNotice] = useState<{ ok: boolean; message: string } | null>(null);
  const [verifyNotice, setVerifyNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    const onUnlock = () => setBadgeRevision((n) => n + 1);
    window.addEventListener(BADGE_UNLOCKED_EVENT, onUnlock);
    return () => window.removeEventListener(BADGE_UNLOCKED_EVENT, onUnlock);
  }, []);

  const handleSelectLevel = (next: StudioLevel) => {
    setActiveLevel(next);
    setSavedLevelPreference(next);
    try {
      sessionStorage.setItem('ca_corp_active_level', next);
    } catch {
      // ignore storage errors
    }
  };

  const openCorpLaw = (tab: CorpLawHubTab, level: StudioLevel) => {
    setSavedLevelPreference(level);
    if (onOpenCorpLawTab) {
      onOpenCorpLawTab(tab, level);
      return;
    }
    try {
      sessionStorage.setItem('ca_corp_initial_hub_tab', tab);
      sessionStorage.setItem('ca_corp_active_level', level);
    } catch {
      // ignore storage errors
    }
    onQuickStartGame('corp-affairs');
  };

  const { totalUnlockedTrophies, corpTrophyCounts } = useMemo(() => {
    const state = getBadgeState();
    return {
      totalUnlockedTrophies: Object.keys(state.earned).length,
      corpTrophyCounts: getCorporateBadgeCounts(),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [badgeRevision, showTrophyRoom]);

  const latestSave = savedGames[0] ?? null;
  const completedClientsCount = Object.keys(firmCareer.completedClients).length;
  const firmReputation = Math.max(
    0,
    Math.min(100, 100 - firmCareer.globalAuditRisk)
  );
  const auditTrophyCount = Math.max(0, totalUnlockedTrophies - corpTrophyCounts.earned);
  const auditTrophyTotal = BADGES.length - corpTrophyCounts.total;

  const isFullUnlocked = (modId: ModuleId): boolean => {
    if (!hasModuleAccess) return true;
    return hasModuleAccess(modId);
  };

  const interSave = savedGames.find(
    (s) => s.gameId !== 'audit-desk-ca-final' && !String(s.gameId).startsWith('ca-final-')
  ) ?? null;

  const showContinueBanner =
    activeLevel === 'CA_INTER'
      ? Boolean(interSave)
      : false;

  const subjectSections: SubjectSectionDef[] = useMemo(() => {
    if (activeLevel === 'CA_INTER') {
      return [
        {
          id: 'audit',
          title: 'Auditing & Ethics',
          paperLabel: 'CA Inter · Paper 5',
          accentBorder: '',
          iconBg: 'theme-elevated border',
          iconColor: 'theme-accent-icon',
          ctaColor: 'theme-ink',
          trophyLine: `Audit Trophies: ${auditTrophyCount}/${auditTrophyTotal}`,
          Icon: Search,
          cards: [
            {
              id: 'inter-audit-full',
              title: 'The Audit Desk — Full Statutory Engagement',
              description: 'Complete 21-working-paper statutory audit from SA 200 through SA 706.',
              tag: 'Free Flagship · 21 WPs',
              ctaLabel: 'Launch Engagement',
              isFreeFlagship: true,
              moduleId: 'audit',
              Icon: Play,
              onLaunch: () => onQuickStartGame(FREE_AUDIT_GAME_ID),
            },
            {
              id: 'inter-audit-hub',
              title: 'All CA Inter Audit Labs & Entity Audits',
              description: 'Browse the full guided campaign, entity audits, fieldwork labs, and individual SAs.',
              tag: 'Hub · Guided + Library',
              ctaLabel: 'Open Audit Hub',
              moduleId: 'audit',
              Icon: Compass,
              onLaunch: onOpenAuditHub,
            },
            {
              id: 'inter-audit-random',
              title: 'Random Audit-Evidence Lab (C01–C40)',
              description: 'Fresh non-repeating case with 104 bills, 10 testimonies, and 22+ distractors.',
              tag: 'Seeded Lab · C01–C40',
              ctaLabel: 'Randomize C01–C40',
              testId: 'studio-randomize-case',
              moduleId: 'audit',
              Icon: Shuffle,
              onLaunch: () => onQuickStartGame('audit-evidence-lab'),
            },
            {
              id: 'inter-sa330',
              title: 'SA 330 — The Control Room',
              description: 'Triage inherent risks and allocate 24 substantive testing tokens under budget.',
              tag: isNewYearFreeEventActive() ? 'New Year Free · Jan 1–5' : 'SA 330 · Strategy',
              isFreeFlagship: isNewYearFreeEventActive() && NEW_YEAR_FREE_AUDIT_GAME_IDS.has('sa330-control-room'),
              ctaLabel: 'Open Control Room',
              moduleId: 'audit',
              Icon: Sliders,
              onLaunch: () => onQuickStartGame('sa330-control-room'),
            },
            {
              id: 'inter-caro',
              title: 'CARO 2020 Clause Checker',
              description: 'Rapid 3-step statutory reporting violation drill across CARO 2020 clauses.',
              tag: isNewYearFreeEventActive() ? 'New Year Free · Jan 1–5' : 'CARO 2020 · Drill',
              isFreeFlagship: isNewYearFreeEventActive() && NEW_YEAR_FREE_AUDIT_GAME_IDS.has('clause-checker-caro'),
              ctaLabel: 'Launch CARO Drill',
              moduleId: 'audit',
              Icon: ShieldCheck,
              onLaunch: () => onQuickStartGame('clause-checker-caro'),
            },
            {
              id: 'inter-company-clause',
              title: 'Company Audit Clause Checker',
              description: 'Drill Sec. 139–144 auditor appointment, rotation, AGM, and prohibited services.',
              tag: isNewYearFreeEventActive() ? 'New Year Free · Jan 1–5' : 'Sec. 139–144 · Drill',
              isFreeFlagship: isNewYearFreeEventActive() && NEW_YEAR_FREE_AUDIT_GAME_IDS.has('clause-checker-company'),
              ctaLabel: 'Launch Company Drill',
              moduleId: 'audit',
              Icon: Building2,
              onLaunch: () => onQuickStartGame('clause-checker-company'),
            },
            {
              id: 'inter-sa210',
              title: 'Audit Basics (SA 200 & SA 210)',
              description: 'Guided walkthrough of engagement preconditions, scope limits, and evidence basics.',
              tag: 'Easy · Foundations',
              ctaLabel: 'Start Basics',
              moduleId: 'audit',
              Icon: CheckCircle2,
              onLaunch: () => onQuickStartGame('audit-desk-sa210'),
            },
          ],
        },
        {
          id: 'law',
          title: 'Corporate & Other Laws',
          paperLabel: 'CA Inter · Paper 2',
          accentBorder: '',
          iconBg: 'theme-elevated border',
          iconColor: 'theme-accent-icon',
          ctaColor: 'theme-ink',
          trophyLine: `Corporate Affairs Trophies: ${corpTrophyCounts.earned}/${corpTrophyCounts.total}`,
          Icon: Scale,
          cards: [
            {
              id: 'inter-law-private',
              title: 'Private Co. & Core Companies Act (Ch 1–10)',
              description: 'Incorporation, share capital, deposits, charges, meetings, accounts & audit.',
              tag: 'Dual-Role · CM & BM',
              ctaLabel: 'Open Private Track',
              moduleId: 'law',
              Icon: Scale,
              onLaunch: () => openCorpLaw('private', 'CA_INTER'),
            },
            {
              id: 'inter-law-public',
              title: 'Public Company Track (Ch 3–10)',
              description: 'Listed company prospectus, demat, share capital, deposits, meetings & audit.',
              tag: 'Public Track · Ch 3–10',
              ctaLabel: 'Open Public Track',
              moduleId: 'law',
              Icon: Building2,
              onLaunch: () => openCorpLaw('public', 'CA_INTER'),
            },
            {
              id: 'inter-law-llp',
              title: 'LLP Act, 2008 & Foreign Companies',
              description: 'FiLLiP, LLP agreement, designated partners, Form 8/11 & foreign co compliance.',
              tag: 'LLP & Ch 22',
              ctaLabel: 'Open LLP & Foreign',
              moduleId: 'law',
              Icon: Globe,
              onLaunch: () => openCorpLaw('llp_foreign', 'CA_INTER'),
            },
            {
              id: 'inter-law-filing',
              title: 'MCA V3 Filing Desk (CA Inter Forms)',
              description: 'Hands-on filing practice for SPICe+, PAS-3, CHG-1, MGT-14, AOC-4 & ADT-1.',
              tag: 'Forms Workbench',
              ctaLabel: 'Open Filing Desk',
              moduleId: 'law',
              Icon: FileText,
              onLaunch: () => openCorpLaw('filing_desk', 'CA_INTER'),
            },
          ],
        },
        {
          id: 'fm',
          title: 'Financial Management',
          paperLabel: 'CA Inter · Paper 6A',
          accentBorder: '',
          iconBg: 'theme-elevated border',
          iconColor: 'theme-accent-icon',
          ctaColor: 'theme-ink',
          Icon: TrendingUp,
          cards: [
            {
              id: 'inter-fm-desk',
              title: "FM Investor's Desk (400 Companies)",
              description: 'Reconcile filings, compute WACC, ratios, leverage, NPV/IRR, dividends & climb L1–L8.',
              tag: 'Live · 400 Companies',
              ctaLabel: "Open Investor's Desk",
              isFreeFlagship: true,
              moduleId: 'fm',
              Icon: TrendingUp,
              onLaunch: () => onQuickStartGame('fm-inter-investors-desk'),
            },
          ],
        },
      ];
    }

    return [
      {
        id: 'audit',
        title: 'Advanced Auditing, Assurance & Ethics',
        paperLabel: 'CA Final · Paper 3',
        accentBorder: '',
        iconBg: 'theme-elevated border',
        iconColor: 'theme-accent-icon',
        ctaColor: 'theme-ink',
        trophyLine: `Audit Trophies: ${auditTrophyCount}/${auditTrophyTotal}`,
        Icon: Briefcase,
        cards: [
          {
            id: 'final-audit-boardroom',
            title: 'CA Final Audit Command Center',
            description: 'Partner Boardroom covering SA 600, SQC 1, Bank NPA, Digital, ESG & Peer Review.',
            tag: 'Executive Boardroom',
            ctaLabel: 'Open Command Center',
            moduleId: 'audit',
            Icon: Briefcase,
            onLaunch: onOpenCaFinal,
          },
          {
            id: 'final-audit-random',
            title: 'Complex Fraud & Ind AS Judgement Lab (F01–F40)',
            description: 'Group structures, estimates, SA 570/580/600, CARO & forensic limits with 26 distractors.',
            tag: 'Seeded Lab · F01–F40',
            ctaLabel: 'Randomize F01–F40',
            testId: 'studio-randomize-ca-final',
            moduleId: 'audit',
            Icon: Shuffle,
            onLaunch: () => onQuickStartGame('ca-final-audit-evidence-lab'),
          },
          {
            id: 'final-forensic',
            title: 'Forensic Audit & Money Trail Lab',
            description: 'Trace layered shell vendor payments, SA 240 fraud evidence & Sec. 143(12) ADT-4.',
            tag: 'SA 240 · Sec. 143(12)',
            ctaLabel: 'Open Forensic Lab',
            moduleId: 'audit',
            Icon: Search,
            onLaunch: () => onQuickStartGame('specialized-forensic'),
          },
          {
            id: 'final-company-clause',
            title: 'CARO 2020 & Company Law Clause Checkers',
            description: 'CA Final mode drill covering advanced statutory audit clauses and Sec. 139–144.',
            tag: 'CA Final Mode',
            ctaLabel: 'Launch Clause Checker',
            moduleId: 'audit',
            Icon: ShieldCheck,
            onLaunch: () => onQuickStartGame('clause-checker-company'),
          },
        ],
      },
      {
        id: 'law',
        title: 'Corporate & Economic Laws',
        paperLabel: 'CA Final · SPOM Set A',
        accentBorder: '',
        iconBg: 'theme-elevated border',
        iconColor: 'theme-accent-icon',
        ctaColor: 'theme-ink',
        trophyLine: `Corporate Affairs Trophies: ${corpTrophyCounts.earned}/${corpTrophyCounts.total}`,
        Icon: Scale,
        cards: [
          {
            id: 'final-law-hub',
            title: 'CA Final Companies Act (Ch 11–29), IBC & SEBI',
            description: 'Directors, governance, schemes, winding up, IBC (Ch 1–8) & SEBI regulations (Ch 1–8).',
            tag: 'SPOM Set A · Live',
            ctaLabel: 'Open CA Final Law',
            moduleId: 'law',
            Icon: Scale,
            onLaunch: () => openCorpLaw('ca_final', 'CA_FINAL'),
          },
          {
            id: 'final-law-filing',
            title: 'MCA V3, IBC & SEBI Filing Desk',
            description: 'Hands-on filing practice for directors, governance, insolvency & SEBI compliance forms.',
            tag: 'Forms Workbench',
            ctaLabel: 'Open Filing Desk',
            moduleId: 'law',
            Icon: FileText,
            onLaunch: () => openCorpLaw('filing_desk', 'CA_FINAL'),
          },
        ],
      },
      {
        id: 'fm',
        title: 'Advanced Financial Management — AFM',
        paperLabel: 'CA Final · Paper 2',
        accentBorder: '',
        iconBg: 'theme-elevated border',
        iconColor: 'theme-accent-icon',
        ctaColor: 'theme-ink',
        Icon: TrendingUp,
        cards: [
          {
            id: 'final-afm-desk',
            title: 'CA Final AFM Advisory Desk',
            description: '400 mandates across derivatives, forex, valuation, M&A, risk, intl projects & L1–L8 career.',
            tag: 'Live · 400 Mandates',
            ctaLabel: 'Open Advisory Desk',
            isFreeFlagship: true,
            moduleId: 'fm',
            Icon: TrendingUp,
            onLaunch: () => onQuickStartGame('fm-final-advisory'),
          },
        ],
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLevel, auditTrophyCount, auditTrophyTotal, corpTrophyCounts.earned, corpTrophyCounts.total]);

  return (
    <div className="min-h-screen flex flex-col theme-canvas overflow-x-clip">
      {/* 1. Clean Translucent Apple/Charcoal Master Header */}
      <header className="sticky top-0 z-30 surface-glass border-b">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="min-w-0">
              <h1 className="font-editorial text-lg sm:text-xl font-semibold tracking-tight theme-ink truncate">
                Chartered Seed Studio
              </h1>
              <p className="hidden sm:block text-xs theme-ink-muted truncate">
                Interactive Simulations for CA Inter &amp; CA Final Exam Prep
              </p>
            </div>
            {/* Header quick level segmented switcher */}
            <div
              role="group"
              aria-label="Quick level switch"
              className="hidden md:inline-flex items-center rounded-full segmented-track p-0.5 shrink-0"
            >
              <button
                type="button"
                aria-pressed={activeLevel === 'CA_INTER'}
                onClick={() => handleSelectLevel('CA_INTER')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeLevel === 'CA_INTER' ? 'segmented-active' : 'segmented-idle'
                }`}
              >
                CA Inter
              </button>
              <button
                type="button"
                aria-pressed={activeLevel === 'CA_FINAL'}
                onClick={() => handleSelectLevel('CA_FINAL')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeLevel === 'CA_FINAL' ? 'segmented-active' : 'segmented-idle'
                }`}
              >
                CA Final
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 relative">
            <ReadingPreferencesControls />
            <PWAInstallButton />
            {onOpenMistakeReview && (
              <button
                type="button"
                {...magneticHandlers(0.16)}
                onClick={onOpenMistakeReview}
                className="btn-magnetic btn-progress btn-premium-ghost inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap tabular-nums"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                <span className="hidden md:inline">Mistakes</span>
                {activeMistakesCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-700 leading-none">
                    {activeMistakesCount}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              {...magneticHandlers(0.16)}
              onClick={() => setShowTrophyRoom(true)}
              className="btn-magnetic btn-progress btn-premium-ghost inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap tabular-nums"
            >
              <Trophy className="w-3.5 h-3.5 theme-accent-icon" aria-hidden="true" />
              <span>
                Trophies ({totalUnlockedTrophies}/{BADGES.length})
              </span>
            </button>

            <button
              type="button"
              {...magneticHandlers(0.16)}
              onClick={onOpenHowToPlay}
              className="btn-magnetic btn-progress btn-premium-ghost hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5 theme-accent-icon" aria-hidden="true" />
              <span>How to Play</span>
            </button>

            <button
              type="button"
              {...magneticHandlers(0.22)}
              onClick={() => setShowProfilePopover((v) => !v)}
              aria-label="Open student profile"
              aria-expanded={showProfilePopover}
              className="btn-magnetic btn-premium-primary w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shrink-0"
            >
              <User className="w-4 h-4" aria-hidden="true" />
            </button>

            {showProfilePopover && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-xl bg-white border border-slate-200 shadow-xl p-4 z-40 space-y-3.5 text-xs">
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0F2942] text-sm truncate">
                      {userDisplayName ?? 'Audit Assistant'}
                    </p>
                    <p className="text-slate-500 truncate">
                      {userEmail ?? 'Deshmukh & Associates'}
                    </p>
                    {isAdmin && (
                      <p className="font-mono text-[11px] font-semibold text-emerald-700 mt-0.5">
                        Master Access
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowProfilePopover(false)}
                    aria-label="Close profile panel"
                    className="p-1 text-slate-400 hover:text-[#0F2942] cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {!emailVerified && onResendVerification && (
                  <div className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-2 text-[11px] text-amber-900 space-y-1">
                    <p>Verify your email address to secure your account.</p>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await onResendVerification();
                          setVerifyNotice('Verification email sent.');
                        } catch {
                          setVerifyNotice('Please wait a minute before resending.');
                        }
                      }}
                      className="font-semibold text-amber-900 underline cursor-pointer"
                    >
                      Resend verification link
                    </button>
                    {verifyNotice && <p className="text-amber-800">{verifyNotice}</p>}
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono tabular-nums">
                    <span className="text-slate-500">Firm Reputation</span>
                    <span className="font-semibold text-emerald-700">
                      {firmReputation}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <svg
                      viewBox="0 0 100 8"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="w-full h-full block"
                    >
                      <rect
                        x="0"
                        y="0"
                        width={firmReputation}
                        height="8"
                        className={
                          firmReputation >= 75
                            ? 'fill-emerald-500'
                            : firmReputation >= 50
                              ? 'fill-amber-400'
                              : 'fill-rose-500'
                        }
                      />
                    </svg>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                    {completedClientsCount} case file(s) · {totalUnlockedTrophies}/{BADGES.length} trophies · {savedGames.length} saved file(s)
                  </p>
                </div>

                {syncState && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0 text-[11px] text-slate-600">
                      {syncState.status === 'offline' ? (
                        <CloudOff className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                      ) : (
                        <Cloud
                          className={`w-3.5 h-3.5 shrink-0 ${
                            syncState.status === 'synced'
                              ? 'text-emerald-600'
                              : syncState.status === 'error'
                                ? 'text-rose-600'
                                : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="truncate font-medium">
                        {syncState.status === 'syncing'
                          ? 'Syncing…'
                          : syncState.status === 'offline'
                            ? 'Offline (local save)'
                            : syncState.status === 'error'
                              ? 'Sync paused'
                              : syncState.status === 'synced'
                                ? 'Cloud synced'
                                : 'Cloud ready'}
                      </span>
                    </div>
                    {onSyncNow && (
                      <button
                        type="button"
                        disabled={syncState.status === 'syncing'}
                        onClick={onSyncNow}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-[#0F2942] cursor-pointer disabled:opacity-50 shrink-0"
                      >
                        <RefreshCw
                          className={`w-3 h-3 ${syncState.status === 'syncing' ? 'animate-spin' : ''}`}
                          aria-hidden="true"
                        />
                        <span>Sync</span>
                      </button>
                    )}
                  </div>
                )}

                {(onOpenPayment || onSignOut || onRequestDeleteAccount) && (
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    {onOpenPayment && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowProfilePopover(false);
                          onOpenPayment('monthly-all-access', 'history');
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-semibold text-[#0F2942] bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-md cursor-pointer tabular-nums"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                        <span>Billing &amp; Unlocks ({ordersCount})</span>
                      </button>
                    )}
                    {onSignOut && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowProfilePopover(false);
                          onSignOut();
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-semibold text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 rounded-md cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sign Out</span>
                      </button>
                    )}
                    {onRequestDeleteAccount && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowProfilePopover(false);
                          onRequestDeleteAccount();
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 text-[11px] font-medium text-slate-600 hover:text-rose-700 hover:bg-rose-50/70 rounded-md cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" aria-hidden="true" />
                        <span>Delete Account</span>
                      </button>
                    )}
                  </div>
                )}

                {onOpenLegal && (
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[10px] text-slate-500">
                    <button
                      type="button"
                      onClick={() => {
                        setShowProfilePopover(false);
                        onOpenLegal('privacy');
                      }}
                      className="hover:text-[#0F2942] hover:underline cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                    <span aria-hidden="true">&bull;</span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProfilePopover(false);
                        onOpenLegal('terms');
                      }}
                      className="hover:text-[#0F2942] hover:underline cursor-pointer"
                    >
                      Terms
                    </button>
                    <span aria-hidden="true">&bull;</span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProfilePopover(false);
                        onOpenLegal('refunds');
                      }}
                      className="hover:text-[#0F2942] hover:underline cursor-pointer"
                    >
                      Refunds
                    </button>
                    <span aria-hidden="true">&bull;</span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProfilePopover(false);
                        onOpenLegal('grievance');
                      }}
                      className="hover:text-[#0F2942] hover:underline cursor-pointer"
                    >
                      Grievance Officer
                    </button>
                  </div>
                )}

                {(onExportBackup || onImportBackup) && (
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <p className="text-[11px] font-semibold text-slate-600">
                      Local Progress Backup
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {onExportBackup && (
                        <button
                          type="button"
                          onClick={() => {
                            onExportBackup();
                            setBackupNotice({
                              ok: true,
                              message: 'Backup JSON downloaded.',
                            });
                          }}
                          className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2 text-[11px] font-semibold text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Export JSON</span>
                        </button>
                      )}
                      {onImportBackup && (
                        <>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="application/json,.json"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const reader = new FileReader();
                              reader.onload = () => {
                                const text =
                                  typeof reader.result === 'string'
                                    ? reader.result
                                    : '';
                                const res = onImportBackup(text);
                                setBackupNotice(res);
                              };
                              reader.readAsText(file);
                              e.target.value = '';
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2 text-[11px] font-semibold text-[#0F766E] bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Import JSON</span>
                          </button>
                        </>
                      )}
                    </div>
                    {backupNotice && (
                      <p
                        className={`text-[11px] ${
                          backupNotice.ok ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {backupNotice.message}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-9">
        <StudyStreakBar
          trophiesUnlocked={totalUnlockedTrophies}
          completedClients={completedClientsCount}
          savedGamesCount={savedGames.length}
        />

        {/* 2. Prominent 2-Level Switcher (Strict CA Inter vs CA Final) */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-mono font-semibold theme-accent-text uppercase tracking-wider">
              {activeLevel === 'CA_INTER'
                ? 'CA Intermediate · 3 Playable Subjects'
                : 'CA Final · 3 Playable Subjects'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold theme-ink leading-[1.15] tracking-tight">
              {activeLevel === 'CA_INTER'
                ? 'CA Inter Practice Modules'
                : 'CA Final Practice Modules'}
            </h2>
            <p className="text-sm theme-ink-muted">
              {activeLevel === 'CA_INTER'
                ? 'Showing only playable CA Inter simulations across Auditing, Corporate Laws, and Financial Management.'
                : 'Showing only playable CA Final simulations across Advanced Auditing, Corporate & Economic Laws, and AFM.'}
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Choose CA exam level"
              className="segmented-track inline-flex items-center p-1 rounded-xl"
            >
              <button
                type="button"
                data-testid="studio-level-inter"
                {...magneticHandlers(0.14)}
                aria-pressed={activeLevel === 'CA_INTER'}
                onClick={() => handleSelectLevel('CA_INTER')}
                className={`btn-magnetic px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap ${
                  activeLevel === 'CA_INTER' ? 'segmented-active' : 'segmented-idle'
                }`}
              >
                CA Inter
              </button>
              <button
                type="button"
                data-testid="studio-level-final"
                {...magneticHandlers(0.14)}
                aria-pressed={activeLevel === 'CA_FINAL'}
                onClick={() => handleSelectLevel('CA_FINAL')}
                className={`btn-magnetic px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap ${
                  activeLevel === 'CA_FINAL' ? 'segmented-active' : 'segmented-idle'
                }`}
              >
                CA Final
              </button>
            </div>
            {onOpenPayment && (
              <button
                type="button"
                onClick={() => onOpenPayment('monthly-all-access', 'plans')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold theme-ink-2 hover:opacity-80 transition-opacity cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 theme-accent-icon" aria-hidden="true" />
                <span>Pro All-Access · {formatInr(MONTHLY_PRICE_INR)} / 30 days</span>
              </button>
            )}
          </div>
        </section>

        {/* Continue Learning Banner (scoped strictly to CA Inter saved files) */}
        {showContinueBanner && interSave && (() => {
          const resumeRatio =
            interSave.totalWps > 0
              ? Math.max(0.08, Math.min(1, interSave.signedOffCount / interSave.totalWps))
              : 0;
          return (
            <section
              aria-label="Continue learning"
              {...spotlightHandlers}
              className="card-spotlight rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-xs font-mono theme-accent-text flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>CONTINUE CA INTER SAVE · {Math.round(resumeRatio * 100)}% COMPLETE</span>
                </p>
                <h3 className="font-editorial text-lg font-semibold theme-ink">
                  {interSave.gameTitle} (Day {interSave.auditDay})
                </h3>
                <p className="text-xs theme-ink-muted font-mono tabular-nums">
                  {interSave.signedOffCount}/{interSave.totalWps} Working Papers Signed Off · Compliance {interSave.compliance}%
                </p>
              </div>
              <button
                type="button"
                {...magneticHandlers(0.24)}
                style={{ '--btn-progress': resumeRatio } as React.CSSProperties}
                onClick={() => onResumeSavedGame(interSave)}
                className="btn-magnetic btn-progress btn-premium-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Resume Case File</span>
                <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
              </button>
            </section>
          );
        })()}

        {/* New Year Free Access Notice (Jan 1–5 IST) */}
        <section
          aria-label="New Year Free Access"
          className="rounded-xl border theme-divider theme-elevated px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <p className="theme-ink-2 leading-relaxed">
            {isNewYearFreeEventActive() ? (
              <>
                <strong className="text-emerald-600 font-semibold">New Year Free Access is live (Jan 1–5 IST):</strong>{' '}
                {NEW_YEAR_FREE_AUDIT_GAME_IDS.size} bonus Audit &amp; Ethics modules are unlocked free for everyone right now.
              </>
            ) : (
              <>
                <strong className="theme-ink font-semibold">New Year Free Access (Jan 1–5 IST):</strong>{' '}
                {NEW_YEAR_FREE_AUDIT_GAME_IDS.size} bonus Audit &amp; Ethics modules automatically unlock free during the first 5 days of every year.
              </>
            )}
          </p>
        </section>

        {/* 3. Three Strictly Filtered Subject Sections for Active Level */}
        <div className="space-y-10">
          {subjectSections.map((section) => {
            const SectionIcon = section.Icon;
            const fullUnlocked = isFullUnlocked(section.id);
            const sectionRatio =
              section.id === 'audit' && auditTrophyTotal > 0
                ? auditTrophyCount / auditTrophyTotal
                : section.id === 'law' && corpTrophyCounts.total > 0
                  ? corpTrophyCounts.earned / corpTrophyCounts.total
                  : 0;
            return (
              <section
                key={`${activeLevel}-${section.id}`}
                aria-labelledby={`subject-${section.id}`}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b theme-divider pb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${section.iconBg}`}
                    >
                      <SectionIcon className={`w-5 h-5 ${section.iconColor}`} aria-hidden={true} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          id={`subject-${section.id}`}
                          className="font-editorial text-xl sm:text-2xl font-semibold theme-ink"
                        >
                          {section.title}
                        </h3>
                        <span className="font-mono text-[11px] font-semibold theme-ink-muted">
                          {section.paperLabel}
                        </span>
                      </div>
                      {section.trophyLine && (
                        <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold theme-accent-text tabular-nums">
                          <Trophy className="w-3 h-3 theme-accent-icon" aria-hidden="true" />
                          <span>{section.trophyLine}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      fullUnlocked ? 'text-emerald-700' : 'theme-accent-text'
                    }`}
                  >
                    {fullUnlocked ? 'Full Track Unlocked' : `Free Flagship · Pro ${formatInr(MONTHLY_PRICE_INR)} / 30 days`}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.cards.map((card) => {
                    const CardIcon = card.Icon;
                    const cardUnlocked = card.isFreeFlagship || isFullUnlocked(card.moduleId);
                    return (
                      <article
                        key={card.id}
                        {...spotlightHandlers}
                        className="card-spotlight rounded-2xl border p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold theme-ink-muted">
                              {card.tag}
                            </span>
                            {!cardUnlocked && (
                              <span className="font-mono text-[10px] font-semibold theme-accent-text">
                                Pro
                              </span>
                            )}
                          </div>
                          <div className="flex items-start gap-2.5">
                            <CardIcon
                              className="w-4 h-4 mt-1 shrink-0 theme-accent-icon"
                              aria-hidden={true}
                            />
                            <h4 className="font-editorial text-base font-semibold theme-ink leading-snug">
                              {card.title}
                            </h4>
                          </div>
                          <p className="text-xs theme-ink-2 leading-relaxed">
                            {card.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          data-testid={card.testId}
                          {...magneticHandlers(0.12)}
                          style={
                            sectionRatio > 0
                              ? ({ '--btn-progress': sectionRatio } as React.CSSProperties)
                              : undefined
                          }
                          onClick={card.onLaunch}
                          className={`btn-magnetic btn-progress inline-flex items-center justify-between w-full min-h-[40px] px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                            card.isFreeFlagship
                              ? 'btn-premium-primary rounded-lg'
                              : 'card-cta-progress'
                          }`}
                        >
                          <span>{card.ctaLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 btn-arrow" aria-hidden="true" />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t theme-divider theme-surface mt-auto">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-6 space-y-2.5 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="font-medium text-slate-600">
              Chartered Seed Studio · {activeLevel === 'CA_INTER' ? 'CA Intermediate' : 'CA Final'} Mode
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onOpenHowToPlay}
                className="hover:text-[#0F2942] cursor-pointer"
              >
                Interactive Tutorial
              </button>
              <button
                type="button"
                onClick={() => handleSelectLevel(activeLevel === 'CA_INTER' ? 'CA_FINAL' : 'CA_INTER')}
                className="font-semibold text-[#0F2942] hover:underline cursor-pointer"
              >
                {activeLevel === 'CA_INTER' ? 'Switch to CA Final →' : 'Switch to CA Inter →'}
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Disclaimer: Chartered Seed Studio is an independent educational simulation not affiliated with or endorsed by ICAI, MCA, SEBI, IBBI, or CBDT; all scenarios, entities, banks, and filing IDs are fictional; and content is for exam practice only, not professional legal, tax, or audit advice.
              </p>
              {onOpenLegal && (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500 shrink-0">
                  <button type="button" onClick={() => onOpenLegal('about')} className="hover:underline cursor-pointer whitespace-nowrap">
                    About Us
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={() => onOpenLegal('pricing')} className="hover:underline cursor-pointer whitespace-nowrap">
                    Pricing
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:underline cursor-pointer whitespace-nowrap">
                    Privacy Policy
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={() => onOpenLegal('terms')} className="hover:underline cursor-pointer whitespace-nowrap">
                    Terms
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={() => onOpenLegal('refunds')} className="hover:underline cursor-pointer whitespace-nowrap">
                    Refunds
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={() => onOpenLegal('grievance')} className="hover:underline cursor-pointer whitespace-nowrap">
                    Grievance Officer
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={() => onOpenLegal('compliance')} className="hover:underline cursor-pointer whitespace-nowrap">
                    Compliance
                  </button>
                  <span aria-hidden="true">&bull;</span>
                  <button type="button" onClick={openCookiePreferences} className="hover:underline cursor-pointer whitespace-nowrap">
                    Cookie Settings
                  </button>
                </div>
              )}
            </div>
            <p className="text-[10px] text-slate-500">
              <strong>Chartered Seed Studio</strong> &middot; Operated by Meet Patel (Sole Creator) &middot; New Dhodiayawad St, Vyara, Gujarat, India &middot;{' '}
              <a href="mailto:Chartered.seed.support@gmail.com" className="underline">
                Chartered.seed.support@gmail.com
              </a>
            </p>
          </div>
        </div>
      </footer>

      {showTrophyRoom && (
        <Suspense fallback={null}>
          <TrophyRoom open={showTrophyRoom} onClose={() => setShowTrophyRoom(false)} />
        </Suspense>
      )}
    </div>
  );
};

export default CaPracticeStudio;
