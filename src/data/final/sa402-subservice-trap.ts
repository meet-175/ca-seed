import type { FinalCaseDefinition } from './types';

export const SA402_SUBSERVICE_TRAP_CASE: FinalCaseDefinition = {
  id: 'sa402-subservice-trap',
  clientId: 'ca-final-sa402-advanced',
  caseCode: 'FIN-SA402-ADV',
  title: 'SA 402 — The Sub-Service Trap (Advanced)',
  subtitle: 'Carve-Out vs. Inclusive Method, SOC 1 vs. SOC 2 & Substantive Loan Testing',
  auditType: 'SA 402 — Service & Sub-Service Organizations (Advanced)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },

  briefing: {
    clientName: 'Narmada FinServe Capital Ltd.',
    entityProfile: 'Listed Middle-Layer NBFC · Mumbai · ₹1,200.00 Cr Gross Loan Portfolio',
    roleTitle: 'Engagement Manager (Statutory & ICFR Audit)',
    reportingPeriod: 'FY 2025–26 (Year Ended 31 March 2026)',
    applicableStandards: [
      'SA 402 (Service Organizations)',
      'SAE 3402 / SOC 1 vs. SOC 2',
      'SA 330',
      'SA 320',
      'SA 450',
      'SA 240',
      'SA 265',
      'SA 705 (Revised)',
      'Ind AS 109',
    ],
    background: [
      'Narmada FinServe Capital Ltd. (NFCL) is a listed Middle-Layer NBFC providing MSME working-capital and corporate term loans across western India. NFCL outsources its entire loan origination, borrower KYC routing, monthly interest accrual engine, and general ledger sub-ledger posting to CloudSecure FinTech Systems Pvt. Ltd. ("LendCore v4.2").',
      'CloudSecure does not own physical data centers; LendCore v4.2 runs on Amazon Web Services (AWS — Mumbai Region ap-south-1) for infrastructure, power redundancy, storage failover, and backups, and connects to an external identity verification sub-processor (VeriGate e-KYC Gateway) for automated PAN/Aadhaar/CKYC screening.',
      'For the year ended 31 March 2026, NFCL reports a Gross Loan Portfolio of ₹1,200.00 Cr (₹920.00 Cr disbursed Q1–Q3; ₹280.00 Cr disbursed Q4), booked Stage-1 Expected Credit Loss (ECL) of ₹24.00 Cr (2.00% flat), and Draft Profit Before Tax (PBT) of ₹120.00 Cr. Overall Materiality is set at 5% of Draft PBT (₹6.00 Cr), with Performance Materiality at 75%.',
      'CloudSecure has delivered an extract of its SOC 1 Type 2 report (covering 01 April 2025 to 31 March 2026, issued 12 April 2026) alongside a SOC 2 Type 2 attestation summary. Management expects rapid control reliance so the Board can approve FY 2025–26 financial statements tomorrow.',
    ],
    objectives: [
      'Evaluate CloudSecure’s Carve-Out vs. Inclusive presentation for AWS (ap-south-1) and VeriGate under SA 402 ¶17 and determine required audit procedures for excluded sub-service controls.',
      'Distinguish SOC 1 Type 2 (ICFR) from SOC 2 Type 2 (Trust Services Criteria) and refute invalid security-report reliance claims.',
      'Cross-check SOC 1 Type 2 exception narratives against underlying Q4 system change logs, KYC exception records, and substantive loan vouching files to verify operating effectiveness through 31 March 2026.',
      'Execute substantive sample testing on Q4 loans and failover batches, quantify exact credit-loss and interest misstatements, record Condition/Criteria/Effect findings, and draft the formal SA 402 Reliance & Substantive Testing Conclusion Memorandum.',
    ],
    financialSnapshot: [
      {
        label: 'Gross Loan Portfolio',
        value: '₹1,200.00 Cr',
        sublabel: 'Q1–Q3 ₹920 Cr · Q4 ₹280 Cr',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹120.00 Cr',
        sublabel: 'Unadjusted FY 2025–26',
      },
      {
        label: 'Booked ECL Allowance',
        value: '₹24.00 Cr',
        sublabel: '2.00% flat Stage-1 provision',
      },
      {
        label: 'Overall Materiality (5%)',
        value: '₹6.00 Cr',
        sublabel: 'PM benchmark = 75% of OM',
      },
    ],
    partnerMemo:
      'Engagement Partner Vikramaditya Rao: "Narmada’s CFO wants to rely on CloudSecure’s SOC reports and close the loan book without expanding substantive sampling. Review every exhibit carefully—especially the service-organization scope, sub-service carve-outs, exception logs, and Q4 disbursements. Do not accept summary assertions at face value; tie every control claim back to actual dates and Rupee balances."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'CloudSecure SOC 1 Type 2 Report Extract (SAE 3402 / ISAE 3402)',
      category: 'Service Auditor Report',
      date: '12 April 2026',
      kind: 'document',
      issuer: 'Mehta & Deshmukh Assurance LLP (Independent Service Auditor)',
      referenceNo: 'SOC1-CS-2026-402',
      isKeyEvidence: true,
      evidenceRationale:
        'Key evidence establishing three core SA 402 facts: (1) CloudSecure uses the Carve-Out method excluding AWS (ap-south-1) and VeriGate e-KYC controls (SA 402 ¶17); (2) Section III specifies mandatory CSOCs and CUECs; and (3) Section IV reports Exception EX-KYC-04 with management claiming "CLOSED & REMEDIATED" without disclosing the remediation date (which EX-04 exposes as 04 April 2026, after year-end).',
      summary:
        'Extracts of Sections I, III, and IV of CloudSecure FinTech Systems Pvt. Ltd.’s SOC 1 Type 2 report on LendCore v4.2 covering 01 April 2025 to 31 March 2026.',
      sections: [
        {
          heading: 'Section I — Independent Service Auditor’s Report (Extract)',
          paragraphs: [
            'Scope & Period Covered: We have examined CloudSecure FinTech Systems Pvt. Ltd.’s description of its LendCore v4.2 Loan Origination, Interest Accrual, and Sub-Ledger Posting System throughout the period 01 April 2025 to 31 March 2026, and the suitability of design and operating effectiveness of controls relevant to user entities’ Internal Control over Financial Reporting (ICFR). Report Date: 12 April 2026.',
            'Basis for Qualified Opinion (Control Objective 4 — Loan Onboarding Identity Controls): Except for the matter described in Section IV (Exception EX-KYC-04 relating to automated KYC timeout fallback handling during Q4), controls operated effectively throughout the period to achieve the stated control objectives.',
          ],
        },
        {
          heading: 'Section III — Sub-Service Organizations (Carve-Out Method), CSOCs & CUECs',
          paragraphs: [
            'Carve-Out Disclosure: CloudSecure uses the CARVE-OUT METHOD. LendCore v4.2 relies on two sub-service organizations whose relevant control objectives and related controls are EXCLUDED from the scope of this report: (a) Amazon Web Services (AWS — Mumbai Region ap-south-1) for physical data center security, environmental/power redundancy, automated database failover, and replication integrity; and (b) VeriGate e-KYC Services Pvt. Ltd. for real-time PAN, Aadhaar, and CKYC API identity verification.',
            'Complementary Subservice Organization Controls (CSOCs): CloudSecure’s control objectives can be achieved only if: (CSOC-01) AWS maintains uninterrupted storage failover and prevents duplicate transaction replays across ap-south-1 availability zones; and (CSOC-02) VeriGate e-KYC returns authenticated, non-cached borrower identity matches within API SLA thresholds.',
            'Complementary User Entity Controls (CUECs): User entities (including Narmada FinServe Capital Ltd.) MUST design and operate: (CUEC-01) Independent credit-operations verification of physical PAN, GSTIN/MCA, and bank beneficiary match before activating disbursement for any loan flagged in the KYC exception queue; and (CUEC-02) Daily reconciliation of LendCore batch interest and disbursement control totals against the General Ledger and bank settlement reports.',
          ],
        },
        {
          heading: 'Section IV — Description of Tests & Exceptions (Control Objective 4)',
          paragraphs: [
            'Control ID CO4-KYC-02: LendCore v4.2 automatically blocks loan account activation whenever VeriGate e-KYC fails or times out, routing the application to the user entity’s mandatory manual KYC approval queue.',
            'Test Result — Exception EX-KYC-04: Out of 40 Q4 onboarding transactions sampled by the service auditor, 12 transactions experienced VeriGate API timeouts exceeding 4 seconds and were automatically transitioned to "APPROVED" via a system fallback flag ("TIMEOUT-AUTOPASS") instead of halting for user-entity CUEC review.',
            'CloudSecure Management’s Response (Unaudited): "Management Remediation Status: CLOSED & REMEDIATED. Root cause traced to a configuration release. Engineering deployed Patch v4.2.9 to permanently disable TIMEOUT-AUTOPASS and enforce hard CKYC blocking. Independent re-testing of 25 post-patch transactions passed with zero exceptions prior to issuance of this report."',
          ],
        },
      ],
      footerNote:
        'Note: CloudSecure Management’s remediation response in Section IV is unaudited and does not state the production deployment date of Patch v4.2.9.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'SOC 2 Type 2 Summary & Client / Service Org Email Thread',
      category: 'Client & Vendor Correspondence',
      date: '14 April 2026',
      kind: 'email',
      subject: 'RE: FY 2025-26 Audit Closure — SOC 2 Type 2 (99.9% Security), AWS Coverage & KYC Checks',
      isKeyEvidence: true,
      evidenceRationale:
        'Key evidence demonstrating two classic SA 402 failures: (1) CloudSecure IT Manager pushes a SOC 2 Type 2 Trust Services report (Security/Availability/Confidentiality) and an AWS ISO 27001 brochure as substitutes for ICFR evidence and AWS SOC 1 Type 2; and (2) NFCL’s Operations Head admits CUEC-01 (manual borrower identity verification) is performed only "sometimes, if we have time."',
      summary:
        'Email chain between CloudSecure’s IT Manager, NFCL’s CFO, and NFCL’s Head of Credit Operations attaching CloudSecure’s SOC 2 Type 2 executive summary.',
      thread: [
        {
          id: 'msg-1',
          from: 'Vikram Nair <v.nair@cloudsecure.in> (IT Manager, CloudSecure FinTech)',
          to: 'Rajeshwari Iyer <cfo@narmadafinserve.in> (CFO, Narmada FinServe)',
          cc: 'Audit Engagement Team <audit@kulkarni-partners.in>',
          timestamp: '14 Apr 2026, 09:40 IST',
          body: [
            'Dear Rajeshwari & Audit Team,',
            'I understand the auditors raised questions about AWS being carved out of our SOC 1 Type 2 report and about Exception EX-KYC-04. To save everyone time, I have attached our CloudSecure SOC 2 Type 2 Report Executive Summary (covering AICPA Trust Services Criteria: Security, Availability, Processing Integrity, Confidentiality, and Privacy) which gave us a 99.9% Security & Availability score for FY 2025–26.',
            'Since SOC 2 Type 2 proves our platform is 99.9% secure and AWS is the world’s largest cloud provider with an ISO 27001 brochure (also attached), you can rely on our SOC 2 report for your financial audit and treat AWS data center controls as fully covered.',
          ],
          attachmentLabel: 'CloudSecure_SOC2_Type2_Summary.pdf · AWS_ISO27001_Flyer.pdf',
        },
        {
          id: 'msg-2',
          from: 'Rajeshwari Iyer <cfo@narmadafinserve.in> (CFO, Narmada FinServe)',
          to: 'Audit Engagement Team <audit@kulkarni-partners.in>',
          cc: 'Suresh Kulkarni <ops@narmadafinserve.in>',
          timestamp: '14 Apr 2026, 10:15 IST',
          body: [
            'Hi Team,',
            'As Vikram explained, CloudSecure’s SOC 2 score is 99.9% and EX-KYC-04 is already marked "CLOSED & REMEDIATED" in Section IV of the SOC 1 report. AWS is an S&P 500 cloud giant—nobody doubts AWS’s servers. Please confirm we can close the loan book without expanding substantive sampling, as our Audit Committee meets tomorrow morning.',
          ],
        },
        {
          id: 'msg-3',
          from: 'Suresh Kulkarni <ops@narmadafinserve.in> (Head of Credit Operations, Narmada FinServe)',
          to: 'Audit Engagement Team <audit@kulkarni-partners.in>',
          cc: 'Rajeshwari Iyer <cfo@narmadafinserve.in>',
          timestamp: '14 Apr 2026, 11:05 IST',
          body: [
            'In response to your walkthrough query on CUEC-01 (manual borrower PAN/GSTIN/bank-account verification before activating loans flagged with KYC timeouts):',
            'During Q4, our origination desk was chasing year-end disbursement targets. If LendCore auto-approved a loan after a VeriGate timeout, our credit officers did not re-check physical KYC documents unless a branch manager specifically escalated it—honestly, we verified them manually only sometimes, if we had time. For CUEC-02 (daily interest batch tie-out), we reconciled monthly GL totals against LendCore dashboards rather than batch job-retry logs.',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Master Outsourcing Agreement & Sub-Service Addendum',
      category: 'Contractual Agreement',
      date: '01 April 2025 (Renewed)',
      kind: 'document',
      issuer: 'Narmada FinServe Capital Ltd. & CloudSecure FinTech Systems Pvt. Ltd.',
      referenceNo: 'MSA-NFCL-CS-2025/09',
      isKeyEvidence: true,
      evidenceRationale:
        'Key contractual evidence proving NFCL’s right to request AWS’s SOC 1 Type 2 report via AWS Artifact NDA (refuting any claim that AWS controls are unreachable) and confirming that LendCore was contractually bound to route VeriGate timeouts to NFCL’s manual KYC CUEC queue.',
      summary:
        'Key clauses of the Master Loan Processing Agreement governing AWS cloud hosting, VeriGate e-KYC sub-processing, audit rights, and division of KYC controls.',
      sections: [
        {
          heading: 'Clause 4 — Authorized Sub-Service Organizations',
          paragraphs: [
            '4.1 CloudSecure hosts the LendCore v4.2 production databases, interest calculation batch engines, and financial reporting replication clusters exclusively on Amazon Web Services (AWS) India Region (Mumbai / ap-south-1).',
            '4.2 CloudSecure integrates real-time borrower identity verification with VeriGate e-KYC Services Pvt. Ltd. All loan originations exceeding ₹1.00 Lakh require verified PAN, Aadhaar/DIN, and CKYC match prior to disbursement activation.',
          ],
        },
        {
          heading: 'Clause 7 — Audit Rights & Sub-Service Assurance Reports',
          paragraphs: [
            '7.1 CloudSecure shall furnish an annual SAE 3402 / SOC 1 Type 2 report covering controls relevant to NFCL’s financial reporting within 15 days of fiscal year-end.',
            '7.2 Where CloudSecure utilizes the Carve-Out method for infrastructure sub-processors, CloudSecure shall facilitate NFCL and its statutory auditors obtaining AWS’s independent SOC 1 Type 2 report (including Bridge Letters where applicable) under AWS Artifact standard NDA terms within 5 business days of written request.',
          ],
        },
        {
          heading: 'Clause 9 — Allocation of KYC Controls (CSOC / CUEC Matrix)',
          paragraphs: [
            '9.1 VeriGate e-KYC (Sub-Service CSOC) is responsible for authenticating government identity APIs and returning Pass/Fail status within 4 seconds.',
            '9.2 In the event of a VeriGate timeout or API failure, LendCore v4.2 MUST quarantine the application in "KYC-PENDING" status and block disbursement generation.',
            '9.3 NFCL Credit Operations (User Entity CUEC-01) bears sole responsibility for verifying physical KYC, CERSAI charge eligibility, and bank beneficiary name alignment before releasing any quarantined application.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'CloudSecure System Incident, Change & KYC Exception Log (Q4 FY 2025–26)',
      category: 'IT Change & Exception Log',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Critical cross-check exhibit exposing TWO pivotal findings: (1) Ticket #LEND-2026-884 proves Patch v4.2.9 remediating EX-KYC-04 was deployed on 04 April 2026 (post-year-end), proving the KYC control failed throughout 18 Jan–31 Mar 2026; and (2) Ticket #AWS-2026-142 reveals the 14 Feb 2026 AWS ap-south-1b failover retry duplicated monthly interest batch BATCH-INT-20260214 on the ₹180.00 Cr corporate pool (₹1.80 Cr overstatement).',
      summary:
        'Chronological extract from CloudSecure’s Jira Change Management & Exception Portal covering LendCore v4.2 releases, AWS ap-south-1 incidents, and high-value KYC timeout flags from January to April 2026.',
      unitNote: 'All timestamps in IST; Loan principals in ₹ Crore where applicable.',
      columns: [
        { key: 'ticketId', label: 'Ticket / Ref', type: 'text', filterable: true },
        { key: 'eventDate', label: 'Event Date', type: 'date', filterable: true },
        { key: 'systemLayer', label: 'Layer / Sub-Service', type: 'text', filterable: true },
        { key: 'eventSummary', label: 'Incident / Change Description', type: 'text' },
        { key: 'status', label: 'Log Status', type: 'text', filterable: true },
      ],
      rows: [
        {
          ticketId: '#LEND-2026-712',
          eventDate: '2026-01-18',
          systemLayer: 'LendCore v4.2.7 / VeriGate API',
          eventSummary:
            'Config update deployed to reduce origination latency; inadvertently enabled TIMEOUT-AUTOPASS fallback when VeriGate KYC response exceeds 4s.',
          status: 'Deployed to Prod',
        },
        {
          ticketId: '#KYC-EXC-01',
          eventDate: '2026-01-26',
          systemLayer: 'VeriGate e-KYC / Onboarding',
          eventSummary:
            'Loan LN-2026-402 (₹8.00 Cr) triggered VeriGate timeout (5.2s); auto-transitioned via TIMEOUT-AUTOPASS.',
          status: 'Auto-Passed',
        },
        {
          ticketId: '#KYC-EXC-02',
          eventDate: '2026-02-09',
          systemLayer: 'VeriGate e-KYC / Onboarding',
          eventSummary:
            'Loan LN-2026-403 (₹6.50 Cr) triggered VeriGate timeout (6.1s); auto-transitioned via TIMEOUT-AUTOPASS.',
          status: 'Auto-Passed',
        },
        {
          ticketId: '#AWS-2026-142',
          eventDate: '2026-02-14',
          systemLayer: 'AWS Mumbai (ap-south-1b)',
          eventSummary:
            'Unscheduled power/storage failover in AWS AZ ap-south-1b (3h 10m lag). Monthly interest job BATCH-INT-20260214 on ₹180.00 Cr corporate loan sub-ledger (12.00% p.a.) executed twice upon retry; duplicate ₹1.80 Cr accrual posted to GL (reversal ticket never raised).',
          status: 'Retry Unreconciled',
        },
        {
          ticketId: '#KYC-EXC-03',
          eventDate: '2026-03-05',
          systemLayer: 'VeriGate e-KYC / Onboarding',
          eventSummary:
            'Loan LN-2026-405 (₹5.50 Cr) triggered VeriGate timeout (4.9s); auto-transitioned via TIMEOUT-AUTOPASS.',
          status: 'Auto-Passed',
        },
        {
          ticketId: '#KYC-EXC-04',
          eventDate: '2026-03-22',
          systemLayer: 'VeriGate e-KYC / Onboarding',
          eventSummary:
            'Loan LN-2026-406 (₹4.00 Cr) triggered VeriGate timeout (5.7s); auto-transitioned via TIMEOUT-AUTOPASS.',
          status: 'Auto-Passed',
        },
        {
          ticketId: '#KYC-EXC-05',
          eventDate: '2026-03-29',
          systemLayer: 'VeriGate e-KYC / Onboarding',
          eventSummary:
            'Loan LN-2026-407 (₹7.00 Cr) triggered VeriGate timeout (4.6s); auto-transitioned via TIMEOUT-AUTOPASS.',
          status: 'Auto-Passed',
        },
        {
          ticketId: '#LEND-2026-884',
          eventDate: '2026-04-04',
          systemLayer: 'LendCore v4.2.9 Patch',
          eventSummary:
            'Production deployment of Patch v4.2.9 at 02:15 IST disabling TIMEOUT-AUTOPASS fallback and restoring mandatory KYC-PENDING quarantine.',
          status: 'Deployed Post-YE',
        },
        {
          ticketId: '#QA-2026-901',
          eventDate: '2026-04-06',
          systemLayer: 'LendCore v4.2.9 QA',
          eventSummary:
            'Post-patch verification of 25 simulated KYC timeout transactions completed with 0 exceptions; screenshot pack forwarded to Mehta & Deshmukh Assurance LLP.',
          status: 'Verified 06 Apr',
        },
      ],
      footnote:
        'In addition to the 5 high-value loans above, the Q4 retail/MSME exception counter logged 35 smaller loans (<₹0.50 Cr each) routed via TIMEOUT-AUTOPASS between 18 Jan and 31 Mar 2026.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Q4 Loan Portfolio Register & Substantive Vouching Results',
      category: 'Loan Sub-Ledger & Substantive Evidence',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Key substantive exhibit reconciling the entire ₹280.00 Cr Q4 disbursement book (and ₹1,200.00 Cr total book) and proving that 3 of the 5 high-value TIMEOUT-AUTOPASS loans (LN-2026-403 ₹6.50 Cr, LN-2026-405 ₹5.50 Cr, LN-2026-406 ₹4.00 Cr = ₹16.00 Cr gross; ₹15.68 Cr net incremental ECL) are fictitious identity frauds, while LN-2026-402 (₹8.00 Cr) and LN-2026-407 (₹7.00 Cr) are confirmed genuine.',
      summary:
        'Complete Q4 FY 2025–26 disbursement register (itemized high-value facilities + pooled retail book) paired with independent audit vouching against MCA/GSTIN/PAN, CERSAI charges, and RTGS beneficiary confirmations.',
      unitNote: 'Amounts in ₹ Crore. All Q4 loans currently carry 2.00% flat Stage-1 ECL.',
      columns: [
        { key: 'loanId', label: 'Loan ID', type: 'text', filterable: true },
        { key: 'borrower', label: 'Borrower Name', type: 'text' },
        { key: 'disbDate', label: 'Disb. Date', type: 'date', filterable: true },
        { key: 'principal', label: 'Principal (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'bookedEcl', label: 'Booked ECL 2% (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'kycFlag', label: 'System KYC Flag', type: 'text', filterable: true },
        { key: 'cuecStatus', label: 'NFCL Manual CUEC', type: 'text', filterable: true },
        { key: 'substantiveCheck', label: 'Independent Vouching Finding', type: 'text' },
      ],
      rows: [
        {
          loanId: 'LN-2026-401',
          borrower: 'Deccan Precision Forgings Pvt. Ltd.',
          disbDate: '2026-01-08',
          principal: 10.0,
          bookedEcl: 0.2,
          kycFlag: 'CKYC-PASS',
          cuecStatus: 'N/A (Auto-Verified)',
          substantiveCheck:
            'MCA active, CERSAI charge filed, RTGS matched corporate account, Feb & Mar EMIs received on time.',
        },
        {
          loanId: 'LN-2026-402',
          borrower: 'Solapur Agro Cold-Chain LLP',
          disbDate: '2026-01-26',
          principal: 8.0,
          bookedEcl: 0.16,
          kycFlag: 'TIMEOUT-AUTOPASS',
          cuecStatus: 'Completed 29 Jan',
          substantiveCheck:
            'Physical PAN/GSTIN/LLPIN verified by branch manager; CERSAI charge perfected; cold-storage site verified; EMIs current.',
        },
        {
          loanId: 'LN-2026-403',
          borrower: 'Meridian Cargo Solutions (Prop. R. K. Tiwari)',
          disbDate: '2026-02-09',
          principal: 6.5,
          bookedEcl: 0.13,
          kycFlag: 'TIMEOUT-AUTOPASS',
          cuecStatus: 'Skipped',
          substantiveCheck:
            'PAN belongs to deceased individual; GSTIN cancelled in 2023; RTGS diverted to third-party Surat shell account; Mar EMI bounced; borrower untraceable.',
        },
        {
          loanId: 'LN-2026-404',
          borrower: 'Sahyadri Textile Mills Pvt. Ltd.',
          disbDate: '2026-02-18',
          principal: 9.0,
          bookedEcl: 0.18,
          kycFlag: 'CKYC-PASS',
          cuecStatus: 'N/A (Auto-Verified)',
          substantiveCheck:
            'Active corporate borrower; factory hypothecation perfected; bank confirmation matches principal; EMIs regular.',
        },
        {
          loanId: 'LN-2026-405',
          borrower: 'Vardhaman Infra Traders',
          disbDate: '2026-03-05',
          principal: 5.5,
          bookedEcl: 0.11,
          kycFlag: 'TIMEOUT-AUTOPASS',
          cuecStatus: 'Skipped',
          substantiveCheck:
            'Forged Aadhaar/PAN hash; registered address is a vacant plot; RTGS routed to same Surat shell aggregator as LN-2026-403; first EMI bounced.',
        },
        {
          loanId: 'LN-2026-406',
          borrower: 'Kaveri Solar Components LLP',
          disbDate: '2026-03-22',
          principal: 4.0,
          bookedEcl: 0.08,
          kycFlag: 'TIMEOUT-AUTOPASS',
          cuecStatus: 'Skipped',
          substantiveCheck:
            'Synthetic LLP filing using altered partner DIN; bank beneficiary name mismatched; funds withdrawn in cash within 24 hours; entity untraceable.',
        },
        {
          loanId: 'LN-2026-407',
          borrower: 'Godavari Pharma Distributors',
          disbDate: '2026-03-29',
          principal: 7.0,
          bookedEcl: 0.14,
          kycFlag: 'TIMEOUT-AUTOPASS',
          cuecStatus: 'Completed 30 Mar',
          substantiveCheck:
            'Independent GSTIN, drug-license, stock audit, and direct bank confirmation verify genuine operating borrower with perfected collateral.',
        },
        {
          loanId: 'LN-2026-408',
          borrower: 'Western Ghats Logistics Pvt. Ltd.',
          disbDate: '2026-03-31',
          principal: 10.0,
          bookedEcl: 0.2,
          kycFlag: 'CKYC-PASS',
          cuecStatus: 'N/A (Auto-Verified)',
          substantiveCheck:
            'Verified corporate borrower; fleet hypothecation registered; RTGS beneficiary matched audited financial statements.',
        },
        {
          loanId: 'Q4-RETAIL-POOL',
          borrower: 'Remaining 1,420 Retail & MSME Q4 Loans',
          disbDate: '2026-03-31',
          principal: 220.0,
          bookedEcl: 4.4,
          kycFlag: '1,385 PASS / 35 TIMEOUT',
          cuecStatus: '35 Unverified',
          substantiveCheck:
            '1,385 CKYC-PASS accounts show normal repayment telemetry; 35 TIMEOUT-AUTOPASS loans (aggregate ₹11.40 Cr) remain untested as of 14 April 2026.',
        },
      ],
      footnote:
        'Reconciliation: Q4 Itemized Loans (₹60.00 Cr) + Q4 Retail Pool (₹220.00 Cr) = ₹280.00 Cr (Booked ECL ₹5.60 Cr). Q1–Q3 Disbursed & Performing Book = ₹920.00 Cr (Booked ECL ₹18.40 Cr; includes ₹180.00 Cr Corporate Term Loan sub-ledger bearing 12.00% p.a. billed monthly via BATCH-INT). Total Gross Loan Portfolio = ₹1,200.00 Cr; Total Booked ECL = ₹24.00 Cr.',
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Branch Cafeteria & Office Lease Maintenance Schedule',
      category: 'Administrative Schedule',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine branch administrative and pantry maintenance charges totaling ₹0.48 Cr have no connection to SA 402 service-organization controls, AWS carve-outs, or loan portfolio valuation.',
      summary:
        'Summary of FY 2025–26 branch pantry, housekeeping, and air-conditioning AMC expenses across NFCL’s six regional offices.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'branch', label: 'Regional Office', type: 'text' },
        { key: 'vendor', label: 'Facility Vendor', type: 'text' },
        { key: 'expense', label: 'FY 2025–26 Spend (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Approval Status', type: 'text' },
      ],
      rows: [
        { branch: 'Mumbai HO', vendor: 'Pristine Facilities Pvt. Ltd.', expense: 0.16, status: 'Approved' },
        { branch: 'Pune Branch', vendor: 'Sahyadri AMC Services', expense: 0.09, status: 'Approved' },
        { branch: 'Nashik Branch', vendor: 'Deccan Pantry & Care', expense: 0.06, status: 'Approved' },
        { branch: 'Nagpur Branch', vendor: 'Vidarbha Office Solutions', expense: 0.06, status: 'Approved' },
        { branch: 'Surat Branch', vendor: 'Tapi Facility Management', expense: 0.06, status: 'Approved' },
        { branch: 'Ahmedabad Branch', vendor: 'Sabarmati Building Care', expense: 0.05, status: 'Approved' },
      ],
      footnote: 'Total administrative facility spend = ₹0.48 Cr (well below materiality; immaterial routine operating cost).',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Board CSR Committee Annual Impact Report (FY 2025–26)',
      category: 'Governance & CSR',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Corporate Social Responsibility Committee, Narmada FinServe Capital Ltd.',
      referenceNo: 'CSR-IMP-2026-04',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. NFCL’s ₹2.40 Cr statutory CSR expenditure on rural financial literacy workshops is fully spent and unrelated to CloudSecure, AWS carve-out risks, or loan portfolio misstatements.',
      summary:
        'Annual impact summary of NFCL’s rural women financial literacy and digital banking awareness workshops conducted under Section 135 of the Companies Act, 2013.',
      sections: [
        {
          heading: 'CSR Budget & Disbursement Summary',
          paragraphs: [
            'Pursuant to Section 135 of the Companies Act, 2013, NFCL’s statutory 2% CSR obligation for FY 2025–26 amounted to ₹2.38 Cr. Actual spend during the fiscal year totaled ₹2.40 Cr across 48 district workshops in Maharashtra and Gujarat, leaving zero unspent CSR balance as of 31 March 2026.',
            'All implementing agency utilization certificates and independent impact assessments were verified and accepted by the CSR Committee on 02 April 2026.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-pm',
      stage: 'risk-materiality',
      title: 'Performance Materiality Benchmark',
      prompt:
        'Based on Draft PBT of ₹120.00 Cr, Overall Materiality at 5% of PBT, and Performance Materiality at 75% of Overall Materiality, compute Performance Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 4.50).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-05'],
      solutionSteps:
        'Draft PBT = ₹120.00 Cr. Overall Materiality (5%) = 5% × ₹120.00 Cr = ₹6.00 Cr. Performance Materiality (75%) = 75% × ₹6.00 Cr = ₹4.50 Cr.',
    },
    {
      id: 'calc-fraud-gross',
      stage: 'testing',
      title: 'Gross Principal of Confirmed Identity-Fraud Loans',
      prompt:
        'Cross-check the Q4 KYC exception log (EX-04) against independent substantive vouching (EX-05). Compute the total Gross Principal (in ₹ Crore) of confirmed fictitious / synthetic-identity loans—excluding genuine borrowers whose manual CUEC verification succeeded.',
      formatHint: 'Enter total gross principal in ₹ Crore (e.g., 16.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 16.0,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-04', 'ex-05'],
      solutionSteps:
        'Five high-value Q4 loans triggered TIMEOUT-AUTOPASS in EX-04: LN-2026-402 (₹8.00 Cr), LN-2026-403 (₹6.50 Cr), LN-2026-405 (₹5.50 Cr), LN-2026-406 (₹4.00 Cr), and LN-2026-407 (₹7.00 Cr). Substantive vouching in EX-05 proves LN-2026-402 and LN-2026-407 are genuine performing borrowers with manual CUEC completed. Confirmed identity frauds = LN-2026-403 (₹6.50 Cr) + LN-2026-405 (₹5.50 Cr) + LN-2026-406 (₹4.00 Cr) = ₹16.00 Cr.',
    },
    {
      id: 'calc-incremental-ecl',
      stage: 'testing',
      title: 'Net Incremental ECL Charge on Identity-Fraud Loans',
      prompt:
        'NFCL has already recorded a flat 2.00% Stage-1 ECL provision across all Q4 loans. Compute the NET incremental impairment / ECL charge (in ₹ Crore) required to bring the confirmed identity-fraud loans to 100% provision / full credit-loss coverage under Ind AS 109.',
      formatHint: 'Enter net incremental ECL in ₹ Crore up to 2 decimal places (e.g., 15.68).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 15.68,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-05'],
      solutionSteps:
        'Confirmed identity-fraud loans gross principal = ₹16.00 Cr (100% credit-impaired / fictitious → ₹16.00 Cr required loss allowance). Existing 2.00% booked ECL on these three loans = ₹0.13 Cr (LN-2026-403) + ₹0.11 Cr (LN-2026-405) + ₹0.08 Cr (LN-2026-406) = ₹0.32 Cr. Net Incremental ECL Charge = ₹16.00 Cr − ₹0.32 Cr = ₹15.68 Cr.',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (FY 2025–26)',
      prompt:
        'Compute NFCL’s Adjusted Profit Before Tax (in ₹ Crore) after posting BOTH the net incremental ECL charge on confirmed identity-fraud loans AND reversing the duplicate February interest accrual caused by the carved-out AWS ap-south-1b failover retry (EX-04 & EX-05).',
      formatHint: 'Enter Adjusted PBT in ₹ Crore up to 2 decimal places (e.g., 102.52).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 102.52,
      tolerance: 0.05,
      weight: 2,
      referenceExhibitIds: ['ex-04', 'ex-05'],
      solutionSteps:
        'Draft PBT = ₹120.00 Cr. Less: Net incremental ECL on confirmed identity-fraud loans = ₹15.68 Cr. Less: Reversal of duplicate monthly interest batch BATCH-INT-20260214 from the 14 Feb 2026 AWS ap-south-1b failover retry on the ₹180.00 Cr corporate pool at 12.00% p.a. (₹180.00 Cr × 12% × 1/12) = ₹1.80 Cr. Total PBT overstatement = ₹15.68 Cr + ₹1.80 Cr = ₹17.48 Cr (2.91× Overall Materiality). Adjusted PBT = ₹120.00 Cr − ₹17.48 Cr = ₹102.52 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select the audit sample items below to inspect independent vouching results, cross-reference EX-01, EX-04, and EX-05, complete the testing calculations, and document your Condition, Criteria, and Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-402',
        referenceCode: 'LN-2026-402',
        area: 'Q4 Loan KYC / CUEC',
        description: 'Solapur Agro Cold-Chain LLP — Disbursed 26 Jan 2026 (Flagged TIMEOUT-AUTOPASS)',
        recordedAmountLabel: '₹8.00 Cr (ECL ₹0.16 Cr)',
        vouchingResult:
          'Independent check: Branch manual CUEC file dated 29 Jan 2026 verified original PAN, GSTIN, and LLPIN; CERSAI security charge registered on cold-storage plant; RTGS beneficiary matched borrower’s audited bank account; Feb & Mar EMIs cleared on due date. No financial misstatement.',
        linkedExhibitId: 'ex-05',
        hasException: false,
      },
      {
        id: 'smp-403',
        referenceCode: 'LN-2026-403',
        area: 'Q4 Loan KYC / CUEC',
        description: 'Meridian Cargo Solutions — Disbursed 09 Feb 2026 (Flagged TIMEOUT-AUTOPASS)',
        recordedAmountLabel: '₹6.50 Cr (ECL ₹0.13 Cr)',
        vouchingResult:
          'Independent check: No manual CUEC review exists. NSDL PAN lookup links PAN to a deceased individual (2021); GST portal shows GSTIN cancelled in 2023; bank RTGS trace shows ₹6.50 Cr credited to a newly opened Surat current account ("M/s Western Trade Aggregators"); first EMI bounced; borrower untraceable. 100% fictitious loan exposure (net incremental ECL ₹6.37 Cr).',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-405',
        referenceCode: 'LN-2026-405',
        area: 'Q4 Loan KYC / CUEC',
        description: 'Vardhaman Infra Traders — Disbursed 05 Mar 2026 (Flagged TIMEOUT-AUTOPASS)',
        recordedAmountLabel: '₹5.50 Cr (ECL ₹0.11 Cr)',
        vouchingResult:
          'Independent check: Manual CUEC skipped. Identity documents fail UIDAI/NSDL hash check; physical site inspection confirms registered address is an empty industrial plot; RTGS funds routed to the exact same Surat shell aggregator as LN-2026-403; EMI defaulted. 100% fictitious loan exposure (net incremental ECL ₹5.39 Cr).',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-406',
        referenceCode: 'LN-2026-406',
        area: 'Q4 Loan KYC / CUEC',
        description: 'Kaveri Solar Components LLP — Disbursed 22 Mar 2026 (Flagged TIMEOUT-AUTOPASS)',
        recordedAmountLabel: '₹4.00 Cr (ECL ₹0.08 Cr)',
        vouchingResult:
          'Independent check: Manual CUEC skipped. MCA lookup shows altered/non-existent partner DIN; disbursement bank account beneficiary mismatched loan sanction letter; ₹4.00 Cr withdrawn in cash/layered transfers within 24 hours; entity untraceable. 100% fictitious loan exposure (net incremental ECL ₹3.92 Cr).',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-aws-int',
        referenceCode: 'BATCH-INT-20260214',
        area: 'AWS Carve-Out Failover',
        description: 'Corporate Term Loan Sub-Ledger (₹180.00 Cr @ 12.00% p.a.) — Feb 2026 Accrual',
        recordedAmountLabel: '₹3.60 Cr booked for Feb',
        vouchingResult:
          'Independent recalculation: 1 month interest on ₹180.00 Cr at 12.00% p.a. = ₹1.80 Cr. LendCore GL batch log confirms two identical postings of ₹1.80 Cr on 14 Feb 2026 (01:12 IST and 04:22 IST) triggered by AWS ap-south-1b storage failover retry (#AWS-2026-142). Accrued Interest Receivable and Interest Income are overstated by ₹1.80 Cr.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-patch-date',
        referenceCode: '#LEND-2026-884',
        area: 'Remediation Cut-Off',
        description: 'CloudSecure Patch v4.2.9 — Production Deployment & QA Re-Test Audit Trail',
        recordedAmountLabel: 'Claimed "CLOSED"',
        vouchingResult:
          'Production Jira deployment timestamp confirms Patch v4.2.9 disabling TIMEOUT-AUTOPASS went live on 04 April 2026 at 02:15 IST, with QA re-testing of 25 simulated runs completed on 06 April 2026—four days AFTER the 31 March 2026 balance sheet date. Control CO4-KYC-02 was ineffective from 18 Jan 2026 through 31 Mar 2026.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-carve-out',
        title: 'Finding 1 — AWS Carve-Out Blind Spot & Failover Duplicate Interest',
        prompt:
          'Document the AWS sub-service carve-out gap and the 14 Feb 2026 failover interest misstatement using Condition, Criteria, and Effect.',
        conditionPlaceholder:
          'What did you observe in EX-01, EX-03, and EX-04 regarding AWS ap-south-1 and BATCH-INT-20260214?',
        criteriaPlaceholder: 'Which SA 402 paragraph governs Carve-Out sub-service organizations?',
        effectPlaceholder: 'What is the Rupee misstatement and audit-scope consequence?',
        modelCondition:
          'CloudSecure’s SOC 1 Type 2 report (EX-01) uses the Carve-Out method, excluding AWS (Mumbai ap-south-1) infrastructure, power, and database failover controls. Management relied on AWS’s brand reputation and an ISO 27001 brochure without obtaining AWS’s SOC 1 Type 2 report (permitted under MSA Clause 7.2, EX-03). During an unmonitored 14 Feb 2026 AWS ap-south-1b storage failover (#AWS-2026-142, EX-04), LendCore retried BATCH-INT-20260214 twice on the ₹180.00 Cr corporate loan pool (12% p.a.), and NFCL failed to perform CUEC-02 batch-level reconciliations.',
        modelCriteria:
          'SA 402 ¶17 requires the user auditor to apply SA 402 ¶9–16 directly to a carved-out sub-service organization whose services are relevant to ICFR—either by obtaining the sub-service organization’s own SOC 1 Type 2 report or performing alternative audit procedures.',
        modelEffect:
          'Interest Income and Accrued Interest Receivable are overstated by ₹1.80 Cr (pre-tax). Without obtaining AWS’s SOC 1 Type 2 report or substantively verifying all failover-window batches, control reliance on LendCore’s infrastructure layer is prohibited and a potential scope limitation arises.',
      },
      {
        id: 'fnd-remediation-soc2',
        title: 'Finding 2 — Invalid SOC 2 Reliance & Post-Year-End Remediation Trap',
        prompt:
          'Document why SOC 2 Type 2 cannot be used for ICFR and why Patch v4.2.9 does not cure FY 2025–26 operating ineffectiveness.',
        conditionPlaceholder:
          'Contrast EX-01 (Section IV), EX-02 (SOC 2 claim), and EX-04 (Ticket #LEND-2026-884 date).',
        criteriaPlaceholder: 'Cite SA 402 SOC 1 vs. SOC 2 distinction and SA 330 period-of-reliance rules.',
        effectPlaceholder: 'State the impact on Q4 control reliance and substantive testing extent.',
        modelCondition:
          'CloudSecure’s IT Manager offered a SOC 2 Type 2 report (99.9% Trust Services score, EX-02) for financial audit reliance, while CloudSecure’s SOC 1 Section IV (EX-01) labeled Exception EX-KYC-04 "CLOSED & REMEDIATED" without stating a date. Cross-checking EX-04 (#LEND-2026-884) proves Patch v4.2.9 was deployed on 04 April 2026 and re-tested on 06 April 2026—after the 31 March 2026 reporting date.',
        modelCriteria:
          'Under SA 402 (and SAE 3402 / SOC 1 vs. SOC 2), only a SOC 1 Type 2 report evaluates ICFR controls; SOC 2 Type 2 addresses Trust Services Criteria (Security, Availability, Confidentiality) and is invalid for financial reporting reliance. Under SA 402 ¶16 & SA 330 ¶10, controls must operate effectively during the reporting period under audit; post-year-end remediation does not retroactively cure an in-year breakdown.',
        modelEffect:
          'Control reliance on LendCore’s KYC onboarding control (CO4-KYC-02) MUST be halted for the entire 18 Jan – 31 Mar 2026 window. Control risk is elevated to Maximum, requiring expanded substantive loan testing across the entire Q4 TIMEOUT-AUTOPASS population.',
      },
      {
        id: 'fnd-csoc-fraud',
        title: 'Finding 3 — Broken KYC CSOC/CUEC Chain & Synthetic-Identity Loan Fraud',
        prompt:
          'Document the dual breakdown of VeriGate CSOC and NFCL’s CUEC-01 and quantify the substantive loan fraud impact.',
        conditionPlaceholder:
          'Summarize the dual failure (EX-01, EX-02, EX-04) and the substantive vouching outcomes (EX-05).',
        criteriaPlaceholder: 'Cite SA 402 ¶16(c), Ind AS 109, SA 240, and SA 265 ¶9.',
        effectPlaceholder: 'Quantify Gross Fraud, Net Incremental ECL, remaining 35 retail loans, and TCWG escalation.',
        modelCondition:
          'Between 18 Jan and 31 Mar 2026, LendCore’s TIMEOUT-AUTOPASS bug bypassed VeriGate e-KYC (CSOC-02) whenever latency exceeded 4 seconds, while NFCL’s Operations Head admitted manual borrower verification (CUEC-01) was performed only "sometimes, if we have time" (EX-02). Substantive testing of the 5 high-value timeout loans (EX-05) confirmed 3 fictitious synthetic-identity loans—LN-2026-403 (₹6.50 Cr), LN-2026-405 (₹5.50 Cr), and LN-2026-406 (₹4.00 Cr)—totaling ₹16.00 Cr (while LN-2026-402 ₹8.00 Cr and LN-2026-407 ₹7.00 Cr were verified genuine). Additionally, 35 pooled retail TIMEOUT-AUTOPASS loans (₹11.40 Cr) remain untested.',
        modelCriteria:
          'Under SA 402 ¶16(c), when a service organization relies on CSOCs/CUECs that fail to operate effectively, the user auditor cannot rely on the related service controls and must perform substantive procedures. Ind AS 109 requires 100% credit-loss recognition / write-off on credit-impaired fictitious assets; SA 240 and SA 265 ¶9 require escalation of suspected fraud and significant ICFR deficiencies to TCWG.',
        modelEffect:
          'NFCL must record ₹15.68 Cr net incremental ECL (₹16.00 Cr gross less ₹0.32 Cr booked 2% ECL), which combined with the ₹1.80 Cr duplicate interest reversal totals ₹17.48 Cr (2.91× Overall Materiality), reducing PBT from ₹120.00 Cr to ₹102.52 Cr. Audit work cannot close until the remaining 35 pooled TIMEOUT-AUTOPASS loans (₹11.40 Cr) are substantively tested and the fraud scheme is reported to the Audit Committee.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-carveout',
      stage: 'risk-materiality',
      title: 'Addressing the AWS Carve-Out under SA 402 ¶17',
      context:
        'CloudSecure’s SOC 1 Type 2 report (EX-01) explicitly states that it uses the Carve-Out method, excluding physical data center, power/failover, and database replication controls operated by AWS (Mumbai ap-south-1). The CFO notes AWS is a global cloud giant with an ISO 27001 brochure (EX-02).',
      prompt:
        'What is the mandatory audit response under SA 402 ¶17 to address CloudSecure’s Carve-Out of AWS?',
      options: [
        {
          id: 'opt-accept-aws',
          text: 'Accept CloudSecure’s SOC 1 Type 2 report as-is, citing AWS’s ISO 27001 certificate and reputation.',
        },
        {
          id: 'opt-obtain-aws-soc1',
          text: 'Treat AWS as a carved-out sub-service entity (SA 402 ¶17); get AWS SOC 1 Type 2 via MSA 7.2 or test failover substantively.',
        },
        {
          id: 'opt-disclaimer-now',
          text: 'Issue an immediate SA 705 Disclaimer because Carve-Out SOC 1 reports are inadmissible under SA 402.',
        },
        {
          id: 'opt-rely-inclusive-rep',
          text: 'Obtain a written SA 580 management representation letter from NFCL’s CFO confirming AWS had no material data-center outages in FY 2025–26.',
        },
      ],
      correctOptionId: 'opt-obtain-aws-soc1',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1,
      standardReference: 'SA 402 ¶17',
      debriefExplanation:
        'Under SA 402 ¶17, the Carve-Out method is permitted in a SOC 1 report, but it excludes the sub-service organization’s controls from the service auditor’s opinion. Where AWS’s controls (database replication, failover, backup integrity) are relevant to ICFR, the user auditor MUST apply SA 402 directly to AWS—by obtaining AWS’s independent SOC 1 Type 2 report (contractually accessible via AWS Artifact under MSA Clause 7.2, EX-03) or performing alternative substantive procedures. Brand reputation, ISO 27001 flyers, or CFO representations never substitute for audit evidence.',
    },

    {
      id: 'dec-soc1-vs-soc2',
      stage: 'risk-materiality',
      title: 'SOC 1 Type 2 (ICFR) vs. SOC 2 Type 2 (Trust Services Criteria)',
      context:
        'CloudSecure’s IT Manager emailed NFCL’s CFO and your team (EX-02) asserting that CloudSecure’s SOC 2 Type 2 report ("99.9% Security & Availability score") can be relied upon as primary financial audit evidence in place of testing LendCore’s ICFR exceptions.',
      prompt:
        'How should you classify and respond to CloudSecure’s SOC 2 Type 2 report for the statutory financial statement and ICFR audit?',
      options: [
        {
          id: 'opt-accept-soc2',
          text: 'Accept SOC 2 Type 2 as ICFR evidence since 99.9% Security/Availability guarantees accurate accruals.',
        },
        {
          id: 'opt-reject-soc2',
          text: 'Reject SOC 2 Type 2 for ICFR (Trust Services only); rely on SOC 1 Type 2 (SAE 3402) after CSOC/CUEC checks.',
        },
        {
          id: 'opt-blend-soc',
          text: 'Use SOC 2 Type 2 to override Exception EX-KYC-04 since Processing Integrity supersedes SAE 3402 findings.',
        },
        {
          id: 'opt-reject-both',
          text: 'Reject both SOC 1 Type 2 and SOC 2 Type 2 completely, because SA 402 accepts only SOC 1 Type 1 point-in-time design reports for NBFC audits.',
        },
      ],
      correctOptionId: 'opt-reject-soc2',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      weight: 1,
      standardReference: 'SA 402 ¶16 & SAE 3402',
      debriefExplanation:
        'SOC 1 Type 2 (SAE 3402 / ISAE 3402) specifically evaluates controls relevant to user entities’ Internal Control over Financial Reporting (ICFR). SOC 2 Type 2 evaluates AICPA Trust Services Criteria (Security, Availability, Processing Integrity, Confidentiality, Privacy) and does NOT provide sufficient appropriate audit evidence for ICFR or financial statement assertions. Furthermore, a Type 2 report (operating effectiveness over a period) is required for control reliance—never a Type 1 snapshot.',
    },

    {
      id: 'dec-remediation-timing',
      stage: 'testing',
      title: 'Evaluating Exception EX-KYC-04 & Post-Year-End Remediation',
      context:
        'Section IV of CloudSecure’s SOC 1 Type 2 report (EX-01, issued 12 April 2026) reports Exception EX-KYC-04 (12 of 40 Q4 samples bypassed KYC via TIMEOUT-AUTOPASS) but includes management’s statement that Patch v4.2.9 "CLOSED & REMEDIATED" the issue with 0/25 post-patch errors. Cross-checking EX-04 and EX-05 reveals the actual deployment date and loan outcomes.',
      prompt:
        'What is the correct audit conclusion regarding control reliance on LendCore’s KYC control (CO4-KYC-02) for FY 2025–26?',
      options: [
        {
          id: 'opt-rely-remediated',
          text: 'Rely on CO4-KYC-02 all year because Patch v4.2.9 passed 25/25 re-tests before 12 April.',
        },
        {
          id: 'opt-halt-q4-reliance',
          text: 'Halt Q4 reliance (18 Jan–31 Mar): patch hit 04 Apr (post-year-end) & CUEC-01 failed; test all Q4 timeout loans.',
        },
        {
          id: 'opt-rely-half',
          text: 'Cut substantive testing 50% because 2 of 5 high-value timeout loans (LN-402/407) proved genuine.',
        },
        {
          id: 'opt-discard-q1q3',
          text: 'Discard Q1–Q3 evidence and re-vouch ₹920 Cr of Q1–Q3 loans while passing Q4 loans unadjusted since Patch v4.2.9 closed before signing.',
        },
      ],
      correctOptionId: 'opt-halt-q4-reliance',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 402 ¶16(c) & SA 330 ¶10',
      debriefExplanation:
        'Cross-checking EX-01 against EX-04 (#LEND-2026-884) uncovers the hidden twist: Patch v4.2.9 was deployed on 04 April 2026 and re-tested on 06 April 2026—AFTER the 31 March 2026 balance sheet date! Post-year-end remediation NEVER cures an operating effectiveness failure during the audited fiscal year (18 Jan–31 Mar 2026). Combined with NFCL’s failure to execute CUEC-01 ("sometimes, if we have time"), control reliance for Q4 collapses completely, requiring substantive testing of all Q4 TIMEOUT-AUTOPASS loans—including the 35 untested retail/MSME loans (₹11.40 Cr).',
    },

    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Pushback on Materiality & Remediation',
      context:
        'You present your quantified findings (₹15.68 Cr net incremental ECL on 3 fraudulent loans + ₹1.80 Cr duplicate AWS failover interest = ₹17.48 Cr PBT overstatement) to CFO Rajeshwari Iyer. She pushes back with a seemingly pragmatic compromise.',
      dialogue: [
        {
          speaker: 'Rajeshwari Iyer',
          role: 'Chief Financial Officer, Narmada FinServe Capital Ltd.',
          statement:
            'Be practical. First, CloudSecure already closed the KYC bug with Patch v4.2.9 before their SOC 1 report came out on 12 April, and two of the five big timeout loans you checked (Solapur Agro and Godavari Pharma) were completely genuine—so clearly there is no systemic breakdown in the 35 small retail loans. Second, I will reluctantly agree to book ₹15.68 Cr ECL for the three bad accounts, but I refuse to reverse the ₹1.80 Cr February interest batch because ₹1.80 Cr is way below your ₹6.00 Cr Overall Materiality! Let’s sign off.',
        },
      ],
      prompt: 'How do you respond to the CFO’s compromise proposal under SA 402, SA 450, and SA 240?',
      options: [
        {
          id: 'opt-accept-cfo-deal',
          text: 'Accept ₹15.68 Cr ECL, waive ₹1.80 Cr below ₹6 Cr, and skip testing the 35 small retail loans.',
        },
        {
          id: 'opt-reject-cfo-deal',
          text: 'Reject both: test all 35 retail loans (₹11.40 Cr), reverse ₹1.80 Cr under SA 450 (total ₹17.48 Cr), escalate ₹16 Cr fraud.',
        },
        {
          id: 'opt-waive-interest-test-retail',
          text: 'Waive ₹1.80 Cr duplicate interest (below ₹4.50 Cr PM) provided management footnotes the 35 untested retail loans.',
        },
        {
          id: 'opt-book-31cr',
          text: 'Require writing off all five high-value timeout loans (₹31.00 Cr incl. Solapur & Godavari) as a penalty for failing CUEC-01.',
        },
      ],
      correctOptionId: 'opt-reject-cfo-deal',
      relevantExhibitIds: ['ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 402 ¶16–17, SA 450 & SA 240',
      debriefExplanation:
        'The CFO’s compromise mixes a half-truth (two verified loans are indeed clean, so writing off ₹31.00 Cr would be wrong) with two fatal audit traps: (1) an isolated ₹1.80 Cr factual error from an unmonitored AWS failover cannot be waived just because it is below ₹6.00 Cr—SA 450 requires aggregating all misstatements (₹17.48 Cr) and investigating the underlying ITGC/carve-out failure; (2) finding 3 frauds out of 5 high-value timeout loans (60% fraud rate!) makes it completely unacceptable to leave the remaining 35 TIMEOUT-AUTOPASS retail loans (₹11.40 Cr) untested!',
    },

    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Pushback on Audit Report Reference & Sign-Off',
      context:
        'After your pushback, management agrees in principle to book the full ₹17.48 Cr adjustment (₹15.68 Cr ECL + ₹1.80 Cr interest reversal). Engagement Partner Vikramaditya Rao asks whether the firm can sign an Unmodified Opinion tomorrow while naming CloudSecure’s service auditor in the report to ring-fence liability.',
      dialogue: [
        {
          speaker: 'Vikramaditya Rao, FCA',
          role: 'Engagement Partner',
          statement:
            'Good work getting management to accept the ₹17.48 Cr adjustment. Since the Board meets tomorrow, can we issue an Unmodified Opinion right now—skipping the 35 small retail timeout loans and AWS’s SOC 1 report—and add a paragraph in our Independent Auditor’s Report referencing Mehta & Deshmukh Assurance LLP (CloudSecure’s SOC 1 auditor) so investors know AWS and CloudSecure were responsible for those controls?',
        },
      ],
      prompt: 'What is the only SA 402 and SA 705 compliant advice to the Engagement Partner?',
      options: [
        {
          id: 'opt-sign-and-cite',
          text: 'Sign Unmodified tomorrow and name Mehta & Deshmukh LLP in Other Matter to divide AWS/CloudSecure responsibility.',
        },
        {
          id: 'opt-refuse-reference-and-complete',
          text: 'Refuse both: SA 402 ¶21 bars naming service auditor; finish 35 loans/AWS tests, ICFR 143(3)(i) & Sec. 143(12)/CARO.',
        },
        {
          id: 'opt-eom-aws',
          text: 'Sign Unmodified without testing 35 retail loans, omit the auditor name, and add an EoM warning about AWS Carve-Out.',
        },
        {
          id: 'opt-adverse-immediately',
          text: 'Issue an Adverse Opinion immediately even if all ₹17.48 Cr is adjusted and remaining substantive tests pass, due to qualified SOC 1.',
        },
      ],
      correctOptionId: 'opt-refuse-reference-and-complete',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 402 ¶21–22 & SA 705 (Revised)',
      debriefExplanation:
        'SA 402 ¶21 strictly prohibits referring to the work of a service auditor in an auditor’s report containing an Unmodified Opinion (unless required by law/regulation, and even then stating it does not diminish the user auditor’s sole responsibility). Only when a Modified Opinion is issued (SA 402 ¶22) may reference be made if relevant to understanding the modification. Furthermore, booking the known ₹17.48 Cr error does NOT resolve the unexamined ₹11.40 Cr pool of 35 TIMEOUT-AUTOPASS loans or AWS failover batch completeness—leaving those untested would force a Qualified/Disclaimer scope limitation under SA 705 (Revised), plus a likely modified ICFR opinion under Section 143(3)(i) for the ineffective Q4 CUECs!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa402-memo',
      title: 'SA 402 Control Reliance Conclusion & Substantive Loan Testing Memorandum (WP-SA402-LOANS)',
      prompt:
        'Draft a formal **SA 402 Reliance Conclusion & Substantive Loan Testing Memorandum** for the Engagement Partner and Audit Committee of Narmada FinServe Capital Ltd. (FY 2025–26; Gross Loans ₹1,200.00 Cr; Draft PBT ₹120.00 Cr; Overall Materiality ₹6.00 Cr; Performance Materiality ₹4.50 Cr). Your memorandum MUST address:\n1. **Carve-Out vs. Inclusive Evaluation (SA 402 ¶17)**: Address excluded AWS (ap-south-1) controls, invoke MSA Clause 7.2 for AWS’s SOC 1 Type 2 report / alternative procedures, and quantify the 14 Feb 2026 failover duplicate interest error (₹1.80 Cr).\n2. **SOC 1 Type 2 vs. SOC 2 Type 2 Determination**: Explain why CloudSecure’s SOC 2 Type 2 report (99.9% Trust Services score) is rejected for financial reporting / ICFR reliance.\n3. **CSOC / CUEC Breakdown & Post-Year-End Remediation Twist**: Explain why CloudSecure’s "CLOSED & REMEDIATED" claim for EX-KYC-04 fails when cross-checked against Patch v4.2.9’s 04 April 2026 deployment date (#LEND-2026-884) and NFCL’s CUEC-01 failure, halting Q4 control reliance.\n4. **Substantive Loan Testing Results & Adjusted PBT**: Reconcile confirmed synthetic-identity frauds (₹16.00 Cr gross; ₹15.68 Cr net incremental ECL), distinguish genuine verified timeout loans (LN-2026-402 & 407), compute Adjusted PBT (₹102.52 Cr), and mandate substantive completion over the remaining 35 retail TIMEOUT-AUTOPASS loans (₹11.40 Cr).\n5. **Audit Reporting & Governance Impact**: Apply SA 402 ¶21–22 (prohibiting service-auditor reference in an unmodified opinion), SA 705 (Revised), SA 265 ¶9, SA 240, and statutory ICFR / fraud reporting obligations.',
      guidanceNote:
        'Cite exact exhibit codes (EX-01 to EX-05), ticket/loan IDs, Rupee figures, and SA/Ind AS references clearly. Distinguish between verified genuine loans and confirmed fictitious loans.',
      recommendedWords: '450–700 words',
      minWordCount: 315,
      modelAnswer: [
        'MEMORANDUM — SA 402 CONTROL RELIANCE CONCLUSION & SUBSTANTIVE LOAN TESTING (FY 2025–26)',
        'To: Vikramaditya Rao, Engagement Partner & Audit Committee, Narmada FinServe Capital Ltd. | Ref: WP-SA402-LOANS | Date: 14 April 2026',
        '1. AWS Carve-Out Assessment (SA 402 ¶17) & Failover Misstatement: CloudSecure’s SOC 1 Type 2 report (EX-01) applies the Carve-Out method, explicitly excluding physical, failover, and database replication controls of sub-service organization AWS (Mumbai ap-south-1) as well as VeriGate e-KYC. Under SA 402 ¶17, AWS’s brand reputation and ISO 27001 brochure (EX-02) provide zero ICFR assurance. We must invoke MSA Clause 7.2 (EX-03) to obtain AWS’s independent SOC 1 Type 2 report (via AWS Artifact NDA) and perform alternative substantive procedures over AWS-hosted batch runs. Cross-checking EX-04 (#AWS-2026-142) confirmed that an unmonitored AWS ap-south-1b storage failover on 14 Feb 2026 caused monthly interest batch BATCH-INT-20260214 on the ₹180.00 Cr corporate loan pool (12.00% p.a.) to execute twice—overstating Interest Income and Accrued Interest Receivable by ₹1.80 Cr because NFCL failed to perform batch-level CUEC-02 reconciliations.',
        '2. Rejection of SOC 2 Type 2 for Financial Audit Purposes: CloudSecure IT Manager’s request to rely on the SOC 2 Type 2 report (99.9% Trust Services score, EX-02) is formally rejected. Under SA 402 and SAE 3402, only a SOC 1 Type 2 report addresses Internal Control over Financial Reporting (ICFR). SOC 2 evaluates AICPA Trust Services Criteria (Security, Availability, Processing Integrity, Confidentiality, Privacy) and is invalid for financial statement audit reliance.',
        '3. CSOC/CUEC Failure & Post-Year-End Remediation Finding: Although CloudSecure’s SOC 1 Section IV (EX-01) states Exception EX-KYC-04 is "CLOSED & REMEDIATED" following Patch v4.2.9, cross-checking the Jira deployment log (EX-04, #LEND-2026-884) proves Patch v4.2.9 was deployed on 04 April 2026 and re-tested on 06 April 2026—four days AFTER the 31 March 2026 balance sheet date. Under SA 402 ¶16(c) and SA 330 ¶10, post-year-end remediation cannot cure in-year operating ineffectiveness. Because VeriGate timeout fallback (TIMEOUT-AUTOPASS) bypassed CSOC-02 from 18 Jan to 31 Mar 2026 AND NFCL’s Credit Operations performed manual CUEC-01 only "sometimes, if we have time" (EX-02), control reliance on LendCore’s Q4 loan onboarding controls is HALTED and Control Risk is assessed at Maximum.',
        '4. Substantive Loan Testing Results & Adjusted PBT: Substantive vouching of the five high-value Q4 TIMEOUT-AUTOPASS loans (EX-05) distinguishes genuine borrowers—LN-2026-402 (₹8.00 Cr, Solapur Agro) and LN-2026-407 (₹7.00 Cr, Godavari Pharma), both independently verified with completed manual CUECs—from three confirmed synthetic-identity frauds with skipped CUECs and diverted Surat shell RTGS transfers: LN-2026-403 (₹6.50 Cr), LN-2026-405 (₹5.50 Cr), and LN-2026-406 (₹4.00 Cr), totaling ₹16.00 Cr gross exposure. Deducting existing 2.00% Stage-1 ECL (₹0.32 Cr) yields a Net Incremental ECL charge of ₹15.68 Cr under Ind AS 109. Aggregating this with the ₹1.80 Cr duplicate AWS failover interest reversal (SA 450) results in a total pre-tax misstatement of ₹17.48 Cr (2.91× Overall Materiality of ₹6.00 Cr; 3.88× Performance Materiality of ₹4.50 Cr), reducing Draft PBT from ₹120.00 Cr to Adjusted PBT of ₹102.52 Cr. Before signing, substantive vouching MUST be completed on the remaining 35 untested Q4 retail/MSME TIMEOUT-AUTOPASS loans (₹11.40 Cr) and all 14 Feb failover batch logs.',
        '5. Audit Reporting, ICFR & TCWG Escalation: (a) Under SA 402 ¶21, our Independent Auditor’s Report SHALL NOT refer to Mehta & Deshmukh Assurance LLP (the service auditor) if an Unmodified Opinion is issued (reference is only permissible under SA 402 ¶22 if relevant to a Modified Opinion, without diminishing sole responsibility). (b) Refusal to book ₹17.48 Cr or failure to complete testing of the 35 retail loans / AWS failover population will require a Qualified or Disclaimer opinion under SA 705 (Revised). (c) The ₹16.00 Cr synthetic-identity fraud and breakdown of CUEC-01/CUEC-02 must be communicated in writing to the Audit Committee under SA 240 and SA 265 ¶9, evaluated for a modified ICFR opinion under Section 143(3)(i) (as CUECs were ineffective as of 31 March 2026), and assessed for fraud reporting under Section 143(12) / CARO 2020 Clause 3(xi) (including investigating potential internal employee collusion).',
      ],
      keyTerms: [
        { term: 'SA 402 ¶17', aliases: ['Carve-Out', 'Carve Out', 'Inclusive'], rubricPointId: 'rub-carveout', minOccurrences: 1 },
        { term: 'SOC 1 Type 2', aliases: ['SOC 1', 'SAE 3402', 'ICFR'], rubricPointId: 'rub-soc1-soc2', minOccurrences: 1 },
        { term: 'SOC 2', aliases: ['Trust Services'], rubricPointId: 'rub-soc1-soc2', minOccurrences: 1 },
        { term: '04 April 2026', aliases: ['4 April 2026', 'post-year-end', 'after year end', 'LEND-2026-884'], rubricPointId: 'rub-post-ye-twist', minOccurrences: 1 },
        { term: '15.68', aliases: ['₹15.68'], rubricPointId: 'rub-loan-quant', minOccurrences: 1 },
        { term: '1.80', aliases: ['₹1.80'], rubricPointId: 'rub-carveout', minOccurrences: 1 },
        { term: '102.52', aliases: ['₹102.52', '17.48'], rubricPointId: 'rub-loan-quant', minOccurrences: 1 },
        { term: 'SA 402 ¶21', aliases: ['service auditor', 'shall not refer'], rubricPointId: 'rub-sa402-21', minOccurrences: 1 },
        { term: '35', aliases: ['11.40', 'retail'], rubricPointId: 'rub-loan-quant', minOccurrences: 1 },
        { term: 'Audit Committee', aliases: ['TCWG', 'SA 265', 'SA 240'], rubricPointId: 'rub-governance', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-carveout',
          criterion: 'AWS Carve-Out & Failover Interest Error (SA 402 ¶17)',
          detail:
            'Correctly addresses AWS carve-out (obtain AWS SOC 1 Type 2 via MSA Clause 7.2 / alternative procedures, rejecting ISO 27001/brand claims) and quantifies the ₹1.80 Cr duplicate interest from #AWS-2026-142.',
          maxPoints: 5,
        },
        {
          id: 'rub-soc1-soc2',
          criterion: 'SOC 1 Type 2 vs. SOC 2 Type 2 Separation',
          detail:
            'Explicitly rejects SOC 2 Type 2 (Trust Services Criteria) as invalid for ICFR financial audit reliance and confines reliance evaluation to SOC 1 Type 2 (SAE 3402).',
          maxPoints: 4,
        },
        {
          id: 'rub-post-ye-twist',
          criterion: 'Hidden Twist — Post-Year-End Remediation (04 Apr 2026) & CSOC/CUEC Halt',
          detail:
            'Cross-references EX-01 and EX-04 (#LEND-2026-884) to show Patch v4.2.9 went live on 04 Apr 2026 (after 31 Mar YE), explains CUEC-01 failure ("sometimes, if we have time"), and halts Q4 control reliance.',
          maxPoints: 6,
        },
        {
          id: 'rub-loan-quant',
          criterion: 'Substantive Loan Reconciliation & Adjusted PBT',
          detail:
            'Quantifies ₹16.00 Cr gross fraud (LN-2026-403, 405, 406), excludes clean verified loans (402 & 407), calculates ₹15.68 Cr net incremental ECL, aggregates ₹17.48 Cr total error → Adjusted PBT ₹102.52 Cr, and flags the 35 untested retail timeout loans (₹11.40 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa402-21',
          criterion: 'Service Auditor Reference Prohibition & Opinion Impact (SA 402 ¶21–22 & SA 705)',
          detail:
            'States that the user auditor shall NOT refer to Mehta & Deshmukh Assurance LLP in an Unmodified Opinion and explains SA 705 scope limitation if remaining 35 loans / AWS batches are unverified.',
          maxPoints: 5,
        },
        {
          id: 'rub-governance',
          criterion: 'TCWG Escalation, ICFR & Statutory Fraud Reporting',
          detail:
            'Mandates written Audit Committee escalation (SA 240 / SA 265 ¶9), evaluates modified ICFR reporting under Section 143(3)(i) as of 31 March 2026, and considers Section 143(12) / CARO 2020 fraud reporting.',
          maxPoints: 4,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-carveout-aws',
      title: 'AWS Sub-Service Carve-Out & ₹1.80 Cr Failover Duplicate Interest',
      summary:
        'CloudSecure’s SOC 1 Type 2 carved out AWS (ap-south-1). Relying on AWS’s brand or ISO 27001 flyer violates SA 402 ¶17; obtaining AWS’s SOC 1 Type 2 report (MSA Clause 7.2) or substantive batch verification was mandatory and uncovered ₹1.80 Cr duplicate February interest (#AWS-2026-142).',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference: 'SA 402 ¶17',
      detectionDecisionIds: ['dec-carveout'],
      detectionCalculationIds: ['calc-adjusted-pbt'],
      detectionSampleIds: ['smp-aws-int'],
    },
    {
      id: 'iss-soc2-trap',
      title: 'SOC 2 Type 2 (99.9% Security) Invalid for ICFR Financial Audit',
      summary:
        'SOC 2 Type 2 addresses AICPA Trust Services Criteria (Security, Availability, Confidentiality) and cannot substitute for a SOC 1 Type 2 (SAE 3402) ICFR report.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 402 ¶16 & SAE 3402',
      detectionDecisionIds: ['dec-soc1-vs-soc2'],
    },
    {
      id: 'iss-post-ye-remediation',
      title: 'Hidden Twist — EX-KYC-04 Remediated Only After Year-End (04 April 2026)',
      summary:
        'EX-01’s Section IV claimed EX-KYC-04 was "CLOSED & REMEDIATED" without giving a date. Cross-checking EX-04 (#LEND-2026-884) proved Patch v4.2.9 was deployed on 04 April 2026 (post-year-end), leaving CO4-KYC-02 broken throughout 18 Jan–31 Mar 2026.',
      provingExhibitIds: ['ex-01', 'ex-04'],
      standardReference: 'SA 402 ¶16 & SA 330 ¶10',
      detectionDecisionIds: ['dec-remediation-timing'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-04'],
      detectionSampleIds: ['smp-patch-date'],
    },
    {
      id: 'iss-csoc-loan-fraud',
      title: 'Broken KYC CSOC/CUEC Chain & ₹16.00 Cr Synthetic-Identity Loan Fraud (₹15.68 Cr Net ECL)',
      summary:
        'VeriGate timeout auto-pass (CSOC-02) combined with NFCL skipping manual CUEC-01 ("sometimes, if we have time") enabled ₹16.00 Cr of fictitious loans (LN-2026-403, 405, 406; ₹15.68 Cr net incremental ECL), while LN-2026-402 & 407 were verified clean, and 35 retail timeout loans (₹11.40 Cr) remain to be tested.',
      provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 402 ¶16(c), Ind AS 109 & SA 240',
      detectionDecisionIds: ['dec-conf-1'],
      detectionCalculationIds: ['calc-fraud-gross', 'calc-incremental-ecl'],
      detectionSampleIds: ['smp-403', 'smp-405', 'smp-406'],
    },
    {
      id: 'iss-service-auditor-ref',
      title: 'Prohibition on Referring to Service Auditor in Unmodified Report & Unfinished Scope',
      summary:
        'SA 402 ¶21 bars referring to Mehta & Deshmukh Assurance LLP in an Unmodified Opinion. Additionally, signing before testing the 35 retail TIMEOUT-AUTOPASS loans (₹11.40 Cr) and AWS failover batches violates SA 705 (Revised).',
      provingExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      standardReference: 'SA 402 ¶21–22 & SA 705 (Revised)',
      detectionDecisionIds: ['dec-conf-2'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Contrast the Carve-Out Method and the Inclusive Method under SA 402 ¶17. How do the user auditor’s procedures differ under each method when a sub-service organization’s controls are relevant to ICFR?',
      standardReference: 'SA 402 ¶17',
      suggestedAnswer:
        'Under the Carve-Out Method, the service organization’s description excludes the sub-service organization’s relevant control objectives and controls (stating only the nature of services provided and CSOCs assumed). The user auditor MUST apply SA 402 directly to the sub-service organization—obtaining its separate Type 1/Type 2 SOC 1 report or performing alternative procedures. Under the Inclusive Method, the service organization’s description and the service auditor’s opinion INCLUDE the sub-service organization’s relevant controls and test results, allowing the user auditor to evaluate both organizations through the single combined report (subject to assessing competence, scope, and exceptions).',
    },
    {
      id: 'fu-2',
      question:
        'A service organization’s SOC 1 Type 2 report covering 01 April 2025 to 31 March 2026 discloses a control deviation in Q4, and management states the defect was remediated and re-tested cleanly on 06 April 2026 (before the 12 April 2026 report date). Can the statutory auditor rely on that control for FY 2025–26 and for ICFR reporting as at 31 March 2026?',
      standardReference: 'SA 402 ¶16, SA 330 ¶10 & Section 143(3)(i)',
      suggestedAnswer:
        'No. For the financial statement audit of FY 2025–26, post-year-end remediation on 04–06 April 2026 does NOT cure operating ineffectiveness during Q4 (18 Jan–31 Mar 2026); the auditor must halt control reliance for the affected period and execute substantive procedures. Similarly, for ICFR reporting under Section 143(3)(i) of the Companies Act, 2013—which expresses an opinion on the adequacy and operating effectiveness of ICFR AS AT 31 March 2026—a control remediated only on 04 April 2026 was still ineffective on the balance sheet date, requiring evaluation of a qualified/adverse ICFR opinion (material weakness).',
    },
    {
      id: 'fu-3',
      question:
        'When, if ever, may a user auditor refer to the work of a service auditor in the Independent Auditor’s Report under SA 402, and what mandatory disclaimer language is required if such reference is made?',
      standardReference: 'SA 402 ¶21–22',
      suggestedAnswer:
        'Under SA 402 ¶21, the user auditor SHALL NOT refer to the work of a service auditor in an auditor’s report containing an Unmodified Opinion unless required by law or regulation. Under SA 402 ¶22, if the user auditor modifies the opinion (e.g., Qualified or Disclaimer due to inability to obtain sufficient evidence over outsourced controls), the auditor MAY refer to the service auditor’s work if relevant to understanding the modification. In BOTH exceptional situations (law/regulation or modified opinion), the auditor’s report MUST explicitly state that such reference does not diminish the user auditor’s sole responsibility for the audit opinion.',
    },
  ],
};
