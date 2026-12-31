import type { FinalCaseDefinition } from './types';

export const SA250_ENVIRONMENTAL_CASE: FinalCaseDefinition = {
  id: 'sa250-environmental',
  clientId: 'ca-final-sa250',
  caseCode: 'CAF-SA250-01',
  title: 'SA 250 — The Environmental Breach',
  subtitle: 'Consideration of Laws & Regulations, Ind AS 37 Provisions, Going Concern & TCWG Escalation',
  auditType: 'Statutory Financial Statement Audit — Compliance with Laws & Regulations (SA 250)',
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
    clientName: 'Narmada ChemTech Industries Ltd.',
    entityProfile:
      'Listed manufacturer of industrial dye intermediates and agro-chemical formulations operating two chemical plants in Gujarat (Unit 1 — Ankleshwar GIDC; Unit 2 — Dahej SEZ).',
    roleTitle: 'Audit Manager (Statutory Audit Team — Shah, Verma & Associates, Chartered Accountants)',
    reportingPeriod: 'Financial Year ended 31 March 2026',
    applicableStandards: [
      'SA 250 (Consideration of Laws and Regulations in an Audit of Financial Statements)',
      'Ind AS 37 (Provisions, Contingent Liabilities and Contingent Assets)',
      'SA 570 (Revised) (Going Concern)',
      'SA 705 (Revised) (Modifications to the Opinion in the Independent Auditor’s Report)',
      'SA 260 (Revised) (Communication with Those Charged with Governance)',
      'ICAI Code of Ethics (Confidentiality & Non-Compliance Escalation)',
    ],
    background: [
      'Narmada ChemTech Industries Ltd. is nearing completion of its FY 2025–26 statutory audit. Revenue from operations stands at ₹360.00 Cr (of which Unit 1 at Ankleshwar generates ₹252.00 Cr, or 70.0% of total revenue) and Draft Profit Before Tax (PBT) is ₹28.00 Cr.',
      'During final-stage audit procedures on statutory compliance and legal expenses, the engagement team obtained management’s compilation of regulatory notices, an external legal opinion letter, the provisions and legal fees general ledger, extracts of Board and Audit Committee minutes, and recent correspondence between the CFO and the audit team.',
      'Management has booked only a ₹1.80 Cr Income Tax provision in the draft Balance Sheet and maintains that environmental and factory-safety notices are "operational matters outside financial audit scope" that do not warrant financial statement recognition or escalation to the Audit Committee.',
    ],
    objectives: [
      'Apply the SA 250 ¶6 bifurcation accurately to distinguish direct-effect tax statutes from indirect-effect environmental and factory laws central to Narmada ChemTech’s operations.',
      'Cross-examine regulatory notices, external legal counsel opinions, Board/Audit Committee minutes, and the legal fees ledger to verify completeness of statutory exposures and quantify required Ind AS 37 provisions vs. contingent liabilities.',
      'Evaluate whether combined statutory penalties, mandatory environmental remediation capital expenditure, and a plant closure notice trigger a Material Uncertainty Related to Going Concern under SA 570.',
      'Determine the legally and ethically compliant escalation pathway to Those Charged With Governance (Audit Committee) under SA 250 and the ICAI Code of Ethics—before any external reporting.',
      'Draft a formal Provision vs. Contingent Liability & Going Concern Memorandum and a Confidential Escalation Letter to the Audit Committee.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue from Operations',
        value: '₹360.00 Cr',
        sublabel: 'Unit 1 (Ankleshwar): ₹252.00 Cr (70%)',
      },
      {
        label: 'Draft Profit Before Tax (PBT)',
        value: '₹28.00 Cr',
        sublabel: 'Before unrecorded legal provisions',
      },
      {
        label: 'Overall Materiality (5% PBT)',
        value: '₹1.40 Cr',
        sublabel: 'Performance Materiality (75%): ₹1.05 Cr',
      },
      {
        label: 'Available Liquidity Buffer',
        value: '₹14.50 Cr',
        sublabel: 'Cash ₹6.50 Cr + Undrawn WC Line ₹8.00 Cr',
      },
      {
        label: 'Provisions Currently Booked',
        value: '₹1.80 Cr',
        sublabel: 'Income Tax order only (₹0.00 Cr Env.)',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Arvind Verma, Engagement Partner — Do not rely solely on management’s summary schedule of legal notices. Scrutinize the actual regulatory notices, verify the scope boundaries of external legal counsel’s opinion, and trace every legal fee voucher in GL 52400 back to underlying litigation or tribunal proceedings. Separate direct tax statutes from indirect environmental and factory laws under SA 250 ¶6, test Ind AS 37 recognition thresholds rigorously, and check whether Unit 1’s liquidity and closure risk create a Going Concern uncertainty under SA 570. Finally, ensure our junior team does not breach client confidentiality by contacting police or regulators prematurely before proper Audit Committee escalation.',
  },

  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      kind: 'document',
      title: 'Management Compilation of Statutory & Regulatory Notices (FY 2025–26)',
      category: 'Regulatory Correspondence',
      date: '2026-04-08',
      summary:
        'Schedule of three regulatory notices compiled by the Company Secretary covering Gujarat Pollution Control Board (GPCB), Factories Inspectorate, and Income Tax Department.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary regulatory correspondence inspected under SA 250 ¶14. Establishes the confirmed ₹10.00 Cr GPCB effluent penalty, the 30-day Unit 1 Closure Show-Cause Notice (70% of revenue) requiring a ₹4.50 Cr ZLD ETP upgrade, the ₹2.40 Cr Factories Act notice, and the ₹1.80 Cr Income Tax order—while falsely certifying completeness by omitting the NGT Order uncovered in EX-03.',
      issuer: 'Office of the Company Secretary, Narmada ChemTech Industries Ltd.',
      referenceNo: 'NCIL/CS/REG-PACK/2025-26',
      sections: [
        {
          heading: 'Management Completeness Certificate',
          paragraphs: [
            'Submitted to Statutory Auditors (Shah, Verma & Associates) in response to SA 250 inquiry. We hereby confirm that the three statutory notices summarized below represent the complete and exhaustive list of all tax, environmental, industrial safety, and regulatory notices received by Narmada ChemTech Industries Ltd. during FY 2025–26 and up to 08 April 2026.',
          ],
        },
        {
          heading: '1. Gujarat Pollution Control Board (GPCB) — Order No. GPCB/ANK/2026/402 (Dated 14 Feb 2026)',
          paragraphs: [
            'Statutory Authority: Issued under Section 33A of the Water (Prevention and Control of Pollution) Act, 1974 read with Section 5 of the Environment (Protection) Act, 1986.',
            'Findings: Surprise sampling at Ankleshwar Unit 1 on 28 January 2026 recorded Chemical Oxygen Demand (COD) of 2,480 mg/L (statutory ceiling: 250 mg/L) and unpermitted discharge of acidic dye effluent into the Amlakhadi storm drain.',
            'Directions: (a) Imposition of confirmed Environmental Damage Penalty of ₹10.00 Crore payable within 60 days of order receipt; and (b) 30-day Show-Cause Notice for immediate Closure of Unit 1 (and disconnection of GIDC power/water supply) unless the ₹10.00 Crore penalty is deposited and a binding turnkey contract for a Zero-Liquid-Discharge (ZLD) Effluent Treatment Plant (ETP) upgrade (engineering estimate ₹4.50 Crore) is executed.',
          ],
        },
        {
          heading: '2. Directorate of Industrial Safety & Health — Notice No. FACT/GUJ/2026/118 (Dated 04 Mar 2026)',
          paragraphs: [
            'Statutory Authority: Issued under the Factories Act, 1948 regarding Solvent Recovery Bay 2 at Unit 2 (Dahej).',
            'Findings & Status: Alleges intermittent failure of a secondary vapour-scrubber interlock during an inspection visit and proposes a compounding penalty of ₹2.40 Crore. Management has filed technical objections with the Appellate Safety Authority citing plant DCS logs that show Bay 2 was undergoing a scheduled offline maintenance purge at the timestamp cited.',
          ],
        },
        {
          heading: '3. Income Tax Department — Assessment Order No. IT/CPC/2026/911 (Dated 18 Jan 2026)',
          paragraphs: [
            'Statutory Authority: Scrutiny Assessment Order under Section 143(3) of the Income-tax Act, 1961 for AY 2024–25.',
            'Findings & Status: Disallowance of delayed employee-welfare and statutory remittances under Section 43B resulting in a net confirmed tax and interest demand of ₹1.80 Crore. Management accepted the assessment without appeal and recorded a full ₹1.80 Crore tax provision in GL 24100.',
          ],
        },
      ],
      footerNote: 'Signed: R. P. Jadeja (Company Secretary) & Counter-signed: Harish Kulkarni (CFO), 08 April 2026.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      kind: 'document',
      title: 'External Legal Counsel Opinion — Deshmukh & Mehta Law Chambers',
      category: 'Legal Opinion',
      date: '2026-04-12',
      summary:
        'Independent legal assessment of probability of cash outflow on the three notices referred by management, with an explicit scope limitation regarding separate tribunal counsel.',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides objective probability benchmarks for Ind AS 37 recognition: GPCB ₹10.00 Cr penalty is 85% probable (Provision required), Factories Act ₹2.40 Cr notice is 35% possible (Contingent Liability disclosure only), Income Tax ₹1.80 Cr is 100% certain (already booked), and explicitly warns that counsel did NOT review separate National Green Tribunal (NGT) filings.',
      issuer: 'Deshmukh & Mehta Law Chambers (Advocates & Solicitors, Ahmedabad)',
      referenceNo: 'DMLC/NCIL/AUDIT-OP/2026-04',
      sections: [
        {
          heading: '1. GPCB Effluent Penalty & Closure Show-Cause (GPCB/ANK/2026/402 — ₹10.00 Cr + Unit 1 Closure)',
          paragraphs: [
            'Independent split-sample testing conducted by the GPCB Central Laboratory corroborates the COD exceedance (2,480 mg/L vs. 250 mg/L permissible). Under strict environmental liability jurisprudence, a substantive defence on merits is weak.',
            'Probability Assessment: 85% Probable that the full ₹10.00 Crore penalty will crystallize into a mandatory cash outflow. Furthermore, judicial stay against the Unit 1 Closure Notice is practically unattainable unless the company deposits the ₹10.00 Crore penalty and submits a binding purchase order for the ₹4.50 Crore ZLD ETP upgrade.',
          ],
        },
        {
          heading: '2. Factories Act Safety Interlock Notice (FACT/GUJ/2026/118 — ₹2.40 Cr)',
          paragraphs: [
            'We examined timestamped Distributed Control System (DCS) logs and the preventive-maintenance permit-to-work signed 4 hours prior to the inspector’s reading. The evidence strongly supports management’s contention that Solvent Recovery Bay 2 was isolated for scheduled nitrogen purging rather than operating live.',
            'Probability Assessment: 35% Possible (NOT Probable) that any material penalty will ultimately be sustained on appeal. From an accounting standpoint, the exposure represents a possible obligation rather than a probable outflow.',
          ],
        },
        {
          heading: '3. Income Tax Assessment Order (IT/CPC/2026/911 — ₹1.80 Cr)',
          paragraphs: [
            'The Section 43B disallowance is undisputed and management has waived further appeal. Outflow probability is 100% certain (already accrued at ₹1.80 Crore in draft accounts).',
          ],
        },
        {
          heading: '4. Explicit Scope Limitation',
          paragraphs: [
            'This opinion is strictly limited to the three matters formally referred to our firm by the CFO’s office on 08 April 2026. We understand Narmada ChemTech retains separate specialist environmental litigation counsel for proceedings before the National Green Tribunal (Western Zone Bench, Pune); no files, orders, or petitions from any NGT proceedings were shared with us and we express no opinion thereon.',
          ],
        },
      ],
      footerNote: 'Issued directly to Statutory Auditors pursuant to SA 501 legal inquiry request, 12 April 2026.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      kind: 'table',
      title: 'Provisions Register (GL 24100) & Legal Fees Ledger (GL 52400) — FY 2025–26',
      category: 'General Ledger & Provisions',
      date: '2026-04-12',
      summary:
        'Complete schedule of closing Balance Sheet provisions (₹1.80 Cr) alongside itemized FY 2025–26 legal and technical consultancy invoices (₹0.88 Cr).',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking GL 52400 against EX-01 and EX-04 uncovers voucher LF-2026-088 (₹0.28 Cr paid to K. V. Trivedi & Associates — NGT Litigation Counsel) revealing the concealed National Green Tribunal Order No. NGT/WZ/2026/719 dated 19 March 2026 directing a mandatory ₹3.50 Cr interim groundwater remediation deposit (90% probable outflow), plus confirms ₹0.00 Cr environmental provisions booked and the binding ₹4.50 Cr ETP upgrade quote (LF-2026-092).',
      unitNote: 'All monetary amounts in ₹ Crore',
      columns: [
        { key: 'refNo', label: 'Voucher / Ref', type: 'text', filterable: true },
        { key: 'ledger', label: 'Ledger Section', type: 'text', filterable: true },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'counterparty', label: 'Authority / Payee', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'narration', label: 'Ledger Narration & Audit Audit-Trail Notes', type: 'text' },
      ],
      rows: [
        {
          refNo: 'PROV-01',
          ledger: 'GL 24100 — Provision',
          date: '2026-03-31',
          counterparty: 'Income Tax Department',
          amountCr: 1.8,
          narration: 'Provision for accepted Sec 143(3) / 43B demand (IT/CPC/2026/911). Reconciles to EX-01 & EX-02.',
        },
        {
          refNo: 'PROV-02',
          ledger: 'GL 24100 — Provision',
          date: '2026-03-31',
          counterparty: 'Gujarat Pollution Control Board',
          amountCr: 0.0,
          narration: 'GPCB/ANK/2026/402 (₹10.00 Cr notice). CFO note: "Pending appeal — nil provision accrued."',
        },
        {
          refNo: 'PROV-03',
          ledger: 'GL 24100 — Provision',
          date: '2026-03-31',
          counterparty: 'Directorate of Industrial Safety',
          amountCr: 0.0,
          narration: 'FACT/GUJ/2026/118 (₹2.40 Cr notice). Contested; counsel assesses 35% probability.',
        },
        {
          refNo: 'LF-2026-014',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-02-18',
          counterparty: 'Deshmukh & Mehta Law Chambers',
          amountCr: 0.18,
          narration: 'Half-yearly corporate, SEBI LODR, and direct-tax advisory retainer (Q3–Q4 FY 2025–26).',
        },
        {
          refNo: 'LF-2026-039',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-03-08',
          counterparty: 'Deshmukh & Mehta Law Chambers',
          amountCr: 0.12,
          narration: 'Drafting reply to GPCB/ANK/2026/402 and technical appeal for FACT/GUJ/2026/118.',
        },
        {
          refNo: 'LF-2026-061',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-03-12',
          counterparty: 'Patel & Shah Patent Attorneys',
          amountCr: 0.06,
          narration: 'Decennial trademark renewal fees for four agro-chemical formulation brands.',
        },
        {
          refNo: 'LF-2026-088',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-03-24',
          counterparty: 'K. V. Trivedi & Associates (NGT Counsel)',
          amountCr: 0.28,
          narration:
            'Urgent stay petition & compliance affidavit re: National Green Tribunal (Western Zone) Order No. NGT/WZ/2026/719 dated 19-Mar-2026 directing mandatory interim hazardous groundwater remediation compensation deposit of ₹3.50 Cr within 45 days (non-stayable interim levy per counsel memo; 90% probable outflow; approved via MD direct payment voucher).',
        },
        {
          refNo: 'LF-2026-092',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-03-27',
          counterparty: 'HydroPure Enviro Systems Pvt. Ltd.',
          amountCr: 0.09,
          narration:
            'Detailed Engineering Project Report (DPR) for mandatory Ankleshwar Unit 1 ZLD ETP Upgrade required under GPCB/ANK/2026/402; binding turnkey capex quote locked at ₹4.50 Cr payable upfront.',
        },
        {
          refNo: 'LF-2026-104',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-03-29',
          counterparty: 'Rao & Co. Labour Law Consultants',
          amountCr: 0.05,
          narration: 'Annual PF, ESIC, and Gujarat Labour Welfare Fund statutory return filing fees.',
        },
        {
          refNo: 'LF-2026-111',
          ledger: 'GL 52400 — Legal Fees',
          date: '2026-04-12',
          counterparty: 'Deshmukh & Mehta Law Chambers',
          amountCr: 0.1,
          narration: 'Fee for formal audit legal representation opinion letter (ref DMLC/NCIL/AUDIT-OP/2026-04).',
        },
      ],
      footnote:
        'Total Closing Provisions (GL 24100): ₹1.80 Cr. Total FY 2025–26 Legal & Professional Fees (GL 52400): ₹0.88 Cr (reconciled to Trial Balance).',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      kind: 'document',
      title: 'Extracts of Audit Committee Minutes & Executive Finance Sub-Committee Note',
      category: 'Governance Minutes',
      date: '2026-04-05',
      summary:
        'Minutes showing Audit Committee was told there were zero environmental/regulatory exposures, contrasted with an executive note detailing Unit 1 revenue dependence (70%) and the ₹14.50 Cr liquidity ceiling.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves intentional withholding of environmental notices from Independent Directors / Audit Committee (triggering immediate TCWG escalation under SA 250 ¶22–24) and quantifies the ₹14.50 Cr liquidity ceiling against ₹18.00 Cr mandatory outflows, establishing Material Uncertainty Related to Going Concern under SA 570.',
      issuer: 'Secretarial Department, Narmada ChemTech Industries Ltd.',
      referenceNo: 'NCIL/MIN/AC-EXCO/2026-Q4',
      sections: [
        {
          heading: 'Part A — Audit Committee Meeting No. 4/2025–26 (Held 28 March 2026)',
          paragraphs: [
            'Present: Ms. Rekha Sundaram (Chairperson — Independent Director), Mr. D. K. Joshi (Independent Director), Mr. S. Narayanan (Independent Director). By Invitation: Harish Kulkarni (CFO).',
            'Agenda Item 4 — Review of Statutory Compliance & Contingent Liabilities: Ms. Sundaram specifically inquired whether any Pollution Control Board, NGT, labour, or tax notices had been received during Q4 FY 2025–26. The CFO confirmed that "apart from the routine ₹1.80 Crore Income Tax assessment fully provided in the books, Narmada ChemTech has no pending regulatory penalties, environmental notices, or closure threats requiring Board attention or financial disclosure."',
            'Audit Observation: Both GPCB/ANK/2026/402 (dated 14 Feb 2026) and NGT/WZ/2026/719 (dated 19 Mar 2026) had already been received prior to this meeting, yet neither was disclosed to the Audit Committee.',
          ],
        },
        {
          heading: 'Part B — Confidential Executive Finance Note (Dated 05 April 2026 — MD & CFO Only)',
          paragraphs: [
            'Attendees: Vikramaditya Nair (Managing Director) and Harish Kulkarni (CFO). Independent Directors were NOT invited or copied.',
            'Liquidity & Covenant Review: Ankleshwar Unit 1 generates ₹252.00 Crore (70.0%) of total company revenue (₹360.00 Crore). Available liquidity stands at strictly ₹14.50 Crore (Unrestricted Cash & Bank Balances ₹6.50 Crore + Undrawn Sanctioned Working Capital Limit ₹8.00 Crore with State Industrial Bank). Existing term-loan covenants prohibit fresh unsecured debt while Debt/EBITDA sits at 3.85x (covenant cap: 4.00x).',
            'Action Recorded by MD: "If environmental penalties and mandatory ETP upgrade payments must be funded out of existing reserves before Q2 bank refinancing, cash outlays will breach our ₹14.50 Crore liquidity ceiling and force Unit 1 shutdown. Ensure these notices remain off the FY 2025–26 Balance Sheet and away from the Audit Committee pack until the refinancing term sheet is signed in June 2026."',
          ],
        },
      ],
      footerNote: 'Executive Finance Note obtained during subsequent-events minutes review under SA 250 ¶14.',
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      kind: 'email',
      title: 'Email Thread: CFO Scope Pushback & Junior Auditor Escalation Query',
      category: 'Client & Team Correspondence',
      date: '2026-04-16',
      summary:
        'CFO argues environmental laws fall outside financial audit scope and downplays K. V. Trivedi’s NGT fee; Audit Senior asks whether to report directly to Ankleshwar Police & GPCB tonight.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly tests both SA 250 ¶6(b)/¶18–21 duties once non-compliance is identified AND ICAI Code of Ethics confidentiality / SA 250 ¶22–28 escalation hierarchy (Audit Committee first — rejecting unilateral police/regulator tip-off and rejecting silent resignation).',
      subject: 'RE: FY 2025-26 Audit Queries — Statutory Notices, GL 52400 & Escalation',
      thread: [
        {
          id: 'msg-1',
          from: 'Harish Kulkarni <h.kulkarni@narmadachemtech.in> (CFO)',
          to: 'Engagement Partner Arvind Verma <averma@svaca.in> (Engagement Partner)',
          cc: 'Audit Manager <manager@svaca.in>',
          timestamp: '14 April 2026, 17:42 IST',
          body: [
            'Dear Arvind,',
            'I am surprised your team is spending hours dissecting GPCB and Factories Act notices. Under SA 250, an auditor’s statutory mandate is strictly financial statements—only Income Tax affects numbers directly. Pollution Control Board and Factories Act rules are purely technical operational regulations outside your scope.',
            'We have already booked the ₹1.80 Cr Income Tax order in full. Regarding the ₹10.00 Cr GPCB notice, we plan to negotiate a reduced settlement over the next 12 months, so accruing a provision today would needlessly wipe out half our reported profit and spook our bankers. As for voucher LF-2026-088 (₹0.28 Cr to Advocate K. V. Trivedi), that was merely an exploratory fee on a routine regional groundwater survey—there is nothing reportable for FY 2025–26.',
            'Please close the audit file with an unmodified report by Friday so we can file our refinancing pack.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Rohini Deshpande <rohini.d@svaca.in> (Audit Senior)',
          to: 'Audit Manager <manager@svaca.in>',
          timestamp: '16 April 2026, 10:15 IST',
          body: [
            'Hi Manager,',
            'I just compared the CFO’s email against GL 52400 (voucher LF-2026-088) and the Audit Committee minutes in EX-04. The CFO is blatantly misrepresenting K. V. Trivedi’s invoice—the narration explicitly cites a mandatory ₹3.50 Cr NGT groundwater remediation order dated 19 March 2026, and BOTH the GPCB and NGT orders were intentionally concealed from Independent Directors on 28 March 2026.',
            'Given the public-health hazard of untreated toxic effluent and deliberate executive concealment, shouldn’t I immediately forward our working papers to the Ankleshwar Superintendent of Police and the GPCB Regional Officer this evening before approaching the Audit Committee? Alternatively, should we just submit a quiet resignation letter tonight to avoid liability?',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      kind: 'table',
      title: 'Plant Employee Attendance & Canteen Subsidy Summary (Q4 FY 2025–26)',
      category: 'HR & Administration (Routine)',
      date: '2026-04-03',
      summary:
        'Routine quarterly HR payroll summary covering headcount, shift attendance percentages, and subsidized employee canteen expenditure across Unit 1 and Unit 2.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine attendance (96.4% average) and ₹0.24 Cr canteen subsidy are immaterial, reconciled to HR budgets, and have zero bearing on SA 250 statutory non-compliance, Ind AS 37 provisions, or Going Concern.',
      unitNote: 'Subsidy amounts in ₹ Crore; attendance in %',
      columns: [
        { key: 'unit', label: 'Plant Location', type: 'text', filterable: true },
        { key: 'month', label: 'Month', type: 'text' },
        { key: 'headcount', label: 'Active Staff', type: 'number', align: 'right' },
        { key: 'attendancePct', label: 'Attendance %', type: 'percent', align: 'right' },
        { key: 'canteenCr', label: 'Canteen Subsidy (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { unit: 'Unit 1 — Ankleshwar', month: 'Jan 2026', headcount: 412, attendancePct: 96.1, canteenCr: 0.05 },
        { unit: 'Unit 1 — Ankleshwar', month: 'Feb 2026', headcount: 415, attendancePct: 96.8, canteenCr: 0.05 },
        { unit: 'Unit 1 — Ankleshwar', month: 'Mar 2026', headcount: 414, attendancePct: 95.9, canteenCr: 0.05 },
        { unit: 'Unit 2 — Dahej', month: 'Jan 2026', headcount: 198, attendancePct: 97.0, canteenCr: 0.03 },
        { unit: 'Unit 2 — Dahej', month: 'Feb 2026', headcount: 201, attendancePct: 96.4, canteenCr: 0.03 },
        { unit: 'Unit 2 — Dahej', month: 'Mar 2026', headcount: 200, attendancePct: 96.2, canteenCr: 0.03 },
      ],
      footnote: 'Total Q4 Canteen Subsidy: ₹0.24 Cr (within approved annual HR budget of ₹0.96 Cr).',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      kind: 'document',
      title: 'ISO 9001:2015 Surveillance Certificate — Export Packaging Division',
      category: 'Quality Certification (Routine)',
      date: '2026-03-10',
      summary:
        'Clean third-party quality surveillance certificate for export drum labelling and pallet barcode compliance issued to Unit 2 (Dahej).',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Covers voluntary ISO 9001 packaging quality standards with zero non-conformities; does not address environmental effluent statutes, NGT orders, Factories Act safety notices, or financial statement provisions.',
      issuer: 'Meridian Quality Certification India Pvt. Ltd.',
      referenceNo: 'MQCI/ISO9001/2026/8821',
      sections: [
        {
          heading: 'Surveillance Audit Outcome',
          paragraphs: [
            'This is to certify that the Export Packaging & Dispatch Labelling Process at Unit 2 (Dahej SEZ) of Narmada ChemTech Industries Ltd. underwent its annual ISO 9001:2015 Quality Management System surveillance audit on 06–07 March 2026.',
            'Result: Zero major or minor non-conformities observed across HDPE drum sealing, GHS hazard label durability, and barcode traceability. Certificate remains valid through 09 March 2028.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Total Unrecorded Ind AS 37 Provisions Required',
      prompt:
        'Cross-examine EX-01, EX-02, and EX-03 to determine the TOTAL additional Ind AS 37 provision (in ₹ Crore) that Narmada ChemTech must recognise in the FY 2025–26 financial statements for probable (>50%) statutory outflows not yet recorded in GL 24100. (Exclude already-booked provisions and exposures that qualify only as Contingent Liabilities.)',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 8.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 13.5,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      solutionSteps:
        '1. GPCB Effluent Penalty (GPCB/ANK/2026/402 — EX-01 & EX-02): Assessed at 85% probable outflow, currently ₹0.00 Cr booked in GL 24100 → Unrecorded Provision = ₹10.00 Cr.\n' +
        '2. Omitted NGT Groundwater Remediation Order (NGT/WZ/2026/719 — discovered via Legal Fees Voucher LF-2026-088 in EX-03): Mandatory non-stayable interim compensation deposit assessed at 90% probable outflow, currently ₹0.00 Cr booked → Unrecorded Provision = ₹3.50 Cr.\n' +
        '3. Factories Act Notice (FACT/GUJ/2026/118 — ₹2.40 Cr): Counsel assesses 35% probability (Possible, NOT Probable) → Disclose as Contingent Liability under Ind AS 37 ¶27–28; do NOT accrue (₹0.00 Cr).\n' +
        '4. Income Tax Order (IT/CPC/2026/911 — ₹1.80 Cr): Direct-effect law already fully booked in GL 24100 (PROV-01) → Unrecorded amount = ₹0.00 Cr.\n' +
        'Total Unrecorded Ind AS 37 Provisions Required = ₹10.00 Cr + ₹3.50 Cr = ₹13.50 Cr (964.3% of ₹1.40 Cr Overall Materiality).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (PBT) After Required Provisions',
      prompt:
        'Starting from Draft Profit Before Tax (₹28.00 Cr), calculate the true Adjusted Profit Before Tax (in ₹ Crore) after recording all unrecorded probable Ind AS 37 statutory provisions identified across the exhibits.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 19.40)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 14.5,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      solutionSteps:
        'Draft Profit Before Tax = ₹28.00 Cr.\n' +
        'Less: Unrecorded GPCB Penalty Provision (85% probable) = ₹10.00 Cr.\n' +
        'Less: Unrecorded NGT Interim Remediation Provision (90% probable, per LF-2026-088 in EX-03) = ₹3.50 Cr.\n' +
        '(Note: The ₹4.50 Cr ZLD ETP Upgrade is future capital expenditure—not a current P&L provision—and the ₹2.40 Cr Factories Act notice is a Contingent Liability.)\n' +
        'Adjusted Profit Before Tax = ₹28.00 Cr − ₹13.50 Cr = ₹14.50 Cr (a 48.21% reduction in reported profitability).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Immediate Mandatory Compliance Cash Shortfall (SA 570 Going Concern Test)',
      prompt:
        'To prevent Unit 1 closure (70% of revenue) and comply with mandatory tribunal orders, Narmada ChemTech must fund the GPCB penalty, the omitted NGT interim remediation deposit, AND the mandatory Unit 1 ZLD ETP capital upgrade. Compare total immediate mandatory environmental cash outflows against the ₹14.50 Cr available liquidity buffer (EX-04) and compute the resulting Liquidity Shortfall (in ₹ Crore).',
      formatHint: 'Enter positive shortfall in ₹ Crore up to 2 decimal places (e.g., 2.15)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.5,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'Immediate Mandatory Cash Outflows:\n' +
        '• GPCB Effluent Penalty (GPCB/ANK/2026/402): ₹10.00 Cr\n' +
        '• Omitted NGT Interim Groundwater Compensation Deposit (NGT/WZ/2026/719 via LF-2026-088): ₹3.50 Cr\n' +
        '• Mandatory Unit 1 ZLD ETP Upgrade Capex (required to avert Closure Order, per EX-01 & LF-2026-092): ₹4.50 Cr\n' +
        'Total Immediate Mandatory Outflows = ₹10.00 + ₹3.50 + ₹4.50 = ₹18.00 Cr.\n' +
        'Available Liquidity Buffer (EX-04: ₹6.50 Cr Cash + ₹8.00 Cr Undrawn WC Line) = ₹14.50 Cr.\n' +
        'Projected Liquidity Shortfall = ₹18.00 Cr − ₹14.50 Cr = ₹3.50 Cr. Combined with bank debt covenants capping new unsecured debt (Debt/EBITDA at 3.85x vs. 4.00x limit) and Unit 1 representing 70% of revenue, this creates a Material Uncertainty Related to Going Concern under SA 570.',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Ind AS 37 Contingent Liability Requiring Footnote Disclosure Only',
      prompt:
        'Determine the total statutory penalty exposure (in ₹ Crore) that does NOT meet the probable recognition threshold for a Balance Sheet provision under Ind AS 37, and must instead be disclosed strictly as a Contingent Liability in the Notes to Accounts.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 4.75)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.4,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      solutionSteps:
        'Factories Act Safety Notice (FACT/GUJ/2026/118 — EX-01 & EX-02): Proposed penalty of ₹2.40 Cr is actively contested with corroborating DCS maintenance-purge logs; external legal counsel assesses outflow probability at 35% (Possible, NOT Probable >50%).\n' +
        'Under Ind AS 37 ¶27–28, a Contingent Liability is NOT recognised on the Balance Sheet, but must be disclosed in the Notes to Accounts (nature, estimate of financial effect = ₹2.40 Cr, and uncertainties).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select audit items across the regulatory notices, legal fees ledger (GL 52400), and governance minutes to vouch management’s compliance assertions. Aim to test at least 4 high-risk items (you may also test routine control items to confirm completeness).',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'GPCB/ANK/2026/402',
        area: 'Environmental Regulatory Notice (Unit 1)',
        description: 'GPCB Toxic Effluent Penalty & 30-Day Closure Show-Cause Notice',
        recordedAmountLabel: 'Booked: ₹0.00 Cr (Notice: ₹10.00 Cr)',
        vouchingResult:
          'Vouched original GPCB Order dated 14 Feb 2026 and lab split-sample sheet (COD 2,480 mg/L vs. 250 mg/L limit). Confirmed penalty of ₹10.00 Cr payable in 60 days plus 30-day Unit 1 Closure Show-Cause Notice unless penalty is paid and ₹4.50 Cr ZLD ETP upgrade is contracted. Deshmukh & Mehta (EX-02) assess 85% outflow probability. Nil balance in GL 24100 (PROV-02).',
        linkedExhibitId: 'EX-01',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'FACT/GUJ/2026/118',
        area: 'Industrial Safety Notice (Unit 2)',
        description: 'Factories Act Secondary Gas-Scrubber Interlock Notice',
        recordedAmountLabel: 'Booked: ₹0.00 Cr (Notice: ₹2.40 Cr)',
        vouchingResult:
          'Vouched Factories Inspectorate Notice dated 04 Mar 2026 (proposed ₹2.40 Cr penalty) against Bay 2 DCS maintenance-purge logs and external counsel opinion (EX-02). Probability assessed at 35% (Possible, not Probable). Nil Balance Sheet accrual is appropriate, but draft Notes to Accounts omit any Contingent Liability disclosure.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'IT/CPC/2026/911',
        area: 'Direct Tax Assessment (SA 250 ¶6(a))',
        description: 'Income Tax Section 143(3) / 43B Disallowance Order',
        recordedAmountLabel: 'Booked: ₹1.80 Cr (Order: ₹1.80 Cr)',
        vouchingResult:
          'Vouched Income Tax Assessment Order dated 18 Jan 2026 (₹1.80 Cr net demand) directly to GL 24100 (PROV-01: ₹1.80 Cr) and Deshmukh & Mehta legal confirmation (EX-02). Direct-effect tax liability is accurately and completely recognised with zero audit exception.',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
      {
        id: 'SMP-04',
        referenceCode: 'LF-2026-088',
        area: 'Legal Fees Ledger (GL 52400)',
        description: '₹0.28 Cr Payment to K. V. Trivedi & Associates (Specialist NGT Counsel)',
        recordedAmountLabel: 'Legal Fee: ₹0.28 Cr (Omitted Order)',
        vouchingResult:
          'Vouched payment voucher LF-2026-088 dated 24 Mar 2026 (authorized via MD discretionary imprest) and attached counsel engagement memo. Uncovered an omitted National Green Tribunal (Western Zone) Order No. NGT/WZ/2026/719 dated 19 Mar 2026 directing a mandatory, non-stayable ₹3.50 Cr interim hazardous groundwater remediation deposit within 45 days (90% probable outflow). Completely omitted from EX-01, EX-02, EX-04, and GL 24100.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'NCIL/MIN/AC-EXCO',
        area: 'Governance Minutes & Liquidity Buffer',
        description: 'Audit Committee Minutes (28 Mar) vs. Executive Finance Note (05 Apr)',
        recordedAmountLabel: 'Liquidity Buffer: ₹14.50 Cr',
        vouchingResult:
          'Cross-checked Audit Committee minutes (28 Mar 2026) against Executive Finance Note (05 Apr 2026) and HydroPure DPR voucher LF-2026-092 (binding ₹4.50 Cr ZLD ETP capex). Confirmed CFO explicitly told Independent Directors there were zero environmental notices, while MD instructed keeping notices off the Balance Sheet because Unit 1 generates 70% of revenue (₹252.00 Cr) and available liquidity is capped at ₹14.50 Cr with Debt/EBITDA at 3.85x vs. 4.00x bank covenant.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'LF-2026-061',
        area: 'Legal Fees Ledger (Routine Control)',
        description: '₹0.06 Cr Payment to Patel & Shah Patent Attorneys',
        recordedAmountLabel: 'Legal Fee: ₹0.06 Cr',
        vouchingResult:
          'Vouched invoice and official IP India renewal receipts for four agro-chemical formulation trademarks. Routine intellectual property maintenance expense properly expensed in FY 2025–26 with no contingent litigation or statutory non-compliance.',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'FND-01',
        title: 'Finding 1 — Undisclosed Environmental Penalties & Omitted NGT Order',
        prompt:
          'Document the Condition (what audit testing found across notices and legal fees), Criteria (applicable SA 250 and Ind AS 37 requirements), and Effect (quantitative misstatement and opinion impact).',
        conditionPlaceholder:
          'State the specific unrecorded statutory orders found across EX-01, EX-02, and GL 52400...',
        criteriaPlaceholder:
          'Cite SA 250 ¶6(b)/¶14/¶18–21 and Ind AS 37 recognition vs. contingent liability rules...',
        effectPlaceholder:
          'Quantify the understatement of provisions, overstatement of PBT, and SA 705 impact if unadjusted...',
        modelCondition:
          'Management recorded ₹0.00 Cr for environmental provisions despite (a) GPCB Order GPCB/ANK/2026/402 (₹10.00 Cr effluent penalty; 85% probable per EX-02), and (b) omitted NGT Order NGT/WZ/2026/719 (₹3.50 Cr mandatory non-stayable interim groundwater remediation deposit; 90% probable), discovered solely by vouching legal fee voucher LF-2026-088 (₹0.28 Cr to K. V. Trivedi & Associates). Additionally, the ₹2.40 Cr Factories Act notice (35% possible) is omitted from Contingent Liability notes.',
        modelCriteria:
          'Under SA 250 ¶6(b), ¶14, and ¶18–21, environmental and factory laws are central to a chemical manufacturer’s operations; once non-compliance is identified, the auditor must inspect regulatory correspondence, scrutinize legal fees for omitted claims, and evaluate financial statement impact. Under Ind AS 37 ¶14, probable (>50%) present obligations must be accrued as provisions, while possible (≤50%) obligations require Contingent Liability disclosure under Ind AS 37 ¶27–28.',
        modelEffect:
          'Provisions are understated and Draft PBT (₹28.00 Cr) is overstated by ₹13.50 Cr (964.3% of ₹1.40 Cr materiality), reducing true Adjusted PBT by 48.2% to ₹14.50 Cr. Notes omit ₹2.40 Cr Contingent Liability. Failure to adjust warrants a Qualified or Adverse Opinion under SA 705 (Revised) and SA 250 ¶25.',
      },
      {
        id: 'FND-02',
        title: 'Finding 2 — Unit 1 Closure Threat & Going Concern Liquidity Shortfall',
        prompt:
          'Record the Going Concern risk emerging from Unit 1’s closure notice, mandatory ETP capex, and bank debt covenants.',
        conditionPlaceholder:
          'Summarize the plant revenue dependency, total mandatory cash outflows, and available liquidity ceiling...',
        criteriaPlaceholder:
          'Cite SA 570 (Revised) Going Concern evaluation and separate MURGC reporting rules...',
        effectPlaceholder:
          'State the cash shortfall, covenant risk, and exact audit report presentation required...',
        modelCondition:
          'GPCB/ANK/2026/402 issues a 30-day Closure Show-Cause Notice for Ankleshwar Unit 1 (₹252.00 Cr = 70% of revenue). Mandatory immediate cash outflows total ₹18.00 Cr (₹10.00 Cr GPCB penalty + ₹3.50 Cr NGT deposit + ₹4.50 Cr mandatory ZLD ETP upgrade per LF-2026-092), exceeding Narmada ChemTech’s ₹14.50 Cr liquidity buffer (EX-04) by ₹3.50 Cr while bank Debt/EBITDA sits at 3.85x vs. a 4.00x covenant ceiling.',
        modelCriteria:
          'SA 570 (Revised) ¶18–22 requires evaluating events or conditions casting significant doubt on Going Concern. Where a Material Uncertainty exists and is adequately disclosed by management, the auditor must include a separate section titled "Material Uncertainty Related to Going Concern" (NEVER an Emphasis of Matter). If adequate disclosure is refused, a Qualified or Adverse Opinion under SA 705 is mandatory.',
        modelEffect:
          'A ₹3.50 Cr immediate liquidity shortfall coupled with potential shutdown of 70% of operating revenue creates a Material Uncertainty Related to Going Concern that is currently completely concealed from financial statement users.',
      },
      {
        id: 'FND-03',
        title: 'Finding 3 — Intentional Concealment from Audit Committee & Escalation Protocol',
        prompt:
          'Document executive concealment of environmental orders from Independent Directors and the compliant escalation protocol.',
        conditionPlaceholder:
          'Compare CFO’s 28 March Audit Committee statement with the 05 April MD/CFO finance note...',
        criteriaPlaceholder:
          'Cite SA 250 ¶22–28, SA 260, and ICAI Code of Ethics confidentiality duties...',
        effectPlaceholder:
          'Explain why immediate TCWG escalation is mandatory and why unilateral police/regulator tip-off breaches confidentiality...',
        modelCondition:
          'On 28 March 2026, CFO Harish Kulkarni falsely informed the Audit Committee (EX-04 Part A) that no environmental or regulatory notices existed, despite holding GPCB/ANK/2026/402 (14 Feb) and NGT/WZ/2026/719 (19 Mar). On 05 April 2026 (EX-04 Part B), the MD and CFO explicitly instructed keeping both notices off the Balance Sheet and away from Independent Directors until bank refinancing closes.',
        modelCriteria:
          'Under SA 250 ¶22–24, intentional and material non-compliance involving senior management must be communicated immediately to Those Charged With Governance (Audit Committee). Under SA 250 ¶28 and the ICAI Code of Ethics (Confidentiality), the auditor must NOT unilaterally disclose client confidential information to local police or regulators unless a specific statutory duty overrides confidentiality.',
        modelEffect:
          'Executive integrity is compromised, elevating fraud/management-override risk and prohibiting reliance on management representations alone. Immediate confidential written escalation to the Audit Committee Chairperson is mandatory; silent resignation or unauthorized police/GPCB tip-off would violate professional standards.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'SA 250 ¶6 Statutory Bifurcation & Auditor Responsibility',
      context:
        'The CFO claims in EX-05 that Pollution Control Board and Factories Act notices are "purely technical operational laws outside the scope of a financial statement audit under SA 250", leaving only the Income Tax Act within your mandate.',
      prompt:
        'How must the audit team classify the Income Tax Act versus the Environmental Protection / Water / Factories Acts under SA 250 ¶6, and what is your exact audit responsibility for each category?',
      options: [
        {
          id: 'opt-a',
          text: 'Income Tax Act = SA 250 ¶6(a) (direct FS effect; obtain sufficient evidence); Environment/Water/Factories Acts = ¶6(b) (indirect laws—specified inquiry & correspondence review under ¶14, full impact check under ¶18–21).',
        },
        {
          id: 'opt-b',
          text: 'Accept the CFO’s bifurcation that only the Income Tax Act falls within SA 250, while excluding all GPCB, NGT, and Factories Act orders from financial audit procedures because environmental engineering compliance belongs exclusively to technical safety auditors.',
        },
        {
          id: 'opt-c',
          text: 'Classify all four statutes—Income Tax, Environmental Protection, Water, and Factories Acts—uniformly under SA 250 ¶6(a) as direct-effect laws requiring the statutory auditor to conduct independent chemical lab testing of effluent across every production batch.',
        },
        {
          id: 'opt-d',
          text: 'Classify the Environmental Protection and Factories Acts under SA 250 ¶6(b) as indirect laws, which limits the auditor strictly to obtaining a written management representation letter and prohibits inspecting regulatory correspondence or legal fee ledgers.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 250 ¶6(a)–(b), ¶13–14, ¶18–21',
      debriefExplanation:
        'SA 250 ¶6 draws a fundamental distinction: ¶6(a) covers laws with a direct effect on material financial statement amounts and disclosures (such as the Income-tax Act, 1961 — where the auditor obtains sufficient appropriate audit evidence under ¶13). ¶6(b) covers laws that do not have a direct effect on determining FS amounts but whose compliance is fundamental to operating aspects, ability to continue business, or avoiding material penalties (such as the Environment (Protection) Act, 1986, Water Act, 1974, and Factories Act, 1948). Under ¶14, the auditor performs specified procedures (inquiring of management/TCWG and inspecting regulatory correspondence—which naturally extends to legal fee ledgers when completeness is suspect). Crucially, once non-compliance is identified or suspected, ¶18–21 requires full evaluation of financial effects (provisions, contingent liabilities, and going concern).',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Ind AS 37 Accounting Treatment & SA 570 Going Concern Impact',
      context:
        'You have completed vouching EX-01, EX-02, EX-03 (including GL 52400 legal fees), and EX-04 (liquidity ceiling and Unit 1 revenue dependence).',
      prompt:
        'Which financial reporting and audit-opinion conclusion accurately reflects Ind AS 37 and SA 570 for all identified statutory exposures?',
      options: [
        {
          id: 'opt-a',
          text: 'Provide under Ind AS 37 for probable GPCB penalty & omitted NGT order; disclose possible Factories Act notice as Contingent Liability; report Unit 1 closure/liquidity risk in a separate SA 570 MURGC section (NOT EoM).',
        },
        {
          id: 'opt-b',
          text: 'Require a Balance Sheet provision for the GPCB penalty, the Factories Act safety notice, the omitted NGT order, and the future ZLD ETP capital upgrade combined, while adding an Emphasis of Matter paragraph under SA 706 to highlight the plant closure show-cause notice.',
        },
        {
          id: 'opt-c',
          text: 'Disclose the GPCB penalty, the Factories Act notice, and the NGT order strictly as Contingent Liabilities in the Notes without impacting Profit Before Tax because management intends to file appeals, and omit Going Concern disclosures until GPCB executes physical power disconnection.',
        },
        {
          id: 'opt-d',
          text: 'Require a Balance Sheet provision solely for the disclosed GPCB penalty while excluding the omitted NGT order until management formally receives a legal opinion from Deshmukh & Mehta, and treat Unit 1 liquidity as a Key Audit Matter rather than a Going Concern uncertainty.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'Ind AS 37 ¶14 & ¶27–28; SA 570 (Revised) ¶18–22; SA 705 (Revised)',
      debriefExplanation:
        'Under Ind AS 37 ¶14, both the GPCB effluent penalty (₹10.00 Cr, 85% probable) and the omitted NGT groundwater remediation order (₹3.50 Cr, 90% probable, discovered in EX-03 LF-2026-088) are probable present obligations from past events requiring immediate Balance Sheet provisions (₹13.50 Cr total). The ₹4.50 Cr ZLD ETP upgrade is future capital expenditure (affects cash flow/Going Concern, not an Ind AS 37 P&L provision). The Factories Act notice (₹2.40 Cr, 35% possible) is strictly a Contingent Liability under Ind AS 37 ¶27–28. Because mandatory outflows (₹18.00 Cr) exceed available liquidity (₹14.50 Cr) by ₹3.50 Cr alongside a 30-day Closure Show-Cause Notice on Unit 1 (70% of revenue), a Material Uncertainty Related to Going Concern exists—which SA 570 mandates presenting in a dedicated separate section (NEVER an Emphasis of Matter), or modifying the opinion under SA 705 if management refuses adequate disclosure.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Escalation Hierarchy: Audit Committee (TCWG) vs. External Confidentiality Breach',
      context:
        'Audit Senior Rohini Deshpande (EX-05) found that the MD and CFO concealed both the GPCB and NGT orders from Independent Directors on 28 March 2026, and asks whether to immediately report the company to Ankleshwar Police and the GPCB Regional Officer tonight or resign quietly.',
      prompt:
        'What is the professionally compliant escalation action under SA 250 ¶22–28 and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-a',
          text: 'Escalate non-compliance & concealment in writing to Audit Committee/TCWG (SA 250 ¶22–24); prohibit unilateral tip-offs to police/regulators unless statutory duty overrides ICAI confidentiality (SA 250 ¶28).',
        },
        {
          id: 'opt-b',
          text: 'Instruct Rohini to email the audit working papers to the Ankleshwar Superintendent of Police and GPCB Regional Officer immediately before contacting the Audit Committee, because environmental pollution overrides all professional confidentiality duties automatically.',
        },
        {
          id: 'opt-c',
          text: 'Submit a quiet resignation letter tonight citing "pre-occupation with other assignments" without communicating the concealed NGT order or GPCB closure notice to the Audit Committee, thereby avoiding client conflict and legal exposure.',
        },
        {
          id: 'opt-d',
          text: 'Restrict escalation strictly to the Managing Director first, because under SA 250 the auditor is barred from approaching Independent Directors on the Audit Committee until the Managing Director grants written consent.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-03', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 250 ¶22–24 & ¶28; SA 260 (Revised); ICAI Code of Ethics (Confidentiality)',
      debriefExplanation:
        'Because senior management (both MD and CFO) is directly implicated in intentional concealment from Independent Directors (EX-04), SA 250 ¶22–24 mandates immediate communication directly to Those Charged With Governance (the Audit Committee Chairperson). Under SA 250 ¶28 and the ICAI Code of Ethics (Clause (1) of Part I of Second Schedule to the Chartered Accountants Act, 1949), client confidentiality strictly forbids unilateral tip-offs to local police or regulators unless a specific statutory provision legally compels external disclosure. Quiet resignation without TCWG communication and proper audit-reporting follow-through is equally non-compliant.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Appeal & Technical-Scope Pushback',
      context:
        'During the audit closing conference, CFO Harish Kulkarni challenges your draft audit adjustments with a partially reasonable commercial argument.',
      dialogue: [
        {
          speaker: 'Harish Kulkarni',
          role: 'Chief Financial Officer, Narmada ChemTech Industries Ltd.',
          statement:
            'Be practical—every chemical plant in Ankleshwar receives GPCB show-cause notices and negotiates them down over 12–18 months. You even agree we don’t have to accrue the ₹2.40 Cr Factories Act notice because we are contesting it! Why are you treating the ₹10.00 Cr GPCB order and the ₹3.50 Cr NGT interim levy differently when our lawyers have filed stay petitions on both? If you force a ₹13.50 Cr hit to P&L right before refinancing, you will single-handedly trigger our bank covenant default—and besides, environmental compliance isn’t even a direct-effect financial law under SA 250!',
        },
      ],
      prompt:
        'Select the most rigorous, standards-compliant response to the CFO’s argument.',
      options: [
        {
          id: 'opt-a',
          text: 'Factories Act (35%) is Contingent Liability; GPCB (85%) & omitted NGT order (90%, LF-2026-088) cross Ind AS 37 probable (>50%) bar—require full FS provision (SA 250 ¶18–21) & SA 570 GC review despite refinancing.',
        },
        {
          id: 'opt-b',
          text: 'Agree to defer the ₹3.50 Cr NGT provision until FY 2026–27 since Deshmukh & Mehta did not opine on it, and accept a compromise 50% provision (₹5.00 Cr) on the GPCB order so Narmada ChemTech avoids breaching its bank refinancing covenant.',
        },
        {
          id: 'opt-c',
          text: 'Concede that filing an appellate stay petition automatically lowers any statutory penalty from "probable" to "possible" under Ind AS 37, and convert all three environmental and safety notices into a single aggregate Contingent Liability note.',
        },
        {
          id: 'opt-d',
          text: 'Insist that all ₹15.90 Cr of regulatory notices (GPCB, NGT, and Factories Act) plus the ₹4.50 Cr ETP upgrade must be expensed immediately in P&L because SA 250 requires conservative worst-case accrual whenever an indirect law is breached.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.0,
      standardReference: 'SA 250 ¶6(b), ¶18–21; Ind AS 37 ¶14 & ¶27–28; SA 570 (Revised)',
      debriefExplanation:
        'The CFO’s comparison to the Factories Act notice is superficially plausible—both are contested—but Ind AS 37 turns on objective probability of outflow (>50%), NOT the mere filing of an appeal. Independent evidence shows 35% for Factories Act (Contingent Liability), versus 85% for GPCB (EX-02) and 90% non-stayable interim deposit for NGT (EX-03 LF-2026-088). Bank refinancing convenience can never justify omitting material liabilities or suppressing Going Concern disclosures.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Engagement Partner & Reporting Format Pushback',
      context:
        'Following the Audit Committee briefing, the Audit Committee Chairperson agrees to force management to disclose the Going Concern uncertainty in Note 38—but the Board still refuses to book the ₹13.50 Cr provisions in P&L before refinancing. A colleague proposes a shortcut.',
      dialogue: [
        {
          speaker: 'Engagement Partner Vikram Rao',
          role: 'Senior Audit Manager (Peer Reviewer)',
          statement:
            'Look, if the Audit Committee gets management to put a thorough Going Concern footnote in Note 38, why not just issue an Unmodified Opinion with an "Emphasis of Matter" paragraph pointing to Note 38 and Note 39 (where management explains the ₹13.50 Cr environmental disputes)? And if management refuses even Note 38, we should bypass the Board and email the GPCB and local police directly before withdrawing.',
        },
      ],
      prompt:
        'How must you refute this proposal to keep the firm fully compliant with SA 570, SA 705, SA 250, and ICAI ethical standards?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both: footnotes NEVER cure ₹13.50 Cr unbooked provisions (9.6× mat. → Qualified/Adverse, SA 705 & SA 250 ¶25); SA 570 MURGC must be a separate section (NOT EoM); police/GPCB tip-off breaches SA 250 ¶28 confidentiality.',
        },
        {
          id: 'opt-b',
          text: 'Accept the Emphasis of Matter paragraph for Going Concern under SA 706 because Note 38 provides full disclosure, while issuing an Unmodified Opinion on the unbooked ₹13.50 Cr provisions once management adds a detailed footnote explaining the appeals.',
        },
        {
          id: 'opt-c',
          text: 'Issue a Disclaimer of Opinion solely because the CFO omitted NGT Order 719 from EX-01, and immediately report the MD and CFO to Ankleshwar Police under SA 250 ¶28 before signing the Auditor’s Report.',
        },
        {
          id: 'opt-d',
          text: 'Include the Going Concern uncertainty inside the Key Audit Matters section without modifying the opinion on the ₹13.50 Cr unrecorded provisions, provided the Audit Committee signs an indemnity letter holding the audit firm harmless.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 705 (Revised); SA 570 (Revised) ¶22–23; SA 250 ¶25 & ¶28; ICAI Code of Ethics',
      debriefExplanation:
        'Three foundational CA Final rules intersect here: (1) Disclosure in footnotes NEVER cures recognition misstatements (Ind AS 1 / SA 705)—leaving ₹13.50 Cr of probable provisions unbooked (9.6× materiality, nearly halving PBT) mandates a Modified Opinion (Qualified or Adverse under SA 705 & SA 250 ¶25). (2) Under SA 570 (Revised), Material Uncertainty Related to Going Concern is presented in a **separate section** ("Material Uncertainty Related to Going Concern")—NEVER as an Emphasis of Matter (and if Going Concern disclosure itself is omitted, a Qualified/Adverse opinion is required). (3) Under SA 250 ¶28 & ICAI Code of Ethics, unauthorized external tip-off to police/GPCB without a specific statutory reporting mandate is a confidentiality breach.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Task 1 — Technical Audit Memorandum: Provision vs. Contingent Liability & Going Concern Evaluation',
      prompt:
        'Draft a formal Technical Audit Memorandum to the Engagement Partner evaluating all four statutory exposures of Narmada ChemTech Industries Ltd. for FY 2025–26. Your memorandum must: (1) apply the SA 250 ¶6 bifurcation across all statutes; (2) justify exact Ind AS 37 accounting treatment (Provision vs. Contingent Liability vs. Capital Expenditure) with reconciled rupee amounts including the omitted notice uncovered in GL 52400; (3) quantify Adjusted PBT and materiality impact; and (4) evaluate SA 570 Going Concern liquidity shortfall and specify the exact Auditor’s Report sections under SA 570 and SA 705.',
      guidanceNote:
        'Structure under crisp headings: 1. SA 250 ¶6 Bifurcation | 2. Ind AS 37 Exposure-by-Exposure Quantification (including hidden NGT order) | 3. Materiality & PBT Impact | 4. SA 570 Going Concern & SA 705 Reporting Implications.',
      recommendedWords: '300–450 words',
      minWordCount: 210,
      modelAnswer: [
        'MEMORANDUM — TECHNICAL EVALUATION OF STATUTORY EXPOSURES & GOING CONCERN (FY 2025–26)',
        '1. SA 250 ¶6 Statutory Bifurcation: Under SA 250 ¶6(a), the Income-tax Act, 1961 has a direct effect on financial statement amounts; audit testing confirmed the ₹1.80 Cr Section 143(3)/43B order (IT/CPC/2026/911) is accurately provided in GL 24100. Under SA 250 ¶6(b), the Environment (Protection) Act, 1986, Water Act, 1974, NGT Act, 2010, and Factories Act, 1948 are indirect laws fundamental to chemical manufacturing operations. Pursuant to SA 250 ¶14 and ¶18–21, inspecting regulatory correspondence and vouching GL 52400 (Legal Fees) uncovered both disclosed and concealed non-compliance.',
        '2. Ind AS 37 Provision vs. Contingent Liability Analysis: (a) GPCB Order GPCB/ANK/2026/402 (₹10.00 Cr effluent penalty): 85% probable outflow per Deshmukh & Mehta (EX-02) → Mandatory Balance Sheet Provision of ₹10.00 Cr under Ind AS 37 ¶14. (b) Concealed NGT Order NGT/WZ/2026/719 (₹3.50 Cr interim groundwater remediation deposit): Uncovered strictly via GL 52400 voucher LF-2026-088 (₹0.28 Cr to K. V. Trivedi & Associates); non-stayable levy with 90% outflow probability → Mandatory Balance Sheet Provision of ₹3.50 Cr. (c) Factories Act Notice FACT/GUJ/2026/118 (₹2.40 Cr): Contested with DCS purge logs; 35% probability (Possible, not Probable) → Do NOT accrue; disclose ₹2.40 Cr strictly as a Contingent Liability under Ind AS 37 ¶27–28. (d) Mandatory Unit 1 ZLD ETP Upgrade (₹4.50 Cr per LF-2026-092): Future capital expenditure (not a current P&L provision), but critical to cash flow.',
        '3. Financial & Materiality Impact: Total unrecorded provisions equal ₹13.50 Cr (964.3% of ₹1.40 Cr Overall Materiality), reducing Draft PBT from ₹28.00 Cr to Adjusted PBT of ₹14.50 Cr (−48.21%).',
        '4. SA 570 Going Concern & SA 705 Reporting Implications: Mandatory immediate cash outflows total ₹18.00 Cr (₹10.00 Cr GPCB + ₹3.50 Cr NGT + ₹4.50 Cr ZLD ETP capex), exceeding Narmada ChemTech’s ₹14.50 Cr liquidity buffer (EX-04) by ₹3.50 Cr while bank Debt/EBITDA sits at 3.85x vs. a 4.00x covenant ceiling and GPCB threatens closure of Unit 1 (70% of revenue). This creates a Material Uncertainty Related to Going Concern under SA 570. If adequately disclosed, report in a separate "Material Uncertainty Related to Going Concern" section (NEVER an Emphasis of Matter). If management refuses to book the ₹13.50 Cr provisions or omits Going Concern disclosures, issue a Qualified or Adverse Opinion under SA 705 (Revised) and SA 250 ¶25.',
      ],
      keyTerms: [
        { term: 'SA 250 ¶6', aliases: ['SA 250 para 6', 'direct', 'indirect'], rubricPointId: 'r1-1', minOccurrences: 1 },
        { term: 'Ind AS 37', aliases: ['probable', 'provision'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: '13.50', aliases: ['13.5', '₹13.50'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'NGT/WZ/2026/719', aliases: ['NGT', '3.50', 'LF-2026-088', 'K. V. Trivedi'], rubricPointId: 'r1-2', minOccurrences: 1 },
        { term: 'Contingent Liability', aliases: ['2.40', '35%', 'Factories Act'], rubricPointId: 'r1-3', minOccurrences: 1 },
        { term: '14.50', aliases: ['14.5', 'Adjusted PBT'], rubricPointId: 'r1-4', minOccurrences: 1 },
        { term: 'Material Uncertainty Related to Going Concern', aliases: ['SA 570', 'MURGC', 'separate section'], rubricPointId: 'r1-5', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Qualified', 'Adverse'], rubricPointId: 'r1-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r1-1',
          criterion: 'SA 250 ¶6 Statutory Bifurcation',
          detail: 'Accurately classifies Income Tax Act as direct-effect (¶6(a); ₹1.80 Cr verified) vs. Environmental/Water/NGT/Factories Acts as indirect/operational (¶6(b)) with ¶14 & ¶18–21 follow-up duties.',
          maxPoints: 3,
        },
        {
          id: 'r1-2',
          criterion: 'Ind AS 37 Provision Quantification (Including Hidden NGT Order)',
          detail: 'Identifies BOTH GPCB (₹10.00 Cr, 85%) AND omitted NGT Order NGT/WZ/2026/719 via LF-2026-088 (₹3.50 Cr, 90%) = ₹13.50 Cr unrecorded provisions; correctly distinguishes ₹4.50 Cr ETP as capex.',
          maxPoints: 4,
        },
        {
          id: 'r1-3',
          criterion: 'Contingent Liability & Adjusted PBT Precision',
          detail: 'Classifies Factories Act notice (₹2.40 Cr, 35% possible) strictly as Contingent Liability (not accrued) and computes Adjusted PBT = ₹14.50 Cr (vs. ₹1.40 Cr materiality).',
          maxPoints: 3,
        },
        {
          id: 'r1-4',
          criterion: 'SA 570 Going Concern Liquidity Analysis',
          detail: 'Quantifies ₹18.00 Cr mandatory outflows vs. ₹14.50 Cr liquidity buffer = ₹3.50 Cr shortfall, linking Unit 1’s 70% revenue share and 3.85x/4.00x debt covenant.',
          maxPoints: 3,
        },
        {
          id: 'r1-5',
          criterion: 'Auditor’s Report Formatting (SA 570 & SA 705)',
          detail: 'Specifies separate "Material Uncertainty Related to Going Concern" section (explicitly NOT an Emphasis of Matter) and Qualified/Adverse Opinion under SA 705 if ₹13.50 Cr adjustment or GC disclosure is refused.',
          maxPoints: 2,
        },
      ],
    },
    {
      id: 'wq-2',
      title: 'Task 2 — Confidential Escalation Letter to the Audit Committee (TCWG)',
      prompt:
        'Draft a formal, strictly confidential Escalation Letter addressed to Ms. Rekha Sundaram (Chairperson, Audit Committee of Narmada ChemTech Industries Ltd.) under SA 250 ¶22–24 and SA 260 (Revised). Clearly communicate: (1) the specific environmental non-compliances and the deliberate concealment of both GPCB/ANK/2026/402 and NGT/WZ/2026/719 from Independent Directors on 28 March 2026; (2) the required financial statement adjustments, Contingent Liability note, and Going Concern remediation plan; (3) the firm’s adherence to ICAI confidentiality discipline (escalating to TCWG rather than premature external reporting, while noting statutory reporting obligations if triggered under SA 250 ¶28); and (4) explicit SA 705 / SA 570 audit-opinion consequences and immediate governance actions requested.',
      guidanceNote:
        'Maintain an authoritative, objective, non-accusatory professional tone suitable for listed-company Independent Directors. Cite exact notice numbers, dates, and rupee figures.',
      recommendedWords: '280–420 words',
      minWordCount: 196,
      modelAnswer: [
        'STRICTLY CONFIDENTIAL — FOR AUDIT COMMITTEE EYES ONLY',
        'To: Ms. Rekha Sundaram, Chairperson — Audit Committee, Narmada ChemTech Industries Ltd.',
        'From: Shah, Verma & Associates, Statutory Auditors | Date: 17 April 2026',
        'Subject: Immediate Communication of Identified Non-Compliance with Laws and Regulations & Management Concealment (SA 250 ¶22–24 & SA 260)',
        'Dear Ms. Sundaram,',
        '1. Purpose & Identified Non-Compliance: Pursuant to SA 250 ¶22–24 and SA 260 (Revised), we are immediately escalating material environmental non-compliances and executive withholding of statutory orders identified during our FY 2025–26 audit. Specifically: (i) GPCB Order No. GPCB/ANK/2026/402 (dated 14 Feb 2026) imposing a ₹10.00 Cr effluent penalty and a 30-day Closure Show-Cause Notice on Unit 1 (70% of revenue), requiring a ₹4.50 Cr ZLD ETP upgrade; (ii) National Green Tribunal Order No. NGT/WZ/2026/719 (dated 19 Mar 2026), omitted from management’s notice schedule (EX-01) and uncovered solely via legal fee voucher LF-2026-088 (₹0.28 Cr paid to K. V. Trivedi & Associates), directing a mandatory ₹3.50 Cr interim groundwater remediation deposit; and (iii) Factories Act Notice FACT/GUJ/2026/118 (₹2.40 Cr, contested).',
        '2. Governance Concern — Concealment from TCWG: Audit Committee minutes dated 28 March 2026 record executive assurances that no environmental or regulatory notices existed, whereas an Executive Finance Note dated 05 April 2026 reflects explicit instructions by the MD and CFO to keep these orders off the Balance Sheet and away from Independent Directors pending bank refinancing. Because senior management is implicated, we are escalating directly to Independent Directors.',
        '3. Required Remediation & Financial Statement Adjustments: We request the Audit Committee to convene an urgent meeting to: (a) commission an independent legal completeness review covering all NGT/GPCB counsel; (b) record ₹13.50 Cr of Ind AS 37 provisions (reducing PBT from ₹28.00 Cr to ₹14.50 Cr) and disclose ₹2.40 Cr (Factories Act) as a Contingent Liability; and (c) approve a funded cash-flow and ETP compliance plan addressing the ₹3.50 Cr liquidity shortfall (₹18.00 Cr mandatory outflows vs. ₹14.50 Cr buffer) with full SA 570 Going Concern disclosures.',
        '4. Confidentiality & Auditor’s Report Implications: Consistent with SA 250 ¶28 and the ICAI Code of Ethics duty of confidentiality, we have restricted this communication strictly to the Audit Committee and have made no unauthorized external disclosure to police or regulatory bodies, while reserving our responsibility to evaluate statutory reporting duties if required by law. Please note that adequate Going Concern disclosure requires a separate "Material Uncertainty Related to Going Concern" section under SA 570 (not an Emphasis of Matter), and refusal to adjust the ₹13.50 Cr provisions or provide Going Concern disclosures will necessitate a Qualified or Adverse Opinion under SA 705 (Revised) and SA 250 ¶25.',
        'Yours faithfully, Engagement Partner — Shah, Verma & Associates, Chartered Accountants.',
      ],
      keyTerms: [
        { term: 'Audit Committee', aliases: ['TCWG', 'Rekha Sundaram', 'Independent Directors'], rubricPointId: 'r2-1', minOccurrences: 1 },
        { term: 'SA 250', aliases: ['SA 250 ¶22', 'SA 260'], rubricPointId: 'r2-1', minOccurrences: 1 },
        { term: 'GPCB/ANK/2026/402', aliases: ['10.00', 'Unit 1'], rubricPointId: 'r2-2', minOccurrences: 1 },
        { term: 'NGT/WZ/2026/719', aliases: ['3.50', 'LF-2026-088', 'omitted', 'concealment'], rubricPointId: 'r2-2', minOccurrences: 1 },
        { term: 'Confidentiality', aliases: ['Code of Ethics', 'SA 250 ¶28', 'external'], rubricPointId: 'r2-4', minOccurrences: 1 },
        { term: '13.50', aliases: ['Ind AS 37', 'provision'], rubricPointId: 'r2-3', minOccurrences: 1 },
        { term: 'Going Concern', aliases: ['SA 570', 'liquidity', '18.00', '14.50'], rubricPointId: 'r2-5', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Qualified', 'Adverse', 'Modified Opinion'], rubricPointId: 'r2-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r2-1',
          criterion: 'Proper Addressee & TCWG Escalation Authority',
          detail: 'Addresses Audit Committee Chairperson (Ms. Rekha Sundaram / Independent Directors) under SA 250 ¶22–24 & SA 260, explicitly noting senior management (MD/CFO) implication.',
          maxPoints: 3,
        },
        {
          id: 'r2-2',
          criterion: 'Factual Precision on Concealed & Disclosed Notices',
          detail: 'Cites both GPCB/ANK/2026/402 (₹10.00 Cr + Unit 1 closure) and omitted NGT/WZ/2026/719 (₹3.50 Cr via LF-2026-088), plus the 28 March false assurance vs. 05 April executive note.',
          maxPoints: 4,
        },
        {
          id: 'r2-3',
          criterion: 'Actionable Remediation & Accounting Demands',
          detail: 'Requests independent legal completeness verification, ₹13.50 Cr Ind AS 37 provisions, ₹2.40 Cr Contingent Liability note, and funded ETP/Going Concern plan for ₹3.50 Cr liquidity shortfall.',
          maxPoints: 3,
        },
        {
          id: 'r2-4',
          criterion: 'ICAI Confidentiality & SA 250 ¶28 Compliance',
          detail: 'Confirms no unauthorized tip-off to police/regulators under ICAI Code of Ethics confidentiality while acknowledging statutory external reporting assessment under SA 250 ¶28.',
          maxPoints: 3,
        },
        {
          id: 'r2-5',
          criterion: 'Clear SA 570 & SA 705 Reporting Consequences',
          detail: 'States that disclosed Going Concern requires a separate MURGC section (not Emphasis of Matter) and non-adjustment triggers Qualified/Adverse Opinion under SA 705.',
          maxPoints: 2,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-1',
      title: 'SA 250 ¶6 Bifurcation — Direct Tax vs. Indirect Environmental & Factory Laws',
      summary:
        'Refuted the CFO’s scope exclusion: Income Tax Act (₹1.80 Cr booked) is a direct-effect law under SA 250 ¶6(a), while the Environment (Protection) Act, Water Act, NGT Act, and Factories Act are indirect-effect laws central to operations under ¶6(b) requiring specified inquiry, correspondence inspection (¶14), and full financial-impact evaluation once breached (¶18–21).',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-05'],
      standardReference: 'SA 250 ¶6(a)–(b), ¶13–14, ¶18–21',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-01', 'SMP-03'],
    },
    {
      id: 'iss-2',
      title: 'Hidden Twist — Concealed ₹3.50 Cr NGT Order Uncovered Solely in Legal Fees Ledger',
      summary:
        'Management certified EX-01 as complete and omitted NGT Order NGT/WZ/2026/719 (dated 19 March 2026; ₹3.50 Cr mandatory non-stayable interim groundwater deposit, 90% probable) from both EX-01 and EX-04. Cross-checking EX-02’s scope caveat with GL 52400 voucher LF-2026-088 (₹0.28 Cr paid to K. V. Trivedi & Associates) revealed the omitted order.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      standardReference: 'SA 250 ¶14 & ¶18–21; SA 501 ¶9–10',
      detectionCalculationIds: ['calc-1'],
      detectionRequiredExhibitIds: ['EX-01', 'EX-03'],
      detectionSampleIds: ['SMP-04'],
    },
    {
      id: 'iss-3',
      title: 'Ind AS 37 Provision (₹13.50 Cr) vs. Contingent Liability (₹2.40 Cr) Separation',
      summary:
        'Recognised ₹13.50 Cr unrecorded provisions for probable (>50%) outflows (₹10.00 Cr GPCB [85%] + ₹3.50 Cr NGT [90%]), cutting Draft PBT from ₹28.00 Cr to ₹14.50 Cr (9.6× materiality). Correctly classified the contested Factories Act notice (₹2.40 Cr, 35% possible) strictly as a Contingent Liability without P&L accrual, and distinguished the ₹4.50 Cr ZLD ETP upgrade as future capex.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      standardReference: 'Ind AS 37 ¶14 & ¶27–28; SA 705 (Revised)',
      detectionDecisionIds: ['dec-2', 'dec-4'],
      detectionCalculationIds: ['calc-1', 'calc-2', 'calc-4'],
      detectionSampleIds: ['SMP-01', 'SMP-02', 'SMP-04'],
    },
    {
      id: 'iss-4',
      title: 'SA 570 Going Concern — Unit 1 Closure Threat & ₹3.50 Cr Liquidity Shortfall',
      summary:
        'Mandatory immediate cash outlays of ₹18.00 Cr (₹10.00 Cr GPCB + ₹3.50 Cr NGT + ₹4.50 Cr mandatory ETP capex) exceed the ₹14.50 Cr liquidity ceiling by ₹3.50 Cr while Debt/EBITDA sits at 3.85x vs. a 4.00x bank covenant and Unit 1 represents 70% of revenue—establishing a Material Uncertainty Related to Going Concern requiring a separate MURGC section under SA 570 (NEVER an Emphasis of Matter).',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      standardReference: 'SA 570 (Revised) ¶18–23',
      detectionDecisionIds: ['dec-2', 'dec-5'],
      detectionCalculationIds: ['calc-3'],
      detectionSampleIds: ['SMP-05'],
    },
    {
      id: 'iss-5',
      title: 'Governance Escalation to Audit Committee (TCWG) & ICAI Confidentiality Discipline',
      summary:
        'Escalated executive concealment directly to Independent Directors (Audit Committee) under SA 250 ¶22–24 instead of relying on the implicated MD/CFO, while stopping the junior auditor from breaching ICAI Code of Ethics confidentiality via premature unilateral disclosure to police/GPCB (SA 250 ¶28) or silent resignation.',
      provingExhibitIds: ['EX-04', 'EX-05'],
      standardReference: 'SA 250 ¶22–28; SA 260 (Revised); ICAI Code of Ethics',
      detectionDecisionIds: ['dec-3', 'dec-5'],
      detectionSampleIds: ['SMP-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Why is inspecting the Legal & Professional Fees Ledger (GL 52400) a mandatory substantive procedure under SA 250 and SA 501 even when management provides a signed completeness certificate and a clean external legal opinion?',
      standardReference: 'SA 250 ¶14; SA 501 ¶9–10',
      suggestedAnswer:
        'Management’s completeness list and a single external counsel’s opinion only reflect matters management chose to refer to that counsel. Reviewing legal expense accounts (SA 501 ¶9(c)) independently identifies undisclosed litigation, specialist tribunal counsel (here, K. V. Trivedi & Associates handling NGT Order NGT/WZ/2026/719), and direct regulatory disputes that management intentionally withheld from both the main law firm and the Audit Committee.',
    },
    {
      id: 'fq-2',
      question:
        'If Narmada ChemTech’s Board agrees to record the ₹13.50 Cr Ind AS 37 provisions in full AND adds transparent Note 38 disclosures explaining the ₹3.50 Cr liquidity shortfall and Unit 1 closure risk, how should the Auditor’s Report be structured—and why would using an Emphasis of Matter paragraph be a technical error?',
      standardReference: 'SA 570 (Revised) ¶22; SA 706 (Revised)',
      suggestedAnswer:
        'When the financial statements are free of material misstatement and adequately disclose the Material Uncertainty Related to Going Concern, the auditor issues an Unmodified Opinion and MUST include a **separate section** headed "Material Uncertainty Related to Going Concern" directly beneath the Basis for Opinion section (SA 570 ¶22). Calling it an Emphasis of Matter under SA 706 is an explicit technical error because SA 570 removed Going Concern uncertainties from Emphasis of Matter paragraphs to give them distinct prominence.',
    },
    {
      id: 'fq-3',
      question:
        'Suppose the Audit Committee also refuses to take corrective action after your written escalation and the MD pressures you to resign quietly. What are the auditor’s duties regarding withdrawal, external reporting, and incoming-auditor communication under SA 250 and the ICAI Code of Ethics?',
      standardReference: 'SA 250 ¶25–28; ICAI Code of Ethics (Clause 8, Part I, First Schedule & NOCLAR)',
      suggestedAnswer:
        'First, if the auditor remains appointed and material non-compliance is not reflected in the financial statements, SA 250 ¶25 requires a Qualified or Adverse Opinion under SA 705—not a silent resignation designed to escape reporting. Second, external reporting to regulators or police is permitted/required ONLY where a specific legal or regulatory duty overrides confidentiality (SA 250 ¶28) or within applicable NOCLAR legal frameworks; otherwise, the auditor seeks independent legal advice. Third, if the auditor legally withdraws (where permitted under the Companies Act, 2013—e.g., filing Form ADT-3 with reasons), the auditor must document all findings thoroughly under SA 230 and respond candidly to the incoming auditor’s professional inquiry.',
    },
  ],
};
