import type { InterCaseDefinition } from '../types';
import { GAP_SA706_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA706_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA706_CALCULATIONS,
  GAP_SA706_DECISIONS,
  GAP_SA706_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA706_DEBRIEF_ISSUES,
  GAP_SA706_FOLLOW_UP_QUESTIONS,
  GAP_SA706_INTER_SUPPORT,
  GAP_SA706_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA706_CASE: InterCaseDefinition = {
  id: 'gap-sa706',
  clientId: 'gap-sa706',
  caseCode: 'INT-SA706',
  mode: 'inter',
  title: 'SA 706: Emphasise or Disclose?',
  subtitle:
    'Separating Emphasis of Matter, Other Matter, Key Audit Matters (SA 701), Modification (SA 705) & Nothing',
  auditType:
    'Statutory Audit — Emphasis of Matter & Other Matter Paragraphs (SA 706 & SA 710)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA706_INTER_SUPPORT,

  briefing: {
    clientName: 'Konark Marine Logistics Listed Ltd.',
    entityProfile:
      'LSE/MSE Listed Coastal Shipping & Port Logistics Co. · ₹32,000.00 Lakhs Revenue · ₹1,200.00 Lakhs Draft PBT · Visakhapatnam',
    roleTitle: 'Audit Senior — Statutory Reporting & SA 706 Drafting Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 706 — Emphasis of Matter Paragraphs and Other Matter Paragraphs in the Independent Auditor’s Report',
      'SA 710 — Comparative Information & Predecessor Auditor Reporting',
      'SA 701 (KAM Priority) & SA 705 (Modifications Exclusion)',
      'AS 4 / AS 29',
    ],
    background: [
      'You are reviewing Associate Draft Independent Auditor’s Report V1 (EX-03) for Konark Marine Logistics Listed Ltd. (a fictional listed coastal shipping operator in Visakhapatnam with ₹32,000.00 Lakhs revenue and ₹1,200.00 Lakhs Draft PBT). Overall Materiality is 5% of Draft PBT = ₹60.00 Lakhs (PM ₹45.00 L; CTT ₹3.00 L).',
      'Five candidate reporting matters (MAT-01 to MAT-05 in EX-02) were flagged for potential SA 706 treatment. However, Draft V1 overloaded Emphasis of Matter with Note 7 (Fleet valuation), Note 22 (Customs Order), Note 29 (Cyclone), and routine Note 31 (Overdraft/CSR)—while omitting the mandatory non-modification wording and dropping predecessor auditor S.K. Rao & Co. completely.',
      'Inspect the FS Notes (EX-01), cross-check Note 22 against Customs Tribunal Order EX-04, filter out routine distractors (EX-07 Fuel & EX-08 E-Voting), reject CFO Patnaik’s edits (EX-05), classify every matter cleanly (Modify, EOM, OM, KAM, or Nothing), and draft the final EOM and OM paragraphs.',
    ],
    objectives: [
      'Classify MAT-01 (OM), MAT-02 (EOM), MAT-03 (KAM), MAT-04 (check vs EX-04), and MAT-05 (Nothing — belongs in neither EOM nor OM).',
      'Compute net uninsured cyclone loss in Note 29 (₹18.00 L), unprovided Customs Order #CUS-VIZ-2026-19 (₹85.00 L), and Adjusted PBT (₹1,115.00 L).',
      'Refute CFO Patnaik’s pushbacks on hiding MAT-04/Note 31 inside EOM, dropping "Our opinion is not modified", and omitting/merging MAT-01 Other Matter.',
      'Draft compliant Emphasis of Matter (Note 29) and Other Matter (MAT-01) paragraphs with prior TCWG consultation.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹32,000 / ₹1,200 L',
        sublabel: 'FY 2025–26 Listed Logistics Co.',
      },
      {
        label: 'Materiality Benchmarks',
        value: 'OM ₹60.00 Lakhs',
        sublabel: 'PM ₹45.00 L · CTT ₹3.00 L',
      },
      {
        label: 'Note 29 Cyclone Loss',
        value: '₹92 L − ₹74 L Insurer',
        sublabel: 'Non-adjusting 14 Apr 2026 Event',
      },
      {
        label: 'Predecessor Audit (FY25)',
        value: 'S.K. Rao & Co.',
        sublabel: 'Unmodified Opinion · 18 May 2025',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Our junior treated Emphasis of Matter like a junk drawer—stuffing a Key Audit Matter, an unverified Customs dispute, and a routine ₹2.40 L CSR note into one paragraph while forgetting last year’s auditor completely. Sort every matter strictly by SA 706."',
  },

  exhibits: [...GAP_SA706_EXHIBITS_BATCH_1, ...GAP_SA706_EXHIBITS_BATCH_2],
  calculations: GAP_SA706_CALCULATIONS,
  decisions: GAP_SA706_DECISIONS,
  writtenQuestions: GAP_SA706_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA706_TESTING_WORKBOOK,
  debriefIssues: GAP_SA706_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA706_FOLLOW_UP_QUESTIONS,
};
