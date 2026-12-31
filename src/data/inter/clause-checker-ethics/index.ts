import type { InterCaseDefinition } from '../types';
import { ETHICS_EXHIBITS_BATCH_1 } from './exhibits1';
import { ETHICS_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  ETHICS_CALCULATIONS,
  ETHICS_DECISIONS,
  ETHICS_TESTING_WORKBOOK,
} from './tasks';
import {
  ETHICS_DEBRIEF_ISSUES,
  ETHICS_FOLLOW_UP_QUESTIONS,
  ETHICS_WRITTEN_QUESTIONS,
} from './report';

export {
  ETHICS_EXHIBITS_BATCH_1,
  ETHICS_EXHIBITS_BATCH_2,
  ETHICS_CALCULATIONS,
  ETHICS_DECISIONS,
  ETHICS_TESTING_WORKBOOK,
  ETHICS_WRITTEN_QUESTIONS,
  ETHICS_DEBRIEF_ISSUES,
  ETHICS_FOLLOW_UP_QUESTIONS,
};

export const SPECIALIZED_ETHICS_EXTENSION: InterCaseDefinition = {
  id: 'clause-checker-ethics-pack',
  clientId: 'ethics-misconduct-pack',
  caseCode: 'CASE-INTER-ETHICS149',
  title: 'Professional Ethics — Misconduct & Independence Dossier',
  subtitle:
    'CA Act, 1949 (First & Second Schedules) & Sec. 141(3)(d) · Contingent Fees, Clause 8 NOC, Website Rules, Relative Thresholds & Confidentiality',
  auditType: 'Professional Ethics & Independence Review (CA Inter & Final)',
  mode: 'inter',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },
  interSupport: {
    conceptRefresher: {
      title: 'CA Act, 1949 Schedules & Section 141(3)(d) Independence Refresher',
      summary:
        'Practicing Chartered Accountants are governed by the First Schedule (solicitation, NOC, commissions, contingent fees, website pull-model) and Second Schedule (confidentiality, gross negligence) alongside statutory disqualifications in Section 141(3)(d) of the Companies Act, 2013.',
      keyPoints: [
        'Contingent Fees & Commissions: Percentage/success fees violate First Schedule Part I Clause 10 (outside Reg. 192 exceptions); undisclosed vendor commissions breach First Schedule Part I Clauses 2 & 3.',
        'Prior Written Notice & Website Rules: Written communication with the retiring auditor is mandatory BEFORE acceptance (Clause 8); websites must follow a "pull" model with no superlative claims, discounts, or unapproved client names (Clauses 6 & 7).',
        'Section 141(3)(d) Caps (Rule 10): Relative equity cap is Rs 1,00,000 face value (60-day corrective window); indebtedness cap is Rs 5,00,000.',
        'Confidentiality (Second Schedule Part I Clause 1): Client information may never be disclosed externally without explicit client consent or legal duty.',
        'UDIN Compliance (Unique Document Identification Number): Mandatory 18-digit UDIN must be generated on the ICAI UDIN portal within 60 days of signing any audit report, certificate, or attestation document. Failure to generate UDIN constitutes professional misconduct under Clause (1) of Part II of the Second Schedule to the CA Act, 1949.',
      ],
      references: [
        'CA Act, 1949 — First Schedule Part I Clauses 2, 3, 6, 7, 8 & 10',
        'CA Act, 1949 — Second Schedule Part I Clause 1 & Part II Clause 1 (UDIN)',
        'Companies Act, 2013 — Section 141(3)(d)(i) & (ii) read with Rule 10',
        'SQC 1 & SA 220 — Quality Control & Supervision',
      ],
      penaltyPoints: 3,
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1: 'Separate clean admin records (CSR donation, CPE hours) from active misconduct issues in EX-01, EX-02, EX-03, and EX-05.',
        level2: 'Flag EX-01, EX-02, EX-03, and EX-05 as key evidence.',
        level3: 'Leave EX-04 and EX-06 unflagged because they contain clean routine disclosures.',
      },
      'risk-materiality': {
        level1: 'Compute the 10% contingent fee on Rs 60 L and the brother’s excess face value over Rs 1,00,000.',
        level2: 'Remember Clause 8 requires written communication with the previous CA, never a phone call with management.',
        level3: 'Rs 6.00 L fee and Rs 45,000 excess shareholding; both contingent fees and website popups breach CA Act schedules.',
      },
      testing: {
        level1: 'Check Meera Joshi’s loan balance against Rs 5,00,000 and compute 2.5% of the Rs 40 L ERP contract.',
        level2: 'Rs 6,20,000 − Rs 5,00,000 = Rs 1,20,000 excess indebtedness; 2.5% × Rs 40 L = Rs 1.00 L commission.',
        level3: 'Document both Schedule misconduct items and Sec. 141(3)(d) thresholds cleanly in the workpaper slots.',
      },
      confrontation: {
        level1: 'Consider whether client consent or statutory duty existed when SKU margin data was emailed.',
        level2: 'Partners remain accountable for articled assistant confidentiality breaches under SQC 1 / SA 220.',
        level3: 'Acknowledge Second Schedule Clause 1 breach, notify the Audit Committee promptly, contain the leak, and tighten DLP controls.',
      },
      'written-report': {
        level1: 'Use four clear headings addressing EX-01, EX-02, EX-03, and EX-05.',
        level2: 'Quote Clause 1, 2, 3, 6, 7, 8, 10 and Section 141(3)(d) with exact rupee amounts.',
        level3: 'Include the 60-day corrective rule for relative equity holdings vs. immediate disqualification for spouse indebtedness.',
      },
    },
  },
  briefing: {
    clientName: 'Surya Precision Engineering Ltd. — Ethics & Independence Review Desk',
    entityProfile:
      'Listed Precision Manufacturing Company (Appointment Gate for M/s Kulkarni & Associates, DEMOFRN123461)',
    roleTitle: 'Quality & Ethics Reviewer — Chartered Accountants Act, 1949 Desk',
    reportingPeriod: 'FY 2025-26 Acceptance & Independence Review',
    applicableStandards: [
      'Chartered Accountants Act, 1949: First Schedule Part I Clauses 2, 3, 6, 7, 8 & 10',
      'Chartered Accountants Act, 1949: Second Schedule Part I Clause 1 & Part II Clause 1 (UDIN — 18-digit, 60 days)',
      'Companies Act, 2013: Section 141(3)(d)(i) & (ii) read with Rule 10',
      'ICAI Website Guidelines, SQC 1 & SA 220',
    ],
    background: [
      'Before M/s Kulkarni & Associates issues its final acceptance sign-off for listed client Surya Precision Engineering Ltd., the firm’s Quality & Ethics Desk has compiled two evidence batches (EX-01 to EX-06) covering fee proposals, outgoing auditor notices, firm marketing, relative disclosures, and a DLP confidentiality alert.',
      'Separate clean routine certificates (EX-04 and EX-06) from active statutory and ethical breaches, quantify every excess and prohibited fee, and draft an Ethics & Independence Compliance Memorandum for the Managing Partner.',
    ],
    objectives: [
      'Flag the 4 key evidence exhibits (EX-01, EX-02, EX-03, EX-05) without flagging clean distractors.',
      'Quantify the prohibited contingent fee (Rs 6.00 L), vendor commission (Rs 1.00 L), and Section 141(3)(d) excesses (Rs 45,000 and Rs 1,20,000).',
      'Identify violations of First Schedule Clauses 2, 3, 6, 7, 8 & 10 and Second Schedule Clause 1.',
      'Draft a complete Compliance Memorandum setting out concrete corrective actions.',
    ],
    financialSnapshot: [
      {
        label: 'Proposed Audit Fee',
        value: 'Rs 18.00 Lakh',
        sublabel: 'Fixed annual statutory audit',
      },
      {
        label: 'Tax Appeal Demand',
        value: 'Rs 60.00 Lakh',
        sublabel: '10% contingent fee offered',
      },
      {
        label: 'Relative Shareholding',
        value: 'Rs 1,45,000 FV',
        sublabel: 'Limit Rs 1,00,000 (Sec. 141)',
      },
      {
        label: 'Spouse Loan Balance',
        value: 'Rs 6,20,000',
        sublabel: 'Limit Rs 5,00,000 (Sec. 141)',
      },
    ],
    partnerMemo:
      'Managing Partner Note: "Audit quality begins with independence. Inspect every email, declaration, and website snapshot carefully — do not let a fee proposal or informal phone call push the firm into disciplinary trouble."',
  },
  exhibits: [...ETHICS_EXHIBITS_BATCH_1, ...ETHICS_EXHIBITS_BATCH_2],
  calculations: ETHICS_CALCULATIONS,
  decisions: ETHICS_DECISIONS,
  testingWorkbook: ETHICS_TESTING_WORKBOOK,
  writtenQuestions: ETHICS_WRITTEN_QUESTIONS,
  debriefIssues: ETHICS_DEBRIEF_ISSUES,
  followUpQuestions: ETHICS_FOLLOW_UP_QUESTIONS,
};
