import type { InterCaseDefinition } from '../types';
import { GAP_BB_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_BB_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_BB_CALCULATIONS,
  GAP_BB_DECISIONS,
  GAP_BB_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_BB_DEBRIEF_ISSUES,
  GAP_BB_FOLLOW_UP_QUESTIONS,
  GAP_BB_INTER_SUPPORT,
  GAP_BB_WRITTEN_QUESTIONS,
} from './report';

export const GAP_BANK_BRANCH_CASE: InterCaseDefinition = {
  id: 'gap-bank-branch',
  clientId: 'gap-bank-branch',
  caseCode: 'INT-BANK-BR',
  mode: 'inter',
  title: 'Bank Branch Statutory Audit',
  subtitle:
    'Advances Sample, Drawing Power, Cash & HO Investments, Inter-Branch Window-Dressing, MOC & LFAR Reporting',
  auditType:
    'Statutory Branch Audit of a Commercial Bank — RBI IRAC, MOC & LFAR (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_BB_INTER_SUPPORT,

  briefing: {
    clientName: 'Narmada National Bank Ltd. — Nashik Industrial Main Branch (0418)',
    entityProfile:
      'Public/Commercial Bank Main Branch · ₹14,200.00 Lakhs Reported Advances · ₹48.50 Lakhs Cash · Nashik',
    roleTitle: 'Statutory Branch Auditor — Commercial Banking Audit Desk',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'RBI Master Circular on Income Recognition, Asset Classification & Provisioning (IRAC)',
      'ICAI Guidance Note on Audit of Banks & Revised Long Form Audit Report (LFAR) Format',
      'SA 500 (Audit Evidence), SA 560 (Subsequent Events) & SA 705 (Modified Branch Report)',
    ],
    background: [
      'You are leading the FY 2025–26 statutory branch audit of Narmada National Bank Ltd. — Nashik Industrial Main Branch (Branch Code 0418; Total Reported Advances ₹14,200.00 Lakhs = Standard ₹13,600 L + NPA ₹600 L; Branch Audit Materiality ₹15.00 Lakhs).',
      'Management presents a clean Vault Cash count (₹48.50 L vs ₹50.00 L retention limit), Nil branch proprietary investments (managed centrally at Mumbai HO Treasury), and a 5-loan advances sample led by ADV-01 Godavari Castings Pvt. Ltd. (CC reported Standard at ₹400.00 L inside its ₹450.00 L limit).',
      'Verify Drawing Power from Stock Statements (EX-02), cross-check Cash & Inter-Branch Reconciliation (EX-03) against the Loan Sample (EX-01) to catch a year-end window-dressing entry, resist Branch Manager and Regional Credit Head pushbacks (EX-05), and submit both your LFAR responses and Main Statutory Branch Audit Report + MOC.',
    ],
    objectives: [
      'Verify Cash (₹48.50 L), HO-held proprietary Investments (Nil; ₹14 L collateral), and Drawing Power on ADV-01 (₹300.00 L).',
      'Detect Inter-Branch Suspense entry IBA-3003 (₹100.00 L on 30 March, reversed 02 April) concealing ADV-01’s true ₹500.00 L balance & 104-day NPA status.',
      'Quantify the ₹73.40 L Sub-Standard NPA provision MOC shortfall and flag ADV-03 (135-day overdue stock statement) & ₹4.20 L aged inter-branch items.',
      'Refute Standard-classification & LFAR-only suppression pushbacks, and draft LFAR Sec. I–IV answers alongside the Main Branch Report & MOC.',
    ],
    financialSnapshot: [
      {
        label: 'Branch Advances (Reported)',
        value: '₹14,200.00 Lakhs',
        sublabel: 'Std ₹13,600 L · NPA ₹600 L (Mat ₹15 L)',
      },
      {
        label: 'ADV-01 Godavari Castings',
        value: '₹400.00 L (Booked 0.40%)',
        sublabel: 'Limit ₹450 L · Check DP & IBA-3003',
      },
      {
        label: 'Vault Cash / Limit (EX-03)',
        value: '₹48.50 L / ₹50.00 L',
        sublabel: 'Tallied 100% EOD 31 Mar 2026',
      },
      {
        label: 'Proprietary Branch Inv.',
        value: 'Nil (HO Treasury)',
        sublabel: '₹14.00 L Pledged NSCs Verified',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Never audit Cash Credit advances using the 31 March CBS balance alone! Always inspect the Inter-Branch Suspense schedule from 29 March to 03 April and recalculate Drawing Power from verified Stock Statements—window-dressing hides inside inter-branch clearing."',
  },

  exhibits: [...GAP_BB_EXHIBITS_BATCH_1, ...GAP_BB_EXHIBITS_BATCH_2],
  calculations: GAP_BB_CALCULATIONS,
  decisions: GAP_BB_DECISIONS,
  writtenQuestions: GAP_BB_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_BB_TESTING_WORKBOOK,
  debriefIssues: GAP_BB_DEBRIEF_ISSUES,
  followUpQuestions: GAP_BB_FOLLOW_UP_QUESTIONS,
};
