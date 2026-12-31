import type { InterCaseDefinition } from './types';

interface RosterEntry {
  empId: string;
  name: string;
  deptRole: string;
  basePayL: number;
  overtimeL: number;
  grossPayL: number;
  biometricSwipes: number;
  crmLogins: number;
  hrStatus: string;
  bankMasked: string;
  ifsc: string;
  bankClusterFlag: string;
}

const FIRST_NAMES = [
  'Aarav', 'Aditi', 'Akash', 'Alka', 'Amit', 'Anjali', 'Arjun', 'Asha', 'Bhavna', 'Chetan',
  'Darshan', 'Deepika', 'Devika', 'Dinesh', 'Divya', 'Farhan', 'Gaurav', 'Geeta', 'Harish', 'Hema',
  'Isha', 'Jatin', 'Kajal', 'Karthik', 'Keerthi', 'Komal', 'Lakshmi', 'Madhav', 'Manish', 'Meenakshi',
  'Mohit', 'Nandini', 'Nikhil', 'Nisha', 'Pallavi', 'Pankaj', 'Pranav', 'Preeti', 'Rahul', 'Rashmi',
  'Ritu', 'Rohini', 'Sachin', 'Sakshi', 'Sandeep', 'Sanjay', 'Shalini', 'Shruti', 'Siddharth', 'Sneha',
  'Sonal', 'Subhash', 'Sunita', 'Swati', 'Tarun', 'Uma', 'Varun', 'Vidya', 'Vinay', 'Yash',
];

const LAST_NAMES = [
  'Agarwal', 'Bhat', 'Chauhan', 'Deshpande', 'Gowda', 'Hegde', 'Iyer', 'Joshi', 'Kamath', 'Kulkarni',
  'Mishra', 'Murthy', 'Naidu', 'Nambiar', 'Pandey', 'Patel', 'Pillai', 'Prasad', 'Reddy', 'Saxena',
  'Sharma', 'Shukla', 'Sinha', 'Tiwari', 'Verma', 'Yadav',
];

const BANK_PREFIXES = ['Deccan Commercial Bank', 'Sahyadri Commercial Bank', 'National Industrial Bank', 'Axis', 'Apex Merchant Bank'];
const BANK_IFSCS = ['SEED044556', 'GAME055667', 'PLAY066778', 'STAR077889', 'HERO088990'];

function buildOrbit420Roster(): RosterEntry[] {
  const rows: RosterEntry[] = [
    {
      empId: 'EMP-0001',
      name: 'Rajesh Kulkarni',
      deptRole: 'Executive · Managing Director',
      basePayL: 36.0,
      overtimeL: 0,
      grossPayL: 36.0,
      biometricSwipes: 246,
      crmLogins: 0,
      hrStatus: 'Active · AGM Res. 18-Sep-2024 (Sec 197 limit ₹42.00L)',
      bankMasked: 'Axis ****0091',
      ifsc: 'STAR077889',
      bankClusterFlag: 'Unique Account',
    },
    {
      empId: 'EMP-0008',
      name: 'Kavya Subramanian',
      deptRole: 'Operations · Senior Ops Lead',
      basePayL: 13.2,
      overtimeL: 0,
      grossPayL: 13.2,
      biometricSwipes: 245,
      crmLogins: 1640,
      hrStatus: 'Active · Verified Onboarding & Form 16',
      bankMasked: 'Deccan Commercial Bank ****1008',
      ifsc: 'SEED044556',
      bankClusterFlag: 'Unique Account',
    },
    {
      empId: 'EMP-0118',
      name: 'Neha Jain',
      deptRole: 'Finance · Payroll Executive',
      basePayL: 7.2,
      overtimeL: 0,
      grossPayL: 7.2,
      biometricSwipes: 244,
      crmLogins: 920,
      hrStatus: 'Active · HR Nominee Beneficiary A/c: Apex Merchant Bank ****7821',
      bankMasked: 'Deccan Commercial Bank ****1104',
      ifsc: 'SEED044556',
      bankClusterFlag: 'Unique Account',
    },
    {
      empId: 'EMP-0214',
      name: 'Kavita Menon',
      deptRole: 'Day Shift Voice · Agent',
      basePayL: 5.4,
      overtimeL: 0,
      grossPayL: 5.4,
      biometricSwipes: 238,
      crmLogins: 2140,
      hrStatus: 'Active · Aadhaar/PAN OK · Joint Spouse KYC #HR/KYC/2023-412',
      bankMasked: 'National Industrial Bank ****3319',
      ifsc: 'PLAY066778',
      bankClusterFlag: 'Shared A/c (2 IDs)',
    },
    {
      empId: 'EMP-0215',
      name: 'Suresh Menon',
      deptRole: 'Day Shift QA · Quality Analyst',
      basePayL: 6.0,
      overtimeL: 0,
      grossPayL: 6.0,
      biometricSwipes: 241,
      crmLogins: 1890,
      hrStatus: 'Active · Aadhaar/PAN OK · Joint Spouse KYC #HR/KYC/2023-412',
      bankMasked: 'National Industrial Bank ****3319',
      ifsc: 'PLAY066778',
      bankClusterFlag: 'Shared A/c (2 IDs)',
    },
    {
      empId: 'EMP-0295',
      name: 'Ananya Rao',
      deptRole: 'Day Shift Ops · Team Lead',
      basePayL: 11.4,
      overtimeL: 0,
      grossPayL: 11.4,
      biometricSwipes: 242,
      crmLogins: 1980,
      hrStatus: 'Active · Signed Apr-2025 Increment Letter',
      bankMasked: 'Deccan Commercial Bank ****5521',
      ifsc: 'SEED044556',
      bankClusterFlag: 'Unique Account',
    },
    {
      empId: 'EMP-0301',
      name: 'Deepak Shetty',
      deptRole: 'Night Shift Ops · Shift Supervisor',
      basePayL: 8.4,
      overtimeL: 0,
      grossPayL: 8.4,
      biometricSwipes: 245,
      crmLogins: 1750,
      hrStatus: 'Active · Floor Roster Authorised Signatory',
      bankMasked: 'Sahyadri Commercial Bank ****4401',
      ifsc: 'GAME055667',
      bankClusterFlag: 'Unique Account',
    },
    {
      empId: 'EMP-0412',
      name: 'Kiran Nair',
      deptRole: 'Day Shift Ops · Team Lead',
      basePayL: 9.0,
      overtimeL: 0,
      grossPayL: 9.0,
      biometricSwipes: 122,
      crmLogins: 910,
      hrStatus: 'Exited 30-Sep-2025 · H1 Apr–Sep ₹4.50L; Oct–Mar Paid ₹4.50L; Bank edited 05-Oct',
      bankMasked: 'Sahyadri Commercial Bank ****6609',
      ifsc: 'GAME055667',
      bankClusterFlag: 'Unique Account',
    },
    {
      empId: 'EMP-1088',
      name: 'Rohan Verma',
      deptRole: 'Night Shift Ops · Senior Voice Agent',
      basePayL: 9.6,
      overtimeL: 0,
      grossPayL: 9.6,
      biometricSwipes: 0,
      crmLogins: 0,
      hrStatus: 'Active in Payroll · 0 Biometric / 0 CRM · No Onboarding Dossier',
      bankMasked: 'Apex Merchant Bank ****7821',
      ifsc: 'HERO088990',
      bankClusterFlag: 'Shared A/c (3 IDs)',
    },
    {
      empId: 'EMP-1091',
      name: 'Vikram Saini',
      deptRole: 'Night Shift Ops · Voice Agent',
      basePayL: 5.4,
      overtimeL: 0,
      grossPayL: 5.4,
      biometricSwipes: 0,
      crmLogins: 0,
      hrStatus: 'Active in Payroll · 0 Biometric / 0 CRM · Added via CSV Upload',
      bankMasked: 'Apex Merchant Bank ****7821',
      ifsc: 'HERO088990',
      bankClusterFlag: 'Shared A/c (3 IDs)',
    },
    {
      empId: 'EMP-1094',
      name: 'Pooja Malhotra',
      deptRole: 'Night Shift Ops · Voice Agent',
      basePayL: 4.8,
      overtimeL: 0,
      grossPayL: 4.8,
      biometricSwipes: 0,
      crmLogins: 0,
      hrStatus: 'Active in Payroll · 0 Biometric / 0 CRM · Added via CSV Upload',
      bankMasked: 'Apex Merchant Bank ****7821',
      ifsc: 'HERO088990',
      bankClusterFlag: 'Shared A/c (3 IDs)',
    },
  ];

  // 18 Night-Shift Agents receiving manual #OT-2026-02 upload (Total OT = 10*0.45 + 8*0.3625 = ₹7.40L)
  for (let i = 0; i < 18; i++) {
    const num = 501 + i;
    const ot = i < 10 ? 0.45 : 0.3625;
    const fn = FIRST_NAMES[(i * 3 + 5) % FIRST_NAMES.length];
    const ln = LAST_NAMES[(i * 5 + 2) % LAST_NAMES.length];
    const bkIdx = i % BANK_PREFIXES.length;
    rows.push({
      empId: `EMP-0${num}`,
      name: `${fn} ${ln}`,
      deptRole: 'Night Shift Ops · Voice Agent',
      basePayL: 4.8,
      overtimeL: ot,
      grossPayL: Number((4.8 + ot).toFixed(4)),
      biometricSwipes: 224 + (i % 12),
      crmLogins: 1620 + i * 25,
      hrStatus: 'Active · Base Clean · Manual #OT-2026-02 Batch (No Supervisor Sign-Off)',
      bankMasked: `${BANK_PREFIXES[bkIdx]} ****${2100 + num}`,
      ifsc: BANK_IFSCS[bkIdx],
      bankClusterFlag: 'Unique Account',
    });
  }

  // Remaining 391 Clean Active Staff (260 Jr @ 4.80L, 82 Sr @ 6.00L, 35 TL @ 8.40L, 14 Mgr @ 12.50L = ₹2,209.00L)
  const usedIds = new Set(rows.map((r) => r.empId));
  let seq = 10;
  const bands: { count: number; role: string; salary: number }[] = [
    { count: 260, role: 'Day/Evening Voice · Agent', salary: 4.8 },
    { count: 82, role: 'Voice Support · Senior Agent', salary: 6.0 },
    { count: 35, role: 'Operations · Team Lead / QA', salary: 8.4 },
    { count: 14, role: 'Operations & Support · Manager', salary: 12.5 },
  ];

  let generatedIdx = 0;
  for (const band of bands) {
    for (let c = 0; c < band.count; c++) {
      while (usedIds.has(`EMP-${String(seq).padStart(4, '0')}`)) {
        seq++;
      }
      const empId = `EMP-${String(seq).padStart(4, '0')}`;
      usedIds.add(empId);
      seq++;

      const fn = FIRST_NAMES[(generatedIdx * 7 + 1) % FIRST_NAMES.length];
      const ln = LAST_NAMES[(generatedIdx * 11 + 3) % LAST_NAMES.length];
      const bkIdx = generatedIdx % BANK_PREFIXES.length;
      const acctSuffix = 3000 + generatedIdx;

      rows.push({
        empId,
        name: `${fn} ${ln}`,
        deptRole: band.role,
        basePayL: band.salary,
        overtimeL: 0,
        grossPayL: band.salary,
        biometricSwipes: 228 + (generatedIdx % 19),
        crmLogins: band.salary >= 12.5 ? 1100 + (generatedIdx % 250) : 1750 + (generatedIdx % 520),
        hrStatus: 'Active · Biometric, Appointment & Form 16 Reconciled',
        bankMasked: `${BANK_PREFIXES[bkIdx]} ****${acctSuffix}`,
        ifsc: BANK_IFSCS[bkIdx],
        bankClusterFlag: 'Unique Account',
      });
      generatedIdx++;
    }
  }

  return rows.sort((a, b) => a.empId.localeCompare(b.empId));
}

const ROSTER_420 = buildOrbit420Roster();

export const SPECIALIZED_PAYROLL_EXTENSION: InterCaseDefinition = {
  id: 'fieldwork-payroll',
  clientId: 'fw-payroll',
  caseCode: 'INT-PAY-420',
  mode: 'inter',
  title: 'Orbit Contact Centres Pvt. Ltd. — 420-Agent Payroll & Ghost Analytics Desk',
  subtitle:
    'CA Inter Paper 5 · SA 240, SA 265 & SA 500 Payroll · Full 420-Row Payroll, Biometric, Exit & Bank Analytics',
  auditType: 'Bengaluru BPO Full-Population Payroll & Controls Audit (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 6,
    testing: 18,
    confrontation: 4,
    'written-report': 11,
    debrief: 5,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Payroll Audit Refresher — SA 240 Existence, Master-Data Controls & CARO 2020 Statutory Dues',
      penaltyPoints: 3,
      summary:
        'Core CA Intermediate Paper 5 rules for full-population payroll cross-matching, Segregation of Duties over master files, Sec 143(12) fraud thresholds, and statutory dues.',
      keyPoints: [
        'Existence & Full-Population Analytics (SA 500 / SA 240): Reconcile the payroll disbursement register row-by-row against independent biometric gate logs, CRM logins, and HR exit files — anomalies must be corroborated across independent sources before concluding fraud.',
        'Shared Bank Accounts Require Corroboration: Duplicate bank account flags narrow fraud risk, but auditors must check biometric swipes, system logins, and HR joint-account KYC records to distinguish genuine related-employee joint mandates from collusive dummy payouts.',
        'Segregation of Duties (SA 265): Master-data creation (new hires, bank edits, exit deactivation) must sit with HR separately from payroll processing and disbursement. Significant control deficiencies must be communicated in writing to TCWG.',
        'Fraud Reporting Thresholds (Sec 143(12) & Rule 13): Frauds below ₹1 Crore are reported to the Audit Committee / Board within 2 days of knowledge (Form ADT-4 to Central Government triggers at ≥ ₹1 Crore).',
        'Employee Benefits & Statutory Dues (Ind AS 19 / AS 15 & CARO 2020): Board-approved year-end bonuses represent present obligations requiring accrual; overdue undisputed EPF remittances trigger CARO 2020 Clause 3(vii)(a) & Sec 36(1)(va) disallowance.',
      ],
      references: [
        'SA 240 — Auditor’s Responsibilities Relating to Fraud & SA 250 — Laws & Regulations',
        'SA 265 — Communicating Deficiencies in Internal Control & SA 330 / SA 500',
        'Companies Act 2013 Sec 143(12) read with Rule 13 (₹1 Crore Threshold / 2-Day Board Notice)',
        'CARO 2020 Clause 3(vii)(a) (Statutory Dues) & Companies Act 2013 Sec 197 (Managerial Remuneration)',
        'Ind AS 19 / AS 15 — Employee Benefits & Income-tax Act Sec 36(1)(va) / Sec 192',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Flag the five substantive payroll data files (EX-01..EX-05) and separate out clean administrative/compliance agreements (EX-06, EX-07). Use search and column filters inside EX-02, EX-03, and EX-04.',
        level2:
          'In EX-04, filter Bank Cluster Flag for "Shared A/c" and cross-check every flagged Emp ID against EX-03 Biometric Swipes, CRM Logins, and HR Status.',
        level3:
          'Flag EX-01 through EX-05 as key audit evidence. Leave EX-06 and EX-07 unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute 5% of Draft PBT from EX-01, and evaluate statutory reporting under Companies Act Sec 143(12) Rule 13.',
        level2:
          'Draft PBT is ₹160.00 Lakhs; total suspected fraud remains below the ₹1.00 Crore Rule 13 threshold for Central Govt filing.',
        level3:
          '5% OM = ₹8.00 Lakhs. Report suspected fraud (< ₹1 Crore) to Audit Committee / Board within 2 days under Sec 143(12) and run full-population analytics.',
      },
      testing: {
        level1:
          'Filter EX-04 for Shared Bank Accounts and verify each in EX-03, then sum ALL overstated payroll charges (shared-account zero-attendance IDs, EMP-0412 post-exit salary, and #OT-2026-02 overtime) and apply PAY-04 bonus accrual to the ₹2,419.20L Payroll Register.',
        level2:
          'Check EX-03 for Apex Merchant Bank ****7821 (EMP-1088/1091/1094 = 0 swipes -> ₹19.80L) vs National Industrial Bank ****3319 (EMP-0214/0215 = active swipes + Joint Spouse KYC). Add EMP-0412 H2 (₹4.50L) and OT batch (₹7.40L) = ₹31.70L.',
        level3:
          'Enter ₹19.80L (Unverified Shared-Account Payroll), ₹31.70L (Total Overstated Payroll Charges), and ₹2,402.30L (Adjusted 420-Row Payroll & Bonus Cost = 2,419.20 − 31.70 + 14.80).',
      },
      confrontation: {
        level1:
          'Address CFO objections on Board-approved bonus deferral (PAY-04), EPF delays (PAY-05), and unapproved weekend overtime (PAY-06).',
        level2:
          'A 25-Mar-2026 Board resolution creates a present obligation on 31 March; EPF delays trigger CARO 2020 Cl. 3(vii)(a) regardless of subsequent intention to pay.',
        level3:
          'Insist on accruing ₹14.80L bonus, reversing ₹31.70L unsupported payroll charges, reporting Sec 143(12) fraud to the Board, and disclosing CARO EPF arrears.',
      },
      'written-report': {
        level1:
          'Organize your Ghost Employee & Payroll Investigation Report around: (1) Full-Population 420-Row Screening Results, (2) Quantified Note 24 Reconciliation Bridge, (3) Shared-Account Separation (Fraud vs. Legitimate), and (4) SA 240 / Sec 143(12) / SA 265 / CARO Actions.',
        level2:
          'Reconcile Draft Payroll ₹2,419.20L − ₹19.80L (3 zero-swipe Apex Merchant Bank accounts) − ₹4.50L (EMP-0412 post-exit) − ₹7.40L (OT batch) + ₹14.80L (Bonus) = ₹2,402.30L (plus distinguish clean National Industrial Bank ****3319 spouse account ₹11.40L).',
        level3:
          'Detail SA 265 written TCWG notice for HR-Payroll SoD remediation, Board fraud notification within 2 days, CARO 2020 Clause 3(vii)(a) EPF disclosure, and Sec 36(1)(va) tax computation impact.',
      },
    },
  },

  briefing: {
    clientName: 'Orbit Contact Centres Pvt. Ltd. (Bengaluru BPO · 420 Staff)',
    entityProfile:
      'Voice & omnichannel BPO operations · FY 2025–26 Draft Revenue ₹4,800.00 Lakhs · Draft PBT ₹160.00 Lakhs',
    roleTitle: 'Audit Senior — Full-Population Payroll Analytics & SA 240 Controls Lead',
    reportingPeriod: 'Year Ended 31 March 2026 (420-Agent Payroll & HR Working File)',
    applicableStandards: [
      'SA 240 — Fraud & Collusion · SA 250 — Statutory Compliance',
      'SA 265 — Significant Deficiencies to TCWG · SA 330 / SA 500',
      'Companies Act 2013 Sec 143(12) Rule 13 & Sec 197',
      'CARO 2020 Clause 3(vii)(a) — Statutory Dues',
      'Ind AS 19 / AS 15 — Employee Benefits & Income-tax Act Sec 36(1)(va)',
    ],
    background: [
      'Orbit Contact Centres Pvt. Ltd.’s FY 2025–26 Employee Benefits Expense surged 21.0% (from ₹2,122.40 Lakhs to ₹2,568.10 Lakhs) while billed agent seat hours rose only 6%.',
      'Rather than relying solely on 8 isolated vouchers, you now hold the complete 420-row FY 2025–26 Payroll Register (EX-02), full 420-row Biometric Turnstile, CRM Login & HR Master/Exit Register (EX-03), and full 420-row Bank Disbursement & Duplicate Account Analytics Register (EX-04), plus statutory/board evidence (EX-05) and unrelated corporate admin contracts (EX-06, EX-07).',
      'Run full-population cross-checks across EX-02, EX-03, and EX-04, validate every flagged record against underlying HR/attendance evidence, and prepare your Ghost Employee & Payroll Investigation Report for Engagement Partner Meera Kulkarni.',
    ],
    objectives: [
      'Separate substantive payroll evidence (EX-01..EX-05) from routine facility/insurance compliance packs (EX-06..EX-07).',
      'Compute Planning Materiality (5% of Draft PBT = ₹8.00 Lakhs) and apply Sec 143(12) fraud escalation thresholds.',
      'Cross-verify all 420 payroll IDs across salary disbursements, biometric turnstiles, CRM logins, HR exit dates, and shared bank accounts.',
      'Prepare a Ghost Employee & Payroll Audit Report quantifying all Note 24 adjustments, control remediations, and statutory disclosures.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue & PBT',
        value: '₹4,800.00 L · ₹160.00 L',
        sublabel: '5% OM = ₹8.00 L · PM = ₹6.00 L',
      },
      {
        label: 'Draft Note 24 Employee Cost',
        value: '₹2,568.10 Lakhs (+21.0%)',
        sublabel: '420-Row Payroll ₹2,419.20 L + EPF ₹130.00 L + Gratuity ₹18.90 L',
      },
      {
        label: '420-Agent Population Files',
        value: 'Payroll · Biometric · Bank',
        sublabel: 'Full-Population Cross-Match Active',
      },
      {
        label: 'EPF & Bonus Exposure',
        value: '₹6.90 L EPF · ₹14.80 L Bonus',
        sublabel: 'CARO 2020 Cl. 3(vii)(a) & Ind AS 19',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Kulkarni: "Never assume a data-analytics flag equals fraud on its own, and never stop at your initial 8 sample items. Cross-match ALL 420 employee IDs across bank disbursements, biometric swipes, CRM activity, and HR files."',
  },

  exhibits: [
    {
      id: 'pay-ex-01',
      code: 'EX-01',
      title: 'Note 24 Employee Benefits Trial Balance & Financial Baseline (FY 2025–26 vs FY 2024–25)',
      category: 'Financial Statements & Payroll Summary',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Note 24 Employee Benefits Expense (₹2,568.10 L, +21.0% YoY) to the 420-row Gross Payroll Register (₹2,419.20 L), EPF/ESIC (₹130.00 L), Actuarial Gratuity DBO (₹18.90 L), and ₹0 Bonus Provision, and sets Draft PBT = ₹160.00 L (5% OM = ₹8.00 L).',
      summary:
        'Year-on-year Employee Benefits breakdown reconciled to the 420-employee payroll control total and Draft Financial Statements.',
      unitNote: 'Amounts in ₹ Lakhs. FY 2025–26 Draft Revenue = ₹4,800.00 L; Draft PBT = ₹160.00 L.',
      columns: [
        { key: 'component', label: 'Note 24 Line Item', type: 'text', filterable: true },
        { key: 'fy25', label: 'FY 2024–25 (₹ L)', type: 'currency', align: 'right' },
        { key: 'fy26', label: 'FY 2025–26 Draft (₹ L)', type: 'currency', align: 'right' },
        { key: 'tieOut', label: 'Audit Source / Cross-Reference', type: 'text' },
      ],
      rows: [
        {
          component: 'Gross Salaries, Wages & Allowances (420 Rows)',
          fy25: 1999.34,
          fy26: 2419.2,
          tieOut: 'Ties exactly to EX-02 420-Row Payroll Register sum (₹2,419.20 L)',
        },
        {
          component: 'Employer Contribution to EPF & ESIC',
          fy25: 107.44,
          fy26: 130.0,
          tieOut: 'Check EX-05 for Jan–Mar 2026 unpaid statutory challan status',
        },
        {
          component: 'Defined Benefit Gratuity (Actuarial Valuation)',
          fy25: 15.62,
          fy26: 18.9,
          tieOut: 'Clean FIAI Actuary Report (EX-05 · Discount Rate 7.15% G-Sec)',
        },
        {
          component: 'Annual Performance Bonus Provision',
          fy25: 0.0,
          fy26: 0.0,
          tieOut: '₹0 booked; check 25-Mar-2026 Board Resolution in EX-05',
        },
      ],
      footnote:
        'Total Note 24 Employee Benefits: FY25 = ₹2,122.40 L; FY26 Draft = ₹2,568.10 L (+21.00% YoY). Headcount across EX-02/03/04 = 420 employee IDs.',
    },
    {
      id: 'pay-ex-02',
      code: 'EX-02',
      title: 'Full-Population 420-Row Payroll Register (Base Pay, Manual OT & Annual Gross)',
      category: '420-Agent Payroll Population',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Complete 420-employee salary register totaling exactly ₹2,419.20 Lakhs, containing EMP-1088/1091/1094 (₹19.80L), EMP-0412 (₹9.00L incl. ₹4.50L post-exit), and 18 Night-Shift #OT-2026-02 uploads (₹7.40L OT).',
      summary:
        'Complete 420-row FY 2025–26 Payroll Disbursement Master (search by Employee ID, Name, Department, or sort by Overtime/Gross).',
      unitNote: 'Amounts in ₹ Lakhs. All 420 rows sum exactly to ₹2,419.20 Lakhs. Use search & page controls to inspect anomalies.',
      columns: [
        { key: 'empId', label: 'Emp ID', type: 'text' },
        { key: 'name', label: 'Employee Name', type: 'text' },
        { key: 'deptRole', label: 'Department & Role', type: 'text', filterable: true },
        { key: 'basePayL', label: 'Base Pay (₹ L)', type: 'currency', align: 'right' },
        { key: 'overtimeL', label: 'Manual OT (₹ L)', type: 'currency', align: 'right' },
        { key: 'grossPayL', label: 'Annual Gross (₹ L)', type: 'currency', align: 'right' },
      ],
      rows: ROSTER_420.map((r) => ({
        empId: r.empId,
        name: r.name,
        deptRole: r.deptRole,
        basePayL: r.basePayL,
        overtimeL: r.overtimeL,
        grossPayL: r.grossPayL,
      })),
      footnote:
        '420 Records | Sum of Annual Gross = ₹2,419.20 Lakhs (Including ₹7.40 Lakhs #OT-2026-02 manual weekend overtime batch across EMP-0501..EMP-0518).',
    },
    {
      id: 'pay-ex-03',
      code: 'EX-03',
      title: 'Full-Population 420-Row Biometric Turnstile, CRM Login & HR Master / Exit Register',
      category: '420-Agent Attendance & HR Master',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes (1) zero biometric swipes & zero CRM logins across all three Apex Merchant Bank ****7821 IDs (EMP-1088/1091/1094) plus Neha Jain’s emergency beneficiary link, (2) EMP-0412 30-Sep-2025 exit, and (3) genuine active attendance & Joint Spouse KYC #HR/KYC/2023-412 for EMP-0214 Kavita Menon & EMP-0215 Suresh Menon.',
      summary:
        'Independent IT biometric gate logs, CRM/QA seat logins, and HR onboarding/exit status across all 420 Employee IDs.',
      unitNote: 'Sort ascending by "Biometric Days" or search Emp IDs to cross-check attendance and HR master notes.',
      columns: [
        { key: 'empId', label: 'Emp ID', type: 'text' },
        { key: 'name', label: 'Employee Name', type: 'text' },
        { key: 'biometricSwipes', label: 'Biometric Days', type: 'number', align: 'right' },
        { key: 'crmLogins', label: 'CRM / QA Logins', type: 'number', align: 'right' },
        { key: 'hrStatus', label: 'HR File, Exit & KYC Verification Note', type: 'text' },
      ],
      rows: ROSTER_420.map((r) => ({
        empId: r.empId,
        name: r.name,
        biometricSwipes: r.biometricSwipes,
        crmLogins: r.crmLogins,
        hrStatus: r.hrStatus,
      })),
      footnote:
        'Cross-check every unusual employee record or duplicate bank account from EX-04 against biometric attendance, CRM logins, and HR KYC documentation.',
    },
    {
      id: 'pay-ex-04',
      code: 'EX-04',
      title: 'Full-Population 420-Row Bank Disbursement & Duplicate Account Analytics Scan',
      category: '420-Agent Bank Transfer Analytics',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Flags two Shared Bank Account clusters across 420 rows: Apex Merchant Bank ****7821 (EMP-1088, EMP-1091, EMP-1094 = ₹19.80L) and National Industrial Bank ****3319 (EMP-0214, EMP-0215 = ₹11.40L), requiring EX-03 verification to separate ghost fraud from legitimate spouses.',
      summary:
        'Electronic salary transfer account & IFSC scan across all 420 active payroll rows with automated duplicate-account clustering.',
      unitNote: 'Filter by "Bank A/c Match Flag" to isolate Shared Bank Account clusters, then verify each Emp ID in EX-03.',
      columns: [
        { key: 'empId', label: 'Emp ID', type: 'text' },
        { key: 'name', label: 'Employee Name', type: 'text' },
        { key: 'bankMasked', label: 'Salary Bank Account', type: 'text' },
        { key: 'ifsc', label: 'IFSC Code', type: 'text' },
        { key: 'bankClusterFlag', label: 'Bank A/c Match Flag', type: 'text', filterable: true },
      ],
      rows: ROSTER_420.map((r) => ({
        empId: r.empId,
        name: r.name,
        bankMasked: r.bankMasked,
        ifsc: r.ifsc,
        bankClusterFlag: r.bankClusterFlag,
      })),
      footnote:
        '420 Salary Accounts Scanned: 415 Unique Accounts; 2 Shared Account Clusters detected (5 Employee IDs). Verify HR KYC & attendance before classifying any shared account.',
    },
    {
      id: 'pay-ex-05',
      code: 'EX-05',
      title: 'Board Bonus Minutes, EPF TRRN Challans, Overtime Upload Log & Actuary Certificate',
      category: 'Statutory, Board & Control Evidence',
      date: '08 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'Company Secretary, EPFO Portal, Ops Roster & K. Srinivasan (FIAI)',
      referenceNo: 'OCCPL/STAT-OT-2026',
      evidenceRationale:
        'Proves PAY-04 unrecorded ₹14.80L Board-approved bonus, PAY-05 ₹6.90L unpaid EPF (₹4.60L overdue past due dates -> CARO 2020 Cl. 3(vii)(a)), PAY-06 ₹7.40L unapproved weekend OT on closed Feb weekends, while confirming PAY-07 MD pay and PAY-08 gratuity DBO ₹18.90L.',
      summary:
        'Consolidated statutory, secretarial, and operational roster extracts covering bonus accrual, EPF challans, manual overtime uploads, MD remuneration, and actuarial gratuity.',
      sections: [
        {
          heading: '1. Board Bonus Resolution (PAY-04 · ₹14.80 Lakhs Unrecorded)',
          paragraphs: [
            'Board Resolution dated 25-Mar-2026 approved a ₹14,80,000 FY 2025–26 performance bonus pool (communicated via CEO townhall email on 27-Mar-2026 for 15-Apr-2026 payout). Trial Balance carries ₹0 provision ("Accountant noted: will expense when paid in April").',
          ],
        },
        {
          heading: '2. EPF Statutory Challan Ageing (PAY-05 · ₹6.90 Lakhs Unpaid)',
          paragraphs: [
            'Total unpaid employee & employer EPF on 31-Mar-2026 = ₹6.90 Lakhs (Jan 2026 due 15-Feb: ₹2.25 L unpaid; Feb 2026 due 15-Mar: ₹2.35 L unpaid; Mar 2026 due 15-Apr: ₹2.30 L). Overdue arrears beyond statutory 15th due dates = ₹4.60 Lakhs, omitted from Draft CARO 2020 Clause 3(vii)(a). Employee share defaults face Income-tax Act Sec 36(1)(va) disallowance.',
          ],
        },
        {
          heading: '3. Manual Overtime Batch #OT-2026-02 & Master-Data Audit Trail (PAY-06 & PAY-02)',
          paragraphs: [
            'System Log confirms Payroll Executive Neha Jain’s user ID uploaded #OT-2026-02 (₹7.40 Lakhs weekend overtime across EMP-0501..EMP-0518) via manual CSV without Shift Supervisor Deepak Shetty’s sign-off; facility turnstile & client billing logs prove the Bengaluru centre was closed on Feb 14–15 and Feb 21–22. The same user ID modified exited employee EMP-0412 Kiran Nair’s bank account on 05-Oct-2025 without an HR ticket.',
          ],
        },
        {
          heading: '4. Clean Verifications — Managing Director Pay (PAY-07) & Actuary DBO (PAY-08)',
          paragraphs: [
            'Managing Director Rajesh Kulkarni (₹36.00 L) is duly approved by AGM Special Resolution (up to ₹42.00 L/yr under Sec 197/Schedule V), with TDS u/s 192 (₹8.40 L) remitted timely and Note 31 RPT disclosure complete. FIAI Actuary K. Srinivasan’s Ind AS 19 report (7.15% G-Sec discount rate, 7% escalation, 18% attrition) ties exactly to ₹18.90 L Gratuity DBO.',
          ],
        },
      ],
    },
    {
      id: 'pay-ex-06',
      code: 'EX-06',
      title: 'Bengaluru Cafeteria Vendor Contract & ISO 27001 Server Certification',
      category: 'Routine Admin & IT Compliance',
      date: '11 February 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'Facilities & InfoSec Teams',
      referenceNo: 'OCCPL/FAC-ISO/2026',
      evidenceRationale:
        'Routine third-party canteen service contract and annual ISO 27001 security surveillance certificate. Clean administrative records irrelevant to payroll accuracy.',
      summary:
        'Executed cafeteria catering SLA and annual ISO 27001 information security compliance certificate.',
      sections: [
        {
          heading: 'Corporate Cafeteria Catering Agreement',
          paragraphs: [
            'Subsidised meal bills are settled monthly against canteen vendor invoices; accounted properly under Staff Welfare Expenses.',
          ],
        },
        {
          heading: 'ISO 27001 Annual Surveillance Certificate',
          paragraphs: [
            'Bengaluru voice floor server room passed annual ISO/IEC 27001 surveillance audit on 11-Feb-2026 with zero impact on Note 24 payroll.',
          ],
        },
      ],
    },
    {
      id: 'pay-ex-07',
      code: 'EX-07',
      title: 'Clean Group Mediclaim Renewal & Annual PosH Internal Committee Filing',
      category: 'Routine HR Welfare & Statutory Compliance',
      date: '18 March 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'HR Welfare Desk & Internal Complaints Committee',
      referenceNo: 'OCCPL/HR-WEL/2026',
      evidenceRationale:
        'Valid employee group health insurance policy renewal and annual PosH statutory compliance filing with zero accounting or existence discrepancies.',
      summary:
        'Settled FY 2025–26 employee health insurance renewal premium receipts and annual PosH compliance confirmation.',
      sections: [
        {
          heading: 'Group Mediclaim Policy Renewal',
          paragraphs: [
            'Annual family floater premium prepaid/amortised accurately through 31-Mar-2026 per schedule.',
          ],
        },
        {
          heading: 'PosH Act Annual Statutory Return',
          paragraphs: [
            'Internal Complaints Committee annual report filed before the District Officer on 18-Mar-2026 with nil pending complaints.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'pay-calc-1',
      stage: 'risk-materiality',
      title: 'Calculation 1 — Overall Planning Materiality (5% of Draft PBT)',
      prompt:
        'Using EX-01 (Orbit Contact Centres Draft Profit Before Tax = ₹160.00 Lakhs), compute Overall Planning Materiality at the 5% benchmark (in ₹ Lakhs).',
      expectedValue: 8.0,
      unitLabel: '₹ Lakhs',
      tolerance: 0.01,
      formatHint: 'Draft PBT × 5%',
      solutionSteps:
        'Draft PBT (EX-01) = ₹160.00 Lakhs. 5% Overall Planning Materiality = 160.00 × 0.05 = ₹8.00 Lakhs (Performance Materiality = ₹6.00 Lakhs).',
      hints: {
        level1: 'Locate Draft PBT in the header/unit note of EX-01.',
        level2: 'Compute 5% of ₹160.00 Lakhs.',
        level3: '160.00 × 0.05 = 8.00 Lakhs.',
      },
    },
    {
      id: 'pay-calc-2',
      stage: 'testing',
      title: 'Calculation 2 — Unverified Shared-Account Payroll Across 420-Row Scan',
      prompt:
        'Filter EX-04 for all "Shared A/c" bank clusters and cross-check every employee ID in EX-03 (Biometric Days, CRM Logins & HR KYC). Compute the total FY 2025–26 payroll paid to shared-account records lacking biometric/CRM existence (in ₹ Lakhs).',
      expectedValue: 19.8,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Sum annual gross (EX-02) ONLY for shared-account IDs unverified in EX-03',
      solutionSteps:
        'EX-04 shows two shared-account clusters: (a) Apex Merchant Bank ****7821 across EMP-1088 Rohan Verma (₹9.60L), EMP-1091 Vikram Saini (₹5.40L), and EMP-1094 Pooja Malhotra (₹4.80L) — all three show 0 biometric days and 0 CRM logins in EX-03 (and match Neha Jain’s nominee account) = ₹19.80 Lakhs ghost payroll; (b) National Industrial Bank ****3319 across EMP-0214 Kavita Menon (₹5.40L, 238 swipes) & EMP-0215 Suresh Menon (₹6.00L, 241 swipes) is supported by Joint Spouse KYC #HR/KYC/2023-412 = ₹0.00 misstatement.',
      hints: {
        level1: 'Isolate the 5 employees in the two Shared A/c clusters of EX-04, then inspect their Biometric Days & HR Note in EX-03.',
        level2: 'Apex Merchant Bank ****7821 has 3 zero-swipe IDs (EMP-1088, EMP-1091, EMP-1094); check whether National Industrial Bank ****3319 has active attendance and joint spouse KYC.',
        level3: '9.60 + 5.40 + 4.80 = 19.80 Lakhs (exclude National Industrial Bank ****3319 active spouses).',
      },
    },
    {
      id: 'pay-calc-3',
      stage: 'testing',
      title: 'Calculation 3 — Total Fictitious, Post-Exit & Unapproved Payroll Overstatements',
      prompt:
        'Sum all overstated FY 2025–26 payroll charges across the full 420-employee population: (a) zero-attendance shared-account payroll (Calc 2), (b) post-resignation payments to EMP-0412 after 30-Sep-2025 (EX-03), and (c) unapproved weekend overtime batch #OT-2026-02 across EMP-0501..EMP-0518 (EX-02 & EX-05) (in ₹ Lakhs).',
      expectedValue: 31.7,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Ghost Cluster + Post-Exit Salary + Unapproved Overtime Batch',
      solutionSteps:
        'Ghost employee cluster Apex Merchant Bank ****7821 (₹19.80 L) + EMP-0412 post-resignation Oct–Mar salary (₹4.50 L out of ₹9.00 L total) + Manual #OT-2026-02 batch across closed Feb weekends (₹7.40 L) = 19.80 + 4.50 + 7.40 = ₹31.70 Lakhs overstated payroll expense.',
      hints: {
        level1: 'Add Calc 2 (ghost cluster) to EMP-0412 post-resignation Oct–Mar salary and #OT-2026-02 manual overtime.',
        level2: '₹19.80 L + ₹4.50 L (6 mos post-exit for Kiran Nair) + ₹7.40 L (#OT-2026-02).',
        level3: '19.80 + 4.50 + 7.40 = 31.70 Lakhs.',
      },
    },
    {
      id: 'pay-calc-4',
      stage: 'testing',
      title: 'Calculation 4 — Adjusted FY 2025–26 Gross Payroll & Bonus Cost (From EX-02 ₹2,419.20 L)',
      prompt:
        'Starting from the EX-02 420-Row Draft Payroll Register Total (₹2,419.20 Lakhs), deduct total overstated payroll charges (Calc 3) and add the unrecorded Board-approved year-end bonus accrual from EX-05 (PAY-04) to compute Adjusted Gross Salaries & Bonus Cost (in ₹ Lakhs).',
      expectedValue: 2402.3,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Draft ₹2,419.20L − Overstated Payroll + Unrecorded Bonus Accrual',
      solutionSteps:
        'Draft 420-Row Payroll Total = ₹2,419.20 L less overstated Ghost/Post-Exit/OT charges (−₹31.70 L) plus unrecorded 25-Mar-2026 Board-approved bonus (+₹14.80 L) = ₹2,402.30 Lakhs (Net reduction in Payroll Expense & increase in PBT = ₹16.90 Lakhs; Total Note 24 Adjusted Employee Benefits = 2,402.30 + 130.00 EPF + 18.90 Gratuity = ₹2,551.20 Lakhs).',
      hints: {
        level1: 'Subtract Calc 3 (₹31.70 L) from EX-02 total ₹2,419.20 L, then accrue the ₹14.80 L Board-approved bonus (EX-05).',
        level2: '2,419.20 − 31.70 + 14.80.',
        level3: '2,419.20 − 31.70 + 14.80 = 2,402.30 Lakhs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review the six full-population & statutory audit tracks drawn from EX-01..EX-05. Select at least 5 tracks to review test outputs and record Condition / Criteria / Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'pay-smp-1',
        referenceCode: 'EMP-1088, 1091, 1094',
        area: '420-Row Ghost & Shared Bank Cluster',
        description: 'Apex Merchant Bank ****7821 flagged in EX-04 & cross-checked to EX-03',
        recordedAmountLabel: '₹19.80 L',
        vouchingResult:
          'All three IDs show 0 biometric swipes and 0 CRM logins all year in EX-03; Apex Merchant Bank ****7821 matches Payroll Executive Neha Jain’s (EMP-0118) HR nominee account.',
        linkedExhibitId: 'pay-ex-04',
        hasException: true,
      },
      {
        id: 'pay-smp-2',
        referenceCode: 'EMP-0214 & EMP-0215',
        area: '420-Row Shared Bank Cross-Check (National Industrial Bank ****3319)',
        description: 'Duplicate bank account flagged in EX-04 checked against EX-03',
        recordedAmountLabel: '₹11.40 L (Clean)',
        vouchingResult:
          'EX-03 proves Kavita Menon (238 swipes, 2,140 CRM calls) and Suresh Menon (241 swipes, 1,890 QA audits) are active verified staff with Joint Spouse KYC #HR/KYC/2023-412.',
        linkedExhibitId: 'pay-ex-03',
        hasException: false,
      },
      {
        id: 'pay-smp-3',
        referenceCode: 'EMP-0412 (PAY-02)',
        area: 'Terminated Employee Post-Exit Salary Diversion',
        description: 'Kiran Nair exited 30-Sep-2025; paid Oct 2025–Mar 2026',
        recordedAmountLabel: '₹4.50 L (of ₹9.00 L)',
        vouchingResult:
          'EX-03 confirms 30-Sep-2025 relieving; EX-05 log shows bank details altered 05-Oct-2025 by Payroll Executive ID without HR ticket.',
        linkedExhibitId: 'pay-ex-03',
        hasException: true,
      },
      {
        id: 'pay-smp-4',
        referenceCode: 'EMP-0501..0518 (PAY-06)',
        area: 'Unapproved Weekend Overtime Batch #OT-2026-02',
        description: '18 Night-Shift agents manual CSV overtime upload',
        recordedAmountLabel: '₹7.40 L OT (₹93.80 L Gross)',
        vouchingResult:
          'EX-05 confirms manual CSV upload bypassed supervisor sign-off and billed weekends Feb 14–15 & 21–22 when the Bengaluru centre was shut.',
        linkedExhibitId: 'pay-ex-02',
        hasException: true,
      },
      {
        id: 'pay-smp-5',
        referenceCode: 'PAY-04 & PAY-05',
        area: 'Unrecorded Bonus Accrual & Unpaid EPF Arrears',
        description: '25-Mar-2026 Board Bonus Pool & Jan–Mar EPF Challans',
        recordedAmountLabel: '₹14.80 L / ₹6.90 L',
        vouchingResult:
          'Board approved ₹14.80L bonus on 25-Mar (₹0 accrued). EPF payable ₹6.90L includes ₹4.60L overdue Jan/Feb dues past 15th due dates (CARO 2020 Cl. 3(vii)(a)).',
        linkedExhibitId: 'pay-ex-05',
        hasException: true,
      },
      {
        id: 'pay-smp-6',
        referenceCode: 'PAY-03, PAY-07 & PAY-08',
        area: 'Clean Operations Leads, MD Pay & Actuarial Gratuity',
        description: 'EMP-0295, EMP-0001 (₹36.00L), 391 Clean Staff & DBO ₹18.90L',
        recordedAmountLabel: '₹2,263.90 L Clean Core',
        vouchingResult:
          'Biometric attendance, signed increments, AGM Sec 197 cap (₹42L limit), TDS u/s 192, and FIAI Ind AS 19 gratuity report (7.15% G-Sec) all reconcile cleanly.',
        linkedExhibitId: 'pay-ex-01',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'pay-find-1',
        title: 'Finding 1 — Full-Population Shared Bank A/c & Existence Screening (EX-02/03/04)',
        prompt:
          'Compare EX-04 (Duplicate Bank A/c Scan) with EX-03 (Biometric, CRM & HR Master) for every shared bank account cluster across the 420-employee population.',
        conditionPlaceholder: 'State findings for both shared bank clusters in EX-04 when verified against EX-03...',
        criteriaPlaceholder: 'Cite SA 240, SA 500 Existence/Corroboration, and Sec 143(12) Rule 13...',
        effectPlaceholder: 'Quantify true ghost payroll (₹19.80L) vs verified joint-account payroll (₹0)...',
        modelCondition:
          'EX-04 flags two shared bank clusters: Apex Merchant Bank ****7821 (EMP-1088, EMP-1091, EMP-1094 = ₹19.80L) and National Industrial Bank ****3319 (EMP-0214, EMP-0215 = ₹11.40L). Cross-checking EX-03 reveals all three Apex Merchant Bank ****7821 IDs have 0 biometric swipes and 0 CRM logins (matching Neha Jain’s emergency beneficiary account), whereas Kavita & Suresh Menon show 238/241 active days and Joint Spouse KYC #HR/KYC/2023-412.',
        modelCriteria:
          'SA 500 / SA 240 require corroborating automated bank-duplicate flags with independent physical/IT existence records; lack of HR-Payroll segregation violates SA 265 and triggers Sec 143(12) Rule 13 reporting (< ₹1 Cr -> Board within 2 days).',
        modelEffect:
          'Confirmed full-population ghost payroll is ₹19.80 Lakhs (not ₹31.20 Lakhs), avoiding a false accusation on genuine spouses while proving collusive defalcation > ₹8.00L Overall Materiality.',
      },
      {
        id: 'pay-find-2',
        title: 'Finding 2 — Combined Payroll Adjustments, Bonus Accrual & CARO 2020 Statutory Dues',
        prompt:
          'Synthesize the post-exit diversion (EMP-0412), manual overtime (#OT-2026-02), unrecorded bonus (PAY-04), and overdue EPF (PAY-05).',
        conditionPlaceholder: 'Summarize EMP-0412 H2, #OT-2026-02, ₹14.80L bonus omission, and ₹4.60L overdue EPF...',
        criteriaPlaceholder: 'Cite SA 265, Ind AS 19 / AS 15, CARO 2020 Cl. 3(vii)(a), and Sec 36(1)(va)...',
        effectPlaceholder: 'Quantify ₹31.70L overstated payroll, ₹2,402.30L adjusted payroll, and CARO/TCWG reporting...',
        modelCondition:
          'EMP-0412 received ₹4.50L after 30-Sep-2025 exit (bank changed without HR ticket); #OT-2026-02 added ₹7.40L weekend OT for closed Feb weekends; ₹14.80L Board-approved bonus (25-Mar-2026) was omitted; ₹4.60L of Jan–Feb EPF dues remain overdue past statutory 15th due dates.',
        modelCriteria:
          'SA 265 requires written TCWG communication of SoD failures; Ind AS 19 / AS 15 mandates accruing constructive/legal bonus obligations; CARO 2020 Cl. 3(vii)(a) & Sec 36(1)(va) govern overdue statutory employee dues.',
        modelEffect:
          'Overstated payroll charges total ₹31.70L; net Adjusted 420-Row Gross Payroll & Bonus drops from ₹2,419.20L to ₹2,402.30L (−₹16.90L net expense), Note 24 adjusts to ₹2,551.20L, and overdue EPF requires CARO reporting + tax disallowance.',
      },
    ],
  },

  decisions: [
    {
      id: 'pay-dec-risk1',
      stage: 'risk-materiality',
      title: 'Risk Call 1 — Fraud Escalation Threshold (Companies Act Sec 143(12) & Rule 13)',
      context:
        'Initial sampling flagged EMP-1088 (₹9.60L) and EMP-0412 (₹4.50L) linked to Payroll Executive Neha Jain’s user ID — prompting expanded 420-row testing. Total payroll fraud exposure across all 420 rows stands below ₹1.00 Crore.',
      prompt: 'What is the mandatory reporting & investigation path under SA 240 and Sec 143(12)?',
      options: [
        {
          id: 'pr1-a',
          text: 'Report fraud (< ₹1 Cr) to AC/Board in 2 days u/s 143(12) Rule 13 (ADT-4 ≥ ₹1 Cr); test all 420 rows without tipping off Executive.',
        },
        {
          id: 'pr1-b',
          text: 'File Form ADT-4 directly with the Central Government within 45 days regardless of whether the aggregate suspected payroll fraud reaches the statutory ₹1.00 Crore threshold.',
        },
        {
          id: 'pr1-c',
          text: 'Confront Payroll Executive Neha Jain privately first so HR can obtain a voluntary recovery cheque and resignation letter before escalating any suspected fraud finding to the Board or Audit Committee.',
        },
        {
          id: 'pr1-d',
          text: 'Mention it only in the year-end management letter since ₹9.60L beat ₹8.00L OM.',
        },
      ],
      correctOptionId: 'pr1-a',
      relevantExhibitIds: ['pay-ex-03', 'pay-ex-04', 'pay-ex-05'],
      debriefExplanation:
        'Under Sec 143(12) read with Rule 13 of the Companies (Audit and Auditors) Rules, frauds involving < ₹1 Crore are reported to the Board/Audit Committee within 2 days (not Central Govt via ADT-4 unless ≥ ₹1 Crore), and SA 240 prohibits alerting suspected perpetrators while extending population testing.',
      standardReference: 'SA 240 · Companies Act Sec 143(12) & Rule 13',
      hints: {
        level1: 'Check the statutory ₹1.00 Crore threshold separating Audit Committee/Board reporting from Central Government Form ADT-4.',
        level2: 'Full-population fraud totals ₹31.70L (still below ₹1.00 Crore).',
        level3: 'Report to Board / Audit Committee within 2 days under Sec 143(12), expand 420-row testing, and never tip off the perpetrator.',
      },
    },
    {
      id: 'pay-dec-disc1',
      stage: 'confrontation',
      title: 'Discussion 1 — CFO Resists Bonus Accrual, EPF Disclosure & Control Remediation',
      context:
        'In the Bengaluru clearance meeting, CFO S. Krishnamurthy agrees to terminate the three dummy IDs silently next week but pushes back on the bonus accrual and statutory disclosures.',
      dialogue: [
        {
          speaker: 'S. Krishnamurthy',
          role: 'Chief Financial Officer',
          statement:
            'Look, the ₹14.80 Lakh bonus is only being paid on 15 April — we always book bonuses on cash basis. We’ll clear the ₹4.60 Lakh Jan–Feb EPF next month, so skip CARO reporting. And please keep HR’s master-file weakness out of Board minutes; we’ll counsel Neha internally.',
        },
      ],
      prompt: 'How must you respond under Ind AS 19 / AS 15, CARO 2020, and SA 265?',
      options: [
        {
          id: 'pd1-opt-a',
          text: 'Accrue ₹14.80L bonus (Ind AS 19/AS 15); report EPF u/s CARO 2020 Cl. 3(vii)(a) & 36(1)(va); send written SA 265 & Sec 143(12) AC/Board notice.',
        },
        {
          id: 'pd1-opt-b',
          text: 'Accept cash-basis bonus accounting for consistency with FY 2024–25 and waive CARO 2020 reporting if Orbit deposits overdue Jan–Feb EPF arrears before audit sign-off.',
        },
        {
          id: 'pd1-opt-c',
          text: 'Issue informal oral guidance to the HR Head on payroll master-data segregation since internal HR counselling of Neha Jain adequately resolves the underlying control deficiency for statutory audit purposes.',
        },
        {
          id: 'pd1-opt-d',
          text: 'Accrue 50% of the bonus pool and offset it against the ₹19.80L ghost claim.',
        },
      ],
      correctOptionId: 'pd1-opt-a',
      relevantExhibitIds: ['pay-ex-01', 'pay-ex-05'],
      debriefExplanation:
        'A formal 25-Mar Board resolution communicated to staff creates a binding obligation on 31 March (Ind AS 19 / AS 15). Subsequent EPF payment does not erase past-due defaults existing at year-end/over the year under CARO 2020 Cl. 3(vii)(a), and SA 265 requires written communication of significant control deficiencies to TCWG.',
      standardReference: 'Ind AS 19 / AS 15 · CARO 2020 Cl. 3(vii)(a) · SA 265 · Sec 143(12)',
      hints: {
        level1: 'Does paying overdue EPF after 31 March erase statutory due-date defaults during FY 2025–26 under CARO 2020?',
        level2: 'Did the 25-Mar Board resolution & 27-Mar townhall establish a present obligation at year-end?',
        level3: 'Require ₹14.80L bonus accrual, CARO 2020 Cl. 3(vii)(a) reporting, and written SA 265 / Sec 143(12) Board escalation.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 'pay-written-ghost',
      title: 'Ghost Employee & Full-Population Payroll Audit Report — Orbit Contact Centres Pvt. Ltd.',
      prompt:
        'Draft a formal Ghost Employee & Payroll Investigation Report addressed to Engagement Partner Engagement Partner Meera Kulkarni and the Audit Committee. Cover: (1) Full-Population 420-Row Methodology & Shared Bank Account Findings (contrasting verified false-positive risk vs. confirmed ghost accounts across EX-02, EX-03, EX-04); (2) Quantified Note 24 Payroll Reconciliation (from ₹2,419.20L Payroll Register / ₹2,568.10L Note 24 to Adjusted figures); (3) Control Root-Cause under SA 265; and (4) Sec 143(12), CARO 2020 Cl. 3(vii)(a), Sec 36(1)(va), and SA 705 reporting actions.',
      guidanceNote:
        'Cite exact Employee IDs, bank masks, ₹ Lakhs amounts, and exhibits (EX-01..EX-05). Address clean items upheld (MD ₹36.00L, DBO ₹18.90L, and verified joint-account spouses).',
      recommendedWords: '260–380 words',
      modelAnswer: [
        'GHOST EMPLOYEE & PAYROLL INVESTIGATION REPORT — ORBIT CONTACT CENTRES PVT. LTD. (FY 2025–26)',
        '1. Full-Population 420-Row Screening & Shared Bank Account Verification (Overall Materiality ₹8.00L): Cross-matching EX-02 (420-Row Payroll = ₹2,419.20L), EX-03 (Biometric/CRM/HR), and EX-04 (Bank A/c Analytics) identified 2 Shared Bank Account clusters across 5 Employee IDs:',
        '- Confirmed Ghost Employee Cluster (Apex Merchant Bank ****7821 · ₹19.80L): EMP-1088 Rohan Verma (₹9.60L), EMP-1091 Vikram Saini (₹5.40L), and EMP-1094 Pooja Malhotra (₹4.80L) logged 0 biometric days and 0 CRM logins all year (EX-03); Apex Merchant Bank ****7821 matches Payroll Executive Neha Jain’s (EMP-0118) nominee account.',
        '- Genuine Family Joint Account Cleared (National Industrial Bank ****3319 · ₹11.40L Clean): EMP-0214 Kavita Menon (₹5.40L, 238 swipes, 2,140 CRM logins) and EMP-0215 Suresh Menon (₹6.00L, 241 swipes, 1,890 QA audits) are active employees with Joint Spouse KYC #HR/KYC/2023-412 (EX-03) — ₹0 misstatement.',
        '2. Post-Exit, Overtime & Bonus Reconciliation (Gross Payroll ₹2,419.20L -> ₹2,402.30L): Deduct Ghost Cluster (−₹19.80L), Terminated EMP-0412 Kiran Nair Oct–Mar salary after 30-Sep exit & unauthorized 05-Oct bank edit (−₹4.50L), and unapproved weekend overtime #OT-2026-02 billed on closed Feb weekends (−₹7.40L) = −₹31.70L overstated charges. Accrue 25-Mar Board-approved Bonus (+₹14.80L per Ind AS 19 / AS 15). Net Payroll & Bonus Expense adjusts to ₹2,402.30L (Note 24 total adjusts from ₹2,568.10L to ₹2,551.20L; PBT improves +₹16.90L). Clean items upheld: MD remuneration ₹36.00L (within ₹42.00L AGM Sec 197 cap) and Actuarial Gratuity ₹18.90L.',
        '3. SA 265 Control Deficiency, Sec 143(12) & CARO 2020 Actions: Absence of HR-Payroll master-data segregation and missing overtime approvals enabled ₹31.70L fraud/override — issue mandatory written SA 265 report to TCWG requiring role separation and dual bank-edit authorization. Because total fraud (₹31.70L) < ₹1.00 Crore Rule 13 limit, notify Audit Committee / Board within 2 days under Sec 143(12) (no ADT-4 unless additional analytics reaches ₹1 Cr). Report ₹4.60L overdue Jan–Feb EPF under CARO 2020 Cl. 3(vii)(a) & disallow employee EPF u/s 36(1)(va); qualify under SA 705 if unadjusted.',
      ],
      keyTerms: [
        { term: '19.80', aliases: ['EMP-1088', 'EMP-1091', 'EMP-1094', 'Apex Merchant Bank'] },
        { term: '31.70', aliases: ['4.50', '7.40', 'EMP-0412', 'OT-2026-02'] },
        { term: '2,402.30', aliases: ['2402.30', '14.80', '2,551.20', '2551.20'] },
        { term: 'National Industrial Bank', aliases: ['3319', 'Kavita', 'Suresh', 'spouse', 'family'] },
        { term: 'Sec 143(12)', aliases: ['Rule 13', '2 days', '1 Crore'] },
        { term: 'SA 265', aliases: ['Segregation', 'TCWG'] },
        { term: 'CARO 2020', aliases: ['3(vii)(a)', 'EPF', '36(1)(va)'] },
        { term: 'Ind AS 19', aliases: ['AS 15', 'Board resolution'] },
      ],
      rubric: [
        {
          id: 'pay-rub-1',
          criterion: '420-Row Shared Bank Analysis & Family Exception Separation',
          detail:
            'Isolates ₹19.80L across EMP-1088/1091/1094 (0 swipes, Apex Merchant Bank ****7821 linked to Neha Jain) while clearing genuine spouses EMP-0214 & EMP-0215 (National Industrial Bank ****3319, 238/241 swipes & Joint KYC).',
          maxPoints: 8,
        },
        {
          id: 'pay-rub-2',
          criterion: 'Quantified Payroll Reconciliation Bridge (₹2,419.20L -> ₹2,402.30L)',
          detail:
            'Deducts ₹31.70L overstated charges (₹19.80L ghost + ₹4.50L post-exit + ₹7.40L unapproved OT), accrues ₹14.80L bonus (Ind AS 19), and upholds clean MD & Gratuity balances.',
          maxPoints: 7,
        },
        {
          id: 'pay-rub-3',
          criterion: 'SA 265 Control Deficiency & Sec 143(12) Fraud Governance',
          detail:
            'Identifies HR-Payroll SoD breakdown, mandates written TCWG notice (SA 265), and applies < ₹1 Cr / 2-day Board notice under Sec 143(12) Rule 13.',
          maxPoints: 5,
        },
        {
          id: 'pay-rub-4',
          criterion: 'CARO 2020 Cl. 3(vii)(a), Sec 36(1)(va) & SA 705 Reporting',
          detail:
            'Documents ₹4.60L overdue EPF for CARO 2020 reporting, tax disallowance of delayed employee contributions, and SA 705 modification if uncorrected.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1: 'Distinguish Apex Merchant Bank ****7821 ghost IDs (₹19.80L) from genuine joint-account spouses National Industrial Bank ****3319, then bridge Draft ₹2,419.20L -> ₹2,402.30L.',
        level2: 'Verify totals: Ghost ₹19.80L + Post-exit ₹4.50L + OT ₹7.40L = ₹31.70L; less ₹14.80L Bonus accrual -> ₹16.90L net reduction.',
        level3: 'Cover SA 265 written TCWG notice, Sec 143(12) 2-day Board notification (< ₹1 Cr), CARO 2020 Cl. 3(vii)(a) for EPF, and Sec 36(1)(va).',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'pay-iss-1',
      title: 'Shared Bank Account Twist: Ghost Cluster Apex Merchant Bank ****7821 (₹19.80L) vs. Genuine Family Account National Industrial Bank ****3319',
      summary:
        'Cross-matching EX-04 (Bank Scan) with EX-03 (Biometric/CRM/HR) reveals Apex Merchant Bank ****7821 covers 3 non-existent staff (EMP-1088, EMP-1091, EMP-1094 = ₹19.80L) linked to Payroll Executive Neha Jain, whereas National Industrial Bank ****3319 belongs to genuine active spouses Kavita & Suresh Menon (238/241 swipes & Joint KYC #HR/KYC/2023-412).',
      provingExhibitIds: ['pay-ex-03', 'pay-ex-04'],
      standardReference: 'SA 240 · SA 500 Existence · SA 265 Segregation of Duties',
      detectionRequiredExhibitIds: ['pay-ex-03', 'pay-ex-04'],
      detectionCalculationIds: ['pay-calc-2'],
      detectionSampleIds: ['pay-smp-1', 'pay-smp-2'],
    },
    {
      id: 'pay-iss-2',
      title: 'Post-Termination Diversion (EMP-0412 · ₹4.50L) & Unapproved Overtime (#OT-2026-02 · ₹7.40L)',
      summary:
        'EMP-0412 received ₹4.50L across Oct–Mar after exiting on 30-Sep-2025 following an unauthorized 05-Oct bank edit, while manual upload #OT-2026-02 billed ₹7.40L weekend overtime on closed Feb weekends — bringing total overstated payroll charges to ₹31.70L.',
      provingExhibitIds: ['pay-ex-02', 'pay-ex-03', 'pay-ex-05'],
      standardReference: 'SA 240 · SA 330 Control Override · Sec 143(12) Rule 13',
      detectionCalculationIds: ['pay-calc-3'],
      detectionDecisionIds: ['pay-dec-risk1'],
      detectionSampleIds: ['pay-smp-3', 'pay-smp-4'],
    },
    {
      id: 'pay-iss-3',
      title: 'Unrecorded Year-End Bonus Obligation (PAY-04 · +₹14.80L -> ₹2,402.30L Adjusted Payroll)',
      summary:
        'The 25-Mar-2026 Board resolution and 27-Mar employee announcement created a present obligation for ₹14.80L FY26 bonus under Ind AS 19 / AS 15. Combined with removing ₹31.70L overstated charges, 420-row Payroll & Bonus adjusts from ₹2,419.20L to ₹2,402.30L.',
      provingExhibitIds: ['pay-ex-01', 'pay-ex-05'],
      standardReference: 'Ind AS 19 / AS 15 · SA 500 Completeness',
      detectionCalculationIds: ['pay-calc-4'],
      detectionDecisionIds: ['pay-dec-disc1'],
      detectionSampleIds: ['pay-smp-5'],
    },
    {
      id: 'pay-iss-4',
      title: 'Overdue EPF Remittances Requiring CARO 2020 Cl. 3(vii)(a) & Tax Disallowance (₹6.90L)',
      summary:
        '₹4.60L of Jan–Feb 2026 EPF contributions remain overdue past statutory 15th due dates on 31-Mar-2026, triggering CARO 2020 Clause 3(vii)(a) reporting, SA 250 assessment, and Sec 36(1)(va) disallowance of delayed employee contributions.',
      provingExhibitIds: ['pay-ex-05'],
      standardReference: 'CARO 2020 Clause 3(vii)(a) · SA 250 · Income-tax Act Sec 36(1)(va)',
      detectionDecisionIds: ['pay-dec-disc1'],
      detectionSampleIds: ['pay-smp-5'],
    },
  ],

  followUpQuestions: [
    {
      id: 'pay-fq-1',
      question:
        'In a full-population bank duplicate scan (EX-04), why was it essential to cross-check EX-03 before flagging National Industrial Bank ****3319 alongside Apex Merchant Bank ****7821?',
      standardReference: 'SA 500 Audit Evidence · SA 240 Corroboration',
      suggestedAnswer:
        'Automated bank-account clustering identifies shared bank accounts as risk indicators, not automatic proof of fraud. Cross-checking EX-03 confirmed that Apex Merchant Bank ****7821 paid three zero-attendance IDs linked to Payroll Executive Neha Jain (₹19.80L ghost payroll), whereas National Industrial Bank ****3319 paid two verified active spouses (238 and 241 biometric days) with signed Joint Spouse KYC #HR/KYC/2023-412.',
    },
    {
      id: 'pay-fq-2',
      question:
        'How does Companies Act Sec 143(12) read with Rule 13 distinguish reporting for the ₹31.70 Lakhs payroll fraud versus frauds ≥ ₹1.00 Crore?',
      standardReference: 'Companies Act Sec 143(12) & Rule 13 · SA 240',
      suggestedAnswer:
        'Where suspected fraud by officers or employees involves an amount below ₹1.00 Crore (here ₹31.70L across ghost payroll, post-exit diversion, and unapproved overtime), the auditor reports the matter to the Audit Committee / Board within 2 days of knowledge (noting person, nature, and amount). Form ADT-4 reporting to the Central Government applies when the fraud amount is ₹1.00 Crore or more.',
    },
    {
      id: 'pay-fq-3',
      question:
        'Why must the ₹14.80 Lakhs bonus approved on 25 March 2026 (paid 15 April) be accrued in FY 2025–26, and why can overdue Jan–Feb EPF dues not be omitted from CARO 2020 even if settled in April?',
      standardReference: 'Ind AS 19 / AS 15 · CARO 2020 Cl. 3(vii)(a) · Sec 36(1)(va)',
      suggestedAnswer:
        'Under Ind AS 19 / AS 15, the 25-Mar Board resolution and 27-Mar staff communication established a legal/constructive obligation on 31 March for FY 2025–26 service regardless of April cash payout. Under CARO 2020 Clause 3(vii)(a), the auditor must report regularity of statutory dues deposited during the year — later payment in April does not cure statutory due-date defaults in Feb/Mar, and delayed employee EPF contributions attract Sec 36(1)(va) disallowance.',
    },
  ],
};
