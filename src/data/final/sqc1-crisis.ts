import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SQC 1 — The Peer Review Crisis (48-Hour Quality Control Manual Overhaul)
 * Case ID: sqc1-crisis | ClientId: ca-final-sqc1-crisis
 * Route: /audit-lab/ca-final-sqc1-crisis
 *
 * Designed for 30-40 minutes of realistic CA Final Quality Control policy & engagement diagnosis.
 * Mandatory regulatory accuracy: SQC 1 remains fully in force in India because ICAI deferred
 * SQM 1 and SQM 2 on 31 March 2026 until further notice.
 * All firms, clients, partners, and staff are strictly fictional.
 * All client fees (₹320.00 L existing / ₹420.00 L expanded), gifts (₹3.24 L), declarations (10 staff),
 * and monitoring assignments reconcile across exhibits.
 * Uncertain paragraph numbers and thresholds are marked "VERIFY".
 */
export const SQC1_CRISIS_CASE: FinalCaseDefinition = {
  id: 'sqc1-crisis',
  clientId: 'ca-final-sqc1-crisis',
  caseCode: 'FINAL-B2B · SQC 1 Policy Builder',
  title: 'SQC 1 — The Peer Review Crisis (Quality Control Overhaul)',
  subtitle:
    'Linking All Six SQC 1 Quality Control Elements to Live Firm Engagements: Ethics, Acceptance, HR Competency, EQCR Hold & Monitoring Independence',
  auditType: 'Firm-Wide SQC 1 System of Quality Control Overhaul & Peer Review Readiness',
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
    clientName: 'Kulkarni, Patwardhan & Associates, Chartered Accountants (4-Partner Firm)',
    entityProfile: 'Mid-Sized Statutory Audit Firm · 3 Listed Entities, 1 ₹450 Cr Bank Branch & 4 Corporate Clients',
    roleTitle: 'External Quality Control Advisor & Peer Review Readiness Lead',
    reportingPeriod: 'Emergency 48-Hour Pre-Peer Review Overhaul (FY 2025–26)',
    applicableStandards: [
      'SQC 1 — Quality Control for Firms (STILL IN FORCE: ICAI deferred SQM 1 and SQM 2 on 31 March 2026 until further notice)',
      'SQC 1 Six Elements: Leadership & Ethics (¶12–14), Acceptance & Continuance (¶16–21), Human Resources (¶22–27), Engagement Performance & EQCR (¶30–38 / ¶60–71), and Monitoring (¶86–92)',
      'SA 220 — Quality Control for an Audit of Financial Statements',
      'ICAI Code of Ethics (Revised) — Independence, Gifts/Hospitality, Financial Interests & Listed-Entity Fee Dependency (> 15% over 2 consecutive years)',
    ],
    background: [
      'Kulkarni, Patwardhan & Associates, Chartered Accountants (4 Partners, 2 Qualified Managers, 4 Audit Seniors/Articles; current assurance billing ₹320.00 Lakhs across 8 clients) faces an emergency ICAI Peer Review inspection in 48 hours following prior quality-control observations.',
      'To prepare, Managing Partner Engagement Partner Deepak Kulkarni and Head of Quality Control Engagement Partner Arvind Patwardhan drafted a rushed Quality Control Manual (v2.0) and are simultaneously debating whether to accept a ₹100.00 Lakh (₹1.00 Crore) prospective listed audit client (Zenith Infrastructure & Commodities Ltd.) to boost firm cash flows.',
      'Policies cannot be evaluated in a vacuum—every clause has direct consequences on live engagements. You must audit the firm’s Draft QC Manual v2.0 against its live client fee register, gift register, annual independence declarations, staff competency matrix, and predecessor auditor correspondence, uncover every SQC 1 breach, resist Partner pushback, and draft compliant Quality Control Manual clauses across all six SQC 1 elements.',
    ],
    objectives: [
      'Inspect all 8 exhibits (EX-01 through EX-08), confirm SQC 1’s binding legal status following ICAI’s 31 March 2026 announcement, and separate relevant quality-control records from routine office admin files.',
      'Quantify listed-entity fee dependency, prospective client revenue concentration, non-trivial gifts, independence declaration compliance, and cyclical monitoring conflicts; record structured Condition / Criteria / Effect findings.',
      'Resolve two rounds of Partner pushback during Confrontation, then draft comprehensive, enforceable SQC 1 Quality Control Manual clauses covering all six mandatory elements.',
    ],
    financialSnapshot: [
      {
        label: 'Existing Firm Billing',
        value: '₹320.00 L',
        sublabel: '8 active audit clients (3 Listed + 1 ₹450 Cr Bank)',
      },
      {
        label: 'Prospective Client Fee',
        value: '₹100.00 L',
        sublabel: 'CL-09 Zenith Infrastructure (if accepted: ₹420 L)',
      },
      {
        label: 'Assurance Personnel',
        value: '10 Staff',
        sublabel: '4 Partners · 2 Qualified Managers · 4 Seniors/Articles',
      },
      {
        label: 'Active ICAI Standard',
        value: 'SQC 1',
        sublabel: 'SQM 1 & SQM 2 deferred on 31 Mar 2026',
      },
    ],
    partnerMemo:
      'Advisor Brief: Do not judge any policy clause merely by how strict its wording sounds on paper. Always cross-check every Draft QC Manual clause against actual partner allocations, client roles, gift logs, and independence filings before approving the manual.',
  },
  exhibits: [
    {
      id: 'ex-01-firm-manual',
      kind: 'document',
      code: 'EX-01',
      title: 'Firm Governance Structure, ICAI Status Update & Draft Quality Control Manual v2.0',
      category: 'Firm Structure & Manual',
      date: '04 Apr 2026',
      issuer: 'Managing Partner’s Office — Kulkarni, Patwardhan & Associates',
      referenceNo: 'KPA/QC-MAN/DRAFT-V2/2026',
      summary:
        'Partner hierarchy, confirmation of ICAI’s 31 March 2026 SQM deferral, and verbatim extracts of the firm’s Draft Quality Control Manual v2.0 across all six SQC 1 elements.',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the active regulatory status of SQC 1 (SQM 1 & SQM 2 deferred 31 March 2026) and reveals flawed draft policies across Leadership, Ethics, Acceptance, HR, EQCR, and Draft Clause 6.2 (which looks strict on paper until cross-checked against EX-02 & EX-05!).',
      sections: [
        {
          heading: '1. Firm Structure & Active Regulatory Framework',
          paragraphs: [
            'Partners (4): Engagement Partner Deepak Kulkarni (Managing Partner), Engagement Partner Arvind Patwardhan (Head of Quality Control & Senior Audit Partner), Engagement Partner Sunita Deshpande (Assurance Partner), and Engagement Partner Rajeshwari Nair (Audit Partner). Supported by 2 Qualified Managers (Engagement Partner Vivek Joshi, Engagement Partner Pooja Verma) and 4 Audit Seniors/Articles (10 assurance professionals total).',
            'ICAI Regulatory Status Note (31 March 2026): On 31 March 2026, ICAI formally deferred the effective date of SQM 1 and SQM 2 until further notice. Accordingly, SQC 1 remains the sole binding firm-level quality control standard in force in India.',
          ],
        },
        {
          heading: '2. Extracts from Draft Quality Control Manual v2.0 (Pending Adoption)',
          paragraphs: [
            '• Clause 1.1 (Leadership & Compensation): Partner annual profit-sharing bonuses shall be weighted 80% on net fee growth/new client origination and 20% on technical compliance. Minor gift or ethical lapses by partners shall be addressed via confidential verbal counseling by the Managing Partner.',
            '• Clause 2.2 (Ethics & Annual Declarations): Annual written independence confirmations shall be collected from staff on a best-efforts basis; hospitality and client gifts of "customary celebratory value" accepted after signing an audit report are permissible.',
            '• Clause 3.1 (Client Acceptance Override): Where a prospective client offers annual fees exceeding ₹75.00 Lakhs, the Managing Partner may override adverse integrity or predecessor-auditor resignation flags by charging a risk-adjusted fee premium.',
            '• Clause 4.1 (HR & Busy-Season Staffing): During April–May busy season, 1st-year article assistants may be deployed as branch fieldwork in-charge on bank audits without qualified manager allocation, subject to partner final signature.',
            '• Clause 5.3 (EQCR Timing Window): For listed-entity audits facing stock-exchange filing deadlines, the audit report may be dated and released first, provided EQCR sign-off is completed within a 7-day post-release grace period.',
            '• Clause 6.2 (Cyclical Post-Audit Monitoring — Strict Partner-Only Control): To eliminate any dilution of inspection rigor to junior staff, 100% of the firm’s cyclical post-audit monitoring inspections (covering at least one completed engagement per Engagement Partner every 3 years) shall be personally conducted and signed off exclusively by the Head of Quality Control (Engagement Partner Arvind Patwardhan, FCA), with no delegation to other partners or external reviewers.',
          ],
        },
      ],
    },
    {
      id: 'ex-02-client-fees',
      kind: 'table',
      code: 'EX-02',
      title: 'FY 2025–26 Client Portfolio, Annual Audit Fees & Prospective Mandate Pipeline',
      category: 'Client List & Fees',
      date: '04 Apr 2026',
      summary:
        'Complete list of all 8 active audit clients (₹320.00 Lakhs total fees) plus prospective client CL-09 (₹100.00 Lakhs), showing entity type, Engagement Partner, EQCR Reviewer, and fee share.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves (1) CL-01 fee dependency at 21.25% (₹68 L / ₹320 L > 15% listed threshold); (2) CL-09 prospective fee at ₹100 L (23.81% of ₹420 L expanded revenue) despite predecessor fraud resignation; and (3) Engagement Partner Arvind Patwardhan’s exact roles as EP on CL-02 and EQCR on CL-01 & CL-03 (exposing the Clause 6.2 monitoring independence breach when cross-checked with EX-01 & EX-05!).',
      unitNote:
        'Ref: KPA/FIN/CLIENT-FEES-26 · All fees in ₹ Lakhs · Existing 8 Active Clients = ₹320.00 Lakhs (₹3.20 Cr)',
      columns: [
        { key: 'clientCode', label: 'Code', type: 'text', align: 'left' },
        { key: 'clientName', label: 'Client Name', type: 'text', align: 'left' },
        { key: 'entityType', label: 'Type', type: 'text', align: 'left', filterable: true },
        { key: 'ep', label: 'Engagement Partner', type: 'text', align: 'left', filterable: true },
        { key: 'eqcr', label: 'Assigned EQCR', type: 'text', align: 'left', filterable: true },
        { key: 'feeLakhs', label: 'Annual Fee (₹ L)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Status / Risk Note', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        { clientCode: 'CL-01', clientName: 'Vindhya Power Grids Ltd.', entityType: 'Listed Entity', ep: 'Engagement Partner Deepak Kulkarni', eqcr: 'Engagement Partner Arvind Patwardhan', feeLakhs: 68.0, status: 'Active (3rd consecutive yr >15% fee share)' },
        { clientCode: 'CL-02', clientName: 'Sahyadri Steel Tubes Ltd.', entityType: 'Listed Entity', ep: 'Engagement Partner Arvind Patwardhan', eqcr: 'Engagement Partner Sunita Deshpande', feeLakhs: 42.0, status: 'Active (See Gift Register EX-03)' },
        { clientCode: 'CL-03', clientName: 'Deccan Auto Forgings Ltd.', entityType: 'Listed Entity', ep: 'Engagement Partner Rajeshwari Nair', eqcr: 'Engagement Partner Arvind Patwardhan', feeLakhs: 50.0, status: 'Active (Prior cycle released pre-EQCR)' },
        { clientCode: 'CL-04', clientName: 'Godavari Commercial Bank (₹450 Cr Branch)', entityType: 'Bank Branch', ep: 'Engagement Partner Deepak Kulkarni', eqcr: 'N/A', feeLakhs: 36.0, status: 'Active (High Risk Banking Audit)' },
        { clientCode: 'CL-05', clientName: 'Malwa Agro Chemicals Ltd.', entityType: 'Unlisted Public', ep: 'Engagement Partner Sunita Deshpande', eqcr: 'N/A', feeLakhs: 34.0, status: 'Active (Clean)' },
        { clientCode: 'CL-06', clientName: 'Konkan Cold Logistics Pvt. Ltd.', entityType: 'Private Co.', ep: 'Engagement Partner Rajeshwari Nair', eqcr: 'N/A', feeLakhs: 32.0, status: 'Active (Clean)' },
        { clientCode: 'CL-07', clientName: 'Tapi Precision Valves Pvt. Ltd.', entityType: 'Private Co.', ep: 'Engagement Partner Deepak Kulkarni', eqcr: 'N/A', feeLakhs: 30.0, status: 'Active (Clean)' },
        { clientCode: 'CL-08', clientName: 'Pravara Medical Devices Pvt. Ltd.', entityType: 'Private Co.', ep: 'Engagement Partner Sunita Deshpande', eqcr: 'N/A', feeLakhs: 28.0, status: 'Active (See EX-04 Staff Declaration)' },
        { clientCode: 'CL-09', clientName: 'Zenith Infrastructure & Commodities Ltd.', entityType: 'Prospective Listed', ep: 'Proposed: Engagement Partner Deepak Kulkarni', eqcr: 'TBD', feeLakhs: 100.0, status: 'Prospective (Prior Auditor Resigned — EX-06)' },
      ],
      footnote:
        'Reconciliation: Active Clients CL-01 to CL-08 = 68 + 42 + 50 + 36 + 34 + 32 + 30 + 28 = ₹320.00 Lakhs. Expanded Total if Prospective CL-09 (₹100.00 L) is accepted = ₹420.00 Lakhs.',
    },
    {
      id: 'ex-03-gift-register',
      kind: 'table',
      code: 'EX-03',
      title: 'Firm Gift, Hospitality & Inducement Register (FY 2025–26)',
      category: 'Gift Register',
      date: '04 Apr 2026',
      summary:
        'Log of all 5 client gifts and hospitality items reported during FY 2025–26 totaling ₹3.24 Lakhs, showing recipient, client, value, timing, and management action.',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes two severe non-trivial gift/inducement breaches totaling ₹3.15 Lakhs: Engagement Partner Arvind Patwardhan’s unreturned ₹2.80 L luxury watch from continuing listed client CL-02 (met only with private verbal counseling) and Engagement Partner Deepak Kulkarni’s ₹0.35 L resort retreat from prospective fraud-tainted client CL-09.',
      unitNote:
        'Ref: KPA/ETHICS/GIFT-REG/25-26 · All values in ₹ Lakhs · Total Logged = ₹3.24 Lakhs',
      columns: [
        { key: 'giftId', label: 'Ref #', type: 'text', align: 'left' },
        { key: 'date', label: 'Date', type: 'date', align: 'left' },
        { key: 'clientCode', label: 'Client', type: 'text', align: 'left', filterable: true },
        { key: 'recipient', label: 'Recipient', type: 'text', align: 'left', filterable: true },
        { key: 'item', label: 'Gift / Hospitality Description', type: 'text', align: 'left' },
        { key: 'valueLakhs', label: 'Value (₹ L)', type: 'currency', align: 'right' },
        { key: 'disposition', label: 'Status / Action Taken', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        { giftId: 'GFT-01', date: '2025-05-26', clientCode: 'CL-02', recipient: 'Engagement Partner Arvind Patwardhan (EP)', item: 'Swiss Luxury Chronograph Watch gifted by CL-02 MD 2 days after signing FY24-25 report', valueLakhs: 2.8, disposition: 'Retained (MP gave private verbal caution only)' },
        { giftId: 'GFT-02', date: '2025-10-20', clientCode: 'CL-01', recipient: 'Audit Team (4 staff)', item: 'Customary Diwali dry-fruit hampers distributed to all vendors', valueLakhs: 0.04, disposition: 'Trivial / Routine' },
        { giftId: 'GFT-03', date: '2026-03-14', clientCode: 'CL-09', recipient: 'Engagement Partner Deepak Kulkarni (MP)', item: '5-Star Hill-Station Resort Weekend "Proposal Retreat" for family during CL-09 fee talks', valueLakhs: 0.35, disposition: 'Accepted (Not reimbursed)' },
        { giftId: 'GFT-04', date: '2026-03-31', clientCode: 'CL-05', recipient: 'Audit Team (2 staff)', item: 'Factory canteen working lunch during physical inventory count', valueLakhs: 0.03, disposition: 'Trivial / Routine' },
        { giftId: 'GFT-05', date: '2026-01-05', clientCode: 'CL-06', recipient: 'Audit Team', item: 'Branded New Year desk calendars & notebooks', valueLakhs: 0.02, disposition: 'Trivial / Routine' },
      ],
      footnote:
        'Total Logged Value = 2.80 + 0.04 + 0.35 + 0.03 + 0.02 = ₹3.24 Lakhs (Non-trivial inducement gifts GFT-01 + GFT-03 = ₹3.15 Lakhs).',
    },
    {
      id: 'ex-04-independence-log',
      kind: 'table',
      code: 'EX-04',
      title: 'Annual Written Independence Declarations Register (FY 2025–26 — All 10 Assurance Professionals)',
      category: 'Independence Declarations',
      date: '04 Apr 2026',
      summary:
        'Firm-wide compliance tracker for mandatory SQC 1 annual written independence confirmations covering all 4 Partners, 2 Managers, and 4 Audit Seniors/Articles.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves only 8 of 10 professionals (80.0%) filed annual written independence declarations: Head of QC Engagement Partner Arvind Patwardhan is 180 days overdue (hiding his ₹2.80 L watch from CL-02), and Audit Senior Neha Kulkarni failed to sign while her spouse holds ₹1.50 L of equity shares in her assigned audit client CL-08!',
      unitNote:
        'Ref: KPA/ETHICS/INDEP-2026 · Total Assurance Professionals = 10 · Required Completion = 100%',
      columns: [
        { key: 'empId', label: 'ID', type: 'text', align: 'left' },
        { key: 'name', label: 'Name', type: 'text', align: 'left' },
        { key: 'role', label: 'Role', type: 'text', align: 'left', filterable: true },
        { key: 'filedStatus', label: 'FY 25–26 Filing', type: 'text', align: 'left', filterable: true },
        { key: 'filedDate', label: 'Date Signed', type: 'text', align: 'left' },
        { key: 'exceptionNote', label: 'Independence & Conflict Verification Note', type: 'text', align: 'left' },
      ],
      rows: [
        { empId: 'P-01', name: 'Engagement Partner Deepak Kulkarni', role: 'Managing Partner', filedStatus: 'Filed', filedDate: '2025-04-12', exceptionNote: 'Signed before Mar 2026 CL-09 resort retreat (EX-03 GFT-03 not updated).' },
        { empId: 'P-02', name: 'Engagement Partner Arvind Patwardhan', role: 'Head of QC / Partner', filedStatus: 'MISSING', filedDate: 'Overdue 180 days', exceptionNote: 'Did NOT file FY 25–26 declaration; accepted ₹2.80 L luxury watch from CL-02.' },
        { empId: 'P-03', name: 'Engagement Partner Sunita Deshpande', role: 'Assurance Partner', filedStatus: 'Filed', filedDate: '2025-04-10', exceptionNote: 'Clean — zero direct/indirect financial interests.' },
        { empId: 'P-04', name: 'Engagement Partner Rajeshwari Nair', role: 'Audit Partner', filedStatus: 'Filed', filedDate: '2025-04-11', exceptionNote: 'Clean — zero direct/indirect financial interests.' },
        { empId: 'M-01', name: 'Engagement Partner Vivek Joshi', role: 'Audit Manager', filedStatus: 'Filed', filedDate: '2025-04-09', exceptionNote: 'Clean.' },
        { empId: 'M-02', name: 'Engagement Partner Pooja Verma', role: 'Audit Manager', filedStatus: 'Filed', filedDate: '2025-04-10', exceptionNote: 'Clean.' },
        { empId: 'S-01', name: 'Neha Kulkarni', role: 'Audit Senior', filedStatus: 'MISSING', filedDate: 'Overdue 150 days', exceptionNote: 'Assigned to CL-08 (Pravara Medical); HR check shows spouse holds ₹1.50 L equity shares in CL-08 since Nov 2025.' },
        { empId: 'S-02', name: 'Aakash Bhosale', role: 'Audit Senior', filedStatus: 'Filed', filedDate: '2025-04-14', exceptionNote: 'Clean.' },
        { empId: 'A-01', name: 'Riya Deshmukh', role: '1st-Yr Article', filedStatus: 'Filed', filedDate: '2025-04-15', exceptionNote: 'Clean.' },
        { empId: 'A-02', name: 'Tanmay Gokhale', role: '1st-Yr Article', filedStatus: 'Filed', filedDate: '2025-04-15', exceptionNote: 'Clean.' },
      ],
      footnote:
        'Filing Summary: 8 Filed / 10 Total Assurance Professionals = 80.0% completion rate (2 overdue/conflicted personnel remain active on live audit teams).',
    },
    {
      id: 'ex-05-staff-monitoring',
      kind: 'table',
      code: 'EX-05',
      title: 'Staff Competency Matrix, Live Assignments & Draft Clause 6.2 Cyclical Monitoring Schedule',
      category: 'Staff Skills & Monitoring',
      date: '04 Apr 2026',
      summary:
        'Combined HR skills/allocation register for live high-risk engagements and the FY 2025–26 Cyclical Post-Audit Monitoring Inspection Schedule generated under Draft Clause 6.2.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-05 against EX-01 & EX-02 proves two major findings: (1) High-risk ₹450 Cr bank audit CL-04 was staffed with two untrained 1st-yr articles (0 bank audits) while banking-specialist Manager Engagement Partner Vivek Joshi was left off the team; (2) Hidden Twist: Draft Clause 6.2 assigns Engagement Partner Arvind Patwardhan to monitor 4 completed audits (CL-01, CL-02, CL-03, CL-05), meaning 3 of the 4 inspections violate SQC 1 monitoring independence because he was EP on CL-02 and EQCR on CL-01 & CL-03!',
      unitNote:
        'Ref: KPA/HR-MON/2026 · Cross-check Panel B Scheduled Monitoring Inspector against Partner/EQCR roles in EX-02',
      columns: [
        { key: 'section', label: 'Schedule', type: 'text', align: 'left', filterable: true },
        { key: 'ref', label: 'Person / Client', type: 'text', align: 'left' },
        { key: 'credentials', label: 'Competency / Audit Scope', type: 'text', align: 'left' },
        { key: 'bankOrRole', label: 'Prior Bank Audits / Role', type: 'text', align: 'left', filterable: true },
        { key: 'assignedTo', label: 'Current Allocation / Assigned Monitor', type: 'text', align: 'left' },
      ],
      rows: [
        { section: 'A. HR Skills', ref: 'Engagement Partner Vivek Joshi (Manager)', credentials: 'ACA (6 yrs PQE), DISA & RBI IRAC Certified', bankOrRole: '8 Bank Audits', assignedTo: 'Assigned ONLY to CL-05 & CL-06 (NOT assigned to CL-04 Bank!)' },
        { section: 'A. HR Skills', ref: 'Engagement Partner Pooja Verma (Manager)', credentials: 'ACA (5 yrs PQE), Ind AS Listed Specialist', bankOrRole: '1 Bank Audit', assignedTo: 'Assigned to CL-01 & CL-03 (Listed audits)' },
        { section: 'A. HR Skills', ref: 'Riya Deshmukh (1st-Yr Article)', credentials: 'CA Inter (5 mos articleship), Zero RBI IRAC Training', bankOrRole: '0 Bank Audits', assignedTo: 'Deployed as Field In-Charge on CL-04 (₹450 Cr Bank Branch)' },
        { section: 'A. HR Skills', ref: 'Tanmay Gokhale (1st-Yr Article)', credentials: 'CA Inter (3 mos articleship), Zero RBI IRAC Training', bankOrRole: '0 Bank Audits', assignedTo: 'Deployed as Field Assistant on CL-04 (₹450 Cr Bank Branch)' },
        { section: 'B. Monitoring', ref: 'CL-01 (Vindhya Power — Listed)', credentials: 'Cyclical Post-Audit Inspection (EP: Engagement Partner Deepak Kulkarni)', bankOrRole: 'Completed Audit', assignedTo: 'Scheduled Monitor (per Clause 6.2): Engagement Partner Arvind Patwardhan' },
        { section: 'B. Monitoring', ref: 'CL-02 (Sahyadri Steel — Listed)', credentials: 'Cyclical Post-Audit Inspection (EP: Engagement Partner Arvind Patwardhan)', bankOrRole: 'Completed Audit', assignedTo: 'Scheduled Monitor (per Clause 6.2): Engagement Partner Arvind Patwardhan' },
        { section: 'B. Monitoring', ref: 'CL-03 (Deccan Auto — Listed)', credentials: 'Cyclical Post-Audit Inspection (EP: Engagement Partner Rajeshwari Nair)', bankOrRole: 'Completed Audit', assignedTo: 'Scheduled Monitor (per Clause 6.2): Engagement Partner Arvind Patwardhan' },
        { section: 'B. Monitoring', ref: 'CL-05 (Malwa Agro — Unlisted)', credentials: 'Cyclical Post-Audit Inspection (EP: Engagement Partner Sunita Deshpande)', bankOrRole: 'Completed Audit', assignedTo: 'Scheduled Monitor (per Clause 6.2): Engagement Partner Arvind Patwardhan' },
      ],
      footnote:
        'Note: Under Draft Clause 6.2 (EX-01), all 4 cyclical monitoring inspections (CL-01, CL-02, CL-03, CL-05) are assigned exclusively to Engagement Partner Arvind Patwardhan.',
    },
    {
      id: 'ex-06-partner-email',
      kind: 'email',
      code: 'EX-06',
      title: 'Emergency Partner Email Thread & Predecessor Auditor Resignation Disclosure (CL-09)',
      category: 'Acceptance & Crisis',
      date: '05 Apr 2026',
      subject: 'URGENT: 48-Hr Peer Review Prep, CL-09 ₹1 Cr Proposal & Predecessor Auditor Reply',
      summary:
        'Contains outgoing auditor Mehta & Verma’s written resignation notice citing unresolvable management fraud at CL-09, plus Managing Partner Engagement Partner Deepak Kulkarni’s arguments to accept CL-09 anyway.',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides direct written evidence from the predecessor auditor of unresolvable management fraud and book-access denial at prospective client CL-09, proving why accepting CL-09’s ₹100.00 L fee breaches SQC 1 Client Acceptance (¶16–21).',
      thread: [
        {
          id: 'msg-prev-aud',
          from: 'Engagement Partner Harish Mehta (Mehta & Verma, CAs) <hmehta@mehtaverma.in>',
          to: 'Engagement Partner Deepak Kulkarni <deepak@kpaca.in>',
          timestamp: '03 Apr 2026, 16:20 IST',
          body: [
            'Dear Engagement Partner Deepak,',
            'In response to your professional inquiry regarding Zenith Infrastructure & Commodities Ltd. (CL-09), please be formally informed that our firm resigned as statutory auditors on 18 March 2026 due to unresolvable management fraud, ₹85 Crore of circular fictitious vendor billing, and deliberate refusal by promoters to grant access to core ERP ledgers and bank statements.',
            'We have filed ADT-3 stating these exact reasons and advise extreme caution regarding management integrity.',
          ],
        },
        {
          id: 'msg-mp',
          from: 'Engagement Partner Deepak Kulkarni <deepak@kpaca.in>',
          to: 'All Partners <partners@kpaca.in>; Quality Control Advisor <advisor@qc-panel.in>',
          timestamp: '05 Apr 2026, 09:45 IST',
          body: [
            'Partners,',
            'After last quarter’s civil settlement, our firm urgently needs the ₹1.00 Crore fee from Zenith Infrastructure (CL-09). Under Draft Clause 3.1, I intend to accept CL-09 with a 3× risk fee premium and deploy extra forensic checks.',
            'Also, let’s confirm whether SQC 1 even applies anymore post-1 April 2026, and let’s keep Draft Clause 6.2 (Engagement Partner Arvind personally inspecting 100% of cyclical files) because it looks super strict to the Peer Reviewer!',
          ],
        },
      ],
    },
    {
      id: 'ex-07-parking-email',
      kind: 'email',
      code: 'EX-07',
      title: 'Building Admin Circular: Basement Parking Passes & Biometric Gate Upgrade',
      category: 'Office Admin',
      date: '22 Mar 2026',
      subject: 'Updated RFID Parking Stickers for Commercial Tower B',
      summary:
        'Routine building management email announcing updated basement car parking stickers and visitor entry passes.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: routine office premises administration with zero relevance to SQC 1 quality control or engagement compliance.',
      thread: [
        {
          id: 'msg-park',
          from: 'Tower B Facility Desk <facilities@towerb.in>',
          to: 'All Tenants <tenants@towerb.in>',
          timestamp: '22 Mar 2026, 11:00 IST',
          body: [
            'Please collect updated 2026 RFID car parking stickers from the basement security cabin before 15 April 2026.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-library-invoice',
      kind: 'document',
      code: 'EX-08',
      title: 'Annual Tax & Accounting Journal Library Subscription Renewal Invoice',
      category: 'Library Admin',
      date: '01 Apr 2026',
      issuer: 'National Accounting Publications Pvt. Ltd.',
      referenceNo: 'NAP/SUB/2026/4418',
      summary:
        'Routine annual subscription invoice (₹0.45 Lakhs) for statutory audit reference volumes, Ind AS compendiums, and tax journals.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: normal firm reference library renewal showing no quality control failure.',
      sections: [
        {
          heading: 'Subscription Renewal Details',
          paragraphs: [
            'Renewed online access and print volumes for Ind AS Compendium, Companies Act Commentary, and Direct/Indirect Tax Reporter for FY 2026–27 (₹0.45 Lakhs paid via NEFT).',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-cl01-fee-pct',
      stage: 'risk-materiality',
      title: 'Listed Client Fee Dependency — CL-01 Share of Existing Firm Revenue',
      prompt:
        'From EX-02, compute Vindhya Power Grids Ltd.’s (CL-01, ₹68.00 Lakhs) percentage share of the firm’s existing ₹320.00 Lakhs annual assurance revenue to test against the ICAI Code of Ethics 15% listed-entity fee-dependency threshold.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 21.25)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 21.25,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-client-fees'],
      solutionSteps:
        'CL-01 Annual Fee (₹68.00 L) ÷ Existing Total Firm Fees (₹320.00 L) × 100 = 21.25%. Because this exceeds 15% for 3 consecutive years on a listed entity (EX-02), ICAI Code of Ethics mandates TCWG disclosure and an external/independent pre-issuance or post-issuance review safeguard.',
    },
    {
      id: 'calc-cl09-fee-pct',
      stage: 'testing',
      title: 'Prospective Client CL-09 Share of Expanded Firm Revenue',
      prompt:
        'If prospective client Zenith Infrastructure & Commodities Ltd. (CL-09, ₹100.00 Lakhs) were accepted alongside the existing ₹320.00 Lakhs portfolio (EX-02), compute CL-09’s percentage share of expanded firm revenue.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 23.81)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 23.81,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-client-fees', 'ex-06-partner-email'],
      solutionSteps:
        'Expanded Firm Revenue = ₹320.00 L + ₹100.00 L = ₹420.00 Lakhs. CL-09 Share = ₹100.00 L ÷ ₹420.00 L × 100 = 23.8095% → 23.81% — creating immediate listed-entity fee dependency on top of unresolvable management fraud!',
    },
    {
      id: 'calc-unacceptable-gifts',
      stage: 'testing',
      title: 'Total Non-Trivial Gifts & Inducements Requiring Rejection / Return (EX-03)',
      prompt:
        'From the Gift Register (EX-03), compute the total value (in ₹ Lakhs) of non-trivial client gifts and hospitality accepted by Partners that breach ethical independence norms (excluding routine/trivial items).',
      formatHint: 'Enter total in ₹ Lakhs up to 2 decimal places (e.g., 3.15)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 3.15,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-03-gift-register'],
      solutionSteps:
        'GFT-01 (₹2.80 L Swiss Luxury Watch from continuing listed client CL-02) + GFT-03 (₹0.35 L 5-star family resort retreat from prospective client CL-09) = ₹3.15 Lakhs. Routine trivial items GFT-02 (₹0.04 L), GFT-04 (₹0.03 L), and GFT-05 (₹0.02 L) are excluded.',
    },
    {
      id: 'calc-indep-completion',
      stage: 'testing',
      title: 'Annual Written Independence Declaration Completion Rate (EX-04)',
      prompt:
        'From EX-04, compute the percentage of the firm’s 10 assurance professionals who submitted valid FY 2025–26 annual written independence declarations.',
      formatHint: 'Enter percentage up to 1 decimal place (e.g., 80.0)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 80.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-04-independence-log'],
      solutionSteps:
        '8 Filed ÷ 10 Total Assurance Professionals × 100 = 80.0% (20% non-compliance — missing Head of QC Engagement Partner Arvind Patwardhan and Audit Senior Neha Kulkarni, both carrying live independence conflicts!).',
    },
    {
      id: 'calc-conflicted-monitors',
      stage: 'testing',
      title: 'Cyclical Monitoring Schedule Independence Check (Draft Clause 6.2 vs. EX-02 & EX-05)',
      prompt:
        'Cross-check Draft Clause 6.2 (EX-01) and the FY 2025–26 Cyclical Monitoring Schedule (EX-05 Panel B: CL-01, CL-02, CL-03, CL-05) against each partner’s Engagement Partner and EQCR assignments in EX-02. How many of the 4 scheduled monitoring inspections would be performed by an inspector who had prior Engagement Partner or EQCR involvement on that exact same engagement? (Enter 0 if none.)',
      formatHint: 'Enter whole number from 0 to 4',
      unitLabel: 'engagements',
      suffix: 'of 4',
      expectedValue: 3,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring'],
      solutionSteps:
        'Draft Clause 6.2 assigns Engagement Partner Arvind Patwardhan as sole cyclical monitor for all 4 files (CL-01, CL-02, CL-03, CL-05). Cross-checking EX-02 shows Engagement Partner Arvind Patwardhan was EQCR on CL-01, Engagement Partner on CL-02, and EQCR on CL-03 — only CL-05 had no prior involvement! Thus 3 of 4 scheduled inspections directly violate SQC 1 (¶86–92) monitoring independence!',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select firm quality-control areas and live engagements below to inspect how Draft QC Manual v2.0 clauses operate in practice across EX-01 through EX-06.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-gifts-indep',
        referenceCode: 'EL 1 & 2 · EX-03/04',
        area: 'Leadership, Gifts & Independence',
        description: 'Partner Gift Register (₹3.24 L) & Annual Independence Confirmations (10 Staff)',
        recordedAmountLabel: '₹3.15 L Gifts · 80%',
        vouchingResult:
          'Engagement Partner Arvind Patwardhan retained a ₹2.80 L luxury watch from listed client CL-02 (MP gave private verbal caution only) and is 180 days overdue on his annual independence declaration. MP Engagement Partner Deepak Kulkarni accepted a ₹0.35 L resort retreat from prospective client CL-09. Audit Senior Neha Kulkarni failed to sign while her spouse holds ₹1.50 L equity shares in her audit client CL-08. CL-01 fee share = 21.25% (>15% for 3 yrs).',
        linkedExhibitId: 'ex-03-gift-register',
        hasException: true,
      },
      {
        id: 'smp-cl09-accept',
        referenceCode: 'EL 3 · CL-09',
        area: 'Client Acceptance & Integrity',
        description: 'Zenith Infrastructure & Commodities Ltd. (Prospective Listed Audit)',
        recordedAmountLabel: '₹100.00 L Fee',
        vouchingResult:
          'Predecessor auditor Mehta & Verma confirmed in writing (EX-06) that they resigned and filed ADT-3 due to unresolvable management fraud, ₹85 Cr circular fictitious billing, and denial of access to ERP ledgers. Draft Clause 3.1 allows MP override for fees > ₹75 L; CL-09 would represent 23.81% of expanded revenue.',
        linkedExhibitId: 'ex-06-partner-email',
        hasException: true,
      },
      {
        id: 'smp-cl04-hr',
        referenceCode: 'EL 4 · CL-04',
        area: 'HR Competency & Supervision',
        description: 'Godavari Commercial Bank (₹450 Cr Branch Audit) Staffing Allocation',
        recordedAmountLabel: '₹36.00 L Fee',
        vouchingResult:
          'Draft Clause 4.1 permitted deploying two 1st-year articles (Riya Deshmukh & Tanmay Gokhale: 0 bank audits, 0 RBI IRAC training) as branch fieldwork in-charge on a ₹450 Cr bank audit while banking-specialist Manager Engagement Partner Vivek Joshi (8 bank audits, DISA/IRAC certified) was left entirely off the engagement (EX-05).',
        linkedExhibitId: 'ex-05-staff-monitoring',
        hasException: true,
      },
      {
        id: 'smp-cl03-eqcr',
        referenceCode: 'EL 5 · CL-03',
        area: 'Engagement Performance & EQCR Hold',
        description: 'Deccan Auto Forgings Ltd. (Listed) & Draft Clause 5.3 Post-Release Grace Window',
        recordedAmountLabel: '₹50.00 L Fee',
        vouchingResult:
          'Draft Clause 5.3 permits dating and releasing listed-entity audit reports before EQCR completion with a 7-day post-release grace period—and EX-02 confirms CL-03’s prior report was released pre-EQCR. Directly breaches SQC 1 pre-release EQCR requirement.',
        linkedExhibitId: 'ex-01-firm-manual',
        hasException: true,
      },
      {
        id: 'smp-clause62-mon',
        referenceCode: 'EL 6 · Clause 6.2',
        area: 'Cyclical Post-Audit Monitoring Schedule',
        description: 'Inspection Roster under Draft Clause 6.2 (CL-01, CL-02, CL-03, CL-05)',
        recordedAmountLabel: '4 Completed Files',
        vouchingResult:
          'Draft Clause 6.2 requires Head of QC Engagement Partner Arvind Patwardhan alone to conduct 100% of cyclical inspections with zero delegation. Cross-checking EX-02 shows Engagement Partner Arvind Patwardhan served as EQCR on CL-01, Engagement Partner on CL-02, and EQCR on CL-03—so 3 of 4 scheduled inspections violate SQC 1’s bar on self-inspection!',
        linkedExhibitId: 'ex-05-staff-monitoring',
        hasException: true,
      },
      {
        id: 'smp-clean-files',
        referenceCode: 'CL-05 / CL-06',
        area: 'Clean Corporate Engagements',
        description: 'Malwa Agro Chemicals (₹34 L) & Konkan Cold Logistics (₹32 L)',
        recordedAmountLabel: '₹66.00 L Fees',
        vouchingResult:
          'Staffed with experienced Manager Engagement Partner Vivek Joshi and clean-declared Partners Engagement Partner Sunita Deshpande & Engagement Partner Rajeshwari Nair; zero non-trivial gifts (GFT-04/05 trivial) and zero independence exceptions.',
        linkedExhibitId: 'ex-02-client-fees',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-lead-ethics',
        title: 'Finding 1 — Leadership Tone, Zero-Tolerance Gifts & Independence Declarations (Elements 1 & 2)',
        prompt:
          'Record Condition, Criteria (SQC 1 & ICAI Code of Ethics), and Effect for leadership compensation, gift breaches (EX-03), missing declarations (EX-04), and CL-01 fee dependency.',
        conditionPlaceholder: 'Cite Clause 1.1/2.2 flaws, ₹2.80 L watch, ₹0.35 L retreat, 80% filing rate, Neha Kulkarni conflict, and CL-01 21.25%...',
        criteriaPlaceholder: 'Cite active SQC 1 (¶12–14; SQM 1/2 deferred 31 Mar 2026) and ICAI Code of Ethics...',
        effectPlaceholder: 'Explain self-interest/familiarity impairment across CL-01, CL-02, CL-08, and CL-09...',
        modelCondition:
          'Draft Clause 1.1 weights partner bonuses 80% on fee growth and relies on private verbal cautions; Engagement Partner Arvind Patwardhan retained a ₹2.80 L luxury watch from listed client CL-02 and is 180 days overdue on his annual independence declaration; MP Engagement Partner Deepak Kulkarni accepted a ₹0.35 L resort retreat from prospective CL-09; Audit Senior Neha Kulkarni failed to file while her spouse holds ₹1.50 L shares in her audit client CL-08 (80.0% completion); and listed client CL-01 represents 21.25% of firm fees for 3 consecutive years.',
        modelCriteria:
          'SQC 1 (still in force — ICAI deferred SQM 1 & SQM 2 on 31 March 2026) ¶12–14 mandates leadership quality-over-fees culture, zero-tolerance safeguards against non-trivial gifts/inducements, 100% annual written independence confirmations, immediate removal of staff with direct family financial interests, and ICAI Code of Ethics fee-dependency safeguards (> 15% listed entity over 2 consecutive years).',
        modelEffect:
          'Severe independence impairment on CL-02 and CL-08, undisclosed fee-dependency threat on CL-01, and an indefensible tone at the top ahead of Peer Review.',
      },
      {
        id: 'find-accept-hr',
        title: 'Finding 2 — Client Acceptance Integrity (CL-09) & HR Competency Supervision (CL-04) (Elements 3 & 4)',
        prompt:
          'Record Condition, Criteria, and Effect for Draft Clauses 3.1 & 4.1 applied to prospective client CL-09 and ₹450 Cr bank audit CL-04.',
        conditionPlaceholder: 'Cite EX-06 predecessor fraud resignation on CL-09 (₹100 L / 23.81%) and EX-05 CL-04 untrained 1st-yr articles...',
        criteriaPlaceholder: 'Cite SQC 1 Client Acceptance (¶16–21) and HR Competence & Assignment (¶22–27)...',
        effectPlaceholder: 'State engagement risk of accepting fraud-tainted CL-09 and unmonitored ₹450 Cr bank fieldwork...',
        modelCondition:
          'Draft Clause 3.1 permits MP override on high-fee clients (> ₹75 L), pushing acceptance of CL-09 (₹100.00 L = 23.81% of expanded revenue) despite predecessor auditor Mehta & Verma’s written resignation citing unresolvable management fraud, ₹85 Cr circular billing, and denial of ERP ledgers (EX-06). Draft Clause 4.1 deployed two 1st-year articles (0 bank audits, 0 RBI IRAC training) onto ₹450 Cr bank audit CL-04 while banking-certified Manager Engagement Partner Vivek Joshi was excluded (EX-05).',
        modelCriteria:
          'SQC 1 ¶16–21 requires verifying client integrity before acceptance and rejecting engagements where management fraud/integrity doubts cannot be mitigated; SQC 1 ¶22–27 mandates assigning teams with appropriate industry competence, capabilities, and structured Manager/Partner supervision.',
        modelEffect:
          'Accepting CL-09 exposes the firm to catastrophic fraud/regulatory liability and immediate 23.81% fee dependency, while untrained staffing on CL-04 creates high risk of undetected NPA/LFAR errors.',
      },
      {
        id: 'find-eqcr-monitor',
        title: 'Finding 3 — Pre-Release EQCR Hold & Cyclical Monitoring Inspection Policy (Elements 5 & 6)',
        prompt:
          'Record Condition, Criteria, and Effect for Draft Clause 5.3 (EQCR timing on listed audits) and Draft Clause 6.2 (cyclical post-audit monitoring schedule in EX-05).',
        conditionPlaceholder: 'Evaluate Draft Clause 5.3’s 7-day grace window and cross-check Draft Clause 6.2’s sole monitor against EX-02 & EX-05...',
        criteriaPlaceholder: 'Cite SQC 1 EQCR pre-release completion rule (¶60–68) and Monitoring independence rule (¶86–92)...',
        effectPlaceholder: 'Explain why both clauses fail SQC 1 and quantify conflicted monitoring files...',
        modelCondition:
          'Draft Clause 5.3 allows a 7-day post-release EQCR grace period on listed audits (and CL-03 was released pre-EQCR). Meanwhile, Draft Clause 6.2 mandates that Head of QC Engagement Partner Arvind Patwardhan exclusively conduct 100% of cyclical monitoring inspections without delegation; cross-checking EX-02 and EX-05 shows he served as Engagement Partner on CL-02 and EQCR on CL-01 & CL-03, making 3 of the 4 scheduled monitoring inspections self-inspections.',
        modelCriteria:
          'SQC 1 (¶30–38 / ¶68) & SA 220 strictly prohibit dating a listed-entity audit report prior to completing EQCR (zero grace window). SQC 1 Monitoring (¶86–92) requires cyclical inspection of ≥ 1 completed engagement per partner every 3 years performed ONLY by qualified individuals NOT involved in performing the engagement OR its EQCR.',
        modelEffect:
          'Post-release EQCR invalidates preventive quality assurance on listed audits, and the seemingly strict Draft Clause 6.2 directly breaks SQC 1 monitoring independence on 3 of 4 inspected engagements, invalidating the firm’s entire monitoring cycle.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-sqc1-ethics-leadership',
      stage: 'risk-materiality',
      title: 'Governing Framework (SQC 1 vs. SQM 1/2) & Leadership / Ethics Overhaul (Elements 1 & 2)',
      context:
        'Managing Partner Engagement Partner Deepak Kulkarni questioned in EX-06 whether SQC 1 still applies after 1 April 2026 and wants to retain Draft Clauses 1.1 and 2.2 ("private verbal caution" for the ₹2.80 L watch; best-efforts declarations).',
      prompt:
        'Which regulatory ruling and Element 1–2 remediation plan complies with SQC 1 and live engagement facts?',
      options: [
        {
          id: 'opt-sqc1-zero-tolerance',
          text: 'Keep SQC 1 (SQM 1/2 deferred): quality-first pay, return GFT-01/03 gifts, 100% declarations, pull Neha from CL-08, CL-01 >15% safeguards.',
        },
        {
          id: 'opt-sqm-transition-soft',
          text: 'Suspend SQC 1 pending SQM 1, keep 80% fee bonus, log ₹2.80 L watch with a warning, collect Neha’s form later.',
        },
        {
          id: 'opt-ethics-staff-only',
          text: 'Apply zero-tolerance gifts and declarations only to Managers/Articles, exempting Equity Partners on CL-01/CL-02.',
        },
        {
          id: 'opt-resign-cl01-keep-watch',
          text: 'Resign immediately from clean listed client CL-01 solely for its 21.25% fee share, while keeping CL-02 and the ₹2.80 L luxury watch.',
        },
      ],
      correctOptionId: 'opt-sqc1-zero-tolerance',
      relevantExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-03-gift-register', 'ex-04-independence-log'],
      weight: 1,
      debriefExplanation:
        'SQC 1 remains fully in force (ICAI deferred SQM 1 & SQM 2 on 31 March 2026). Every live ethical breach must be remediated immediately: zero-tolerance on non-trivial gifts (₹2.80 L watch & ₹0.35 L retreat), 100% annual written independence declarations, removal of Neha Kulkarni from CL-08 (spouse equity interest), quality-first partner compensation, and ICAI Code of Ethics fee-dependency safeguards (TCWG disclosure + independent review) on CL-01 (21.25% > 15% — note: safeguards apply rather than automatic resignation unless threats cannot be reduced).',
      standardReference: 'SQC 1 (¶12–14; SQM 1/2 Deferred 31 Mar 2026) · ICAI Code of Ethics',
    },
    {
      id: 'dec-accept-hr',
      stage: 'testing',
      title: 'Client Acceptance Decision on CL-09 (₹1.00 Cr) & HR Remediation on CL-04 (₹450 Cr Bank)',
      context:
        'Cross-check EX-02 (fees), EX-05 (HR competency matrix), and EX-06 (predecessor auditor Mehta & Verma’s written resignation citing unresolvable management fraud at CL-09).',
      prompt:
        'What actions must the firm take on prospective client CL-09 and live bank audit CL-04 under SQC 1 Elements 3 & 4?',
      options: [
        {
          id: 'opt-reject-cl09-restaff-cl04',
          text: 'Reject CL-09 (fraud/book denial despite ₹1 Cr fee) and restaff CL-04 bank audit with banking Manager Engagement Partner Vivek Joshi & Partner oversight.',
        },
        {
          id: 'opt-accept-cl09-premium',
          text: 'Accept CL-09 at ₹100 L with 100% vouching and retainer, assigning Manager Engagement Partner Vivek Joshi over CL-04 articles.',
        },
        {
          id: 'opt-reject-cl09-keep-cl04-articles',
          text: 'Reject fraud-tainted CL-09, yet keep the two 1st-year articles in charge of CL-04 with a 2-hour video review.',
        },
        {
          id: 'opt-accept-cl09-escrow-indemnity',
          text: 'Accept CL-09 if Zenith’s promoters sign a written indemnity covering prior-year fraud claims and replace the CFO prior to fieldwork.',
        },
      ],
      correctOptionId: 'opt-reject-cl09-restaff-cl04',
      relevantExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring', 'ex-06-partner-email'],
      weight: 1,
      debriefExplanation:
        'Under SQC 1 (¶16–21), commercial fee pressure (even ₹1.00 Cr / 23.81% of revenue) and indemnities NEVER justify accepting a client whose predecessor resigned over unresolvable management fraud and denial of ledgers. Under SQC 1 (¶22–27), high-risk ₹450 Cr bank audits require banking/RBI IRAC competence and Manager supervision (Engagement Partner Vivek Joshi), not untrained 1st-year articles.',
      standardReference: 'SQC 1 (Acceptance ¶16–21 & Human Resources ¶22–27) · SA 220',
    },
    {
      id: 'dec-eqcr-monitoring-twist',
      stage: 'testing',
      title: 'Evaluating Draft Clause 5.3 (EQCR Hold) & Draft Clause 6.2 (Partner-Only Cyclical Monitoring)',
      context:
        'Evaluate Draft Clause 5.3 (7-day post-release EQCR window) and Draft Clause 6.2 (mandating that Head of QC Engagement Partner Arvind Patwardhan personally conduct 100% of cyclical monitoring inspections without delegation) against live engagement roles in EX-02 and EX-05.',
      prompt:
        'What is the required SQC 1 verdict and redesign for Draft Clauses 5.3 and 6.2?',
      options: [
        {
          id: 'opt-rewrite-both-53-and-62',
          text: 'Reject both: enforce pre-release EQCR lock (5.3) and bar Engagement Partner Arvind self-inspecting CL-01/02/03 (6.2)—use uninvolved reviewers.',
        },
        {
          id: 'opt-fix-53-keep-62',
          text: 'Enforce pre-release EQCR lock (5.3), but keep Clause 6.2 so Head of QC inspects all cyclical files personally.',
        },
        {
          id: 'opt-keep-53-fix-62',
          text: 'Keep 7-day post-release EQCR grace for clean listed reports, delegating Clause 6.2 monitoring to Audit Managers.',
        },
        {
          id: 'opt-suspend-monitoring-cycle',
          text: 'Add pre-release EQCR lock and drop Clause 6.2 internal monitoring completely, relying on 3-year ICAI Peer Review for SQC 1 Element 6.',
        },
      ],
      correctOptionId: 'opt-rewrite-both-53-and-62',
      relevantExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist solved! Draft Clause 6.2 sounded ultra-strict ("100% Partner-only monitoring by Head of QC"), yet cross-checking EX-01 against EX-02 & EX-05 reveals it forces Engagement Partner Arvind Patwardhan to inspect CL-02 (where he was EP) and CL-01 & CL-03 (where he was EQCR) — breaking SQC 1 Monitoring (¶86–92), which forbids any engagement team member OR EQCR reviewer from inspecting that engagement! Nor does external Peer Review replace internal firm monitoring, and SQC 1 permits zero post-release EQCR grace period.',
      standardReference: 'SQC 1 (EQCR ¶60–68 & Monitoring Independence ¶86–92) · SA 220',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Managing Partner Pushback on CL-09 (₹1 Cr Fee) & Post-Sign-Off Watch',
      context:
        'In the emergency partner conclave, Managing Partner Engagement Partner Deepak Kulkarni pushes back forcefully on rejecting CL-09 and disciplining the CL-02 luxury watch.',
      dialogue: [
        {
          speaker: 'Engagement Partner Deepak Kulkarni',
          role: 'Managing Partner, Kulkarni, Patwardhan & Associates',
          statement:
            'Be realistic about firm survival—if we turn away Zenith Infrastructure’s ₹1.00 Crore fee, we face a partner capital call next quarter! By charging a 3× risk premium and running extra forensic vouching, our firm actually serves the public interest better than a weaker auditor who might rubber-stamp Zenith. And as for Engagement Partner Arvind’s ₹2.80 Lakh watch from Sahyadri Steel (CL-02), it arrived TWO DAYS AFTER he signed the FY 2024–25 report—how could a thank-you gift received after signing possibly have biased a past audit opinion?',
        },
      ],
      prompt:
        'How should you respond as External Quality Control Advisor under SQC 1 and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-rebut-both-mp',
          text: 'Reject both: SQC 1 (¶16–21) bars accepting fraud-tainted CL-09; continuing CL-02 ₹2.80 L watch breaks ¶12–14.',
        },
        {
          id: 'opt-compromise-watch-only',
          text: 'Reject CL-09, yet accept the post-sign-off timing excuse for Engagement Partner Arvind’s ₹2.80 L watch going forward.',
        },
        {
          id: 'opt-compromise-cl09-only',
          text: 'Return the ₹2.80 L watch on CL-02, yet accept CL-09 on a one-year forensic letter with advance retainer.',
        },
        {
          id: 'opt-escalate-police-cl09',
          text: 'Accept CL-09 solely to access ledgers and report ₹85 Cr circular billing directly to the police before resigning mid-audit.',
        },
      ],
      correctOptionId: 'opt-rebut-both-mp',
      relevantExhibitIds: ['ex-02-client-fees', 'ex-03-gift-register', 'ex-04-independence-log', 'ex-06-partner-email'],
      weight: 1,
      debriefExplanation:
        'Both partner defenses fail SQC 1 completely: (1) You cannot "price" unresolvable management fraud and book-access denial—SQC 1 mandates declining the engagement (and Engagement Partner Deepak’s ₹0.35 L resort retreat from CL-09 further taints objectivity); (2) Because CL-02 is a CONTINUING listed audit client (and Engagement Partner Arvind didn’t even file his FY 2025–26 independence declaration!), a ₹2.80 L "thank-you" watch creates a glaring ongoing self-interest/familiarity threat and destroys tone at the top.',
      standardReference: 'SQC 1 (¶12–14 & ¶16–21) · ICAI Code of Ethics',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Head of QC Pushback on Draft Clause 6.2 & Busy-Season EQCR Grace Window',
      context:
        'Head of Quality Control Engagement Partner Arvind Patwardhan challenges your critique of his "strict" Draft Clause 6.2 and asks for a narrow 5-day post-release EQCR flexibility for May listed filings.',
      dialogue: [
        {
          speaker: 'Engagement Partner Arvind Patwardhan',
          role: 'Head of Quality Control, Kulkarni, Patwardhan & Associates',
          statement:
            'You’re weakening my monitoring clause! I wrote Draft Clause 6.2 specifically so NO junior manager can water down our cyclical inspections—having the Head of QC personally inspect 100% of completed files is the gold standard of strictness. And on listed filings like CL-03, if the SEBI deadline hits on May 30 with zero unadjusted errors, allowing a narrow 5-day post-release EQCR sign-off prevents client stock-exchange penalties without hurting quality.',
        },
      ],
      prompt:
        'How must you resolve Engagement Partner Arvind Patwardhan’s pushback so the firm passes ICAI Peer Review under SQC 1?',
      options: [
        {
          id: 'opt-rebut-62-and-eqcr',
          text: 'Hold both: Clause 6.2 breaks SQC 1 ¶86–92 (self-inspection on CL-01/02/03); ¶68 forbids post-release EQCR grace.',
        },
        {
          id: 'opt-keep-62-for-eqcr-files',
          text: 'Bar Arvind from CL-02 (EP), yet let him monitor CL-01/CL-03 since EQCR sits outside the team.',
        },
        {
          id: 'opt-allow-5day-sebi-grace',
          text: 'Hire an external monitor for all 4 files, yet grant 5-day post-release EQCR grace on unmodified SEBI filings.',
        },
        {
          id: 'opt-rotate-within-team',
          text: 'Let each engagement’s Audit Manager run post-audit cyclical monitoring, keeping EQCR completion merely as a best-efforts pre-filing target.',
        },
      ],
      correctOptionId: 'opt-rebut-62-and-eqcr',
      relevantExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring'],
      weight: 1,
      debriefExplanation:
        'Note the subtle CA Final trap in Option 2: under SQC 1 (¶86–92), NEITHER those involved in performing the engagement NOR the Engagement Quality Control Reviewer (EQCR) may perform the cyclical monitoring inspection of that engagement! So Engagement Partner Arvind is barred from inspecting CL-02 (EP) AND CL-01 & CL-03 (EQCR)—all 3 require an uninvolved partner (e.g., Engagement Partner Sunita Deshpande on CL-01/CL-03, Engagement Partner Rajeshwari Nair on CL-02) or a suitably qualified external person. Likewise, SQC 1 permits zero post-release EQCR grace period.',
      standardReference: 'SQC 1 (EQCR ¶68 & Monitoring Non-Involvement ¶86–92) · SA 220',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-qc-manual-six-elements',
      title: 'Draft Actionable SQC 1 Quality Control Manual Clauses (All Six Mandatory Elements)',
      prompt:
        'Draft revised, enforceable Quality Control Manual clauses for Kulkarni, Patwardhan & Associates covering all SIX elements of SQC 1: (1) Leadership Responsibilities for Quality; (2) Ethical Requirements; (3) Acceptance & Continuance; (4) Human Resources; (5) Engagement Performance (including EQCR & Documentation); and (6) Monitoring. Explicitly confirm SQC 1’s active regulatory status and ensure every clause directly remediates the live engagement failures uncovered in EX-01 through EX-06.',
      guidanceNote:
        'Structure clearly into the 6 numbered SQC 1 elements, include concrete controls (not vague slogans), tie remedies directly to CL-01, CL-02, CL-03, CL-04, CL-08, CL-09, and Draft Clause 6.2, and keep exact figures reconciled.',
      recommendedWords: '500–750 words',
      minWordCount: 350,
      modelAnswer: [
        'KULKARNI, PATWARDHAN & ASSOCIATES — REVISED QUALITY CONTROL MANUAL (v3.0 — SQC 1 COMPLIANT)',
        'PREAMBLE — ACTIVE REGULATORY FRAMEWORK:',
        'This Quality Control Manual is issued strictly under ICAI’s Standard on Quality Control (SQC 1), which remains fully in force in India following ICAI’s 31 March 2026 deferral of SQM 1 and SQM 2 until further notice (alongside SA 220 and SA 230).',
        'ELEMENT 1 — LEADERSHIP RESPONSIBILITIES FOR QUALITY WITHIN THE FIRM (SQC 1 ¶12–14):',
        '• Clause 1.1 (Ultimate Responsibility & Tone at the Top): The Managing Partner bears ultimate operational responsibility for the System of Quality Control, supported by an Ethics & Quality Committee.',
        '• Clause 1.2 (Quality-First Partner Appraisal): Commercial considerations shall NEVER override audit quality. Partner profit-sharing and performance evaluations are revised so audit quality, EQCR outcomes, and monitoring compliance carry primary weighting (minimum 60% quality gate; any material SQC 1 breach forfeits performance bonuses). Informal private cautions for ethical violations are abolished.',
        'ELEMENT 2 — ETHICAL REQUIREMENTS & INDEPENDENCE (SQC 1 ¶14–15 & ICAI Code of Ethics):',
        '• Clause 2.1 (Zero-Tolerance Gift & Hospitality Policy): Partners and staff are strictly prohibited from accepting any non-trivial gifts, luxury items, or sponsored retreats from current or prospective audit clients before OR after report sign-off. Immediate remediation: return/reimburse GFT-01 (₹2.80 L luxury watch from CL-02) and GFT-03 (₹0.35 L resort retreat from CL-09) with formal disciplinary entries.',
        '• Clause 2.2 (100% Annual Written Independence Declarations & Conflict Removal): Every assurance professional (currently 10/10 — remediating the 80.0% shortfall) MUST sign a written annual independence confirmation by 15 April each year (ERP payroll/billing lock on overdue filers). Immediate remediation: obtain Engagement Partner Arvind Patwardhan’s declaration and remove Audit Senior Neha Kulkarni from CL-08 (Pravara Medical Devices) due to her spouse’s ₹1.50 L direct equity interest.',
        '• Clause 2.3 (Listed-Entity Fee Dependency Safeguard): Where total fees from a listed audit client exceed 15% of total firm fees for two consecutive years (as on CL-01 at 21.25% = ₹68 L / ₹320 L for 3 years), the firm shall formally disclose the fact to TCWG and mandate an independent pre-issuance or post-issuance review by an external professional accountant/reviewer.',
        'ELEMENT 3 — ACCEPTANCE AND CONTINUANCE OF CLIENT RELATIONSHIPS (SQC 1 ¶16–21):',
        '• Clause 3.1 (Mandatory Integrity Screening & No Fee Override): Draft Clause 3.1’s Managing Partner override is abolished. Every prospective engagement requires documented integrity checks, mandatory written communication with the predecessor auditor, and approval by an Acceptance Committee of at least two Partners. Engagements where prior auditors resigned citing unresolvable management fraud or denial of accounting records MUST be rejected regardless of fee size (immediate action: formally decline CL-09 Zenith Infrastructure despite its ₹100.00 L / 23.81% fee).',
        'ELEMENT 4 — HUMAN RESOURCES (SQC 1 ¶22–27):',
        '• Clause 4.1 (HR Competency Matrix & High-Risk Staffing): Draft Clause 4.1 is repealed. All listed-entity and commercial bank audits (> ₹100 Cr advances) require formal competency-matrix sign-off assigning a qualified Audit Manager with verified sector/RBI IRAC experience and documented Partner supervision checkpoints. Immediate remediation: assign DISA/IRAC-certified Manager Engagement Partner Vivek Joshi (8 prior bank audits) to lead CL-04 (Godavari Commercial Bank, ₹450 Cr branch) and reclassify the two 1st-year articles to supervised junior testing.',
        'ELEMENT 5 — ENGAGEMENT PERFORMANCE, EQCR & DOCUMENTATION (SQC 1 ¶30–38 / ¶60–82):',
        '• Clause 5.1 (Mandatory Pre-Release EQCR Hard-Lock): Draft Clause 5.3’s 7-day post-release grace period is abolished. For ALL listed entities (CL-01, CL-02, CL-03) and high-risk audits, the firm’s DMS enforces an automated pre-release lock blocking report dating, release, and UDIN generation until an objective, uninvolved EQCR reviewer completes and timestamps sign-off.',
        '• Clause 5.2 (Assembly & Retention): Final audit files shall be assembled and hard-locked within not more than 60 days after the auditor’s report date and retained for not less than 7 years from the date of the auditor’s report (SA 230 / SQC 1).',
        'ELEMENT 6 — MONITORING (SQC 1 ¶86–92):',
        '• Clause 6.1 (Independent Cyclical Post-Audit Inspection): Draft Clause 6.2’s sole-inspector rule is repealed. The firm shall inspect at least one completed engagement per Engagement Partner over a maximum 3-year cycle. Strictly in compliance with SQC 1, NO individual who served as Engagement Partner, engagement team member, OR EQCR Reviewer on an engagement may inspect that file. Immediate remediation: reassign cyclical inspections of CL-01 and CL-03 (where Engagement Partner Arvind was EQCR) to uninvolved Partner Engagement Partner Sunita Deshpande or a qualified external reviewer, and CL-02 (where Engagement Partner Arvind was EP) to uninvolved Partner Engagement Partner Rajeshwari Nair or an external reviewer, with annual written root-cause and deficiency reporting to all Partners.',
      ],
      keyTerms: [
        { term: 'SQC 1', aliases: ['31 march 2026', 'deferred', 'sqm 1', 'sqm 2'], rubricPointId: 'rub-el1-leadership', minOccurrences: 1 },
        { term: 'Leadership', aliases: ['tone at the top', 'bonus', 'appraisal', 'quality'], rubricPointId: 'rub-el1-leadership', minOccurrences: 1 },
        { term: 'zero-tolerance', aliases: ['zero tolerance', '2.80', '0.35', 'watch', '100%', 'neha', '21.25'], rubricPointId: 'rub-el2-ethics', minOccurrences: 1 },
        { term: 'Acceptance', aliases: ['cl-09', 'zenith', 'reject', 'decline', 'integrity', 'predecessor'], rubricPointId: 'rub-el3-acceptance', minOccurrences: 1 },
        { term: 'Human Resources', aliases: ['competency matrix', 'cl-04', 'vivek joshi', 'supervision'], rubricPointId: 'rub-el4-hr', minOccurrences: 1 },
        { term: 'EQCR', aliases: ['pre-release', 'hard-lock', 'before', '60 days', '7 years'], rubricPointId: 'rub-el5-eqcr', minOccurrences: 1 },
        { term: 'Monitoring', aliases: ['clause 6.2', '3 years', 'uninvolved', 'external', 'eqcr reviewer', 'cl-01', 'cl-02', 'cl-03'], rubricPointId: 'rub-el6-monitoring', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-el1-leadership',
          criterion: 'Element 1 — Leadership Responsibilities & Active SQC 1 Status',
          detail:
            'Confirmed SQC 1 remains in force (SQM 1 & SQM 2 deferred 31 March 2026), overhauled 80% fee-growth partner incentives to quality-first appraisal, and abolished private verbal cautions.',
          maxPoints: 5,
        },
        {
          id: 'rub-el2-ethics',
          criterion: 'Element 2 — Ethical Requirements (Gifts, 100% Declarations, Conflicts & Fee Dependency)',
          detail:
            'Instituted zero-tolerance gift policy (return/reimburse ₹2.80 L watch & ₹0.35 L retreat), enforced 100% annual written independence declarations, removed Neha Kulkarni from CL-08, and added listed fee-dependency safeguards for CL-01 (21.25% > 15%).',
          maxPoints: 5,
        },
        {
          id: 'rub-el3-acceptance',
          criterion: 'Element 3 — Client Acceptance & Continuance (Rejecting CL-09)',
          detail:
            'Abolished MP fee-override (Clause 3.1), mandated predecessor inquiry and multi-partner integrity review, and formally rejected fraud-tainted CL-09 despite its ₹100.00 L (23.81%) fee.',
          maxPoints: 5,
        },
        {
          id: 'rub-el4-hr',
          criterion: 'Element 4 — Human Resources (Competency Matrix & CL-04 Bank Re-Staffing)',
          detail:
            'Repealed busy-season junior delegation (Clause 4.1), instituted HR Competency Matrix & Partner checkpoints, and assigned banking-certified Manager Engagement Partner Vivek Joshi to ₹450 Cr bank audit CL-04.',
          maxPoints: 5,
        },
        {
          id: 'rub-el5-eqcr',
          criterion: 'Element 5 — Engagement Performance (Pre-Release EQCR Hard-Lock & Documentation)',
          detail:
            'Abolished 7-day post-release EQCR grace period (Clause 5.3), mandated automated pre-release EQCR hard-lock BEFORE report dating on listed audits (CL-01/02/03), plus 60-day assembly & 7-year retention.',
          maxPoints: 5,
        },
        {
          id: 'rub-el6-monitoring',
          criterion: 'Element 6 — Monitoring (Fixing Draft Clause 6.2 Self-Inspection Breach)',
          detail:
            'Repealed Draft Clause 6.2’s sole-inspector rule, prohibited any EP, team member, OR EQCR reviewer from monitoring their own engagement (remediating CL-01, CL-02, CL-03), and required 3-year cyclical inspection via uninvolved partners or qualified external reviewers with annual deficiency reporting.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-sqc1-active-status',
      title: '1. Governing Standard: SQC 1 Still in Force (ICAI Deferred SQM 1 & SQM 2 on 31 March 2026)',
      summary:
        'EX-01 confirms ICAI formally deferred SQM 1 and SQM 2 on 31 March 2026 until further notice. Every firm quality control manual and ICAI Peer Review remains strictly governed by SQC 1.',
      provingExhibitIds: ['ex-01-firm-manual', 'ex-06-partner-email'],
      standardReference: 'SQC 1 (Still in Force) · ICAI Deferral Announcement (31 March 2026)',
      detectionDecisionIds: ['dec-sqc1-ethics-leadership'],
    },
    {
      id: 'iss-lead-ethics-gifts',
      title: '2. Leadership & Ethics Breakdown: ₹3.15 L Unacceptable Gifts, 80% Declaration Rate, CL-08 Conflict & CL-01 Fee Dependency (21.25%)',
      summary:
        'EX-01, EX-02, EX-03, and EX-04 expose an 80% fee-growth bonus structure, Engagement Partner Arvind Patwardhan’s unreturned ₹2.80 L luxury watch from continuing listed client CL-02 and missing annual independence declaration, MP Engagement Partner Deepak Kulkarni’s ₹0.35 L resort retreat from CL-09, Audit Senior Neha Kulkarni’s spouse holding ₹1.50 L equity shares in her audit client CL-08, and CL-01 representing 21.25% of revenue (>15% listed threshold for 3 consecutive years).',
      provingExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-03-gift-register', 'ex-04-independence-log'],
      standardReference: 'SQC 1 (¶12–15) · ICAI Code of Ethics (Gifts, Financial Interests & >15% Fee Dependency)',
      detectionDecisionIds: ['dec-sqc1-ethics-leadership', 'dec-conf-1'],
      detectionCalculationIds: ['calc-cl01-fee-pct', 'calc-unacceptable-gifts', 'calc-indep-completion'],
      detectionSampleIds: ['smp-gifts-indep'],
    },
    {
      id: 'iss-accept-hr',
      title: '3. Client Acceptance Failure (CL-09 ₹1.00 Cr Fraud-Tainted Mandate) & HR Failure (CL-04 ₹450 Cr Bank)',
      summary:
        'EX-06 proves outgoing auditors resigned from CL-09 due to unresolvable management fraud, ₹85 Cr circular billing, and denial of ERP ledgers—requiring outright rejection despite its ₹100.00 L (23.81%) fee. EX-05 proves ₹450 Cr bank audit CL-04 was delegated to two untrained 1st-year articles while DISA/IRAC-certified Manager Engagement Partner Vivek Joshi was omitted.',
      provingExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring', 'ex-06-partner-email'],
      standardReference: 'SQC 1 (Acceptance ¶16–21 & Human Resources ¶22–27) · SA 220',
      detectionDecisionIds: ['dec-accept-hr', 'dec-conf-1'],
      detectionCalculationIds: ['calc-cl09-fee-pct'],
      detectionSampleIds: ['smp-cl09-accept', 'smp-cl04-hr'],
    },
    {
      id: 'iss-eqcr-hold',
      title: '4. Engagement Performance Breach: 7-Day Post-Release EQCR Grace Period (Draft Clause 5.3 / CL-03)',
      summary:
        'Draft Clause 5.3 allows dating and releasing listed-entity audit reports up to 7 days before EQCR completion (and CL-03 was released pre-EQCR). SQC 1 permits zero post-release grace period—an automated pre-release EQCR hard-lock is mandatory.',
      provingExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees'],
      standardReference: 'SQC 1 (¶30–38 / ¶68) · SA 220',
      detectionDecisionIds: ['dec-eqcr-monitoring-twist', 'dec-conf-2'],
      detectionSampleIds: ['smp-cl03-eqcr'],
    },
    {
      id: 'iss-hidden-twist-clause62',
      title: '5. Hidden Twist: "Strict" Partner-Only Monitoring Policy (Draft Clause 6.2) Breaks SQC 1 Monitoring Independence on 3 of 4 Files',
      summary:
        'Cross-checking Draft Clause 6.2 in EX-01 (mandating Head of QC Engagement Partner Arvind Patwardhan alone conduct 100% of cyclical monitoring inspections without delegation) against EX-02 (showing he was Engagement Partner on CL-02 and EQCR on CL-01 & CL-03) and EX-05 (scheduling him to monitor CL-01, CL-02, CL-03, and CL-05) proves that 3 of 4 inspections violate SQC 1’s strict rule prohibiting any engagement team member OR EQCR reviewer from monitoring that engagement.',
      provingExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring'],
      standardReference: 'SQC 1 (Monitoring Independence & 3-Year Cyclical Inspection — ¶86–92)',
      detectionDecisionIds: ['dec-eqcr-monitoring-twist', 'dec-conf-2'],
      detectionCalculationIds: ['calc-conflicted-monitors'],
      detectionRequiredExhibitIds: ['ex-01-firm-manual', 'ex-02-client-fees', 'ex-05-staff-monitoring'],
      detectionSampleIds: ['smp-clause62-mon'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SQC 1 Element 6 (Monitoring), who is disqualified from conducting the cyclical post-audit inspection of a completed engagement—and how can a small or 2-to-4 partner CA firm satisfy cyclical monitoring independence if all internal partners were involved as either EP or EQCR?',
      standardReference: 'SQC 1 — Monitoring Independence & Use of Suitably Qualified External Persons (¶86–92)',
      suggestedAnswer:
        'Under SQC 1, NO person who was involved in performing the engagement (Engagement Partner, Manager, or team) NOR the Engagement Quality Control Reviewer (EQCR) for that engagement may perform its cyclical monitoring inspection. In a small or mid-sized firm where internal partners lack uninvolved capacity (as on CL-01, CL-02, and CL-03), SQC 1 expressly allows contracting a suitably qualified external person (such as an independent peer/practicing CA from another firm) or sharing resources between firms under confidentiality safeguards to perform the cyclical monitoring inspection.',
    },
    {
      id: 'fu-2',
      question:
        'Under the ICAI Code of Ethics and SQC 1, what safeguards are triggered when total fees from a listed audit client (such as CL-01 at 21.25%) exceed 15% of the firm’s total fees for two consecutive years? Does it mandate immediate resignation?',
      standardReference: 'ICAI Code of Ethics (Revised) — Fee Dependency on Public Interest / Listed Entities · SQC 1',
      suggestedAnswer:
        'Under the ICAI Code of Ethics, when total fees from a public interest / listed audit client exceed 15% of total firm fees for two consecutive years, the firm must disclose that fact to Those Charged with Governance (TCWG) and apply safeguards—specifically having an independent professional accountant (not a member of the firm) or professional body perform either a pre-issuance review (before expressing the opinion on the second year’s FS) or a post-issuance review (after expressing the opinion on the second year’s FS, before the third year’s opinion). Automatic resignation is NOT mandatory unless the fee dependency continues to create threats that cannot be reduced to an acceptable level (note: ICAI rules also specify fee-cap/cessation criteria after prolonged consecutive years).',
    },
    {
      id: 'fu-3',
      question:
        'Why is a luxury gift (₹2.80 Lakhs) received two days AFTER signing a continuing listed client’s statutory audit report still a severe breach of SQC 1 and the ICAI Code of Ethics?',
      standardReference: 'SQC 1 (¶12–15) · ICAI Code of Ethics — Inducements, Gifts & Hospitality',
      suggestedAnswer:
        'Inducements are evaluated on both actual intent and perception by a reasonable and informed third party. Receiving a ₹2.80 Lakh luxury watch from a continuing listed audit client (CL-02) creates an immediate self-interest, familiarity, and intimidation threat to objectivity on the upcoming FY 2025–26 audit, signals to junior staff that partner independence rules are negotiable (destroying SQC 1 leadership tone at the top), and breaches zero-tolerance ethical prohibitions on non-trivial gifts regardless of whether the gift arrives before or after report signature.',
    },
  ],
};
