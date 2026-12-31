import React, { lazy, Suspense, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BedDouble,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Factory,
  FileCheck2,
  FileSearch,
  FileSignature,
  FileSpreadsheet,
  FileText,
  Flame,
  FlaskConical,
  FolderOpen,
  Gavel,
  HeartHandshake,
  HelpCircle,
  Landmark,
  Layers,
  LayoutGrid,
  Library,
  Lock,
  Mail,
  Network,
  Package,
  Play,
  Receipt,
  Scale,
  ShieldCheck,
  Shuffle,
  Sliders,
  Stethoscope,
  Trophy,
  Users,
  Warehouse,
} from 'lucide-react';
import { RulesScoringModal } from './RulesScoringModal';
import { CaGameId } from '../data/caGamesCatalog';
import { BADGES } from '../data/badges';
import {
  FirmCareerState,
  getClientBest,
  SpecializedClientId,
} from '../types/careerHub';
import {
  ClauseCheckerCategory,
  ClauseCompletionResult,
} from '../types/clauseChecker';
import { RiskControlResult } from '../data/workbenches/riskControlData';
import { earnedBadgeIds } from '../utils/badgeManager';
import { SavedGameSlot } from '../utils/saveManager';
import { TrophyRoom } from './TrophyRoom';
import { ReadingPreferencesControls } from './ReadingPreferencesControls';

const AuditAnalyticsSection = lazy(() =>
  import('./AuditAnalyticsSection').then((m) => ({
    default: m.AuditAnalyticsSection,
  }))
);

export interface AuditCampaignDashboardProps {
  firmCareer: FirmCareerState;
  savedGames: SavedGameSlot[];
  clauseResults?: Partial<Record<ClauseCheckerCategory, ClauseCompletionResult>>;
  sa330Result?: RiskControlResult | null;
  onLaunchLevel: (levelId: CaGameId) => void;
  onResumeSavedGame: (slot: SavedGameSlot) => void;
  onOpenCaFinal: () => void;
  onBackToStudio: () => void;
  onOpenHowToPlay: () => void;
}

type DashboardMode = 'guided' | 'library';
type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';
type LibraryCategoryId =
  | 'fieldwork'
  | 'individual-sa'
  | 'core-sa'
  | 'specialized-entities'
  | 'special-engagements';
type LibraryFilterId = 'all' | LibraryCategoryId;

interface CampaignStep {
  stepNumber: number;
  id: string;
  chapterLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: string;
  difficulty: DifficultyLevel;
  levelId: CaGameId;
}

interface LibraryCardItem {
  id: string;
  category: LibraryCategoryId;
  levelId: CaGameId;
  clientId?: SpecializedClientId;
  clauseCategory?: ClauseCheckerCategory;
  isSa330?: boolean;
  isMainStory?: boolean;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  difficulty: DifficultyLevel;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const CAMPAIGN_STEPS: CampaignStep[] = [
  {
    stepNumber: 1,
    id: 'step-sa200',
    chapterLabel: 'Chapter 1: Introduction to Audit',
    shortLabel: 'SA 200 Basics',
    title: "SA 200 — The Auditor's Compass",
    subtitle: 'Reasonable Assurance, Inherent Limitations & Skepticism',
    description:
      'Learn the core objectives of an audit, the difference between reasonable and absolute assurance, and how to maintain professional skepticism.',
    estimatedMinutes: '5 mins',
    difficulty: 'Easy',
    levelId: 'core-sa200',
  },
  {
    stepNumber: 2,
    id: 'step-caro',
    chapterLabel: 'Chapter 2: Statutory Reporting',
    shortLabel: 'CARO 2020',
    title: 'CARO 2020 — The Clause Checker',
    subtitle: 'Rapid-Fire Statutory Violation Spotting',
    description:
      'Master high-frequency CARO 2020 reporting traps across PPE verification, cash losses, statutory dues, and fraud clauses without falling for distractors.',
    estimatedMinutes: '10 mins',
    difficulty: 'Medium',
    levelId: 'clause-checker-caro',
  },
  {
    stepNumber: 3,
    id: 'step-schedule-iii',
    chapterLabel: 'Chapter 3: Audit of Financial Statements',
    shortLabel: 'Schedule III',
    title: 'Schedule III — The Trial Balance Trap',
    subtitle: 'Vouching Assertions, Equity & Revenue Cut-Off',
    description:
      'Inspect real Schedule III working papers—catch invalid Sweat Equity resolutions, consigned inventory ownership traps, and March 31 revenue cut-off distortions.',
    estimatedMinutes: '12 mins',
    difficulty: 'Medium',
    levelId: 'specialized-schedule-iii',
  },
  {
    stepNumber: 4,
    id: 'step-kaveri',
    chapterLabel: 'Chapter 4: Full Statutory Engagement',
    shortLabel: 'Kaveri Spinning',
    title: 'Kaveri Spinning — The 44-Day Main Story',
    subtitle: 'Flagship Statutory Audit (SA 200 to SA 700)',
    description:
      'Lead a complete 44-day statutory audit across 21 working papers—verify warehouse bins, uncover related-party fraud, test going concern, and draft the final opinion.',
    estimatedMinutes: '25 mins',
    difficulty: 'Hard',
    levelId: 'audit-desk-full',
  },
  {
    stepNumber: 5,
    id: 'step-bank-audit',
    chapterLabel: 'Chapter 5: Special Sector Mastery',
    shortLabel: 'Bank Audit',
    title: 'Bank Audit — The NPA Classifier',
    subtitle: 'RBI IRAC Norms, Provisioning & LFAR',
    description:
      'Classify randomized bank advances into Standard, Sub-Standard, Doubtful, and Loss buckets under the 90-day RBI rule, compute provisioning, and complete the LFAR.',
    estimatedMinutes: '12 mins',
    difficulty: 'Hard',
    levelId: 'specialized-bank-npa',
  },
];

const LIBRARY_CATEGORIES: {
  id: LibraryCategoryId;
  shortLabel: string;
  label: string;
  caption: string;
}[] = [
  {
    id: 'fieldwork',
    shortLabel: 'Field Work & Real Cases',
    label: 'Field Work and Real-Life Cases',
    caption:
      'Hands-on Verification Desk labs: vouching, stock count, BRS tracing, payroll ghosts, and real-life-inspired CA Final fraud cases.',
  },
  {
    id: 'individual-sa',
    shortLabel: 'Individual SAs',
    label: 'Individual SA Chapters (Focused Runs)',
    caption:
      'Jump directly into any single Standard on Auditing—from SA 210 Engagement Gate to SA 700/705 Audit Reporting.',
  },
  {
    id: 'core-sa',
    shortLabel: 'Core & Verification',
    label: 'Core Engagements, Clause Checkers & Verification Labs',
    caption:
      'Full 44-day Kaveri engagement, CARO 2020, Company Audit, SA 330 Control Room, SA 510/610/265, and Schedule III.',
  },
  {
    id: 'specialized-entities',
    shortLabel: 'Specialized Entities',
    label: 'Specialized Entities (Chapter 10)',
    caption: 'Sector-specific audit procedures for NGOs, Hospitals, and Hospitality.',
  },
  {
    id: 'special-engagements',
    shortLabel: 'Special Engagements',
    label: 'Special Engagements (Chapters 8, 9, 11 & 12)',
    caption: 'Bank NPA classification, SA 299 Joint Audit, Forensic Money Trail, and Professional Ethics.',
  },
];

const LIBRARY_ITEMS: LibraryCardItem[] = [
  // Individual SA Chapters (Standalone Workbenches + Focused Kaveri Runs)
  {
    id: 'lib-sa200-standalone',
    category: 'individual-sa',
    levelId: 'core-sa200',
    clientId: 'sa200',
    code: 'SA 200 · Standalone Lab',
    title: "SA 200 — The Auditor's Compass",
    subtitle: 'Inherent Limitations & Skepticism Dial',
    description:
      'Reject TechNova’s 100% Accuracy Certificate demand and pass the MD’s 20-year debtor skepticism test.',
    difficulty: 'Easy',
    Icon: Compass,
  },
  {
    id: 'lib-sa210',
    category: 'individual-sa',
    levelId: 'audit-desk-sa210',
    code: 'SA 210 · WP-00A / 00B',
    title: 'SA 210 — The Engagement Gate',
    subtitle: 'Preconditions & Engagement Letter Markup',
    description:
      'Verify engagement preconditions, contact outgoing auditor Engagement Partner Suresh Iyer, catch 5 letter traps, and handle scope limits.',
    difficulty: 'Easy',
    Icon: ShieldCheck,
  },
  {
    id: 'lib-sa220-standalone',
    category: 'individual-sa',
    levelId: 'core-sa220',
    clientId: 'sa220',
    code: 'SA 220 · Standalone Lab',
    title: 'SA 220 — Quality Control Board',
    subtitle: 'NBFC Team Staffing & EQCR Success Fee',
    description:
      'Staff a high-risk NBFC audit across 4 roles while avoiding share-ownership conflicts and contingent success fees.',
    difficulty: 'Easy',
    Icon: Users,
  },
  {
    id: 'lib-sa230',
    category: 'individual-sa',
    levelId: 'audit-desk-sa230',
    code: 'SA 230 · WP-REV',
    title: 'SA 230 — The Paper Trail',
    subtitle: 'Audit Documentation & 60-Day Assembly',
    description:
      'Review Arjun’s draft working papers for Experienced Auditor flaws, issue review notes, and handle post-assembly edits.',
    difficulty: 'Medium',
    Icon: FileCheck2,
  },
  {
    id: 'lib-sa300-standalone',
    category: 'individual-sa',
    levelId: 'core-sa300',
    clientId: 'sa300',
    code: 'SA 300 · Standalone Lab',
    title: 'SA 300 — The Strategy Board',
    subtitle: '100-Hour Risk-Based Budget Allocation',
    description:
      'Allocate 100 audit hours across high-risk and low-risk accounts using live sliders without falling for equal-split traps.',
    difficulty: 'Easy',
    Icon: Sliders,
  },
  {
    id: 'lib-sa315-320',
    category: 'individual-sa',
    levelId: 'audit-desk-planning',
    code: 'SA 315 / 320 · WP-P1–P4',
    title: 'SA 315 & SA 320 — Risk & Materiality',
    subtitle: 'Risk Matrix, Control Tests & 400-Hr Plan',
    description:
      'Assess inherent risks from client interviews, catch segregation-of-duties failures, set materiality, and allocate hours.',
    difficulty: 'Medium',
    Icon: Sliders,
  },
  {
    id: 'lib-sa500-standalone',
    category: 'individual-sa',
    levelId: 'core-sa500',
    clientId: 'sa500',
    code: 'SA 500 · Standalone Lab',
    title: 'SA 500 — The Evidence Lab',
    subtitle: 'Hierarchy of Evidence & Assertions',
    description:
      'Sort 6 evidence items onto Inventory Existence, Receivables Valuation, and Building Rights while rejecting oral claims.',
    difficulty: 'Easy',
    Icon: FileSearch,
  },
  {
    id: 'lib-audit-evidence-random',
    category: 'individual-sa',
    levelId: 'audit-evidence-lab',
    clientId: 'audit-evidence-lab',
    code: 'C01–C40 · Random Lab',
    title: 'Random Audit-Evidence Case (C01–C40)',
    subtitle: 'Seeded Random Generator · 104 Bills & Relation Graph',
    description:
      'Launch a randomised non-repeating audit case with balanced statements, 104 reconciled bills, 10 testimonies, and 22+ distractors. File relations before unlocking the hidden answer key.',
    difficulty: 'Hard',
    Icon: Shuffle,
  },
  {
    id: 'lib-sa505',
    category: 'individual-sa',
    levelId: 'audit-desk-sa505',
    code: 'SA 505 · WP-E1',
    title: 'SA 505 — The Mailroom',
    subtitle: 'External Confirmations & Bank Pledge',
    description:
      'Sample 42 debtors, choose positive vs. negative requests, run alternative procedures, and expose an undisclosed bank pledge.',
    difficulty: 'Medium',
    Icon: Mail,
  },
  {
    id: 'lib-sa501',
    category: 'individual-sa',
    levelId: 'audit-desk-sa501',
    code: 'SA 501 · WP-02',
    title: 'SA 501 — The Warehouse',
    subtitle: '24-Bin Inventory Observation & Locked Bin 22',
    description:
      'Inspect physical inventory bins, detect whiteout tampering, unlock Bin 22 water damage, and exclude consignment stock.',
    difficulty: 'Hard',
    Icon: Warehouse,
  },
  {
    id: 'lib-sa520-standalone',
    category: 'individual-sa',
    levelId: 'core-sa520',
    clientId: 'sa520',
    code: 'SA 520 · Standalone Lab',
    title: 'SA 520 — Analytical Dashboard',
    subtitle: 'Retail Ratios & Channel-Stuffing Risk',
    description:
      'Spot the +300% Trade Receivables divergence against +15% Revenue and corroborate management’s claim under SA 520 ¶7.',
    difficulty: 'Easy',
    Icon: BarChart3,
  },
  {
    id: 'lib-sa530-standalone',
    category: 'individual-sa',
    levelId: 'core-sa530',
    clientId: 'sa530',
    code: 'SA 530 · Standalone Lab',
    title: 'SA 530 — Sampling Simulator',
    subtitle: 'Sample Size Slider & Error Projection',
    description:
      'Pick an optimal sample size from 5,000 invoices, inspect 3 missing GRNs, and project the misstatement to the population.',
    difficulty: 'Medium',
    Icon: FlaskConical,
  },
  {
    id: 'lib-warroom',
    category: 'individual-sa',
    levelId: 'audit-desk-warroom',
    code: 'SA 315 / 500 / 505 / 230 · WP-WAR',
    title: 'The Audit War Room',
    subtitle: 'Day 12 Multi-Tasking Kanban & Interviews',
    description:
      'Juggle 3 parallel fieldwork tracks on a strict 10-token budget, run live staff interviews, and attach SA 230 documentation.',
    difficulty: 'Hard',
    Icon: LayoutGrid,
  },
  {
    id: 'lib-sa550',
    category: 'individual-sa',
    levelId: 'audit-desk-sa550',
    code: 'SA 550 · WP-E4',
    title: 'SA 550 — The Hidden Web',
    subtitle: 'Related Parties & Arm’s Length Lab',
    description:
      'Search corporate registries to trace ₹11.7 Cr of undisclosed related-party dealings, yarn premiums, and MD pushback.',
    difficulty: 'Hard',
    Icon: Network,
  },
  {
    id: 'lib-sa570',
    category: 'individual-sa',
    levelId: 'audit-desk-sa570',
    code: 'SA 570 · WP-E5',
    title: 'SA 570 — The Distress Signal',
    subtitle: 'Going Concern Ratios & Covenant Breaches',
    description:
      'Calculate distress ratios, expose 3 Deccan Commercial Bank covenant breaches, verify verbal loan claims, and test management’s survival plans.',
    difficulty: 'Hard',
    Icon: AlertTriangle,
  },
  {
    id: 'lib-sa450',
    category: 'individual-sa',
    levelId: 'audit-desk-sa450',
    code: 'SA 450 · WP-C1',
    title: 'SA 450 — The Misstatement Ledger',
    subtitle: '8-Item Aggregation & TCWG Communication',
    description:
      'Classify factual, judgmental, and projected misstatements, aggregate ₹1.56 Cr above materiality, and report to TCWG.',
    difficulty: 'Hard',
    Icon: ClipboardCheck,
  },
  {
    id: 'lib-sa560',
    category: 'individual-sa',
    levelId: 'audit-desk-sa560',
    code: 'SA 560 · WP-C2',
    title: 'SA 560 — The Calendar',
    subtitle: 'Subsequent Events (Mar 31 – May 15)',
    description:
      'Classify 6 post-balance-sheet events into Adjusting vs. Non-Adjusting disclosures and verify legal and insurer finality.',
    difficulty: 'Medium',
    Icon: Calendar,
  },
  {
    id: 'lib-sa580',
    category: 'individual-sa',
    levelId: 'audit-desk-sa580',
    code: 'SA 580 · WP-C3',
    title: 'SA 580 — The Signature',
    subtitle: 'Written Representations & MD Refusal',
    description:
      'Fix 6 defects in management’s representation letter, reject responsibility traps, and escalate fraud-clause refusals.',
    difficulty: 'Medium',
    Icon: FileSignature,
  },
  {
    id: 'lib-sa700',
    category: 'individual-sa',
    levelId: 'audit-desk-sa700',
    code: 'SA 700 / 705 · WP-R1',
    title: 'SA 700 / 705 — The Report',
    subtitle: 'Adverse Opinion, 8-Slot Builder & EOM',
    description:
      'Assemble the statutory Independent Auditor’s Report, quantify ₹4.86 Cr basis points, add SA 706 EOM, and resist pressure.',
    difficulty: 'Hard',
    Icon: Scale,
  },
  {
    id: 'lib-sa701-standalone',
    category: 'individual-sa',
    levelId: 'core-sa701',
    clientId: 'sa701',
    code: 'SA 701 / 706 · Standalone Lab',
    title: 'SA 701 & 706 — KAM & EOM Builder',
    subtitle: 'Listed Report Placement & Non-Modification',
    description:
      'Identify Derivatives Valuation as KAM, place Going Concern in EOM, and include the mandatory SA 706 non-modification clause.',
    difficulty: 'Medium',
    Icon: FileText,
  },
  {
    id: 'lib-sandbox',
    category: 'individual-sa',
    levelId: 'audit-desk-practice',
    code: 'SA 200–706 · All 21 WPs',
    title: 'Audit Standards Sandbox',
    subtitle: 'Open-Binder Exam Revision Mode',
    description:
      'Open all 21 working papers at once so you can jump freely between any SA chapter without sequential sign-off locks.',
    difficulty: 'Easy',
    Icon: Layers,
  },

  // Core SAs & Verification Labs
  {
    id: 'lib-kaveri',
    category: 'core-sa',
    levelId: 'audit-desk-full',
    isMainStory: true,
    code: 'SA 200–700 · Flagship',
    title: 'Kaveri Spinning & Weaves',
    subtitle: '44-Day Statutory Audit Story',
    description:
      'Complete 21-working-paper statutory audit covering preconditions, evidence, confirmations, and final reporting.',
    difficulty: 'Hard',
    Icon: Factory,
  },
  {
    id: 'lib-caro',
    category: 'core-sa',
    levelId: 'clause-checker-caro',
    clauseCategory: 'caro',
    code: 'CARO 2020 · Statutory',
    title: 'CARO 2020 — Clause Checker',
    subtitle: 'Verdict, Sub-Clause & Reporting Action',
    description:
      'Rapid-fire statutory violation spotting across PPE, cash losses, loans, and statutory dues.',
    difficulty: 'Medium',
    Icon: Scale,
  },
  {
    id: 'lib-company-checker',
    category: 'core-sa',
    levelId: 'clause-checker-company',
    clauseCategory: 'company',
    code: 'Sec. 139–144 · Company Audit',
    title: 'Company Audit — Compliance Checker',
    subtitle: 'Auditor Rotation, AGM & Sec. 144 Bars',
    description:
      'Drill individual vs. firm auditor rotation limits, post-2017 AGM ratification rules, and prohibited non-audit services.',
    difficulty: 'Easy',
    Icon: Building2,
  },
  {
    id: 'lib-ethics-checker',
    category: 'core-sa',
    levelId: 'clause-checker-ethics',
    clauseCategory: 'ethics',
    code: 'CA Act 1949 · Schedules',
    title: 'Misconduct Clause Checker',
    subtitle: 'First & Second Schedule Clauses',
    description:
      'Classify disciplinary cases across First & Second Schedule clauses, Sec. 141 disqualifications, and Council guidelines.',
    difficulty: 'Medium',
    Icon: Gavel,
  },
  {
    id: 'lib-sched-1',
    category: 'core-sa',
    levelId: 'specialized-schedule-iii',
    clientId: 'schedule-iii',
    code: 'Schedule III · Part 1',
    title: 'Schedule III Board (Part 1)',
    subtitle: 'Share Capital, PPE & Revenue Cut-Off',
    description:
      'Audit 12 Schedule III cases including Sweat Equity Sec. 54, Share Discount Sec. 53, and Consignment Stock.',
    difficulty: 'Easy',
    Icon: FileSpreadsheet,
  },
  {
    id: 'lib-sched-2',
    category: 'core-sa',
    levelId: 'specialized-schedule-iii-part2',
    clientId: 'schedule-iii-part2',
    code: 'Schedule III · Part 2',
    title: 'Schedule III Board (Part 2)',
    subtitle: 'MSME Payables, CWIP & Deferred Tax',
    description:
      'Verify MSME delayed interest, current maturities of loans, contingent liabilities, CWIP ageing, and DTA.',
    difficulty: 'Medium',
    Icon: ClipboardCheck,
  },
  {
    id: 'lib-sa330',
    category: 'core-sa',
    levelId: 'sa330-control-room',
    isSa330: true,
    code: 'SA 330 · Strategy',
    title: 'SA 330 — The Control Room',
    subtitle: '24-Token Audit Risk Allocation',
    description:
      'Triage inherent risks, spot control design red herrings, and allocate substantive testing tokens under budget.',
    difficulty: 'Hard',
    Icon: Sliders,
  },
  {
    id: 'lib-sa510',
    category: 'core-sa',
    levelId: 'core-sa510',
    clientId: 'sa510',
    code: 'SA 510 & SA 710',
    title: 'First-Year Audit Workbench',
    subtitle: 'Opening Balances & Comparatives',
    description:
      'Navigate predecessor auditor disputes, verify opening inventory, and handle WDV-to-SLM restatements.',
    difficulty: 'Medium',
    Icon: BookOpen,
  },
  {
    id: 'lib-sa610',
    category: 'core-sa',
    levelId: 'core-sa610',
    clientId: 'sa610',
    code: 'SA 610 · Reliance',
    title: 'Internal Audit Evaluator',
    subtitle: 'Objectivity, Competence & Direct Assistance',
    description:
      'Evaluate internal audit independence and decide where statutory reliance is permitted or barred.',
    difficulty: 'Easy',
    Icon: ShieldCheck,
  },
  {
    id: 'lib-sa265',
    category: 'core-sa',
    levelId: 'core-sa265',
    clientId: 'sa265',
    code: 'SA 265 · TCWG',
    title: 'Management Letter Drafter',
    subtitle: 'Communicating Control Deficiencies',
    description:
      'Classify significant control deficiencies and issue written SA 265 notices to Those Charged With Governance.',
    difficulty: 'Medium',
    Icon: FolderOpen,
  },

  // Specialized Entities
  {
    id: 'lib-ngo',
    category: 'specialized-entities',
    levelId: 'specialized-ngo',
    clientId: 'ngo',
    code: 'Ch. 10 · NGO Audit',
    title: 'Aasha Foundation',
    subtitle: 'Restricted Grants & FCRA Compliance',
    description:
      'Trace restricted FCRA and CSR funds and catch grant diversions to non-charitable expenses.',
    difficulty: 'Easy',
    Icon: HeartHandshake,
  },
  {
    id: 'lib-hospital',
    category: 'specialized-entities',
    levelId: 'specialized-hospital',
    clientId: 'hospital',
    code: 'Ch. 10 · Hospital Audit',
    title: 'City Care Hospital',
    subtitle: 'TPA Claims & Pharmacy Stock',
    description:
      'Match TPA insurance claims against IPD billing and catch expired drug inventory write-offs.',
    difficulty: 'Medium',
    Icon: Stethoscope,
  },
  {
    id: 'lib-hotel',
    category: 'specialized-entities',
    levelId: 'specialized-hotel',
    clientId: 'hotel',
    code: 'Ch. 10 · Hotel Audit',
    title: 'Grand Palace Hotel',
    subtitle: 'Occupancy Logs & Cash Skimming',
    description:
      'Analyze PMS room occupancy against bank deposits to expose complimentary room abuse and skimming.',
    difficulty: 'Medium',
    Icon: BedDouble,
  },

  // Special Engagements
  {
    id: 'lib-bank',
    category: 'special-engagements',
    levelId: 'specialized-bank-npa',
    clientId: 'bank-npa',
    code: 'Ch. 9 · Bank Audit',
    title: 'Kaveri Finance Ltd.',
    subtitle: 'RBI IRAC Norms, NPA & LFAR',
    description:
      'Classify 5 randomized loans under the 90-day NPA rule, calculate provisioning %, and complete the LFAR.',
    difficulty: 'Medium',
    Icon: Landmark,
  },
  {
    id: 'lib-joint',
    category: 'special-engagements',
    levelId: 'specialized-joint',
    clientId: 'joint',
    code: 'Beyond Inter syllabus (enrichment)',
    title: 'Bharat Steel Ltd.',
    subtitle: 'Joint Audit Division & Liability',
    description:
      'Divide 4 steel divisions with Agarwal & Co., escalate cross-division fraud, and navigate joint liability.',
    difficulty: 'Hard',
    Icon: Users,
  },
  {
    id: 'lib-forensic',
    category: 'special-engagements',
    levelId: 'specialized-forensic',
    clientId: 'forensic',
    code: 'Beyond Inter syllabus (enrichment)',
    title: 'Ghost Traders',
    subtitle: 'Forensic Money Trail & ADT-4',
    description:
      'Trace layered shell vendor payments, document SA 240 fraud evidence, and trigger Sec. 143(12) reporting.',
    difficulty: 'Hard',
    Icon: FileSearch,
  },
  {
    id: 'lib-ethics',
    category: 'special-engagements',
    levelId: 'specialized-ethics-tribunal',
    clientId: 'ethics-tribunal',
    code: 'Ch. 11 · Ethics',
    title: 'The Ethics Tribunal',
    subtitle: 'ICAI 5 Threats & Safeguards',
    description:
      'Rule on 5 randomized independence dilemmas—from ₹15,000 Diwali gifts to CFO spouses—and defend firm ethics.',
    difficulty: 'Medium',
    Icon: Gavel,
  },
  {
    id: 'lib-lead',
    category: 'special-engagements',
    levelId: 'specialized-lead',
    clientId: 'lead',
    code: 'Beyond Inter syllabus (enrichment)',
    title: 'Kaveri Group (Inter)',
    subtitle: 'Component Auditors & Group Oversight',
    description:
      'Allocate review tokens across 3 subsidiary component auditors and evaluate group reliance vs. qualification.',
    difficulty: 'Hard',
    Icon: Network,
  },
  // Field Work & Real-Life Cases (Verification Desk Engine)
  {
    id: 'lib-fw-vouching',
    category: 'fieldwork',
    levelId: 'fieldwork-vouching',
    clientId: 'fw-vouching',
    code: 'SA 500 · 330 · 530 · Inter',
    title: 'The Vouching Desk',
    subtitle: 'Sahyadri Auto Components Pvt. Ltd.',
    description:
      'Vouch 8 sampled vouchers within 10h to catch revenue-expensed capex, FOB cut-off slips, undisclosed related parties, and duplicate altered freight bills.',
    difficulty: 'Medium',
    Icon: Receipt,
  },
  {
    id: 'lib-fw-stock',
    category: 'fieldwork',
    levelId: 'fieldwork-stock',
    clientId: 'fw-stock',
    code: 'SA 501 · 500 · 330 · Inter',
    title: 'Stock Count and Cut-off Lab',
    subtitle: 'Ganga Agro-Foods Ltd.',
    description:
      'Reconcile physical mill counts against books: catch silo shrinkage, third-party consignment stock, export cut-off double counting, and NRV write-downs.',
    difficulty: 'Medium',
    Icon: Package,
  },
  {
    id: 'lib-fw-bank',
    category: 'fieldwork',
    levelId: 'fieldwork-bank',
    clientId: 'fw-bank',
    code: 'SA 500 · 505 · 330 · Inter',
    title: 'Bank Reconciliation Trace',
    subtitle: 'Rajhans Exports Pvt. Ltd.',
    description:
      'Trace BRS items against April cut-off statements and direct bank confirmations to uncover bounced window-dressing cheques, kiting, stale cheques, and pledged FDs.',
    difficulty: 'Medium',
    Icon: Landmark,
  },
  {
    id: 'lib-fw-payroll',
    category: 'fieldwork',
    levelId: 'fieldwork-payroll',
    clientId: 'fw-payroll',
    code: 'SA 500 · 240 · 330 · Inter',
    title: 'The Payroll Ghost Hunt',
    subtitle: 'Orbit Contact Centres Pvt. Ltd.',
    description:
      'Cross-match BPO payroll against biometric logs, HR exits, and bank duplicates to expose ghost staff, terminated-employee diversion, and overdue EPF.',
    difficulty: 'Medium',
    Icon: Users,
  },
];

const DIFFICULTY_ACCENTS: Record<
  DifficultyLevel,
  { topBorder: string; text: string }
> = {
  Easy: {
    topBorder: 'border-t-4 border-t-emerald-500',
    text: 'text-emerald-700',
  },
  Medium: {
    topBorder: 'border-t-4 border-t-amber-500',
    text: 'text-amber-700',
  },
  Hard: {
    topBorder: 'border-t-4 border-t-rose-500',
    text: 'text-rose-700',
  },
};

export const AuditCampaignDashboard: React.FC<AuditCampaignDashboardProps> = ({
  firmCareer,
  savedGames,
  clauseResults,
  sa330Result,
  onLaunchLevel,
  onResumeSavedGame,
  onOpenCaFinal,
  onBackToStudio,
  onOpenHowToPlay,
}) => {
  // Default state MUST be Guided Journey
  const [mode, setMode] = useState<DashboardMode>('guided');
  const [libraryFilter, setLibraryFilter] = useState<LibraryFilterId>('all');
  const [showTrophyRoom, setShowTrophyRoom] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const unlockedBadgeCount = earnedBadgeIds().length;

  // Determine completion for each of the 5 linear campaign steps
  const stepCompletion = useMemo(() => {
    const sa200Done =
      Boolean(firmCareer.completedClients['sa200']) ||
      savedGames.some(
        (s) =>
          (s.gameId === 'audit-desk-sa210' || s.gameId === 'audit-desk-full') &&
          (s.phase === 'won' || s.signedOffCount >= 1)
      );
    const caroDone = Boolean(clauseResults?.caro);
    const schedDone = Boolean(firmCareer.completedClients['schedule-iii']);
    const kaveriDone = savedGames.some(
      (s) => s.gameId === 'audit-desk-full' && s.phase === 'won'
    );
    const bankDone = Boolean(firmCareer.completedClients['bank-npa']);

    return [sa200Done, caroDone, schedDone, kaveriDone, bankDone];
  }, [savedGames, clauseResults, firmCareer.completedClients]);

  // First uncompleted step is the current campaign step (or step 5 if all completed)
  const currentStepIndex = useMemo(() => {
    const idx = stepCompletion.findIndex((done) => !done);
    return idx === -1 ? CAMPAIGN_STEPS.length - 1 : idx;
  }, [stepCompletion]);

  const [focusedStepIndex, setFocusedStepIndex] = useState<number>(currentStepIndex);

  // Keep focused step valid if progression advances
  const activeStepIndex =
    focusedStepIndex <= currentStepIndex ? focusedStepIndex : currentStepIndex;
  const activeStep = CAMPAIGN_STEPS[activeStepIndex];
  const isAllCampaignDone = stepCompletion.every(Boolean);
  const completedStepCount = stepCompletion.filter(Boolean).length;

  const firmReputation = Math.max(
    0,
    Math.min(100, 100 - firmCareer.globalAuditRisk)
  );

  const matchingActiveSave = useMemo(() => {
    if (
      activeStep.levelId === 'audit-desk-full' ||
      activeStep.levelId === 'audit-desk-sa210'
    ) {
      return savedGames.find((s) => s.gameId === activeStep.levelId) ?? null;
    }
    return null;
  }, [activeStep.levelId, savedGames]);

  const getLibraryCompletion = (item: LibraryCardItem): { done: boolean; score?: string } => {
    if (item.clientId) {
      const best = getClientBest(firmCareer, item.clientId);
      if (best) {
        return {
          done: best.bestPassed,
          score: `Best ${best.bestScore}/${best.maxScore} · ${best.attempts}×`,
        };
      }
    }
    if (item.clauseCategory && clauseResults?.[item.clauseCategory]) {
      const r = clauseResults[item.clauseCategory]!;
      return { done: true, score: `${r.score}/${r.maxScore}` };
    }
    if (item.isSa330 && sa330Result) {
      return { done: true, score: `${sa330Result.score}/${sa330Result.maxScore}` };
    }
    if (item.isMainStory || item.category === 'individual-sa') {
      const won = savedGames.find(
        (s) => s.gameId === item.levelId && s.phase === 'won'
      );
      if (won) return { done: true, score: `${won.compliance}%` };
    }
    return { done: false };
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      {/* 1. Header & Mode Toggle ([Guided Journey] vs [Case Library]) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center justify-between md:justify-start gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToStudio}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Subjects</span>
            </button>

            <div className="min-w-0">
              <h1 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942] truncate">
                Audit &amp; Ethics Simulator
              </h1>
              <p className="hidden sm:block text-[11px] font-mono text-slate-500 tabular-nums">
                Deshmukh &amp; Associates · Firm Reputation {firmReputation}%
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
              <button
                type="button"
                onClick={onOpenHowToPlay}
                aria-label="How to Play"
                className="p-2 text-slate-500 hover:text-[#0F2942] cursor-pointer"
              >
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Controls: Guided Journey / Case Library Toggle + Trophies + How to Play */}
          <div className="flex items-center justify-between md:justify-end gap-2.5">
            <div
              role="tablist"
              aria-label="Audit dashboard view mode"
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

            <button
              type="button"
              onClick={() => setShowTrophyRoom(true)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-amber-900 bg-yellow-50 hover:bg-yellow-100 border border-yellow-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap tabular-nums"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>
                Trophies ({unlockedBadgeCount}/{BADGES.length})
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenHowToPlay}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-600 hover:text-[#0F2942] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>How to Play</span>
            </button>

            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-600 hover:text-[#0F2942] bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Rules &amp; Scoring</span>
            </button>

            <button
              type="button"
              onClick={onOpenCaFinal}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-semibold text-slate-600 hover:text-[#0F2942] bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Switch to CA Final →</span>
            </button>

            <ReadingPreferencesControls tone="light" />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* ==================== STATE 1: GUIDED JOURNEY (DEFAULT LINEAR VIEW) ==================== */}
        {mode === 'guided' && (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Calm Orientation Line */}
            <div className="text-center space-y-1.5">
              <p className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums">
                GUIDED CAMPAIGN · STEP {activeStep.stepNumber} OF {CAMPAIGN_STEPS.length} ({completedStepCount}/{CAMPAIGN_STEPS.length} COMPLETED)
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                {isAllCampaignDone
                  ? 'CA Inter Audit Campaign Mastered!'
                  : 'Your Next CA Inter Audit Assignment'}
              </h2>
            </div>

            {/* Single Large Focused Hero Card */}
            <article className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-emerald-500 shadow-lg shadow-slate-900/5 p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-semibold text-[#0F766E]">
                  {activeStep.chapterLabel}
                </span>
                <div className="flex items-center gap-2 text-slate-500">
                  <span
                    className={`font-semibold ${DIFFICULTY_ACCENTS[activeStep.difficulty].text}`}
                  >
                    {activeStep.difficulty}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activeStep.estimatedMinutes}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942] leading-tight">
                  {activeStep.title}
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  {activeStep.subtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                  {activeStep.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => onLaunchLevel(activeStep.levelId)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {stepCompletion[activeStepIndex]
                        ? 'Replay Assignment'
                        : 'Start Next Assignment'}
                    </span>
                  </button>

                  <button
                    type="button"
                    data-testid="audit-hub-randomize-case"
                    onClick={() => onLaunchLevel('audit-evidence-lab')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#0F2942] bg-amber-400 hover:bg-amber-300 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer whitespace-nowrap"
                  >
                    <Shuffle className="w-4 h-4" aria-hidden="true" />
                    <span>Randomize Case (C01–C40)</span>
                  </button>

                  {matchingActiveSave && (
                    <button
                      type="button"
                      onClick={() => onResumeSavedGame(matchingActiveSave)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] text-sm font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Resume Day {matchingActiveSave.auditDay}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {stepCompletion[activeStepIndex] && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Completed</span>
                  </span>
                )}
              </div>
            </article>

            {/* Visual Horizontal Progress Path */}
            <section aria-label="Campaign progress path" className="space-y-4">
              <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
                <div className="relative">
                  {/* Connecting Track Line (desktop) */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-5 left-10 right-10 h-0.5 bg-slate-200"
                  />

                  <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2 relative">
                    {CAMPAIGN_STEPS.map((step, idx) => {
                      const isDone = stepCompletion[idx];
                      const isCurrent = idx === currentStepIndex && !isDone;
                      const isLocked = idx > currentStepIndex && !isDone;
                      const isSelected = idx === activeStepIndex;

                      return (
                        <li key={step.id}>
                          <button
                            type="button"
                            disabled={isLocked}
                            onClick={() => setFocusedStepIndex(idx)}
                            className={`w-full flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 p-2.5 sm:p-1.5 rounded-lg transition-colors ${
                              isLocked
                                ? 'opacity-55 cursor-not-allowed'
                                : isSelected
                                  ? 'bg-emerald-50/80 sm:bg-transparent cursor-pointer'
                                  : 'hover:bg-slate-50 cursor-pointer'
                            }`}
                          >
                            <span
                              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 transition-all ${
                                isDone
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : isCurrent
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-4 ring-emerald-500/15'
                                    : 'bg-slate-100 border-slate-300 text-slate-400'
                              }`}
                            >
                              {isDone ? (
                                <Check className="w-4 h-4" aria-hidden="true" />
                              ) : isLocked ? (
                                <Lock className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <span className="font-mono text-xs font-bold">
                                  {step.stepNumber}
                                </span>
                              )}
                            </span>

                            <div className="text-left sm:text-center min-w-0">
                              <p
                                className={`text-xs font-semibold leading-snug ${
                                  isSelected
                                    ? 'text-[#0F2942]'
                                    : isLocked
                                      ? 'text-slate-400'
                                      : 'text-slate-700'
                                }`}
                              >
                                {step.shortLabel}
                              </p>
                              <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                                {isDone
                                  ? 'Done'
                                  : isCurrent
                                    ? 'Current'
                                    : 'Locked'}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              {/* Skip Ahead Link + Capstone Quick Entry */}
              <div className="text-center space-y-2.5 pt-1">
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setLibraryFilter('all');
                      setMode('library');
                    }}
                    className="text-xs sm:text-sm font-medium text-slate-500 hover:text-[#0F2942] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Already know this? Browse Individual SAs &amp; the Case Library instead.
                  </button>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onLaunchLevel('capstone-busy-season')}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-rose-700 hover:text-rose-800 transition-colors cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Or challenge the Ultimate Capstone: Busy Season Command Center →</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== STATE 2: CASE LIBRARY (ADVANCED FREE-PLAY GRID) ==================== */}
        {mode === 'library' && (
          <div className="space-y-10">
            {/* Top Banner: CA Inter Free Play */}
            <div className="rounded-xl bg-[#0B1120] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-slate-800">
              <div className="space-y-1">
                <p className="text-xs font-mono text-amber-400">
                  CA INTER AUDIT · CASE LIBRARY
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                  Browse All CA Inter Audit Workbenches
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Jump directly into any CA Inter Standard on Auditing, Fieldwork Lab, or Specialized Entity Audit.
                </p>
              </div>
            </div>

            {/* Ultimate Capstone Level: Busy Season Command Center */}
            <section className="rounded-2xl bg-[#070B14] text-white border-2 border-rose-500/80 shadow-xl shadow-rose-950/25 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 transition-all duration-200 hover:border-rose-400">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1.5 text-rose-400 font-bold uppercase tracking-wider">
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>ULTIMATE CAPSTONE LEVEL · HARD</span>
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-amber-300">15 Manager Attention Tokens</span>
                  {getClientBest(firmCareer, 'busy-season') && (
                    <>
                      <span className="text-slate-600">·</span>
                      <span className="text-emerald-400 font-semibold tabular-nums">
                        Best: {getClientBest(firmCareer, 'busy-season')!.bestScore}/100
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                  Busy Season Command Center — 4 Concurrent Audits
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Juggle Kaveri Spinning (SA 550/505), Aasha Foundation (SA 500/230), Grand Palace Hotel (SA 520/240), and Vindhya Tech (SA 510) simultaneously on April 15 while resisting Engagement Partner Ravi Sharma&apos;s fee-pressure pop-ups.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onLaunchLevel('capstone-busy-season')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-xs sm:text-sm font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-xl shadow-md shadow-rose-950/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Flame className="w-4 h-4" aria-hidden="true" />
                <span>Enter War Room</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </section>

            {/* Saved Engagement Files Strip (if any saves exist) */}
            {savedGames.length > 0 && (
              <section className="rounded-xl bg-white border border-slate-200 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#0F2942]">
                    Saved Engagement Files ({savedGames.length})
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500">
                    Click to resume
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {savedGames.slice(0, 3).map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => onResumeSavedGame(slot)}
                      className="text-left p-3.5 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#0F2942]/50 hover:bg-white transition-all cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0F2942] truncate">
                          {slot.slotName}
                        </span>
                        <span className="text-[10px] font-mono text-[#0F766E] shrink-0">
                          Day {slot.auditDay}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                        {slot.signedOffCount}/{slot.totalWps} WPs · Compliance {slot.compliance}%
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Category Filter Tabs */}
            <nav
              aria-label="Case Library categories"
              className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
            >
              {(
                [
                  { id: 'all' as LibraryFilterId, label: 'All Cases', count: LIBRARY_ITEMS.length },
                  ...LIBRARY_CATEGORIES.map((cat) => ({
                    id: cat.id as LibraryFilterId,
                    label: cat.shortLabel,
                    count: LIBRARY_ITEMS.filter((i) => i.category === cat.id).length,
                  })),
                ]
              ).map((tab) => {
                const isSelected = libraryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLibraryFilter(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#0F2942] text-white border-[#0F2942]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0F2942]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        isSelected ? 'text-slate-300' : 'text-slate-400'
                      }`}
                    >
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Categorized Library Grids */}
            {LIBRARY_CATEGORIES.filter(
              (cat) => libraryFilter === 'all' || libraryFilter === cat.id
            ).map((cat) => {
              const items = LIBRARY_ITEMS.filter((i) => i.category === cat.id);
              return (
                <section key={cat.id} className="space-y-4">
                  <div className="border-b border-slate-200 pb-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
                      {cat.label}
                    </h3>
                    <p className="text-xs text-slate-500">{cat.caption}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((item) => {
                      const CardIcon = item.Icon;
                      const diff = DIFFICULTY_ACCENTS[item.difficulty];
                      const completion = getLibraryCompletion(item);

                      return (
                        <article
                          key={item.id}
                          className={`relative rounded-xl bg-white border border-slate-200 ${diff.topBorder} p-5 flex flex-col justify-between gap-5 transition-all duration-200 ease-out hover:scale-[1.02] motion-reduce:hover:scale-100 hover:shadow-lg hover:shadow-slate-900/5`}
                        >
                          {completion.done && (
                            <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono font-semibold animate-wp-signoff-stamp wp-signoff-sheen">
                              <Check className="w-3 h-3 shrink-0 animate-wp-check-pop" aria-hidden="true" />
                              <span>Signed Off</span>
                            </span>
                          )}

                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                                <CardIcon
                                  className="w-5 h-5 text-[#0F2942]"
                                  aria-hidden={true}
                                />
                              </div>
                              <div className="min-w-0 flex-1 pr-20">
                                <p className="text-[11px] font-mono text-slate-500 truncate">
                                  {item.code}
                                </p>
                                <p
                                  className={`text-[11px] font-mono font-semibold mt-0.5 ${diff.text}`}
                                >
                                  {item.difficulty}
                                </p>
                              </div>
                            </div>

                            <div className="space-y-0.5">
                              <h4 className="font-editorial text-lg font-semibold text-[#0F2942] leading-snug">
                                {item.title}
                              </h4>
                              <p className="text-xs font-medium text-[#0F766E]">
                                {item.subtitle}
                              </p>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                              {completion.score
                                ? `Record: ${completion.score}`
                                : 'Ready'}
                            </span>
                            <button
                              type="button"
                              onClick={() => onLaunchLevel(item.levelId)}
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[42px] text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Launch Case File</span>
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-slate-200">
          <Suspense
            fallback={
              <div className="rounded-xl bg-white border border-slate-200 p-6 text-xs font-mono text-slate-500">
                Loading engagement analytics…
              </div>
            }
          >
            <AuditAnalyticsSection
              firmCareer={firmCareer}
              savedGames={savedGames}
              clauseResults={clauseResults}
              sa330Result={sa330Result}
              onStartPrimary={() => onLaunchLevel(activeStep.levelId)}
            />
          </Suspense>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
          <p className="font-medium text-slate-600">
            Audit &amp; Ethics Simulator · Deshmukh &amp; Associates Training Desk
          </p>
          <p>
            Disclaimer: Independent educational simulation; not affiliated with or endorsed by ICAI.
          </p>
        </div>
      </footer>
      <TrophyRoom
        open={showTrophyRoom}
        onClose={() => setShowTrophyRoom(false)}
      />
      <RulesScoringModal
        open={showRulesModal}
        initialTab="audit"
        onClose={() => setShowRulesModal(false)}
      />
    </div>
  );
};

export default AuditCampaignDashboard;
