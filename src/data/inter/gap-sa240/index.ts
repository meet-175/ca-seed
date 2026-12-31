import type { InterCaseDefinition } from '../types';
import { GAP_SA240_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA240_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA240_CALCULATIONS,
  GAP_SA240_DECISIONS,
  GAP_SA240_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA240_DEBRIEF_ISSUES,
  GAP_SA240_FOLLOW_UP_QUESTIONS,
  GAP_SA240_INTER_SUPPORT,
  GAP_SA240_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA240_CASE: InterCaseDefinition = {
  id: 'gap-sa240',
  clientId: 'gap-sa240',
  caseCode: 'INT-SA240',
  mode: 'inter',
  title: 'SA 240: Fraud in a Distribution Company',
  subtitle:
    'Fraud Risk Factors, Journal Entry Testing (Midnight & Leave Overrides), Management Inquiries & Sec 143(12) Reporting',
  auditType:
    'Statutory Audit — Fraud Risk & Journal Entry Investigation (SA 240, Sec 143(12) & CARO 2020)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA240_INTER_SUPPORT,

  briefing: {
    clientName: 'VayuMart Distribution Pvt. Ltd.',
    entityProfile:
      'Unlisted FMCG & Cold-Chain Distributor · ₹18,400.00 Lakhs Revenue · ₹640.00 Lakhs Draft PBT · Pune & Nagpur',
    roleTitle: 'Audit Senior — Statutory Fraud & Journal Entry Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
      'Section 143(12) of the Companies Act, 2013 & Rule 13',
      'CARO 2020 Clause 3(xi) — Fraud Reporting',
      'SA 320 — Materiality & SA 705 — Modifications to the Opinion',
    ],
    background: [
      'You are the Audit Senior on the statutory audit of VayuMart Distribution Pvt. Ltd. (a fictional unlisted cold-chain FMCG distributor operating depots across Pune and Nagpur) for FY 2025–26.',
      'Draft accounts show Revenue of ₹18,400.00 Lakhs and Draft Profit Before Tax (PBT) of ₹640.00 Lakhs, comfortably above the ₹600.00 Lakhs cliff required for a 15% executive cash bonus (EX-03). Overall Materiality is set at 5% of Draft PBT = ₹32.00 Lakhs (PM ₹24.00 Lakhs; CTT ₹1.60 Lakhs).',
      'Late on 04 April 2026, Engagement Partner Engagement Partner Arvind Nair received an anonymous whistleblower email (EX-04) alleging late-night round-sum revenue entries pushed during leave hours and urgent advances paid to two unverified logistics/packaging vendors.',
      'Inspect all eight exhibits carefully—cross-check ERP journal timestamps against HR leave logs, isolate the 8 suspect entries out of 12, quantify the misstatements, handle MD and Audit Committee pushback, and draft the Fraud Risk Memo.',
    ],
    objectives: [
      'Separate material fraud evidence (EX-01 to EX-06) from routine clean operating schedules (EX-07 and EX-08).',
      'Identify SA 240 presumed fraud risks (revenue recognition and management override) and fraud triangle drivers.',
      'Filter EX-01 (weekend, round-sum, user ID) and cross-check EX-05/EX-06 to expose midnight on-leave entry JE-904, test 8 suspect entries, and quantify PBT overstatement (₹143.00 L) and vendor siphoning (₹28.50 L).',
      'Reject MD Bhosale’s demand to delegate cleanup to FM Deshpande, escalate to independent TCWG (Audit Committee), apply Sec 143(12)/Rule 13, and draft the Fraud Risk Memo.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹18,400.00 / ₹640.00 L',
        sublabel: 'FY 2025–26 Draft P&L (EX-03)',
      },
      {
        label: 'Executive Bonus Cliff',
        value: '≥ ₹600.00 Lakhs PBT',
        sublabel: '₹18.00 L MD + ₹9.00 L FM bonus',
      },
      {
        label: 'Overall Materiality',
        value: '₹32.00 Lakhs',
        sublabel: '5% Draft PBT · PM ₹24.00 L · CTT ₹1.60 L',
      },
      {
        label: 'Flagged Vendor Advances',
        value: '₹28.50 Lakhs',
        sublabel: 'VND-412 (₹12.50 L) + VND-419 (₹16.00 L)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Never inspect journal entry logs in isolation. Filter EX-01 by day type, round sums, and user ID—then compare every late-night and weekend entry against the HR leave register and vendor KYC master before talking to management."',
  },

  exhibits: [...GAP_SA240_EXHIBITS_BATCH_1, ...GAP_SA240_EXHIBITS_BATCH_2],
  calculations: GAP_SA240_CALCULATIONS,
  decisions: GAP_SA240_DECISIONS,
  writtenQuestions: GAP_SA240_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA240_TESTING_WORKBOOK,
  debriefIssues: GAP_SA240_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA240_FOLLOW_UP_QUESTIONS,
};
