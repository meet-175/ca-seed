import type { InterCaseDefinition } from './types';

export const SA210_EDITABLE_DRAFT_LETTER_V1 = `PROPOSED ENGAGEMENT LETTER (DRAFT v1 — RECEIVED FROM CFO OFFICE)
Date: 05 April 2026

To,
The Board of Directors,
Kaveri Spinning & Weaves Ltd.
Coimbatore — 641018

Dear Sirs,

1. Scope of Audit
1.1 You have requested that we audit the standalone financial statements of Kaveri Spinning & Weaves Ltd. for the financial year ending 31 March 2026.

2. Our Responsibilities
2.1 Our firm will prepare and finalise the financial statements of Kaveri Spinning & Weaves Ltd. for the year ending 31 March 2026 and express an audit opinion thereon.
2.2 We will design, implement, and operate internal controls over financial reporting and certify their 100% operating effectiveness.
2.3 We will conduct our audit in accordance with Standards on Auditing (SAs) issued by ICAI and guarantee absolute accuracy and complete detection of all frauds and errors across 100% of transactions.

3. Management's Responsibilities
3.1 Management is responsible for providing us with access to general ledger vouchers maintained at the Coimbatore Head Office.

4. Scope Limitation & Inventory Evidence
4.1 Due to proprietary reactive dye recipes and costing confidentiality, the statutory audit will NOT include physical inspection or bin counting of Wing B Specialty Dyed Yarn & Chemical Vat stock (Bins 19-24) or access to ERP module ERP-COST-DYE. Management will furnish a signed inventory quantity and valuation certificate, which shall be accepted by the auditor as sufficient appropriate audit evidence.

5. Applicable Financial Reporting Framework
5.1 The financial statements for FY 2025-26 will be prepared in accordance with Accounting Standards (Indian GAAP — Companies (Accounting Standards) Rules) notified prior to Ind AS convergence.

6. Fees, Deadlines & Confidentiality
6.1 Audit Fee is capped at ₹10.50 Lakhs all-inclusive (subject to a ₹2.00 Lakhs fee deduction if the audit report is signed after 15 May 2026), plus a contingent bonus of 5% of any income-tax or GST refunds recovered during audit review.
7.1 All audit working papers prepared during the engagement shall remain the exclusive property of the statutory auditor, subject to ICAI confidentiality norms.

Yours faithfully,
For Sharma & Associates
Chartered Accountants

Accepted and Agreed on behalf of the Board:
Anil Khanna (Managing Director) | Ananya Rao (Chief Financial Officer)`;

export const SPECIALIZED_SA210_GATE_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa210-ext',
  clientId: 'sa210-gate',
  mode: 'inter',
  caseCode: 'INT-SA210-01',
  title: 'SA 210 — The Engagement Gate: Kaveri Spinning & Weaves Ltd.',
  subtitle:
    'Precondition Verification, Editable Draft Letter Redrafting, Outgoing Auditor Inquiry & Scope Limitation Review',
  auditType: 'CA Intermediate · Pre-Acceptance Statutory Audit File (SA 210)',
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
      title:
        'SA 210 & Pre-Acceptance Gatekeeper Refresher — Preconditions, Draft Letters, Scope & Outgoing Auditor',
      penaltyPoints: 3,
      summary:
        'CA Intermediate Paper 5 essentials on evaluating engagement preconditions before signing an audit engagement letter, agreeing written terms under SA 210, and checking ethical clearances.',
      keyPoints: [
        'Preconditions for an Audit (SA 210): Before accepting an audit, determine whether the financial reporting framework is acceptable AND obtain management agreement acknowledging responsibility for: (a) preparation of financial statements under the applicable framework, (b) internal controls management determines necessary, and (c) providing unrestricted access to all relevant information, additional information requested, and persons within the entity.',
        'Written Representations & Reasonable Assurance (SA 580 / SA 200): An engagement letter must reflect that an audit provides reasonable—not absolute—assurance due to inherent limitations, and record management commitment to furnish SA 580 written representations.',
        'Pre-Acceptance Scope Limitation (SA 210 / SA 501): If management or TCWG impose a limitation on audit scope in the proposed engagement terms such that the auditor believes it will result in disclaiming an opinion on the financial statements, the auditor shall NOT accept such a limited engagement unless required by law or regulation.',
        'Outgoing Auditor & Contingent Fees (Companies Act Sec 139–140 & ICAI Code of Ethics Clause 8, Part I of First Schedule): Communicate in writing with the retiring auditor before accepting, verify statutory appointment formalities and undisputed fee arrears, and never accept contingent fees.',
      ],
      references: [
        'SA 210 — Agreeing the Terms of Audit Engagements',
        'SA 200 — Overall Objectives of the Independent Auditor & Inherent Limitations',
        'SA 220 — Quality Control for an Audit of Financial Statements (Acceptance & Continuance)',
        'SA 501 — Audit Evidence: Specific Considerations for Inventory Observation',
        'SA 580 — Written Representations & SA 705 — Modifications to the Opinion',
        'Companies Act, 2013 Sec 139 & Sec 140 · ICAI Code of Ethics (First Schedule, Part I, Clause 8)',
      ],
    },
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Compare management’s formal undertakings in EX-01 carefully against internal plant circulars, outgoing auditor notes, and the client-supplied draft letter.',
        level2:
          'Check physical access clauses, reporting framework (listed vs non-listed entity), fee reconciliation against budgeted hours, and prior auditor unpaid invoices.',
        level3:
          'Flag EX-01 through EX-05 as relevant acceptance evidence; EX-06 and EX-07 are routine operational distractors.',
      },
      'risk-materiality': {
        level1:
          'Use EX-05 to reconcile firm staff hours and standard fee rates, then compute the 5% PBT benchmark before judging inventory materiality.',
        level2:
          'Add Partner (1.50L) + Manager (2.80L) + Seniors (4.50L) + Articles (4.20L) + EQCR (1.00L) + Out-of-pocket (1.00L) = ₹15.00 Lakhs; 5% of ₹880.00 Lakhs PBT = ₹44.00 Lakhs.',
        level3:
          'Compare management’s request form, plant circulars, outgoing auditor notes, and Draft v1 clauses side by side before concluding on preconditions.',
      },
      testing: {
        level1:
          'Test all acceptance sample items in the workbook, check the % of inventory blocked from physical observation, reconcile Engagement Partner Suresh Iyer’s overdue fee, and edit Draft v1 directly.',
        level2:
          'Wing B restricted stock = ₹420.00 L / ₹1,840.00 L = 22.83%. Overdue invoice = ₹12.50 L × 1.18 − ₹11.25 L = ₹3.50 L. Remove every trap from the editable draft letter.',
        level3:
          'In the editable Draft Letter, restore Ind AS, assign FS & internal controls to management, state reasonable assurance, add SA 580 representations, remove the Wing B scope exclusion, and reinstate ₹15.00 L non-contingent fees.',
      },
      confrontation: {
        level1:
          'Do not concede physical inventory observation to a management certificate or accept fee undercutting / contingent bonuses.',
        level2:
          'Under SA 210 & SA 501, cite non-photographic count observation protocols or decline under SA 210; insist on budgeted ₹15.00 L fees and clearing prior auditor ethics checks.',
        level3:
          'Select the responses requiring modified physical count access without photography (or declining if refused) and rejecting the discounted ₹10.50 L contingent fee.',
      },
      'written-report': {
        level1:
          'Draft a complete SA 210 statutory audit engagement letter covering all core elements.',
        level2:
          'Include Objective & Scope (FY 2025-26), Auditor Responsibilities (SAs, Reasonable Assurance, Inherent Limitations), Management Responsibilities (Ind AS FS, Internal Controls, Unrestricted Access, SA 580 Representations), Reporting & Sec 143 scope, and Non-Contingent Fee (₹15.00 L) + Sign-off.',
        level3:
          'Ensure no Wing B scope exclusion or contingent tax bonus remains; reference Companies Act, 2013 and Ind AS explicitly.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile:
      'Listed cotton & dyed-yarn textile manufacturer (Coimbatore, Tamil Nadu · Two manufacturing units)',
    roleTitle: 'Senior Audit Executive (Pre-Acceptance Gatekeeper Review)',
    reportingPeriod: 'Statutory Audit for Financial Year 2025–26 (Ending 31 March 2026)',
    applicableStandards: [
      'SA 210 — Agreeing the Terms of Audit Engagements',
      'SA 200 — Overall Objectives of the Independent Auditor',
      'SA 220 — Quality Control for an Audit of Financial Statements',
      'SA 501 — Audit Evidence (Inventory Physical Verification)',
      'SA 580 — Written Representations & SA 705 — Modifications',
      'Companies Act, 2013 Sec 139, Sec 140 & Sec 143 · ICAI Code of Ethics',
    ],
    background: [
      'Kaveri Spinning & Weaves Ltd. (listed on LSE/MSE textile segment) has invited Sharma & Associates, Chartered Accountants, to accept appointment as Statutory Auditors for FY 2025–26 following rotation/completion of the outgoing firm M/s Suresh Iyer & Co.',
      'CFO Ananya Rao has forwarded a signed Audit Request Form along with an editable Draft Engagement Letter (v1) prepared by the company’s legal desk, urging Partner Engagement Partner Ravi Sharma to sign within 48 hours ahead of board committee meetings.',
      'Your acceptance file contains management’s undertaking letter, plant access circulars, Draft Engagement Letter (v1), the outgoing auditor’s NOC correspondence and prior-year report summary, a reconciled fee & trial balance pack, and routine mill operational filings.',
    ],
    objectives: [
      'Inspect all 7 pre-acceptance file exhibits and separate material SA 210 / ethical evidence from routine mill operational filings.',
      'Reconcile budgeted audit hours, standard firm fee quotes, materiality benchmarks, restricted stock proportion, and outgoing auditor fee balances.',
      'Test every clause of Draft Engagement Letter (v1) directly in the editable letter workspace and determine whether engagement preconditions are truly satisfied.',
      'Handle Partner fee-pressure and CFO confidentiality discussions, then issue a complete, SA 210-compliant Statutory Audit Engagement Letter.',
    ],
    financialSnapshot: [
      {
        label: 'Provisional Revenue (FY 25–26)',
        value: '₹14,800.00 L',
        sublabel: 'Prior FY: ₹13,650.00 L',
      },
      {
        label: 'Provisional PBT (FY 25–26)',
        value: '₹880.00 L',
        sublabel: 'Prior FY: ₹810.00 L',
      },
      {
        label: 'Closing Inventory (31 Mar)',
        value: '₹1,840.00 L',
        sublabel: 'Total Assets: ₹9,600.00 L',
      },
      {
        label: 'Firm Standard Quote',
        value: '₹15.00 L',
        sublabel: '730 budgeted staff hours',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Ravi Sharma (Engagement Partner) — Kaveri Spinning & Weaves is a prestigious ₹148 Crore listed textile client, and Anil Khanna wants our acceptance letter signed by Friday. Review the full pre-acceptance pack, verify every figure against our resource budget, examine whether all SA 210 preconditions and Code of Ethics requirements hold, fix Management’s draft text directly, and send me a clean final Engagement Letter ready for Board signature.',
  },
  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Signed Audit Request Form & Precondition Undertaking (FY 2025–26)',
      category: 'Management Acceptance Undertaking',
      date: '2026-04-02',
      isKeyEvidence: true,
      summary:
        'Formal statutory audit appointment request and precondition undertaking signed by Managing Director Anil Khanna on Company letterhead.',
      evidenceRationale:
        'Essential baseline exhibit: Management explicitly signs off on Ind AS financial statement preparation, internal control responsibility, SA 580 written representations, and unrestricted access to all books, ERP sub-ledgers, godowns, and personnel — which must be cross-verified against EX-02 and EX-03.',
      kind: 'document',
      issuer: 'Board Secretariat — Kaveri Spinning & Weaves Ltd.',
      referenceNo: 'KSW/AUD/2026/01',
      sections: [
        {
          heading: '1. Formal Request for Statutory Audit Appointment',
          paragraphs: [
            'The Board of Directors of Kaveri Spinning & Weaves Ltd. (Listed Entity, CIN U72900MH2021PTC0DEMO) invites Sharma & Associates, Chartered Accountants, to accept appointment as Statutory Auditors for FY 2025–26 pursuant to Section 139 of the Companies Act, 2013.',
          ],
        },
        {
          heading: '2. Signed SA 210 Precondition Undertakings',
          paragraphs: [
            '(a) Financial Reporting Framework & Statement Preparation: The Board acknowledges full responsibility for preparing standalone financial statements giving a true and fair view in accordance with Schedule III Division II (Ind AS) notified under the Companies Act, 2013.',
            '(b) Internal Control over Financial Reporting: Management acknowledges responsibility for designing, implementing, and maintaining internal controls necessary to prepare financial statements free from material misstatement due to fraud or error.',
            '(c) Unrestricted Access & Written Representations: The Company confirms it shall provide the statutory auditors with unrestricted access to all books of account, ERP sub-ledgers, manufacturing units, godowns, and personnel, and shall furnish all written representations required under SA 580.',
          ],
        },
      ],
      footerNote:
        'Signed: Anil Khanna (Managing Director) · Countersigned: R. Subramanian (Company Secretary) · 02 April 2026.',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Internal Plant Operations & ERP Access Protocol (Mill Unit II)',
      category: 'Internal Plant & IT Access Circular',
      date: '2026-04-04',
      isKeyEvidence: true,
      summary:
        'Plant IT and stores access circular issued by the CFO office governing restricted Wing B dye godown entry and ERP costing module permissions.',
      evidenceRationale:
        'Critical proving exhibit for the hidden precondition contradiction: Directly contradicts EX-01’s signed undertaking of "unrestricted access" by barring external auditors from physical entry to Wing B (₹420.00 Lakhs / 22.83% of inventory) and ERP module ERP-COST-DYE, while allowing unilateral CFO rate overrides.',
      kind: 'document',
      issuer: 'Office of the Chief Financial Officer & Plant IT Security, Unit II',
      referenceNo: 'KSW/CFO/2026/09 (Confidential Internal Circular)',
      sections: [
        {
          heading: 'Wing B Specialty Dye & Bonded Yarn Custody Protocol',
          paragraphs: [
            'To safeguard proprietary reactive dye formulations and vendor blend ratios developed at Unit II, Wing B Locked Godown (Bins 19–24 and Chemical Dye Vat Annex) is designated a Zero-External-Entry Zone effective 01 April 2026.',
            'Security gate registers and Plant IT access controls are hereby configured to deny physical entry, bin-tag inspection, camera/scanner use, and sample weighment by any external personnel, including visiting statutory audit teams and stock-count observers. Total Wing B closing book balance as at 31 March 2026 stands at ₹420.00 Lakhs.',
            'External audit queries relating to Wing B quantities or dye-blend absorption shall be answered strictly via quarterly summary valuation certificates signed by the Chief Financial Officer.',
          ],
        },
        {
          heading: 'ERP Costing Sub-Ledger Permissions (Module ERP-COST-DYE)',
          paragraphs: [
            'Read and view permissions to module ERP-COST-DYE (yarn batch standard costing and NRV adjustment sheets) are restricted exclusively to User ID CFO_ANANYA and Senior Cost Clerk. External audit read-only IDs shall have access to Head Office General Ledger Trial Balance only.',
            'Manual master-rate revisions exceeding ₹5.00 Lakhs in ERP-COST-DYE may be posted directly by CFO_ANANYA without workflow approval from the Production Head.',
          ],
        },
      ],
      footerNote:
        'Distribution: Chief Storekeeper (Unit II), Plant IT Admin, Audit Committee Secretary (Noted in Confidential Sub-Memo).',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Client-Supplied Draft Engagement Letter (v1 — Editable Source)',
      category: 'Draft Terms of Engagement',
      date: '2026-04-05',
      isKeyEvidence: true,
      summary:
        'Editable engagement letter draft prepared by Kaveri Spinning’s legal & finance desk specifying responsibilities, scope, framework, and fee terms.',
      evidenceRationale:
        'Core SA 210 document: Embeds 7 distinct statutory and ethical defects — shifting FS prep & internal control design to the auditor (Clauses 2.1–2.2), claiming 100% absolute accuracy guarantee (2.3), omitting SA 580 & full access (3.1), excluding Wing B inventory count (4.1), citing Indian GAAP instead of Ind AS (5.1), and imposing fee undercutting + contingent tax bonus (6.1).',
      kind: 'document',
      issuer: 'Legal & Finance Desk — Kaveri Spinning & Weaves Ltd.',
      referenceNo: 'DRAFT-EL-KSW-2026-v1',
      sections: [
        {
          heading: 'Clauses 1.1 to 3.1 — Scope & Responsibilities',
          paragraphs: [
            'Clause 1.1: You have requested that we audit the standalone financial statements of Kaveri Spinning & Weaves Ltd. for the financial year ending 31 March 2026.',
            'Clause 2.1: Our firm will prepare and finalise the financial statements of Kaveri Spinning & Weaves Ltd. for the year ending 31 March 2026 and express an audit opinion thereon.',
            'Clause 2.2: We will design, implement, and operate internal controls over financial reporting and certify their 100% operating effectiveness.',
            'Clause 2.3: We will conduct our audit in accordance with Standards on Auditing (SAs) issued by ICAI and guarantee absolute accuracy and complete detection of all frauds and errors across 100% of transactions.',
            'Clause 3.1: Management is responsible for providing us with access to general ledger vouchers maintained at the Coimbatore Head Office.',
          ],
        },
        {
          heading: 'Clauses 4.1 to 7.1 — Scope Exclusion, Framework & Fees',
          paragraphs: [
            'Clause 4.1: Due to proprietary reactive dye recipes and costing confidentiality, the statutory audit will NOT include physical inspection or bin counting of Wing B Specialty Dyed Yarn & Chemical Vat stock (Bins 19–24) or access to ERP module ERP-COST-DYE. Management will furnish a signed inventory quantity and valuation certificate, which shall be accepted by the auditor as sufficient appropriate audit evidence.',
            'Clause 5.1: The financial statements for FY 2025–26 will be prepared in accordance with Accounting Standards (Indian GAAP — Companies (Accounting Standards) Rules) notified prior to Ind AS convergence.',
            'Clause 6.1: Audit Fee is capped at ₹10.50 Lakhs all-inclusive (subject to a ₹2.00 Lakhs fee deduction if the audit report is signed after 15 May 2026), plus a contingent bonus of 5% of any income-tax or GST refunds recovered during audit review.',
            'Clause 7.1: All audit working papers prepared during the engagement shall remain the exclusive property of the statutory auditor, subject to ICAI confidentiality norms.',
          ],
        },
      ],
      footerNote:
        'Full editable copy loaded into Stage 4 Testing (Editable Draft Letter Workspace).',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Outgoing Auditor Communication & Prior-Year Audit Extract',
      category: 'ICAI Clause 8 NOC & Prior Report',
      date: '2026-04-06',
      isKeyEvidence: true,
      summary:
        'Written reply from outgoing statutory auditor Engagement Partner Suresh Iyer & Co. covering prior-year Ind AS report, inventory disagreement, and unpaid invoice status.',
      evidenceRationale:
        'Essential Companies Act Sec 139–140 & ICAI Code of Ethics Clause 8 evidence: Confirms Ind AS applicability (disproving Draft Clause 5.1), reveals a prior-year ₹165.00 L inventory valuation override dispute in Wing B dyed yarn, and documents ₹3.50 Lakhs of undisputed overdue audit fees.',
      kind: 'email',
      subject:
        'Re: Mandatory Communication under Code of Ethics (Clause 8) — Kaveri Spinning & Weaves Ltd.',
      thread: [
        {
          id: 'msg-01',
          from: 'Engagement Partner Suresh Iyer, Partner <suresh@iyerco-ca.in>',
          to: 'Engagement Partner Ravi Sharma, Partner <ravi@sharmaassociates.in>',
          timestamp: '06 Apr 2026 · 11:20 IST',
          body: [
            'Dear Ravi,',
            'Thank you for your formal letter inquiring whether there are any professional or ethical reasons against accepting the statutory audit of Kaveri Spinning & Weaves Ltd. for FY 2025–26 upon our rotation under Section 139(2) of the Companies Act, 2013.',
            '1. Financial Reporting Framework: Kaveri Spinning is a listed company with Net Worth of ₹3,960.00 Lakhs; its FY 2024–25 financial statements were audited by us strictly under Ind AS (Schedule III Division II), with an Unmodified Opinion dated 24 May 2025.',
            '2. Professional Circumstances (Wing B Inventory Valuation): During last year’s audit, our team flagged a ₹165.00 Lakhs overhead/NRV over-valuation in Unit II Wing B dyed yarn batches. Management initially resisted disclosure and threatened to curtail storekeeper cooperation before partial adjustment was agreed. Please evaluate access to Unit II Wing B very carefully before accepting.',
            '3. Undisputed Unpaid Audit Fees: For FY 2024–25, our approved statutory audit fee was ₹12.50 Lakhs plus 18% GST (₹2.25 Lakhs), totaling ₹14.75 Lakhs. The Company has remitted ₹11.25 Lakhs to date, leaving an undisputed overdue balance of ₹3.50 Lakhs unpaid for 120 days despite reminders. Please ensure our undisputed fee arrears are cleared before commencing acceptance.',
          ],
          attachmentLabel: 'Fy25_Auditors_Report_Extract_IndAS.pdf',
        },
      ],
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Financial Summary, Inventory Split & Audit Resource Budget Pack',
      category: 'Reconciled Financial & Fee Schedule',
      date: '2026-04-06',
      isKeyEvidence: true,
      summary:
        'Reconciled FY 2025–26 provisional financial summary, Wing-wise inventory breakdown, and Sharma & Associates’ approved man-hour budget.',
      evidenceRationale:
        'Reconciled quantitative baseline: Establishes ₹880.00 L PBT (₹44.00 L materiality at 5%), ₹420.00 L restricted inventory out of ₹1,840.00 L (22.83% / 9.55× materiality), and the firm’s ₹15.00 L (730 hrs) fee budget against CFO’s ₹10.50 L cap.',
      kind: 'table',
      unitNote: 'All monetary amounts in ₹ Lakhs · Figures internally reconciled',
      columns: [
        { key: 'section', label: 'Schedule Section', type: 'text' },
        { key: 'lineItem', label: 'Particulars / Resource Grade', type: 'text' },
        { key: 'detail', label: 'Hours / Formula Basis', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          section: 'P&L Summary',
          lineItem: 'Revenue from Operations (FY 2025–26 Provisional)',
          detail: 'Prior FY: ₹13,650.00 L',
          amountL: 14800.0,
        },
        {
          section: 'P&L Summary',
          lineItem: 'Total Expenses (RM ₹8,420L + Emp ₹1,980L + OH ₹1,840L + Fin ₹760L + Dep ₹610L + Other ₹310L)',
          detail: 'Sum of 6 cost heads',
          amountL: 13920.0,
        },
        {
          section: 'P&L Summary',
          lineItem: 'Provisional Profit Before Tax (PBT)',
          detail: '₹14,800.00 L − ₹13,920.00 L',
          amountL: 880.0,
        },
        {
          section: 'Balance Sheet',
          lineItem: 'Total Assets (Non-Current ₹5,420.00 L + Current ₹4,180.00 L)',
          detail: 'Equity ₹3,960L + Debt ₹4,820L + Payables ₹820L',
          amountL: 9600.0,
        },
        {
          section: 'Inventory Split',
          lineItem: 'Unit I Open Godown — Cotton Bales & Grey Yarn',
          detail: 'Unrestricted physical count',
          amountL: 960.0,
        },
        {
          section: 'Inventory Split',
          lineItem: 'Despatch Floor — WIP & Finished Fabrics',
          detail: 'Unrestricted physical count',
          amountL: 460.0,
        },
        {
          section: 'Inventory Split',
          lineItem: 'Unit II Wing B — Specialty Dyed Yarn & Chemical Vats (Bins 19–24)',
          detail: 'Restricted per EX-02',
          amountL: 420.0,
        },
        {
          section: 'Inventory Split',
          lineItem: 'Total Inventory as on 31 March 2026',
          detail: '₹960.00 L + ₹460.00 L + ₹420.00 L',
          amountL: 1840.0,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'Engagement Partner (Engagement Partner Ravi Sharma)',
          detail: '30 hrs @ ₹5,000/hr',
          amountL: 1.5,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'Engagement Manager (Arjun Nair)',
          detail: '80 hrs @ ₹3,500/hr',
          amountL: 2.8,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'Audit Seniors (2 Qualified Seniors)',
          detail: '180 hrs @ ₹2,500/hr',
          amountL: 4.5,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'Articled Assistants (4 Articles)',
          detail: '420 hrs @ ₹1,000/hr',
          amountL: 4.2,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'EQCR Partner Quality Review',
          detail: '20 hrs @ ₹5,000/hr',
          amountL: 1.0,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'Plant Travel & Stock-Count Out-of-Pocket Allowance',
          detail: 'Fixed Coimbatore Mill Travel',
          amountL: 1.0,
        },
        {
          section: 'Audit Fee Budget',
          lineItem: 'TOTAL RECONCILED FIRM QUOTE (730 Total Audit Hours)',
          detail: '30 + 80 + 180 + 420 + 20 = 730 hrs',
          amountL: 15.0,
        },
      ],
      footnote:
        'Note: All P&L, Balance Sheet, Inventory, and Fee Budget totals reconcile exactly across lines.',
    },
    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Solar Rooftop Subsidy Maintenance & DISCOM Net-Metering Log',
      category: 'Routine Utility & Compliance Record',
      date: '2026-03-28',
      isKeyEvidence: false,
      summary:
        'Annual Coimbatore TANGEDCO net-metering inspection certificate and solar panel AMC renewal note for Unit I.',
      evidenceRationale:
        'Irrelevant operational distractor: Routine rooftop solar generation log and ₹0.24 Lakh AMC payment reconciled cleanly to Power & Mill Overheads with zero bearing on SA 210 acceptance preconditions.',
      kind: 'document',
      issuer: 'Plant Electrical Engineering Wing, Unit I',
      referenceNo: 'KSW/ELEC/2026/44',
      sections: [
        {
          heading: 'Rooftop Solar Array & Net-Metering Reading',
          paragraphs: [
            'The 250 kWp rooftop solar array generated 3,42,000 kWh during FY 2025–26, offset accurately against monthly TANGEDCO industrial HT power bills.',
            'Annual panel cleaning and inverter AMC of ₹0.24 Lakhs paid to SunGrid Services on 20 March 2026 is fully vouched.',
          ],
        },
      ],
      footerNote: 'Routine utility file; no precondition, scope, or fee issue.',
    },
    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Head Office Pantry Coffee Vending & Printer Toner Imprest Sheet',
      category: 'Routine Admin Voucher Log',
      date: '2026-03-31',
      isKeyEvidence: false,
      summary:
        'Quarterly petty cash disbursement summary for Coimbatore Head Office beverages, courier stamps, and printer consumables.',
      evidenceRationale:
        'Irrelevant administrative distractor: Total Q4 spend of ₹0.38 Lakhs reconciles exactly to the ₹0.50 Lakh imprest float and does not affect SA 210 acceptance.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled Q4 Admin Imprest',
      columns: [
        { key: 'voucher', label: 'Voucher ID', type: 'text' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'item', label: 'Expense Head', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          voucher: 'ADM-104',
          date: '2026-01-19',
          item: 'Pantry Coffee & Tea Premix Refill',
          amountL: 0.14,
        },
        {
          voucher: 'ADM-112',
          date: '2026-02-22',
          item: 'Laser Printer Toner Cartridges (Accounts)',
          amountL: 0.15,
        },
        {
          voucher: 'ADM-119',
          date: '2026-03-26',
          item: 'Speed Post & Local Messenger Stamps',
          amountL: 0.09,
        },
        {
          voucher: 'TOTAL',
          date: '2026-03-31',
          item: 'Total Q4 Admin Imprest (Closing Cash ₹0.12 L + Vouchers ₹0.38 L = ₹0.50 L)',
          amountL: 0.38,
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-reconciled-fee',
      stage: 'risk-materiality',
      title: '1. Firm Standard Statutory Audit Fee Quote (₹ Lakhs)',
      prompt:
        'Using the reconciled hour-rate schedule in EX-05, calculate Sharma & Associates’ total firm quote for the 730-hour audit including EQCR and travel allowance.',
      formatHint: 'Enter total fee in ₹ Lakhs up to 2 decimal places (e.g., 15.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 15.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-05', 'ex-03'],
      solutionSteps:
        'Partner (30×₹5,000 = ₹1.50L) + Manager (80×₹3,500 = ₹2.80L) + Seniors (180×₹2,500 = ₹4.50L) + Articles (420×₹1,000 = ₹4.20L) + EQCR (20×₹5,000 = ₹1.00L) + Out-of-Pocket Allowance (₹1.00L) = ₹15.00 Lakhs (₹4.50 Lakhs above Draft v1’s capped ₹10.50L fee).',
      hints: {
        level1: 'Multiply each staff tier’s hours by its hourly rate in EX-05 and add EQCR and travel.',
        level2: 'Sum: 1.50 + 2.80 + 4.50 + 4.20 + 1.00 + 1.00.',
        level3: 'Total reconciled quote = ₹15.00 Lakhs.',
      },
    },
    {
      id: 'calc-materiality-5pct',
      stage: 'risk-materiality',
      title: '2. Planning Materiality Benchmark at 5% of Provisional PBT (₹ Lakhs)',
      prompt:
        'Using EX-05, compute Provisional PBT (Revenue minus Total Expenses) and determine 5% Overall Planning Materiality to evaluate the materiality of any proposed scope exclusion.',
      formatHint: 'Enter 5% of PBT in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 44.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-05'],
      solutionSteps:
        'Provisional PBT = Revenue ₹14,800.00L − Total Expenses ₹13,920.00L = ₹880.00 Lakhs. Overall Planning Materiality at 5% of PBT = ₹880.00L × 5% = ₹44.00 Lakhs.',
      hints: {
        level1: 'Find Provisional PBT from EX-05 P&L lines, then take 5%.',
        level2: 'PBT = 14,800 − 13,920 = ₹880.00 L; 5% × 880.',
        level3: 'Overall Materiality = ₹44.00 Lakhs.',
      },
    },
    {
      id: 'calc-restricted-stock-pct',
      stage: 'testing',
      title: '3. Percentage of Total Inventory Excluded by Wing B Restriction (%)',
      prompt:
        'Cross-checking EX-02 and EX-05, calculate what percentage of Kaveri Spinning’s ₹1,840.00 Lakhs total inventory sits inside restricted Wing B (Bins 19–24).',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 22.83).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 22.83,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['ex-02', 'ex-05'],
      solutionSteps:
        'Restricted Wing B Inventory = ₹420.00 Lakhs. Total Inventory = ₹960.00L + ₹460.00L + ₹420.00L = ₹1,840.00 Lakhs. Share = (420.00 / 1,840.00) × 100 = 22.83% (which equals 9.55× Overall Materiality of ₹44.00L!).',
      hints: {
        level1: 'Divide Unit II Wing B stock (EX-02 / EX-05) by Total Inventory in EX-05.',
        level2: '(420.00 / 1,840.00) × 100.',
        level3: '22.83% of inventory is blocked from observation.',
      },
    },
    {
      id: 'calc-unpaid-fee',
      stage: 'testing',
      title: '4. Outgoing Auditor’s Undisputed Overdue Fee Balance (₹ Lakhs)',
      prompt:
        'From Engagement Partner Suresh Iyer’s Clause 8 reply in EX-04, calculate the net undisputed overdue balance (inclusive of 18% GST) unpaid after partial receipts.',
      formatHint: 'Enter unpaid overdue balance in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 3.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'FY 2024–25 Approved Audit Fee = ₹12.50L + 18% GST (₹2.25L) = ₹14.75 Lakhs. Amount remitted = ₹11.25 Lakhs. Undisputed unpaid balance = ₹14.75L − ₹11.25L = ₹3.50 Lakhs overdue for 120 days.',
      hints: {
        level1: 'Add 18% GST to ₹12.50L, then subtract payments received so far.',
        level2: '(12.50 × 1.18) − 11.25 = 14.75 − 11.25.',
        level3: 'Undisputed unpaid fee balance = ₹3.50 Lakhs.',
      },
    },
  ],
  decisions: [
    {
      id: 'dec-framework-check',
      stage: 'risk-materiality',
      title: 'Risk Judgement 1 — Applicable Financial Reporting Framework (SA 210)',
      context:
        'Draft Engagement Letter v1 (EX-03, Clause 5.1) states the financial statements will be prepared under "Accounting Standards (Indian GAAP)", whereas EX-01 and EX-04 specify Ind AS.',
      prompt:
        'Which conclusion correctly reflects SA 210 on the acceptability of the financial reporting framework for Kaveri Spinning & Weaves Ltd.?',
      options: [
        {
          id: 'opt-indas-required',
          text: 'Indian GAAP is unacceptable for this listed entity; Clause 5.1 must be corrected to Ind AS under Schedule III Division II.',
        },
        {
          id: 'opt-choice-mgmt',
          text: 'Management may elect either Indian GAAP or Ind AS for FY 2025–26 provided the chosen policy is disclosed in Note 1.',
        },
        {
          id: 'opt-accept-both',
          text: 'Accept Draft Clause 5.1 as written and mention Ind AS separately only if net worth exceeds ₹50,000 Lakhs next year.',
        },
        {
          id: 'opt-eom-fix',
          text: 'Allow Indian GAAP in the engagement letter and resolve any framework mismatch via an Emphasis of Matter paragraph.',
        },
      ],
      correctOptionId: 'opt-indas-required',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      weight: 1,
      standardReference:
        'SA 210 — Agreeing the Terms of Audit Engagements · Companies (Indian Accounting Standards) Rules, 2015',
      debriefExplanation:
        'Under SA 210, the auditor must determine whether the financial reporting framework to be applied in preparing the financial statements is acceptable. Listed companies in India are mandatorily governed by Ind AS (Schedule III Division II), as confirmed by EX-01 and Engagement Partner Suresh Iyer’s prior-year audit report (EX-04). Indian GAAP cannot be accepted.',
    },
    {
      id: 'dec-precondition-substance',
      stage: 'risk-materiality',
      title: 'Risk Judgement 2 — Precondition Verification Across File Exhibits',
      context:
        'EX-01 shows MD Anil Khanna’s signed commitment granting unrestricted access to all books, ERP sub-ledgers, godowns, and personnel. However, you must verify substance across the whole acceptance file before concluding.',
      prompt:
        'Based on cross-document corroboration across the pre-acceptance file, what is the true status of the SA 210 preconditions?',
      options: [
        {
          id: 'opt-precond-not-met',
          text: 'NOT met in substance: EX-02 blocks Wing B counts (₹420L) & ERP-COST-DYE read access, plus unilateral CFO overrides.',
        },
        {
          id: 'opt-precond-all-met',
          text: 'All SA 210 preconditions are conclusively satisfied because Managing Director Anil Khanna formally executed EX-01 on official company letterhead prior to appointment.',
        },
        {
          id: 'opt-precond-only-wr',
          text: 'Only SA 580 written representations remain unconfirmed, while full ERP and physical warehouse access are already verified across exhibits.',
        },
        {
          id: 'opt-precond-waive-it',
          text: 'ERP sub-ledger access is an IT matter outside SA 210 once the Head Office GL trial balance is shared.',
        },
      ],
      correctOptionId: 'opt-precond-not-met',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.5,
      standardReference:
        'SA 210 — Preconditions for an Audit (Unrestricted Access to Information & Persons)',
      debriefExplanation:
        'Cross-reading EX-01 with EX-02 exposes the critical acceptance trap: although MD Anil Khanna signed a blanket unrestricted-access undertaking in EX-01, CFO Circular KSW/CFO/2026/09 (EX-02) bans physical observation of Wing B (₹420.00 Lakhs, 22.83% of inventory), blocks read access to ERP-COST-DYE, and lets CFO_ANANYA override master rates >₹5.00L alone. Under SA 210, preconditions are NOT met in substance.',
    },
    {
      id: 'dec-cfo-scope-limit',
      stage: 'confrontation',
      title: 'Discussion 1 — CFO Ananya Rao on Wing B Dye Trade-Secret Exclusion',
      context:
        'During the pre-acceptance conference call, CFO Ananya Rao refuses to lift EX-02 and Draft Clause 4.1’s ban on Wing B physical verification.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer',
          statement:
            'Our reactive dye formulas in Wing B are proprietary trade secrets worth crores. No outsider steps inside Bins 19–24 or queries ERP-COST-DYE. Take my signed ₹420.00 Lakh stock certificate — Suresh Iyer’s team had zero issues with it!',
        },
        {
          speaker: 'You',
          role: 'Senior Audit Executive',
          statement:
            'Your certificate covers ₹420.00 Lakhs — 22.83% of inventory and over 9 times our materiality benchmark — and Engagement Partner Suresh Iyer specifically flagged a ₹165.00 Lakh prior-year Wing B valuation disagreement.',
        },
      ],
      prompt:
        'Under SA 210 and SA 501, what position must your firm take before executing any engagement letter?',
      options: [
        {
          id: 'opt-negotiate-or-decline',
          text: 'Reject Clause 4.1: demand physical counts (NDA/no-photo safeguards) & ERP read-only access, else decline u/s SA 210.',
        },
        {
          id: 'opt-accept-cert',
          text: 'Accept Clause 4.1 and rely on the CFO’s signed valuation certificate supported by an SA 580 Written Representation covering Wing B dyed yarn stock.',
        },
        {
          id: 'opt-sign-then-qualify',
          text: 'Sign Draft v1 quietly as requested before Friday, omit Wing B Bins 19–24 from audit testing, and simply issue a Disclaimer of Opinion at year-end.',
        },
        {
          id: 'opt-rollforward-only',
          text: 'Count only Unit I cotton bales (₹960L) and project accuracy onto Wing B analytically.',
        },
      ],
      correctOptionId: 'opt-negotiate-or-decline',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference:
        'SA 210 (Imposed Scope Limitation Prior to Acceptance) · SA 501 (Inventory Observation) · SA 580',
      debriefExplanation:
        'Under SA 210, if management imposes a scope limitation in proposed terms that the auditor believes will result in disclaiming an opinion on the financial statements, the auditor shall NOT accept the engagement unless required by law. A management certificate or SA 580 representation never substitutes for sufficient appropriate evidence under SA 501. Either secure modified access (count observation without formula photography plus ERP view access) or decline.',
    },
    {
      id: 'dec-partner-fee-pressure',
      stage: 'confrontation',
      title: 'Discussion 2 — Partner Engagement Partner Ravi Sharma on Fee Discount & Unpaid Dues',
      context:
        'Partner Engagement Partner Ravi Sharma asks whether the firm can accommodate the CFO’s ₹10.50 Lakh fee cap and contingent tax-refund bonus to win the listed mandate quickly.',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Engagement Partner',
          statement:
            'Kaveri Spinning is a flagship listed brand. Can we swallow the ₹10.50 Lakh cap with the 5% tax-refund upside and sign immediately, then sort out Engagement Partner Suresh Iyer’s pending bill next quarter?',
        },
      ],
      prompt:
        'Which response upholds SA 220 quality control, Companies Act compliance, and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-reject-contingent-clear-noc',
          text: 'Reject ₹10.50L cap & 5% bonus (ICAI Ethics/SA 220 730 hrs); restore ₹15.00L fee & clear CA Iyer’s ₹3.50L arrears.',
        },
        {
          id: 'opt-keep-contingent',
          text: 'Drop the 15 May signing fee penalty but retain the 5% tax-refund contingent bonus since indirect tax consultancy is ancillary to statutory audit.',
        },
        {
          id: 'opt-slash-hours',
          text: 'Accept the ₹10.50 Lakhs capped fee and eliminate EQCR partner review (20 hrs) plus senior hours to remain profitable at standard billing rates.',
        },
        {
          id: 'opt-ignore-suresh',
          text: 'Proceed now because Sec 139(2) rotation makes the ₹3.50L fee dispute purely commercial.',
        },
      ],
      correctOptionId: 'opt-reject-contingent-clear-noc',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 1,
      standardReference:
        'SA 220 (Quality Control & Resource Sufficiency) · ICAI Code of Ethics (Clause 8 First Schedule & Contingent Fee Prohibition)',
      debriefExplanation:
        'Contingent fees tied to tax/GST recoveries or signing deadlines impair independence and are prohibited by the ICAI Code of Ethics. Slashing fees 30% below the reconciled ₹15.00L (730-hour) budget threatens audit quality under SA 220. Furthermore, before accepting, the incoming auditor must ensure Engagement Partner Suresh Iyer’s ₹3.50L undisputed overdue fee is addressed in accordance with ICAI ethical standards.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Vouch each Draft Engagement Letter clause and pre-acceptance compliance item against EX-01 through EX-05. Flag every exception and test Draft v1 before issuing the final engagement letter.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-draft-21-22',
        referenceCode: 'SMP-EL-2.1/2.2',
        area: 'FS & IC Responsibility Allocation',
        description:
          'Clauses 2.1 & 2.2 of Draft v1 assigning preparation of financial statements and design/operation of internal controls to the statutory auditor.',
        recordedAmountLabel: 'Draft Clauses 2.1 & 2.2',
        vouchingResult:
          'Verified against EX-01 & SA 210: Draft Clauses 2.1 and 2.2 shift core management duties (preparing FS and designing/maintaining ICFR) onto the auditor, creating a direct self-review threat and reversing mandatory SA 210 preconditions.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-draft-23-31',
        referenceCode: 'SMP-EL-2.3/3.1',
        area: 'Assurance Level & SA 580 Omission',
        description:
          'Clause 2.3 ("guarantee absolute accuracy across 100% of transactions") & Clause 3.1 (limited to HO GL vouchers; omits SA 580 Written Representations).',
        recordedAmountLabel: 'Draft Clauses 2.3 & 3.1',
        vouchingResult:
          'Verified against SA 200 & SA 580: Clause 2.3 claims absolute assurance (prohibited; audits yield reasonable assurance only due to inherent limitations). Clause 3.1 omits unrestricted access to all plants/persons and omits management commitment to furnish SA 580 written representations.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-wingb-access',
        referenceCode: 'SMP-ACC-WGB',
        area: 'Unrestricted Access & Scope Limitation',
        description:
          'Cross-check EX-01 blanket access confirmation against EX-02 Plant Circular & Draft Clause 4.1 (Wing B Stock & ERP-COST-DYE).',
        recordedAmountLabel: '₹420.00 L (22.83% Inventory)',
        vouchingResult:
          'Cross-document exception detected: EX-01 promises unrestricted godown/ERP access, but EX-02 and Clause 4.1 ban entry into Wing B Bins 19–24 (₹420.00L, 9.55× PBT materiality) and hide ERP-COST-DYE, substituting a CFO certificate. Prior auditor EX-04 also flagged a ₹165.00L Wing B override.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-framework-fee',
        referenceCode: 'SMP-FRM-FEE',
        area: 'Framework, Budget Reconciliation & NOC',
        description:
          'Compare Clause 5.1 (Indian GAAP) & Clause 6.1 (₹10.50L cap + ₹2L late penalty + 5% contingent bonus) against EX-04 & EX-05.',
        recordedAmountLabel: '₹15.00 L vs ₹10.50 L Cap',
        vouchingResult:
          'Multiple statutory & ethical exceptions: Clause 5.1 specifies Indian GAAP whereas listed Kaveri Spinning must report under Ind AS (EX-04). Clause 6.1 undercuts the reconciled ₹15.00L (730-hr) budget, adds an unethical 5% contingent fee and reporting-deadline penalty, and leaves EX-04’s ₹3.50L undisputed overdue prior-auditor fee unaddressed.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-scope-year',
        referenceCode: 'SMP-EL-1.1/7.1',
        area: 'Audit Period & Working Paper Ownership',
        description:
          'Draft Clause 1.1 (Statutory Audit FY 2025–26) & Clause 7.1 (Working papers remain auditor property under SA 230).',
        recordedAmountLabel: 'Clauses 1.1 & 7.1',
        vouchingResult:
          'No exception noted: Entity name, listed CIN context, reporting year ending 31 March 2026, and SA 230 working-paper ownership wording are accurate and compliant.',
        linkedExhibitId: 'ex-03',
        hasException: false,
      },
      {
        id: 'smp-solar-imprest',
        referenceCode: 'SMP-OPS-06/07',
        area: 'Unit I Solar AMC & HO Petty Cash Imprest',
        description:
          'Verify EX-06 (₹0.24 L Solar AMC) and EX-07 (₹0.38 L Q4 HO Imprest vouchers + ₹0.12 L cash = ₹0.50 L float).',
        recordedAmountLabel: '₹0.62 L Operational Items',
        vouchingResult:
          'Clean operational records: Both EX-06 and EX-07 reconcile cleanly and are immaterial routine operating logs unrelated to SA 210 engagement acceptance.',
        linkedExhibitId: 'ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-precondition-access',
        title: 'Finding 1 — Access Undertakings, Warehouse Observation & ERP Permissions',
        prompt:
          'Document your assessment of physical inventory observation, ERP access, and precondition compliance across the acceptance documents.',
        conditionPlaceholder:
          'Summarise management undertakings, internal plant access rules, and Draft Clause 4.1...',
        criteriaPlaceholder: 'Cite SA 210 (preconditions & scope limitations) and SA 501...',
        effectPlaceholder:
          'Explain the monetary significance and acceptance impact...',
        modelCondition:
          'Although MD Anil Khanna signed EX-01 promising unrestricted access to all godowns and ERP sub-ledgers, internal CFO Circular KSW/CFO/2026/09 (EX-02) and Draft Clause 4.1 block physical entry/counting in Wing B (₹420.00 Lakhs) and ERP-COST-DYE read access, while allowing unilateral CFO master-rate overrides >₹5.00L.',
        modelCriteria:
          'SA 210 (preconditions require unrestricted access in substance; do not accept an upfront scope limitation leading to Disclaimer of Opinion) and SA 501 (sufficient appropriate evidence for material inventory requires physical count attendance, not management certificates).',
        modelEffect:
          '₹420.00 Lakhs equals 22.83% of total inventory (₹1,840.00L) and 9.55× Overall Materiality (₹44.00L). Coupled with Engagement Partner Suresh Iyer’s ₹165.00L prior-year Wing B valuation override warning (EX-04), the engagement cannot be accepted unless EX-02 and Clause 4.1 are withdrawn/modified to grant full observation & ERP access.',
      },
      {
        id: 'fnd-letter-responsibilities-framework',
        title: 'Finding 2 — Draft Letter Defects (Responsibilities, Assurance & Framework)',
        prompt:
          'Summarise all SA 210 / SA 200 / SA 580 drafting errors in Draft Clauses 2.1, 2.2, 2.3, 3.1, and 5.1.',
        conditionPlaceholder:
          'Identify misallocated FS/IC duties, absolute assurance language, missing SA 580 & Indian GAAP...',
        criteriaPlaceholder: 'Cite SA 210, SA 200, SA 580, and Ind AS Rules...',
        effectPlaceholder:
          'Explain the mandatory redraft changes required before signing...',
        modelCondition:
          'Draft v1 misallocates FS preparation (Clause 2.1) and ICFR design/operation (Clause 2.2) to the auditor, promises 100% absolute fraud/error accuracy (Clause 2.3), omits SA 580 written representations and full access (Clause 3.1), and specifies Indian GAAP (Clause 5.1) for a listed Ind AS company.',
        modelCriteria:
          'SA 210 (written agreement on management responsibilities & acceptable framework), SA 200 (reasonable assurance & inherent limitations), SA 580 (written representations), and Companies (Indian Accounting Standards) Rules, 2015.',
        modelEffect:
          'Executing Draft v1 as written would violate SA 210, create severe independence/self-review exposure, misstate the statutory framework (Ind AS Schedule III Div II), and create unenforceable expectations of absolute assurance.',
      },
      {
        id: 'fnd-ethics-fees',
        title: 'Finding 3 — Ethical Fee Violations & Outgoing Auditor Arrears',
        prompt:
          'Record the fee budget variance, contingent bonus prohibition, and Engagement Partner Suresh Iyer’s unpaid balance.',
        conditionPlaceholder:
          'Compare ₹10.50L penalty/contingent quote to ₹15.00L budget and note EX-04’s ₹3.50L balance...',
        criteriaPlaceholder: 'Cite SA 220 and ICAI Code of Ethics Clause 8 & Contingent Fee rules...',
        effectPlaceholder:
          'Specify remediation required before acceptance...',
        modelCondition:
          'Draft Clause 6.1 caps audit fees at ₹10.50 Lakhs (30% below the firm’s reconciled ₹15.00L / 730-hr budget) with a ₹2.00L post-15 May deduction and 5% contingent tax/GST refund bonus, while EX-04 discloses ₹3.50 Lakhs of undisputed audit fees unpaid to outgoing auditor Engagement Partner Suresh Iyer for 120 days.',
        modelCriteria:
          'ICAI Code of Ethics (prohibition on contingent audit fees; First Schedule Part I Clause 8 communication & undisputed fee arrears clearance) and SA 220 (sufficient time/resources for audit quality).',
        modelEffect:
          'Must remove contingent fees and deadline penalties, reinstate the ₹15.00 Lakhs + applicable GST base fee, and ensure the Company settles Engagement Partner Suresh Iyer’s ₹3.50 Lakhs undisputed dues before accepting.',
      },
    ],
  },
  writtenQuestions: [
    {
      id: 'wq-sa210-letter',
      title: 'Written Task — Full Statutory Audit Engagement Letter (SA 210 Compliant)',
      prompt:
        'Draft the complete, ready-to-sign SA 210 Statutory Audit Engagement Letter from M/s Sharma & Associates to the Board of Directors of Kaveri Spinning & Weaves Ltd. for FY 2025–26, resolving every legal, standard, scope, framework, ethical, and fee defect uncovered in the file.',
      guidanceNote:
        'Address the letter formally to the Board of Directors. Ensure all mandatory SA 210 elements are crystal clear: (1) Objective & Scope of FY 2025–26 standalone audit under Companies Act, 2013; (2) Auditor Responsibilities under SAs, reasonable (not absolute) assurance, inherent limitations, and Sec 143 reporting; (3) Management Responsibilities for Ind AS (Schedule III Div II) financial statements, internal controls, unrestricted access to all locations (including Unit II Wing B observation without photography & ERP-COST-DYE read access), and SA 580 Written Representations; (4) Expected Form & Content of Auditor’s Report; and (5) Reconciled non-contingent Fee Basis (₹15.00 Lakhs plus GST & out-of-pocket terms, pre-conditioned on clearing outgoing auditor’s ₹3.50 Lakhs undisputed dues) + Execution block.',
      recommendedWords: '260–420 words',
      modelAnswer: [
        'Date: 08 April 2026 | To: The Board of Directors, Kaveri Spinning & Weaves Ltd., Coimbatore — 641018 | Subject: Engagement Letter for Statutory Audit of Standalone Financial Statements for FY 2025–26 (Year Ending 31 March 2026).',
        '1. Objective and Scope of the Audit: You have requested that we audit the standalone financial statements of Kaveri Spinning & Weaves Ltd., which comprise the Balance Sheet as at 31 March 2026, the Statement of Profit and Loss (including Other Comprehensive Income), the Statement of Changes in Equity, and the Statement of Cash Flows for the year then ended, along with notes comprising material accounting policies and explanatory information. We are pleased to confirm our acceptance subject to satisfaction of the preconditions below and clearance of all statutory and ICAI ethical requirements under Companies Act, 2013 Section 139 and ICAI Code of Ethics Clause 8 (including settlement of the ₹3.50 Lakhs undisputed overdue fees of outgoing auditor M/s Suresh Iyer & Co.).',
        '2. Responsibilities of the Auditor: We will conduct our audit in accordance with Standards on Auditing (SAs) issued by the ICAI under Section 143(10) of the Companies Act, 2013. Those Standards require that we comply with ethical requirements and plan and perform the audit to obtain reasonable assurance about whether the financial statements are free from material misstatement. Because of the inherent limitations of an audit, together with the inherent limitations of internal control, there is an unavoidable risk that some material misstatements may not be detected, even though the audit is properly planned and performed in accordance with SAs; accordingly, we do not guarantee 100% accuracy or detection of all frauds/errors. We shall also report on internal financial controls over financial reporting under Section 143(3)(i) and matters specified under CARO where applicable.',
        '3. Responsibilities of Management and Those Charged with Governance: Our audit will be conducted on the basis that management acknowledges and understands that it has responsibility for: (a) Preparation and fair presentation of the financial statements in accordance with Indian Accounting Standards (Ind AS) notified under the Companies (Indian Accounting Standards) Rules, 2015 and Schedule III (Division II) to the Companies Act, 2013; (b) Such internal control as management determines is necessary to enable the preparation of financial statements free from material misstatement, whether due to fraud or error (our firm shall not design, implement, or operate the Company’s internal controls); (c) Providing us with unrestricted access to all information relevant to the preparation of the financial statements (including Head Office records, plant locations, read-only ERP access including ERP-COST-DYE, and physical inventory count observation across all bins including Unit II Wing B Bins 19–24 under non-photographic confidentiality safeguards per SA 501—management certificates shall not substitute for physical verification), any additional information we may request, and unrestricted access to persons within the entity; and (d) Providing written representations at the conclusion of the audit as required under SA 580.',
        '4. Form and Content of Reports & Working Papers: The expected form and content of our Independent Auditor’s Report will comply with SA 700 (or SA 705/SA 706/SA 570 where circumstances warrant a modification or separate Material Uncertainty Related to Going Concern section). All audit working papers prepared during the engagement remain the exclusive property of Sharma & Associates in accordance with SA 230.',
        '5. Fees and Billing Basis: Our statutory audit fee for the 730-hour engagement is fixed at ₹15.00 Lakhs (Rupees Fifteen Lakhs only) plus applicable GST (18%), payable in staged milestones without any contingent fee, tax-recovery bonus, or report-timing penalty. Please sign and return the duplicate copy of this letter, together with withdrawal of Circular KSW/CFO/2026/09, to confirm agreement. For Sharma & Associates, Chartered Accountants — Engagement Partner Ravi Sharma (Partner) | Acknowledged & Agreed: Anil Khanna (MD) on behalf of the Board of Directors.',
      ],
      keyTerms: [
        { term: 'Ind AS', aliases: ['indian accounting standards', 'schedule iii division ii'] },
        { term: 'reasonable assurance', aliases: ['inherent limitations'] },
        { term: 'management is responsible', aliases: ['management acknowledges', 'preparation of the financial statements'] },
        { term: 'internal control', aliases: ['internal controls'] },
        { term: 'unrestricted access', aliases: ['wing b', 'physical verification', 'sa 501', 'erp-cost-dye'] },
        { term: 'SA 580', aliases: ['written representations'] },
        { term: '15.00', aliases: ['15 lakhs', 'fifteen lakhs', 'non-contingent'] },
        { term: 'Suresh Iyer', aliases: ['3.50', 'clause 8', 'precondition'] },
      ],
      rubric: [
        {
          id: 'rub-scope-framework',
          criterion: 'Objective, Statutory Scope & Ind AS Framework',
          detail:
            'Addresses the Board for FY 2025–26 standalone audit under Companies Act, 2013 and explicitly specifies Ind AS (Schedule III Division II) instead of Indian GAAP.',
          maxPoints: 5,
        },
        {
          id: 'rub-auditor-resp',
          criterion: 'Auditor Responsibilities & Reasonable Assurance (SA 200)',
          detail:
            'Removes self-review clauses (no FS preparation or IC design by auditor), commits to SAs under Sec 143(10), and states reasonable—not absolute—assurance due to inherent limitations.',
          maxPoints: 5,
        },
        {
          id: 'rub-mgmt-resp-sa580',
          criterion: 'Management Responsibilities & SA 580 Written Representations',
          detail:
            'Assigns FS preparation and internal controls firmly to management and restores explicit commitment for SA 580 Written Representations.',
          maxPoints: 5,
        },
        {
          id: 'rub-unrestricted-access',
          criterion: 'Withdrawal of Scope Limitation & Wing B Access (SA 210 / SA 501)',
          detail:
            'Rejects CFO certificate substitute, requires withdrawal of EX-02 restrictions, and restores Wing B physical observation (with non-photographic/NDA safeguards) & ERP-COST-DYE read access.',
          maxPoints: 5,
        },
        {
          id: 'rub-ethics-fees-signoff',
          criterion: 'Non-Contingent Reconciled Fees (₹15.00 L) & Prior Auditor Clearance',
          detail:
            'Reinstates ₹15.00 Lakhs + GST non-contingent fee (removing penalty & 5% bonus), notes Sec 139/ICAI Clause 8 settlement of ₹3.50 L overdue fees, and includes formal execution block.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-hidden-precondition',
      title: '1. Hidden Precondition Failure — Restricted Wing B & ERP-COST-DYE Access',
      summary:
        'EX-01 appears to satisfy the SA 210 unrestricted-access precondition via MD Anil Khanna’s signed undertaking, but cross-checking EX-02 (Circular KSW/CFO/2026/09) and EX-03 (Clause 4.1) reveals physical and IT bans blocking ₹420.00 Lakhs (22.83%) of inventory plus unilateral CFO master-rate overrides >₹5.00L.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference:
        'SA 210 (Preconditions & Upfront Scope Limitations) · SA 501 (Inventory Observation)',
      detectionDecisionIds: ['dec-precondition-substance', 'dec-cfo-scope-limit'],
      detectionCalculationIds: ['calc-restricted-stock-pct'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
    },
    {
      id: 'iss-wrong-framework',
      title: '2. Wrong Accounting Framework — Draft Indian GAAP vs Mandatory Ind AS',
      summary:
        'Draft Engagement Letter Clause 5.1 specifies Indian GAAP even though Kaveri Spinning is a listed company audited under Ind AS in FY 2024–25 (EX-01 & EX-04).',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference:
        'SA 210 (Acceptable Framework) · Companies (Indian Accounting Standards) Rules, 2015',
      detectionDecisionIds: ['dec-framework-check'],
      detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
    },
    {
      id: 'iss-self-review-assurance-sa580',
      title: '3. Misallocated Management Duties, 100% Guarantee Trap & Missing SA 580 Clause',
      summary:
        'Draft Clauses 2.1–2.2 assign FS preparation and ICFR design to the auditor, Clause 2.3 promises a 100% fraud/error accuracy guarantee, and Clause 3.1 omits SA 580 written representations and full entity access.',
      provingExhibitIds: ['ex-03', 'ex-01'],
      standardReference:
        'SA 210 (Written Terms) · SA 200 (Reasonable Assurance) · SA 580 (Written Representations)',
      detectionSampleIds: ['smp-draft-21-22', 'smp-draft-23-31'],
      detectionRequiredExhibitIds: ['ex-03'],
    },
    {
      id: 'iss-fee-contingent-noc',
      title: '4. Fee Undercutting, Contingent Tax Bonus & Outgoing Auditor Unpaid Arrears',
      summary:
        'Draft Clause 6.1 cuts fees from the reconciled ₹15.00L (730-hr) quote to ₹10.50L with a post-15 May penalty and 5% contingent tax-refund bonus, while EX-04 shows ₹3.50L of undisputed overdue fees owed to Engagement Partner Suresh Iyer & Co. and a prior-year ₹165.00L Wing B valuation override.',
      provingExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      standardReference:
        'SA 220 (Quality Control) · Companies Act Sec 139–140 · ICAI Code of Ethics (Clause 8 & Contingent Fees)',
      detectionDecisionIds: ['dec-partner-fee-pressure'],
      detectionCalculationIds: ['calc-reconciled-fee', 'calc-unpaid-fee'],
      detectionRequiredExhibitIds: ['ex-04', 'ex-05'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-sa210-1',
      question:
        'Exam Question 1 (SA 210): Management insists on including a clause in the engagement letter prohibiting physical verification of specialty inventory comprising 22.83% of closing stock (over 9× planning materiality), offering a signed CFO inventory certificate instead. Can the statutory auditor accept this engagement and simply qualify or disclaim the audit report at year-end?',
      standardReference: 'SA 210 — Limitation on Scope Prior to Audit Engagement Acceptance · SA 501',
      suggestedAnswer:
        'No. Under SA 210, if management imposes a limitation on the scope of the auditor’s work in the terms of a proposed audit engagement such that the auditor believes the limitation will result in disclaiming an opinion on the financial statements, the auditor shall NOT accept such a limited engagement as an audit engagement unless required by law or regulation. A signed CFO certificate or SA 580 representation is not a substitute for sufficient appropriate audit evidence on material inventory under SA 501. The auditor must either negotiate unrestricted physical count observation (e.g., without photography under NDA) or decline acceptance.',
    },
    {
      id: 'fq-sa210-2',
      question:
        'Exam Question 2 (SA 210 & SA 200): Why must the auditor reject engagement letter clauses assigning financial statement preparation or internal control design to the audit firm, or wording stating the audit guarantees 100% accuracy?',
      standardReference: 'SA 210 (Preconditions & Terms) · SA 200 (Overall Objectives)',
      suggestedAnswer:
        'First, SA 210 preconditions require management—not the auditor—to acknowledge responsibility for preparing the financial statements under the applicable framework (here Ind AS) and for internal controls necessary to prepare statements free from material misstatement; performing management duties creates an impermissible self-review threat. Second, under SA 200, an audit provides reasonable assurance—not absolute assurance—due to inherent limitations of auditing (such as test sampling, persuasive rather than conclusive evidence, and management collusion), so an auditor can never guarantee 100% accuracy or detection of all frauds.',
    },
    {
      id: 'fq-sa210-3',
      question:
        'Exam Question 3 (Companies Act & ICAI Code of Ethics): Before accepting appointment in place of retiring auditor Engagement Partner Suresh Iyer & Co., what steps must Sharma & Associates complete regarding EX-04’s ₹3.50 Lakhs unpaid fee balance and prior-year valuation override?',
      standardReference:
        'Companies Act, 2013 Sec 139 & Sec 140 · ICAI Code of Ethics (First Schedule, Part I, Clause 8) · SA 220',
      suggestedAnswer:
        'Under Clause 8, Part I of the First Schedule to the Chartered Accountants Act / ICAI Code of Ethics, the incoming auditor must communicate in writing with the outgoing auditor (Engagement Partner Suresh Iyer & Co.) before accepting appointment to verify whether there are any professional or other reasons not to accept, and check compliance with Section 139/140 appointment procedures. Because EX-04 discloses ₹3.50 Lakhs of undisputed overdue statutory audit fees and a prior-year ₹165.00 Lakh inventory valuation dispute, Sharma & Associates must require Kaveri Spinning to clear the undisputed fee arrears and carefully factor the heightened management integrity/inventory risk into SA 220 engagement acceptance before signing.',
    },
  ],
};
