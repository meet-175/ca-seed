import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Database,
  FileText,
  Gavel,
  Globe,
  Library,
  Lock,
  Play,
  Repeat,
  Scale,
  Search,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { RulesScoringModal } from '../RulesScoringModal';
import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  CorpRole,
} from '../../types/corp/companyLedger';
import { DEPARTMENT_1_ASSIGNMENTS } from '../../data/corp/department1';
import { DEPARTMENT_2_ASSIGNMENTS } from '../../data/corp/department2';
import { CH4_SCENARIOS, CH4_TOTAL_DECISIONS } from '../../data/corp/ch4ShareCapital';
import { CH4_VERIFY_ITEMS } from '../../data/corp/lawReferences.ch4';
import {
  CH4_SECTION_CATALOGUE,
  CH4_SECWISE_TOTAL_CORE_DECISIONS,
  SECWISE_VERIFY_ITEMS,
} from '../../data/corp/secwise';
import {
  PVT_SECTIONS_CATALOGUE,
  PVT_SECTIONS_TOTAL_CORE_DECISIONS,
  PVT_SECTIONS_VERIFY_ITEMS,
} from '../../data/corp/pvtSections';
import {
  INSTRUMENTS_CATALOGUE,
  INSTRUMENTS_TOTAL_CORE_DECISIONS,
  INSTRUMENTS_VERIFY_ITEMS,
} from '../../data/corp/instruments';
import {
  LLP_CATALOGUE,
  LLP_TOTAL_CORE_DECISIONS,
  LLP_VERIFY_ITEMS,
} from '../../data/corp/llp';
import { CH5TO8_SCENARIOS, CH5TO8_TOTAL_DECISIONS } from '../../data/corp/ch5to8Gaps';
import { CH5TO8_VERIFY_ITEMS } from '../../data/corp/lawReferences.ch5to8';
import { CH9_SCENARIOS, CH9_TOTAL_DECISIONS } from '../../data/corp/ch9Accounts';
import { CH10_SCENARIOS, CH10_TOTAL_DECISIONS } from '../../data/corp/ch10Audit';
import { CH9_CH10_VERIFY_ITEMS } from '../../data/corp/lawReferences.ch9ch10';
import {
  CH22_COMPLIANCE_DECISIONS,
  CH22_REGISTRATION_DECISIONS,
  CH22_TOTAL_DECISIONS,
} from '../../data/corp/ch22ForeignCompanies';
import { CH22_VERIFY_ITEMS } from '../../data/corp/lawReferences.ch22';
import {
  PLAYABLE_PUBLIC_MODULE_IDS,
  PUBLIC_CH1CH2_VERIFY_ITEMS,
  PUBLIC_CHAPTER_GROUPS,
  PUBLIC_TRACK_CATALOGUE,
} from '../../data/corp/publicTrack';
import { FORM_CATALOGUE } from '../../data/filing/formCatalogue';
import { FORM_CATEGORIES } from '../../types/filing/formSchema';
import { DEPARTMENT_3_ASSIGNMENTS } from '../../data/corp/department3';
import { DEPARTMENT_4_ASSIGNMENTS } from '../../data/corp/department4';
import { DEPARTMENT_6_ASSIGNMENTS } from '../../data/corp/department6';
import { MEETING_SCENARIOS } from '../../data/corp/meetingScenarios';
import { SEC96_AGM_SCENARIOS } from '../../data/corp/modules/sec96AGM';
import { SEC97_TRIBUNAL_SCENARIOS } from '../../data/corp/modules/sec97TribunalCall';
import { SEC100_EGM_SCENARIOS } from '../../data/corp/modules/sec100EGM';
import { SEC101_NOTICE_SCENARIOS } from '../../data/corp/modules/sec101Notice';
import { SEC103_QUORUM_SCENARIOS } from '../../data/corp/modules/sec103Quorum';
import { SEC105_PROXIES_SCENARIOS } from '../../data/corp/modules/sec105Proxies';
import { SEC106_VOTING_RIGHTS_SCENARIOS } from '../../data/corp/modules/sec106VotingRights';
import { SEC107_VOTING_SCENARIOS } from '../../data/corp/modules/sec107Voting';
import { SEC110_POSTAL_BALLOT_SCENARIOS } from '../../data/corp/modules/sec110PostalBallot';
import { SEC114_RESOLUTIONS_SCENARIOS } from '../../data/corp/modules/sec114Resolutions';
import { SEC117_FILINGS_SCENARIOS } from '../../data/corp/modules/sec117Filings';
import { SEC118_MINUTES_SCENARIOS } from '../../data/corp/modules/sec118Minutes';
import { SEC48_CLASS_MEETINGS_SCENARIOS } from '../../data/corp/modules/sec48ClassMeetings';
import { SEC111_REPRESENTATION_SCENARIOS } from '../../data/corp/modules/sec111Representation';
import { SEC173_FREQUENCY_SCENARIOS } from '../../data/corp/modules/sec173Frequency';
import { SEC173_NOTICE_SCENARIOS } from '../../data/corp/modules/sec173Notice';
import { SEC174_QUORUM_SCENARIOS } from '../../data/corp/modules/sec174Quorum';
import { SEC175_CIRCULATION_SCENARIOS } from '../../data/corp/modules/sec175Circulation';
import { SEC179_POWERS_SCENARIOS } from '../../data/corp/modules/sec179Powers';
import { SEC180_RESTRICTIONS_SCENARIOS } from '../../data/corp/modules/sec180Restrictions';
import { SEC184_INTEREST_SCENARIOS } from '../../data/corp/modules/sec184Interest';
import { SEC177_AC_SCENARIOS } from '../../data/corp/modules/sec177AuditCommittee';
import { SEC178_NRC_SRC_SCENARIOS } from '../../data/corp/modules/sec178NrcSrc';
import { SEC135_CSR_SCENARIOS } from '../../data/corp/modules/sec135CsrCommittee';
import { RULE3_VC_SCENARIOS } from '../../data/corp/modules/rule3VideoConferencing';
import { SEC118_BOARD_MINUTES_SCENARIOS } from '../../data/corp/modules/sec118BoardMinutes';
import { MEETING_CATALOGUE } from '../../data/corp/meetingCatalogue';
import { COMMITTEE_SCENARIOS } from '../../data/corp/committeeScenarios';
import { COMMITTEE_CATALOGUE_BY_ID } from '../../data/corp/committeeCatalogue';
import { CR1_DEBENTURE_MEETING_SCENARIOS } from '../../data/corp/modules/cr1DebentureMeeting';
import { CR2_SEC230_SCENARIOS } from '../../data/corp/modules/cr2Sec230Creditors';
import { CR3_SEC354_SCENARIOS } from '../../data/corp/modules/cr3Sec354WindingUp';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';
import { BADGES } from '../../data/badges';
import { BADGE_UNLOCKED_EVENT, getBadgeState, getCorporateBadgeCounts } from '../../utils/badgeManager';
import { BadgeGlyph, TIER_STYLE } from '../BadgeIcon';
import { ReadingPreferencesControls } from '../ReadingPreferencesControls';
import { getSavedLevelPreference, setSavedLevelPreference } from '../../utils/saveManager';

const TrophyRoom = lazy(() =>
  import('../TrophyRoom').then((m) => ({ default: m.TrophyRoom }))
);
const CaFinalHubSection = lazy(() =>
  import('./CaFinalHubSection').then((m) => ({ default: m.CaFinalHubSection }))
);
import { formatDisplayDate } from './DeadlineEngine';
import {
  getConversionTriggerReason,
  isConversionTriggerUnlocked,
} from './ConversionUnlockCascade';
import {
  countChapter3Playability,
  getChapter3LockReason,
} from '../../data/corp/ch3LockGate';
import {
  committeeTypeIdToShortCode,
  resolveCommitteeApplicability,
} from '../../data/corp/committeeApplicabilityResolver';

export interface CorporateAffairsHomeProps {
  ledger: CompanyLedger;
  role: CorpRole;
  canSwitchRoleReplay: boolean;
  onSwitchRoleReplay: () => void;
  onStartAssignment: (dept: 'd1' | 'd2' | 'd3' | 'd4' | 'd6', assignment: CorpAssignmentDefinition) => void;
  onOpenShadowRoom: (scenarioId?: string) => void;
  onOpenCommitteeRoom?: (scenarioId?: string) => void;
  onOpenDebentureRoom?: (scenarioId?: string) => void;
  onOpenSec230Room?: (scenarioId?: string) => void;
  onOpenSec354Room?: (scenarioId?: string) => void;
  onOpenChapter3?: (track?: 'pa1' | 'pa2' | 'ch3_3' | 'ch3_4' | 'ch3_5' | 'ch3_6' | 'ch3_7' | 'ch3_8' | 'ch3_9' | 'ch3_10' | 'ch3_11' | 'ch3_12' | 'ch3_13') => void;
  onOpenCh1Ch2?: (tab?: 'ch1' | 'ch2') => void;
  onOpenCh4?: (scenarioId?: string) => void;
  onOpenCh4SecWise?: (moduleId?: string) => void;
  onOpenPvtSections?: (moduleId?: string) => void;
  onOpenInstruments?: (moduleId?: string) => void;
  onOpenLlpAct?: (moduleId?: string) => void;
  onOpenCh5to8?: (tab?: 'hub' | 'CV1' | 'CV2' | 'CV3' | 'CV4' | 'CV5' | 'CV6') => void;
  onOpenCh9Ch10?: (tab?: 'ch9' | 'ch10') => void;
  onOpenCh22?: (tab?: 'registration' | 'compliance') => void;
  onOpenPublicTrack?: (moduleId?: string) => void;
  onOpenCaFinalCh11?: (moduleId?: string) => void;
  onOpenCaFinalCh12?: (moduleId?: string) => void;
  onOpenCaFinalCh13?: (moduleId?: string) => void;
  onOpenCaFinalCh14?: (moduleId?: string) => void;
  onOpenCaFinalCh15?: (moduleId?: string) => void;
  onOpenCaFinalCh16?: (moduleId?: string) => void;
  onOpenCaFinalCh17?: (moduleId?: string) => void;
  onOpenCaFinalCh18?: (moduleId?: string) => void;
  onOpenCaFinalCh19?: (moduleId?: string) => void;
  onOpenCaFinalCh20?: (moduleId?: string) => void;
  onOpenCaFinalCh21?: (moduleId?: string) => void;
  onOpenCaFinalCh23?: (moduleId?: string) => void;
  onOpenCaFinalCh24?: (moduleId?: string) => void;
  onOpenCaFinalCh25?: (moduleId?: string) => void;
  onOpenCaFinalCh26?: (moduleId?: string) => void;
  onOpenCaFinalCh27?: (moduleId?: string) => void;
  onOpenCaFinalCh28?: (moduleId?: string) => void;
  onOpenCaFinalCh29?: (moduleId?: string) => void;
  onOpenIbcCh1?: (moduleId?: string) => void;
  onOpenIbcCh2?: (moduleId?: string) => void;
  onOpenIbcCh3?: (moduleId?: string) => void;
  onOpenIbcCh4?: (moduleId?: string) => void;
  onOpenIbcCh5?: (moduleId?: string) => void;
  onOpenIbcCh6?: (moduleId?: string) => void;
  onOpenIbcCh7?: (moduleId?: string) => void;
  onOpenIbcCh8?: (moduleId?: string) => void;
  onOpenSebiCh1?: (moduleId?: string) => void;
  onOpenSebiCh2?: (moduleId?: string) => void;
  onOpenSebiCh3?: (moduleId?: string) => void;
  onOpenSebiCh4?: (moduleId?: string) => void;
  onOpenSebiCh5?: (moduleId?: string) => void;
  onOpenSebiCh6?: (moduleId?: string) => void;
  onOpenSebiCh7?: (moduleId?: string) => void;
  onOpenSebiCh8?: (moduleId?: string) => void;
  onOpenConversion?: () => void;
  onOpenDepartment: (dept: 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6') => void;
  onOpenLedger: () => void;
  onOpenFilingDesk?: (formId?: string) => void;
  onReturnHome?: () => void;
}

interface JourneyStep {
  id: 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6';
  stepNumber: number;
  chapterLabel: string;
  title: string;
  subtitle: string;
  description: string;
  accentTopBorder: string;
  difficulty: string;
  estimatedMinutes: string;
  completedCount: number;
  totalCount: number;
  isDone: boolean;
  ctaLabel: string;
}

export const CorporateAffairsHome: React.FC<CorporateAffairsHomeProps> = ({
  ledger,
  role,
  canSwitchRoleReplay,
  onSwitchRoleReplay,
  onStartAssignment,
  onOpenShadowRoom,
  onOpenCommitteeRoom,
  onOpenDebentureRoom,
  onOpenSec230Room,
  onOpenSec354Room,
  onOpenChapter3,
  onOpenCh1Ch2,
  onOpenCh4,
  onOpenCh4SecWise,
  onOpenPvtSections,
  onOpenInstruments,
  onOpenLlpAct,
  onOpenCh5to8,
  onOpenCh9Ch10,
  onOpenCh22,
  onOpenPublicTrack,
  onOpenCaFinalCh11,
  onOpenCaFinalCh12,
  onOpenCaFinalCh13,
  onOpenCaFinalCh14,
  onOpenCaFinalCh15,
  onOpenCaFinalCh16,
  onOpenCaFinalCh17,
  onOpenCaFinalCh18,
  onOpenCaFinalCh19,
  onOpenCaFinalCh20,
  onOpenCaFinalCh21,
  onOpenCaFinalCh23,
  onOpenCaFinalCh24,
  onOpenCaFinalCh25,
  onOpenCaFinalCh26,
  onOpenCaFinalCh27,
  onOpenCaFinalCh28,
  onOpenCaFinalCh29,
  onOpenIbcCh1,
  onOpenIbcCh2,
  onOpenIbcCh3,
  onOpenIbcCh4,
  onOpenIbcCh5,
  onOpenIbcCh6,
  onOpenIbcCh7,
  onOpenIbcCh8,
  onOpenSebiCh1,
  onOpenSebiCh2,
  onOpenSebiCh3,
  onOpenSebiCh4,
  onOpenSebiCh5,
  onOpenSebiCh6,
  onOpenSebiCh7,
  onOpenSebiCh8,
  onOpenConversion,
  onOpenDepartment,
  onOpenLedger,
  onOpenFilingDesk,
  onReturnHome,
}) => {
  const [mode, setMode] = useState<'guided' | 'library'>('guided');
  const [corpLevel, setCorpLevel] = useState<'CA_INTER' | 'CA_FINAL'>(() => {
    try {
      const fromSession = sessionStorage.getItem('ca_corp_active_level');
      if (fromSession === 'CA_INTER' || fromSession === 'CA_FINAL') return fromSession;
    } catch {
      // ignore storage read errors
    }
    const saved = getSavedLevelPreference();
    return saved === 'CA_FINAL' ? 'CA_FINAL' : 'CA_INTER';
  });
  const [hubTab, setHubTab] = useState<
    'private' | 'public' | 'llp_foreign' | 'ca_final' | 'filing_desk'
  >(() => {
    let initialLevel: 'CA_INTER' | 'CA_FINAL' = 'CA_INTER';
    let initialTab: string | null = null;
    try {
      const lvl = sessionStorage.getItem('ca_corp_active_level');
      if (lvl === 'CA_INTER' || lvl === 'CA_FINAL') {
        initialLevel = lvl;
      } else if (getSavedLevelPreference() === 'CA_FINAL') {
        initialLevel = 'CA_FINAL';
      }
      initialTab = sessionStorage.getItem('ca_corp_initial_hub_tab');
      if (initialTab) sessionStorage.removeItem('ca_corp_initial_hub_tab');
    } catch {
      // ignore storage errors
    }
    if (initialLevel === 'CA_FINAL') {
      return initialTab === 'filing_desk' ? 'filing_desk' : 'ca_final';
    }
    if (
      initialTab === 'private' ||
      initialTab === 'public' ||
      initialTab === 'llp_foreign' ||
      initialTab === 'filing_desk'
    ) {
      return initialTab;
    }
    return 'private';
  });
  const handleSwitchCorpLevel = (next: 'CA_INTER' | 'CA_FINAL') => {
    setCorpLevel(next);
    setSavedLevelPreference(next);
    try {
      sessionStorage.setItem('ca_corp_active_level', next);
    } catch {
      // ignore storage errors
    }
    setHubSearch('');
    setHubFilter('all');
    if (next === 'CA_FINAL') {
      if (hubTab !== 'ca_final' && hubTab !== 'filing_desk') setHubTab('ca_final');
    } else if (hubTab === 'ca_final') {
      setHubTab('private');
    }
  };
  const [showTrophyRoom, setShowTrophyRoom] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [dept5Tab, setDept5Tab] = useState<'case_studies' | 'section_labs' | 'committee_meetings'>('case_studies');
  const [expandedExplainerId, setExpandedExplainerId] = useState<string | null>(null);
  const [hubSearch, setHubSearch] = useState('');
  const [hubFilter, setHubFilter] = useState<'all' | 'not_started' | 'cm_done' | 'both_done'>('all');
  const [badgeRevision, setBadgeRevision] = useState(0);

  useEffect(() => {
    const onUnlock = () => setBadgeRevision((n) => n + 1);
    window.addEventListener(BADGE_UNLOCKED_EVENT, onUnlock);
    return () => window.removeEventListener(BADGE_UNLOCKED_EVENT, onUnlock);
  }, []);

  const corpBadges = useMemo(() => BADGES.filter((b) => b.group === 'Corporate Affairs'), []);
  const { badgeState, totalUnlockedBadges, corpBadgeCounts } = useMemo(() => {
    const state = getBadgeState();
    return {
      badgeState: state,
      totalUnlockedBadges: Object.keys(state.earned).length,
      corpBadgeCounts: getCorporateBadgeCounts(),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [badgeRevision, showTrophyRoom]);

  const cmPassedIds = useMemo(
    () =>
      new Set(
        ledger.roleHistory
          .filter((r) => r.role === 'CM' && r.score.passed)
          .map((r) => r.assignmentId)
      ),
    [ledger.roleHistory]
  );

  const bmPassedIds = useMemo(
    () =>
      new Set(
        ledger.roleHistory
          .filter((r) => r.role === 'BM' && r.score.passed)
          .map((r) => r.assignmentId)
      ),
    [ledger.roleHistory]
  );

  const passedAssignmentIds = role === 'CM' ? cmPassedIds : bmPassedIds;

  const passedMeetingIds = useMemo(
    () =>
      new Set(
        ledger.meetings
          .filter((m) => m.rubricScore?.passed && m.scenarioId)
          .map((m) => m.scenarioId!)
      ),
    [ledger.meetings]
  );

  const journeySteps: JourneyStep[] = useMemo(() => {
    const d1Done = DEPARTMENT_1_ASSIGNMENTS.filter((a) => passedAssignmentIds.has(a.id)).length;
    const d2Done = DEPARTMENT_2_ASSIGNMENTS.filter((a) => passedAssignmentIds.has(a.id)).length;
    const d3Done = DEPARTMENT_3_ASSIGNMENTS.filter((a) => passedAssignmentIds.has(a.id)).length;
    const d4Done = DEPARTMENT_4_ASSIGNMENTS.filter((a) => passedAssignmentIds.has(a.id)).length;
    const d6Done = DEPARTMENT_6_ASSIGNMENTS.filter((a) => passedAssignmentIds.has(a.id)).length;
    const d5All = [
      ...MEETING_SCENARIOS,
      ...SEC96_AGM_SCENARIOS,
      ...SEC97_TRIBUNAL_SCENARIOS,
      ...SEC100_EGM_SCENARIOS,
      ...SEC101_NOTICE_SCENARIOS,
      ...SEC103_QUORUM_SCENARIOS,
      ...SEC105_PROXIES_SCENARIOS,
      ...SEC106_VOTING_RIGHTS_SCENARIOS,
      ...SEC107_VOTING_SCENARIOS,
      ...SEC110_POSTAL_BALLOT_SCENARIOS,
      ...SEC114_RESOLUTIONS_SCENARIOS,
      ...SEC117_FILINGS_SCENARIOS,
      ...SEC118_MINUTES_SCENARIOS,
      ...SEC48_CLASS_MEETINGS_SCENARIOS,
      ...SEC111_REPRESENTATION_SCENARIOS,
      ...SEC173_FREQUENCY_SCENARIOS,
      ...SEC173_NOTICE_SCENARIOS,
      ...SEC174_QUORUM_SCENARIOS,
      ...SEC175_CIRCULATION_SCENARIOS,
      ...SEC179_POWERS_SCENARIOS,
      ...SEC180_RESTRICTIONS_SCENARIOS,
      ...SEC184_INTEREST_SCENARIOS,
      ...SEC177_AC_SCENARIOS,
      ...SEC178_NRC_SRC_SCENARIOS,
      ...SEC135_CSR_SCENARIOS,
      ...RULE3_VC_SCENARIOS,
      ...SEC118_BOARD_MINUTES_SCENARIOS,
    ];
    const d5Done = d5All.filter((s) => passedMeetingIds.has(s.id)).length;

    return [
      {
        id: 'd1',
        stepNumber: 1,
        chapterLabel: 'DEPARTMENT 1 · INCORPORATION',
        title: 'Incorporation & Constitution',
        subtitle: 'SPICe+ · MOA/AOA · Sec. 164 Director Screening · INC-20A Commencement',
        description:
          'Incorporate Aarav Technologies Private Limited from scratch: reserve a compliant name under Rule 8A/9A, draft MOA & AOA clauses, screen proposed directors, and file commencement declarations.',
        accentTopBorder: 'border-t-emerald-500',
        difficulty: `${CORP_DIFFICULTY_PROFILE.rating}/10 Honours`,
        estimatedMinutes: '65 min',
        completedCount: d1Done,
        totalCount: DEPARTMENT_1_ASSIGNMENTS.length,
        isDone: d1Done === DEPARTMENT_1_ASSIGNMENTS.length,
        ctaLabel: d1Done > 0 ? 'Continue Incorporation' : 'Start Dept 1',
      },
      {
        id: 'd2',
        stepNumber: 2,
        chapterLabel: 'DEPARTMENT 2 · SHARE CAPITAL & SECURITIES',
        title: 'Share Capital & Securities',
        subtitle: 'Sec. 42 Private Placement · Bonus · Rights · Buyback · RPT Scrutiny',
        description:
          'Execute post-incorporation capital raises on a ₹5L paid-up / ₹2 Cr free-reserves balance sheet: private placement offer letters (PAS-4/PAS-3), bonus/rights checks, and valuation traps.',
        accentTopBorder: 'border-t-blue-500',
        difficulty: `${CORP_DIFFICULTY_PROFILE.rating}/10 Honours`,
        estimatedMinutes: '80 min',
        completedCount: d2Done,
        totalCount: DEPARTMENT_2_ASSIGNMENTS.length,
        isDone: d2Done === DEPARTMENT_2_ASSIGNMENTS.length,
        ctaLabel: d2Done > 0 ? 'Continue Share Capital' : 'Start Dept 2',
      },
      {
        id: 'd3',
        stepNumber: 3,
        chapterLabel: 'DEPARTMENT 3 · DEBENTURES, DEPOSITS & CHARGES',
        title: 'Debentures, Deposits & Charges',
        subtitle: 'CHG-1 / CHG-4 / CHG-9 · Sec. 180(1)(c) 2× Ceiling · DRR 10% & DRRA 20%',
        description:
          'Manage secured borrowings, Sahyadri Commercial Bank charge satisfaction, NCD private placements, DRR/DRRA reserves, and member deposit limits against Aarav’s live statutory borrowing ceilings.',
        accentTopBorder: 'border-t-purple-500',
        difficulty: `${CORP_DIFFICULTY_PROFILE.rating}/10 Honours`,
        estimatedMinutes: '75 min',
        completedCount: d3Done,
        totalCount: DEPARTMENT_3_ASSIGNMENTS.length,
        isDone: d3Done === DEPARTMENT_3_ASSIGNMENTS.length,
        ctaLabel: d3Done > 0 ? 'Continue Dept 3' : 'Start Dept 3',
      },
      {
        id: 'd5',
        stepNumber: 4,
        chapterLabel: 'DEPARTMENT 5 · MEETINGS & GOVERNANCE',
        title: 'The Shadow Meeting Room',
        subtitle: `${MEETING_SCENARIOS.length} Core + 3 M5.1 + 2 M5.2 + 3 M5.3 + 3 M5.4 + 3 M5.5 + 3 M5.6 + 2 M5.7 + 3 M5.8 + 2 M5.9 + 3 M5.10 + 2 M5.11 + 2 M5.12 + 2 M5.13 + 3 M5.14 + 3 M5.15 + 3 M5.16 + 3 M5.17 + 3 M5.18 + 3 M5.19 + 3 M5.20 + 3 M5.21 + 3 M5.22 + 2 M5.23 + 2 M5.24 + 3 M5.25 + 2 M5.26 · ${MEETING_CATALOGUE.length}-Type Catalogue`,
        description:
          'Enter a dark moody 2D boardroom filled with distinct role silhouettes (including the Tribunal Registrar). Master Board, AGM (Sec. 96), NCLT (Sec. 97/98), EGM (Sec. 100), Notice (Sec. 101 & 102), Quorum & Chairman (Sec. 103 & 104), Proxies (Sec. 105), Voting Rights (Sec. 106), Show of Hands / E-Voting / Poll (Sec. 107–109), Postal Ballot (Sec. 110 · 30-person quorum), Resolutions & Special Notice (Sec. 114 & 115), MGT-14 Filing (Sec. 117), Minutes (Sec. 118 & SS-2), and Class Meetings (Sec. 48).',
        accentTopBorder: 'border-t-amber-500',
        difficulty: `${CORP_DIFFICULTY_PROFILE.rating}/10 Honours`,
        estimatedMinutes: '735 min',
        completedCount: d5Done,
        totalCount: d5All.length,
        isDone: d5Done === d5All.length,
        ctaLabel: d5Done > 0 ? 'Return to Shadow Room' : 'Enter Shadow Room',
      },
      {
        id: 'd4',
        stepNumber: 5,
        chapterLabel: 'DEPARTMENT 4 · DIVIDEND, ACCOUNTS & DIRECTORS',
        title: 'Governance & Statutory Compliance Core',
        subtitle: '3 Assignments (3 CM + 3 BM = 6 Paths) · Dividend, Accounts/Audit & Directors',
        description:
          'Master Sec. 123–127 dividend sources & unpaid account, Sec. 128–148 AOC-4/ADT-1/ADT-3 & 8-FY preservation, and Sec. 164(2)/166/168 director disqualification, duties & resignation.',
        accentTopBorder: 'border-t-emerald-500',
        difficulty: `${CORP_DIFFICULTY_PROFILE.rating}/10 Honours`,
        estimatedMinutes: '48 min',
        completedCount: d4Done,
        totalCount: DEPARTMENT_4_ASSIGNMENTS.length,
        isDone: d4Done === DEPARTMENT_4_ASSIGNMENTS.length,
        ctaLabel: d4Done > 0 ? 'Continue Dept 4' : 'Start Dept 4',
      },
      {
        id: 'd6',
        stepNumber: 6,
        chapterLabel: 'DEPARTMENT 6 · LOANS, RPTs, SCHEMES & INSOLVENCY',
        title: 'Advanced Corporate Law & Restructuring',
        subtitle: '4 Assignments (4 CM + 4 BM = 8 Paths) · Sec. 185–188, Schemes, Oppression & Winding Up',
        description:
          'Handle director-interested loans & RPTs (AOC-2), Sec. 230–233 mergers & fast-track routes, Sec. 241–245 oppression/class actions, and Sec. 271/IBC Sec. 59 winding up & Sec. 326 priority.',
        accentTopBorder: 'border-t-rose-500',
        difficulty: `${CORP_DIFFICULTY_PROFILE.rating}/10 Honours`,
        estimatedMinutes: '64 min',
        completedCount: d6Done,
        totalCount: DEPARTMENT_6_ASSIGNMENTS.length,
        isDone: d6Done === DEPARTMENT_6_ASSIGNMENTS.length,
        ctaLabel: d6Done > 0 ? 'Continue Dept 6' : 'Start Dept 6',
      },
    ];
  }, [passedAssignmentIds, passedMeetingIds]);

  const defaultStepIdx = useMemo(() => {
    const idx = journeySteps.findIndex((s) => !s.isDone);
    return idx === -1 ? journeySteps.length - 1 : idx;
  }, [journeySteps]);

  const [focusedStepIdx, setFocusedStepIdx] = useState<number>(defaultStepIdx);
  const activeStep = journeySteps[focusedStepIdx] ?? journeySteps[0];
  const completedStepsCount = journeySteps.filter((s) => s.isDone).length;
  const openFlagsCount = ledger.complianceFlags.filter((f) => !f.resolved).length;

  const isCM = role === 'CM';

  const getAssignmentStatus = (id: string) => {
    const records = ledger.roleHistory.filter((r) => r.assignmentId === id && r.role === role);
    if (records.length === 0) return { done: false, label: null as string | null };
    const best = records.reduce((b, r) => (r.score.total > b.score.total ? r : b), records[0]);
    return {
      done: records.some((r) => r.score.passed),
      label: `Best ${best.score.total}/100 · ${records.length}×`,
    };
  };

  const getScenarioStatus = (id: string) => {
    const recs = ledger.meetings.filter((m) => m.scenarioId === id && m.rubricScore);
    if (recs.length === 0) return { done: false, label: null as string | null };
    const best = recs.reduce(
      (b, r) => ((r.rubricScore?.total ?? 0) > (b.rubricScore?.total ?? 0) ? r : b),
      recs[0]
    );
    return {
      done: recs.some((r) => r.rubricScore?.passed),
      label: `Best ${best.rubricScore?.total ?? 0}/100 · ${recs.length}×`,
    };
  };

  const normalizedSearch = hubSearch.trim().toLowerCase();

  const matchesStatusFilter = (cmDone: boolean, bmDone: boolean): boolean => {
    if (hubFilter === 'not_started') return !cmDone && !bmDone;
    if (hubFilter === 'cm_done') return cmDone && !bmDone;
    if (hubFilter === 'both_done') return cmDone && bmDone;
    return true;
  };

  const renderDeptSection = (
    deptKey: 'd1' | 'd2' | 'd3' | 'd4' | 'd6',
    heading: string,
    sub: string,
    list: CorpAssignmentDefinition[]
  ) => {
    const filteredList = list.filter((assignment) => {
      const cmDone = cmPassedIds.has(assignment.id);
      const bmDone = bmPassedIds.has(assignment.id);
      if (!matchesStatusFilter(cmDone, bmDone)) return false;
      if (!normalizedSearch) return true;
      return (
        assignment.title.toLowerCase().includes(normalizedSearch) ||
        assignment.code.toLowerCase().includes(normalizedSearch) ||
        assignment.subtitle.toLowerCase().includes(normalizedSearch)
      );
    });
    if (filteredList.length === 0) return null;

    return (
      <section key={deptKey} className="space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">{heading}</h3>
            <p className="text-xs text-slate-500">{sub}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDepartment(deptKey)}
            className="text-xs font-semibold text-[#0F766E] hover:text-[#0F2942] cursor-pointer whitespace-nowrap"
          >
            Open Dept Dashboard →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredList.map((assignment) => {
            const st = getAssignmentStatus(assignment.id);
            const cmDone = cmPassedIds.has(assignment.id);
            const bmDone = bmPassedIds.has(assignment.id);
            return (
              <div
                key={assignment.id}
                className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-[#0F2942]/40 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-purple-700">{assignment.code}</span>
                  <span
                    data-testid={`dual-role-card-status-${assignment.id}`}
                    className="text-xs font-mono text-slate-600"
                  >
                    <span className={cmDone ? 'text-emerald-700 font-semibold' : 'text-slate-500'}>
                      CM {cmDone ? '✓' : '○'}
                    </span>
                    <span className="mx-1 text-slate-300">|</span>
                    <span className={bmDone ? 'text-sky-700 font-semibold' : 'text-slate-500'}>
                      BM {bmDone ? '✓' : '○'}
                    </span>
                  </span>
                </div>
                <h4 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug line-clamp-2">
                  {assignment.title}
                </h4>
                <button
                  type="button"
                  onClick={() => onStartAssignment(deptKey, assignment)}
                  className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F2942] px-3 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer"
                >
                  <span>{st.done ? 'Replay' : 'Open'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* 1. Header — matching Audit & Ethics Simulator */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center justify-between md:justify-start gap-3 min-w-0">
            {onReturnHome && (
              <button
                type="button"
                onClick={onReturnHome}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Subjects</span>
              </button>
            )}

            <div className="min-w-0">
              <h1 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942] truncate">
                Corporate Affairs Simulator
              </h1>
              <p className="hidden sm:block text-[11px] font-mono text-slate-500 tabular-nums truncate">
                {ledger.identity.name.replace(' (Proposed)', '')} ·{' '}
                {isCM ? 'Compliance Manager' : 'Board Member'} · {openFlagsCount} open flag(s)
              </p>
            </div>

            <div className="md:hidden flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowTrophyRoom(true)}
                aria-label="Trophy Room"
                className="p-2 text-amber-600 hover:text-amber-800 cursor-pointer"
              >
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2">
            <div
              role="group"
              aria-label="Switch Corporate Law level"
              data-testid="corp-level-switcher"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 shrink-0"
            >
              <button
                type="button"
                aria-pressed={corpLevel === 'CA_INTER'}
                onClick={() => handleSwitchCorpLevel('CA_INTER')}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  corpLevel === 'CA_INTER'
                    ? 'bg-[#0F2942] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                CA Inter
              </button>
              <button
                type="button"
                aria-pressed={corpLevel === 'CA_FINAL'}
                onClick={() => handleSwitchCorpLevel('CA_FINAL')}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  corpLevel === 'CA_FINAL'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                CA Final
              </button>
            </div>
            <div
              role="tablist"
              aria-label="Corporate Affairs view mode"
              className="grid grid-cols-2 sm:inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg w-full sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'guided'}
                onClick={() => setMode('guided')}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[36px] text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  mode === 'guided'
                    ? 'bg-[#0F2942] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Guided Journey</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'library'}
                onClick={() => setMode('library')}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[36px] text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  mode === 'library'
                    ? 'bg-[#0F2942] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                <Library className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Case Library</span>
              </button>
            </div>

            <ReadingPreferencesControls tone="light" />

            <button
              type="button"
              onClick={() => setShowTrophyRoom(true)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-amber-900 bg-yellow-50 hover:bg-yellow-100 border border-yellow-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap tabular-nums"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>
                Trophies ({totalUnlockedBadges}/{BADGES.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-600 hover:text-[#0F2942] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Rules &amp; Scoring</span>
            </button>

            <button
              type="button"
              onClick={onOpenLedger}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-600 hover:text-[#0F2942] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ledger</span>
            </button>

            <div
              role="group"
              aria-label="Switch active role between CM and BM"
              data-testid="home-role-switcher"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                aria-pressed={isCM}
                onClick={() => {
                  if (!isCM) onSwitchRoleReplay();
                }}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isCM ? 'bg-[#0F2942] text-white shadow-xs' : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                CM
              </button>
              <button
                type="button"
                aria-pressed={!isCM}
                onClick={() => {
                  if (isCM) onSwitchRoleReplay();
                }}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  !isCM ? 'bg-sky-700 text-white shadow-xs' : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                BM
              </button>
            </div>
            <span className="sr-only">{canSwitchRoleReplay ? 'Role switching enabled' : ''}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-11 space-y-10">
        {onOpenConversion && isConversionTriggerUnlocked(ledger) && (
          <section
            className={`rounded-2xl border p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm ${
              ledger.identity.type === 'Public'
                ? 'border-emerald-200 bg-emerald-50/80'
                : 'border-amber-300 bg-amber-50/90'
            }`}
          >
            <div className="flex items-start gap-3 max-w-2xl">
              <div
                className={`rounded-xl p-2.5 shrink-0 ${
                  ledger.identity.type === 'Public'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {ledger.identity.type === 'Public' ? (
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Scale className="w-5 h-5" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-slate-600">
                  {getConversionTriggerReason(ledger)} · SEC. 14 CONVERSION ARC
                </p>
                <h2 className="font-editorial text-lg font-semibold text-[#0F2942]">
                  {ledger.identity.type === 'Public'
                    ? 'Converted to Public Company (LTD)'
                    : 'Convert to Public Company'}
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  {ledger.identity.type === 'Public'
                    ? `${ledger.identity.name} (${ledger.identity.cin}) is active. Review unlocked Chapter III PA3–PA10 modules, Sec. 180 rules, and threshold-gated obligations.`
                    : 'Alter Articles under Sec. 14(1), delete Sec. 2(68) clauses, log Form INC-27, update CIN from PTC to LTD, and unlock Chapter III PA3–PA10 public routes.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenConversion}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                ledger.identity.type === 'Public'
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-[#0F2942] text-white hover:bg-[#1B3A57]'
              }`}
            >
              <span>
                {ledger.identity.type === 'Public'
                  ? 'View Post-Conversion Checklist'
                  : 'Convert to Public'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </section>
        )}

        {/* Sticky 5-Tab Bar + Compact Search & Status Filters */}
        <div className="sticky top-[64px] z-20 space-y-2.5 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-md p-2 shadow-sm">
          <nav
            aria-label="Corporate Affairs Track Tabs"
            className="overflow-x-auto"
          >
            <div role="tablist" className="flex items-center gap-1 min-w-max">
              {(corpLevel === 'CA_FINAL'
                ? [
                    { id: 'ca_final' as const, label: 'CA Final (Companies Act Ch 11–29 · IBC · SEBI)', icon: ShieldCheck },
                    { id: 'filing_desk' as const, label: 'MCA / IBC / SEBI Filing Desk', icon: FileText },
                  ]
                : [
                    { id: 'private' as const, label: 'Private Co (CA Inter)', icon: Scale },
                    { id: 'public' as const, label: 'Public Co (CA Inter)', icon: Building2 },
                    { id: 'llp_foreign' as const, label: 'LLP & Foreign Co', icon: Globe },
                    { id: 'filing_desk' as const, label: 'MCA Filing Desk', icon: FileText },
                  ]
              ).map((tab) => {
                const Icon = tab.icon;
                const active = hubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`hub-tab-${tab.id}`}
                    onClick={() => {
                      setHubTab(tab.id);
                      setHubSearch('');
                      setHubFilter('all');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0F2942] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F2942]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2">
            <label className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={hubSearch}
                onChange={(e) => setHubSearch(e.target.value)}
                placeholder="Search sections, titles, or form codes…"
                data-testid="hub-search-input"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2942] focus:bg-white focus:outline-none"
              />
            </label>

            <div role="group" aria-label="Filter modules by dual-role progress" className="flex flex-wrap items-center gap-1">
              {[
                { id: 'all' as const, label: 'All' },
                { id: 'not_started' as const, label: 'Not Started' },
                { id: 'cm_done' as const, label: 'CM Done' },
                { id: 'both_done' as const, label: 'Both Done' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setHubFilter(pill.id)}
                  aria-pressed={hubFilter === pill.id}
                  data-testid={`hub-filter-${pill.id}`}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                    hubFilter === pill.id
                      ? 'bg-[#0F2942] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ==================== SHARED TRACK TAB: PUBLIC CO (CA INTER) ==================== */}
        {hubTab === 'public' && (
          <div className="space-y-6" data-testid="hub-panel-public">
            <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-sm border-l-4 border-l-sky-600 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-sky-800 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    Vindhya Tech Limited · {PUBLIC_TRACK_CATALOGUE.filter((m) => m.chapterGroupId !== 'ch11-12').length} CA Inter Public Modules · {PUBLIC_TRACK_CATALOGUE.length} Total
                  </span>
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942]">
                  Public Company Track — CA Inter (CM + BM Dual-Role)
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Listed public company (1,450 members). Every CA Inter public-company topic from Incorporation, Prospectus &amp; Demat (Rule 9A/9B) through Share Capital, Deposits, Charges (CHG-1/9/4/8), Meetings, Accounts &amp; Audit (ADT-1/2/3/4, Sec. 141, 144 &amp; CRA-2/4).
                </p>
              </div>
              {onOpenPublicTrack && (
                <button
                  type="button"
                  onClick={() => onOpenPublicTrack()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                >
                  <span>Open Full Public Track</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </section>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {normalizedSearch ? (
                PUBLIC_TRACK_CATALOGUE.filter(
                  (m) =>
                    m.chapterGroupId !== 'ch11-12' &&
                    (m.title.toLowerCase().includes(normalizedSearch) ||
                      m.id.toLowerCase().includes(normalizedSearch) ||
                      m.section.toLowerCase().includes(normalizedSearch))
                ).map((mod) => (
                  <div
                    key={mod.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3 hover:border-sky-400 hover:shadow-md transition-all"
                  >
                    <p className="text-xs font-mono font-semibold text-sky-700">
                      {mod.id.toUpperCase()} · {mod.section}
                    </p>
                    <h3 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug line-clamp-2">
                      {mod.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onOpenPublicTrack?.(mod.id)}
                      className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F2942] px-3 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))
              ) : (
                PUBLIC_CHAPTER_GROUPS.filter((g) => g.id !== 'ch11-12').map((group) => {
                  const items = PUBLIC_TRACK_CATALOGUE.filter((m) => m.chapterGroupId === group.id);
                  const firstId = items[0]?.id;
                  return (
                    <div
                      key={group.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3 hover:border-sky-400 hover:shadow-md transition-all"
                    >
                      <p className="text-xs font-mono font-semibold text-sky-700">
                        {items.length} PLAYABLE · CM | BM
                      </p>
                      <h3 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug line-clamp-2">
                        {group.heading}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onOpenPublicTrack?.(firstId)}
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F2942] px-3 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer"
                      >
                        <span>Open {items[0]?.id.toUpperCase()}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ==================== SHARED TRACK TAB: LLP & FOREIGN CO ==================== */}
        {hubTab === 'llp_foreign' && mode === 'guided' && (
          <div className="grid gap-5 md:grid-cols-2" data-testid="hub-panel-llp-foreign">
            {onOpenLlpAct && (
              <section className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm border-l-4 border-l-teal-600 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-teal-800">
                    LLP Act, 2008 · {LLP_CATALOGUE.length} Dual-Role Modules
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                    LLP Act, 2008 Chapter
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Dual-role play between Compliance Manager (CM) and Designated Partner (DP) covering incorporation (FiLLiP), LLP Agreement (Form 3), partners, accounts (Form 8), annual return (Form 11), conversion &amp; strike-off (Form 24).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLlpAct()}
                  className="self-start inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer"
                >
                  <span>Open LLP Act Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </section>
            )}

            {onOpenCh22 && (
              <section className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm border-l-4 border-l-amber-500 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-amber-800">
                    Ch XXII · Foreign Companies ({CH22_TOTAL_DECISIONS} Decisions)
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                    Foreign Companies (Sec. 379–393)
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Registration &amp; alterations (FC-1, FC-2), financial statements (FC-3), annual return (FC-4), 50% Indian holding rule, statutory audit &amp; Sec. 392 penalties.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenCh22('registration')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer"
                  >
                    <span>Registration (FC-1/2)</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCh22('compliance')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F2942]/30 bg-slate-50 px-4 py-2 text-xs font-semibold text-[#0F2942] hover:bg-slate-100 cursor-pointer"
                  >
                    <span>Compliance (FC-3/4)</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================== SHARED TRACK TAB: CA FINAL GOVERNANCE ==================== */}
        {hubTab === 'ca_final' && (
          <div className="space-y-6" data-testid="hub-panel-ca-final">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-700 bg-[#0F1829] p-6 text-sm text-slate-300">
                  Loading CA Final Hub…
                </div>
              }
            >
              <CaFinalHubSection
                callbacks={{
                  onOpenCaFinalCh11,
                  onOpenCaFinalCh12,
                  onOpenCaFinalCh13,
                  onOpenCaFinalCh14,
                  onOpenCaFinalCh15,
                  onOpenCaFinalCh16,
                  onOpenCaFinalCh17,
                  onOpenCaFinalCh18,
                  onOpenCaFinalCh19,
                  onOpenCaFinalCh20,
                  onOpenCaFinalCh21,
                  onOpenCaFinalCh23,
                  onOpenCaFinalCh24,
                  onOpenCaFinalCh25,
                  onOpenCaFinalCh26,
                  onOpenCaFinalCh27,
                  onOpenCaFinalCh28,
                  onOpenCaFinalCh29,
                  onOpenIbcCh1,
                  onOpenIbcCh2,
                  onOpenIbcCh3,
                  onOpenIbcCh4,
                  onOpenIbcCh5,
                  onOpenIbcCh6,
                  onOpenIbcCh7,
                  onOpenIbcCh8,
                  onOpenSebiCh1,
                  onOpenSebiCh2,
                  onOpenSebiCh3,
                  onOpenSebiCh4,
                  onOpenSebiCh5,
                  onOpenSebiCh6,
                  onOpenSebiCh7,
                  onOpenSebiCh8,
                }}
              />
            </Suspense>

            <section className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 shadow-sm border-l-4 border-l-indigo-600 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 max-w-2xl">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-indigo-800">
                    CA Final / Advanced Governance · Ch XI–XII Public Company Track
                  </p>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942]">
                    Directors, Committees, KMP &amp; RPT Governance (PC-6)
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    5 dual-role modules covering Independent &amp; Woman Directors (Sec. 149), Rotational Directors (Sec. 152(6)), Whole-Time KMP (Sec. 203), Audit/NRC/SRC Committees (Sec. 177–178), and Sec. 180 / 188 RPTs with structured e-form AOC-2.
                  </p>
                </div>
                {onOpenPublicTrack && (
                  <button
                    type="button"
                    onClick={() => onOpenPublicTrack('pc-6.1')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                  >
                    <span>Open PC-6 Governance</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PUBLIC_TRACK_CATALOGUE.filter((m) => m.chapterGroupId === 'ch11-12').map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onOpenPublicTrack?.(mod.id)}
                    className="group text-left rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 hover:border-indigo-400 hover:bg-white transition-all cursor-pointer space-y-1"
                  >
                    <p className="text-[11px] font-mono font-semibold text-indigo-700">
                      {mod.id.toUpperCase()} · {mod.section}
                    </p>
                    <p className="text-xs font-semibold text-[#0F2942] leading-snug">{mod.title}</p>
                  </button>
                ))}
              </div>
            </section>

            <div className="grid gap-4 md:grid-cols-2">
              {onOpenInstruments && (
                <button
                  type="button"
                  onClick={() => onOpenInstruments()}
                  className="text-left rounded-xl border border-slate-200 bg-white p-5 hover:border-indigo-400 transition-all cursor-pointer space-y-1.5"
                >
                  <p className="text-[11px] font-mono font-semibold text-indigo-700">
                    ADVANCED INSTRUMENTS &amp; SCHEMES
                  </p>
                  <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                    Instruments, Debentures &amp; Compromise Workbench
                  </h3>
                  <p className="text-xs text-slate-600">
                    Dual-role modules covering Debenture Trustees, Sec. 230–233 Schemes &amp; Sec. 354 Insolvency.
                  </p>
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenDepartment('d6')}
                className="text-left rounded-xl border border-slate-200 bg-white p-5 hover:border-indigo-400 transition-all cursor-pointer space-y-1.5"
              >
                <p className="text-[11px] font-mono font-semibold text-indigo-700">
                  DEPARTMENT 6 · {DEPARTMENT_6_ASSIGNMENTS.length} ASSIGNMENTS
                </p>
                <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                  Loans, RPTs, Schemes &amp; Winding Up
                </h3>
                <p className="text-xs text-slate-600">
                  Sec. 185–188, 230–233, 241–245 &amp; 271/326 dual-role boardroom &amp; compliance scenarios.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* ==================== SHARED TRACK TAB: FILING DESK ==================== */}
        {hubTab === 'filing_desk' && (
          <div className="space-y-6" data-testid="hub-panel-filing-desk">
            <section className="rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-sm border-l-4 border-l-emerald-600 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-emerald-800">
                  MCA V3 · Foreign Companies · LLP · {FORM_CATALOGUE.length} Fillable E-Forms
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942]">
                  Interactive Statutory Filing Desk
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Practise drafting and validating all {FORM_CATALOGUE.length} forms across SPICe+/INC, PAS (incl. PAS-2/3/6), SH, DPT, CHG (incl. CHG-1/4/8/9), MGT, DIR, AOC (incl. linked e-form AOC-1/2), CSR, ADT (incl. electronic ADT-4), CRA-2/4, FC-1–4 &amp; LLP FiLLiP/Forms 3–24.
                </p>
              </div>
              {onOpenFilingDesk && (
                <button
                  type="button"
                  onClick={() => onOpenFilingDesk()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                >
                  <span>Open Filing Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </section>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FORM_CATEGORIES.map((category) => {
                const forms = FORM_CATALOGUE.filter((f) => {
                  if (f.category !== category) return false;
                  if (!normalizedSearch) return true;
                  return (
                    f.formCode.toLowerCase().includes(normalizedSearch) ||
                    f.title.toLowerCase().includes(normalizedSearch) ||
                    f.category.toLowerCase().includes(normalizedSearch)
                  );
                });
                if (forms.length === 0) return null;
                return (
                  <div
                    key={category}
                    className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-[#0F2942]">{category}</h3>
                      <span className="font-mono text-xs text-slate-500">{forms.length} forms</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {forms.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => onOpenFilingDesk?.(f.id)}
                          title={f.title}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs text-slate-700 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer"
                        >
                          {f.formCode}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== STATE 1: GUIDED JOURNEY ==================== */}
        {mode === 'guided' && hubTab === 'private' && (
          <div className="max-w-3xl mx-auto space-y-8">
            {onOpenPublicTrack && (
              <section
                data-testid="home-public-track-card"
                className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm border-l-4 border-l-sky-600"
              >
                <div className="space-y-1 max-w-xl">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-sky-800 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      DUAL-ROLE CURRICULUM · {PUBLIC_TRACK_CATALOGUE.length} MODULES ({PLAYABLE_PUBLIC_MODULE_IDS.length} PLAYABLE) · {PUBLIC_CH1CH2_VERIFY_ITEMS.length} VERIFY
                    </span>
                  </p>
                  <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                    Public Company Track — Vindhya Tech Limited
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    A listed public company. Every Companies Act section that applies to a public company — with CM and BM dual-role paths and cross-role handoff checks (publicTrack:v1, zero ledger mutations).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPublicTrack()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                  >
                    <span>Open Public Track</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}

            {onOpenCh1Ch2 && (
              <section className="rounded-2xl border border-amber-200 bg-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm border-l-4 border-l-amber-500">
                <div className="space-y-1 max-w-xl">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-amber-800">
                    CHAPTERS I &amp; II · PRELIMINARY &amp; INCORPORATION GAPS · 7 VERIFY
                  </p>
                  <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                    Ch I &amp; II — Entity Types &amp; Incorporation
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Start here before Department 1: Entity Type Triage, KMP &amp; Officer in Default, Small Company thresholds, plus Sec. 8, 12, 13, 16, 19 &amp; 20.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenCh1Ch2('ch1')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                  >
                    <span>Ch I — Entity Types</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCh1Ch2('ch2')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F2942]/30 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F2942] hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                  >
                    <span>Ch II — Sec. 8–20</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}
            <div className="text-center space-y-1.5">
              <p className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                DUAL-ROLE LIFECYCLE · STEP {activeStep.stepNumber} OF {journeySteps.length} ({completedStepsCount}/{journeySteps.length} COMPLETED)
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                {completedStepsCount === journeySteps.length
                  ? 'Corporate Affairs Track Mastered!'
                  : 'Your Next Corporate Assignment'}
              </h2>
            </div>

            {/* Single Focused Hero Card */}
            <article
              className={`rounded-2xl bg-white border border-slate-200 border-t-4 ${activeStep.accentTopBorder} shadow-lg shadow-slate-900/5 p-6 sm:p-9 space-y-6`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-semibold text-[#0F766E]">{activeStep.chapterLabel}</span>
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="font-semibold text-amber-700">{activeStep.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activeStep.estimatedMinutes}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942] leading-tight">
                  {activeStep.title}
                </h3>
                <p className="text-xs font-medium text-slate-500">{activeStep.subtitle}</p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                  {activeStep.description}
                </p>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
                  <span>Progress ({isCM ? 'Compliance Manager' : 'Board Member'})</span>
                  <span className="font-semibold text-[#0F2942]">
                    {activeStep.completedCount}/{activeStep.totalCount} passed
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#0F2942] transition-all duration-300"
                    style={{
                      width: `${
                        activeStep.totalCount > 0
                          ? Math.round((activeStep.completedCount / activeStep.totalCount) * 100)
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    activeStep.id === 'd5'
                      ? onOpenShadowRoom()
                      : onOpenDepartment(activeStep.id)
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg transition-colors cursor-pointer"
                >
                  {activeStep.id === 'd5' ? (
                    <Gavel className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{activeStep.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setMode('library')}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F2942] cursor-pointer"
                >
                  Browse all 90 cases →
                </button>
              </div>
            </article>

            {/* Stepper Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {journeySteps.map((step, idx) => {
                const isActive = idx === focusedStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setFocusedStepIdx(idx)}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0F2942] border-[#0F2942] text-white shadow-sm'
                        : step.isDone
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span>{step.id === 'd5' ? 'DEPT 5' : `DEPT ${step.stepNumber}`}</span>
                      {step.isDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <span className={isActive ? 'text-amber-300' : 'text-slate-400'}>
                          {step.completedCount}/{step.totalCount}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold leading-snug truncate">{step.title}</p>
                  </button>
                );
              })}
            </div>

            {/* Corporate Affairs Trophies Showcase Strip */}
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-yellow-100 border border-yellow-300 text-yellow-800 flex items-center justify-center shrink-0">
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                      Corporate Affairs Trophies
                    </h3>
                    <p className="text-xs font-mono text-slate-500 tabular-nums">
                      {corpBadgeCounts.earned}/{corpBadgeCounts.total} unlocked · Connected to Main Studio Trophy Room
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTrophyRoom(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:text-amber-950 cursor-pointer"
                >
                  <span>View All Trophies</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {corpBadges.slice(0, 6).map((badge) => {
                  const earnedAt = badgeState.earned[badge.id];
                  const isEarned = Boolean(earnedAt);
                  const tier = TIER_STYLE[badge.tier];
                  return (
                    <div
                      key={badge.id}
                      className={`rounded-xl border p-3 flex items-start gap-3 ${
                        isEarned
                          ? `bg-white ${tier.ring}`
                          : 'bg-slate-50/70 border-slate-200 opacity-75'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                          isEarned
                            ? `${tier.ring} ${tier.bg} ${tier.text}`
                            : 'border-slate-200 bg-slate-100 text-slate-400'
                        }`}
                      >
                        {isEarned ? (
                          <BadgeGlyph icon={badge.icon} className="w-4 h-4" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#0F2942] truncate">
                            {badge.name}
                          </p>
                          <span className={`text-[10px] font-mono uppercase font-semibold ${isEarned ? tier.text : 'text-slate-400'}`}>
                            {tier.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 line-clamp-2">
                          {badge.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== STATE 2: CASE LIBRARY ==================== */}
        {mode === 'library' && (hubTab === 'private' || hubTab === 'llp_foreign' || hubTab === 'ca_final') && (
          <div className="space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono font-semibold text-[#0F766E]">
                  FULL CORPORATE LAW LIBRARY
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942] mt-1">
                  14 Dual-Role + {MEETING_SCENARIOS.length} Core + 3 M5.1 + 2 M5.2 + 3 M5.3 + 3 M5.4 + 3 M5.5 + 3 M5.6 + 2 M5.7 + 3 M5.8 Scenarios
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Pass ≥ {CORP_DIFFICULTY_PROFILE.passTotalThreshold}/100 and ≥ {CORP_DIFFICULTY_PROFILE.passRubricMin}/20 per rubric · Playing as{' '}
                  <strong>{isCM ? 'Compliance Manager' : 'Board Member'}</strong>.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
                <ShieldCheck className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>{PLAYABLE_PUBLIC_MODULE_IDS.length} Public Track · {FORM_CATALOGUE.length} Filing Desk Forms</span>
              </div>
            </div>

            {hubTab === 'private' && (
            <>
            {/* Ch I & II — Entity Types & Incorporation (above Department 1) */}
            {onOpenCh1Ch2 && (
              <section className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Scale className="w-5 h-5 text-amber-600" aria-hidden="true" />
                      <span>Ch I &amp; II — Entity Types &amp; Incorporation</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      8 scenarios (20 balanced 4-option decisions) · Sec. 2 definitions, Sec. 8, 12, 13, 16, 19 &amp; 20 · 7 VERIFY items
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCh1Ch2('ch1')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Ch I &amp; II Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => onOpenCh1Ch2('ch1')}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-700">
                        <span>CH I · 3 SCENARIOS</span>
                        <span>10 Decisions · Read-Only</span>
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        Entity Types, KMP &amp; Small Company
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Classify Private, OPC, Government, Associate (Sec. 2(6) VERIFY), and Small Company profiles; distinguish KMP u/s 2(51) and officer in default u/s 2(60).
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                      <span>Launch Ch I</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCh1Ch2('ch2')}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-emerald-700">
                        <span>CH II · 5 SCENARIOS</span>
                        <span>10 Decisions · Live Ledger</span>
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        Incorporation Gaps (Sec. 8, 12, 13, 16, 19 &amp; 20)
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Sec. 8 INC-12 licence &amp; revocation, registered office shifts (INC-22/INC-23), MOA/name changes (INC-24), rectification, cross-holding, and deemed service.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                      <span>Launch Ch II</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </section>
            )}

            {renderDeptSection(
              'd1',
              'Department 1: Incorporation',
              '4 assignments (4 CM + 4 BM = 8 paths) · Rule 8A/9A, MOA/AOA, Sec. 164, INC-20A',
              DEPARTMENT_1_ASSIGNMENTS
            )}

            {/* Chapter III — Prospectus & Allotment (above Department 2: Share Capital) */}
            <section className="space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                    <Compass className="w-5 h-5 text-amber-600" aria-hidden="true" />
                    <span>Chapter III — Prospectus &amp; Allotment</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {(() => {
                      const counts = countChapter3Playability(ledger);
                      if (counts.publicOnlyPlayable === 0) {
                        return `${counts.playable} of ${counts.total} playable — convert to public to unlock the public offer path (Sec. 23–42 & PAS Rules)`;
                      }
                      return `${counts.playable} of ${counts.total} playable · PA1 · PA2 · CH3.3–CH3.13 Capstone (Sec. 23–42 & PAS Rules)`;
                    })()}
                  </p>
                </div>
                {onOpenChapter3 && (
                  <button
                    type="button"
                    onClick={() => onOpenChapter3()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline"
                  >
                    <span>Open Chapter III Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-700">
                      <span>PA1 · 6 Stages</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Route Triage
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Classify Private Company, Public Company, and Invalid Route cards under Sec. 23(1)/(2) and Rule 14(2) 200-cap exclusions (QIB &amp; ESOP).
                    </p>
                  </div>
                  {onOpenChapter3 && (
                    <button
                      type="button"
                      onClick={() => onOpenChapter3('pa1')}
                      className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#0F2942] px-3 text-xs font-semibold text-white hover:bg-[#193B5C]"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Launch PA1</span>
                    </button>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-sky-700">
                      <span>PA2 · 7 Stages</span>
                      <span>4 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Private Placement Execution
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      SR + MGT-14 (30d), blind typed PAS-4 drafting, PAS-5 register, separate bank account, 60d allotment / 15d refund (12% p.a.), and 15d PAS-3.
                    </p>
                  </div>
                  {onOpenChapter3 && (
                    <button
                      type="button"
                      onClick={() => onOpenChapter3('pa2')}
                      className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-3 text-xs font-semibold text-white hover:bg-[#0D9488]"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Launch PA2</span>
                    </button>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-emerald-700">
                      <span>CH3.3 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Prospectus Build &amp; Filing
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 26(1) 13 mandatory disclosures (+ ICDR overlay), ROC filing before circulation (26(2)), contract variation (26(3)), and expert consent withdrawal (26(5)).
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_3', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_3')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.3</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-purple-700">
                      <span>CH3.4 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Deemed Prospectus &amp; OFS
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 25 &amp; 28 offers for sale by company or existing members, Sec. 26 statement completeness, filing before circulation, and Sec. 34–36 liability.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_4', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_4')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-purple-700 px-3 text-xs font-semibold text-white hover:bg-purple-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.4</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-700">
                      <span>CH3.5 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Demat, Ad &amp; Abridged
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 29 demat-only public offer, Sec. 30 advertisement MOA compliance, and Sec. 33 abridged prospectus matching printed number.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_5', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_5')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-3 text-xs font-semibold text-white hover:bg-amber-700"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.5</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-cyan-700">
                      <span>CH3.6 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Shelf Prospectus
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 31 one-year validity window, expired tranche trap, Rule 15 Information Memorandum filing, and SEBI ICDR overlay.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_6', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_6')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-cyan-700 px-3 text-xs font-semibold text-white hover:bg-cyan-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.6</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-rose-700">
                      <span>CH3.7 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Red Herring Prospectus
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 32 three-day pre-opening ROC filing, variation highlighting, and deemed full prospectus trap.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_7', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_7')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-rose-700 px-3 text-xs font-semibold text-white hover:bg-rose-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.7</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-indigo-700">
                      <span>CH3.8 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Variation of Objects
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 27 SR via postal ballot, Rule 7 notice particulars, English + vernacular newspaper publication, and Board-only trap.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_8', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_8')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-indigo-700 px-3 text-xs font-semibold text-white hover:bg-indigo-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.8</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-orange-700">
                      <span>CH3.9 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Liability Tribunal
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 34 criminal, Sec. 35 civil compensation, and Sec. 36 fraudulent inducement with 7 tribunal shadows.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_9', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_9')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-orange-700 px-3 text-xs font-semibold text-white hover:bg-orange-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.9</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-teal-700">
                      <span>CH3.10 · Public Only</span>
                      <span>4 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Allotment Gate
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 39 min subscription, ≥ 5% application money, 15d refund + interest, 30d PAS-3, and irregular allotment.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_10', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_10')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 text-xs font-semibold text-white hover:bg-teal-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.10</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-sky-700">
                      <span>CH3.11 · Public Only</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Listing &amp; Bank Account
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Sec. 40 prior listing permission, refusal refund consequences, and separate scheduled bank account lock.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_11', ledger);
                    return reason ? (
                      <div className="mt-4 space-y-1.5">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="w-full inline-flex min-h-[36px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-3 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="w-full text-[11px] font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_11')}
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-3 text-xs font-semibold text-white hover:bg-sky-800"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.11</span>
                      </button>
                    );
                  })()}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-violet-700">
                      <span>CH3.12 · Both</span>
                      <span>3 Scenarios</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Demat Bridge &amp; PAS-6
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Rule 9A unlisted public demat, small-company threshold test, 60-day PAS-6 deadline, and Sec. 29 public offers.
                    </p>
                  </div>
                  {onOpenChapter3 && (
                    <button
                      type="button"
                      onClick={() => onOpenChapter3('ch3_12')}
                      className="mt-4 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg bg-violet-700 px-3 text-xs font-semibold text-white hover:bg-violet-800"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Launch CH3.12</span>
                    </button>
                  )}
                </div>

                <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-5 shadow-xs flex flex-col justify-between md:col-span-2 lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-800">
                      <span>CH3.13 · CAPSTONE · Public Only</span>
                      <span>10 Stages · 5 Objections</span>
                    </div>
                    <h4 className="mt-1.5 font-editorial text-lg font-semibold text-[#0F2942]">
                      Capstone: The ₹50 Crore Raise
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      Full Chapter III integration: route choice (180-investor PP vs. RHP public offer vs. rights), resolutions, offer documents, ROC/MGT-14/PAS-3/PAS-4 filings, Sec. 40 listing &amp; escrow, Sec. 30/33/39 gates, 5 shadow objections, and VERIFY re-audit.
                    </p>
                  </div>
                  {onOpenChapter3 && (() => {
                    const reason = getChapter3LockReason('ch3_13', ledger);
                    return reason ? (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled
                          title={reason}
                          className="inline-flex min-h-[38px] cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-slate-200 px-4 text-xs font-semibold text-slate-500"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Public Only — Convert first</span>
                        </button>
                        {onOpenConversion && (
                          <button
                            type="button"
                            onClick={onOpenConversion}
                            className="text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
                          >
                            Go to Convert to Public →
                          </button>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenChapter3('ch3_13')}
                        className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-4 text-xs font-semibold text-white hover:bg-amber-700"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Launch CH3.13 Capstone</span>
                      </button>
                    );
                  })()}
                </div>
              </div>
            </section>

            {renderDeptSection(
              'd2',
              'Department 2: Share Capital & Securities',
              '5 assignments (5 CM + 5 BM = 10 paths) · Sec. 42, Bonus, Rights, Buyback, RPT',
              DEPARTMENT_2_ASSIGNMENTS
            )}

            {/* Ch IV — Share Capital Gaps (below Department 2) */}
            {onOpenCh4 && (
              <section className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Library className="w-5 h-5 text-amber-600" aria-hidden="true" />
                      <span>Ch IV — Share Capital Gaps</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {CH4_SCENARIOS.length} workbenches ({CH4_TOTAL_DECISIONS} balanced 4-option decisions) · Sec. 43, 52, 53, 55, 56–59, 66 &amp; 67 · {CH4_VERIFY_ITEMS.length} VERIFY items
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCh4()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Ch IV Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {CH4_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onOpenCh4(sc.id)}
                      className="group text-left rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-amber-700">
                          <span>{sc.code}</span>
                          <span>{sc.decisions.length} decisions · {sc.estimatedMinutes}m</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
                          {sc.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {sc.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                        <span>Launch {sc.code}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Ch IV — Share Capital (Section-Wise) — directly below Ch IV Gaps lab (SC1–SC7) */}
            {onOpenCh4SecWise && (
              <section
                data-testid="home-ch4-secwise-section"
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Library className="w-5 h-5 text-sky-700" aria-hidden="true" />
                      <span>Ch IV — Share Capital (Section-Wise)</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {CH4_SECTION_CATALOGUE.length} separate dual-role workbenches (CM + BM with handoff check · {CH4_SECWISE_TOTAL_CORE_DECISIONS} core decisions) · Sec. 46, 47, 61, 62(1)(b), 62(1)(c), 64 &amp; 72 · {SECWISE_VERIFY_ITEMS.length} VERIFY items · Teaching-only
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCh4SecWise()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Section-Wise Index</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {CH4_SECTION_CATALOGUE.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onOpenCh4SecWise(entry.id)}
                      className="group text-left rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-sky-700">
                          <span>{entry.section}</span>
                          <span>{entry.role}</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Ch. {entry.chapter} · Dual-role handoff · Teaching-only
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                        <span>Open {entry.section}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Private-Company Sections (18 dual-role modules: Sec. 9, 15, 17, 44, 45, 49–51, 65, 75, 81, 83, 84, 86, 91, 95, 116, 119, 120, 122) */}
            {onOpenPvtSections && (
              <section
                data-testid="home-pvt-sections-section"
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Library className="w-5 h-5 text-indigo-700" aria-hidden="true" />
                      <span>Private-Company Sections (Ch I–X)</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {PVT_SECTIONS_CATALOGUE.length} dual-role modules (CM + BM with planted handoff errors · {PVT_SECTIONS_TOTAL_CORE_DECISIONS} core decisions) · Ch I–II, IV, V–VI, VII–VIII &amp; IX–X (incl. Sec. 3A, 5, OPC, 56(2), 69–70, Rule 2(1)(c), 78–80, 94–146) · {PVT_SECTIONS_VERIFY_ITEMS.length} VERIFY items · Teaching-only
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPvtSections()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Private-Company Index</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {PVT_SECTIONS_CATALOGUE.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onOpenPvtSections(entry.id)}
                      className="group text-left rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-indigo-700">
                          <span>{entry.section}</span>
                          <span>{entry.role}</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Ch. {entry.chapter} · Dual-role handoff · Teaching-only
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                        <span>Open {entry.section}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Statutory Instrument Updates — POSH, Maternity Benefit & CSR */}
            {onOpenInstruments && (
              <section
                data-testid="home-instruments-section"
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                      <span>Statutory Updates — POSH, Maternity Benefit &amp; CSR</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {INSTRUMENTS_CATALOGUE.length} dual-role instrument modules (CM + BM with planted handoff errors · {INSTRUMENTS_TOTAL_CORE_DECISIONS} core decisions) · Rule 8(5)(x), Rule 8(5)(xiii) &amp; Sec. 135 CSR Rules · {INSTRUMENTS_VERIFY_ITEMS.length} VERIFY items · Teaching-only
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenInstruments()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Instrument Updates</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {INSTRUMENTS_CATALOGUE.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onOpenInstruments(entry.id)}
                      className="group text-left rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-emerald-700">
                          <span>{entry.section}</span>
                          <span>{entry.role}</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Board’s Report &amp; Rules · Dual-role handoff · Teaching-only
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                        <span>Open {entry.section}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}
            </>
            )}

            {/* LLP Act, 2008 Chapter — Designated Partner (DP) as board role */}
            {hubTab === 'llp_foreign' && onOpenLlpAct && (
              <section
                data-testid="home-llp-act-section"
                className="space-y-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-amber-700" aria-hidden="true" />
                      <span>LLP Act, 2008 Chapter (CM + Designated Partner)</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {LLP_CATALOGUE.length} dual-role modules using Designated Partner (DP) as the board role ({LLP_TOTAL_CORE_DECISIONS} core decisions) · FiLLiP, Form 3, Form 4, Form 8, Form 11, Form 18 &amp; Form 24 · {LLP_VERIFY_ITEMS.length} VERIFY items · Teaching-only
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLlpAct()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open LLP Act Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {LLP_CATALOGUE.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onOpenLlpAct(entry.id)}
                      className="group text-left rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-amber-700">
                          <span>{entry.section}</span>
                          <span>{entry.role}</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Designated Partner (DP) review · Dual-role handoff · Teaching-only
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                        <span>Open {entry.section}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Ch V–VIII — Deposits, Charges, Registers, SBO, Annual Return, Dividend (below Ch IV) */}
            {hubTab === 'private' && onOpenCh5to8 && (
              <section className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Gavel className="w-5 h-5 text-amber-600" aria-hidden="true" />
                      <span>Ch V–VIII — Deposits, Charges, Registers, SBO, Annual Return, Dividend</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {CH5TO8_SCENARIOS.length} workbenches ({CH5TO8_TOTAL_DECISIONS} balanced 4-option decisions) · Sec. 76, 85/87, 88–89, 90, 92/121 &amp; Rule 3 · {CH5TO8_VERIFY_ITEMS.length} VERIFY items
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCh5to8('hub')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Ch V–VIII Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {CH5TO8_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onOpenCh5to8(sc.code)}
                      className="group text-left rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-2.5"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-amber-700">
                          <span>{sc.code}</span>
                          <span>{sc.decisions.length} decisions · {sc.estimatedMinutes}m</span>
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
                          {sc.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {sc.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                        <span>Launch {sc.code}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Ch IX & X — Accounts & Audit (below Ch V–VIII) */}
            {hubTab === 'private' && onOpenCh9Ch10 && (
              <section className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-amber-600" aria-hidden="true" />
                      <span>Ch IX &amp; X — Accounts &amp; Audit</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {CH9_SCENARIOS.length + CH10_SCENARIOS.length} workbenches ({CH9_TOTAL_DECISIONS + CH10_TOTAL_DECISIONS} balanced 4-option decisions) · Sec. 128–138 &amp; 140–148 · {CH9_CH10_VERIFY_ITEMS.length} VERIFY items
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCh9Ch10('ch9')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Ch IX &amp; X Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => onOpenCh9Ch10('ch9')}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-700">
                        <span>CH IX · 4 WORKBENCHES (AA1–AA4)</span>
                        <span>{CH9_TOTAL_DECISIONS} Decisions</span>
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        Accounts of Companies (Sec. 128–138)
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Books &amp; Rule 3 audit trail, Sec. 129–132 re-opening &amp; NFRA, Board’s Report &amp; 21-day dispatch, and dynamic Sec. 138 internal audit thresholds.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                      <span>Launch Ch IX</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCh9Ch10('ch10')}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-emerald-700">
                        <span>CH X · 4 WORKBENCHES (AA5–AA8)</span>
                        <span>{CH10_TOTAL_DECISIONS} Decisions · ADT-4 Link</span>
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        Audit &amp; Auditors (Sec. 140–148)
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Sec. 140(1) ADT-2 removal, Sec. 141 eligibility &amp; 20-company cap, Sec. 143(12) fraud reporting (linked to ADT-4), prohibited services, penalties &amp; cost audit.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                      <span>Launch Ch X</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </section>
            )}

            {/* Ch XXII — Foreign Companies (below Ch IX–X) */}
            {hubTab === 'llp_foreign' && onOpenCh22 && (
              <section className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                      <Globe className="w-5 h-5 text-sky-700" aria-hidden="true" />
                      <span>Ch XXII — Foreign Companies</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      2 workbenches (FC1–FC6 · {CH22_TOTAL_DECISIONS} balanced 4-option decisions) · Sec. 379–393A &amp; Rule 2 · Teaching only · {CH22_VERIFY_ITEMS.length} VERIFY items
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCh22('registration')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline cursor-pointer"
                  >
                    <span>Open Ch XXII Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => onOpenCh22('registration')}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-sky-700">
                        <span>REGISTRATION (FC1–FC3)</span>
                        <span>{CH22_REGISTRATION_DECISIONS} Decisions · Teaching</span>
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        Registration &amp; Place of Business (Sec. 379–385)
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Foreign company definition, 50% Indian shareholding Rule 2, Form FC-1 30-day registration, Sec. 381 accounts, name display &amp; Form FC-4 annual return.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                      <span>Launch Registration</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenCh22('compliance')}
                    className="group text-left rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0F2942]/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-emerald-700">
                        <span>COMPLIANCE (FC4–FC6)</span>
                        <span>{CH22_COMPLIANCE_DECISIONS} Decisions · Teaching</span>
                      </div>
                      <h4 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        Accounts, Audit &amp; Penalties (Sec. 386–393A)
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Form FC-3 financial statements, Sec. 141 qualified audit, office display of BS/P&amp;L, Act applicability, Sec. 392 penalties &amp; Sec. 393 CG exemption powers.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                      <span>Launch Compliance</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </section>
            )}

            {hubTab === 'private' && renderDeptSection(
              'd3',
              'Department 3: Debentures, Deposits & Charges',
              '5 assignments (5 CM + 5 BM = 10 paths) · CHG-1/4/9, Sec. 180(1)(c) 2×, DRR 10%, DRRA 20%',
              DEPARTMENT_3_ASSIGNMENTS
            )}

            {hubTab === 'private' && renderDeptSection(
              'd4',
              'Department 4: Dividend, Accounts & Directors',
              '3 assignments (3 CM + 3 BM = 6 paths) · Sec. 123–127, 128–148, 164(2)/166/168',
              DEPARTMENT_4_ASSIGNMENTS
            )}

            {hubTab === 'ca_final' && renderDeptSection(
              'd6',
              'Department 6: Loans, RPTs, Schemes & Insolvency',
              '4 assignments (4 CM + 4 BM = 8 paths) · Sec. 185–188, 230–233, 241–245, 271/326',
              DEPARTMENT_6_ASSIGNMENTS
            )}

            {/* Dept 5 — Shadow Meeting Room Library */}
            {hubTab === 'private' && (
            <section className="space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F2942] flex items-center gap-2">
                    <Scale className="w-5 h-5 text-amber-600" aria-hidden="true" />
                    <span>Department 5: Meetings &amp; Governance (Shadow Meeting Room)</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {MEETING_SCENARIOS.length} core + 3 AGM + 2 Tribunal + 3 EGM + 3 Notice + 3 Quorum + 3 Proxies + 2 Sec. 106 + 3 Voting scenarios + {MEETING_CATALOGUE.length}-type catalogue
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenShadowRoom()}
                    className="text-xs font-semibold text-amber-700 hover:text-[#0F2942] cursor-pointer whitespace-nowrap"
                  >
                    Open Shadow Room →
                  </button>
                  {onOpenCommitteeRoom && (
                    <button
                      type="button"
                      onClick={() => onOpenCommitteeRoom()}
                      className="text-xs font-semibold text-emerald-700 hover:text-[#0F2942] cursor-pointer whitespace-nowrap"
                    >
                      Open Committee Workbench →
                    </button>
                  )}
                </div>
              </div>

              {/* 3-Tab Department 5 Switcher */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2.5">
                {[
                  { id: 'case_studies' as const, label: `Case Studies (${MEETING_SCENARIOS.length})` },
                  { id: 'section_labs' as const, label: 'Section Labs (M5.1–M5.26)' },
                  { id: 'committee_meetings' as const, label: `Committee Meetings (${COMMITTEE_SCENARIOS.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDept5Tab(tab.id)}
                    className={`min-h-[34px] rounded-lg px-3.5 text-xs font-semibold transition cursor-pointer ${
                      dept5Tab === tab.id
                        ? 'bg-[#0F2942] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {dept5Tab === 'case_studies' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MEETING_SCENARIOS.map((sc) => {
                  const st = getScenarioStatus(sc.id);
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onOpenShadowRoom(sc.id)}
                      className={`group text-left rounded-xl border p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-all cursor-pointer ${
                        sc.isTrapScenario
                          ? 'bg-amber-50/60 border-amber-300 hover:border-amber-500'
                          : 'bg-white border-slate-200 hover:border-[#0F2942]/40'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono">
                          <span className="font-semibold text-amber-700">{sc.code}</span>
                          {st.done ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Passed</span>
                            </span>
                          ) : sc.isTrapScenario ? (
                            <span className="text-rose-700 font-semibold">EXAM TRAP</span>
                          ) : (
                            <span className="text-slate-400">{sc.attendees.length} silhouettes</span>
                          )}
                        </div>
                        <h4 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                          {sc.title}
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-slate-500">
                          {st.label ?? formatDisplayDate(sc.eventDate)}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                          <span>Enter Room</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
              )}

              {dept5Tab === 'committee_meetings' && (
                <div className="space-y-4">
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
                    <strong>Committee Governance Track (S1–S6):</strong> Extends Dept 5 with Companies Act committees (Sec. 177 AC, Sec. 178 NRC/SRC, Sec. 135 CSR) and SEBI (LODR) Reg. 18–21 overlays for listed entities. Reuses M5.22–M5.24 without duplicating their content.
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {COMMITTEE_SCENARIOS.map((sc) => {
                      const cat = COMMITTEE_CATALOGUE_BY_ID[sc.committeeTypeId];
                      const isExpanded = expandedExplainerId === sc.id;
                      const done = passedMeetingIds.has(sc.id);
                      const app = resolveCommitteeApplicability(
                        committeeTypeIdToShortCode(sc.committeeTypeId),
                        ledger
                      );
                      return (
                        <div
                          key={sc.id}
                          className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                            app.applicable
                              ? 'bg-white border-emerald-300 hover:shadow-md'
                              : 'bg-slate-50 border-slate-200 hover:border-amber-400'
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                              <span className="font-bold text-amber-700">{sc.code}</span>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                    cat.status === 'VERIFIED'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {cat.status}
                                </span>
                                {done ? (
                                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    Passed
                                  </span>
                                ) : app.applicable ? (
                                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                    Playable
                                  </span>
                                ) : (
                                  <span
                                    title={app.reason}
                                    className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                                  >
                                    Not applicable
                                  </span>
                                )}
                              </div>
                            </div>
                            <h4 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                              {sc.title}
                            </h4>
                            <p className="text-xs text-slate-600">{app.reason}</p>
                            <p className="text-[11px] font-mono text-slate-500">
                              {cat.governingSection} · {sc.linkedModuleRefs.moduleCode}
                            </p>

                            {!app.applicable && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedExplainerId(isExpanded ? null : sc.id)
                                }
                                className="text-[11px] font-semibold text-amber-700 hover:underline cursor-pointer"
                              >
                                {isExpanded
                                  ? 'Hide threshold explainer ▲'
                                  : 'What would unlock this? ▼'}
                              </button>
                            )}

                            {isExpanded && (
                              <div className="space-y-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] text-amber-950">
                                {app.thresholdGap && (
                                  <p className="font-mono font-semibold text-amber-900">
                                    Gap — {app.thresholdGap.metric}: {app.thresholdGap.current} / {app.thresholdGap.required}
                                  </p>
                                )}
                                <ul className="list-disc space-y-1 pl-4">
                                  {sc.aaravExplainer.map((line, i) => (
                                    <li key={i}>{line}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                            <span className="font-mono text-[11px] text-slate-500">
                              {ledger.identity.listed
                                ? 'Listed Public'
                                : ledger.identity.type === 'Public'
                                  ? 'Unlisted Public'
                                  : 'Private Co.'}
                            </span>
                            <button
                              type="button"
                              disabled={!app.applicable}
                              title={app.applicable ? undefined : app.reason}
                              onClick={() =>
                                onOpenCommitteeRoom
                                  ? onOpenCommitteeRoom(sc.id)
                                  : onOpenShadowRoom(sc.id)
                              }
                              className={`inline-flex items-center gap-1 font-semibold ${
                                app.applicable
                                  ? 'text-[#0F2942] hover:text-amber-700 cursor-pointer'
                                  : 'text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              <span>{app.applicable ? 'Play' : 'Locked'}</span>
                              {app.applicable ? (
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {dept5Tab === 'section_labs' && (
              <div className="space-y-4">
              {/* MODULE CR1 — Debenture Holders' Meeting (Sec. 71 & Rule 18 SCD Rules, 2014) */}
              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE CR1 — SEC. 71 &amp; RULE 18(4): DEBENTURE HOLDERS’ MEETING (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                    5/5 Flags VERIFIED (incl. negative quorum verification)
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {CR1_DEBENTURE_MEETING_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() =>
                          onOpenDebentureRoom
                            ? onOpenDebentureRoom(sc.id)
                            : onOpenShadowRoom(sc.id)
                        }
                        className="group text-left rounded-xl border border-amber-300 bg-amber-50/40 p-5 flex flex-col justify-between gap-4 hover:shadow-md hover:border-amber-500 transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-amber-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-rose-700 font-semibold">Trust Deed Trap</span>
                            )}
                          </div>
                          <h4 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h4>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>
                        <div className="pt-3 border-t border-amber-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open CR1</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* MODULE CR2 — Sec. 230 Creditors' Meeting (Compromise / Arrangement) */}
              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE CR2 — SEC. 230: CREDITORS’ MEETING (4 SCENARIOS + 92% BONUS)
                  </h4>
                  <span className="text-[11px] font-mono text-amber-700 font-semibold">
                    6/7 VERIFIED · Notice 21d VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {CR2_SEC230_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() =>
                          onOpenSec230Room
                            ? onOpenSec230Room(sc.id)
                            : onOpenShadowRoom(sc.id)
                        }
                        className="group text-left rounded-xl border border-sky-200 bg-sky-50/40 p-4 flex flex-col justify-between gap-3 hover:shadow-md hover:border-sky-400 transition-all cursor-pointer"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-sky-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-sky-700 font-semibold">CAA-2</span>
                            )}
                          </div>
                          <h4 className="font-editorial text-sm font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h4>
                          <p className="text-[11px] text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>
                        <div className="pt-2 border-t border-sky-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[10px] text-slate-500">
                            {sc.ncltOrderRef}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* MODULE CR3 — Sec. 354 Winding Up Creditors'/Contributories' Meeting */}
              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE CR3 — SEC. 354: WINDING UP MEETINGS (3 SCENARIOS · RULES 44–47)
                  </h4>
                  <span className="text-[11px] font-mono text-amber-700 font-semibold">
                    4/5 VERIFIED · Rule 46/47 VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {CR3_SEC354_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() =>
                          onOpenSec354Room
                            ? onOpenSec354Room(sc.id)
                            : onOpenShadowRoom(sc.id)
                        }
                        className="group text-left rounded-xl border border-purple-200 bg-purple-50/40 p-4 flex flex-col justify-between gap-3 hover:shadow-md hover:border-purple-400 transition-all cursor-pointer"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-purple-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-purple-700 font-semibold">Sec. 354</span>
                            )}
                          </div>
                          <h4 className="font-editorial text-sm font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h4>
                          <p className="text-[11px] text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>
                        <div className="pt-2 border-t border-purple-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[10px] text-slate-500">
                            {sc.ncltOrderRef}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.1 — SECTION 96: ANNUAL GENERAL MEETING (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                    3/3 Rules VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC96_AGM_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-sky-200 bg-sky-50/40 p-5 flex flex-col justify-between gap-4 hover:border-sky-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-sky-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">AGM</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-sky-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open AGM</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.2 — SECTIONS 97 &amp; 98: TRIBUNAL-CALLED GMs (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-amber-700 font-semibold">
                    Sec. 97/98 VERIFIED · Rule 63 VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC97_TRIBUNAL_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-purple-200 bg-purple-50/40 p-5 flex flex-col justify-between gap-4 hover:border-purple-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-purple-800">
                              {sc.code} · {sc.ncltOrderRef}
                            </span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-purple-700">{sc.tribunalOrder?.section}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-purple-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Tribunal Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.3 — SECTION 100: EGM &amp; REQUISITIONISTS (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-amber-700 font-semibold">
                    Sec. 100(2)/(4) VERIFIED · Rule 17(2) VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC100_EGM_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 flex flex-col justify-between gap-4 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-emerald-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open EGM Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.4 — SECTIONS 101 &amp; 102: NOTICE &amp; EXPLANATORY STATEMENT (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                    Sec. 101 Proviso (95%) · Sec. 102 · Rule 13 VERIFIED*
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC101_NOTICE_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-amber-200 bg-amber-50/40 p-5 flex flex-col justify-between gap-4 hover:border-amber-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-amber-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-amber-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Notice Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.5 — SECTIONS 103 &amp; 104: QUORUM &amp; CHAIRMAN (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-sky-700 font-semibold">
                    Sec. 103(2) Pvt 2 &amp; Sec. 104(2) VERIFIED · Proviso VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC103_QUORUM_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-indigo-200 bg-indigo-50/40 p-5 flex flex-col justify-between gap-4 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-indigo-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-indigo-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Quorum Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.6 — SECTION 105: PROXIES &amp; FORM MGT-11 (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-rose-700 font-semibold">
                    Sec. 105(1) Proviso &amp; Rule 19(1) 48-hr VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC105_PROXIES_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-rose-200 bg-rose-50/40 p-5 flex flex-col justify-between gap-4 hover:border-rose-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-rose-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-rose-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Proxy Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.7 — SECTION 106: RESTRICTION ON VOTING RIGHTS (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-teal-700 font-semibold">
                    Sec. 106(1) VERIFIED · Sec. 106(2) Lien VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC106_VOTING_RIGHTS_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-teal-200 bg-teal-50/40 p-5 flex flex-col justify-between gap-4 hover:border-teal-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-teal-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-teal-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Sec. 106 Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.8 — SECTIONS 107, 108 &amp; 109: SHOW OF HANDS, E-VOTING &amp; POLL (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-cyan-700 font-semibold">
                    Sec. 109 &amp; Rule 20 VERIFIED · Sec. 108 VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC107_VOTING_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-cyan-200 bg-cyan-50/40 p-5 flex flex-col justify-between gap-4 hover:border-cyan-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-cyan-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-cyan-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Voting Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.9 — SECTION 110: POSTAL BALLOT &amp; 30-PERSON QUORUM (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-indigo-700 font-semibold">
                    Sec. 110(1) Proviso &amp; Rule 22 VERIFIED · Rule 22(2) VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC110_POSTAL_BALLOT_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const totalRep = sc.attendees
                      .filter((a) => a.countsForQuorum)
                      .reduce((acc, a) => acc + (a.representedCount ?? 1), 0);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-indigo-200 bg-indigo-50/40 p-5 flex flex-col justify-between gap-4 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-indigo-800">
                              {sc.code} · {totalRep} Quorum People
                            </span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-indigo-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Postal Ballot</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.10 — SECTIONS 114 &amp; 115: RESOLUTIONS &amp; SPECIAL NOTICE (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-fuchsia-700 font-semibold">
                    Sec. 114(2) VERIFIED · Sec. 115 VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC114_RESOLUTIONS_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-fuchsia-200 bg-fuchsia-50/40 p-5 flex flex-col justify-between gap-4 hover:border-fuchsia-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-fuchsia-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel.replace(/_/g, ' ')}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-fuchsia-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Resolution Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.11 — SECTION 117: FILING OF RESOLUTIONS (MGT-14) (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-lime-700 font-semibold">
                    Sec. 117 &amp; Rule 22 VERIFIED · Sec. 179(3) VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC117_FILINGS_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-lime-200 bg-lime-50/40 p-5 flex flex-col justify-between gap-4 hover:border-lime-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-lime-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.mgt14Filing?.required ? 'MGT-14 Required' : 'MGT-14 Exempt'}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-lime-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Filing Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.12 — SECTION 118: MINUTES OF GENERAL MEETING (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-orange-700 font-semibold">
                    Sec. 118(1) &amp; ICSI SS-2 VERIFIED · Rule 25 VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC118_MINUTES_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-orange-200 bg-orange-50/40 p-5 flex flex-col justify-between gap-4 hover:border-orange-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-orange-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {sc.minutesAudit?.preparedDaysDefault ?? 30}d Prep
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-orange-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Minutes Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.13 — SECTION 48: CLASS MEETINGS (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-pink-700 font-semibold">
                    Sec. 48 VERIFIED · Rule 48 &amp; Proviso VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC48_CLASS_MEETINGS_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-pink-200 bg-pink-50/40 p-5 flex flex-col justify-between gap-4 hover:border-pink-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-pink-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {sc.classMeetingAudit?.classId ?? 'Class Meeting'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-pink-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Class Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.14 — SECTIONS 111, 112 &amp; 113: MEMBERS’ RIGHTS &amp; REPRESENTATION (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-cyan-700 font-semibold">
                    Sec. 111 VERIFY · Sec. 112 &amp; 113 VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC111_REPRESENTATION_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const primaryRep = sc.corporateRepresentatives?.[0];
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-cyan-200 bg-cyan-50/40 p-5 flex flex-col justify-between gap-4 hover:border-cyan-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-cyan-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {primaryRep?.authType ?? sc.meetingKindLabel}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-cyan-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Room</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.15 — SECTION 173: BOARD FREQUENCY, FIRST MEETING &amp; 120-DAY GAP (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-lime-700 font-semibold">
                    Sec. 173(1) &amp; 173(5) VERIFIED · Start-up Exemption VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC173_FREQUENCY_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-lime-200 bg-lime-50/40 p-5 flex flex-col justify-between gap-4 hover:border-lime-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-lime-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{sc.meetingKindLabel}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-lime-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Calendar</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.16 — SECTION 173(3): BOARD NOTICE &amp; SHORTER NOTICE (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-sky-700 font-semibold">
                    Sec. 173(3) Provisos &amp; Revised SS-1 VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC173_NOTICE_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const bn = sc.boardNoticeAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-sky-200 bg-sky-50/40 p-5 flex flex-col justify-between gap-4 hover:border-sky-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-sky-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {bn ? `${bn.noticeDays}d · ${bn.idPresent ? 'ID Present' : 'ID Absent'}` : 'Board'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-sky-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Review Notice</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.17 — SECTION 174: BOARD QUORUM &amp; ADJOURNMENT (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-rose-700 font-semibold">
                    Sec. 174(1)–(4) VERIFIED · Repeat-Failure Quorum VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC174_QUORUM_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const bq = sc.boardQuorumAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-rose-200 bg-rose-50/40 p-5 flex flex-col justify-between gap-4 hover:border-rose-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-rose-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {bq && bq.interestedDirectorsCount > 0
                                  ? `${bq.interestedDirectorsCount}/${bq.totalDirectors} Interested`
                                  : bq?.holidayDate
                                    ? 'Holiday Shift'
                                    : 'No Quorum'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-rose-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Quorum</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.18 — SECTION 175: RESOLUTION BY CIRCULATION (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-teal-700 font-semibold">
                    Sec. 175 Proviso &amp; Rule 5 VERIFIED · Rule 8 List VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC175_CIRCULATION_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const ca = sc.circulationAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-teal-200 bg-teal-50/40 p-5 flex flex-col justify-between gap-4 hover:border-teal-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-teal-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {ca?.oneThirdDemand
                                  ? '1/3 Demand'
                                  : ca?.prohibitedItem
                                    ? 'Sec. 179(3)(d)'
                                    : 'Valid Circulation'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-teal-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Circulation</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.19 — SECTION 179(3) + RULE 8: POWERS AT MEETING ONLY (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-rose-700 font-semibold">
                    Sec. 179(3) &amp; GSR 464(E) VERIFIED · Rule 8 List VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC179_POWERS_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const bp = sc.boardPowersAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-rose-200 bg-rose-50/40 p-5 flex flex-col justify-between gap-4 hover:border-rose-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-rose-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {bp?.kind === 'mgt14_private_trap'
                                  ? 'MGT-14 Trap'
                                  : bp?.kind === 'financials_board_report'
                                    ? 'Sec. 179(3)(g)'
                                    : 'Sec. 179(3)(c)–(e)'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-rose-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Powers</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.20 — SECTION 180: RESTRICTIONS ON BOARD POWERS (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-indigo-700 font-semibold">
                    Sec. 180(1)(c), 180(2), 180(5) &amp; GSR 464(E) VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC180_RESTRICTIONS_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const s180 = sc.sec180Audit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-indigo-200 bg-indigo-50/40 p-5 flex flex-col justify-between gap-4 hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-indigo-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {s180?.kind === 'private_exemption'
                                  ? 'Pvt. Co. Exempt'
                                  : s180?.kind === 'excess_borrowing_180_5'
                                    ? 'Sec. 180(5)'
                                    : 'Public SR Cap'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-indigo-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Sec. 180</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.21 — SECTION 184: DIRECTOR INTEREST &amp; RECUSAL (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-red-700 font-semibold">
                    Sec. 184(1), 184(2), Pvt. Co. Exception &amp; MBP-1 VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC184_INTEREST_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const s184 = sc.sec184Audit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-red-200 bg-red-50/40 p-5 flex flex-col justify-between gap-4 hover:border-red-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-red-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {s184?.kind === 'standing_mbp1'
                                  ? 'Form MBP-1'
                                  : s184?.kind === 'public_recusal'
                                    ? 'Public Recusal'
                                    : 'Pvt. Co. Exception'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-red-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open Sec. 184</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.22 — SECTION 177: AUDIT COMMITTEE (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-cyan-700 font-semibold">
                    Sec. 177 Composition Only · LODR Reg. 18(2) Listed · SS-1/ToR Unlisted
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SEC177_AC_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const ac = sc.auditCommitteeAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-cyan-200 bg-cyan-50/40 p-5 flex flex-col justify-between gap-4 hover:border-cyan-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-cyan-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {ac?.kind === 'applicability_check'
                                  ? 'Rule 6 Check'
                                  : ac?.kind === 'meeting_frequency'
                                    ? '200d Gap Breach'
                                    : 'RPT Approval'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-cyan-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open AC</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.23 — SECTION 178: NRC &amp; SRC (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-violet-700 font-semibold">
                    Sec. 178(1), 178(5) &amp; Rule 6 Thresholds VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC178_NRC_SRC_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const ns = sc.nrcSrcAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-violet-200 bg-violet-50/40 p-5 flex flex-col justify-between gap-4 hover:border-violet-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-violet-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">{ns?.committee}</span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-violet-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open {ns?.committee}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.24 — SECTION 135: CSR COMMITTEE (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                    Sec. 135(1) Thresholds &amp; Sec. 135(9) ₹50 Lakh VERIFIED
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC135_CSR_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const csr = sc.csrAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 flex flex-col justify-between gap-4 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-emerald-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {csr?.kind === 'sec_135_9_exemption' ? 'Sec. 135(9) Exempt' : 'Sec. 135(1)'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open CSR</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.25 — RULE 3 &amp; 4: VC BOARD MEETING (3 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-sky-700 font-semibold">
                    Sec. 173(2), Rule 3 &amp; Rule 4 Omitted VERIFIED · Rule 3(6) VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {RULE3_VC_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const vc = sc.vcAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-sky-200 bg-sky-50/40 p-5 flex flex-col justify-between gap-4 hover:border-sky-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-sky-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {vc?.kind === 'rule4_omitted_trap'
                                  ? 'Rule 4 Trap'
                                  : vc?.kind === 'recording_register_missing'
                                    ? 'Register Omitted'
                                    : 'Roll Call'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-sky-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open VC</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F2942] font-mono">
                    MODULE M5.26 — SECTION 118 + SS-1: BOARD MINUTES (2 SCENARIOS)
                  </h4>
                  <span className="text-[11px] font-mono text-amber-700 font-semibold">
                    Sec. 118 &amp; SS-1 Revised VERIFIED · 15d/30d Paras VERIFY
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SEC118_BOARD_MINUTES_SCENARIOS.map((sc) => {
                    const st = getScenarioStatus(sc.id);
                    const sm = sc.ss1MinutesAudit;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onOpenShadowRoom(sc.id)}
                        className="group text-left rounded-xl border border-amber-200 bg-amber-50/40 p-5 flex flex-col justify-between gap-4 hover:border-amber-500 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-amber-800">{sc.code}</span>
                            {st.done ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Passed</span>
                              </span>
                            ) : (
                              <span className="text-slate-500">
                                {sm?.kind === 'post_signing_insertion' ? 'Extra Page Trap' : '25-Day Delay'}
                              </span>
                            )}
                          </div>
                          <h5 className="font-editorial text-base font-semibold text-[#0F2942] leading-snug">
                            {sc.title}
                          </h5>
                          <p className="text-xs text-slate-600 line-clamp-2">{sc.subtitle}</p>
                        </div>

                        <div className="pt-3 border-t border-amber-200/70 flex items-center justify-between text-xs">
                          <span className="font-mono text-[11px] text-slate-500">
                            {st.label ?? formatDisplayDate(sc.eventDate)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942] group-hover:translate-x-0.5 transition-transform">
                            <span>Open SS-1</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              </div>
              )}
            </section>
            )}
          </div>
        )}
      </main>

      {showTrophyRoom && (
        <Suspense fallback={null}>
          <TrophyRoom open={showTrophyRoom} onClose={() => setShowTrophyRoom(false)} />
        </Suspense>
      )}
      <RulesScoringModal
        open={showRulesModal}
        initialTab="corp"
        onClose={() => setShowRulesModal(false)}
      />
    </div>
  );
};

export default CorporateAffairsHome;
