import type { InterCaseDefinition } from '../types';
import { GAP_IFC_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_IFC_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_IFC_CALCULATIONS,
  GAP_IFC_DECISIONS,
  GAP_IFC_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_IFC_DEBRIEF_ISSUES,
  GAP_IFC_FOLLOW_UP_QUESTIONS,
  GAP_IFC_INTER_SUPPORT,
  GAP_IFC_WRITTEN_QUESTIONS,
} from './report';

export const GAP_IFC_CASE: InterCaseDefinition = {
  id: 'gap-ifc',
  clientId: 'gap-ifc',
  caseCode: 'INT-IFC',
  mode: 'inter',
  title: 'Internal Financial Controls: Sec 143(3)(i)',
  subtitle:
    'IFCoFR Scoping, Design Walkthroughs vs Operating Sample Testing, Compensating Controls & Annexure B Reporting',
  auditType:
    'Statutory Audit — Audit of Internal Financial Controls Over Financial Reporting (Sec 143(3)(i))',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_IFC_INTER_SUPPORT,

  briefing: {
    clientName: 'Surya Precision Forgings Ltd.',
    entityProfile:
      'Unlisted Public Automotive Forgings Company · ₹21,000.00 Lakhs Turnover · ₹720.00 Lakhs Draft PBT · Pune',
    roleTitle: 'Audit Senior — Internal Financial Controls (IFCoFR) Desk',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'Section 143(3)(i) of the Companies Act, 2013',
      'ICAI Guidance Note on Audit of Internal Financial Controls Over Financial Reporting',
      'SA 315 & SA 330 (Walkthroughs & Operating Control Testing)',
      'SA 700 & SA 705 (Independence of FS Opinion vs IFC Opinion)',
    ],
    background: [
      'You are the Audit Senior evaluating Internal Financial Controls over Financial Reporting (IFCoFR) under Section 143(3)(i) for Surya Precision Forgings Ltd. (a fictional unlisted public company in Pune with ₹21,000.00 Lakhs turnover, ₹1,800.00 Lakhs paid-up share capital, and ₹4,200.00 Lakhs bank borrowings).',
      'Draft accounts show Profit Before Tax (PBT) of ₹720.00 Lakhs, setting Overall Materiality at 5% = ₹36.00 Lakhs (PM ₹27.00 Lakhs; CTT ₹1.80 Lakhs).',
      'Interim walkthroughs completed in November 2025 (EX-02) confirmed sound control design across all four financial-reporting controls, including CTRL-REV-03 (dual Controller + CFO approval for manual JVs and credit notes ≥ ₹5.00 L). Management therefore expects a clean Sec 143(3)(i) IFC report.',
      'Scope the Risk & Control Matrix (EX-01), test operating samples in the full-year Exception Log (EX-03) and ERP Access Log (EX-04), refute CFO Kulkarni’s compensating-control and late-adjustment pushbacks (EX-05), and draft the Annexure B IFC Report Paragraph.',
    ],
    objectives: [
      'Separate IFCoFR evidence (EX-01 to EX-06) from out-of-scope shop-floor operational KPIs and trivial EHS logs (EX-07 and EX-08).',
      'Confirm Sec 143(3)(i) applicability and exclude operational efficiency control CTRL-OPS-05 from IFCoFR testing.',
      'Compare clean Nov design walkthroughs (#CN-402, EX-02) with Q4 operating exceptions (EX-03: 6/25 = 24.00% bypassed via EX-04 BYPASS_APPROVAL, ₹54.00 L exposure > ₹36.00 L OM).',
      'Reject bank-reconciliation compensating claims and post-year-end FS cleanup arguments, issuing a Modified (Qualified/Adverse) IFC Opinion separately in Annexure B.',
    ],
    financialSnapshot: [
      {
        label: 'Turnover / Borrowings',
        value: '₹21,000 / ₹4,200 L',
        sublabel: 'Unlisted Public Co. · Sec 143(3)(i) Applies',
      },
      {
        label: 'Draft PBT / Materiality',
        value: '₹720.00 / ₹36.00 L',
        sublabel: '5% PBT OM · PM ₹27.00 L · CTT ₹1.80 L',
      },
      {
        label: 'CTRL-REV-03 Samples',
        value: '25 Manual Entries',
        sublabel: 'High-Value JVs & Credit Notes ≥ ₹5.00 L',
      },
      {
        label: 'Q4 Bypass Window',
        value: '15 Jan – 31 Mar 2026',
        sublabel: 'BYPASS_APPROVAL Role Active (EX-04)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Management keeps pointing to our clean November walkthrough of #CN-402 as proof that CTRL-REV-03 is effective. Under Sec 143(3)(i), sound design means nothing if Q4 operating samples and ERP access logs show the lock was turned off."',
  },

  exhibits: [...GAP_IFC_EXHIBITS_BATCH_1, ...GAP_IFC_EXHIBITS_BATCH_2],
  calculations: GAP_IFC_CALCULATIONS,
  decisions: GAP_IFC_DECISIONS,
  writtenQuestions: GAP_IFC_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_IFC_TESTING_WORKBOOK,
  debriefIssues: GAP_IFC_DEBRIEF_ISSUES,
  followUpQuestions: GAP_IFC_FOLLOW_UP_QUESTIONS,
};
