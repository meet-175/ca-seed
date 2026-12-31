import type { InterCaseDefinition } from '../types';
import { GAP_ETHICS_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_ETHICS_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_ETHICS_CALCULATIONS,
  GAP_ETHICS_DECISIONS,
  GAP_ETHICS_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_ETHICS_DEBRIEF_ISSUES,
  GAP_ETHICS_FOLLOW_UP_QUESTIONS,
  GAP_ETHICS_INTER_SUPPORT,
  GAP_ETHICS_WRITTEN_QUESTIONS,
} from './report';

export const GAP_ETHICS_CASE: InterCaseDefinition = {
  id: 'gap-ethics',
  clientId: 'gap-ethics',
  caseCode: 'INT-ETHICS',
  mode: 'inter',
  title: 'Code of Ethics: The Practice Under Review',
  subtitle:
    'First & Second Schedules, Regulation 192 Exemptions, Independence, Fees, Publicity & Outgoing Auditor Rules',
  auditType:
    'Practice Ethics & Peer Review — Chartered Accountants Act, 1949 & Companies Act, 2013',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_ETHICS_INTER_SUPPORT,

  briefing: {
    clientName: 'M/s Kulkarni, Verma & Co., Chartered Accountants',
    entityProfile:
      '3-Partner CA Practice · ₹160.00 Lakhs Annual Gross Fees · 8 Ethics Review Files (SIT-01 to SIT-08) · Pune',
    roleTitle: 'Practice Quality & Ethics Reviewer — ICAI Panel Desk',
    reportingPeriod: 'FY 2025–26 Practice Inspection Cycle',
    applicableStandards: [
      'Chartered Accountants Act, 1949 — First & Second Schedules and Sec. 21A / 21B',
      'CA Regulations, 1988 — Regulation 192 Proviso (Percentage Fee Exemptions)',
      'Companies Act, 2013 — Sec. 141(3)(d)(ii) Indebtedness & Sec. 144 Prohibited Non-Audit Services',
      'ICAI Council General Guidelines (Pull-Model Website, Clause 8 Delivery, 40% Fee Cap & 2026 ₹5 L Limit)',
    ],
    background: [
      'You are appointed Practice Reviewer examining FY 2025–26 engagement files of M/s Kulkarni, Verma & Co., Chartered Accountants (a fictional 3-partner Pune firm billing ₹160.00 Lakhs across 22 client mandates, including 8 flagged situations SIT-01 to SIT-08).',
      'At first glance, the Practice Fee Ledger (EX-01) contains a suspicious "1.5% Contingent Billing" (SIT-01: Sahyadri Plastics ₹3.00 L) alongside an innocent-looking "Process Review" contract (SIT-02: Vindhya Ceramics ₹9.00 L + ₹6.00 L).',
      'Inspect the Engagement Letters (EX-03), Partner Emails (EX-02), Website Capture (EX-04), and Rebuttals (EX-05), clear the genuinely permitted acts, identify every First & Second Schedule breach, handle pushbacks from Engagement Partner Rohan Kulkarni and Engagement Partner Tarun Mehta, and issue your Peer Review Decision Register across all 8 situations.',
    ],
    objectives: [
      'Solve the hidden twist across EX-01 and EX-03: clear SIT-01 (Reg. 192 Liquidator) & SIT-04 (Pull-Model website) while catching prohibited Internal Audit in SIT-02 (Sec. 144).',
      'Compute Sahyadri Liquidator fee (₹3.00 L), Konkan Infra fee share (45.00% > 40% cap), and total tainted billing (₹116.00 L).',
      'Classify all 8 situations accurately between First Schedule (Board of Discipline) and Second Schedule (Disciplinary Committee).',
      'Draft the complete 8-situation Peer Review Decision Register stating Misconduct Yes/No, exact Clause, and disciplinary consequence.',
    ],
    financialSnapshot: [
      {
        label: 'Annual Firm Gross Fees',
        value: '₹160.00 Lakhs',
        sublabel: 'EX-01 Practice Fee Ledger (FY26)',
      },
      {
        label: 'Permitted vs Questioned Fee',
        value: '₹3.00 L (1.50% × ₹200 L)',
        sublabel: 'SIT-01 Sahyadri Liquidator Mandate',
      },
      {
        label: 'Konkan Infra Group Share',
        value: '₹72.00 L / ₹160.00 L',
        sublabel: 'Audit ₹14 + Tax ₹4 + Adv ₹54 L',
      },
      {
        label: 'Partner Loan (SIT-06)',
        value: '₹6.50 Lakhs @ 9.25%',
        sublabel: 'NBFC Audit Client Kaveri FinServe',
      },
    ],
    partnerMemo:
      'Review Board Chair Engagement Partner Devika Iyer: "Look past the Fee Ledger labels! Check the actual Engagement Letters, email delivery logs, and website banners—something that looks irregular on the ledger may be expressly permitted, while a clean-looking consulting fee may violate Section 144."',
  },

  exhibits: [...GAP_ETHICS_EXHIBITS_BATCH_1, ...GAP_ETHICS_EXHIBITS_BATCH_2],
  calculations: GAP_ETHICS_CALCULATIONS,
  decisions: GAP_ETHICS_DECISIONS,
  writtenQuestions: GAP_ETHICS_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_ETHICS_TESTING_WORKBOOK,
  debriefIssues: GAP_ETHICS_DEBRIEF_ISSUES,
  followUpQuestions: GAP_ETHICS_FOLLOW_UP_QUESTIONS,
};
