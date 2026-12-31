import type { InterCaseDefinition } from '../types';
import { GAP_SA710_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA710_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA710_CALCULATIONS,
  GAP_SA710_DECISIONS,
  GAP_SA710_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA710_DEBRIEF_ISSUES,
  GAP_SA710_FOLLOW_UP_QUESTIONS,
  GAP_SA710_INTER_SUPPORT,
  GAP_SA710_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA710_CASE: InterCaseDefinition = {
  id: 'gap-sa710',
  clientId: 'gap-sa710',
  caseCode: 'INT-SA710',
  mode: 'inter',
  title: 'SA 710: Comparatives',
  subtitle:
    'Corresponding Figures vs Comparative Financial Statements, Unresolved Prior Qualifications & Predecessor Reporting',
  auditType:
    'Statutory Audit — Comparative Information & Predecessor Auditor Reporting (SA 710)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA710_INTER_SUPPORT,

  briefing: {
    clientName: 'Nila Textiles & Dye-Chem Ltd.',
    entityProfile:
      'Unlisted Public Textile Dyeing & Chemicals Co. · ₹12,800.00 Lakhs Revenue · ₹340.00 Lakhs Draft PBT · Surat',
    roleTitle: 'Audit Senior — Initial Engagement & Comparative Reporting Desk',
    reportingPeriod: 'FY 2025–26 (with FY 2024–25 Comparatives)',
    applicableStandards: [
      'SA 710 — Comparative Information: Corresponding Figures & Comparative Financial Statements',
      'SA 510 — Initial Audit Engagements: Opening Balances',
      'SA 705 (Modifications) & SA 706 (Other Matter Paragraphs)',
      'AS 2 / AS 5',
    ],
    background: [
      'Deshmukh, Kulkarni & Associates has been appointed statutory auditor of Nila Textiles & Dye-Chem Ltd. (a fictional unlisted public textile dyeing company in Surat) for FY 2025–26 (Revenue ₹12,800.00 Lakhs; Draft PBT ₹340.00 Lakhs; Overall Materiality 5% = ₹17.00 Lakhs; PM ₹12.75 L; CTT ₹0.85 L).',
      'The prior year FY 2024–25 (Revenue ₹11,400.00 Lakhs; Reported PBT ₹320.00 Lakhs) was audited by predecessor firm M/s B.K. Iyer & Co., who issued a Qualified Opinion on 19 May 2025 (EX-02) because EU-banned dye Lot #DS-24 was held at ₹46.00 L cost instead of ₹14.00 L NRV.',
      'Management notes that 31 March 2026 Closing Inventory (₹690.00 L) is clean and demands an Unmodified Opinion plus dropping any mention of B.K. Iyer & Co. Inspect Note 2.8 and June 2025 liquidation records (EX-03), test whether the prior qualification persists, pick the right framework, refute CFO pushbacks (EX-05), and draft the report under BOTH SA 710 frameworks.',
    ],
    objectives: [
      'Distinguish Corresponding Figures (Indian Schedule III default) from Comparative Financial Statements.',
      'Cross-check EX-02 against EX-03 to quantify the ₹32.00 L Lot #DS-24 NRV error and true PBT across FY 2024–25 (₹288.00 L) and FY 2025–26 (₹372.00 L).',
      'Refute CFO Devendra Naik’s pushbacks on clean FY26 closing stock and omitting predecessor auditor B.K. Iyer & Co.',
      'Draft compliant Qualified Opinion, Basis for Qualified Opinion, and Other Matter paragraphs under BOTH SA 710 frameworks.',
    ],
    financialSnapshot: [
      {
        label: 'FY25 → FY26 Reported PBT',
        value: '₹320.00 L → ₹340.00 L',
        sublabel: 'Apparent +6.25% growth',
      },
      {
        label: 'Materiality (5% Draft PBT)',
        value: 'OM ₹17.00 Lakhs',
        sublabel: 'PM ₹12.75 L · CTT ₹0.85 L',
      },
      {
        label: 'Lot #DS-24 (FY25 Closing)',
        value: '₹46.00 L Cost / ₹14.00 L NRV',
        sublabel: 'Predecessor Qualified 19 May 2025',
      },
      {
        label: 'FY26 Closing Inventory',
        value: '₹690.00 Lakhs (Clean)',
        sublabel: 'Lot #DS-24 sold June 2025 (SAL-098)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "The CFO thinks selling Lot #DS-24 in June 2025 magically erased last year’s Qualified Opinion. Check Note 2.8, trace where that ₹32.00 L write-down went, check SA 710 on predecessor disclosures, and prepare exact wording under BOTH Corresponding Figures and Comparative Financial Statements."',
  },

  exhibits: [...GAP_SA710_EXHIBITS_BATCH_1, ...GAP_SA710_EXHIBITS_BATCH_2],
  calculations: GAP_SA710_CALCULATIONS,
  decisions: GAP_SA710_DECISIONS,
  writtenQuestions: GAP_SA710_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA710_TESTING_WORKBOOK,
  debriefIssues: GAP_SA710_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA710_FOLLOW_UP_QUESTIONS,
};
