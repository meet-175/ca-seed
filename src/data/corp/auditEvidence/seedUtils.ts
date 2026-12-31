/**
 * Deterministic PRNG (mulberry32 + FNV-1a string hash) and Indian corporate pools
 * for the CA Inter Corporate Affairs Audit-Evidence Simulation.
 */

export function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface SeededRng {
  next: () => number;
  int: (min: number, max: number) => number;
  float: (min: number, max: number) => number;
  pick: <T>(arr: readonly T[]) => T;
  pickMany: <T>(arr: readonly T[], count: number) => T[];
  shuffle: <T>(arr: readonly T[]) => T[];
  bool: (prob?: number) => boolean;
}

export function createRng(seed: string): SeededRng {
  let state = hashSeed(seed) || 0x9e3779b9;
  const next = () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) =>
    Math.floor(next() * (max - min + 1)) + min;
  const float = (min: number, max: number) => next() * (max - min) + min;
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(next() * arr.length)];
  const shuffle = <T,>(arr: readonly T[]): T[] => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const pickMany = <T,>(arr: readonly T[], count: number): T[] =>
    shuffle(arr).slice(0, Math.min(count, arr.length));
  const bool = (prob = 0.5) => next() < prob;
  return { next, int, float, pick, pickMany, shuffle, bool };
}

export function generateSeedString(entropy?: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const base = `${Date.now().toString(36)}-${entropy ?? Math.floor(Math.random() * 1e9)}`;
  const rng = createRng(base);
  let code = 'AE-';
  for (let i = 0; i < 4; i++) code += chars[rng.int(0, chars.length - 1)];
  code += '-';
  for (let i = 0; i < 4; i++) code += chars[rng.int(0, chars.length - 1)];
  return code;
}

export const INDIAN_STATES: Array<{ state: string; code: string; cinCode: string; cities: string[] }> = [
  { state: 'Maharashtra', code: '27', cinCode: 'MH', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'] },
  { state: 'Gujarat', code: '24', cinCode: 'GJ', cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'] },
  { state: 'Karnataka', code: '29', cinCode: 'KA', cities: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi'] },
  { state: 'Tamil Nadu', code: '33', cinCode: 'TN', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'] },
  { state: 'Telangana', code: '36', cinCode: 'TS', cities: ['Hyderabad', 'Warangal', 'Secunderabad'] },
  { state: 'Delhi', code: '07', cinCode: 'DL', cities: ['New Delhi', 'Dwarka', 'Okhla'] },
  { state: 'Rajasthan', code: '08', cinCode: 'RJ', cities: ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota'] },
  { state: 'Uttar Pradesh', code: '09', cinCode: 'UP', cities: ['Noida', 'Lucknow', 'Kanpur', 'Agra'] },
  { state: 'Haryana', code: '06', cinCode: 'HR', cities: ['Gurugram', 'Faridabad', 'Panipat'] },
  { state: 'West Bengal', code: '19', cinCode: 'WB', cities: ['Kolkata', 'Howrah', 'Durgapur'] },
  { state: 'Kerala', code: '32', cinCode: 'KL', cities: ['Kochi', 'Thiruvananthapuram', 'Kozhikode'] },
];

export const COMPANY_PREFIXES = [
  'Narmada', 'Vindhya', 'Sahyadri', 'Godavari', 'Kaveri', 'Deccan', 'Konkan', 'Malabar',
  'Aravalli', 'Satpura', 'Tungabhadra', 'Brahmaputra', 'Nilgiri', 'Chambal', 'Yamuna',
  'Kalinga', 'Saurashtra', 'Coromandel', 'Shivalik', 'Palar', 'Tapi', 'Mandovi',
  'Bhadra', 'Hoysala', 'Maratha', 'Indraprastha', 'Ujjain', 'Zuari',
];

export const PERSON_FIRST = [
  'Aarav', 'Rohan', 'Priya', 'Ananya', 'Vikram', 'Neha', 'Siddharth', 'Kavita',
  'Rajesh', 'Meera', 'Suresh', 'Pooja', 'Deepak', 'Sunita', 'Nikhil', 'Shruti',
  'Harsh', 'Divya', 'Karan', 'Bhavna', 'Manish', 'Ritu', 'Pranav', 'Swati',
  'Amit', 'Komal', 'Gaurav', 'Sneha', 'Vivek', 'Rekha', 'Ashish', 'Lakshmi',
  'Sanjay', 'Tanvi', 'Raghav', 'Nandini',
];

export const PERSON_LAST = [
  'Deshmukh', 'Kulkarni', 'Patel', 'Nair', 'Iyer', 'Sharma', 'Verma', 'Joshi',
  'Mehta', 'Reddy', 'Rao', 'Menon', 'Agarwal', 'Banerjee', 'Chatterjee', 'Singhania',
  'Bhatia', 'Kapoor', 'Malhotra', 'Gupta', 'Tiwari', 'Choudhary', 'Jain', 'Srinivasan',
  'Krishnan', 'Pawar', 'Gokhale', 'Sawant', 'Bansal', 'Rathi',
];

export const VENDOR_PREFIXES = [
  'Surya', 'Bharat', 'Zenith', 'Pragati', 'Metro', 'Apex', 'Shakti', 'Premier',
  'Trident', 'United', 'Reliant', 'National', 'Prime', 'Summit', 'Evergreen', 'Vayu',
  'Shree', 'Omkar', 'Ganesh', 'Lakshmi', 'Vardhman', 'Navkar', 'Sagar', 'Kiran',
  'Pinnacle', 'Crescent', 'Atlas', 'Vanguard', 'Horizon', 'Dynamic',
];

export const VENDOR_SUFFIXES = [
  'Enterprises', 'Traders', 'Solutions Pvt Ltd', 'Supply Co.', 'Industries',
  'Logistics LLP', 'Distributors', 'Services Pvt Ltd', 'Associates', 'Corp',
];

export const CUSTOMER_PREFIXES = [
  'Orion', 'Horizon', 'Meridian', 'Crest', 'Sterling', 'Solstice', 'Sapphire',
  'Golden', 'Silverline', 'Coastal', 'Midland', 'Northern', 'Eastern', 'Western',
  'Heritage', 'Royal', 'Crown', 'Grand', 'Pacific', 'Albatross', 'Verve', 'Nova',
  'Matrix', 'Beacon', 'Civic', 'Continental', 'Delta', 'Emerald', 'Fortis', 'Global',
];

export const CUSTOMER_SUFFIXES = [
  'Pvt Ltd', 'Holdings LLP', 'Ventures', 'Commercials', 'Exports',
  'Trading Co.', 'Retail Ltd', 'Hospitality Pvt Ltd', 'Group', 'Projects',
];

export const BANK_NAMES = [
  'National Industrial Bank',
  'Deccan Commercial Bank Ltd',
  'Sahyadri Commercial Bank Ltd',
  'Meridian Bank Ltd',
  'Apex Merchant Bank',
  'Western Public Bank',
  'Punjab National Bank',
];

export const AUDITOR_FIRMS = [
  'R. K. Deshpande & Associates',
  'S. Venkataraman & Co.',
  'Mehta, Nair & Partners',
  'Bhatia & Kulkarni, CAs',
  'Chatterjee & Joshi LLP',
  'P. S. Iyer & Associates',
  'Agarwal, Rao & Co.',
];

export interface DistractorSpec {
  category: 'email' | 'confirmation' | 'bank_advice' | 'stock_sheet' | 'legal_notice' | 'minutes' | 'agreement' | 'statutory_return' | 'physical_verification' | 'valuation_report' | 'management_representation';
  title: string;
  source: string;
  summary: string;
}

/** 32 realistic, plausible, completely benign audit-evidence distractors */
export const DISTRACTOR_EVIDENCE_POOL: DistractorSpec[] = [
  {
    category: 'email',
    title: 'IT Helpdesk — Scheduled ERP Patch Window',
    source: 'IT Infrastructure Team',
    summary: 'Routine notification of Sunday 02:00–04:00 AM server patching for accounting module v8.4; zero data migration or posting changes.',
  },
  {
    category: 'bank_advice',
    title: 'Fixed Deposit Auto-Renewal Intimation',
    source: 'Treasury Bank Branch',
    summary: 'Standard 181-day corporate FD renewal advice for surplus margin deposit; interest rate aligned with published card rate.',
  },
  {
    category: 'confirmation',
    title: 'Fire Safety Equipment AMC Confirmation',
    source: 'SafeGuard Fire Systems',
    summary: 'Annual maintenance certificate confirming all fire extinguishers and sprinklers inspected and compliant with municipal norms.',
  },
  {
    category: 'agreement',
    title: 'Staff Pantry Vending Machine Service Contract',
    source: 'Admin Department',
    summary: 'Renewed coffee and tea dispenser rental agreement at ₹18,500/month including consumables; signed and stamped.',
  },
  {
    category: 'minutes',
    title: 'Internal Sports & Wellness Day Approval Memo',
    source: 'HR Committee',
    summary: 'Approved employee wellness event budget of ₹1.20 lakh funded under routine staff welfare expense.',
  },
  {
    category: 'physical_verification',
    title: 'Quarterly First-Aid Kit & PPE Inspection Log',
    source: 'EHS Officer',
    summary: 'All factory and office first-aid boxes restocked; no workplace safety incidents reported during the quarter.',
  },
  {
    category: 'statutory_return',
    title: 'Professional Tax Half-Yearly Return Receipt',
    source: 'State Commercial Tax Portal',
    summary: 'Filed within statutory due date with nil interest or late fee; reconciles to state-wise headcount summary.',
  },
  {
    category: 'email',
    title: 'Courier Vendor Festival Holiday Schedule',
    source: 'Regional Courier Partner',
    summary: 'Circular listing Diwali and year-end dispatch cutoff dates for standard document courier bookings.',
  },
  {
    category: 'bank_advice',
    title: 'Corporate Credit Card Zero-Overdue Statement',
    source: 'Card Issuing Bank',
    summary: 'Monthly administrative card statement settled in full via auto-debit within grace period; no late fees.',
  },
  {
    category: 'agreement',
    title: 'Pest Control Annual Service Renewal',
    source: 'Facility Management',
    summary: 'Routine monthly fumigation and rodent-control SLA renewed at prior year rate with 5% escalation.',
  },
  {
    category: 'confirmation',
    title: 'Broadband Lease Line Uptime Report',
    source: 'Enterprise Telecom Provider',
    summary: 'Annual SLA summary reporting 99.82% uptime on primary fiber link; billing matches executed tariff.',
  },
  {
    category: 'stock_sheet',
    title: 'Office Stationery & Printer Toner Count Sheet',
    source: 'Admin Storekeeper',
    summary: 'Immaterial consumables physical count matching register within 1% tolerance; expensed on purchase.',
  },
  {
    category: 'legal_notice',
    title: 'Municipal Trade License Renewal Acknowledgement',
    source: 'Local Municipal Corporation',
    summary: 'Routine annual trade license renewal fee paid and certificate valid through 31 March 2027.',
  },
  {
    category: 'email',
    title: 'Website SSL Certificate Renewal Confirmation',
    source: 'Domain Registrar',
    summary: 'Automated receipt for 1-year TLS certificate renewal on corporate public website.',
  },
  {
    category: 'minutes',
    title: 'Board Approval for Authorised Bank Signatory Update',
    source: 'Company Secretary',
    summary: 'Updated cheque-signing limit for outgoing branch accountant replaced by incoming Deputy Manager; routine control.',
  },
  {
    category: 'bank_advice',
    title: 'NEFT/RTGS Charge Waiver Renewal Letter',
    source: 'Relationship Manager',
    summary: 'Bank confirmation waiving routine outward remittance charges above ₹50 lakh average quarterly balance.',
  },
  {
    category: 'statutory_return',
    title: 'Shops & Establishments Registration Copy',
    source: 'State Labour Department',
    summary: 'Valid branch office registration certificate displaying current address and headcount bracket.',
  },
  {
    category: 'physical_verification',
    title: 'Parking Pass & Access Card Audit Log',
    source: 'Building Security Desk',
    summary: 'Issued RFID cards matched to active employees; two separated employees deactivated on exit date.',
  },
  {
    category: 'email',
    title: 'Customer Feedback Survey Summary (Q3)',
    source: 'Customer Experience Desk',
    summary: 'Net promoter score improved marginally from 41 to 44 across 180 survey responses; general operational report.',
  },
  {
    category: 'valuation_report',
    title: 'Scrap Printer & Obsolete Monitor E-Waste Quote',
    source: 'Certified E-Waste Recycler',
    summary: 'Immaterial disposal quote of ₹14,500 for 6 obsolete monitors and 2 laser printers awaiting IT wipe.',
  },
  {
    category: 'agreement',
    title: 'Indoor Plant Leasing Service Order',
    source: 'Office Admin',
    summary: 'Quarterly lobby landscaping service renewed at ₹9,000/quarter; invoices paid on net-30 terms.',
  },
  {
    category: 'confirmation',
    title: 'Drinking Water Vendor Quality Test Report',
    source: 'Water Testing Lab',
    summary: 'Bi-annual potability report confirming TDS and microbial count well within IS 10500 limits.',
  },
  {
    category: 'bank_advice',
    title: 'Cheque Book Issue Acknowledgement',
    source: 'Core Banking Branch',
    summary: 'Issued 50-leaf CTS-2010 cheque book series #405201–405250 signed by two authorised signatories.',
  },
  {
    category: 'statutory_return',
    title: 'MCA DIR-3-KYC-Web Triennial Filing Receipt',
    source: 'Company Secretary',
    summary: 'Routine director KYC confirmation filed under the unified triennial framework (G.S.R. 943(E), eff. 31 March 2026); all active DINs compliant.',
  },
  {
    category: 'email',
    title: 'Internal Newsletter — New Branch Opening Announcement',
    source: 'Corporate Communications',
    summary: 'Announcement of planned customer helpdesk kiosk opening next quarter; no capital commitment signed yet.',
  },
  {
    category: 'management_representation',
    title: 'General IT Password Policy Compliance Attestation',
    source: 'CISO / IT Lead',
    summary: 'Attestation confirming 90-day password rotation and MFA enabled across corporate email accounts.',
  },
  {
    category: 'minutes',
    title: 'Approval for Annual Corporate Calendar Printing',
    source: 'Marketing Team',
    summary: 'Minor publicity spend of ₹42,000 for FY 2026–27 desk calendars approved within departmental budget.',
  },
  {
    category: 'agreement',
    title: 'Elevator Annual Maintenance Contract',
    source: 'Vertical Mobility Services',
    summary: 'Standard comprehensive AMC for two passenger lifts covering quarterly safety checks and breakdown support.',
  },
  {
    category: 'stock_sheet',
    title: 'Reception Brochure & Collateral Count',
    source: 'Marketing Coordinator',
    summary: 'Physical count of printed brochures and trade-show standees; no accounting entry required.',
  },
  {
    category: 'legal_notice',
    title: 'GST Address Amendment Minor Name Spelling Correction',
    source: 'Tax Consultant',
    summary: 'Approved core/non-core field update fixing a hyphen typo in building floor description; zero tax impact.',
  },
  {
    category: 'confirmation',
    title: 'Cloud Backup Restoration Drill Log',
    source: 'IT Operations',
    summary: 'Successful semi-annual disaster recovery test completing in 2.4 hours with full checksum verification.',
  },
  {
    category: 'email',
    title: 'Vendor Inquiry for Next FY Packaging Design',
    source: 'Procurement Desk',
    summary: 'Preliminary quotation request for eco-friendly outer cartons; no purchase order issued in current FY.',
  },
];

const DUMMY_PAN_BY_ENTITY: Record<string, string> = {
  C: 'DEMOC123A',
  P: 'COOLP456B',
  F: 'SEEDF234D',
  H: 'GAMEH567E',
};

export function makePan(_rng: SeededRng, entityChar = 'C', _nameStart = 'N'): string {
  return DUMMY_PAN_BY_ENTITY[entityChar.toUpperCase()] ?? 'DEMOC123A';
}

export function makeGstin(_rng: SeededRng, stateCode: string, pan: string): string {
  const st = /^\d{2}$/.test(stateCode) ? stateCode : '24';
  const cleanPan = pan.length === 9 ? pan.toUpperCase() : 'DEMOC123A';
  return `${st}${cleanPan}1Z5`;
}

export function makeCin(_rng: SeededRng, stateCinCode: string, incYear: number, isListed = false): string {
  const st = /^[A-Z]{2}$/.test(stateCinCode) ? stateCinCode : 'MH';
  const yr = String(incYear >= 1900 && incYear <= 2099 ? incYear : 2021);
  return isListed ? `L24100${st}${yr}PLC0COOL` : `U72900${st}${yr}PTC0DEMO`;
}

export function roundRupee(n: number): number {
  return Math.round(n);
}

export function formatINR(amount: number): string {
  const neg = amount < 0;
  const abs = Math.round(Math.abs(amount));
  const s = abs.toLocaleString('en-IN');
  return `${neg ? '-' : ''}₹${s}`;
}

export function formatDateISO(year: number, month: number, day: number): string {
  const maxDay = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1] ?? 28;
  const d = Math.max(1, Math.min(maxDay, day));
  return `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
