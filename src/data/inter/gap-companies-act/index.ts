import type { InterCaseDefinition } from '../types';
import { GAP_CA_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_CA_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_CA_CALCULATIONS,
  GAP_CA_DECISIONS,
  GAP_CA_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_CA_DEBRIEF_ISSUES,
  GAP_CA_FOLLOW_UP_QUESTIONS,
  GAP_CA_INTER_SUPPORT,
  GAP_CA_WRITTEN_QUESTIONS,
} from './report';

export const GAP_COMPANIES_ACT_CASE: InterCaseDefinition = {
  id: 'gap-companies-act',
  clientId: 'gap-companies-act',
  caseCode: 'INT-CA13',
  mode: 'inter',
  title: 'Companies Act: Auditor Appointment to Removal',
  subtitle:
    'Sec. 139–144 Lifecycle: Rotation, Form ADT-1, Indirect Disqualification, Remuneration, Fraud Duty & Removal',
  auditType:
    'Company Audit & Statutory Governance — Companies Act, 2013 (Sec. 139–144)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_CA_INTER_SUPPORT,

  briefing: {
    clientName: 'Cauvery Refractories & Alloys Ltd.',
    entityProfile:
      'Unlisted Public Manufacturing Co. · ₹18.00 Cr Paid-up Capital · ₹58.00 Cr Bank Debt · Bengaluru',
    roleTitle: 'Statutory Governance & Audit Compliance Reviewer',
    reportingPeriod: 'FY 2025–26 Audit Governance Lifecycle Review (May 2026)',
    applicableStandards: [
      'Companies Act, 2013 — Sec. 139 (Appointment, ADT-1, Rotation & Casual Vacancy)',
      'Companies Act, 2013 — Sec. 140(1) (Mid-Term Removal via Form ADT-2 & Special Resolution)',
      'Companies Act, 2013 — Sec. 141(3)(d)(i) & 141(4) (Indirect Relative Interest & Vacation)',
      'Companies Act, 2013 — Sec. 142(2) (Remuneration) & Sec. 143(1)/(12) Rule 13 (Form ADT-4)',
    ],
    background: [
      'Walk the complete Companies Act, 2013 lifecycle of a statutory auditor at Cauvery Refractories & Alloys Ltd. (a fictional unlisted public company in Bengaluru with Paid-up Capital ₹18.00 Cr and Bank Borrowings ₹58.00 Cr).',
      'Following outgoing firm M/s Ramanathan & Associates’ 10-year tenure (FY 2015–16 to FY 2024–25), shareholders appointed M/s Nambiar, Menon & Co. at the 10 September 2025 AGM (Statutory Audit Fee ₹12.00 L + Audit Expenses ₹1.20 L + Tax Audit ₹3.00 L), and the Company filed Form ADT-1 on 04 October 2025.',
      'During April 2026 fieldwork under Sec. 143(1), M/s Nambiar, Menon & Co. uncovered a ₹1.35 Cr vendor fraud triggering Sec. 143(12) reporting—prompting MD Vikramaditya Hegde to circulate an Ordinary EGM Resolution for 29 May 2026 to remove them. Meanwhile, cross-checking EX-02 against Group Subsidiary Register EX-03 reveals a hidden indirect-interest twist. Verify every step and draft the Compliance Memo.',
    ],
    objectives: [
      'Verify Sec. 139(2) mandatory 10-year rotation and calculate the 9-day Company delay in filing Form ADT-1.',
      'Distinguish Sec. 142(2) audit remuneration (₹13.20 L) from separate Tax Audit fees (₹3.00 L).',
      'Prove hidden Sec. 141(3)(d)(i) disqualification from Mrs. Priya Menon’s pre-existing ₹1.80 L FV subsidiary shares (EX-02 + EX-03) and map Sec. 141(4) casual vacancy.',
      'Block the unlawful 29 May Ordinary Resolution removal under Sec. 140(1), protect Sec. 143(12) Form ADT-4 fraud reporting, and draft the Compliance Memo.',
    ],
    financialSnapshot: [
      {
        label: 'Paid-Up Cap / Bank Debt',
        value: '₹18.00 Cr / ₹58.00 Cr',
        sublabel: 'Triggers Sec. 139(2) Firm Rotation',
      },
      {
        label: 'AGM & Form ADT-1',
        value: '10 Sep → 04 Oct 2025',
        sublabel: '24 days elapsed vs 15-day rule',
      },
      {
        label: 'Audit & Tax Fees (EX-01)',
        value: '₹12 L + ₹1.20 L (+ ₹3 L)',
        sublabel: 'Check Sec. 142(2) definition',
      },
      {
        label: 'Suspected Fraud (EX-04)',
        value: '₹1.35 Crores (≥ ₹1 Cr)',
        sublabel: 'Triggers Sec. 143(12) ADT-4',
      },
    ],
    partnerMemo:
      'Audit Committee Chair Justice (Retd.) K. Subramanian: "Do not stop at M/s Nambiar, Menon & Co.’s certificate declaring zero direct shares in the parent company—check our 78%-owned subsidiary register too! And advise the Board urgently before that unlawful 29 May removal EGM notice creates a statutory violation."',
  },

  exhibits: [...GAP_CA_EXHIBITS_BATCH_1, ...GAP_CA_EXHIBITS_BATCH_2],
  calculations: GAP_CA_CALCULATIONS,
  decisions: GAP_CA_DECISIONS,
  writtenQuestions: GAP_CA_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_CA_TESTING_WORKBOOK,
  debriefIssues: GAP_CA_DEBRIEF_ISSUES,
  followUpQuestions: GAP_CA_FOLLOW_UP_QUESTIONS,
};
