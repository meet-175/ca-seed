import type { InterCaseDefinition } from '../types';
import { GAP_SA720_EXHIBITS_BATCH_1 } from './exhibits1';
import { GAP_SA720_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  GAP_SA720_CALCULATIONS,
  GAP_SA720_DECISIONS,
  GAP_SA720_TESTING_WORKBOOK,
} from './tasks';
import {
  GAP_SA720_DEBRIEF_ISSUES,
  GAP_SA720_FOLLOW_UP_QUESTIONS,
  GAP_SA720_INTER_SUPPORT,
  GAP_SA720_WRITTEN_QUESTIONS,
} from './report';

export const GAP_SA720_CASE: InterCaseDefinition = {
  id: 'gap-sa720',
  clientId: 'gap-sa720',
  caseCode: 'INT-SA720',
  mode: 'inter',
  title: 'SA 720: The Glossy Report',
  subtitle:
    'Other Information Scope, Subtle Unit & Total Mismatches, TCWG Escalation & Unmodified FS Distinction',
  auditType:
    'Statutory Audit — Reading Other Information in Annual Reports (SA 720)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 7,
    'risk-materiality': 4,
    testing: 10,
    confrontation: 3,
    'written-report': 5,
    debrief: 3,
  },

  interSupport: GAP_SA720_INTER_SUPPORT,

  briefing: {
    clientName: 'Deccan Precision Bearings Listed Ltd.',
    entityProfile:
      'LSE-Listed Precision Bearings Manufacturer · ₹480.00 Cr Revenue · ₹60.00 Cr Audited PBT · Pune',
    roleTitle: 'Audit Senior — Annual Report & SA 720 Consistency Review',
    reportingPeriod: 'FY 2025–26 (Annual Report Sign-Off: 15 May 2026)',
    applicableStandards: [
      'SA 720 (Revised) — The Auditor’s Responsibilities Relating to Other Information',
      'SA 700 — Forming an Opinion and Reporting on Financial Statements',
      'SA 260 — Communication with Those Charged With Governance',
      'Companies Act, 2013 Sec. 134 Board’s Report & SEBI LODR Annual Report Rules',
    ],
    background: [
      'Your firm has completed the statutory audit of Deccan Precision Bearings Listed Ltd. (a fictional Pune precision bearings company) for FY 2025–26. The Audited Financial Statements (EX-01) carry zero misstatements: Revenue ₹480.00 Cr, Audited PBT ₹60.00 Cr (Overall Materiality 5% = ₹3.00 Cr; PM ₹2.25 Cr; CTT ₹0.15 Cr), and Audited PAT ₹45.00 Cr.',
      'Before tonight’s report signing, Corporate Communications sent the print-ready Glossy Annual Report Proof—Financial Highlights & Segment KPIs (EX-02) and the Chairman’s Statement & MD&A (EX-03)—plus a routine standalone website press release (EX-07) and print invoice (EX-08).',
      'Compare every line, unit header, and column total in the Glossy Annual Report against EX-01 Audited FS, quantify all inconsistencies, handle CFO and Company Secretary pushbacks (EX-05), and draft both your SA 720 Findings Note to TCWG and the "Other Information" section of the Independent Auditor’s Report.',
    ],
    objectives: [
      'Separate SA 720 Annual Report Other Information (EX-02, EX-03) from standalone web media outside the Annual Report (EX-07).',
      'Uncover the subtle ₹475.20 Cr R&D unit swap and ₹25.00 Cr segment/total mismatch (EX-01 + EX-02) plus ₹35.00 Cr omitted Short-Term Debt (EX-03).',
      'Refute CFO and CS pushbacks on ignoring PR highlights, modifying the clean FS opinion, omitting the OI section, or expressing positive assurance.',
      'Draft the SA 720 TCWG Findings Note and the compliant "Other Information" report section.',
    ],
    financialSnapshot: [
      {
        label: 'Audited Revenue / PBT / PAT',
        value: '₹480 / ₹60 / ₹45 Cr',
        sublabel: 'EX-01 Clean Unmodified FS',
      },
      {
        label: 'Materiality (5% Audited PBT)',
        value: 'OM ₹3.00 Crores',
        sublabel: 'PM ₹2.25 Cr · CTT ₹0.15 Cr',
      },
      {
        label: 'Audited R&D Spend (Note 21)',
        value: '₹4.80 Cr (₹480 Lakhs)',
        sublabel: 'Cross-check EX-02 Page 4 Units',
      },
      {
        label: 'Audited Borrowings (Note 14)',
        value: '₹130.00 Cr (LT 95 + ST 35)',
        sublabel: 'Actual Debt-Equity 0.50:1',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Our financial statements are clean—so check every table unit and cross-foot sum in the Glossy Annual Report proof carefully! Remember: under SA 720 we do not give assurance on Other Information, and errors in the Annual Report do not qualify clean accounts—they go to TCWG and the Other Information section."',
  },

  exhibits: [...GAP_SA720_EXHIBITS_BATCH_1, ...GAP_SA720_EXHIBITS_BATCH_2],
  calculations: GAP_SA720_CALCULATIONS,
  decisions: GAP_SA720_DECISIONS,
  writtenQuestions: GAP_SA720_WRITTEN_QUESTIONS,
  testingWorkbook: GAP_SA720_TESTING_WORKBOOK,
  debriefIssues: GAP_SA720_DEBRIEF_ISSUES,
  followUpQuestions: GAP_SA720_FOLLOW_UP_QUESTIONS,
};
