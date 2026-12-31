import type { InterCaseDefinition } from '../types';
import { GAP_SA620_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA620_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA620_CALCULATIONS,
  GAP_SA620_DECISIONS,
  GAP_SA620_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA620_DEBRIEF_ISSUES,
  GAP_SA620_FOLLOW_UP_QUESTIONS,
  GAP_SA620_INTER_SUPPORT,
  GAP_SA620_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA620_CASE: InterCaseDefinition = {
  id: 'gap-sa620',
  clientId: 'gap-sa620',
  caseCode: 'INT-SA620',
  mode: 'inter',
  title: 'SA 620: The Valuer’s Word',
  subtitle:
    'Assessing Auditor’s Expert Competence & Objectivity, Auditing Source Data Completeness & Sole Reporting Responsibility',
  auditType:
    'Statutory Audit — Using the Work of an Auditor’s Expert (SA 620, AS 28 / Ind AS 36 & SA 705)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA620_INTER_SUPPORT,

  briefing: {
    clientName: 'Vindhya Auto Components Ltd.',
    entityProfile:
      'Unlisted Public Auto-Castings Manufacturer · ₹14,600.00 Lakhs Revenue · ₹520.00 Lakhs Draft PBT · Aurangabad',
    roleTitle: 'Audit Senior — Fixed Assets Valuation & Specialist Review Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 620 — Using the Work of an Auditor’s Expert (Competence, Objectivity, Source Data & Report Reference)',
      'SA 500 — Management’s Expert Distinction',
      'AS 28 / Ind AS 36 — Impairment of Assets',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'You are the Audit Senior reviewing Plant & Machinery impairment testing for Vindhya Auto Components Ltd. (a fictional unlisted public manufacturer in Aurangabad with ₹14,600.00 Lakhs turnover and ₹520.00 Lakhs Draft PBT). Overall Materiality is set at 5% of Draft PBT = ₹26.00 Lakhs (PM ₹19.50 L; CTT ₹1.30 L).',
      'To audit Note 10 Plant & Machinery (₹1,850.00 Lakhs Closing WDV), your firm engaged an independent Registered Valuer—Vikramaditya Mehta of Mehta & Rao Industrial Valuers LLP (EX-01 & EX-02). Their signed Valuation Report (EX-03) showed +₹135.00 Lakhs surplus headroom and concluded nil impairment.',
      'Before accepting the expert’s clean report, check EX-02 Clause 4 and reconcile EX-03 back to the complete Fixed Asset Register (EX-04), inspect non-machinery distractors (EX-07 Land & EX-08 Fire AMC), and evaluate CFO Kulkarni’s requests (EX-05).',
    ],
    objectives: [
      'Evaluate Mehta & Rao LLP’s competence, capability, objectivity (EX-01), and written engagement terms (EX-02).',
      'Reconcile Valuation Report scope (EX-03: ₹1,600.00 L) against the Complete FAR (EX-04: ₹1,850.00 L) to spot ₹250.00 L omitted idle machinery (FA-PM-104).',
      'Quantify the unrecorded ₹54.00 L impairment loss (> ₹26.00 L OM) and compute Adjusted PBT (₹466.00 L).',
      'Refuse active-headroom netting and reject naming Mehta & Rao LLP inside an Unmodified Opinion, drafting a crisp SA 620 Expert Evaluation Memo.',
    ],
    financialSnapshot: [
      {
        label: 'Note 10 Plant & Machinery',
        value: '₹1,850.00 L',
        sublabel: 'Total FAR Closing WDV (EX-04 & EX-06)',
      },
      {
        label: 'Draft PBT / Materiality',
        value: '₹520.00 / ₹26.00 L',
        sublabel: '5% OM · PM ₹19.50 L · CTT ₹1.30 L',
      },
      {
        label: 'Valuer Evaluated Scope',
        value: '₹1,600.00 L',
        sublabel: 'Fair Value ₹1,735.00 L (EX-03)',
      },
      {
        label: 'Idle FA-PM-104 Quotes',
        value: '₹196.00 Lakhs',
        sublabel: 'Binding Auction Bids (Shut Aug 2025)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Mehta & Rao LLP are top-notch IBBI Registered Valuers with spotless independence—but even the sharpest expert cannot value machinery management never put on the spreadsheet. Check Clause 4 and reconcile EX-03 rupee-for-rupee against the FAR."',
  },

  exhibits: [...GAP_SA620_EXHIBITS_BATCH_1, ...GAP_SA620_EXHIBITS_BATCH_2],
  calculations: GAP_SA620_CALCULATIONS,
  decisions: GAP_SA620_DECISIONS,
  writtenQuestions: GAP_SA620_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA620_TESTING_WORKBOOK,
  debriefIssues: GAP_SA620_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA620_FOLLOW_UP_QUESTIONS,
};
