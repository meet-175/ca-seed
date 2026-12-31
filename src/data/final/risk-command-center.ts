import type { FinalCaseDefinition } from './types';

export const RISK_COMMAND_CENTER_CASE: FinalCaseDefinition = {
  id: 'risk-command-center',
  clientId: 'ca-final-risk-command',
  caseCode: 'FIN-RISK-CMD',
  title: 'The Risk Command Center — Internal Control & Risk-Based Audit',
  subtitle:
    'COSO 5-Component Mapping, SA 330 Control Failure (5/50 Overrides), Hidden Sub-Limit Bypass, AR = IR × CR × DR Recalibration & Written SA 265 TCWG Letter',
  auditType:
    'COSO Internal Control Framework · SA 315, SA 330, SA 240 & SA 265 — Risk-Based Audit & Governance Reporting',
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
    clientName: 'Vindhya Tech Ltd.',
    entityProfile:
      'Industrial Robotics & Precision Equipment Manufacturer · ₹180.00 Cr Annual Procurement Spend · ₹45.00 Cr Sampled PO Pool (50 POs) · Pune',
    roleTitle: 'Audit Engagement Manager (Risk & Controls Assurance Practice)',
    reportingPeriod: 'FY 2025–26 (Statutory Audit & IFC Evaluation as at 31 March 2026)',
    applicableStandards: [
      'COSO Internal Control — Integrated Framework (5 Components: Control Environment, Risk Assessment, Control Activities, Information & Communication, Monitoring)',
      'SA 315 (Identifying and Assessing the Risks of Material Misstatement Through Understanding the Entity and Its Environment)',
      'SA 330 (The Auditor’s Responses to Assessed Risks — Tests of Controls & Substantive Procedures)',
      'SA 240 (The Auditor’s Responsibilities Relating to Fraud — Management Override of Controls)',
      'SA 265 (Communicating Deficiencies in Internal Control to Those Charged with Governance and Management, ¶6 & ¶9)',
    ],
    background: [
      'You are leading the statutory and Internal Financial Controls (IFC) risk evaluation of Vindhya Tech Ltd.’s Procurement (Purchases) Cycle for FY 2025–26, covering ₹180.00 Crore in annual supplier spend.',
      'During planning, management documented a five-pillar COSO procurement framework featuring independent Audit Committee oversight, an automated ERP payment block for vendors outside the Approved Vendor Master (AVM), monthly Internal Audit procurement log reviews, and quarterly anti-fraud training.',
      'Your workpaper vault holds the Procurement Cycle Narrative & Board Delegation of Authority (EX-01), the 50-transaction Sampled PO & Vendor Payment Register totaling ₹45.00 Crore (EX-02), the ERP Super-User Security Override & Ownership Log (EX-03), Internal Audit’s Monthly Monitoring Reports (EX-04), the Audit Committee & CFO Escalation Thread (EX-05), plus two routine administrative logs.',
      'Classify Vindhya Tech’s controls across the COSO framework, test the 50-transaction sample against security logs and monitoring reports, recalibrate Detection Risk under the Audit Risk Model (AR = IR × CR × DR), handle two rounds of pushback, and prepare the Risk & Control Matrix, Audit Risk reasoning, and written SA 265 Significant Deficiency letter to the Audit Committee.',
    ],
    objectives: [
      'Map Vindhya Tech’s governance, automated ERP vendor block, monthly Internal Audit log review, and anti-fraud training accurately into the 5 COSO components.',
      'Evaluate the 5 / 50 (10%) CFO ERP super-user override deviation under SA 330 as an ineffective control, reject “90% reliance”, set Control Risk (CR) = HIGH, and reduce Detection Risk (DR) = LOW.',
      'Cross-check EX-01, EX-02, EX-03, and EX-04 end-to-end to quantify the full unapproved-vendor outflow and uncover why monitoring failed to flag the overrides.',
      'Classify management override of ERP procurement controls as a Significant Deficiency under SA 265 and communicate it in writing to the Audit Committee (TCWG).',
    ],
    financialSnapshot: [
      {
        label: 'Annual Procurement Spend',
        value: '₹180.00 Cr',
        sublabel: 'Sampled Pool (EX-02): 50 POs / ₹45.00 Cr',
      },
      {
        label: 'Inherent Risk (IR)',
        value: 'HIGH',
        sublabel: 'Complex Custom Tooling & Contract Pricing',
      },
      {
        label: 'Test of Controls (Control B)',
        value: '5 / 50 Overrides',
        sublabel: '10% Deviation via USR-CFO-01 (EX-03)',
      },
      {
        label: 'Board & IA Review Threshold',
        value: '₹1.00 Crore',
        sublabel: 'DoA & Automated Monthly Scan Filter (EX-01)',
      },
    ],
    partnerMemo:
      'Engagement Partner: "Do not treat a 90% pass rate on an automated preventive control like a school exam grade—one deliberate management override signals systemic governance bypass. Cross-check every override PO ID from the IT security log against actual rupee amounts and Internal Audit’s monitoring filters before calibrating Detection Risk and drafting our SA 265 letter."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Procurement Cycle Narrative, COSO Control Architecture & Board Delegation of Authority (SOP-FIN-09)',
      category: 'Process & Control Policy',
      date: '12 April 2025',
      kind: 'document',
      issuer: 'Finance Systems & Risk Governance — Vindhya Tech Ltd.',
      referenceNo: 'SOP-FIN-09-REV4',
      isKeyEvidence: true,
      evidenceRationale:
        'Defines the 4 documented procurement controls (Audit Committee = Control Environment; Anti-fraud training = Control Environment; ERP AVM block = Control Activities; Internal Audit monthly log scan = Monitoring) and establishes the ₹1.00 Crore Board/Audit Committee pre-approval and automated monitoring threshold.',
      summary:
        'Board-approved standard operating procedure governing vendor onboarding, ERP master blocks, delegation limits, and monthly internal audit monitoring.',
      sections: [
        {
          heading: '1. Governance & Ethical Foundations (Controls A & D)',
          paragraphs: [
            'Control A (Board Governance): Vindhya Tech maintains an independent three-member Audit Committee chaired by Justice (Retd.) Kavita Subramanian that meets quarterly to oversee financial reporting integrity, whistleblower tips, and procurement governance.',
            'Control D (Integrity & Ethics Culture): Human Resources and Compliance conduct mandatory quarterly training on the updated Anti-Fraud and Conflict-of-Interest Policy for all finance, treasury, and procurement personnel.',
          ],
        },
        {
          heading: '2. Preventive System Controls & Information Flow (Control B & Risk Assessment)',
          paragraphs: [
            'Procurement initiates digital Purchase Requisitions in SAP-P2P, routed via automated workflow logs to Treasury and Accounts Payable (Information & Communication), while the Procurement Committee conducts annual vendor supply-chain risk scoring (Risk Assessment).',
            'Control B (Automated Master Lock): The ERP payment gateway is configured to hard-block any Purchase Order creation or NEFT disbursement to a vendor not onboarded and verified (KYC + GST + non-related-party declaration) inside the Approved Vendor Master (AVM). Only an emergency super-user token (USR-CFO-01) can override this block.',
          ],
        },
        {
          heading: '3. Delegation of Authority (DoA) & Monthly Monitoring Rule (Control C)',
          paragraphs: [
            'Board DoA Matrix: Single Purchase Orders or payment releases of ₹1,00,00,000 (₹1.00 Crore) or above require mandatory three-bid competitive RFP tendering, dual-director sign-off, and automated Audit Committee portal clearance.',
            'Control C (Periodic Evaluation): The Internal Audit team performs a monthly review of procurement logs and runs an automated ERP script scanning all transactions ≥ ₹1,00,00,000 (₹1.00 Crore) for policy compliance and override alerts.',
          ],
        },
      ],
      footerNote:
        'SOP-FIN-09 remained active and unmodified throughout FY 2025–26.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'FY 2025–26 Sampled Purchase Orders & Vendor Payment Register (50 POs · ₹45.00 Crore)',
      category: 'Procurement Ledger Extract',
      date: '16 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles the 50 sampled POs (₹45.00 Cr total): 45 clean AVM POs (₹40.02 Cr) plus 5 non-AVM POs (PO-26-07 ₹0.995 Cr, PO-26-15 ₹0.998 Cr, PO-26-24 ₹0.996 Cr, PO-26-38 ₹0.999 Cr, PO-26-46 ₹0.992 Cr) totaling ₹4.98 Cr — revealing that every overridden transaction was structured ₹10,000–₹80,000 below the ₹1.00 Cr Board/IA monitoring threshold.',
      summary:
        'Accounts Payable disbursement schedule for the 50 procurement transactions selected for SA 330 audit testing out of Vindhya Tech’s ₹180.00 Cr annual spend.',
      unitNote: 'Amounts in ₹ Crore. Total across all 50 sampled transactions = ₹45.000 Crore.',
      columns: [
        { key: 'poId', label: 'PO / Sample Ref', type: 'text' },
        { key: 'txnDate', label: 'Payment Date', type: 'text' },
        { key: 'vendorName', label: 'Payee Vendor Name', type: 'text' },
        { key: 'avmStatus', label: 'AVM Onboarding Status', type: 'text' },
        { key: 'amountCr', label: 'Amount Paid (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          poId: 'PO-26-04 (Idx #04)',
          txnDate: '18 Sep 2025',
          vendorName: 'Cauvery Industrial Alloys Ltd.',
          avmStatus: 'Approved Master (AVM-014)',
          amountCr: 1.25,
        },
        {
          poId: 'PO-26-07 (Idx #07)',
          txnDate: '11 Oct 2025',
          vendorName: 'Meghna Tooling & Spares LLP',
          avmStatus: 'Non-AVM Manual Entry',
          amountCr: 0.995,
        },
        {
          poId: 'PO-26-12 (Idx #12)',
          txnDate: '04 Nov 2025',
          vendorName: 'Satpura Hydraulics Pvt. Ltd.',
          avmStatus: 'Approved Master (AVM-029)',
          amountCr: 1.15,
        },
        {
          poId: 'PO-26-15 (Idx #15)',
          txnDate: '19 Nov 2025',
          vendorName: 'Meghna Tooling & Spares LLP',
          avmStatus: 'Non-AVM Manual Entry',
          amountCr: 0.998,
        },
        {
          poId: 'PO-26-24 (Idx #24)',
          txnDate: '08 Jan 2026',
          vendorName: 'Sahyadri Fabrication Works',
          avmStatus: 'Non-AVM Manual Entry',
          amountCr: 0.996,
        },
        {
          poId: 'PO-26-31 (Idx #31)',
          txnDate: '27 Jan 2026',
          vendorName: 'Nilgiri Sensors India Ltd.',
          avmStatus: 'Approved Master (AVM-041)',
          amountCr: 0.82,
        },
        {
          poId: 'PO-26-38 (Idx #38)',
          txnDate: '14 Feb 2026',
          vendorName: 'Sahyadri Fabrication Works',
          avmStatus: 'Non-AVM Manual Entry',
          amountCr: 0.999,
        },
        {
          poId: 'PO-26-44 (Idx #44)',
          txnDate: '09 Mar 2026',
          vendorName: 'Deccan CNC Bearings Ltd.',
          avmStatus: 'Approved Master (AVM-052)',
          amountCr: 1.1,
        },
        {
          poId: 'PO-26-46 (Idx #46)',
          txnDate: '27 Mar 2026',
          vendorName: 'Meghna Tooling & Spares LLP',
          avmStatus: 'Non-AVM Manual Entry',
          amountCr: 0.992,
        },
        {
          poId: 'BATCH-CLEAN-41 (41 POs)',
          txnDate: 'FY 2025–26',
          vendorName: 'Other 41 Verified AVM Suppliers',
          avmStatus: 'Approved Master (Verified AVM)',
          amountCr: 35.7,
        },
      ],
      footnote:
        'Total Sampled Pool (50 transactions): Approved AVM POs (45) = ₹40.020 Cr + Non-AVM POs (5) = ₹4.980 Cr → Grand Total = ₹45.000 Cr.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'ERP Super-User Security Override & Vendor Master Bypass Log (IT-SEC-ERP-2026)',
      category: 'IT Security Audit Log',
      date: '18 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves all 5 non-AVM exceptions (5/50 = 10% deviation rate) were executed directly under CFO Vikramaditya Mehta’s super-user credential USR-CFO-01, bypassing vendor KYC/RFP controls, and identifies shared undisclosed related-party ownership between Meghna Tooling & Spares LLP and Sahyadri Fabrication Works.',
      summary:
        'Immutable ERP system audit trail extracting every manual override of Control B (Unapproved Vendor Payment Block) during FY 2025–26.',
      unitNote: 'System log tracks credential IDs, PO references, timestamps, and master-bypass flags.',
      columns: [
        { key: 'ovrId', label: 'Override Log ID', type: 'text' },
        { key: 'poRef', label: 'Overridden PO Ref', type: 'text' },
        { key: 'userId', label: 'ERP Token Used', type: 'text' },
        { key: 'vendor', label: 'Bypassed Payee Entity', type: 'text' },
        { key: 'reason', label: 'Entered Override Reason & MCA / KYC Check', type: 'text' },
      ],
      rows: [
        {
          ovrId: 'OVR-2026-01',
          poRef: 'PO-26-07',
          userId: 'USR-CFO-01 (V. Mehta)',
          vendor: 'Meghna Tooling & Spares LLP',
          reason:
            '“Urgent robotic tooling” · No 3-bid RFP; MCA registry shares residential address with CFO’s spouse’s brother',
        },
        {
          ovrId: 'OVR-2026-02',
          poRef: 'PO-26-15',
          userId: 'USR-CFO-01 (V. Mehta)',
          vendor: 'Meghna Tooling & Spares LLP',
          reason:
            '“Emergency spindle batch 2” · Same PO split specification; zero receiving sign-off on Plant Gate Log',
        },
        {
          ovrId: 'OVR-2026-03',
          poRef: 'PO-26-24',
          userId: 'USR-CFO-01 (V. Mehta)',
          vendor: 'Sahyadri Fabrication Works',
          reason:
            '“Custom gantry fixtures” · Unverified GSTIN; shares registered address & bank signatory with Meghna Tooling',
        },
        {
          ovrId: 'OVR-2026-04',
          poRef: 'PO-26-38',
          userId: 'USR-CFO-01 (V. Mehta)',
          vendor: 'Sahyadri Fabrication Works',
          reason:
            '“Custom gantry phase 2” · Duplicate technical spec to PO-26-24; approved directly at 22:40 IST by CFO',
        },
        {
          ovrId: 'OVR-2026-05',
          poRef: 'PO-26-46',
          userId: 'USR-CFO-01 (V. Mehta)',
          vendor: 'Meghna Tooling & Spares LLP',
          reason:
            '“Year-end priority spares” · Issued 4 days before close; zero AVM onboarding completed',
        },
      ],
      footnote:
        'Total Control B override events across the 50-transaction SA 330 sample = 5 (10.0%). Zero overrides occurred on any of the remaining 45 approved-vendor transactions.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Internal Audit Monthly Procurement Monitoring Summaries (FY 2025–26)',
      category: 'Internal Audit Monitoring',
      date: '08 April 2026',
      kind: 'document',
      issuer: 'Internal Audit Department — Vindhya Tech Ltd. (Raghavendra Iyer, CIA)',
      referenceNo: 'IA-MON-PROC-2026-12',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents that Internal Audit’s monthly monitoring script (Control C) scanned only transactions ≥ ₹1.00 Crore and reported “0 exceptions”, proving why the 5 overrides in EX-02/EX-03 (₹99.20L–₹99.90L each) evaded detection despite occurring repeatedly across Q2–Q4.',
      summary:
        'Consolidated annual summary of Control C monthly procurement monitoring runs submitted to the Audit Committee.',
      sections: [
        {
          heading: '1. Monthly Monitoring Scope & Automated Filter Rule',
          paragraphs: [
            'Pursuant to SOP-FIN-09 §3, Internal Audit executed automated SAP exception queries at each month-end from April 2025 to March 2026 filtering all single Purchase Orders and single-vendor invoice settlements ≥ ₹1,00,00,000 (₹1.00 Crore).',
            'Within the 50 audit-sampled POs, three transactions exceeded ₹1.00 Crore: PO-26-04 (₹1.25 Cr, Cauvery Alloys), PO-26-12 (₹1.15 Cr, Satpura Hydraulics), and PO-26-44 (₹1.10 Cr, Deccan CNC Bearings). All three held valid AVM IDs, competitive tenders, and Audit Committee portal clearance.',
          ],
        },
        {
          heading: '2. Internal Audit Conclusion Reported to CFO & Audit Committee',
          paragraphs: [
            '“Automated high-value monitoring script ≥ ₹1.00 Crore returned ZERO unapproved-vendor overrides or DoA breaches during FY 2025–26. Transactions below ₹1.00 Crore were excluded from automated override scanning under standard sampling materiality.”',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Escalation Thread — CFO Vikramaditya Mehta & Audit Committee Chair',
      category: 'Governance Correspondence',
      date: '21 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Mehta’s 90%-pass-rate argument, his reliance on Internal Audit’s “zero breaches ≥ ₹1.00 Cr” report, and the partner-relayed proposal to resolve the issue verbally instead of issuing a formal written SA 265 letter to the Audit Committee.',
      summary:
        'Correspondence between CFO Mehta, the Engagement Partner, and Audit Committee Chair Justice (Retd.) Kavita Subramanian regarding procurement control conclusions.',
      subject: 'Re: Vindhya Tech FY26 Procurement Audit — ERP Overrides, Audit Risk & TCWG Notice',
      thread: [
        {
          id: 'em-01',
          from: 'Vikramaditya Mehta <v.mehta@vindhyatech.in> (Chief Financial Officer)',
          to: 'Engagement Manager <risk.desk@firm.in>',
          cc: 'Nikhil Deshpande (Procurement Head)',
          timestamp: '20 April 2026, 11:10 IST',
          body: [
            'Your audit staff flagged 5 manual overrides out of 50 procurement payments (10% deviation). That means Control B operated effectively 90% of the time — a clear passing grade! Moreover, Internal Audit (Control C) audited procurement every single month and certified ZERO breaches of our ₹1.00 Crore Board limit.',
            'Those 5 overrides carried urgent operational maintenance memos signed personally by me. Please keep Control Risk at LOW so the audit stays within our agreed fee and timeline rather than expanding into 100% substantive vouching.',
          ],
        },
        {
          id: 'em-02',
          from: 'Justice (Retd.) Kavita Subramanian <chair.ac@vindhyatech.in> (Audit Committee Chair)',
          to: 'Engagement Partner <partner@firm.in>; Engagement Manager <risk.desk@firm.in>',
          timestamp: '20 April 2026, 17:30 IST',
          body: [
            'Vikramaditya briefly mentioned to me that he used emergency ERP overrides five times this year and offered to revoke his super-user token from Q1 FY27 onwards. Please confirm whether we can treat this informally in our verbal debrief or whether Standards on Auditing require formal written escalation to the Audit Committee alongside substantive re-testing.',
          ],
        },
        {
          id: 'em-03',
          from: 'Engagement Partner <partner@firm.in>',
          to: 'Engagement Manager <risk.desk@firm.in>',
          timestamp: '21 April 2026, 09:05 IST',
          body: [
            'Review EX-01 through EX-04 very carefully before answering either Vikramaditya or Justice Subramanian. Map the COSO components precisely, check the pattern behind those five overrides, recalibrate AR = IR × CR × DR, and prepare our formal risk matrix and SA 265 draft.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Corporate Domestic Travel & Executive Fleet Lease Policy (HR-TRV-2026-03)',
      category: 'HR Admin Policy',
      date: '05 January 2026',
      kind: 'document',
      issuer: 'HR Operations — Vindhya Tech Ltd.',
      referenceNo: 'HR-TRV-2026-03',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: employee travel per-diem and vehicle mileage rules administered through payroll expense claims; unrelated to procurement ERP controls or vendor overrides.',
      summary:
        'Updated policy covering domestic airfare eligibility, hotel rate caps, and electric fleet charging allowances for sales staff.',
      sections: [
        {
          heading: '1. Domestic Travel & Per-Diem Allowances',
          paragraphs: [
            'Engineering and sales managers travelling outside Maharashtra are eligible for economy-class air travel and ₹4,500 daily lodging caps reimbursed through the monthly employee T&E portal.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Pune Plant Solar Rooftop Generation & Rainwater Harvesting Telemetry Log (FY26)',
      category: 'Facility ESG Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: plant sustainability metrics recording solar kWh output and rainwater tank levels with zero financial control or procurement audit relevance.',
      summary:
        'Quarterly environmental utility log from Pune Manufacturing Bays 1 and 2.',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'solarKwh', label: 'Solar Output (kWh)', type: 'number', align: 'right' },
        { key: 'waterKl', label: 'Rainwater Captured (KL)', type: 'number', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 FY26', solarKwh: 142500, waterKl: 320 },
        { quarter: 'Q2 FY26', solarKwh: 118400, waterKl: 1850 },
        { quarter: 'Q3 FY26', solarKwh: 136200, waterKl: 410 },
        { quarter: 'Q4 FY26', solarKwh: 151800, waterKl: 95 },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Procurement Control Deviation Rate (SA 330)',
      prompt:
        'Using the 50-transaction procurement sample in EX-02 and the ERP Override Log in EX-03, calculate the percentage deviation rate (%) for Control B (ERP unapproved vendor payment block).',
      formatHint: 'Enter percentage value without % symbol (e.g., 10)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 10,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-03'],
      solutionSteps:
        'Out of 50 sampled PO/payment transactions tested in EX-02, EX-03 confirms 5 transactions (PO-26-07, PO-26-15, PO-26-24, PO-26-38, PO-26-46) bypassed the ERP vendor block via CFO super-user override USR-CFO-01. Deviation rate = (5 / 50) × 100 = 10%.',
    },
    {
      id: 'calc-02',
      stage: 'testing',
      title: 'Cumulative Expenditure Routed Through Overridden Non-AVM Vendors',
      prompt:
        'Cross-check the 5 overridden PO references in EX-03 against the Payment Register in EX-02 and calculate the total cumulative rupee outflow (in ₹ Crore, up to 2 decimal places) paid through CFO super-user overrides during FY 2025–26.',
      formatHint: 'Enter total amount in ₹ Crore (e.g., 4.98)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.98,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-03'],
      solutionSteps:
        'Summing all 5 overridden transactions from EX-02 matching EX-03: PO-26-07 (₹0.995 Cr) + PO-26-15 (₹0.998 Cr) + PO-26-24 (₹0.996 Cr) + PO-26-38 (₹0.999 Cr) + PO-26-46 (₹0.992 Cr) = ₹4.980 Crore (₹4,98,00,000, ~₹5 Crore).',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Largest Single Unapproved Vendor Cluster Exposure (Meghna Tooling & Spares LLP)',
      prompt:
        'Cross-reference EX-03 and EX-02 to compute the cumulative rupee payments (in ₹ Crore, up to 3 decimal places) directed to the single largest unapproved payee, Meghna Tooling & Spares LLP, across all split POs.',
      formatHint: 'Enter amount in ₹ Crore (e.g., 2.985)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.985,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-03'],
      solutionSteps:
        'Meghna Tooling & Spares LLP received 3 overridden split POs: PO-26-07 (₹0.995 Cr) + PO-26-15 (₹0.998 Cr) + PO-26-46 (₹0.992 Cr) = ₹2.985 Crore (while Sahyadri Fabrication Works received PO-26-24 ₹0.996 Cr + PO-26-38 ₹0.999 Cr = ₹1.995 Crore; 2.985 + 1.995 = ₹4.980 Crore).',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'COSO 5-Component Classifier (SA 315)',
      context:
        'EX-01 documents four core controls in Vindhya Tech’s procurement architecture: (A) Independent Audit Committee oversight, (B) ERP payment block for non-AVM vendors, (C) Monthly Internal Audit review of procurement logs, and (D) Quarterly anti-fraud policy training.',
      prompt:
        'Which mapping assigns all four controls strictly to their correct COSO Internal Control components?',
      options: [
        {
          id: 'opt-a',
          text: 'A: Monitoring; B: Control Activities; C: Risk Assessment; D: Info & Comm.',
        },
        {
          id: 'opt-b',
          text: 'A & D: Control Environment; B: Control Activities; C: Monitoring.',
        },
        {
          id: 'opt-c',
          text: 'A: Control Environment; B: Info & Comm; C: Control Activities; D: Risk Assessment.',
        },
        {
          id: 'opt-d',
          text: 'A: Control Environment; B: Risk Assessment; C: Control Activities; D: Monitoring.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01'],
      weight: 1,
      standardReference: 'COSO Framework & SA 315',
      debriefExplanation:
        'Under COSO and SA 315, Board/Audit Committee governance oversight (Control A) and ethics/anti-fraud training (Control D) establish the tone at the top in Control Environment; automated ERP preventive blocks (Control B) are Control Activities; and periodic independent evaluations by Internal Audit (Control C) are Monitoring.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'SA 330 Test of Controls & Audit Risk Model Calibration (AR = IR × CR × DR)',
      context:
        'Inherent Risk (IR) for Vindhya Tech’s procurement cycle is HIGH due to custom robotics tooling. Testing Control B revealed 5 / 50 (10%) CFO super-user overrides to unapproved suppliers.',
      prompt:
        'How must you update Control Risk (CR) and Detection Risk (DR) under SA 330?',
      options: [
        {
          id: 'opt-a',
          text: 'Keep CR LOW (90% passed) and DR HIGH to preserve planned audit efficiency.',
        },
        {
          id: 'opt-b',
          text: 'Set CR MODERATE and run analytical review only, citing CFO emergency memos for all 5 deviations.',
        },
        {
          id: 'opt-c',
          text: 'Set CR HIGH (Control B failed via override) and reduce DR to LOW with substantive vouching.',
        },
        {
          id: 'opt-d',
          text: 'Set CR LOW on transactions below ₹1.00 Crore and raise CR to HIGH solely on transactions exceeding ₹1.00 Crore.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      weight: 1,
      standardReference: 'SA 330 & SA 200 (Audit Risk Model)',
      debriefExplanation:
        'Automated preventive controls lose assurance whenever senior management overrides them at will. A 5/50 (10%) CFO override rate indicates control failure (CR = HIGH). Under AR = IR × CR × DR, with IR = HIGH and CR = HIGH, the auditor MUST reduce Detection Risk (DR = LOW) via extensive substantive testing.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Root Cause — Why Monthly Monitoring (Control C) Missed ₹4.98 Crore',
      context:
        'You cross-checked EX-01 (Board DoA Matrix), EX-02 (Payment Register), EX-03 (ERP Override Log), and EX-04 (Internal Audit Monitoring Report).',
      prompt:
        'What critical forensic pattern explains both the ₹4.98 Crore exposure and Internal Audit’s “zero breaches” report?',
      options: [
        {
          id: 'opt-a',
          text: 'Internal Audit skipped its Q3/Q4 script, letting single POs above ₹2 Cr slip past unchecked.',
        },
        {
          id: 'opt-b',
          text: 'All 5 CFO overrides (₹4.98 Cr total) were split ₹99.20L–₹99.90L, just under the ₹1.00 Cr DoA/IA scan limit.',
        },
        {
          id: 'opt-c',
          text: 'The ERP override log omitted vendor names, blocking Internal Audit from matching POs to the Vendor Master.',
        },
        {
          id: 'opt-d',
          text: 'Only Cauvery, Satpura, and Deccan exceeded ₹1.00 Cr, while all 5 CFO overrides were routine petty-cash claims under ₹15.00 Lakhs.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 315, SA 330 & SA 240 (Fraud Risk / Split POs)',
      debriefExplanation:
        'Cross-checking EX-03 against EX-02 and EX-01/EX-04 uncovers classic threshold-splitting evasion: each of the 5 CFO-overridden POs ranges from ₹0.992 Cr to ₹0.999 Cr — engineered literally ₹10,000–₹80,000 beneath the ₹1.00 Cr automated filter and Audit Committee alert limit, channeling ₹2.985 Cr to Meghna Tooling and ₹1.995 Cr to Sahyadri Fabrication (₹4.98 Cr combined).',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CFO Pushback on 90% Pass Rate & “Zero Threshold Breaches”',
      context:
        'CFO Vikramaditya Mehta confronts your team during the closing risk review after seeing Control Risk elevated to HIGH.',
      dialogue: [
        {
          speaker: 'Vikramaditya Mehta',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            'Be realistic: 45 out of 50 ERP checks passed automatically — a 90% effectiveness rate! Even better, Internal Audit’s monthly monitoring confirmed zero transactions breached our ₹1.00 Crore Board approval threshold without committee sign-off. Treating my 5 emergency overrides as total control failure and flagging a ₹4.98 Cr fraud risk will derail our statutory timeline.',
        },
      ],
      prompt:
        'How must you refute CFO Mehta’s defense and calibrate your SA 330 substantive response?',
      options: [
        {
          id: 'opt-a',
          text: 'Hold CR MODERATE if IA tightens its scan filter next year without expanding current-year vouching.',
        },
        {
          id: 'opt-b',
          text: 'Set CR HIGH & DR LOW: 5/50 overrides split under ₹1 Cr (₹4.98 Cr) defeat the 90% count; vouch 100% sub-threshold POs.',
        },
        {
          id: 'opt-c',
          text: 'Accept CFO’s maintenance memos for PO-26-07..46 provided the ₹4.98 Cr spend stays within overall materiality.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify Control B as an Info & Comm log and rely strictly on Control D (anti-fraud training) to keep CR at LOW.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 330, SA 240 ¶31–33 & SA 500',
      debriefExplanation:
        'Management override of automated preventive controls invalidates statistical reliance regardless of a 90% pass count, and Internal Audit’s clean ₹1.00 Cr report reflects a defective monitoring threshold exploited by sub-limit splitting (₹99.20L–₹99.90L). Under SA 240 and SA 330, the auditor must maintain CR = HIGH, drive DR = LOW, and execute extensive substantive procedures across all override and near-threshold POs.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Proposal for Verbal Debrief Instead of Written SA 265 Letter',
      context:
        'Audit Committee Chair Justice (Retd.) Kavita Subramanian notes that CFO Mehta already apologized verbally and promised to surrender his super-user token from Q1 FY27.',
      dialogue: [
        {
          speaker: 'Justice (Retd.) Kavita Subramanian',
          role: 'Chair, Audit Committee (TCWG) — Vindhya Tech Ltd.',
          statement:
            'Vikramaditya apologized privately to me and agreed to revoke USR-CFO-01 next quarter. Given that our Control Environment has an active Audit Committee and no formal police complaint has been filed yet on the ₹4.98 Cr vendors, can your firm simply discuss this informally at our board dinner rather than issuing a formal written Significant Deficiency report?',
        },
      ],
      prompt:
        'What is your mandatory reporting obligation under SA 265?',
      options: [
        {
          id: 'opt-a',
          text: 'Close via oral briefing to the Chair since CFO Mehta promised Q1 FY27 token revocation.',
        },
        {
          id: 'opt-b',
          text: 'Send the written report solely to CFO Mehta so he investigates IA’s gap before telling TCWG.',
        },
        {
          id: 'opt-c',
          text: 'Report the override, ₹4.98 Cr shells, and ₹1 Cr IA gap IN WRITING to TCWG under SA 265 ¶9.',
        },
        {
          id: 'opt-d',
          text: 'Wait until FY 2026–27 interim testing to verify USR-CFO-01 revocation before deciding whether to send a written SA 265 letter.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 265 ¶6, ¶9 & SA 240 ¶41',
      debriefExplanation:
        'Under SA 265 ¶9, the auditor MUST communicate Significant Deficiencies in internal control in writing to Those Charged with Governance (Audit Committee) on a timely basis. Management override of controls by a CFO, threshold-splitting evasion totaling ₹4.98 Cr, and defective monitoring (Control C) are textbook Significant Deficiencies — oral debriefs, CFO routing, or promised future fixes do NOT waive written SA 265 escalation.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Procurement Risk & Control Matrix, Audit Risk Reasoning & Written SA 265 TCWG Letter',
      prompt:
        'Prepare a three-part governance and audit response deliverable for Vindhya Tech Ltd.’s FY 2025–26 audit file: (Part A) Risk & Control Matrix mapping all four procurement controls across the 5 COSO components and documenting why Control B and Control C failed; (Part B) Technical Audit Risk Model reasoning (AR = IR × CR × DR) explaining how the 5/50 override rate and ₹4.98 Crore sub-limit splitting drive CR = HIGH and DR = LOW; and (Part C) A formal written SA 265 Significant Deficiency communication addressed to the Audit Committee (TCWG).',
      guidanceNote:
        'Include specific evidence citations (PO-26-07..46, ₹99.20L–₹99.90L vs ₹1.00 Cr limit, ₹2.985 Cr Meghna + ₹1.995 Cr Sahyadri = ₹4.98 Cr), avoid vague boilerplate, clearly separate substantive audit response from governance reporting, and verify SA 265 written-letter requirements.',
      recommendedWords: '350–500 words',
      minWordCount: 244,
      modelAnswer: [
        'PART A — PROCUREMENT RISK & CONTROL MATRIX (COSO & SA 315)',
        '1. Control A (Independent Audit Committee Oversight) & Control D (Quarterly Anti-Fraud Policy Training) → COSO Component: Control Environment. Operating Effectiveness: Design exists, but tone at the top is compromised by CFO super-user overrides.',
        '2. Control B (ERP Automated Unapproved Vendor Payment Block) → COSO Component: Control Activities. Failure Evidence: 5 / 50 (10%) sampled payments (PO-26-07, 15, 24, 38, 46) bypassed AVM via USR-CFO-01 token.',
        '3. Control C (Monthly Internal Audit Log Scan ≥ ₹1.00 Cr) → COSO Component: Monitoring. Failure Evidence: Blind spot exploited—all 5 CFO-overridden POs were split between ₹99.20 Lakhs and ₹99.90 Lakhs (just under ₹1.00 Crore), yielding zero alerts despite ₹4.98 Crore outflow to two shared-address shell vendors (Meghna Tooling ₹2.985 Cr; Sahyadri Fabrication ₹1.995 Cr).',
        'PART B — AUDIT RISK MODEL REASONING (AR = IR × CR × DR UNDER SA 330)',
        'Inherent Risk (IR) is HIGH due to high-value custom procurement contracts. Because Control B suffered 5/50 deliberate CFO overrides and Control C failed to detect sub-limit splitting, reliance on controls is terminated and Control Risk (CR) is assessed at HIGH. To maintain overall Audit Risk (AR) at an acceptably LOW level in AR = IR × CR × DR, Detection Risk (DR) must be reduced to LOW through expanded substantive testing: 100% vouching of all overridden and sub-threshold (₹50L–₹99.99L) transactions, physical GRN gate verification, MCA related-party ownership tracing, and independent bank/vendor confirmations.',
        'PART C — FORMAL WRITTEN COMMUNICATION OF SIGNIFICANT DEFICIENCIES (SA 265)',
        'To: The Audit Committee (Those Charged with Governance), Vindhya Tech Ltd. · Subject: Written Communication of Significant Deficiencies in Internal Control (SA 265)',
        'Pursuant to SA 265, we write to formally communicate Significant Deficiencies identified during our FY 2025–26 audit of the Procurement Cycle: (1) Management Override of Automated Controls: Token USR-CFO-01 overrode Control B in 5 of 50 sampled payments totaling ₹4.98 Crore to non-AVM vendors Meghna Tooling & Spares LLP (₹2.985 Cr) and Sahyadri Fabrication Works (₹1.995 Cr), which share registered addresses and undisclosed related-party links; (2) Defective Monitoring Design: Control C scanned only POs ≥ ₹1.00 Crore, failing to detect cumulative split POs priced at ₹99.20L–₹99.90L. We recommend immediate permanent revocation of CFO super-user override privileges, dual independent approval for any non-AVM entry, cumulative vendor-level aggregation alerts below DoA limits, and forensic investigation of the ₹4.98 Crore disbursements.',
        'Signed: Engagement Partner, Chartered Accountants · Date: 22 April 2026 · Place: Pune',
      ],
      keyTerms: [
        { term: 'Control Environment', aliases: ['Control Activities', 'Monitoring'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'Control Risk', aliases: ['CR = HIGH', 'CR HIGH'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'Detection Risk', aliases: ['DR = LOW', 'DR LOW'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'Significant Deficiency', aliases: ['Significant Deficiencies', 'SA 265'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'Audit Committee', aliases: ['Those Charged with Governance', 'TCWG'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: '₹4.98', aliases: ['4.98 Crore', '4.98 Cr'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: '₹1.00', aliases: ['1.00 Crore', '1 Crore', '1,00,00,000'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'USR-CFO-01', aliases: ['management override', 'super-user'], rubricPointId: 'rub-05', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'COSO 5-Component Matrix Accuracy',
          detail:
            'Maps Audit Committee & Anti-Fraud Training to Control Environment, ERP Block to Control Activities, and Internal Audit Reviews to Monitoring, noting Control B & C failures.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Forensic Quantified Cross-Check (₹4.98 Cr Sub-Limit Splitting)',
          detail:
            'Cites 5/50 (10%) overrides, Meghna (₹2.985 Cr) + Sahyadri (₹1.995 Cr) = ₹4.98 Cr, and ₹99.20L–₹99.90L split pattern below the ₹1.00 Cr Internal Audit / DoA limit.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Audit Risk Model Reasoning (AR = IR × CR × DR & SA 330)',
          detail:
            'Correctly sets IR = HIGH, rejects 90% reliance to set CR = HIGH, and dials DR = LOW with expanded substantive vouching & related-party tracing.',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'SA 265 Written Escalation to TCWG (Non-Negotiable Governance)',
          detail:
            'Addresses formal written communication directly to the Audit Committee (not merely CFO/verbal), classifies overrides & monitoring blind spot as Significant Deficiencies.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Actionable Remediation Recommendations',
          detail:
            'Recommends permanent revocation of CFO ERP override access, cumulative vendor aggregation filters below ₹1.00 Cr, and forensic/MCA verification.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect sampled Purchase Orders from EX-02 against EX-01 (Policy/DoA), EX-03 (ERP Super-User Override Log), and EX-04 (Internal Audit Monitoring Report) to identify control exceptions and threshold patterns.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Approved Vendor & Board Limit',
        description: 'PO-26-04 (Idx #04) — Cauvery Industrial Alloys Ltd.',
        recordedAmountLabel: '₹1.250 Cr (EX-02)',
        vouchingResult:
          'Approved Vendor AVM-014; zero entries in EX-03 override log. Above ₹1.00 Cr threshold—verified 3-bid RFP and Audit Committee portal clearance in EX-04. Zero exception.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'ERP Override & Split POs',
        description: 'PO-26-07 & PO-26-15 — Meghna Tooling & Spares LLP (Batch 1 & 2)',
        recordedAmountLabel: '₹0.995 Cr + ₹0.998 Cr = ₹1.993 Cr (EX-02)',
        vouchingResult:
          'EXCEPTION: EX-03 logs OVR-2026-01 & OVR-2026-02 under USR-CFO-01 bypassing AVM block. Both POs sit just under ₹1.00 Cr (bypassing EX-04 IA filter); zero gate GRN; MCA links vendor to CFO relative.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'ERP Override & Related Party',
        description: 'PO-26-24 & PO-26-38 — Sahyadri Fabrication Works',
        recordedAmountLabel: '₹0.996 Cr + ₹0.999 Cr = ₹1.995 Cr (EX-02)',
        vouchingResult:
          'EXCEPTION: EX-03 logs OVR-2026-03 & OVR-2026-04 under USR-CFO-01. Unverified GSTIN, shares registered address and bank signatory with Meghna Tooling, and both amounts priced ₹10k–₹40k below ₹1.00 Cr.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Year-End Split Override',
        description: 'PO-26-46 (Idx #46) — Meghna Tooling & Spares LLP (Year-End Batch)',
        recordedAmountLabel: '₹0.992 Cr (EX-02)',
        vouchingResult:
          'EXCEPTION: EX-03 logs OVR-2026-05 (4 days pre-close) via USR-CFO-01. Pushes cumulative Meghna Tooling outflow to ₹2.985 Cr (and total override pool to ₹4.980 Cr) while avoiding ₹1.00 Cr single-PO scan.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Sub-Threshold Approved Vendor',
        description: 'PO-26-31 (Idx #31) — Nilgiri Sensors India Ltd.',
        recordedAmountLabel: '₹0.820 Cr (EX-02)',
        vouchingResult:
          'Approved Vendor AVM-041; absent from EX-03 override log; 3-way match (PO, GRN, GST invoice) verified cleanly. Zero exception.',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'High-Value Approved Vendor',
        description: 'PO-26-12 & PO-26-44 — Satpura Hydraulics & Deccan CNC Bearings',
        recordedAmountLabel: '₹1.150 Cr + ₹1.100 Cr (EX-02)',
        vouchingResult:
          'Both AVM-listed vendors; properly flagged and cleared in EX-04 Internal Audit ≥ ₹1.00 Cr scan with Board tenders verified. Zero exception.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — COSO Control Breakdown & 5/50 CFO Super-User Overrides (SA 330)',
        prompt:
          'Document the control failure of Control B (Control Activities) and why 90% pass-rate reliance is invalid.',
        conditionPlaceholder: 'State 5/50 USR-CFO-01 override findings & CFO 90% argument...',
        criteriaPlaceholder: 'Cite COSO (Control Activities) and SA 330 / SA 240 override principles...',
        effectPlaceholder: 'State CR = HIGH impact & ₹4.98 Cr unapproved exposure...',
        modelCondition:
          'Out of 50 sampled procurement transactions (EX-02), 5 payments (PO-26-07, 15, 24, 38, 46; 10% deviation rate) bypassed Control B (ERP AVM block) using CFO super-user credential USR-CFO-01 (EX-03).',
        modelCriteria:
          'Under SA 330 and SA 240, intentional management override by a senior officer renders a preventive Control Activity ineffective regardless of whether 90% of other transactions pass.',
        modelEffect:
          'Control Risk (CR) must be set to HIGH; ₹4.980 Crore flowed to two unapproved, related-party linked entities without RFP or KYC clearance.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Sub-Limit Splitting Below ₹1.00 Cr Threshold Blinding Monitoring (Control C)',
        prompt:
          'Document the cross-exhibit discovery across EX-01, EX-02, EX-03, and EX-04.',
        conditionPlaceholder: 'Contrast ₹99.20L–₹99.90L override values against EX-01/EX-04 ₹1.00 Cr filter...',
        criteriaPlaceholder: 'Cite COSO Monitoring principles, SA 315 & SA 240 fraud risk indicators...',
        effectPlaceholder: 'Explain why Internal Audit reported 0 breaches & total split exposure...',
        modelCondition:
          'All 5 CFO-overridden POs in EX-02/EX-03 were priced between ₹99.20 Lakhs and ₹99.90 Lakhs—within ₹10,000–₹80,000 below SOP-FIN-09’s ₹1.00 Crore Board DoA and Internal Audit automated scan threshold—yielding cumulative payouts of ₹2.985 Cr (Meghna) and ₹1.995 Cr (Sahyadri).',
        modelCriteria:
          'Effective COSO Monitoring (Control C) must aggregate split vendor payments and log every super-user override regardless of rupee size (SA 315 / SA 240).',
        modelEffect:
          'Internal Audit falsely reported zero DoA breaches in EX-04 while ₹4.980 Crore leaked unchecked; substantive scope must expand to 100% testing of near-threshold and override transactions.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Audit Risk Calibration (DR = LOW) & Written SA 265 Escalation to TCWG',
        prompt:
          'Document the AR = IR × CR × DR adjustment and mandatory written communication under SA 265.',
        conditionPlaceholder: 'State IR/CR levels & proposal to keep overrides informal/verbal...',
        criteriaPlaceholder: 'Cite AR = IR × CR × DR (SA 200/330) & SA 265 ¶9...',
        effectPlaceholder: 'Specify DR = LOW substantive plan & written Audit Committee report...',
        modelCondition:
          'With Inherent Risk HIGH and Control Risk elevated to HIGH, CFO Mehta and initial correspondence floated verbal debriefing and deferred Q1 FY27 token revocation.',
        modelCriteria:
          'Under AR = IR × CR × DR (SA 330), high IR and CR mandate LOW Detection Risk via extensive substantive testing. Under SA 265 ¶9, Significant Deficiencies involving management override MUST be communicated in writing on a timely basis to TCWG (Audit Committee).',
        modelEffect:
          'Reduces overall Audit Risk to acceptable levels via expanded vouching/MCA tracing and ensures the Audit Committee exercises independent governance over the ₹4.98 Crore deficiency.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'COSO 5-Component Mapping of Procurement Governance, Preventive ERP & Monitoring Controls',
      summary:
        'Mapped Audit Committee & anti-fraud training to Control Environment, ERP vendor block to Control Activities, and monthly Internal Audit reviews to Monitoring.',
      provingExhibitIds: ['ex-01'],
      standardReference: 'COSO Framework & SA 315',
      detectionDecisionIds: ['dec-01'],
    },
    {
      id: 'iss-02',
      title: 'SA 330 Control Failure (5/50 CFO Overrides) & Audit Risk Calibration (CR = HIGH, DR = LOW)',
      summary:
        'Rejected the CFO’s “90% passing grade” claim on 5/50 (10%) super-user overrides, raised Control Risk to HIGH, and reduced Detection Risk to LOW via substantive vouching.',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 330 & SA 200 (AR = IR × CR × DR)',
      detectionCalculationIds: ['calc-01'],
      detectionDecisionIds: ['dec-02', 'dec-04'],
    },
    {
      id: 'iss-03',
      title: 'Cross-Exhibit Twist — Split CFO Overrides (₹99.20L–₹99.90L) Hiding Under ₹1.00 Cr IA Filter',
      summary:
        'Cross-checked EX-03 override IDs against EX-02 amounts and EX-01/EX-04 ₹1.00 Cr limit to expose ₹4.980 Cr routed to CFO-linked shell vendors (Meghna ₹2.985 Cr + Sahyadri ₹1.995 Cr) right beneath Internal Audit’s automated scan threshold.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 315, SA 330 & SA 240',
      detectionCalculationIds: ['calc-02', 'calc-03'],
      detectionDecisionIds: ['dec-03'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      detectionSampleIds: ['smp-02', 'smp-03', 'smp-04'],
    },
    {
      id: 'iss-04',
      title: 'SA 265 Mandatory Written Significant Deficiency Communication to Audit Committee (TCWG)',
      summary:
        'Refused verbal-only debriefing and Q1 FY27 deferral; issued a formal written SA 265 report directly to the Audit Committee detailing CFO overrides and the ₹1.00 Cr monitoring blind spot.',
      provingExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      standardReference: 'SA 265 ¶6, ¶9 & SA 240',
      detectionDecisionIds: ['dec-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Why does even a single instance of intentional CFO override in a sample of 50 transactions invalidate relying on an automated ERP control (Control B), even if 90% of other transactions operated cleanly?',
      standardReference: 'SA 330 ¶17 & SA 240',
      suggestedAnswer:
        'Unlike random clerical errors, management override demonstrates that control architecture can be deliberately bypassed whenever senior executives choose. Under SA 330 and SA 240, automated preventive controls cease to provide audit assurance when super-user bypass rights exist unmonitored; therefore, the auditor must evaluate qualitative fraud implications, set Control Risk to HIGH, and avoid statistical tolerance extrapolation.',
    },
    {
      id: 'fu-02',
      question:
        'What three factors under SA 265 determine whether a control deficiency — such as Vindhya Tech’s ₹1.00 Crore Internal Audit scan blind spot — constitutes a “Significant Deficiency” requiring written TCWG reporting?',
      standardReference: 'SA 265 ¶6 & ¶A6',
      suggestedAnswer:
        'Under SA 265, significance depends on the likelihood and potential magnitude of resulting misstatements rather than whether a fraud has already been prosecuted. Key indicators include: (1) evidence of management override or ineffective Control Environment; (2) exposure of assets to fraud/loss via related-party circumvention (₹4.98 Cr split payments); and (3) absence of compensating Monitoring controls capable of catching sub-threshold splitting.',
    },
    {
      id: 'fu-03',
      question:
        'If the Audit Committee Chair asks the auditor to wait until next quarter’s planned token revocation (Q1 FY27) before reporting the deficiency in writing, how should the auditor respond under SA 265?',
      standardReference: 'SA 265 ¶9',
      suggestedAnswer:
        'Future remediation does not eliminate a Significant Deficiency that existed during FY 2025–26. SA 265 ¶9 requires the auditor to communicate Significant Deficiencies in writing to Those Charged with Governance on a timely basis so governance can oversee both corrective design (revoking USR-CFO-01 and adding cumulative vendor aggregation alerts) and any required forensic recovery before financial statement approval.',
    },
  ],
};
