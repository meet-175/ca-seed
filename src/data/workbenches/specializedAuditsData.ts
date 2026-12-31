/**
 * Dynamic Randomizer Pools for Deshmukh & Associates Specialized Audits
 * Covers: NGO (Aasha Foundation), Hospital (City Care Hospital),
 * Hotel (The Grand Palace Hotel), Joint Audit (Bharat Steel Ltd.),
 * Forensic Audit (Ghost Traders Pvt. Ltd.), and Lead Audit (Kaveri Group).
 */

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ============================================================================
// 1. NGO AUDIT — AASHA FOUNDATION (Fund Tracer)
// ============================================================================

export interface NgoDonationCard {
  id: string;
  donor: string;
  amountLabel: string;
  purpose: string;
  receiptNo: string;
  correctBucket: 'restricted' | 'unrestricted';
  rationale: string;
}

export interface NgoExpenseRow {
  id: string;
  date: string;
  voucherNo: string;
  particulars: string;
  fundCharged: string;
  amountLabel: string;
  isViolation: boolean;
  violationDetail: string;
}

export const NGO_DONATION_POOL: NgoDonationCard[] = [
  {
    id: 'ngo-don-1',
    donor: 'Ministry of Social Justice (Govt. Grant)',
    amountLabel: '₹50,00,000',
    purpose: 'Specifically earmarked for constructing the Girls Hostel & School Wing.',
    receiptNo: 'REC-1041',
    correctBucket: 'restricted',
    rationale: 'Specific-purpose government capital grant is strictly Restricted; cannot be diverted to general overheads.',
  },
  {
    id: 'ngo-don-2',
    donor: 'Late Shri R.K. Deshpande Estate',
    amountLabel: '₹35,00,000',
    purpose: 'Written direction: “To be held permanently as Corpus Fund under Sec. 11(1)(d).”',
    receiptNo: 'REC-1044',
    correctBucket: 'restricted',
    rationale: 'Corpus donations with specific written donor directions under Sec. 11(1)(d) are capital/restricted receipts.',
  },
  {
    id: 'ngo-don-3',
    donor: 'Global Child Aid Foundation (FCRA)',
    amountLabel: '₹28,50,000',
    purpose: 'Foreign Contribution strictly for rural vaccination drives (FCRA Designated A/c).',
    receiptNo: 'REC-1049',
    correctBucket: 'restricted',
    rationale: 'FCRA foreign contributions must be segregated and applied solely to the approved project.',
  },
  {
    id: 'ngo-don-4',
    donor: 'Kaveri CSR Trust',
    amountLabel: '₹18,00,000',
    purpose: 'CSR grant tied exclusively to purchasing 60 computer lab terminals.',
    receiptNo: 'REC-1053',
    correctBucket: 'restricted',
    rationale: 'Earmarked CSR project grant creates a binding donor restriction.',
  },
  {
    id: 'ngo-don-5',
    donor: 'Dr. Meenakshi Endowment',
    amountLabel: '₹12,00,000',
    purpose: 'Scholarship Endowment — principal locked; only annual interest may fund tuition.',
    receiptNo: 'REC-1058',
    correctBucket: 'restricted',
    rationale: 'Endowment principal is permanently restricted by donor stipulation.',
  },
  {
    id: 'ngo-don-6',
    donor: 'Annual Charity Marathon Proceeds',
    amountLabel: '₹14,20,000',
    purpose: 'Public ticket & sponsorship receipts with no donor-imposed project condition.',
    receiptNo: 'REC-1062',
    correctBucket: 'unrestricted',
    rationale: 'General fundraising proceeds without donor stipulation belong to Unrestricted General Funds.',
  },
  {
    id: 'ngo-don-7',
    donor: 'Walk-in Public Donations (Online UPI)',
    amountLabel: '₹9,80,000',
    purpose: 'General donations for day-to-day orphanage food, electricity, and staff salaries.',
    receiptNo: 'REC-1065',
    correctBucket: 'unrestricted',
    rationale: 'General voluntary contributions without restriction are Unrestricted.',
  },
  {
    id: 'ngo-don-8',
    donor: 'Life & Annual Patron Subscriptions',
    amountLabel: '₹6,40,000',
    purpose: 'Annual membership dues collected to support routine trust administration.',
    receiptNo: 'REC-1069',
    correctBucket: 'unrestricted',
    rationale: 'Routine annual subscriptions with no special earmark are Unrestricted revenue.',
  },
  {
    id: 'ngo-don-9',
    donor: 'Sale of Handmade Orphanage Crafts',
    amountLabel: '₹3,90,000',
    purpose: 'Diwali exhibition stall revenue credited to general operating account.',
    receiptNo: 'REC-1072',
    correctBucket: 'unrestricted',
    rationale: 'Incidental craft sales without donor conditions are Unrestricted.',
  },
];

const NGO_CLEAN_EXPENSES: NgoExpenseRow[] = [
  {
    id: 'ngo-exp-clean-1',
    date: '14 Oct 2025',
    voucherNo: 'JV-408',
    particulars: 'Cement & Steel Suppliers — Hostel Wing Slab Work (Architect Certified)',
    fundCharged: 'Restricted School Building Grant',
    amountLabel: '₹16,40,000',
    isViolation: false,
    violationDetail: 'Valid capital utilization matching the grant purpose with architect certification.',
  },
  {
    id: 'ngo-exp-clean-2',
    date: '29 Nov 2025',
    voucherNo: 'JV-452',
    particulars: 'Orphanage Groceries, Milk & Nutrition Supplies (Monthly Tender)',
    fundCharged: 'Unrestricted General Fund',
    amountLabel: '₹4,15,000',
    isViolation: false,
    violationDetail: 'Routine charitable operating expenditure properly charged to General Fund.',
  },
  {
    id: 'ngo-exp-clean-3',
    date: '18 Jan 2026',
    voucherNo: 'JV-511',
    particulars: '60 Desktop Terminals Installed in Computer Lab (Asset Register Verified)',
    fundCharged: 'Restricted CSR Lab Grant',
    amountLabel: '₹17,85,000',
    isViolation: false,
    violationDetail: 'Verified asset installation aligned with the CSR grant mandate.',
  },
  {
    id: 'ngo-exp-clean-4',
    date: '04 Feb 2026',
    voucherNo: 'JV-539',
    particulars: 'Caregiver & Teacher Salaries (PF & TDS Compliant)',
    fundCharged: 'Unrestricted General Fund',
    amountLabel: '₹6,20,000',
    isViolation: false,
    violationDetail: 'Authorized payroll for orphanage staff charged to Unrestricted General Fund.',
  },
];

const NGO_VIOLATION_POOL: NgoExpenseRow[] = [
  {
    id: 'ngo-exp-bad-1',
    date: '19 Dec 2025',
    voucherNo: 'JV-487',
    particulars: 'Trustee Luxury SUV Down-Payment & Switzerland Family Travel',
    fundCharged: 'Restricted School Building Grant',
    amountLabel: '₹5,40,000',
    isViolation: true,
    violationDetail:
      'Direct diversion of a Restricted School Building Grant for personal benefit of a Specified Person (Trustee) — triggers Sec. 13(1)(c) & Sec. 12AB cancellation risk plus Form 10B/10BB qualification.',
  },
  {
    id: 'ngo-exp-bad-2',
    date: '22 Jan 2026',
    voucherNo: 'JV-519',
    particulars: 'Interior Renovation of Managing Trustee’s Private Farmhouse',
    fundCharged: 'Restricted FCRA Vaccination Grant',
    amountLabel: '₹6,80,000',
    isViolation: true,
    violationDetail:
      'Severe diversion of FCRA Restricted Funds to a Trustee’s personal property — violates Sec. 13(1)(c) of the Income-tax Act, Sec. 12AB, and FCRA 2010 utilization rules.',
  },
  {
    id: 'ngo-exp-bad-3',
    date: '11 Feb 2026',
    voucherNo: 'JV-554',
    particulars: 'Event Catering & Jewellery Advance — Trustee’s Son’s Wedding',
    fundCharged: 'Restricted Corpus Endowment Fund',
    amountLabel: '₹5,00,000',
    isViolation: true,
    violationDetail:
      'Unauthorized personal withdrawal from permanently restricted Corpus Fund for a Trustee’s family event — direct Sec. 13(1)(c) & Sec. 12A/80G violation.',
  },
];

export function generateNgoSession(): {
  donations: NgoDonationCard[];
  expenses: NgoExpenseRow[];
  violation: NgoExpenseRow;
} {
  const restricted = shuffle(
    NGO_DONATION_POOL.filter((d) => d.correctBucket === 'restricted')
  ).slice(0, 3);
  const unrestricted = shuffle(
    NGO_DONATION_POOL.filter((d) => d.correctBucket === 'unrestricted')
  ).slice(0, 2);
  const donations = shuffle([...restricted, ...unrestricted]);
  const violation = shuffle(NGO_VIOLATION_POOL)[0];
  const clean = shuffle(NGO_CLEAN_EXPENSES).slice(0, 3);
  const expenses = shuffle([violation, ...clean]);
  return { donations, expenses, violation };
}

// ============================================================================
// 2. HOSPITAL AUDIT — CITY CARE HOSPITAL (TPA Claim Matcher & Drug Expiry)
// ============================================================================

export interface HospitalPatientRecord {
  id: string;
  patientName: string;
  uhid: string;
  procedure: string;
  admitDate: string;
  dischargeDate: string;
  wardSummary: string;
  approvedTariff: string;
}

export interface HospitalTpaClaim {
  id: string;
  patientId: string;
  claimNo: string;
  insurer: string;
  billedProcedure: string;
  billedDates: string;
  claimAmount: string;
  isFraudMismatch: boolean;
  mismatchReason: string;
}

export interface HospitalDrugBatch {
  id: string;
  drugName: string;
  batchNo: string;
  category: string;
  expiryDate: string;
  daysToExpiry: number;
  stockValue: string;
  mustWriteDown: boolean;
  reason: string;
}

interface HospitalCasePair {
  patient: HospitalPatientRecord;
  claim: HospitalTpaClaim;
}

const HOSPITAL_CLEAN_PAIRS: HospitalCasePair[] = [
  {
    patient: {
      id: 'pat-1',
      patientName: 'Suresh Kulkarni',
      uhid: 'UHID-8821',
      procedure: 'Coronary Angioplasty (Single Stent)',
      admitDate: '04 Feb 2026',
      dischargeDate: '07 Feb 2026',
      wardSummary: '2 days Cath/ICU + 1 day Deluxe Room',
      approvedTariff: '₹2,50,000',
    },
    claim: {
      id: 'tpa-1',
      patientId: 'pat-1',
      claimNo: 'TPA-4410',
      insurer: 'Star Health TPA',
      billedProcedure: 'Coronary Angioplasty (Single Stent)',
      billedDates: '04 Feb – 07 Feb 2026',
      claimAmount: '₹2,50,000',
      isFraudMismatch: false,
      mismatchReason: 'Discharge dates, ICU days, and package tariff tie out exactly.',
    },
  },
  {
    patient: {
      id: 'pat-2',
      patientName: 'Meera Sundaram',
      uhid: 'UHID-8844',
      procedure: 'Total Knee Replacement (Right)',
      admitDate: '12 Feb 2026',
      dischargeDate: '16 Feb 2026',
      wardSummary: 'OT Package + 4 days Ortho Ward',
      approvedTariff: '₹1,95,000',
    },
    claim: {
      id: 'tpa-2',
      patientId: 'pat-2',
      claimNo: 'TPA-4429',
      insurer: 'MediAssist India',
      billedProcedure: 'Total Knee Replacement (Right)',
      billedDates: '12 Feb – 16 Feb 2026',
      claimAmount: '₹1,95,000',
      isFraudMismatch: false,
      mismatchReason: 'Implant invoice, OT notes, and stay duration match the TPA claim.',
    },
  },
  {
    patient: {
      id: 'pat-3',
      patientName: 'Raghavendra Rao',
      uhid: 'UHID-8879',
      procedure: 'Laparoscopic Cholecystectomy',
      admitDate: '19 Feb 2026',
      dischargeDate: '21 Feb 2026',
      wardSummary: '2 days Surgical Ward',
      approvedTariff: '₹88,000',
    },
    claim: {
      id: 'tpa-3',
      patientId: 'pat-3',
      claimNo: 'TPA-4461',
      insurer: 'Deccan Commercial Bank ERGO Health',
      billedProcedure: 'Laparoscopic Cholecystectomy',
      billedDates: '19 Feb – 21 Feb 2026',
      claimAmount: '₹88,000',
      isFraudMismatch: false,
      mismatchReason: 'Discharge summary matches claim form and approved insurer tariff.',
    },
  },
  {
    patient: {
      id: 'pat-4',
      patientName: 'Farida Begum',
      uhid: 'UHID-8902',
      procedure: 'Cataract Phaco Surgery (Bilateral)',
      admitDate: '24 Feb 2026',
      dischargeDate: '24 Feb 2026',
      wardSummary: 'Day-care Ophthalmology Package',
      approvedTariff: '₹64,000',
    },
    claim: {
      id: 'tpa-4',
      patientId: 'pat-4',
      claimNo: 'TPA-4488',
      insurer: 'Paramount TPA',
      billedProcedure: 'Cataract Phaco Surgery (Bilateral)',
      billedDates: '24 Feb 2026 (Day-care)',
      claimAmount: '₹64,000',
      isFraudMismatch: false,
      mismatchReason: 'Day-care procedure and lens batch numbers verified.',
    },
  },
  {
    patient: {
      id: 'pat-5',
      patientName: 'Prakash Deshmukh',
      uhid: 'UHID-8918',
      procedure: 'Renal Stone Lithotripsy (PCNL)',
      admitDate: '02 Mar 2026',
      dischargeDate: '05 Mar 2026',
      wardSummary: '3 days Urology Semi-Private',
      approvedTariff: '₹1,18,000',
    },
    claim: {
      id: 'tpa-5',
      patientId: 'pat-5',
      claimNo: 'TPA-4503',
      insurer: 'FHPL TPA',
      billedProcedure: 'Renal Stone Lithotripsy (PCNL)',
      billedDates: '02 Mar – 05 Mar 2026',
      claimAmount: '₹1,18,000',
      isFraudMismatch: false,
      mismatchReason: 'Nursing chart and discharge summary corroborate billed stay.',
    },
  },
];

const HOSPITAL_FRAUD_PAIRS: HospitalCasePair[] = [
  {
    patient: {
      id: 'pat-fraud-1',
      patientName: 'Vikramaditya Joshi',
      uhid: 'UHID-8935',
      procedure: 'Observation & Cardiac Stress Workup (No Surgery)',
      admitDate: '01 Mar 2026',
      dischargeDate: '03 Mar 2026',
      wardSummary: 'Discharged stable on 03 Mar; no ICU stay',
      approvedTariff: '₹42,000',
    },
    claim: {
      id: 'tpa-fraud-1',
      patientId: 'pat-fraud-1',
      claimNo: 'TPA-4527',
      insurer: 'Sahyadri Commercial Bank Lombard Health',
      billedProcedure: 'Emergency ICU Stay + Valve Intervention (04 Mar – 07 Mar)',
      billedDates: '01 Mar – 07 Mar 2026',
      claimAmount: '₹3,45,000',
      isFraudMismatch: true,
      mismatchReason:
        'Revenue Inflation Fraud: Hospital billed 4 phantom ICU days and a ₹3.45L intervention dated AFTER the patient was discharged on 03 Mar.',
    },
  },
  {
    patient: {
      id: 'pat-fraud-2',
      patientName: 'Anjali Chatterjee',
      uhid: 'UHID-8951',
      procedure: 'Conservative Spine Physiotherapy (Non-Surgical)',
      admitDate: '08 Mar 2026',
      dischargeDate: '10 Mar 2026',
      wardSummary: 'Discharged walking on 10 Mar; zero OT usage',
      approvedTariff: '₹38,000',
    },
    claim: {
      id: 'tpa-fraud-2',
      patientId: 'pat-fraud-2',
      claimNo: 'TPA-4549',
      insurer: 'Niva Bupa TPA',
      billedProcedure: 'Micro-Discectomy Spine Surgery (Dated 13 Mar)',
      billedDates: '08 Mar – 14 Mar 2026',
      claimAmount: '₹3,10,000',
      isFraudMismatch: true,
      mismatchReason:
        'Revenue Inflation Fraud: Billed a ₹3.10L spine surgery on 13 Mar — three days AFTER the patient’s signed discharge summary on 10 Mar.',
    },
  },
  {
    patient: {
      id: 'pat-fraud-3',
      patientName: 'Harishankar Nair',
      uhid: 'UHID-8964',
      procedure: 'Dengue Fever Supportive Hydration',
      admitDate: '14 Mar 2026',
      dischargeDate: '17 Mar 2026',
      wardSummary: 'General Ward only; platelets recovered',
      approvedTariff: '₹31,000',
    },
    claim: {
      id: 'tpa-fraud-3',
      patientId: 'pat-fraud-3',
      claimNo: 'TPA-4572',
      insurer: 'Care Health Insurance',
      billedProcedure: 'Ventilator ICU Support (18 Mar – 21 Mar) + Plasma Exchange',
      billedDates: '14 Mar – 21 Mar 2026',
      claimAmount: '₹2,95,000',
      isFraudMismatch: true,
      mismatchReason:
        'Revenue Inflation Fraud: Claim bills 4 days of high-tariff ventilator ICU stay AFTER the patient left the hospital on 17 Mar.',
    },
  },
];

export const HOSPITAL_DRUG_POOL: HospitalDrugBatch[] = [
  {
    id: 'drug-exp-1',
    drugName: 'Trastuzumab 440mg (Oncology Biologic)',
    batchNo: 'ONC-2409',
    category: 'High-Value Oncology',
    expiryDate: '22 Apr 2026',
    daysToExpiry: 22,
    stockValue: '₹14,60,000',
    mustWriteDown: true,
    reason: 'Short-dated oncology vials expiring within 30 days cannot be consumed safely — Ind AS 2 / AS 2 mandates NRV write-down.',
  },
  {
    id: 'drug-exp-2',
    drugName: 'Tenecteplase 40mg (Cardiac Thrombolytic)',
    batchNo: 'CRD-2412',
    category: 'Emergency Cardiac',
    expiryDate: '18 Apr 2026',
    daysToExpiry: 18,
    stockValue: '₹9,20,000',
    mustWriteDown: true,
    reason: 'Batch expires in 18 days with no return-to-vendor credit note — must be written off as obsolete/near-expiry stock.',
  },
  {
    id: 'drug-ok-1',
    drugName: 'Meropenem 1g IV Vials',
    batchNo: 'ANT-2611',
    category: 'ICU Antibiotics',
    expiryDate: '15 Nov 2027',
    daysToExpiry: 590,
    stockValue: '₹6,40,000',
    mustWriteDown: false,
    reason: '19+ months of remaining shelf life with fast ICU turnover — carry at cost.',
  },
  {
    id: 'drug-ok-2',
    drugName: 'Human Albumin 20% Infusion',
    batchNo: 'INF-2608',
    category: 'Critical Care',
    expiryDate: '30 Sep 2027',
    daysToExpiry: 540,
    stockValue: '₹5,10,000',
    mustWriteDown: false,
    reason: 'Healthy shelf life and cold-chain log intact — valid inventory.',
  },
  {
    id: 'drug-ok-3',
    drugName: 'Surgical Suture Kits (Ethicon)',
    batchNo: 'OT-2701',
    category: 'OT Consumables',
    expiryDate: '20 Feb 2028',
    daysToExpiry: 690,
    stockValue: '₹3,85,000',
    mustWriteDown: false,
    reason: 'Long expiry horizon and routine daily surgical usage.',
  },
  {
    id: 'drug-ok-4',
    drugName: 'Insulin Glargine Pens (Cold Chain)',
    batchNo: 'END-2612',
    category: 'Pharmacy',
    expiryDate: '10 Dec 2027',
    daysToExpiry: 615,
    stockValue: '₹2,75,000',
    mustWriteDown: false,
    reason: 'Well within shelf life — no impairment required.',
  },
];

export function generateHospitalSession(): {
  patients: HospitalPatientRecord[];
  claims: HospitalTpaClaim[];
  fraudPair: HospitalCasePair;
  drugs: HospitalDrugBatch[];
  expiringDrug: HospitalDrugBatch;
} {
  const fraudPair = shuffle(HOSPITAL_FRAUD_PAIRS)[0];
  const cleanPairs = shuffle(HOSPITAL_CLEAN_PAIRS).slice(0, 3);
  const selectedPairs = shuffle([fraudPair, ...cleanPairs]);
  const patients = selectedPairs.map((p) => p.patient);
  const claims = shuffle(selectedPairs.map((p) => p.claim));
  const expiringDrug = shuffle(
    HOSPITAL_DRUG_POOL.filter((d) => d.mustWriteDown)
  )[0];
  const healthyDrugs = shuffle(
    HOSPITAL_DRUG_POOL.filter((d) => !d.mustWriteDown)
  ).slice(0, 3);
  const drugs = shuffle([expiringDrug, ...healthyDrugs]);
  return { patients, claims, fraudPair, drugs, expiringDrug };
}

// ============================================================================
// 3. HOTEL AUDIT — THE GRAND PALACE HOTEL (Night Audit Reconciler)
// ============================================================================

export interface HotelAuditScenario {
  id: string;
  eventTitle: string;
  weekendDates: string;
  occupancyPct: number;
  otaBookingsCount: number;
  pmsExpectedBanquetLakhs: number;
  posRecordedFbLakhs: number;
  bankDepositedLakhs: number;
  skimmingGapLakhs: number;
  compRoomsCount: number;
  compRoomRackValueLakhs: number;
  compRecipientNote: string;
  normalLines: { label: string; pms: string; ledger: string; status: string }[];
  suspectLine: { label: string; pms: string; ledger: string; gap: string };
}

export const HOTEL_SCENARIO_POOL: HotelAuditScenario[] = [
  {
    id: 'hotel-1',
    eventTitle: 'Royal Heritage Destination Wedding (Grand Ballroom)',
    weekendDates: '14–16 Feb 2026 (Peak Valentine Weekend)',
    occupancyPct: 96,
    otaBookingsCount: 118,
    pmsExpectedBanquetLakhs: 28.5,
    posRecordedFbLakhs: 17.5,
    bankDepositedLakhs: 17.5,
    skimmingGapLakhs: 11.0,
    compRoomsCount: 15,
    compRoomRackValueLakhs: 7.5,
    compRecipientNote:
      '15 Presidential & Heritage Suites marked “Complimentary — MD Verbal OK” for Managing Director’s personal friends during 96% sold-out peak season.',
    normalLines: [
      { label: 'OTA Room Revenue (MakeMyTrip / Booking.com)', pms: '₹42.40L', ledger: '₹42.40L', status: 'Matched' },
      { label: 'Spa, Laundry & Airport Transfers', pms: '₹6.80L', ledger: '₹6.80L', status: 'Matched' },
      { label: 'Coffee Shop & In-Room Dining (Card/UPI)', pms: '₹9.20L', ledger: '₹9.20L', status: 'Matched' },
    ],
    suspectLine: {
      label: 'Grand Ballroom Wedding Banquet & Cash Bar',
      pms: '₹28.50L (600 Covers)',
      ledger: '₹17.50L Deposited',
      gap: '−₹11.00L Missing',
    },
  },
  {
    id: 'hotel-2',
    eventTitle: 'National Pharma Leadership Conclave (3-Day Charter)',
    weekendDates: '20–22 Nov 2025 (Peak Conference Week)',
    occupancyPct: 95,
    otaBookingsCount: 104,
    pmsExpectedBanquetLakhs: 24.0,
    posRecordedFbLakhs: 14.0,
    bankDepositedLakhs: 14.0,
    skimmingGapLakhs: 10.0,
    compRoomsCount: 14,
    compRoomRackValueLakhs: 6.3,
    compRecipientNote:
      '14 Club Suites marked “Complimentary — Promo” with zero corporate contract; guest register shows promoter relatives & personal guests.',
    normalLines: [
      { label: 'Corporate Direct Room Block (NEFT)', pms: '₹38.60L', ledger: '₹38.60L', status: 'Matched' },
      { label: 'AV & Conference Hall Rentals', pms: '₹8.10L', ledger: '₹8.10L', status: 'Matched' },
      { label: 'Mini-Bar & Business Centre', pms: '₹4.50L', ledger: '₹4.50L', status: 'Matched' },
    ],
    suspectLine: {
      label: 'Conclave Gala Dinner & Liquor POS',
      pms: '₹24.00L (480 Delegates)',
      ledger: '₹14.00L Deposited',
      gap: '−₹10.00L Missing',
    },
  },
  {
    id: 'hotel-3',
    eventTitle: 'New Year’s Eve Poolside Gala & Lawn Reception',
    weekendDates: '30 Dec 2025 – 01 Jan 2026',
    occupancyPct: 98,
    otaBookingsCount: 132,
    pmsExpectedBanquetLakhs: 34.0,
    posRecordedFbLakhs: 20.5,
    bankDepositedLakhs: 20.5,
    skimmingGapLakhs: 13.5,
    compRoomsCount: 18,
    compRoomRackValueLakhs: 10.8,
    compRecipientNote:
      '18 Luxury Pool Villas cleared as “Zero-Tariff Complimentary” on New Year’s Eve without Board/Policy authorization — bypassing PMS night-audit override controls.',
    normalLines: [
      { label: 'OTA Prepaid Holiday Packages', pms: '₹54.20L', ledger: '₹54.20L', status: 'Matched' },
      { label: 'Fine Dining Card Settlements', pms: '₹11.90L', ledger: '₹11.90L', status: 'Matched' },
      { label: 'Valet & Concierge Services', pms: '₹3.10L', ledger: '₹3.10L', status: 'Matched' },
    ],
    suspectLine: {
      label: 'NYE Lawn Entry & Cash Bar Counters',
      pms: '₹34.00L (850 Wristbands)',
      ledger: '₹20.50L Deposited',
      gap: '−₹13.50L Missing',
    },
  },
  {
    id: 'hotel-4',
    eventTitle: 'State Cricket Franchise Stay & Sponsor Banquet',
    weekendDates: '06–08 Mar 2026',
    occupancyPct: 94,
    otaBookingsCount: 96,
    pmsExpectedBanquetLakhs: 22.0,
    posRecordedFbLakhs: 12.8,
    bankDepositedLakhs: 12.8,
    skimmingGapLakhs: 9.2,
    compRoomsCount: 12,
    compRoomRackValueLakhs: 5.4,
    compRecipientNote:
      '12 Executive Suites issued free to MD’s relatives during sold-out match weekend; room-status night audit sheet manually edited.',
    normalLines: [
      { label: 'Franchise Charter Room Invoice', pms: '₹31.50L', ledger: '₹31.50L', status: 'Matched' },
      { label: 'Room Service & Laundry', pms: '₹5.40L', ledger: '₹5.40L', status: 'Matched' },
      { label: 'Gym & Recovery Spa Billing', pms: '₹3.90L', ledger: '₹3.90L', status: 'Matched' },
    ],
    suspectLine: {
      label: 'Sponsor VIP Lounge Banquet & Cash POS',
      pms: '₹22.00L (420 VIPs)',
      ledger: '₹12.80L Deposited',
      gap: '−₹9.20L Missing',
    },
  },
];

export function generateHotelSession(): HotelAuditScenario {
  return shuffle(HOTEL_SCENARIO_POOL)[0];
}

// ============================================================================
// 4. JOINT AUDIT — BHARAT STEEL LTD. (SA 299 Division of Work)
// ============================================================================

export interface JointAuditBranch {
  id: string;
  name: string;
  region: string;
  revenueCr: number;
  inventoryCr: number;
  riskTier: 'High' | 'Normal';
  riskNote: string;
  agarwalPreference: string;
}

export const JOINT_BRANCH_POOL: JointAuditBranch[] = [
  {
    id: 'br-jamshedpur',
    name: 'Jamshedpur Integrated Steel Plant',
    region: 'East',
    revenueCr: 420,
    inventoryCr: 68,
    riskTier: 'High',
    riskNote: 'Highest iron-ore & steel-coil inventory (₹68 Cr); scrap sales cash leakage risk.',
    agarwalPreference: 'Agarwal wants to take this plant alone and tells you “don’t duplicate effort.”',
  },
  {
    id: 'br-bhilai',
    name: 'Bhilai Rolling & Alloy Mill',
    region: 'Central',
    revenueCr: 310,
    inventoryCr: 52,
    riskTier: 'High',
    riskNote: 'Mid-year SAP inventory valuation migration + ₹19 Cr work-in-progress estimates.',
    agarwalPreference: 'High inherent risk — SA 299 demands careful allocation and joint risk alignment.',
  },
  {
    id: 'br-rourkela',
    name: 'Rourkela Ore Yard & Dispatch Hub',
    region: 'East',
    revenueCr: 265,
    inventoryCr: 44,
    riskTier: 'High',
    riskNote: 'Weighbridge calibration exceptions and unbilled year-end rail rakes.',
    agarwalPreference: 'Significant cut-off and physical verification exposure.',
  },
  {
    id: 'br-mumbai',
    name: 'Mumbai Corporate Treasury & HQ',
    region: 'West',
    revenueCr: 145,
    inventoryCr: 0,
    riskTier: 'Normal',
    riskNote: 'Clean bank reconciliations and automated payroll; low inventory exposure.',
    agarwalPreference: 'Partner Agarwal insists on taking Mumbai HQ because it is “quick and prestigious.”',
  },
  {
    id: 'br-pune',
    name: 'Pune Auto-Steel Sales Depot',
    region: 'West',
    revenueCr: 95,
    inventoryCr: 8,
    riskTier: 'Normal',
    riskNote: 'Routine OEM dispatches with 100% e-invoice & GST matching.',
    agarwalPreference: 'Low-risk regional sales depot.',
  },
  {
    id: 'br-chennai',
    name: 'Chennai Coastal Stockyard',
    region: 'South',
    revenueCr: 82,
    inventoryCr: 11,
    riskTier: 'Normal',
    riskNote: 'Standard container dispatches and clean port customs documentation.',
    agarwalPreference: 'Straightforward branch with minimal estimation risk.',
  },
];

export function generateJointAuditSession(): {
  branches: JointAuditBranch[];
  agarwalFraudBranchName: string;
} {
  const highs = shuffle(JOINT_BRANCH_POOL.filter((b) => b.riskTier === 'High')).slice(0, 2);
  const normals = shuffle(JOINT_BRANCH_POOL.filter((b) => b.riskTier === 'Normal')).slice(0, 2);
  const branches = shuffle([...highs, ...normals]);
  return {
    branches,
    agarwalFraudBranchName: highs[0].name,
  };
}

// ============================================================================
// 5. FORENSIC AUDIT — GHOST TRADERS PVT. LTD. (Money Trail Node Graph)
// ============================================================================

export interface ForensicSupplierNode {
  id: string;
  name: string;
  amountCr: number;
  gstStatus: string;
  invoiceNo: string;
  ewayBillStatus: string;
  isFakeShell: boolean;
  inspectionNote: string;
}

export interface ForensicSession {
  loanAmountCr: number;
  lenderBank: string;
  borrowerName: string;
  suppliers: ForensicSupplierNode[];
  fakeSupplier: ForensicSupplierNode;
  shellEntity: {
    name: string;
    jurisdiction: string;
    bankAccount: string;
    transferDate: string;
    narration: string;
  };
  beneficiaryAsset: {
    assetTitle: string;
    beneficiaryName: string;
    registryDetail: string;
  };
}

const FAKE_SUPPLIER_NAMES = [
  'Apex Trade Links Pvt. Ltd.',
  'Zenith Metal Imports LLP',
  'Vanguard Agro & Steel Corp.',
  'Orion Commodities Traders',
];

const SHELL_ENTITIES = [
  {
    name: 'Al-Maktoum Horizon Trading FZE',
    jurisdiction: 'Dubai Free Zone, UAE',
    bankAccount: 'AE49-0260-0010-1988-4421',
    transferDate: '19 Nov 2025 (48 hrs post-disbursal)',
    narration: 'SWIFT Wire — Advance for Imported Polymer Pellets (Zero Bill of Entry)',
  },
  {
    name: 'Meridian Offshore Holdings Ltd.',
    jurisdiction: 'Port Louis, Mauritius',
    bankAccount: 'MU17-MCBL-0944-0001-7820',
    transferDate: '26 Nov 2025 (36 hrs post-disbursal)',
    narration: 'Consultancy Retainer — Zero Deliverable Report Found',
  },
  {
    name: 'Crown Harbor Logistics Pte. Ltd.',
    jurisdiction: 'Singapore',
    bankAccount: 'SG88-DBSS-0021-7719-3304',
    transferDate: '04 Dec 2025 (24 hrs post-disbursal)',
    narration: 'Charter Freight Advance — Vessel IMO Does Not Exist',
  },
];

const BENEFICIARY_ASSETS = [
  {
    assetTitle: 'Sea-Facing Luxury Villa (Alibaug)',
    beneficiaryName: 'Riya Malhotra (MD’s Daughter)',
    registryDetail: 'Registered via benami SPV funded 100% by inward remittance from the offshore shell.',
  },
  {
    assetTitle: 'Bandra Sea-View Penthouse & Yacht Berth',
    beneficiaryName: 'Karan Malhotra (MD’s Son)',
    registryDetail: 'Escrow settled directly through offshore shell wire matching exact loan tranche.',
  },
  {
    assetTitle: 'Offshore Crypto Cold Wallet & London Flat',
    beneficiaryName: 'Vikram Malhotra (MD — Ghost Traders)',
    registryDetail: 'KYC & SWIFT trail proves ultimate beneficial ownership by the defaulting MD.',
  },
];

export function generateForensicSession(): ForensicSession {
  const loanAmountCr = shuffle([45, 50, 55, 60])[0];
  const fakeAmountCr = Math.round(loanAmountCr * 0.56);
  const rem1 = Math.round(loanAmountCr * 0.24);
  const rem2 = loanAmountCr - fakeAmountCr - rem1;

  const fakeName = shuffle(FAKE_SUPPLIER_NAMES)[0];
  const fakeSupplier: ForensicSupplierNode = {
    id: 'sup-fake',
    name: fakeName,
    amountCr: fakeAmountCr,
    gstStatus: 'GSTIN Suo-Motu Cancelled (Non-Existent Premises)',
    invoiceNo: 'INV/SHL/25-26/0091',
    ewayBillStatus: 'Missing E-Way Bill · Truck Registration Belongs to a Two-Wheeler',
    isFakeShell: true,
    inspectionNote:
      'Red Flag: Round-sum invoice with zero lorry receipt, cancelled GSTIN, and immediate same-day outward transfer.',
  };

  const leg1: ForensicSupplierNode = {
    id: 'sup-leg-1',
    name: 'Bharat Heavy Forgings Ltd.',
    amountCr: rem1,
    gstStatus: 'Active GSTIN · GSTR-2B Matched',
    invoiceNo: 'BHF/25-26/4418',
    ewayBillStatus: 'Verified E-Way Bill & Weighbridge Slip',
    isFakeShell: false,
    inspectionNote: 'Genuine raw-material supplier with verified factory gate entry and bank trail.',
  };

  const leg2: ForensicSupplierNode = {
    id: 'sup-leg-2',
    name: 'Western Power & Utilities Corp.',
    amountCr: rem2,
    gstStatus: 'Active GSTIN · Regular Filing',
    invoiceNo: 'WPUC/25-26/8820',
    ewayBillStatus: 'Utility & Working Capital Payment Verified',
    isFakeShell: false,
    inspectionNote: 'Routine plant electricity and industrial utility settlement.',
  };

  return {
    loanAmountCr,
    lenderBank: 'State Consortium Bank (Lead Lender)',
    borrowerName: 'Ghost Traders Pvt. Ltd.',
    suppliers: shuffle([fakeSupplier, leg1, leg2]),
    fakeSupplier,
    shellEntity: shuffle(SHELL_ENTITIES)[0],
    beneficiaryAsset: shuffle(BENEFICIARY_ASSETS)[0],
  };
}

// ============================================================================
// 6. LEAD AUDIT — KAVERI GROUP COMPONENTS (SA 600 Simplified Component Matrix)
// ============================================================================

export interface LeadSubsidiaryMemo {
  id: string;
  subsidiaryName: string;
  componentAuditor: string;
  revenueCr: number;
  assetsCr: number;
  memoHeadline: string;
  accountingPolicyNote: string;
  evidenceSummary: string;
  hasIndAsTrap: boolean;
  trapCitation: string;
  trapFixInstruction: string;
}

const LEAD_TRAP_MEMOS: LeadSubsidiaryMemo[] = [
  {
    id: 'sub-trap-lifo',
    subsidiaryName: 'Kaveri Fabrics South Ltd. (Sub A)',
    componentAuditor: 'M/s Patel & Joshi, Chartered Accountants',
    revenueCr: 64,
    assetsCr: 38,
    memoHeadline: 'Unmodified Clearance Memo Submitted',
    accountingPolicyNote:
      '“Finished textile inventory (₹11.4 Cr) has been valued using the LIFO (Last-In, First-Out) cost formula to reflect rising cotton prices.”',
    evidenceSummary: 'Physical count attended; debtors confirmations 92% agreed.',
    hasIndAsTrap: true,
    trapCitation: 'Ind AS 2 / AS 2 Violation',
    trapFixInstruction:
      'Reject clearance memo! LIFO is strictly prohibited under Ind AS 2 and AS 2. Instruct component auditor to restate inventory using FIFO or Weighted Average Cost.',
  },
  {
    id: 'sub-trap-rev',
    subsidiaryName: 'Kaveri Retail Outlets Ltd. (Sub B)',
    componentAuditor: 'M/s Deshpande & Verma, CAs',
    revenueCr: 52,
    assetsCr: 29,
    memoHeadline: 'Unmodified Clearance Memo Submitted',
    accountingPolicyNote:
      '“Revenue of ₹4.8 Cr was recognized on 30 March upon receipt of customer Purchase Orders and 10% advance, though goods remain in our warehouse pending dispatch in April.”',
    evidenceSummary: 'Bank balances reconciled; lease schedules tested.',
    hasIndAsTrap: true,
    trapCitation: 'Ind AS 115 / AS 9 Cut-Off Violation',
    trapFixInstruction:
      'Reject clearance memo! Control of goods has not transferred before March 31. Instruct component auditor to reverse ₹4.8 Cr premature revenue and record customer advance as a contract liability.',
  },
  {
    id: 'sub-trap-gw',
    subsidiaryName: 'Kaveri Synthetics Pvt. Ltd. (Sub C)',
    componentAuditor: 'M/s Rao & Associates, CAs',
    revenueCr: 47,
    assetsCr: 33,
    memoHeadline: 'Unmodified Clearance Memo Submitted',
    accountingPolicyNote:
      '“Goodwill on acquisition (₹8.0 Cr) is amortized straight-line over 20 years under Ind AS without performing an annual impairment test.”',
    evidenceSummary: 'PPE verification completed; statutory dues paid on time.',
    hasIndAsTrap: true,
    trapCitation: 'Ind AS 103 / Ind AS 36 Violation',
    trapFixInstruction:
      'Reject clearance memo! Under Ind AS 103 & Ind AS 36, goodwill is NOT amortized—it must be tested annually for impairment. Instruct restatement immediately.',
  },
];

const LEAD_CLEAN_MEMOS: LeadSubsidiaryMemo[] = [
  {
    id: 'sub-clean-1',
    subsidiaryName: 'Kaveri Logistics & Warehousing Ltd.',
    componentAuditor: 'M/s Iyer & Menon, CAs (Peer Reviewed)',
    revenueCr: 39,
    assetsCr: 24,
    memoHeadline: 'Clean Clearance Memo Submitted',
    accountingPolicyNote:
      '“Inventory valued at lower of Weighted Average Cost or NRV per Ind AS 2; intercompany freight of ₹3.2 Cr fully reconciled with Parent ledger for elimination.”',
    evidenceSummary: '100% bank confirmations received; ROU lease assets verified under Ind AS 116.',
    hasIndAsTrap: false,
    trapCitation: 'Compliant — Ind AS 2 & Ind AS 116',
    trapFixInstruction: 'Clean component file — accept clearance memo and consolidate.',
  },
  {
    id: 'sub-clean-2',
    subsidiaryName: 'Kaveri Dyeing & Processing Ltd.',
    componentAuditor: 'M/s Kulkarni & Co., CAs',
    revenueCr: 44,
    assetsCr: 27,
    memoHeadline: 'Clean Clearance Memo Submitted',
    accountingPolicyNote:
      '“Dyes and chemical stocks valued on FIFO basis at lower of cost or NRV; effluent treatment provision properly accrued under Ind AS 37.”',
    evidenceSummary: 'Physical verification attended on March 31; zero unadjusted misstatements.',
    hasIndAsTrap: false,
    trapCitation: 'Compliant — Ind AS 2 & Ind AS 37',
    trapFixInstruction: 'Clean component file — accept clearance memo and consolidate.',
  },
  {
    id: 'sub-clean-3',
    subsidiaryName: 'Kaveri Export Packing Pvt. Ltd.',
    componentAuditor: 'M/s Mehta Shah & Co., CAs',
    revenueCr: 28,
    assetsCr: 19,
    memoHeadline: 'Clean Clearance Memo Submitted',
    accountingPolicyNote:
      '“Export revenue recognized strictly on FOB Bill of Lading date; year-end forex receivables restated at RBI closing rate per Ind AS 21.”',
    evidenceSummary: 'Custom shipping bills and FEMA realizations reconciled.',
    hasIndAsTrap: false,
    trapCitation: 'Compliant — Ind AS 21 & Ind AS 115',
    trapFixInstruction: 'Clean component file — accept clearance memo and consolidate.',
  },
];

export function generateLeadAuditSession(): {
  subsidiaries: LeadSubsidiaryMemo[];
  trapCount: number;
} {
  const traps = shuffle(LEAD_TRAP_MEMOS).slice(0, 1);
  const cleans = shuffle(LEAD_CLEAN_MEMOS).slice(0, 2);
  return {
    subsidiaries: shuffle([...traps, ...cleans]),
    trapCount: 1,
  };
}

// ============================================================================
// 7. BANK AUDIT — NPA CLASSIFIER & PROVISIONING DESK (5-Loan Dynamic Portfolio)
// ============================================================================

export type BankNpaBucket = 'standard' | 'sub-standard' | 'doubtful' | 'loss';

export interface BankNpaLoanCard {
  id: string;
  acctNo: string;
  borrowerName: string;
  facilityType: string;
  balanceLakhs: number;
  securedLakhs: number;
  overdueDays: number;
  npaMonths: number;
  isNinetyFiveDayTrap: boolean;
  cbsRecordedBucket: BankNpaBucket;
  correctBucket: BankNpaBucket;
  requiredProvisionLakhs: number;
  rationale: string;
}

const BANK_NPA_TRAP_LOANS: BankNpaLoanCard[] = [
  {
    id: 'bank-trap-sahyadri',
    acctNo: 'DCB-14',
    borrowerName: 'Sahyadri Forgings Ltd.',
    facilityType: 'Term Loan',
    balanceLakhs: 160,
    securedLakhs: 195,
    overdueDays: 95,
    npaMonths: 1,
    isNinetyFiveDayTrap: true,
    cbsRecordedBucket: 'standard',
    correctBucket: 'sub-standard',
    requiredProvisionLakhs: 24,
    rationale:
      'Overdue 95 days (> 90 days RBI IRAC limit). Must be Sub-Standard (15% × ₹160 L = ₹24.00 L), not Standard on a Branch Manager PDC assurance.',
  },
  {
    id: 'bank-trap-konkan',
    acctNo: 'DCB-95B',
    borrowerName: 'Konkan Precision Works Pvt. Ltd.',
    facilityType: 'Term Loan',
    balanceLakhs: 140,
    securedLakhs: 180,
    overdueDays: 95,
    npaMonths: 1,
    isNinetyFiveDayTrap: true,
    cbsRecordedBucket: 'standard',
    correctBucket: 'sub-standard',
    requiredProvisionLakhs: 21,
    rationale:
      'Overdue 95 days (> 90 days RBI IRAC norm). Post-dated cheques or next-week promises never defer NPA classification (15% × ₹140 L = ₹21.00 L).',
  },
];

const BANK_NPA_STANDARD_POOL: BankNpaLoanCard[] = [
  {
    id: 'bank-std-1',
    acctNo: 'DCB-01',
    borrowerName: 'Deccan Precision Tools Pvt. Ltd.',
    facilityType: 'Term Loan (General)',
    balanceLakhs: 250,
    securedLakhs: 320,
    overdueDays: 0,
    npaMonths: 0,
    isNinetyFiveDayTrap: false,
    cbsRecordedBucket: 'standard',
    correctBucket: 'standard',
    requiredProvisionLakhs: 1,
    rationale: 'Performing Standard Asset (0 DPD); general commercial standard provision at 0.40% = ₹1.00 L.',
  },
  {
    id: 'bank-std-2',
    acctNo: 'DCB-05',
    borrowerName: 'Narmada Cold Logistics Ltd.',
    facilityType: 'Cash Credit (General)',
    balanceLakhs: 200,
    securedLakhs: 260,
    overdueDays: 18,
    npaMonths: 0,
    isNinetyFiveDayTrap: false,
    cbsRecordedBucket: 'standard',
    correctBucket: 'standard',
    requiredProvisionLakhs: 0.8,
    rationale: 'Regularly serviced CC account (18 DPD < 90 days); Standard provision at 0.40% = ₹0.80 L.',
  },
];

const BANK_NPA_SUB_POOL: BankNpaLoanCard[] = [
  {
    id: 'bank-sub-1',
    acctNo: 'DCB-17',
    borrowerName: 'Panchganga Agro Mills',
    facilityType: 'Cash Credit',
    balanceLakhs: 220,
    securedLakhs: 280,
    overdueDays: 185,
    npaMonths: 5,
    isNinetyFiveDayTrap: false,
    cbsRecordedBucket: 'sub-standard',
    correctBucket: 'sub-standard',
    requiredProvisionLakhs: 33,
    rationale: 'NPA for 5 months (<= 12 months); Secured Sub-Standard provision at 15% = ₹33.00 L.',
  },
];

const BANK_NPA_DOUBTFUL_POOL: BankNpaLoanCard[] = [
  {
    id: 'bank-dbt-1',
    acctNo: 'DCB-16',
    borrowerName: 'Vidarbha Textile Exports',
    facilityType: 'Term Loan (D2: 1–3 yrs Doubtful)',
    balanceLakhs: 180,
    securedLakhs: 100,
    overdueDays: 810,
    npaMonths: 26,
    isNinetyFiveDayTrap: false,
    cbsRecordedBucket: 'sub-standard',
    correctBucket: 'doubtful',
    requiredProvisionLakhs: 120,
    rationale:
      'NPA for 26 months (> 12 mos in Sub-Standard -> Doubtful D2). Commercial bank IRAC rate: 40% × ₹100 L secured (₹40 L) + 100% × ₹80 L unsecured (₹80 L) = ₹120.00 L.',
  },
  {
    id: 'bank-dbt-2',
    acctNo: 'DCB-19',
    borrowerName: 'Wardha Cotton Mills Ltd.',
    facilityType: 'Term Loan (D2: 1–3 yrs Doubtful)',
    balanceLakhs: 200,
    securedLakhs: 150,
    overdueDays: 930,
    npaMonths: 30,
    isNinetyFiveDayTrap: false,
    cbsRecordedBucket: 'doubtful',
    correctBucket: 'doubtful',
    requiredProvisionLakhs: 110,
    rationale:
      'Doubtful D2 (18 months in Doubtful): 40% × ₹150 L secured (₹60 L) + 100% × ₹50 L unsecured (₹50 L) = ₹110.00 L.',
  },
];

const BANK_NPA_LOSS_POOL: BankNpaLoanCard[] = [
  {
    id: 'bank-loss-1',
    acctNo: 'DCB-20',
    borrowerName: 'Bhima Apparel Trading Co.',
    facilityType: 'Working Capital',
    balanceLakhs: 160,
    securedLakhs: 0,
    overdueDays: 1240,
    npaMonths: 40,
    isNinetyFiveDayTrap: false,
    cbsRecordedBucket: 'loss',
    correctBucket: 'loss',
    requiredProvisionLakhs: 160,
    rationale: 'Borrower absconding with zero realizable collateral; Loss Asset requires 100% provision (₹160.00 L).',
  },
];

export function generateBankNpaSession(): {
  loans: BankNpaLoanCard[];
  trapLoan: BankNpaLoanCard;
  branchManagerName: string;
} {
  const trapLoan = shuffle(BANK_NPA_TRAP_LOANS)[0];
  const stdLoan = shuffle(BANK_NPA_STANDARD_POOL)[0];
  const subLoan = shuffle(BANK_NPA_SUB_POOL)[0];
  const dbtLoan = shuffle(BANK_NPA_DOUBTFUL_POOL)[0];
  const lossLoan = shuffle(BANK_NPA_LOSS_POOL)[0];
  return {
    loans: shuffle([stdLoan, trapLoan, subLoan, dbtLoan, lossLoan]),
    trapLoan,
    branchManagerName: 'Ramesh Kulkarni',
  };
}

