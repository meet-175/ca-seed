import type { InterCaseDefinition } from '../types';
import { COMPANY_AUDIT_EXHIBITS_BATCH_1 } from './exhibits1';
import { COMPANY_AUDIT_EXHIBITS_BATCH_2 } from './exhibits2';
import {
  COMPANY_AUDIT_CALCULATIONS,
  COMPANY_AUDIT_DECISIONS,
  COMPANY_AUDIT_TESTING_WORKBOOK,
} from './tasks';
import {
  COMPANY_AUDIT_DEBRIEF_ISSUES,
  COMPANY_AUDIT_FOLLOW_UP_QUESTIONS,
  COMPANY_AUDIT_WRITTEN_QUESTIONS,
} from './report';

export {
  COMPANY_AUDIT_EXHIBITS_BATCH_1,
  COMPANY_AUDIT_EXHIBITS_BATCH_2,
  COMPANY_AUDIT_CALCULATIONS,
  COMPANY_AUDIT_DECISIONS,
  COMPANY_AUDIT_TESTING_WORKBOOK,
  COMPANY_AUDIT_WRITTEN_QUESTIONS,
  COMPANY_AUDIT_DEBRIEF_ISSUES,
  COMPANY_AUDIT_FOLLOW_UP_QUESTIONS,
};

export const SPECIALIZED_COMPANY_EXTENSION: InterCaseDefinition = {
  id: 'clause-checker-company-pack',
  clientId: 'company-audit-pack',
  caseCode: 'CASE-INTER-COMP139',
  title: 'Company Audit — Statutory Compliance & Eligibility Dossier',
  subtitle:
    'Companies Act, 2013 (Sec. 139–144) · Rotation, AGM Ratification, Audit Ceiling & Related-Entity Eligibility Opinion',
  auditType: 'Company Audit & Statutory Compliance (CA Intermediate)',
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
      title: 'Companies Act, 2013 — Statutory Auditor Rotation, Ceiling & Independence Rules',
      summary:
        'Company audit eligibility under Sections 139–144 turns on entity status, individual vs. firm tenure caps, omission of annual AGM ratification after the 2017 Amendment, partner-wise audit ceilings, and direct or indirect non-audit restrictions across group companies.',
      keyPoints: [
        'Rotation (Sec. 139(2) read with Rule 5 & Rule 6): Listed and prescribed companies cannot appoint an individual auditor for more than 1 term of 5 consecutive years, or an audit firm for more than 2 terms of 5 consecutive years, followed by a 5-year cooling-off period.',
        'AGM Ratification (Sec. 139(1)): The Companies (Amendment) Act, 2017 (effective 7 May 2018) omitted the first proviso to Section 139(1), eliminating annual ratification of a statutory auditor at subsequent AGMs during an approved 5-year term.',
        'Audit Limit (Sec. 141(3)(g)): A Chartered Accountant may hold up to 20 company audits, excluding One Person Companies (OPCs), Dormant Companies, Small Companies u/s 2(85), and Private Companies with paid-up capital < Rs 100 crore that have not defaulted on Sec. 137 / Sec. 92 filings.',
        'Prohibited Services & Vacation (Sec. 144, Sec. 141(3)(i) & Sec. 141(4)): Designing and implementing financial information systems (Sec. 144(c)) and other listed services are barred directly or indirectly to the company, its holding company, or its subsidiary, triggering disqualification and vacation of office.',
      ],
      references: [
        'Sec. 139(1) (2017 Amendment)',
        'Sec. 139(2) & Rule 5/6',
        'Sec. 141(3)(g)',
        'Sec. 141(3)(i) & 141(4)',
        'Sec. 144(c) & Explanation',
      ],
      penaltyPoints: 3,
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Review both batches carefully: Batch 1 covers appointment registers, Board/AGM extracts, and the Rs 37.00 L fee ledger; Batch 2 contains admin minutes, subsidiary KYC records, and Audit Committee correspondence.',
        level2:
          'Reconcile every fee invoice reference and vendor shareholding entry across Batch 1 and Batch 2, and separate clean corporate admin items (CSR and warehouse leases) from statutory audit issues.',
        level3:
          'Verify whether each proposed appointee satisfies Sections 139(2), 141(3)(g), and 144 across parent Beta Industrial Holdings Ltd., peer Gamma Textiles Ltd., and subsidiary Delta Components Pvt. Ltd.',
      },
      'risk-materiality': {
        level1:
          'Distinguish individual vs. firm tenure limits under Section 139(2) and identify permissible statutory/attestation services in EX-03.',
        level2:
          'Remember that OPCs, Small Companies, and compliant Private Companies below Rs 100 Cr paid-up capital are excluded when counting Section 141(3)(g) audits.',
        level3:
          'Sum Beta’s permissible audit, tax audit u/s 44AB, and GST certification fees (18.00 + 4.50 + 2.50), and test Engagement Partner Harish’s 5 completed years against the 1-term individual cap.',
      },
      testing: {
        level1:
          'Cross-check every vendor billing line in EX-03 against subsidiary procurement contracts and MCA ownership records in Batch 2.',
        level2:
          'Compute the consultancy fee share of the Rs 37.00 L group ledger and test partner common control / shareholding alongside deliverables under Section 144.',
        level3:
          'Add 1 proposed Beta engagement to Engagement Partner Vikram’s 17 countable audits (after excluding the 3 exempt entities) and link PO-DL-409 to subsidiary KYC and SOW.',
      },
      confrontation: {
        level1:
          'Test the Audit Committee Chair’s two objections directly against the statutory wording of Section 144 and its Explanation.',
        level2:
          'Check whether separate incorporation of a consultancy entity or subsidiary status of the recipient removes a Section 144 bar.',
        level3:
          'Reject the separate-entity and subsidiary excuses; cite Section 144 ("directly or indirectly" + holding/subsidiary), Section 141(3)(i), and Section 141(4).',
      },
      'written-report': {
        level1:
          'Structure your Compliance Opinion into numbered headings covering Rotation (139(2)), Ratification & Ceiling (139(1), 141(3)(g)), Group Eligibility (144, 141(3)(i)), and Board Remedy (141(4)).',
        level2:
          'Include reconciled rupee figures (Rs 25.00 L Beta attest fees, Rs 12.00 L / 32.43% PO-DL-409 billing) and audit counts (18 of 20 countable audits).',
        level3:
          'Explicitly address Audit Committee Chair R. Subramanian’s arguments, bar M/s Deshmukh & Co.’s Beta nomination, flag Section 141(4) vacation risk at Delta, and note that Beta’s Rs 84.00 L CSR spend is clean.',
      },
    },
  },
  briefing: {
    clientName: 'Beta Industrial Holdings Group — Statutory Compliance Review Desk',
    entityProfile:
      'Listed Holding Company (Beta Industrial Holdings Ltd., PUC Rs 35 Cr / Turnover Rs 420 Cr), Peer Listed Company (Gamma Textiles Ltd.) & Wholly Owned Subsidiary (Delta Components Pvt. Ltd.)',
    roleTitle: 'Senior Audit Compliance Reviewer — Companies Act, 2013 Desk',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (12th AGM Eligibility Gate)',
    applicableStandards: [
      'Companies Act, 2013: Sections 139(1), 139(2), 141(3)(g), 141(3)(i), 141(4), 144',
      'Companies (Audit and Auditors) Rules, 2014 (Rules 5 & 6)',
      'Companies (Amendment) Act, 2017 (effective 7 May 2018)',
      'Income-tax Act, 1961 (Sec. 44AB) & Companies Act, 2013 (Sec. 2(85), 92, 135, 137, 152, 180, 198)',
    ],
    background: [
      'Ahead of Beta Industrial Holdings Ltd.’s 12th Annual General Meeting (September 2026), the Audit Committee has referred its incumbent individual auditor rotation file, standby audit firm nomination, peer AGM notice review, and group professional fee ledger for statutory sign-off.',
      'Two evidence batches sit in your Binder: Batch 1 (EX-01 to EX-03) covers Form ADT-1 appointment histories, Engagement Partner Vikram Deshmukh’s Section 141(3)(g) ceiling declaration, Beta and Gamma Board/AGM resolutions, and the Rs 37.00 lakh FY 2025-26 group fee ledger; Batch 2 (EX-04 to EX-06) contains routine CSR/lease minutes, subsidiary Delta Components Pvt. Ltd. procurement/KYC extracts, and Audit Committee correspondence.',
      'Verify every statutory threshold, separate clean administrative distractors from compliance breaches, cross-check all entity and vendor records across Batch 1 and Batch 2, and issue a formal Statutory Compliance Opinion.',
    ],
    objectives: [
      'Test Engagement Partner Harish Menon’s proposed re-appointment at Beta under Section 139(2) and verify Gamma Textiles Ltd.’s omitted 2024 AGM ratification under Section 139(1).',
      'Reconcile Beta’s Rs 25.00 lakh permissible attestation fees and compute Engagement Partner Vikram Deshmukh’s countable company audits under Section 141(3)(g).',
      'Cross-check group vendor billings, entity ownership records, and service scopes across Batch 1 and Batch 2 to uncover any statutory eligibility disqualifications.',
      'Respond firmly to Audit Committee pushback and draft a section-referenced Compliance Opinion with clear remedial actions.',
    ],
    financialSnapshot: [
      {
        label: 'Beta Capital / Turnover',
        value: 'PUC Rs 35 Cr / Rs 420 Cr',
        sublabel: 'Listed public parent company',
      },
      {
        label: 'Beta Permissible Fees',
        value: 'Rs 25.00 Lakh',
        sublabel: '18.00 + 4.50 (44AB) + 2.50 L GST',
      },
      {
        label: 'Subsidiary Consultancy',
        value: 'Rs 12.00 Lakh',
        sublabel: 'Part of Rs 37.00 L group ledger',
      },
      {
        label: 'Sec. 141(3)(g) Schedule',
        value: '17 + 3 Exempt',
        sublabel: '4 Listed + 6 Public + 7 Large Pvt',
      },
    ],
    partnerMemo:
      'Review Mandate from Senior Compliance Desk: "Before Beta prints its 12th AGM notice, inspect both batches (EX-01 through EX-06) thoroughly. Do not take any Board resolution or vendor summary at face value—verify every figure, separate unrelated admin items, cross-check parent and subsidiary records, and send the Audit Committee an airtight Compliance Opinion citing exact Companies Act sections."',
  },
  exhibits: [
    ...COMPANY_AUDIT_EXHIBITS_BATCH_1,
    ...COMPANY_AUDIT_EXHIBITS_BATCH_2,
  ],
  calculations: COMPANY_AUDIT_CALCULATIONS,
  decisions: COMPANY_AUDIT_DECISIONS,
  testingWorkbook: COMPANY_AUDIT_TESTING_WORKBOOK,
  writtenQuestions: COMPANY_AUDIT_WRITTEN_QUESTIONS,
  debriefIssues: COMPANY_AUDIT_DEBRIEF_ISSUES,
  followUpQuestions: COMPANY_AUDIT_FOLLOW_UP_QUESTIONS,
};
