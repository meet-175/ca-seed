import type { InterCaseDefinition } from '../types';
import { GAP_SA540_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA540_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA540_CALCULATIONS,
  GAP_SA540_DECISIONS,
  GAP_SA540_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA540_DEBRIEF_ISSUES,
  GAP_SA540_FOLLOW_UP_QUESTIONS,
  GAP_SA540_INTER_SUPPORT,
  GAP_SA540_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA540_CASE: InterCaseDefinition = {
  id: 'gap-sa540',
  clientId: 'gap-sa540',
  caseCode: 'INT-SA540',
  mode: 'inter',
  title: 'SA 540: The Provision Debate',
  subtitle:
    'Auditing Accounting Estimates, Retrospective Bias Detection, Narrow Range Quantification & SA 580 / Note 24 Pushbacks',
  auditType:
    'Statutory Audit — Accounting Estimates & Management Bias (SA 540, SA 580 & SA 705)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA540_INTER_SUPPORT,

  briefing: {
    clientName: 'Konkan Switchgear & Appliances Ltd.',
    entityProfile:
      'Unlisted Public Switchgear Manufacturer · ₹18,400.00 Lakhs Revenue · ₹640.00 Lakhs Draft PBT · Pune',
    roleTitle: 'Audit Senior — Statutory Estimates & Provisions Review',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 540 — Auditing Accounting Estimates, Including Fair Value Accounting Estimates, and Related Disclosures',
      'SA 580 — Written Representations & SA 450 — Evaluation of Misstatements',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      'AS 29 / Ind AS 37',
    ],
    background: [
      'You are the Audit Senior reviewing the Closing Warranty Provision for Konkan Switchgear & Appliances Ltd. (a fictional unlisted public switchgear manufacturer in Pune with ₹18,400.00 Lakhs total revenue, ₹6,000.00 Lakhs warranty-covered sales, and ₹11,200.00 Lakhs total assets).',
      'Draft accounts show Profit Before Tax (PBT) of ₹640.00 Lakhs, setting Overall Materiality at 5% = ₹32.00 Lakhs (PM ₹24.00 Lakhs; CTT ₹1.60 Lakhs). Management booked ₹90.00 Lakhs (1.50% × ₹6,000.00 L) in Note 24, claiming a Q4 "Zero-Defect Coating upgrade" slashed warranty risk.',
      'Your audit file also holds a 4-year retrospective review of past warranty estimates versus actual settled claims (EX-02), an independent engineering valuer’s reliability note (EX-03), and April–May 2026 post-year-end service tickets (EX-04)—alongside CFO/MD pushbacks protecting a ₹615.00 L bonus/covenant PBT floor (EX-05).',
      'Separate genuine evidence from clean distractors (EX-07 Gratuity and EX-08 Canteen), compute historical bias and the minimum SA 540 misstatement, reject management workarounds, and draft the SA 540 Estimate Evaluation Memo.',
    ],
    objectives: [
      'Spot the one-directional management bias in EX-02 (all 4 prior cohorts understated vs 1.50% model) and separate clean EX-07/EX-08 distractors.',
      'Compute the 4-year weighted-average actual warranty claim rate (2.26%) and expose the 15% Q4 coating pilot flaw (EX-03).',
      'Set the independent acceptable range (₹132.00–₹150.00 L; width ₹18.00 L < OM) and quantify the ₹42.00 L minimum misstatement (Adjusted PBT ₹598.00 L).',
      'Refute Note 24 disclosure and SA 580 representation workarounds, enforcing adjustment or a Qualified Opinion (SA 705), and draft the SA 540 Estimate Evaluation Memo.',
    ],
    financialSnapshot: [
      {
        label: 'Eligible Warranty Sales',
        value: '₹6,000.00 L',
        sublabel: 'Out of ₹18,400.00 L Total Revenue',
      },
      {
        label: 'Draft PBT / Materiality',
        value: '₹640.00 / ₹32.00 L',
        sublabel: '5% OM · Bank/Bonus Floor ₹615.00 L',
      },
      {
        label: 'Booked Provision (Note 24)',
        value: '₹90.00 Lakhs',
        sublabel: 'Flat 1.50% Model Rate (EX-01)',
      },
      {
        label: 'Valuer Technical Range',
        value: '₹132.00 – ₹150.00 L',
        sublabel: '2.20%–2.50% (EX-03) · Width ₹18.00 L',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Management insists every warranty estimate is purely subjective and offers a signed SA 580 letter plus a Note 24 footnote. Compare their 1.50% rate against four years of actual warranty payouts and Dr. Gokhale’s engineering range before accepting a single rupee."',
  },

  exhibits: [...GAP_SA540_EXHIBITS_BATCH_1, ...GAP_SA540_EXHIBITS_BATCH_2],
  calculations: GAP_SA540_CALCULATIONS,
  decisions: GAP_SA540_DECISIONS,
  writtenQuestions: GAP_SA540_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA540_TESTING_WORKBOOK,
  debriefIssues: GAP_SA540_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA540_FOLLOW_UP_QUESTIONS,
};
