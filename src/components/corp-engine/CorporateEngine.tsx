import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, Compass, Lock, RotateCcw, Repeat, Database, LayoutDashboard, Trophy, Home, Landmark, Scale } from 'lucide-react';
import {
  InteractiveGuideOverlay,
  isGuideCompleted,
  resetGuideCompleted,
  type GuideStep,
} from '../InteractiveGuideOverlay';
import { RulesScoringModal } from '../RulesScoringModal';
import { useAuth } from '../../context/AuthContext';
import { formatInr } from '../../lib/plans';
import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  CorpRole,
  LedgerMutation,
} from '../../types/corp/companyLedger';
import { DEPARTMENT_1_ASSIGNMENTS } from '../../data/corp/department1';
import { DEPARTMENT_2_ASSIGNMENTS } from '../../data/corp/department2';
import { DEPARTMENT_3_ASSIGNMENTS } from '../../data/corp/department3';
import { DEPARTMENT_4_ASSIGNMENTS } from '../../data/corp/department4';
import { DEPARTMENT_6_ASSIGNMENTS } from '../../data/corp/department6';
import { MEETING_SCENARIOS } from '../../data/corp/meetingScenarios';
import { createDept2SeedLedger, createDept3SeedLedger } from '../../data/corp/ledgerSeed';
import { computeLedgerDiff, type LedgerDiffBatch } from './ledgerDiff';
import {
  applyLedgerMutation,
  getComplianceSummary,
  loadLedger,
  resetLedger,
  saveLedger,
} from './ledgerStorage';
import { RoleContextProvider, useCorpRole } from './RoleContext';
import { RoleSelector } from './RoleSelector';
import { CompanyDashboard } from './CompanyDashboard';
import { LedgerInspector } from './LedgerInspector';
import { StageFlow } from './StageFlow';
import {
  PVT_SECTIONS_CATALOGUE,
  PVT_SECTIONS_LAW_REFERENCES,
  PVT_SECTIONS_STORAGE_KEY,
  PVT_SECTIONS_TOTAL_CORE_DECISIONS,
  PVT_SECTIONS_VERIFY_ITEMS,
  getPvtSectionModule,
} from '../../data/corp/pvtSections';
import {
  INSTRUMENTS_CATALOGUE,
  INSTRUMENTS_LAW_REFERENCES,
  INSTRUMENTS_STORAGE_KEY,
  INSTRUMENTS_TOTAL_CORE_DECISIONS,
  INSTRUMENTS_VERIFY_ITEMS,
  getInstrumentModule,
} from '../../data/corp/instruments';
import {
  LLP_CATALOGUE,
  LLP_DP_RUBRIC_LABELS,
  LLP_LAW_REFERENCES,
  LLP_STORAGE_KEY,
  LLP_TEACHING_BANNER,
  LLP_TOTAL_CORE_DECISIONS,
  LLP_VERIFY_ITEMS,
  getLlpModule,
} from '../../data/corp/llp';
import type { Ch5to8TabId } from './ch5to8/Ch5to8Lab';
import { CorporateAffairsHome } from './CorporateAffairsHome';
import { evaluateCorporateBadges, getBadgeState } from '../../utils/badgeManager';
import { BADGES } from '../../data/badges';
import { FormDueModal } from '../filing-desk/FormDueModal';
import { useFilingTrigger } from '../../hooks/useFilingTrigger';
import type { ResolvedModuleTrigger } from '../../data/filing/moduleFilingTriggers';
import { LoadingCard } from './LoadingCard';
import { ReadingPreferencesControls } from '../ReadingPreferencesControls';
import {
  isConversionTriggerUnlocked,
  shouldPromptConversionModal,
} from './ConversionUnlockCascade';

const MeetingRoomWorkbench = lazy(() =>
  import('./MeetingRoomWorkbench').then((m) => ({ default: m.MeetingRoomWorkbench }))
);
const CommitteeMeetingWorkbench = lazy(() =>
  import('./CommitteeMeetingWorkbench').then((m) => ({ default: m.CommitteeMeetingWorkbench }))
);
const DebentureMeetingWorkbench = lazy(() =>
  import('./DebentureMeetingWorkbench').then((m) => ({ default: m.DebentureMeetingWorkbench }))
);
const Sec230CreditorsWorkbench = lazy(() =>
  import('./Sec230CreditorsWorkbench').then((m) => ({ default: m.Sec230CreditorsWorkbench }))
);
const Sec354WindingUpWorkbench = lazy(() =>
  import('./Sec354WindingUpWorkbench').then((m) => ({ default: m.Sec354WindingUpWorkbench }))
);
const Chapter3Lab = lazy(() =>
  import('./Chapter3Lab').then((m) => ({ default: m.Chapter3Lab }))
);
const Ch1Ch2Lab = lazy(() =>
  import('./ch1ch2/Ch1Ch2Lab').then((m) => ({ default: m.Ch1Ch2Lab }))
);
const Ch4Lab = lazy(() =>
  import('./ch4/Ch4Lab').then((m) => ({ default: m.Ch4Lab }))
);
const Ch4SectionWiseLab = lazy(() =>
  import('./secwise/Ch4SectionWiseLab').then((m) => ({ default: m.Ch4SectionWiseLab }))
);
const GenericSectionWiseLab = lazy(() =>
  import('./secwise/GenericSectionWiseLab').then((m) => ({ default: m.GenericSectionWiseLab }))
);
const Ch5to8Lab = lazy(() =>
  import('./ch5to8/Ch5to8Lab').then((m) => ({ default: m.Ch5to8Lab }))
);
const Ch9Ch10Lab = lazy(() =>
  import('./ch9ch10/Ch9Ch10Lab').then((m) => ({ default: m.Ch9Ch10Lab }))
);
const Ch22Lab = lazy(() =>
  import('./ch22/Ch22Lab').then((m) => ({ default: m.Ch22Lab }))
);
const PublicTrackLab = lazy(() =>
  import('./publicTrack/PublicTrackLab').then((m) => ({ default: m.PublicTrackLab }))
);
const TrophyRoom = lazy(() =>
  import('../TrophyRoom').then((m) => ({ default: m.TrophyRoom }))
);
const McaPortalDashboard = lazy(() =>
  import('../filing-desk/McaPortalDashboard').then((m) => ({ default: m.McaPortalDashboard }))
);
const Sec14ConversionWorkbench = lazy(() =>
  import('./Sec14ConversionWorkbench').then((m) => ({ default: m.Sec14ConversionWorkbench }))
);
const Ch11DirectorsLab = lazy(() =>
  import('./secwise/Ch11DirectorsLab').then((m) => ({ default: m.Ch11DirectorsLab }))
);
const Ch12BoardPowersLab = lazy(() =>
  import('./secwise/Ch12BoardPowersLab').then((m) => ({ default: m.Ch12BoardPowersLab }))
);
const Ch13RemunerationLab = lazy(() =>
  import('./secwise/Ch13RemunerationLab').then((m) => ({ default: m.Ch13RemunerationLab }))
);
const Ch14InvestigationLab = lazy(() =>
  import('./secwise/Ch14InvestigationLab').then((m) => ({ default: m.Ch14InvestigationLab }))
);
const Ch15MergersLab = lazy(() =>
  import('./secwise/Ch15MergersLab').then((m) => ({ default: m.Ch15MergersLab }))
);
const Ch16OppressionLab = lazy(() =>
  import('./secwise/Ch16OppressionLab').then((m) => ({ default: m.Ch16OppressionLab }))
);
const Ch17ValuersLab = lazy(() =>
  import('./secwise/Ch17ValuersLab').then((m) => ({ default: m.Ch17ValuersLab }))
);
const Ch18StrikeOffLab = lazy(() =>
  import('./secwise/Ch18StrikeOffLab').then((m) => ({ default: m.Ch18StrikeOffLab }))
);
const Ch19RepealedBridgeLab = lazy(() =>
  import('./secwise/Ch19RepealedBridgeLab').then((m) => ({ default: m.Ch19RepealedBridgeLab }))
);
const Ch20WindingUpLab = lazy(() =>
  import('./secwise/Ch20WindingUpLab').then((m) => ({ default: m.Ch20WindingUpLab }))
);
const Ch21ProducerLab = lazy(() =>
  import('./secwise/Ch21ProducerLab').then((m) => ({ default: m.Ch21ProducerLab }))
);
const Ch23GovtCompaniesLab = lazy(() =>
  import('./secwise/Ch23GovtCompaniesLab').then((m) => ({ default: m.Ch23GovtCompaniesLab }))
);
const Ch24RegOfficesLab = lazy(() =>
  import('./secwise/Ch24RegOfficesLab').then((m) => ({ default: m.Ch24RegOfficesLab }))
);
const Ch25StatisticsLab = lazy(() =>
  import('./secwise/Ch25StatisticsLab').then((m) => ({ default: m.Ch25StatisticsLab }))
);
const Ch26NidhisLab = lazy(() =>
  import('./secwise/Ch26NidhisLab').then((m) => ({ default: m.Ch26NidhisLab }))
);
const Ch27NcltLab = lazy(() =>
  import('./secwise/Ch27NcltLab').then((m) => ({ default: m.Ch27NcltLab }))
);
const Ch28SpecialCourtsLab = lazy(() =>
  import('./secwise/Ch28SpecialCourtsLab').then((m) => ({
    default: m.Ch28SpecialCourtsLab,
  }))
);
const Ch29MiscLab = lazy(() =>
  import('./secwise/Ch29MiscLab').then((m) => ({
    default: m.Ch29MiscLab,
  }))
);
const IbcCh1PrelimLab = lazy(() =>
  import('./secwise/IbcCh1PrelimLab').then((m) => ({
    default: m.IbcCh1PrelimLab,
  }))
);
const IbcCh2InitiationLab = lazy(() =>
  import('./secwise/IbcCh2InitiationLab').then((m) => ({
    default: m.IbcCh2InitiationLab,
  }))
);
const IbcCh3MoratoriumLab = lazy(() =>
  import('./secwise/IbcCh3MoratoriumLab').then((m) => ({
    default: m.IbcCh3MoratoriumLab,
  }))
);
const IbcCh4CocLab = lazy(() =>
  import('./secwise/IbcCh4CocLab').then((m) => ({
    default: m.IbcCh4CocLab,
  }))
);
const IbcCh5ResolutionPlanLab = lazy(() =>
  import('./secwise/IbcCh5ResolutionPlanLab').then((m) => ({
    default: m.IbcCh5ResolutionPlanLab,
  }))
);
const IbcCh6LiquidationLab = lazy(() =>
  import('./secwise/IbcCh6LiquidationLab').then((m) => ({
    default: m.IbcCh6LiquidationLab,
  }))
);
const IbcCh7PufeLab = lazy(() =>
  import('./secwise/IbcCh7PufeLab').then((m) => ({
    default: m.IbcCh7PufeLab,
  }))
);
const IbcCh8SpecialLab = lazy(() =>
  import('./secwise/IbcCh8SpecialLab').then((m) => ({
    default: m.IbcCh8SpecialLab,
  }))
);
const SebiCh1ActLab = lazy(() =>
  import('./secwise/SebiCh1ActLab').then((m) => ({
    default: m.SebiCh1ActLab,
  }))
);
const SebiCh2ScraLab = lazy(() =>
  import('./secwise/SebiCh2ScraLab').then((m) => ({
    default: m.SebiCh2ScraLab,
  }))
);
const SebiCh3LodrLab = lazy(() =>
  import('./secwise/SebiCh3LodrLab').then((m) => ({
    default: m.SebiCh3LodrLab,
  }))
);
const SebiCh4IcdrLab = lazy(() =>
  import('./secwise/SebiCh4IcdrLab').then((m) => ({
    default: m.SebiCh4IcdrLab,
  }))
);
const SebiCh5SastLab = lazy(() =>
  import('./secwise/SebiCh5SastLab').then((m) => ({
    default: m.SebiCh5SastLab,
  }))
);
const SebiCh6PitLab = lazy(() =>
  import('./secwise/SebiCh6PitLab').then((m) => ({
    default: m.SebiCh6PitLab,
  }))
);
const SebiCh7BuybackLab = lazy(() =>
  import('./secwise/SebiCh7BuybackLab').then((m) => ({
    default: m.SebiCh7BuybackLab,
  }))
);
const SebiCh8DelistingLab = lazy(() =>
  import('./secwise/SebiCh8DelistingLab').then((m) => ({
    default: m.SebiCh8DelistingLab,
  }))
);

interface CorporateEngineProps {
  onReturnHome?: () => void;
  returnLabel?: string;
  onLifecycleMilestone?: (payload: {
    role: CorpRole;
    completedCount: number;
    avgScore: number;
    passedCount: number;
  }) => void;
}

type ViewMode =
  | 'home'
  | 'dashboard'
  | 'assignment'
  | 'ledger'
  | 'ch1ch2'
  | 'ch4'
  | 'ch4_secwise'
  | 'pvt_sections'
  | 'instruments'
  | 'llp_act'
  | 'ch5to8'
  | 'ch9ch10'
  | 'ch22'
  | 'public_track'
  | 'ca_final_ch11'
  | 'ca_final_ch12'
  | 'ca_final_ch13'
  | 'ca_final_ch14'
  | 'ca_final_ch15'
  | 'ca_final_ch16'
  | 'ca_final_ch17'
  | 'ca_final_ch18'
  | 'ca_final_ch19'
  | 'ca_final_ch20'
  | 'ca_final_ch21'
  | 'ca_final_ch23'
  | 'ca_final_ch24'
  | 'ca_final_ch25'
  | 'ca_final_ch26'
  | 'ca_final_ch27'
  | 'ca_final_ch28'
  | 'ca_final_ch29'
  | 'ibc_ch1'
  | 'ibc_ch2'
  | 'ibc_ch3'
  | 'ibc_ch4'
  | 'ibc_ch5'
  | 'ibc_ch6'
  | 'ibc_ch7'
  | 'ibc_ch8'
  | 'sebi_ch1'
  | 'sebi_ch2'
  | 'sebi_ch3'
  | 'sebi_ch4'
  | 'sebi_ch5'
  | 'sebi_ch6'
  | 'sebi_ch7'
  | 'sebi_ch8'
  | 'chapter3'
  | 'mca_portal'
  | 'conversion';

const CorporateEngineShell: React.FC<{
  ledger: CompanyLedger;
  recentDiffs: LedgerDiffBatch[];
  activeDept: 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6';
  onChangeDept: (dept: 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6') => void;
  onLoadDept2Baseline: () => void;
  onLoadDept3Baseline: () => void;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onResetLedger: () => void;
  onReturnHome?: () => void;
  returnLabel?: string;
}> = ({
  ledger,
  recentDiffs,
  activeDept,
  onChangeDept,
  onLoadDept2Baseline,
  onLoadDept3Baseline,
  onCommitMutations,
  onResetLedger,
  onReturnHome,
  returnLabel,
}) => {
  const { currentRole, setCurrentRole, canSwitchRoleReplay, switchRoleReplay } = useCorpRole();
  const { hasFullModuleAccess, openPaymentModal } = useAuth();
  const hasFullLawAccess = hasFullModuleAccess('law');
  const requireFullLaw = (action: () => void) => {
    if (!hasFullLawAccess) {
      openPaymentModal('monthly-all-access', 'plans');
      return;
    }
    action();
  };
  const [view, setView] = useState<ViewMode>('home');
  const [activeAssignment, setActiveAssignment] =
    useState<CorpAssignmentDefinition | null>(null);
  const [pendingScenarioId, setPendingScenarioId] = useState<string | undefined>(undefined);
  const [pendingCommitteeScenarioId, setPendingCommitteeScenarioId] = useState<string | undefined>(undefined);
  const [pendingDebentureScenarioId, setPendingDebentureScenarioId] = useState<string | undefined>(undefined);
  const [pendingSec230ScenarioId, setPendingSec230ScenarioId] = useState<string | undefined>(undefined);
  const [pendingSec354ScenarioId, setPendingSec354ScenarioId] = useState<string | undefined>(undefined);
  const [pendingChapter3Track, setPendingChapter3Track] = useState<'pa1' | 'pa2' | 'ch3_3' | 'ch3_4' | 'ch3_5' | 'ch3_6' | 'ch3_7' | 'ch3_8' | 'ch3_9' | 'ch3_10' | 'ch3_11' | 'ch3_12' | 'ch3_13' | undefined>(undefined);
  const [pendingCh1Ch2Tab, setPendingCh1Ch2Tab] = useState<'ch1' | 'ch2'>('ch1');
  const [pendingCh4ScenarioId, setPendingCh4ScenarioId] = useState<string | undefined>(undefined);
  const [pendingCh4SecWiseId, setPendingCh4SecWiseId] = useState<string | undefined>(undefined);
  const [pendingPvtSectionId, setPendingPvtSectionId] = useState<string | undefined>(undefined);
  const [pendingInstrumentId, setPendingInstrumentId] = useState<string | undefined>(undefined);
  const [pendingLlpModuleId, setPendingLlpModuleId] = useState<string | undefined>(undefined);
  const [pendingCh5to8Tab, setPendingCh5to8Tab] = useState<Ch5to8TabId>('hub');
  const [pendingCh9Ch10Tab, setPendingCh9Ch10Tab] = useState<'ch9' | 'ch10'>('ch9');
  const [pendingCh22Tab, setPendingCh22Tab] = useState<'registration' | 'compliance'>('registration');
  const [pendingPublicModuleId, setPendingPublicModuleId] = useState<string | undefined>(undefined);
  const [pendingCh11ModuleId, setPendingCh11ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh12ModuleId, setPendingCh12ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh13ModuleId, setPendingCh13ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh14ModuleId, setPendingCh14ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh15ModuleId, setPendingCh15ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh16ModuleId, setPendingCh16ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh17ModuleId, setPendingCh17ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh18ModuleId, setPendingCh18ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh19ModuleId, setPendingCh19ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh20ModuleId, setPendingCh20ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh21ModuleId, setPendingCh21ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh23ModuleId, setPendingCh23ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh24ModuleId, setPendingCh24ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh25ModuleId, setPendingCh25ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh26ModuleId, setPendingCh26ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh27ModuleId, setPendingCh27ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh28ModuleId, setPendingCh28ModuleId] = useState<string | undefined>(undefined);
  const [pendingCh29ModuleId, setPendingCh29ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh1ModuleId, setPendingIbcCh1ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh2ModuleId, setPendingIbcCh2ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh3ModuleId, setPendingIbcCh3ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh4ModuleId, setPendingIbcCh4ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh5ModuleId, setPendingIbcCh5ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh6ModuleId, setPendingIbcCh6ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh7ModuleId, setPendingIbcCh7ModuleId] = useState<string | undefined>(undefined);
  const [pendingIbcCh8ModuleId, setPendingIbcCh8ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh1ModuleId, setPendingSebiCh1ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh2ModuleId, setPendingSebiCh2ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh3ModuleId, setPendingSebiCh3ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh4ModuleId, setPendingSebiCh4ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh5ModuleId, setPendingSebiCh5ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh6ModuleId, setPendingSebiCh6ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh7ModuleId, setPendingSebiCh7ModuleId] = useState<string | undefined>(undefined);
  const [pendingSebiCh8ModuleId, setPendingSebiCh8ModuleId] = useState<string | undefined>(undefined);
  const [dept5RoomMode, setDept5RoomMode] = useState<'meeting' | 'committee' | 'debenture' | 'sec230' | 'sec354'>('meeting');
  const [showTrophyRoom, setShowTrophyRoom] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showCorpGuide, setShowCorpGuide] = useState<boolean>(() => !isGuideCompleted('corp_private'));
  const [corpGuideRunKey, setCorpGuideRunKey] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pendingMcaFormId, setPendingMcaFormId] = useState<string | undefined>(undefined);

  const corpGuideSteps = useMemo<GuideStep[]>(
    () => [
      {
        id: 'corp-step-role',
        target: 'corp-role-toggle',
        title: '1. Dual Role — CM & BM',
        whereToClick: 'Notice the [CM / BM] role toggle in the top header.',
        whatToDo: 'Switch between Compliance Manager (CM) and Board Member (BM) perspectives for each Private Co. agenda item.',
        whatCanHappen: 'Some governance tasks require drafting filings as CM while approvals and fiduciary checks sit with the Board.',
        scoringImpact: 'Completing both perspectives unlocks dual-role Corporate Affairs trophies.',
      },
      {
        id: 'corp-step-agenda',
        target: 'corp-first-agenda',
        title: '2. Open First Compliance Agenda',
        whereToClick: 'Click [Enter Meeting Room] on the first Shadow Meeting scenario.',
        whatToDo: 'Begin your first Private Company governance simulation inside Department 5.',
        whatCanHappen: 'Exam-trap scenarios hide short notice, interested director, or quorum defects inside ordinary agendas.',
        scoringImpact: 'Correctly spotting statutory defects preserves your Compliance Score.',
        onEnter: () => {
          onChangeDept('d5');
          setDept5RoomMode('meeting');
        },
      },
      {
        id: 'corp-step-rules',
        target: 'corp-rule-check',
        title: '3. Check Companies Act 2013 Rules',
        whereToClick: 'Follow the stage progress pills across Notice, Quorum, Tabling, Voting, and Minutes.',
        whatToDo: 'Verify Companies Act, 2013 thresholds, notice timelines, quorum limits, and MCA V3 forms (MGT-14, PAS-3, CHG-1, AOC-4, ADT-1).',
        whatCanHappen: 'Skipping a statutory precondition renders the resolution invalid and triggers late-filing penalties.',
        scoringImpact: 'Zero statutory defaults keep you eligible for all 12 Corporate Affairs trophies.',
      },
      {
        id: 'corp-step-submit',
        target: 'corp-submit-meeting',
        title: '4. Submit Resolution & Minutes',
        whereToClick: 'Click [Submit & Score Meeting] after drafting minutes or filing notes.',
        whatToDo: 'Record the meeting decision and review your 5-rubric compliance debrief without statutory breach.',
        whatCanHappen: 'Queued MCA forms flow directly into your Filing Desk for timely V3 submission.',
        scoringImpact: 'Drives Compliance Score, Penalty Avoidance, and Corporate Affairs trophy unlocks.',
      },
    ],
    [onChangeDept]
  );
  const [conversionModal, setConversionModal] = useState<{
    triggerType: 'conversion';
    sourceAssignmentId: string;
    headline: string;
    detail: string;
  } | null>(null);
  const {
    openDueFilings,
    activeModuleTrigger,
    triggerModule,
    dismissModuleTrigger,
  } = useFilingTrigger(ledger);
  const handleCommitWithTrigger = useCallback(
    (mutations: LedgerMutation[]) => {
      onCommitMutations(mutations);
      const isFilingWrite = mutations.some((m) => m.action.startsWith('Filed '));
      if (isFilingWrite) return;
      const lastWithId = [...mutations].reverse().find((m) => Boolean(m.assignmentId));
      if (lastWithId?.assignmentId) {
        triggerModule(lastWithId.assignmentId, ledger, {
          eventDate: ledger.referenceDate,
        });
        if (shouldPromptConversionModal(lastWithId.assignmentId, ledger)) {
          const isDept4 = lastWithId.assignmentId === 'd4-a3-directors';
          setConversionModal({
            triggerType: 'conversion',
            sourceAssignmentId: lastWithId.assignmentId,
            headline: isDept4
              ? 'Board Decision: Convert to Public Company?'
              : 'Route Triage Unlocked: Sec. 14 Conversion Option',
            detail: isDept4
              ? 'Department 4 (Directors) is complete. Convert Aarav Technologies Private Limited into a Public Company under Sec. 14 (INC-27) to unlock Chapter III PA3–PA10 and public-company governance rules.'
              : 'Chapter III PA1 route triage highlighted public capital routes. Convert under Sec. 14 to unlock PA3–PA10 and public-company status.',
          });
        }
      }
    },
    [ledger, onCommitMutations, triggerModule]
  );

  const handleAddTriggerToDesk = useCallback(
    (trigger: ResolvedModuleTrigger) => {
      const toAdd = trigger.items.filter(
        (i) => !i.suggestion.internalOnly && !i.alreadyFiledRecord
      );
      if (toAdd.length === 0) {
        dismissModuleTrigger();
        return;
      }
      onCommitMutations([
        {
          actorRole: currentRole ?? 'CM',
          assignmentId: trigger.moduleId,
          action: `Queued ${toAdd.length} filing(s) from ${trigger.moduleLabel}`,
          detail: toAdd.map((x) => x.suggestion.formCode).join(', '),
          patch: (current) => {
            const added = toAdd
              .filter(
                (item) =>
                  !current.filings.some(
                    (f) =>
                      f.relatedModuleId === trigger.moduleId &&
                      f.form === item.suggestion.formCode
                  )
              )
              .map((item) => ({
                id: `due-${trigger.moduleId}-${item.suggestion.formId}`,
                form: item.suggestion.formCode,
                purpose: item.suggestion.title,
                eventDate: current.referenceDate,
                dueDate: item.dueDate || current.referenceDate,
                status: 'due' as const,
                penalty: 0,
                notes: item.suggestion.dueLabel,
                linkedAssignment: trigger.moduleId,
                relatedModuleId: trigger.moduleId,
                relatedEventData: item.prefill,
                dueDateSource: item.suggestion.source,
              }));
            return { filings: [...added, ...current.filings] };
          },
        },
      ]);
      dismissModuleTrigger();
    },
    [currentRole, dismissModuleTrigger, onCommitMutations]
  );
  const totalUnlockedBadges = Object.keys(getBadgeState().earned).length;
  const activeAssignments =
    activeDept === 'd6'
      ? DEPARTMENT_6_ASSIGNMENTS
      : activeDept === 'd4'
        ? DEPARTMENT_4_ASSIGNMENTS
        : activeDept === 'd3'
          ? DEPARTMENT_3_ASSIGNMENTS
          : activeDept === 'd2'
            ? DEPARTMENT_2_ASSIGNMENTS
            : DEPARTMENT_1_ASSIGNMENTS;

  const summary = useMemo(() => getComplianceSummary(ledger), [ledger]);
  const overdueFlags = useMemo(
    () => summary.openFlags.filter((fl) => fl.overdueDays > 0),
    [summary.openFlags]
  );

  if (!currentRole) return null;

  const isCM = currentRole === 'CM';

  const handleOpenAssignment = (assignment: CorpAssignmentDefinition) => {
    setActiveAssignment(assignment);
    setView('assignment');
  };

  if (view === 'home') {
    return (
      <>
        {!hasFullLawAccess && (
          <div className="bg-[#0F2942] text-white border-b border-slate-700 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-slate-200 leading-snug">
              <strong className="text-emerald-300 font-semibold">Free flagship included:</strong>{' '}
              Department 5 — The Shadow Meeting Room (12 core scenarios + 26 section labs · ~735 min). Other departments &amp; hubs require Full Track.
            </p>
            <button
              type="button"
              onClick={() => openPaymentModal('monthly-all-access', 'plans')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden={true} />
              <span>Unlock Pro · {formatInr(99)}/mo</span>
            </button>
          </div>
        )}
        <CorporateAffairsHome
          ledger={ledger}
          role={currentRole}
          canSwitchRoleReplay={canSwitchRoleReplay}
          onSwitchRoleReplay={() => {
            switchRoleReplay();
          }}
          onStartAssignment={(dept, assignment) =>
            requireFullLaw(() => {
              onChangeDept(dept);
              setActiveAssignment(assignment);
              setView('assignment');
            })
          }
        onOpenShadowRoom={(scenarioId) => {
          onChangeDept('d5');
          setDept5RoomMode('meeting');
          setPendingScenarioId(scenarioId);
          setView('dashboard');
        }}
        onOpenCommitteeRoom={(scenarioId) => {
          onChangeDept('d5');
          setDept5RoomMode('committee');
          setPendingCommitteeScenarioId(scenarioId);
          setView('dashboard');
        }}
        onOpenDebentureRoom={(scenarioId) => {
          onChangeDept('d5');
          setDept5RoomMode('debenture');
          setPendingDebentureScenarioId(scenarioId);
          setView('dashboard');
        }}
        onOpenSec230Room={(scenarioId) => {
          onChangeDept('d5');
          setDept5RoomMode('sec230');
          setPendingSec230ScenarioId(scenarioId);
          setView('dashboard');
        }}
        onOpenSec354Room={(scenarioId) => {
          onChangeDept('d5');
          setDept5RoomMode('sec354');
          setPendingSec354ScenarioId(scenarioId);
          setView('dashboard');
        }}
        onOpenChapter3={(track) => requireFullLaw(() => {
          setPendingChapter3Track(track);
          setView('chapter3');
        })}
        onOpenCh1Ch2={(tab) => requireFullLaw(() => {
          setPendingCh1Ch2Tab(tab ?? 'ch1');
          setView('ch1ch2');
        })}
        onOpenCh4={(scenarioId) => requireFullLaw(() => {
          setPendingCh4ScenarioId(scenarioId);
          setView('ch4');
        })}
        onOpenCh4SecWise={(moduleId) => requireFullLaw(() => {
          setPendingCh4SecWiseId(moduleId);
          setView('ch4_secwise');
        })}
        onOpenPvtSections={(moduleId) => requireFullLaw(() => {
          setPendingPvtSectionId(moduleId);
          setView('pvt_sections');
        })}
        onOpenInstruments={(moduleId) => requireFullLaw(() => {
          setPendingInstrumentId(moduleId);
          setView('instruments');
        })}
        onOpenLlpAct={(moduleId) => requireFullLaw(() => {
          setPendingLlpModuleId(moduleId);
          setView('llp_act');
        })}
        onOpenCh5to8={(tab) => requireFullLaw(() => {
          setPendingCh5to8Tab(tab ?? 'hub');
          setView('ch5to8');
        })}
        onOpenCh9Ch10={(tab) => requireFullLaw(() => {
          setPendingCh9Ch10Tab(tab ?? 'ch9');
          setView('ch9ch10');
        })}
        onOpenCh22={(tab) => requireFullLaw(() => {
          setPendingCh22Tab(tab ?? 'registration');
          setView('ch22');
        })}
        onOpenPublicTrack={(moduleId) => requireFullLaw(() => {
          setPendingPublicModuleId(moduleId);
          setView('public_track');
        })}
        onOpenCaFinalCh11={(moduleId) => requireFullLaw(() => {
          setPendingCh11ModuleId(moduleId);
          setView('ca_final_ch11');
        })}
        onOpenCaFinalCh12={(moduleId) => requireFullLaw(() => {
          setPendingCh12ModuleId(moduleId);
          setView('ca_final_ch12');
        })}
        onOpenCaFinalCh13={(moduleId) => requireFullLaw(() => {
          setPendingCh13ModuleId(moduleId);
          setView('ca_final_ch13');
        })}
        onOpenCaFinalCh14={(moduleId) => requireFullLaw(() => {
          setPendingCh14ModuleId(moduleId);
          setView('ca_final_ch14');
        })}
        onOpenCaFinalCh15={(moduleId) => requireFullLaw(() => {
          setPendingCh15ModuleId(moduleId);
          setView('ca_final_ch15');
        })}
        onOpenCaFinalCh16={(moduleId) => requireFullLaw(() => {
          setPendingCh16ModuleId(moduleId);
          setView('ca_final_ch16');
        })}
        onOpenCaFinalCh17={(moduleId) => requireFullLaw(() => {
          setPendingCh17ModuleId(moduleId);
          setView('ca_final_ch17');
        })}
        onOpenCaFinalCh18={(moduleId) => requireFullLaw(() => {
          setPendingCh18ModuleId(moduleId);
          setView('ca_final_ch18');
        })}
        onOpenCaFinalCh19={(moduleId) => requireFullLaw(() => {
          setPendingCh19ModuleId(moduleId);
          setView('ca_final_ch19');
        })}
        onOpenCaFinalCh20={(moduleId) => requireFullLaw(() => {
          setPendingCh20ModuleId(moduleId);
          setView('ca_final_ch20');
        })}
        onOpenCaFinalCh21={(moduleId) => requireFullLaw(() => {
          setPendingCh21ModuleId(moduleId);
          setView('ca_final_ch21');
        })}
        onOpenCaFinalCh23={(moduleId) => requireFullLaw(() => {
          setPendingCh23ModuleId(moduleId);
          setView('ca_final_ch23');
        })}
        onOpenCaFinalCh24={(moduleId) => requireFullLaw(() => {
          setPendingCh24ModuleId(moduleId);
          setView('ca_final_ch24');
        })}
        onOpenCaFinalCh25={(moduleId) => requireFullLaw(() => {
          setPendingCh25ModuleId(moduleId);
          setView('ca_final_ch25');
        })}
        onOpenCaFinalCh26={(moduleId) => requireFullLaw(() => {
          setPendingCh26ModuleId(moduleId);
          setView('ca_final_ch26');
        })}
        onOpenCaFinalCh27={(moduleId) => requireFullLaw(() => {
          setPendingCh27ModuleId(moduleId);
          setView('ca_final_ch27');
        })}
        onOpenCaFinalCh28={(moduleId) => requireFullLaw(() => {
          setPendingCh28ModuleId(moduleId);
          setView('ca_final_ch28');
        })}
        onOpenCaFinalCh29={(moduleId) => requireFullLaw(() => {
          setPendingCh29ModuleId(moduleId);
          setView('ca_final_ch29');
        })}
        onOpenIbcCh1={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh1ModuleId(moduleId);
          setView('ibc_ch1');
        })}
        onOpenIbcCh2={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh2ModuleId(moduleId);
          setView('ibc_ch2');
        })}
        onOpenIbcCh3={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh3ModuleId(moduleId);
          setView('ibc_ch3');
        })}
        onOpenIbcCh4={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh4ModuleId(moduleId);
          setView('ibc_ch4');
        })}
        onOpenIbcCh5={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh5ModuleId(moduleId);
          setView('ibc_ch5');
        })}
        onOpenIbcCh6={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh6ModuleId(moduleId);
          setView('ibc_ch6');
        })}
        onOpenIbcCh7={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh7ModuleId(moduleId);
          setView('ibc_ch7');
        })}
        onOpenIbcCh8={(moduleId) => requireFullLaw(() => {
          setPendingIbcCh8ModuleId(moduleId);
          setView('ibc_ch8');
        })}
        onOpenSebiCh1={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh1ModuleId(moduleId);
          setView('sebi_ch1');
        })}
        onOpenSebiCh2={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh2ModuleId(moduleId);
          setView('sebi_ch2');
        })}
        onOpenSebiCh3={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh3ModuleId(moduleId);
          setView('sebi_ch3');
        })}
        onOpenSebiCh4={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh4ModuleId(moduleId);
          setView('sebi_ch4');
        })}
        onOpenSebiCh5={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh5ModuleId(moduleId);
          setView('sebi_ch5');
        })}
        onOpenSebiCh6={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh6ModuleId(moduleId);
          setView('sebi_ch6');
        })}
        onOpenSebiCh7={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh7ModuleId(moduleId);
          setView('sebi_ch7');
        })}
        onOpenSebiCh8={(moduleId) => requireFullLaw(() => {
          setPendingSebiCh8ModuleId(moduleId);
          setView('sebi_ch8');
        })}
        onOpenConversion={() => requireFullLaw(() => setView('conversion'))}
        onOpenDepartment={(dept) => {
          if (dept !== 'd5' && !hasFullLawAccess) {
            openPaymentModal('monthly-all-access', 'plans');
            return;
          }
          onChangeDept(dept);
          if (dept !== 'd5') {
            setPendingScenarioId(undefined);
            setPendingCommitteeScenarioId(undefined);
            setPendingDebentureScenarioId(undefined);
            setPendingSec230ScenarioId(undefined);
            setPendingSec354ScenarioId(undefined);
          }
          setView('dashboard');
        }}
        onOpenLedger={() => setView('ledger')}
        onOpenFilingDesk={(formId) => requireFullLaw(() => {
          setPendingMcaFormId(formId);
          setView('mca_portal');
        })}
        onReturnHome={onReturnHome}
      />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#090F1D] text-slate-100">
      {/* Sticky Role Banner */}
      <header className="sticky top-0 z-20 border-b border-[#22314B] bg-[#0B1220]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <span
              className="text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Corporate Affairs
            </span>
            <div className="hidden min-w-0 items-center gap-2 text-xs text-slate-400 md:flex">
              <span className="truncate text-slate-200">{ledger.identity.name}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  ledger.identity.status === 'Active'
                    ? 'text-emerald-400'
                    : 'text-[#E7C878]'
                }
              >
                {ledger.identity.status}
              </span>
              <span aria-hidden="true">·</span>
              <span className={isCM ? 'text-[#E7C878]' : 'text-[#7DD3FC]'}>
                {isCM ? 'Compliance Manager' : 'Board Member'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <ReadingPreferencesControls tone="dark" />
            <button
              type="button"
              onClick={() => setView('home')}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap transition-colors"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Home</span>
            </button>
            <button
              type="button"
              onClick={() => setView('dashboard')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                view === 'dashboard'
                  ? 'bg-[#18243A] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => setView('ledger')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                view === 'ledger'
                  ? 'bg-[#18243A] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ledger</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPendingMcaFormId(undefined);
                setView('mca_portal');
              }}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                view === 'mca_portal'
                  ? 'bg-[#D4A448]/20 text-[#E7C878] border border-[#D4A448]/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">MCA Filing Desk</span>
              {openDueFilings.length > 0 && (
                <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-200 tabular-nums">
                  {openDueFilings.length}
                </span>
              )}
            </button>
            {isConversionTriggerUnlocked(ledger) && (
              <button
                type="button"
                onClick={() => setView('conversion')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                  view === 'conversion'
                    ? 'border border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                    : ledger.identity.type === 'Public'
                      ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                      : 'border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
                }`}
              >
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {ledger.identity.type === 'Public' ? 'Public (Sec. 14)' : 'Convert to Public'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0F1829] px-2.5 text-xs font-semibold text-slate-200 hover:border-[#D4A448]/60 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#E7C878]" aria-hidden="true" />
              <span className="hidden sm:inline">Rules &amp; Scoring</span>
            </button>
            <button
              type="button"
              onClick={() => {
                resetGuideCompleted('corp_private');
                onChangeDept('d5');
                setDept5RoomMode('meeting');
                setView('dashboard');
                setCorpGuideRunKey((k) => k + 1);
                setShowCorpGuide(true);
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0F1829] px-2.5 text-xs font-semibold text-slate-200 hover:border-[#D4A448]/60 hover:text-white whitespace-nowrap cursor-pointer"
              title="Replay interactive spotlight guide"
            >
              <Compass className="h-3.5 w-3.5 text-[#E7C878]" aria-hidden="true" />
              <span className="hidden md:inline">Replay Guide</span>
            </button>
            <button
              type="button"
              onClick={() => setShowTrophyRoom(true)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/10 px-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 whitespace-nowrap tabular-nums"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span className="hidden sm:inline">
                {totalUnlockedBadges}/{BADGES.length}
              </span>
            </button>

            <div
              role="group"
              aria-label="Switch active Corporate Affairs role"
              data-testid="engine-role-toggle"
              data-guide-target="corp-role-toggle"
              className="inline-flex items-center rounded-lg border border-[#22314B] bg-[#0B1220] p-0.5"
            >
              <button
                type="button"
                aria-pressed={isCM}
                onClick={() => setCurrentRole('CM')}
                className={`min-h-[32px] rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isCM ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300 hover:text-white'
                }`}
              >
                CM
              </button>
              <button
                type="button"
                aria-pressed={!isCM}
                onClick={() => setCurrentRole('BM')}
                className={`min-h-[32px] rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  !isCM ? 'bg-[#38BDF8] text-[#082F49]' : 'text-slate-300 hover:text-white'
                }`}
              >
                BM
              </button>
            </div>

            {onReturnHome && (
              <button
                type="button"
                onClick={onReturnHome}
                className="min-h-[36px] rounded-lg border border-[#22314B] px-3 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
              >
                {returnLabel ?? 'Exit'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Compliance Alert Ribbon (overdueDays > 0) */}
      {overdueFlags.length > 0 && (
        <div className="border-b border-red-500/40 bg-red-950/60">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs text-red-100 sm:px-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
              <span>
                <strong>Compliance Alert:</strong> {overdueFlags[0].title} ({overdueFlags[0].overdueDays} day(s) overdue)
                {overdueFlags.length > 1 ? ` · +${overdueFlags.length - 1} more overdue` : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setView('ledger')}
              className="font-semibold underline underline-offset-4 hover:text-white whitespace-nowrap"
            >
              Inspect Flags
            </button>
          </div>
        </div>
      )}

      {/* Main Viewport */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        {/* Mobile role/company line */}
        <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 md:hidden">
          <span className="text-slate-200">{ledger.identity.name}</span>
          <span aria-hidden="true">·</span>
          <span>{ledger.identity.status}</span>
          <span aria-hidden="true">·</span>
          <span className={isCM ? 'text-[#E7C878]' : 'text-[#7DD3FC]'}>
            {isCM ? 'Compliance Manager' : 'Board Member'}
          </span>
        </div>

        {view === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22314B] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeDept('d1')}
                  className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDept === 'd1'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#0F1829] text-slate-400 hover:text-white'
                  }`}
                >
                  Dept 1: Incorporation (4)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDept('d2')}
                  className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDept === 'd2'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#0F1829] text-slate-400 hover:text-white'
                  }`}
                >
                  Dept 2: Share Capital &amp; Securities (5)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDept('d3')}
                  className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDept === 'd3'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#0F1829] text-slate-400 hover:text-white'
                  }`}
                >
                  Dept 3: Debentures, Deposits &amp; Charges (5)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDept('d4')}
                  className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDept === 'd4'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#0F1829] text-slate-400 hover:text-white'
                  }`}
                >
                  Dept 4: Dividend, Accounts &amp; Directors ({DEPARTMENT_4_ASSIGNMENTS.length})
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDept('d5')}
                  className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDept === 'd5'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#0F1829] text-slate-400 hover:text-white'
                  }`}
                >
                  Dept 5: Meetings &amp; Governance ({MEETING_SCENARIOS.length})
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDept('d6')}
                  className={`min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeDept === 'd6'
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#0F1829] text-slate-400 hover:text-white'
                  }`}
                >
                  Dept 6: Loans, RPTs, Schemes &amp; Insolvency ({DEPARTMENT_6_ASSIGNMENTS.length})
                </button>
              </div>
              {activeDept === 'd2' && ledger.capital.reserves === 0 && (
                <button
                  type="button"
                  onClick={onLoadDept2Baseline}
                  className="min-h-[36px] rounded-lg border border-[#38BDF8]/60 bg-[#38BDF8]/10 px-3 text-xs font-semibold text-[#7DD3FC] hover:bg-[#38BDF8]/20 whitespace-nowrap"
                >
                  Load Post-D1 Baseline (₹2 Cr Reserves)
                </button>
              )}
              {(activeDept === 'd3' || activeDept === 'd5') && (ledger.capital.unsecuredPromoterLoan ?? 0) === 0 && (
                <button
                  type="button"
                  onClick={onLoadDept3Baseline}
                  className="min-h-[36px] rounded-lg border border-[#38BDF8]/60 bg-[#38BDF8]/10 px-3 text-xs font-semibold text-[#7DD3FC] hover:bg-[#38BDF8]/20 whitespace-nowrap"
                >
                  Load Post-D2/D3 Baseline
                </button>
              )}
            </div>

            {activeDept === 'd5' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#22314B] bg-[#0B1220] p-2">
                  <button
                    type="button"
                    onClick={() => setDept5RoomMode('meeting')}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition ${
                      dept5RoomMode === 'meeting'
                        ? 'bg-[#38BDF8] text-[#082F49]'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    Shadow Meeting Room (Board &amp; General)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDept5RoomMode('committee')}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition ${
                      dept5RoomMode === 'committee'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    Committee Governance Workbench (AC / NRC / SRC / CSR / LODR)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDept5RoomMode('debenture')}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition ${
                      dept5RoomMode === 'debenture'
                        ? 'bg-rose-400 text-slate-950'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    CR1 · Debenture Holders’ Meeting (Sec. 71 / Rule 18)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDept5RoomMode('sec230')}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition ${
                      dept5RoomMode === 'sec230'
                        ? 'bg-sky-300 text-slate-950'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    CR2 · Sec. 230 Creditors’ Meeting (CAA-2)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDept5RoomMode('sec354')}
                    className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold transition ${
                      dept5RoomMode === 'sec354'
                        ? 'bg-purple-300 text-slate-950'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    CR3 · Sec. 354 Winding Up (Rules 44–47)
                  </button>
                </div>

                <Suspense fallback={<LoadingCard label="Loading meeting workbench…" />}>
                  {dept5RoomMode === 'committee' ? (
                    <CommitteeMeetingWorkbench
                      key={pendingCommitteeScenarioId ?? 'committee-hub'}
                      ledger={ledger}
                      role={currentRole}
                      onCommitMutations={handleCommitWithTrigger}
                      initialScenarioId={pendingCommitteeScenarioId}
                    />
                  ) : dept5RoomMode === 'debenture' ? (
                    <DebentureMeetingWorkbench
                      key={pendingDebentureScenarioId ?? 'debenture-hub'}
                      ledger={ledger}
                      role={currentRole}
                      onCommitMutations={handleCommitWithTrigger}
                      initialScenarioId={pendingDebentureScenarioId}
                    />
                  ) : dept5RoomMode === 'sec230' ? (
                    <Sec230CreditorsWorkbench
                      key={pendingSec230ScenarioId ?? 'sec230-hub'}
                      ledger={ledger}
                      role={currentRole}
                      onCommitMutations={handleCommitWithTrigger}
                      initialScenarioId={pendingSec230ScenarioId}
                    />
                  ) : dept5RoomMode === 'sec354' ? (
                    <Sec354WindingUpWorkbench
                      key={pendingSec354ScenarioId ?? 'sec354-hub'}
                      ledger={ledger}
                      role={currentRole}
                      onCommitMutations={handleCommitWithTrigger}
                      initialScenarioId={pendingSec354ScenarioId}
                    />
                  ) : (
                    <MeetingRoomWorkbench
                      key={pendingScenarioId ?? 'hub'}
                      ledger={ledger}
                      role={currentRole}
                      onCommitMutations={handleCommitWithTrigger}
                      initialScenarioId={pendingScenarioId}
                    />
                  )}
                </Suspense>
              </div>
            ) : (
              <CompanyDashboard
                ledger={ledger}
                role={currentRole}
                summary={summary}
                assignments={activeAssignments}
                onStartAssignment={handleOpenAssignment}
                onOpenLedger={() => setView('ledger')}
              />
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#22314B] pt-5 text-xs text-slate-400">
              <span>
                Aarav Technologies Private Limited · Gujarat · FY 2027-28 · Law items requiring
                re-check are marked VERIFY in the Law References tab.
              </span>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-red-300 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Company Ledger</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-red-300">Reset all progress?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetLedger();
                      setConfirmReset(false);
                      setActiveAssignment(null);
                      setView('dashboard');
                    }}
                    className="rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-500"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded border border-[#22314B] px-2.5 py-1 text-xs text-slate-300 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'ledger' && (
          <LedgerInspector ledger={ledger} recentDiffs={recentDiffs} onClose={() => setView('dashboard')} />
        )}

        {view === 'assignment' && activeAssignment && (
          <StageFlow
            key={`${activeAssignment.id}-${currentRole}`}
            assignment={activeAssignment}
            role={currentRole}
            ledger={ledger}
            onCommitMutations={handleCommitWithTrigger}
            onExit={() => setView('dashboard')}
          />
        )}

        <Suspense fallback={<LoadingCard />}>
          {view === 'ch1ch2' && (
            <Ch1Ch2Lab
              key={pendingCh1Ch2Tab}
              ledger={ledger}
              initialTab={pendingCh1Ch2Tab}
              onCommitMutations={onCommitMutations}
              onExit={() => setView('home')}
            />
          )}

          {view === 'ch4' && (
            <Ch4Lab
              key={pendingCh4ScenarioId ?? 'ch4-hub'}
              ledger={ledger}
              initialScenarioId={pendingCh4ScenarioId}
              onCommitMutations={onCommitMutations}
              onExit={() => {
                setPendingCh4ScenarioId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ch4_secwise' && (
            <Ch4SectionWiseLab
              key={pendingCh4SecWiseId ?? 'ch4-secwise-hub'}
              initialModuleId={pendingCh4SecWiseId}
              onExit={() => {
                setPendingCh4SecWiseId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'pvt_sections' && (
            <GenericSectionWiseLab
              key={pendingPvtSectionId ?? 'pvt-sections-hub'}
              title="Private-Company Sections (Ch I–X)"
              eyebrow={`Ch I–II, IV, V–VI, VII–VIII & IX–X · ${PVT_SECTIONS_CATALOGUE.length} Section Modules · ${PVT_SECTIONS_TOTAL_CORE_DECISIONS} Core Decisions · Dual-Role CM + BM`}
              description="Dual-role workbenches across CA Inter Paper 2 private-company sections (Sec. 3A, 5(3)–(5), OPC, 9, 15, 17, 44–51, 56(2), 65, 69–70, Rule 2(1)(c), 75, 78–86, 91–127, 130–131, 137 & 139–146). Includes planted errors inside CM handoff documents for BM review."
              lawDrawerTitle={`Private-Company Sections Legal References (${PVT_SECTIONS_VERIFY_ITEMS.length} VERIFY)`}
              backLabel="Back to Private-Company Sections Index"
              storageKey={PVT_SECTIONS_STORAGE_KEY}
              catalogue={PVT_SECTIONS_CATALOGUE}
              getModule={getPvtSectionModule}
              lawReferences={PVT_SECTIONS_LAW_REFERENCES}
              verifyItems={PVT_SECTIONS_VERIFY_ITEMS}
              initialModuleId={pendingPvtSectionId}
              enableChapterFilter
              onExit={() => {
                setPendingPvtSectionId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'instruments' && (
            <GenericSectionWiseLab
              key={pendingInstrumentId ?? 'instruments-hub'}
              title="Statutory Instrument Updates — POSH, Maternity Benefit & CSR"
              eyebrow={`Board's Report & Rules Updates · ${INSTRUMENTS_CATALOGUE.length} Modules · ${INSTRUMENTS_TOTAL_CORE_DECISIONS} Core Decisions · Dual-Role CM + BM`}
              description="Dual-role compliance modules covering POSH Act 2013 & Rule 8(5)(x), Maternity Benefit Act (2017 Amendment) & Board’s Report disclosure, and CSR Sec. 135 / CSR-1 / CSR-2 / Impact Assessment rules."
              lawDrawerTitle={`Statutory Instruments Legal References (${INSTRUMENTS_VERIFY_ITEMS.length} VERIFY)`}
              backLabel="Back to Statutory Instruments Index"
              storageKey={INSTRUMENTS_STORAGE_KEY}
              catalogue={INSTRUMENTS_CATALOGUE}
              getModule={getInstrumentModule}
              lawReferences={INSTRUMENTS_LAW_REFERENCES}
              verifyItems={INSTRUMENTS_VERIFY_ITEMS}
              initialModuleId={pendingInstrumentId}
              onExit={() => {
                setPendingInstrumentId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'llp_act' && (
            <GenericSectionWiseLab
              key={pendingLlpModuleId ?? 'llp-act-hub'}
              title="LLP Act, 2008 Chapter — Designated Partner Track"
              eyebrow={`Limited Liability Partnership Act · ${LLP_CATALOGUE.length} Modules · ${LLP_TOTAL_CORE_DECISIONS} Core Decisions · Dual-Role CM + Designated Partner (DP)`}
              description="Dual-role curriculum using Designated Partner (DP) as the governance/board role. Covers incorporation (FiLLiP), DP duties & residency (Form 4), contributions & mutual agency (Form 3), Form 8 / Form 11 & audit thresholds, conversion (Form 18), and Small LLP / strike-off (Form 24)."
              lawDrawerTitle={`LLP Act, 2008 Legal References (${LLP_VERIFY_ITEMS.length} VERIFY)`}
              backLabel="Back to LLP Act Index"
              storageKey={LLP_STORAGE_KEY}
              catalogue={LLP_CATALOGUE}
              getModule={getLlpModule}
              lawReferences={LLP_LAW_REFERENCES}
              verifyItems={LLP_VERIFY_ITEMS}
              initialModuleId={pendingLlpModuleId}
              boardRoleLabel="Designated Partner"
              boardRoleShort="DP"
              teachingBanner={LLP_TEACHING_BANNER}
              bmRubricLabels={LLP_DP_RUBRIC_LABELS}
              onExit={() => {
                setPendingLlpModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ch5to8' && (
            <Ch5to8Lab
              key={pendingCh5to8Tab}
              ledger={ledger}
              initialTab={pendingCh5to8Tab}
              onCommitMutations={onCommitMutations}
              onExit={() => {
                setPendingCh5to8Tab('hub');
                setView('home');
              }}
            />
          )}

          {view === 'ch9ch10' && (
            <Ch9Ch10Lab
              key={pendingCh9Ch10Tab}
              ledger={ledger}
              initialTab={pendingCh9Ch10Tab}
              onCommitMutations={onCommitMutations}
              onOpenFilingDesk={(formId) => {
                setPendingMcaFormId(formId);
                setView('mca_portal');
              }}
              onExit={() => {
                setPendingCh9Ch10Tab('ch9');
                setView('home');
              }}
            />
          )}

          {view === 'ch22' && (
            <Ch22Lab
              key={pendingCh22Tab}
              ledger={ledger}
              initialTab={pendingCh22Tab}
              onExit={() => {
                setPendingCh22Tab('registration');
                setView('home');
              }}
            />
          )}

          {view === 'public_track' && (
            <PublicTrackLab
              key={pendingPublicModuleId ?? 'public-track-hub'}
              initialModuleId={pendingPublicModuleId}
              onExit={() => {
                setPendingPublicModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch11' && (
            <Ch11DirectorsLab
              key={pendingCh11ModuleId ?? 'ca-final-ch11-hub'}
              initialModuleId={pendingCh11ModuleId}
              onExit={() => {
                setPendingCh11ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch12' && (
            <Ch12BoardPowersLab
              key={pendingCh12ModuleId ?? 'ca-final-ch12-hub'}
              initialModuleId={pendingCh12ModuleId}
              onExit={() => {
                setPendingCh12ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch13' && (
            <Ch13RemunerationLab
              key={pendingCh13ModuleId ?? 'ca-final-ch13-hub'}
              initialModuleId={pendingCh13ModuleId}
              onExit={() => {
                setPendingCh13ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch14' && (
            <Ch14InvestigationLab
              key={pendingCh14ModuleId ?? 'ca-final-ch14-hub'}
              initialModuleId={pendingCh14ModuleId}
              onExit={() => {
                setPendingCh14ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch15' && (
            <Ch15MergersLab
              key={pendingCh15ModuleId ?? 'ca-final-ch15-hub'}
              initialModuleId={pendingCh15ModuleId}
              onExit={() => {
                setPendingCh15ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch16' && (
            <Ch16OppressionLab
              key={pendingCh16ModuleId ?? 'ca-final-ch16-hub'}
              initialModuleId={pendingCh16ModuleId}
              onExit={() => {
                setPendingCh16ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch17' && (
            <Ch17ValuersLab
              key={pendingCh17ModuleId ?? 'ca-final-ch17-hub'}
              initialModuleId={pendingCh17ModuleId}
              onExit={() => {
                setPendingCh17ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch18' && (
            <Ch18StrikeOffLab
              key={pendingCh18ModuleId ?? 'ca-final-ch18-hub'}
              initialModuleId={pendingCh18ModuleId}
              onExit={() => {
                setPendingCh18ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch19' && (
            <Ch19RepealedBridgeLab
              key={pendingCh19ModuleId ?? 'ca-final-ch19-hub'}
              initialModuleId={pendingCh19ModuleId}
              onExit={() => {
                setPendingCh19ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch20' && (
            <Ch20WindingUpLab
              key={pendingCh20ModuleId ?? 'ca-final-ch20-hub'}
              initialModuleId={pendingCh20ModuleId}
              onExit={() => {
                setPendingCh20ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch21' && (
            <Ch21ProducerLab
              key={pendingCh21ModuleId ?? 'ca-final-ch21-hub'}
              initialModuleId={pendingCh21ModuleId}
              onExit={() => {
                setPendingCh21ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch23' && (
            <Ch23GovtCompaniesLab
              key={pendingCh23ModuleId ?? 'ca-final-ch23-hub'}
              initialModuleId={pendingCh23ModuleId}
              onExit={() => {
                setPendingCh23ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch24' && (
            <Ch24RegOfficesLab
              key={pendingCh24ModuleId ?? 'ca-final-ch24-hub'}
              initialModuleId={pendingCh24ModuleId}
              onExit={() => {
                setPendingCh24ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch25' && (
            <Ch25StatisticsLab
              key={pendingCh25ModuleId ?? 'ca-final-ch25-hub'}
              initialModuleId={pendingCh25ModuleId}
              onExit={() => {
                setPendingCh25ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch26' && (
            <Ch26NidhisLab
              key={pendingCh26ModuleId ?? 'ca-final-ch26-hub'}
              initialModuleId={pendingCh26ModuleId}
              onExit={() => {
                setPendingCh26ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch27' && (
            <Ch27NcltLab
              key={pendingCh27ModuleId ?? 'ca-final-ch27-hub'}
              initialModuleId={pendingCh27ModuleId}
              onExit={() => {
                setPendingCh27ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch28' && (
            <Ch28SpecialCourtsLab
              key={pendingCh28ModuleId ?? 'ca-final-ch28-hub'}
              initialModuleId={pendingCh28ModuleId}
              onExit={() => {
                setPendingCh28ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ca_final_ch29' && (
            <Ch29MiscLab
              key={pendingCh29ModuleId ?? 'ca-final-ch29-hub'}
              initialModuleId={pendingCh29ModuleId}
              onExit={() => {
                setPendingCh29ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch1' && (
            <IbcCh1PrelimLab
              key={pendingIbcCh1ModuleId ?? 'ibc-ch1-hub'}
              initialModuleId={pendingIbcCh1ModuleId}
              onExit={() => {
                setPendingIbcCh1ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch2' && (
            <IbcCh2InitiationLab
              key={pendingIbcCh2ModuleId ?? 'ibc-ch2-hub'}
              initialModuleId={pendingIbcCh2ModuleId}
              onExit={() => {
                setPendingIbcCh2ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch3' && (
            <IbcCh3MoratoriumLab
              key={pendingIbcCh3ModuleId ?? 'ibc-ch3-hub'}
              initialModuleId={pendingIbcCh3ModuleId}
              onExit={() => {
                setPendingIbcCh3ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch4' && (
            <IbcCh4CocLab
              key={pendingIbcCh4ModuleId ?? 'ibc-ch4-hub'}
              initialModuleId={pendingIbcCh4ModuleId}
              onExit={() => {
                setPendingIbcCh4ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch5' && (
            <IbcCh5ResolutionPlanLab
              key={pendingIbcCh5ModuleId ?? 'ibc-ch5-hub'}
              initialModuleId={pendingIbcCh5ModuleId}
              onExit={() => {
                setPendingIbcCh5ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch6' && (
            <IbcCh6LiquidationLab
              key={pendingIbcCh6ModuleId ?? 'ibc-ch6-hub'}
              initialModuleId={pendingIbcCh6ModuleId}
              onExit={() => {
                setPendingIbcCh6ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch7' && (
            <IbcCh7PufeLab
              key={pendingIbcCh7ModuleId ?? 'ibc-ch7-hub'}
              initialModuleId={pendingIbcCh7ModuleId}
              onExit={() => {
                setPendingIbcCh7ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'ibc_ch8' && (
            <IbcCh8SpecialLab
              key={pendingIbcCh8ModuleId ?? 'ibc-ch8-hub'}
              initialModuleId={pendingIbcCh8ModuleId}
              onExit={() => {
                setPendingIbcCh8ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch1' && (
            <SebiCh1ActLab
              key={pendingSebiCh1ModuleId ?? 'sebi-ch1-hub'}
              initialModuleId={pendingSebiCh1ModuleId}
              onExit={() => {
                setPendingSebiCh1ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch2' && (
            <SebiCh2ScraLab
              key={pendingSebiCh2ModuleId ?? 'sebi-ch2-hub'}
              initialModuleId={pendingSebiCh2ModuleId}
              onExit={() => {
                setPendingSebiCh2ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch3' && (
            <SebiCh3LodrLab
              key={pendingSebiCh3ModuleId ?? 'sebi-ch3-hub'}
              initialModuleId={pendingSebiCh3ModuleId}
              onExit={() => {
                setPendingSebiCh3ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch4' && (
            <SebiCh4IcdrLab
              key={pendingSebiCh4ModuleId ?? 'sebi-ch4-hub'}
              initialModuleId={pendingSebiCh4ModuleId}
              onExit={() => {
                setPendingSebiCh4ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch5' && (
            <SebiCh5SastLab
              key={pendingSebiCh5ModuleId ?? 'sebi-ch5-hub'}
              initialModuleId={pendingSebiCh5ModuleId}
              onExit={() => {
                setPendingSebiCh5ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch6' && (
            <SebiCh6PitLab
              key={pendingSebiCh6ModuleId ?? 'sebi-ch6-hub'}
              initialModuleId={pendingSebiCh6ModuleId}
              onExit={() => {
                setPendingSebiCh6ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch7' && (
            <SebiCh7BuybackLab
              key={pendingSebiCh7ModuleId ?? 'sebi-ch7-hub'}
              initialModuleId={pendingSebiCh7ModuleId}
              onExit={() => {
                setPendingSebiCh7ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'sebi_ch8' && (
            <SebiCh8DelistingLab
              key={pendingSebiCh8ModuleId ?? 'sebi-ch8-hub'}
              initialModuleId={pendingSebiCh8ModuleId}
              onExit={() => {
                setPendingSebiCh8ModuleId(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'chapter3' && (
            <Chapter3Lab
              key={pendingChapter3Track ?? 'chapter3-hub'}
              ledger={ledger}
              initialTrack={pendingChapter3Track}
              onCommitMutations={handleCommitWithTrigger}
              onOpenConversion={() => setView('conversion')}
              onExit={() => {
                setPendingChapter3Track(undefined);
                setView('home');
              }}
            />
          )}

          {view === 'mca_portal' && (
            <McaPortalDashboard
              key={pendingMcaFormId ?? 'mca-portal-hub'}
              ledger={ledger}
              initialFormId={pendingMcaFormId}
              onCommitMutations={onCommitMutations}
              onBackToCommandCentre={() => {
                setPendingMcaFormId(undefined);
                setView('dashboard');
              }}
            />
          )}
          {view === 'conversion' && (
            <Sec14ConversionWorkbench
              ledger={ledger}
              role={currentRole}
              onCommitMutations={onCommitMutations}
              onOpenChapter3={() => {
                setPendingChapter3Track('ch3_3');
                setView('chapter3');
              }}
              onOpenLedger={() => setView('ledger')}
              onOpenFilingDesk={(formId) => {
                setPendingMcaFormId(formId);
                setView('mca_portal');
              }}
              onExit={() => setView('home')}
            />
          )}
        </Suspense>
      </main>

      {view !== 'mca_portal' && (
        <FormDueModal
          trigger={activeModuleTrigger}
          onFileNow={(formId) => {
            dismissModuleTrigger();
            setPendingMcaFormId(formId);
            setView('mca_portal');
          }}
          onAddLater={handleAddTriggerToDesk}
          onClose={dismissModuleTrigger}
        />
      )}

      {conversionModal && !activeModuleTrigger && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sec14-conversion-modal-title"
          data-trigger-type={conversionModal.triggerType}
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#D4A448]/50 bg-[#0F1829] p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-xl border border-[#D4A448]/40 bg-[#D4A448]/15 p-2.5 text-[#E7C878] shrink-0">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wide text-[#E7C878]">
                  Board Decision · Sec. 14 Conversion
                </p>
                <h2
                  id="sec14-conversion-modal-title"
                  className="text-lg font-semibold text-white"
                >
                  {conversionModal.headline}
                </h2>
                <p className="text-xs leading-relaxed text-slate-300">
                  {conversionModal.detail}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#22314B]">
              <button
                type="button"
                onClick={() => setConversionModal(null)}
                className="min-h-[38px] rounded-lg border border-[#22314B] px-4 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                Later
              </button>
              <button
                type="button"
                onClick={() => {
                  setConversionModal(null);
                  setView('conversion');
                }}
                className="min-h-[38px] rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors"
              >
                Open Sec 14 Conversion →
              </button>
            </div>
          </div>
        </div>
      )}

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

      <InteractiveGuideOverlay
        key={`corp-guide-${corpGuideRunKey}`}
        trackId="corp_private"
        trackLabel="Corporate Laws (Private Co.)"
        open={showCorpGuide && view === 'dashboard' && activeDept === 'd5'}
        steps={corpGuideSteps}
        onFinish={() => setShowCorpGuide(false)}
        onSkip={() => setShowCorpGuide(false)}
      />
    </div>
  );
};

export const CorporateEngine: React.FC<CorporateEngineProps> = ({
  onReturnHome,
  returnLabel,
  onLifecycleMilestone,
}) => {
  const [ledger, setLedger] = useState<CompanyLedger>(() => loadLedger());
  const [activeDept, setActiveDept] = useState<'d1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6'>('d1');
  const [recentDiffs, setRecentDiffs] = useState<LedgerDiffBatch[]>(() => {
    try {
      const raw = window.localStorage.getItem('corp_ledger_diffs_v1');
      return raw ? (JSON.parse(raw) as LedgerDiffBatch[]) : [];
    } catch {
      return [];
    }
  });

  const ledgerRef = useRef<CompanyLedger>(ledger);

  useEffect(() => {
    ledgerRef.current = ledger;
    saveLedger(ledger);
    evaluateCorporateBadges(ledger);
  }, [ledger]);

  useEffect(() => {
    try {
      window.localStorage.setItem('corp_ledger_diffs_v1', JSON.stringify(recentDiffs.slice(0, 30)));
    } catch {
      // ignore storage quota errors
    }
  }, [recentDiffs]);

  const handleSelectPrimaryRole = useCallback((role: CorpRole) => {
    const updated = applyLedgerMutation(ledgerRef.current, {
      actorRole: role,
      action: 'Active Role Selected',
      detail: `Started as ${role === 'CM' ? 'Compliance Manager' : 'Board Member'} (CM ↔ BM switching available anytime).`,
      patch: () => ({
        primaryRole: role,
        roleLocked: false,
      }),
    });
    ledgerRef.current = updated;
    setLedger(updated);
  }, []);

  const handleSwitchRoleReplay = useCallback((nextRole: CorpRole) => {
    const updated = applyLedgerMutation(ledgerRef.current, {
      actorRole: nextRole,
      action: 'Switched Active Role',
      detail: `Switched shared Company Ledger seat to ${nextRole === 'CM' ? 'Compliance Manager' : 'Board Member'}.`,
      patch: () => ({
        primaryRole: nextRole,
        roleLocked: false,
      }),
    });
    ledgerRef.current = updated;
    setLedger(updated);
  }, []);

  const handleCommitMutations = useCallback(
    (mutations: LedgerMutation[]) => {
      const prev = ledgerRef.current;
      const updated = mutations.reduce(
        (acc, mut) => applyLedgerMutation(acc, mut),
        prev
      );
      ledgerRef.current = updated;
      setLedger(updated);

      const lastMut = mutations[mutations.length - 1];
      const batch = computeLedgerDiff(prev, updated, {
        actorRole: lastMut?.actorRole ?? updated.primaryRole ?? 'SYSTEM',
        assignmentId: lastMut?.assignmentId,
        headline: lastMut?.action ?? 'Ledger Updated',
      });
      if (batch.items.length > 0) {
        setRecentDiffs((dPrev) => [batch, ...dPrev].slice(0, 30));
      }
      if (onLifecycleMilestone && updated.primaryRole) {
        const recs = updated.roleHistory.filter(
          (r) => r.role === updated.primaryRole
        );
        if (recs.length > 0) {
          const avgScore = Math.round(
            recs.reduce((s, r) => s + r.score.total, 0) / recs.length
          );
          const passedCount = recs.filter((r) => r.score.passed).length;
          onLifecycleMilestone({
            role: updated.primaryRole,
            completedCount: recs.length,
            avgScore,
            passedCount,
          });
        }
      }
    },
    [onLifecycleMilestone]
  );

  const handleResetLedger = useCallback(() => {
    const fresh = resetLedger();
    ledgerRef.current = fresh;
    setLedger(fresh);
    setRecentDiffs([]);
  }, []);

  const handleLoadDept2Baseline = useCallback(() => {
    const prev = ledgerRef.current;
    const seeded = createDept2SeedLedger();
    const updated = {
      ...seeded,
      primaryRole: prev.primaryRole,
      roleLocked: prev.roleLocked,
      lifecycleCompletedRoles: prev.lifecycleCompletedRoles,
      roleHistory: prev.roleHistory,
    };
    ledgerRef.current = updated;
    setLedger(updated);
  }, []);

  const handleLoadDept3Baseline = useCallback(() => {
    const prev = ledgerRef.current;
    const seeded = createDept3SeedLedger();
    const updated = {
      ...seeded,
      primaryRole: prev.primaryRole,
      roleLocked: prev.roleLocked,
      lifecycleCompletedRoles: prev.lifecycleCompletedRoles,
      roleHistory: prev.roleHistory,
    };
    ledgerRef.current = updated;
    setLedger(updated);
  }, []);

  if (!ledger.primaryRole) {
    return (
      <RoleSelector
        companyName={ledger.identity.name.replace(' (Proposed)', '')}
        onSelectRole={handleSelectPrimaryRole}
        onReturnHome={onReturnHome}
        returnLabel={returnLabel}
      />
    );
  }

  const totalAssignments =
    activeDept === 'd5'
      ? MEETING_SCENARIOS.length
      : activeDept === 'd6'
        ? DEPARTMENT_6_ASSIGNMENTS.length
        : activeDept === 'd4'
          ? DEPARTMENT_4_ASSIGNMENTS.length
          : activeDept === 'd3'
            ? DEPARTMENT_3_ASSIGNMENTS.length
            : activeDept === 'd2'
              ? DEPARTMENT_2_ASSIGNMENTS.length
              : DEPARTMENT_1_ASSIGNMENTS.length;

  return (
    <RoleContextProvider
      ledger={ledger}
      totalAssignmentsInDept={totalAssignments}
      onSelectPrimaryRole={handleSelectPrimaryRole}
      onSwitchRoleReplay={handleSwitchRoleReplay}
    >
      <CorporateEngineShell
        ledger={ledger}
        recentDiffs={recentDiffs}
        activeDept={activeDept}
        onChangeDept={setActiveDept}
        onLoadDept2Baseline={handleLoadDept2Baseline}
        onLoadDept3Baseline={handleLoadDept3Baseline}
        onCommitMutations={handleCommitMutations}
        onResetLedger={handleResetLedger}
        onReturnHome={onReturnHome}
        returnLabel={returnLabel}
      />
    </RoleContextProvider>
  );
};

export default CorporateEngine;
