import type { InterCaseDefinition } from '../types';
import { GAP_VER_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_VER_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_VER_CALCULATIONS,
  GAP_VER_DECISIONS,
  GAP_VER_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_VER_DEBRIEF_ISSUES,
  GAP_VER_FOLLOW_UP_QUESTIONS,
  GAP_VER_INTER_SUPPORT,
  GAP_VER_WRITTEN_QUESTIONS,
} from './report';

export const GAP_VERIFICATION_CASE: InterCaseDefinition = {
  id: 'gap-verification',
  clientId: 'gap-verification',
  caseCode: 'INT-VERIF',
  mode: 'inter',
  title: 'Verification & Valuation of Assets and Liabilities',
  subtitle:
    'PPE & Title Deeds, Investments (AS 13), Intangibles (AS 26), Bank Loan Confirmations, Hidden Capex & AS 29',
  auditType:
    'Substantive Verification & Valuation Audit — Kaveri Agro-Engineering Products Ltd. (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_VER_INTER_SUPPORT,

  briefing: {
    clientName: 'Kaveri Agro-Engineering Products Ltd.',
    entityProfile:
      'Unlisted Manufacturing Company · ₹1,320.00 L Draft Net PPE · ₹240.00 L Draft PBT · Pune',
    roleTitle: 'Audit Senior — Balance Sheet Verification & Valuation Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 10 (Property, Plant & Equipment) & Schedule II Depreciation',
      'AS 13 (Accounting for Investments) & AS 26 (Intangible Assets — Para 50)',
      'AS 29 (Provisions & Contingencies) & Schedule III Current Maturities Disclosure',
      'SA 500 (Audit Evidence), SA 505 (External Confirmations) & SA 705 (Modifications)',
    ],
    background: [
      'You are performing the FY 2025–26 substantive Balance Sheet audit of Kaveri Agro-Engineering Products Ltd. (fictional Pune manufacturer reporting Draft Profit Before Tax of ₹240.00 Lakhs; Audit Materiality ₹12.00 Lakhs = 5% of PBT).',
      'Draft schedules present Gross PPE of ₹1,840.00 L (Net PPE ₹1,320.00 L), Intangible Assets of ₹60.00 L Net, Investments of ₹240.00 L (Long-Term NHAI Bonds ₹160.00 L + Current Mutual Funds ₹80.00 L), Sahyadri Bank Term Loan of ₹360.00 L, Warranty Provision of ₹18.00 L, and Contingent Liabilities of ₹32.00 L.',
      'Cross-check the Fixed Asset & Intangibles Register (EX-01) against Demat statements (EX-02), Sahyadri Bank loan confirmation (EX-03), and the Repairs & Maintenance Ledger (EX-04) to uncover capital expenditure hidden inside Repairs, resist management pushbacks (EX-05), and draft your Verification Programme and Audit Adjustments Schedule.',
    ],
    objectives: [
      'Verify Chakan Land title deed custody (Bank Certificate), Long-Term vs Current investment valuation (AS 13), and AS 29 Warranty / Contingent Liability disclosures.',
      'Cross-reference EX-01 and EX-04 to expose Voucher R&M-418 (₹84.00 L CNC Hydraulic Press CNC-HP-09 put to use 01 Oct 2025) concealed inside Repairs & Maintenance (+₹79.80 L net after ₹4.20 L depreciation).',
      'Identify the prohibited ₹24.00 L Internally Generated Brand (AS 26), ₹6.80 L unaccrued Q4 bank interest, and ₹90.00 L Current Maturities Schedule III split.',
      'Refute Capex-ceiling and asset-valuation pushbacks and draft a complete Verification Programme & Adjusted PBT Bridge (₹240.00 L → ₹280.00 L).',
    ],
    financialSnapshot: [
      {
        label: 'Draft PBT / Materiality',
        value: '₹240.00 L / ₹12.00 L',
        sublabel: '5% of Draft PBT Benchmark',
      },
      {
        label: 'Draft Net PPE / Intangibles',
        value: '₹1,320.00 L / ₹60.00 L',
        sublabel: 'Gross PPE ₹1,840 L · Check R&M-418 & INT-02',
      },
      {
        label: 'Draft Investments (EX-02)',
        value: '₹240.00 Lakhs',
        sublabel: 'LT Bonds ₹160 L · Current MF ₹80 L',
      },
      {
        label: 'Term Loan / Warranty / CL',
        value: '₹360 L / ₹18 L / ₹32 L',
        sublabel: 'Verify Q4 Interest & Current Maturities',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Never audit Property, Plant & Equipment from the Fixed Asset Register alone—always vouch high-value Repairs & Maintenance invoices and match factory commissioning logs against the register. That is where hidden Capex hides."',
  },

  exhibits: [...GAP_VER_EXHIBITS_BATCH_1, ...GAP_VER_EXHIBITS_BATCH_2],
  calculations: GAP_VER_CALCULATIONS,
  decisions: GAP_VER_DECISIONS,
  writtenQuestions: GAP_VER_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_VER_TESTING_WORKBOOK,
  debriefIssues: GAP_VER_DEBRIEF_ISSUES,
  followUpQuestions: GAP_VER_FOLLOW_UP_QUESTIONS,
};
