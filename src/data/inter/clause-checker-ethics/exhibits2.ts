import type { CaseExhibit } from '../types';

export const ETHICS_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'EX-04',
    code: 'EX-04',
    title: 'CSR Contribution Receipt & Registered Office Lease Renewal',
    category: 'Batch 2 · Routine Administration (Clean)',
    date: '2026-04-04',
    kind: 'document',
    summary:
      'Routine FY 2025-26 CSR donation acknowledgement to an independent Section 8 educational trust and standard office lease renewal agreement.',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean distractor exhibit. Neither the arm’s-length CSR donation to an unrelated trust nor the market-rate office lease creates an ethical conflict or statutory disqualification.',
    issuer: 'Admin & Secretarial Desk · Surya Precision Engineering Ltd.',
    referenceNo: 'SPEL/ADM/2026/088',
    sections: [
      {
        heading: '1. Corporate Social Responsibility Disbursement',
        paragraphs: [
          'Surya Precision Engineering Ltd. transferred Rs 12.00 lakh via RTGS to Vidya Setu Foundation (CSR-1 registered independent trust with no partner or relative affiliation) for rural STEM labs. Receipt dated 28 March 2026 is on file.',
        ],
      },
      {
        heading: '2. Registered Office Lease Renewal',
        paragraphs: [
          'Three-year commercial lease renewal for the Pune corporate office at Rs 4.20 lakh/month executed with an unrelated third-party REIT at prevailing market rent.',
        ],
      },
    ],
  },
  {
    id: 'EX-05',
    code: 'EX-05',
    title: 'Confidentiality Incident Report & Article Assistant Email Log',
    category: 'Batch 2 · Confidentiality & Secrecy',
    date: '2026-04-09',
    kind: 'document',
    summary:
      'IT security log capturing an articled assistant emailing unredacted client product-margin schedules to an external friend working at a competing manufacturer.',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents an unauthorized disclosure of confidential client information acquired during professional work without client consent or legal duty, violating Clause (1) of Part I of the Second Schedule to the CA Act, 1949.',
    issuer: 'Information Security · M/s Kulkarni & Associates',
    referenceNo: 'KA/INFOSEC/2026/012',
    sections: [
      {
        heading: '1. Summary of Data Transmission Alert',
        paragraphs: [
          'On 3 April 2026, Data Loss Prevention flagged an outbound attachment titled "Surya_Q4_SKU_Margins_Final.xlsx" sent from an articled assistant’s firm email to an external Gmail address belonging to a former college friend employed in corporate strategy at a competing precision engineering company.',
        ],
      },
      {
        heading: '2. Consent & Statutory Duty Verification',
        paragraphs: [
          'No written consent was obtained from Surya Precision Engineering Ltd. to share customer-wise margins externally, and no court order, summons, or statutory reporting requirement compelled the transmission. The partner on the engagement had no DLP alert escalation protocol documented in the SA 220 quality control file.',
        ],
      },
    ],
  },
  {
    id: 'EX-06',
    code: 'EX-06',
    title: 'CPE Compliance Summary & Peer Review Certificate',
    category: 'Batch 2 · Firm Quality Credentials (Clean)',
    date: '2026-04-02',
    kind: 'document',
    summary:
      'Annual Continuing Professional Education (CPE) hours statement and active ICAI Peer Review Certificate for M/s Kulkarni & Associates.',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean distractor exhibit confirming the firm’s partners completed required CPE hours and hold a valid Peer Review Certificate; no misconduct arises from this record.',
    issuer: 'Quality Control Partner · M/s Kulkarni & Associates',
    referenceNo: 'KA/PRB/2026/004',
    sections: [
      {
        heading: '1. Peer Review & CPE Status',
        paragraphs: [
          'ICAI Peer Review Board Certificate No. PR-019842 remains valid through 31 March 2028 covering all statutory audit engagements for listed entities.',
          'Both engagement partners (Engagement Partner Neha Kulkarni and CA A. Joshi) completed over 30 structured CPE credit hours during the calendar year ended 31 December 2025.',
        ],
      },
    ],
  },
];
