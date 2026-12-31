import type { InterCaseDefinition } from '../types';
import { GAP_SA250_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA250_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA250_CALCULATIONS,
  GAP_SA250_DECISIONS,
  GAP_SA250_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA250_DEBRIEF_ISSUES,
  GAP_SA250_FOLLOW_UP_QUESTIONS,
  GAP_SA250_INTER_SUPPORT,
  GAP_SA250_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA250_CASE: InterCaseDefinition = {
  id: 'gap-sa250',
  clientId: 'gap-sa250',
  caseCode: 'INT-SA250',
  mode: 'inter',
  title: 'SA 250: The Unlicensed Plant',
  subtitle:
    'Direct vs Indirect Effect Laws, Legal-Fee Non-Compliance Discovery, Provision vs Disclosure & TCWG Reporting',
  auditType:
    'Statutory Audit — Compliance with Laws & Regulations (SA 250, SA 501, SA 570 & SA 705)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA250_INTER_SUPPORT,

  briefing: {
    clientName: 'Narmada Specialty Chemicals Pvt. Ltd.',
    entityProfile:
      'Unlisted Chemical & Dye-Intermediate Manufacturer · ₹14,200.00 Lakhs Revenue · ₹480.00 Lakhs Draft PBT · Bharuch & Ankleshwar',
    roleTitle: 'Audit Senior — Statutory Compliance & Litigation Review Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 250 — Consideration of Laws and Regulations in an Audit of Financial Statements',
      'SA 501 — Litigation and Claims (Legal Fee Review & External Counsel Inquiry)',
      'AS 29 / Ind AS 37 (Provisions vs Contingent Liabilities)',
      'SA 570 — Going Concern & SA 705 — Modifications to the Opinion',
    ],
    background: [
      'You are the Audit Senior on the FY 2025–26 statutory audit of Narmada Specialty Chemicals Pvt. Ltd. (a fictional unlisted specialty chemical manufacturer operating three units across Bharuch and Ankleshwar, Gujarat).',
      'Draft accounts report Revenue of ₹14,200.00 Lakhs (with Unit-III contributing ₹5,400.00 Lakhs or 38.03%) and Draft Profit Before Tax (PBT) of ₹480.00 Lakhs against cash & undrawn credit headroom of ₹52.00 Lakhs. Overall Materiality is set at 5% of Draft PBT = ₹24.00 Lakhs (PM ₹18.00 Lakhs; CTT ₹1.20 Lakhs).',
      'Finance supplied a Statutory Notice Dossier (EX-01) and the Company Secretary supplied an Official Licence & Compliance Register (EX-02) claiming zero closure notices or environmental penalties across all plants.',
      'Sort the regulatory domains under SA 250, scan the General Ledger Legal Fees account (EX-03) against EX-02, verify external environmental counsel evidence (EX-05), evaluate provision vs disclosure, withstand executive suppression pressure, and draft the Non-Compliance Memo.',
    ],
    objectives: [
      'Distinguish material regulatory/legal evidence (EX-01 to EX-06) from clean routine calibration and ISO files (EX-07 and EX-08).',
      'Classify direct-effect statutory tax/GST laws vs indirect-effect pollution and factory laws under SA 250.',
      'Uncover the unlisted GPCB Closure & ₹38.00 Lakhs Compensation Order (#GPCB-ENV-2026-88) via Legal Fees Voucher #LF-219 and quantify total unprovided statutory charges (₹64.00 L; Adjusted PBT ₹416.00 L).',
      'Escalate intentional management concealment to independent TCWG (Audit Committee), require provisions over footnote-only disclosures, and map SA 705, SA 570, and external reporting consequences.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹14,200.00 / ₹480.00 L',
        sublabel: 'Unit-III = ₹5,400.00 L (38.03%)',
      },
      {
        label: 'Overall Materiality',
        value: '₹24.00 Lakhs',
        sublabel: '5% Draft PBT · PM ₹18.00 L · CTT ₹1.20 L',
      },
      {
        label: 'Omitted Tax & GST',
        value: '₹26.00 Lakhs',
        sublabel: 'TDS ₹14.50 L + CGST ₹11.50 L (EX-01)',
      },
      {
        label: 'Liquidity Headroom',
        value: '₹52.00 Lakhs',
        sublabel: 'Cash & Undrawn OD (31 Mar 2026)',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Management’s Compliance Register insists Unit-III has zero regulatory notices. Under SA 250 and SA 501, never stop at the secretarial checklist—read every line of the Legal Fees Ledger before drafting Note 22 or signing the report."',
  },

  exhibits: [...GAP_SA250_EXHIBITS_BATCH_1, ...GAP_SA250_EXHIBITS_BATCH_2],
  calculations: GAP_SA250_CALCULATIONS,
  decisions: GAP_SA250_DECISIONS,
  writtenQuestions: GAP_SA250_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA250_TESTING_WORKBOOK,
  debriefIssues: GAP_SA250_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA250_FOLLOW_UP_QUESTIONS,
};
