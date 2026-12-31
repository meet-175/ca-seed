import type { InterCaseDefinition } from '../types';
import { GAP_SA260_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA260_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA260_CALCULATIONS,
  GAP_SA260_DECISIONS,
  GAP_SA260_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA260_DEBRIEF_ISSUES,
  GAP_SA260_FOLLOW_UP_QUESTIONS,
  GAP_SA260_INTER_SUPPORT,
  GAP_SA260_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA260_CASE: InterCaseDefinition = {
  id: 'gap-sa260',
  clientId: 'gap-sa260',
  caseCode: 'INT-SA260',
  mode: 'inter',
  title: 'SA 260: Telling the Board',
  subtitle:
    'Matters to Communicate, Pre-Approval Timing, Listed-Entity Written Independence & Handling MD Suppression',
  auditType:
    'Statutory Audit — Governance Communication with TCWG (SA 260, SA 450 & SA 230)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA260_INTER_SUPPORT,

  briefing: {
    clientName: 'Deccan Precision Engineering Listed Ltd.',
    entityProfile:
      'LSE/MSE Listed Auto & Aerospace Component Manufacturer · ₹22,500.00 Lakhs Revenue · ₹900.00 Lakhs Draft PBT · Pune',
    roleTitle: 'Audit Senior — Audit Committee & Governance Reporting Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 260 (Revised) — Communication with Those Charged With Governance',
      'SA 450 — Evaluation of Misstatements Identified During the Audit',
      'SA 230 — Audit Documentation (Recording Oral & Written TCWG Communications)',
      'SA 705 — Modifications to the Opinion & Sec 177 / SEBI LODR',
    ],
    background: [
      'You are the Audit Senior closing the FY 2025–26 statutory audit of Deccan Precision Engineering Listed Ltd. (a fictional listed auto-component manufacturer in Chakan, Pune).',
      'Draft accounts report Revenue of ₹22,500.00 Lakhs and Draft Profit Before Tax (PBT) of ₹900.00 Lakhs. Planning materiality (EX-01) was communicated to Audit Committee Chair Dr. Shalini Gokhale on 10 November 2025 at 5% of Draft PBT = ₹45.00 Lakhs (PM ₹33.75 Lakhs; CTT ₹2.25 Lakhs).',
      'The Board is scheduled to approve the financial statements on 22 May 2026, following the 18 May Audit Committee review. However, pre-circulated Draft Audit Committee Minutes (EX-04) mention only a ₹29.00 L warranty variance and an "oral" independence remark—omitting an unadjusted ₹34.00 L export cut-off error (#INV-EXP-441) and CFO shipping-bill obstruction (EX-02).',
      'Review all eight exhibits, compute materiality and aggregate uncorrected misstatements, test timing, form (written vs oral), and file documentation rules, handle two pushbacks from MD Sanjay Kulkarni, and draft the formal SA 260 TCWG communication letter.',
    ],
    objectives: [
      'Distinguish core governance evidence (EX-01 to EX-06) from clean immaterial schedules (EX-07 and EX-08).',
      'Prepare mandatory SA 260 communications—significant findings, difficulties, aggregate uncorrected misstatements, and written listed-entity independence.',
      'Verify pre-approval timing (before 22 May 2026) and working-paper documentation rules for oral vs written Audit Committee exchanges.',
      'Reject MD Kulkarni’s push to drop #INV-EXP-441 (₹63.00 L aggregate > ₹45.00 L OM) or delay written reporting until June, and draft the SA 260 letter to Dr. Shalini Gokhale.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹22,500.00 / ₹900.00 L',
        sublabel: 'FY 2025–26 Draft P&L (EX-06)',
      },
      {
        label: 'Overall Materiality',
        value: '₹45.00 Lakhs',
        sublabel: '5% Draft PBT · PM ₹33.75 L · CTT ₹2.25 L',
      },
      {
        label: 'Firm & Network Fees',
        value: '₹39.00 Lakhs',
        sublabel: '₹28 L Audit + ₹4.5 L Tax + ₹6.5 L Reviews',
      },
      {
        label: 'Board Sign-Off Date',
        value: '22 May 2026',
        sublabel: 'AC Closing Review: 18 May 2026 (EX-01)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Management circulated Draft Audit Committee Minutes claiming only one small ₹29.00 L warranty difference exists and asking for an oral wrap-up. Compare EX-04 word for word against our closing findings schedule (EX-02) and independence file (EX-03) before tomorrow’s meeting."',
  },

  exhibits: [...GAP_SA260_EXHIBITS_BATCH_1, ...GAP_SA260_EXHIBITS_BATCH_2],
  calculations: GAP_SA260_CALCULATIONS,
  decisions: GAP_SA260_DECISIONS,
  writtenQuestions: GAP_SA260_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA260_TESTING_WORKBOOK,
  debriefIssues: GAP_SA260_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA260_FOLLOW_UP_QUESTIONS,
};
