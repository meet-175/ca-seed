import type { InterCaseDefinition } from '../types';
import { GAP_SA315_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA315_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA315_CALCULATIONS,
  GAP_SA315_DECISIONS,
  GAP_SA315_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA315_DEBRIEF_ISSUES,
  GAP_SA315_FOLLOW_UP_QUESTIONS,
  GAP_SA315_INTER_SUPPORT,
  GAP_SA315_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA315_CASE: InterCaseDefinition = {
  id: 'gap-sa315',
  clientId: 'gap-sa315',
  caseCode: 'INT-SA315',
  mode: 'inter',
  title: 'SA 315: Reading the Business',
  subtitle:
    'Understanding the Entity, Order-to-Cash Walkthroughs, ITGC Overrides, Assertion Risk Register & Significant Risks',
  auditType:
    'Statutory Audit — Risk Identification & Assessment (SA 315, SA 330 & SA 240)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA315_INTER_SUPPORT,

  briefing: {
    clientName: 'Malabar Spice & Consumer Goods Pvt. Ltd.',
    entityProfile:
      'Unlisted Packaged Spice & Tea FMCG Manufacturer · ₹16,000.00 Lakhs Revenue · ₹600.00 Lakhs Draft PBT · Kochi & Coimbatore',
    roleTitle: 'Audit Senior — Audit Risk & Planning Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 315 — Identifying and Assessing the Risks of Material Misstatement',
      'SA 330 — The Auditor’s Responses to Assessed Risks (Control Reliance vs Substantive)',
      'SA 240 — Presumed Risk of Fraud in Revenue Recognition & Override',
      'AS 9 / Ind AS 115 — Revenue Recognition & Right of Return',
    ],
    background: [
      'You are the Audit Senior performing SA 315 risk assessment on the FY 2025–26 statutory audit of Malabar Spice & Consumer Goods Pvt. Ltd. (a fictional unlisted FMCG spice and tea manufacturer operating in Kochi and Coimbatore).',
      'Draft accounts report Revenue of ₹16,000.00 Lakhs (+21.21% YoY) and Draft PBT of ₹600.00 Lakhs—just ₹20.00 Lakhs above a ₹580.00 Lakhs bank term-loan covenant. Meanwhile, Trade Receivables surged 53.09% YoY to ₹2,480.00 Lakhs (56.6 Debtor Days vs 44.8 PY). Overall Materiality is set at 5% of Draft PBT = ₹30.00 Lakhs.',
      'During your planning briefing (EX-01), VP Sales Raghavendra Menon and CFO Priya Subramanian assured the audit team that all sales are standard 30-day outright dealer billings with negligible returns (< 0.5%).',
      'Walk the Order-to-Cash process (EX-02), review prior-year findings (EX-04) and IT controls (EX-06), uncover the undisclosed Q4 Sales Scheme Circular (EX-05), map and rank risks by financial statement assertion, reject management’s control-reliance and gate-challan arguments, and prepare the SA 315 Risk Register.',
    ],
    objectives: [
      'Separate core risk-assessment evidence (EX-01 to EX-06) from routine utility and FSSAI files (EX-07 and EX-08).',
      'Connect covenant pressure (₹580 L floor), analytical Debtor Days jump (56.6 days), and open PY-01 shared SALES_ADMIN ITGC overrides.',
      'Uncover undisclosed Q4 Shelf-Fill Circular #MSCG-Q4-2026 (EX-05) via OTC walkthrough exceptions (EX-02) and quantify ₹60.00 L PBT overstatement (Adjusted PBT ₹540.00 L).',
      'Rank Significant Risks by assertion (Revenue Occurrence/Cut-Off, Receivables Existence/Valuation, Inventory Completeness/NRV), reject control reliance, and draft the Risk Register.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹16,000.00 / ₹600.00 L',
        sublabel: 'Bank PBT Covenant ≥ ₹580.00 L (EX-01)',
      },
      {
        label: 'Overall Materiality',
        value: '₹30.00 Lakhs',
        sublabel: '5% Draft PBT · PM ₹22.50 L · CTT ₹1.50 L',
      },
      {
        label: 'Trade Receivables',
        value: '₹2,480.00 Lakhs',
        sublabel: 'Up +53.09% YoY (56.6 vs 44.8 Debtor Days)',
      },
      {
        label: 'Closing Inventory',
        value: '₹1,840.00 Lakhs',
        sublabel: 'PY-02 Seasonal Stock Obsolescence Open',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Management says revenue is straightforward 30-day outright billing, yet Debtor Days jumped to 56.6 days right next to a ₹580 L bank covenant. Walk the Order-to-Cash trail and inspect the regional sales files before assessing risk."',
  },

  exhibits: [...GAP_SA315_EXHIBITS_BATCH_1, ...GAP_SA315_EXHIBITS_BATCH_2],
  calculations: GAP_SA315_CALCULATIONS,
  decisions: GAP_SA315_DECISIONS,
  writtenQuestions: GAP_SA315_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA315_TESTING_WORKBOOK,
  debriefIssues: GAP_SA315_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA315_FOLLOW_UP_QUESTIONS,
};
