import type { InterCaseDefinition } from '../types';
import { GAP_SA705_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA705_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA705_CALCULATIONS,
  GAP_SA705_DECISIONS,
  GAP_SA705_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA705_DEBRIEF_ISSUES,
  GAP_SA705_FOLLOW_UP_QUESTIONS,
  GAP_SA705_INTER_SUPPORT,
  GAP_SA705_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA705_CASE: InterCaseDefinition = {
  id: 'gap-sa705',
  clientId: 'gap-sa705',
  caseCode: 'INT-SA705',
  mode: 'inter',
  title: 'SA 705: Which Opinion?',
  subtitle:
    'Triaging Unadjusted Matters, Aggregate Pervasiveness, Qualified vs Adverse vs Disclaimer & Basis Drafting',
  auditType:
    'Statutory Audit — Modifications to the Opinion in the Independent Auditor’s Report (SA 705)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA705_INTER_SUPPORT,

  briefing: {
    clientName: 'Godavari Agro-Inputs & Milling Ltd.',
    entityProfile:
      'Unlisted Public Agro-Inputs Manufacturer · ₹9,800.00 Lakhs Revenue · ₹160.00 Lakhs Draft PBT · Nashik',
    roleTitle: 'Audit Senior — Statutory Reporting & Opinion Review Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report (Qualified, Adverse, Disclaimer)',
      'SA 450 — Evaluation of Misstatements Identified During the Audit',
      'SA 700 & SA 701 — Audit Report Structure & KAM Non-Substitution Rules',
      'AS 2 / AS 10 / AS 29',
    ],
    background: [
      'You are reviewing the pre-signing audit file of Godavari Agro-Inputs & Milling Ltd. (a fictional unlisted public agro-inputs and grain processing company in Nashik with ₹9,800.00 Lakhs revenue, ₹5,600.00 Lakhs total assets, and ₹160.00 Lakhs Draft PBT). Overall Materiality is 5% of Draft PBT = ₹8.00 Lakhs (PM ₹6.00 L; CTT ₹0.40 L).',
      'Year-end fieldwork flagged five unadjusted audit differences (M-01 to M-05 in EX-01) ranging from ₹16.00 Lakhs to ₹28.00 Lakhs each across five separate notes, plus one trivial stationery variance (M-06 ₹0.25 L). Management refused all adjustments and is pressing for either a Qualified Opinion or a Disclaimer of Opinion (EX-05).',
      'Examine the evidence files (EX-03 & EX-04), filter out routine clean files (EX-07 Payroll & EX-08 Solar Rebate), test aggregate pervasiveness against Draft PBT (EX-02), reject client pushbacks, and draft the Adverse Opinion and Basis for Adverse Opinion paragraphs.',
    ],
    objectives: [
      'Triage M-01..M-05 against Overall Materiality (₹8.00 L) and verify complete evidence exists (EX-03 & EX-04), excluding trivial M-06 and clean Payroll (EX-07).',
      'Compute the aggregate PBT overstatement (₹108.00 L), distortion % of Draft PBT (67.50%), and Adjusted PBT (₹52.00 L).',
      'Evaluate aggregate pervasiveness under SA 705 across all five distorted captions and reject both CFO Qualified and MD Disclaimer workarounds.',
      'Draft compliant Adverse Opinion and Basis for Adverse Opinion paragraphs following exact SA 705 wording and placement.',
    ],
    financialSnapshot: [
      {
        label: 'Draft PBT / Materiality',
        value: '₹160.00 / ₹8.00 L',
        sublabel: '5% OM · PM ₹6.00 L · CTT ₹0.40 L',
      },
      {
        label: 'Revenue / Total Assets',
        value: '₹9,800 / ₹5,600 L',
        sublabel: 'Net Worth ₹1,400.00 L (EX-02)',
      },
      {
        label: 'Unadjusted Matters',
        value: '5 Proven Items',
        sublabel: '₹16.00 L to ₹28.00 L each (EX-01)',
      },
      {
        label: 'Evidence Status',
        value: '100% Verified',
        sublabel: 'Stock, Court, Bills, Bank & GST (EX-03/04)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Management keeps treating each of these five items as a standalone ₹16–28 Lakh dispute so we settle for a Qualified Opinion—or worse, a Disclaimer. Put all five next to Draft PBT and test SA 705 pervasiveness in the aggregate."',
  },

  exhibits: [...GAP_SA705_EXHIBITS_BATCH_1, ...GAP_SA705_EXHIBITS_BATCH_2],
  calculations: GAP_SA705_CALCULATIONS,
  decisions: GAP_SA705_DECISIONS,
  writtenQuestions: GAP_SA705_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA705_TESTING_WORKBOOK,
  debriefIssues: GAP_SA705_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA705_FOLLOW_UP_QUESTIONS,
};
