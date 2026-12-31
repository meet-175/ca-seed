import type {
  BillRecord,
  DirectorInfo,
  FinancialLineItem,
  KeyLedger,
  LedgerEntry,
  RelationType,
  ScoringRules,
  TestimonyRecord,
  TrialBalanceRow,
} from '../../../types/corp/auditEvidence';
import type {
  CaFinalAuditEvidenceCasePack,
  CaFinalCaseTemplate,
  CaFinalCompanyProfile,
  CaFinalExpectedRelation,
  CaFinalFinancialInformation,
  CaFinalFinancialStatements,
  CaFinalHiddenAnswerKey,
  CaFinalOtherEvidenceItem,
  CaFinalPlayerVisibleEvidence,
  CaFinalRelationTargetOption,
  GroupStructure,
} from '../../../types/corp/caFinalAuditEvidence';
import {
  AUDITOR_FIRMS,
  BANK_NAMES,
  COMPANY_PREFIXES,
  CUSTOMER_PREFIXES,
  CUSTOMER_SUFFIXES,
  DISTRACTOR_EVIDENCE_POOL,
  INDIAN_STATES,
  PERSON_FIRST,
  PERSON_LAST,
  VENDOR_PREFIXES,
  VENDOR_SUFFIXES,
  createRng,
  formatDateISO,
  formatINR,
  generateSeedString,
  makeCin,
  makeGstin,
  makePan,
  roundRupee,
  type SeededRng,
} from '../auditEvidence/seedUtils';
import { CA_FINAL_CASES_F01_F10 } from './caseLibraryF01to10';
import { CA_FINAL_CASES_F11_F20 } from './caseLibraryF11to20';
import { CA_FINAL_CASES_F21_F30 } from './caseLibraryF21to30';
import { CA_FINAL_CASES_F31_F40 } from './caseLibraryF31to40';

export const CA_FINAL_CASE_LIBRARY: CaFinalCaseTemplate[] = [
  ...CA_FINAL_CASES_F01_F10,
  ...CA_FINAL_CASES_F11_F20,
  ...CA_FINAL_CASES_F21_F30,
  ...CA_FINAL_CASES_F31_F40,
];

export const LAST_CA_FINAL_CASE_STORAGE_KEY = 'ca_final_audit_evidence_last_case_id_v1';

export interface GenerateCaFinalCaseOptions {
  seed?: string;
  forceCaseId?: string;
  excludeCaseId?: string;
}

const DISTRACTOR_WITNESS_TEMPLATES = [
  {
    role: 'Admin Facilities Supervisor',
    org_type: 'internal' as const,
    statement: 'Corporate office housekeeping, tea vending, and parking access stickers renewed seamlessly on prior-year tariffs.',
  },
  {
    role: 'IT Helpdesk Coordinator',
    org_type: 'internal' as const,
    statement: 'Standard Sunday antivirus updates and SSL renewals completed with zero accounting module downtime.',
  },
  {
    role: 'Courier Account Manager',
    org_type: 'vendor' as const,
    statement: 'Routine document dispatch waybills across branch offices were billed monthly with zero disputes.',
  },
  {
    role: 'Corporate Travel Desk',
    org_type: 'vendor' as const,
    statement: 'Domestic airfare and hotel bookings for client visits followed approved employee grade caps.',
  },
];

function makeFullName(rng: SeededRng, used: Set<string>): string {
  for (let i = 0; i < 40; i++) {
    const candidate = `${rng.pick(PERSON_FIRST)} ${rng.pick(PERSON_LAST)}`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
  }
  const fallback = `${rng.pick(PERSON_FIRST)} ${rng.pick(PERSON_LAST)} ${rng.int(10, 99)}`;
  used.add(fallback);
  return fallback;
}

function makePartyName(
  rng: SeededRng,
  prefixes: string[],
  suffixes: string[],
  used: Set<string>,
): string {
  for (let i = 0; i < 40; i++) {
    const candidate = `${rng.pick(prefixes)} ${rng.pick(suffixes)}`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
  }
  const fallback = `${rng.pick(prefixes)} ${rng.int(10, 99)} ${rng.pick(suffixes)}`;
  used.add(fallback);
  return fallback;
}

function buildFinalCompanyProfile(
  rng: SeededRng,
  tpl: CaFinalCaseTemplate,
  turnover: number,
  priorTurnover: number,
  totalBorrowings: number,
  netWorth: number,
  usedNames: Set<string>,
): CaFinalCompanyProfile {
  const loc = rng.pick(INDIAN_STATES);
  const city = rng.pick(loc.cities);
  const prefix = rng.pick(COMPANY_PREFIXES);
  const industryToken = tpl.industry.split(/[&\s]/)[0] || 'Holdings';
  const name = tpl.is_listed
    ? `${prefix} ${industryToken} India Limited`
    : `${prefix} ${industryToken} Holdings Private Limited`;
  const incYear = rng.int(1998, 2016);
  const pan = makePan(rng, 'C', prefix[0] ?? 'N');
  const gstin = makeGstin(rng, loc.code, pan);
  const cin = makeCin(rng, loc.cinCode, incYear, tpl.is_listed);

  const paidUp = roundRupee(rng.int(25, 140) * 10_00_000);
  const authorised = paidUp * 2;
  const acChair = makeFullName(rng, usedNames);

  const directors: DirectorInfo[] = [
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Managing Director & CEO',
      appointedOn: formatDateISO(incYear, rng.int(1, 12), rng.int(1, 28)),
    },
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Whole-Time Director & CFO',
      appointedOn: formatDateISO(incYear + 1, rng.int(1, 12), rng.int(1, 28)),
    },
    {
      name: acChair,
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Independent Director (Audit Committee Chair)',
      appointedOn: formatDateISO(rng.int(2019, 2023), rng.int(1, 12), rng.int(1, 28)),
      isIndependent: true,
    },
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Independent Director',
      appointedOn: formatDateISO(rng.int(2020, 2024), rng.int(1, 12), rng.int(1, 28)),
      isIndependent: true,
    },
  ];

  const kmp = [
    {
      name: directors[0].name,
      designation: 'Chief Executive Officer / MD',
      pan_masked: `${makePan(rng, 'P', 'A').slice(0, 5)}XXXX${'X'}`,
      appointed_on: directors[0].appointedOn,
      disqualification_checked: tpl.case_id === 'F37' ? 'Cross-check MCA DIN master data' : 'Active — DIN verified',
    },
    {
      name: directors[1].name,
      designation: 'Chief Financial Officer',
      pan_masked: `${makePan(rng, 'P', 'B').slice(0, 5)}XXXX${'X'}`,
      appointed_on: directors[1].appointedOn,
      disqualification_checked: 'Active — DIN verified',
    },
    {
      name: makeFullName(rng, usedNames),
      designation: 'Company Secretary & Compliance Officer',
      pan_masked: `${makePan(rng, 'P', 'C').slice(0, 5)}XXXX${'X'}`,
      appointed_on: formatDateISO(rng.int(2018, 2024), rng.int(1, 12), rng.int(1, 28)),
      disqualification_checked: 'ICSI ACS Active',
    },
  ];

  return {
    name,
    cin,
    pan,
    gstin,
    state: loc.state,
    stateCode: loc.code,
    city,
    industry: tpl.industry,
    incorporation_date: formatDateISO(incYear, rng.int(1, 12), rng.int(1, 28)),
    authorised_capital: authorised,
    paid_up_capital: paidUp,
    directors,
    kmp,
    audit_committee_chair: acChair,
    listing_status: tpl.is_listed ? 'LISTED (MSE/LSE)' : 'LARGE PRIVATE (Ind AS)',
    net_worth: netWorth,
    total_borrowings: totalBorrowings,
    auditors: {
      firm_name: rng.pick(AUDITOR_FIRMS),
      frn: `${rng.int(100000, 199999)}W`,
      engagement_partner: makeFullName(rng, usedNames),
      membership_no: String(rng.int(110000, 199999)),
      appointed_fy: 'FY 2023-24 (5-year term)',
    },
    financial_year: 'FY 2025-26',
    audit_anchor_date: '2026-12-27',
    turnover,
    prior_year_turnover: priorTurnover,
    employee_count: rng.int(320, 1850),
  };
}

function buildGroupStructure(
  rng: SeededRng,
  cp: CaFinalCompanyProfile,
  tpl: CaFinalCaseTemplate,
  turnover: number,
  usedNames: Set<string>,
): GroupStructure {
  const baseName = cp.name.split(' ')[0];
  const compFirm1 = rng.pick(AUDITOR_FIRMS.filter((f) => f !== cp.auditors.firm_name));
  const compFirm2 = rng.pick(AUDITOR_FIRMS.filter((f) => f !== cp.auditors.firm_name && f !== compFirm1));
  const icBal = roundRupee(turnover * rng.float(0.06, 0.14));

  return {
    group_name: `${baseName} Corporate Group`,
    ultimate_holding_entity: `${baseName} Promoter Holdings LLP`,
    is_listed: tpl.is_listed,
    consolidation_basis: 'Ind AS 110 (Full Consolidation), Ind AS 28 (Equity Method for Associates/JVs)',
    entities: [
      {
        entity_name: cp.name,
        cin_or_id: cp.cin,
        relationship: 'Parent',
        holding_pct: 100,
        jurisdiction: 'India',
        component_auditor: cp.auditors.firm_name,
        materiality_share_pct: 62,
        intercompany_balance: 0,
        notes: 'Principal listed / Ind AS reporting entity.',
      },
      {
        entity_name: `${baseName} Infra & Logistics Ltd`,
        cin_or_id: makeCin(rng, cp.stateCode === '27' ? 'MH' : 'GJ', 2018, false),
        relationship: 'Subsidiary',
        holding_pct: 100,
        jurisdiction: 'India',
        component_auditor: compFirm1,
        materiality_share_pct: tpl.case_id === 'F33' ? 38 : 22,
        intercompany_balance: icBal,
        notes: tpl.case_id === 'F12' ? '3 straight years of cash losses; negative NAV.' : 'Material operating subsidiary.',
      },
      {
        entity_name: `${baseName} Specialty Ventures Pvt Ltd`,
        cin_or_id: makeCin(rng, 'KA', 2020, false),
        relationship: 'Associate',
        holding_pct: 36,
        jurisdiction: 'India',
        component_auditor: compFirm2,
        materiality_share_pct: 10,
        intercompany_balance: roundRupee(icBal * 0.45),
        notes: 'Equity-accounted associate; shares promoter directors.',
      },
      {
        entity_name: `${rng.pick(CUSTOMER_PREFIXES)} Commercial Trust / SPV`,
        cin_or_id: `SPV-${rng.int(1000, 9999)}`,
        relationship: tpl.anomaly_family === 'rpt_circular_intermediary' ? 'Intermediary SPV' : 'Promoter Entity',
        holding_pct: 0,
        jurisdiction: 'India',
        component_auditor: 'Independent / Unmapped',
        materiality_share_pct: 6,
        intercompany_balance: roundRupee(icBal * 0.3),
        notes: 'Review indirect beneficial ownership and MBP-1/BEN-2 disclosures carefully.',
      },
    ],
    related_party_links_summary:
      'Review Ind AS 24 substance over form across promoter entities, indirect trusts, and key intercompany balances before accepting management’s RPT note.',
  };
}

function buildBills(
  rng: SeededRng,
  tpl: CaFinalCaseTemplate,
  cp: CaFinalCompanyProfile,
  targetIssuedTaxable: number,
  targetReceivedTaxable: number,
  usedParties: Set<string>,
): {
  issued: BillRecord[];
  received: BillRecord[];
  primaryCustomer: string;
  primaryVendor: string;
} {
  const issued: BillRecord[] = [];
  const received: BillRecord[] = [];
  const count = 52; // 52 + 52 = 104 bills

  const customers = Array.from({ length: 12 }, () => ({
    name: makePartyName(rng, CUSTOMER_PREFIXES, CUSTOMER_SUFFIXES, usedParties),
    gstin: makeGstin(rng, cp.stateCode, makePan(rng, 'C', 'M')),
  }));
  const vendors = Array.from({ length: 12 }, () => ({
    name: makePartyName(rng, VENDOR_PREFIXES, VENDOR_SUFFIXES, usedParties),
    gstin: makeGstin(rng, cp.stateCode, makePan(rng, 'F', 'V')),
  }));

  const primaryCustomer = customers[0].name;
  const primaryVendor = vendors[0].name;

  // Issued bills footing exactly to targetIssuedTaxable
  let issuedRunning = 0;
  for (let i = 0; i < count; i++) {
    const isLast = i === count - 1;
    const base = targetIssuedTaxable / count;
    const rawTaxable = isLast
      ? targetIssuedTaxable - issuedRunning
      : roundRupee(base * rng.float(0.65, 1.38));
    const taxable = Math.max(25_000, rawTaxable);
    issuedRunning += taxable;

    const gst = roundRupee(taxable * (tpl.gst_rate_sales / 100));
    const total = taxable + gst;
    const cust = i < 4 ? customers[0] : rng.pick(customers);
    const month = rng.int(1, 12);
    const yr = month >= 4 ? 2025 : 2026;
    const day = month === 3 && i < 4 ? rng.int(27, 31) : rng.int(1, 28);
    const payRoll = rng.next();
    const status: BillRecord['payment_status'] =
      i < 4 ? 'UNPAID' : payRoll < 0.72 ? 'PAID' : payRoll < 0.88 ? 'PARTIALLY_PAID' : 'UNPAID';
    const paidAmt =
      status === 'PAID' ? total : status === 'PARTIALLY_PAID' ? roundRupee(total * rng.float(0.3, 0.7)) : 0;

    issued.push({
      bill_id: `BI-${String(i + 1).padStart(3, '0')}`,
      bill_type: 'ISSUED',
      date: formatDateISO(yr, month, day),
      party_name: cust.name,
      gstin: cust.gstin,
      invoice_number: `INV/${cp.stateCode}/25-26/${String(1001 + i)}`,
      hsn_sac: tpl.hsn_sales,
      description: tpl.sales_desc,
      taxable_value: taxable,
      gst_rate: tpl.gst_rate_sales,
      gst,
      total,
      payment_status: status,
      paid_amount: paidAmt,
      eway_bill_number: tpl.is_goods_sales && taxable > 50_000 && !(tpl.case_id === 'F01' && i < 2)
        ? `${rng.int(11, 99)}${rng.int(1000000000, 9999999999)}`.slice(0, 12)
        : null,
      ledger_posting: 'Revenue from Operations (Ind AS 115)',
      is_goods: tpl.is_goods_sales,
      _meta: { tag: i < 4 ? 'core' : i < 10 ? 'corroborating' : 'routine' },
    });
  }

  // Received bills footing exactly to targetReceivedTaxable
  let recvRunning = 0;
  for (let i = 0; i < count; i++) {
    const isLast = i === count - 1;
    const base = targetReceivedTaxable / count;
    const rawTaxable = isLast
      ? targetReceivedTaxable - recvRunning
      : roundRupee(base * rng.float(0.65, 1.38));
    const taxable = Math.max(20_000, rawTaxable);
    recvRunning += taxable;

    const gst = roundRupee(taxable * (tpl.gst_rate_purchase / 100));
    const total = taxable + gst;
    const vend = i < 4 ? vendors[0] : rng.pick(vendors);
    const month = rng.int(1, 12);
    const yr = month >= 4 ? 2025 : 2026;
    const day = rng.int(1, 28);
    const payRoll = rng.next();
    const status: BillRecord['payment_status'] =
      payRoll < 0.78 ? 'PAID' : payRoll < 0.9 ? 'PARTIALLY_PAID' : 'UNPAID';
    const paidAmt =
      status === 'PAID' ? total : status === 'PARTIALLY_PAID' ? roundRupee(total * rng.float(0.35, 0.75)) : 0;

    received.push({
      bill_id: `BR-${String(i + 1).padStart(3, '0')}`,
      bill_type: 'RECEIVED',
      date: formatDateISO(yr, month, day),
      party_name: vend.name,
      gstin: vend.gstin,
      invoice_number: `SUP/${rng.int(210, 999)}/25-26/${String(i + 1).padStart(3, '0')}`,
      hsn_sac: tpl.hsn_purchase,
      description: tpl.purchase_desc,
      taxable_value: taxable,
      gst_rate: tpl.gst_rate_purchase,
      gst,
      total,
      payment_status: status,
      paid_amount: paidAmt,
      eway_bill_number: tpl.is_goods_purchase && taxable > 50_000
        ? `${rng.int(11, 99)}${rng.int(1000000000, 9999999999)}`.slice(0, 12)
        : null,
      ledger_posting: tpl.primary_expense_ledger,
      is_goods: tpl.is_goods_purchase,
      _meta: { tag: i < 4 ? 'corroborating' : 'routine' },
    });
  }

  return { issued, received, primaryCustomer, primaryVendor };
}

function buildBalancedFinancials(
  rng: SeededRng,
  tpl: CaFinalCaseTemplate,
  turnover: number,
  priorTurnover: number,
  purchases: number,
  cp: CaFinalCompanyProfile,
  issued: BillRecord[],
  received: BillRecord[],
): {
  statements: CaFinalFinancialStatements;
  borrowings: number;
  netWorth: number;
  openingCash: number;
  closingCash: number;
} {
  const isDistressed = Boolean(tpl.negative_net_worth);
  const otherInc = roundRupee(turnover * rng.float(0.015, 0.04));
  const empExp = roundRupee(turnover * rng.float(0.14, 0.22));
  const dep = roundRupee(turnover * rng.float(0.05, 0.08));
  const finCost = roundRupee(turnover * (isDistressed ? rng.float(0.12, 0.16) : rng.float(0.03, 0.06)));
  const otherExp = isDistressed
    ? roundRupee(turnover * rng.float(0.26, 0.34))
    : roundRupee(turnover * rng.float(0.08, 0.14));
  const totalRev = turnover + otherInc;
  const totalExp = purchases + empExp + dep + finCost + otherExp;
  const pbt = totalRev - totalExp;
  const tax = pbt > 0 ? roundRupee(pbt * 0.2517) : 0;
  const pat = pbt - tax;

  const priorRev = priorTurnover + roundRupee(priorTurnover * 0.02);
  const priorExp = roundRupee(priorRev * (isDistressed ? 1.14 : 0.87));
  const priorPat = isDistressed ? priorRev - priorExp : roundRupee((priorRev - priorExp) * 0.75);

  const shareCap = cp.paid_up_capital;
  const reserves = isDistressed
    ? -(shareCap + roundRupee(turnover * rng.float(0.18, 0.35)))
    : roundRupee(shareCap * rng.float(1.4, 2.8)) + Math.max(0, pat);
  const netWorth = shareCap + reserves;

  const ltBorrow = roundRupee(turnover * (isDistressed ? 0.85 : 0.28));
  const leaseLiab = roundRupee(turnover * 0.08);
  const defTaxLiab = isDistressed ? 0 : roundRupee(turnover * 0.02);
  const tradePay = roundRupee(purchases * 0.18);
  const stBorrow = roundRupee(turnover * (isDistressed ? 0.42 : 0.12));
  const otherCurrLiab = roundRupee(turnover * 0.07);

  const totalEL = shareCap + reserves + ltBorrow + leaseLiab + defTaxLiab + tradePay + stBorrow + otherCurrLiab;

  // Assets exactly balancing totalEL
  const cash = roundRupee(turnover * (isDistressed ? 0.015 : 0.06));
  const inv = roundRupee(turnover * 0.14);
  const tr = roundRupee(turnover * 0.22);
  const otherCurrAssets = roundRupee(turnover * 0.07);
  const goodwill = roundRupee(turnover * (tpl.case_id === 'F13' ? 0.18 : 0.05));
  const investments = roundRupee(turnover * (tpl.case_id === 'F12' ? 0.24 : 0.08));
  const ppe = totalEL - (cash + inv + tr + otherCurrAssets + goodwill + investments);

  const priorScale = 0.88;
  const priorTotal = roundRupee(totalEL * priorScale);

  const eqLiabRows: FinancialLineItem[] = [
    { code: 'EQ-1', label: 'Equity Share Capital', current_year: shareCap, prior_year: shareCap, note_ref: 'Note 12' },
    { code: 'EQ-2', label: 'Other Equity (Reserves & Surplus)', current_year: reserves, prior_year: reserves - pat, note_ref: 'Note 13' },
    { code: 'NL-1', label: 'Long-Term Borrowings', current_year: ltBorrow, prior_year: roundRupee(ltBorrow * 0.92), note_ref: 'Note 14' },
    { code: 'NL-2', label: 'Lease Liabilities (Ind AS 116)', current_year: leaseLiab, prior_year: roundRupee(leaseLiab * 0.95), note_ref: 'Note 15' },
    { code: 'NL-3', label: 'Deferred Tax Liabilities (Net)', current_year: defTaxLiab, prior_year: roundRupee(defTaxLiab * 0.9), note_ref: 'Note 16' },
    { code: 'CL-1', label: 'Short-Term Borrowings & Current Maturities', current_year: stBorrow, prior_year: roundRupee(stBorrow * 0.88), note_ref: 'Note 17' },
    { code: 'CL-2', label: 'Trade Payables', current_year: tradePay, prior_year: roundRupee(tradePay * 0.9), note_ref: 'Note 18' },
    { code: 'CL-3', label: 'Other Current Liabilities & Provisions', current_year: otherCurrLiab, prior_year: priorTotal - (shareCap + (reserves - pat) + roundRupee(ltBorrow * 0.92) + roundRupee(leaseLiab * 0.95) + roundRupee(defTaxLiab * 0.9) + roundRupee(stBorrow * 0.88) + roundRupee(tradePay * 0.9)), note_ref: 'Note 19' },
  ];

  const assetRows: FinancialLineItem[] = [
    { code: 'NA-1', label: 'Property, Plant & Equipment (incl. RoU)', current_year: ppe, prior_year: priorTotal - roundRupee((goodwill + investments + inv + tr + cash + otherCurrAssets) * 0.9), note_ref: 'Note 4' },
    { code: 'NA-2', label: 'Goodwill & Intangible Assets', current_year: goodwill, prior_year: roundRupee(goodwill * 0.9), note_ref: 'Note 5' },
    { code: 'NA-3', label: 'Non-Current Investments (Subsidiaries / Assoc.)', current_year: investments, prior_year: roundRupee(investments * 0.9), note_ref: 'Note 6' },
    { code: 'CA-1', label: 'Inventories (Ind AS 2)', current_year: inv, prior_year: roundRupee(inv * 0.9), note_ref: 'Note 7' },
    { code: 'CA-2', label: 'Trade Receivables', current_year: tr, prior_year: roundRupee(tr * 0.9), note_ref: 'Note 8' },
    { code: 'CA-3', label: 'Cash & Cash Equivalents', current_year: cash, prior_year: roundRupee(cash * 0.9), note_ref: 'Note 9' },
    { code: 'CA-4', label: 'Other Current Assets & Unbilled Revenue', current_year: otherCurrAssets, prior_year: roundRupee(otherCurrAssets * 0.9), note_ref: 'Note 10' },
  ];

  const openingCash = roundRupee(cash * 0.9);
  const netChangeCash = cash - openingCash;
  const cfo = roundRupee(pat + dep + (isDistressed ? -turnover * 0.04 : turnover * 0.05));
  const cfi = -roundRupee(turnover * 0.04);
  const cff = netChangeCash - cfo - cfi;

  const tbRows: TrialBalanceRow[] = [
    { account_code: '1001', account_name: 'Property, Plant & Equipment', category: 'Asset', debit: ppe, credit: 0 },
    { account_code: '1002', account_name: 'Goodwill & Intangibles', category: 'Asset', debit: goodwill, credit: 0 },
    { account_code: '1003', account_name: 'Non-Current Investments', category: 'Asset', debit: investments, credit: 0 },
    { account_code: '1101', account_name: 'Inventories', category: 'Asset', debit: inv, credit: 0 },
    { account_code: '1102', account_name: 'Trade Receivables', category: 'Asset', debit: tr, credit: 0 },
    { account_code: '1103', account_name: 'Cash & Bank Balances', category: 'Asset', debit: cash, credit: 0 },
    { account_code: '1104', account_name: 'Other Current Assets', category: 'Asset', debit: otherCurrAssets, credit: 0 },
    { account_code: '2001', account_name: 'Equity Share Capital', category: 'Equity', debit: 0, credit: shareCap },
    { account_code: '2002', account_name: 'Reserves & Surplus', category: 'Equity', debit: reserves - pat < 0 ? Math.abs(reserves - pat) : 0, credit: reserves - pat >= 0 ? reserves - pat : 0 },
    { account_code: '2101', account_name: 'Long-Term Borrowings', category: 'Liability', debit: 0, credit: ltBorrow },
    { account_code: '2102', account_name: 'Lease Liabilities', category: 'Liability', debit: 0, credit: leaseLiab },
    { account_code: '2103', account_name: 'Deferred Tax Liability', category: 'Liability', debit: 0, credit: defTaxLiab },
    { account_code: '2201', account_name: 'Short-Term Borrowings', category: 'Liability', debit: 0, credit: stBorrow },
    { account_code: '2202', account_name: 'Trade Payables', category: 'Liability', debit: 0, credit: tradePay },
    { account_code: '2203', account_name: 'Other Current Liabilities', category: 'Liability', debit: 0, credit: otherCurrLiab },
    { account_code: '4001', account_name: 'Revenue from Operations', category: 'Income', debit: 0, credit: turnover },
    { account_code: '4002', account_name: 'Other Income', category: 'Income', debit: 0, credit: otherInc },
    { account_code: '5001', account_name: tpl.primary_expense_ledger, category: 'Expense', debit: purchases, credit: 0 },
    { account_code: '5002', account_name: 'Employee Benefit Expense', category: 'Expense', debit: empExp, credit: 0 },
    { account_code: '5003', account_name: 'Depreciation & Amortisation', category: 'Expense', debit: dep, credit: 0 },
    { account_code: '5004', account_name: 'Finance Costs', category: 'Expense', debit: finCost, credit: 0 },
    { account_code: '5005', account_name: 'Other Expenses & Tax', category: 'Expense', debit: otherExp + tax, credit: 0 },
  ];

  const tbDebit = tbRows.reduce((s, r) => s + r.debit, 0);
  const tbCredit = tbRows.reduce((s, r) => s + r.credit, 0);

  const salesEntries: LedgerEntry[] = [];
  let sBal = 0;
  for (const b of issued.slice(0, 12)) {
    sBal += b.taxable_value;
    salesEntries.push({
      date: b.date,
      voucher_no: b.invoice_number,
      particulars: `To ${b.party_name}`,
      debit: 0,
      credit: b.taxable_value,
      balance: sBal,
      ref_id: b.bill_id,
    });
  }

  const purchEntries: LedgerEntry[] = [];
  let pBal = 0;
  for (const b of received.slice(0, 12)) {
    pBal += b.taxable_value;
    purchEntries.push({
      date: b.date,
      voucher_no: b.invoice_number,
      particulars: `By ${b.party_name}`,
      debit: b.taxable_value,
      credit: 0,
      balance: pBal,
      ref_id: b.bill_id,
    });
  }

  const keyLedgers: KeyLedger[] = [
    {
      account_code: '4001',
      account_name: 'Revenue from Operations',
      opening_balance: 0,
      opening_type: 'Cr',
      entries: salesEntries,
      closing_balance: turnover,
      closing_type: 'Cr',
    },
    {
      account_code: '5001',
      account_name: tpl.primary_expense_ledger,
      opening_balance: 0,
      opening_type: 'Dr',
      entries: purchEntries,
      closing_balance: purchases,
      closing_type: 'Dr',
    },
  ];

  const wcCurr = (inv + tr + cash + otherCurrAssets) - (stBorrow + tradePay + otherCurrLiab);
  const wcPrior = roundRupee(wcCurr * 0.92);

  const statements: CaFinalFinancialStatements = {
    currency: 'INR',
    financial_year: 'FY 2025-26',
    prior_year: 'FY 2024-25',
    ind_as_framework: 'Indian Accounting Standards (Ind AS) — Schedule III Division II (amended as on 27 Dec 2026)',
    balance_sheet: {
      equity_and_liabilities: eqLiabRows,
      assets: assetRows,
      total_equity_and_liabilities: totalEL,
      total_assets: totalEL,
      prior_total_equity_and_liabilities: priorTotal,
      prior_total_assets: priorTotal,
      balanced: true,
    },
    statement_of_profit_and_loss: {
      revenue: [
        { code: 'R-1', label: 'Revenue from Operations', current_year: turnover, prior_year: priorTurnover, note_ref: 'Note 20' },
        { code: 'R-2', label: 'Other Income', current_year: otherInc, prior_year: roundRupee(priorTurnover * 0.02), note_ref: 'Note 21' },
      ],
      expenses: [
        { code: 'E-1', label: tpl.primary_expense_ledger, current_year: purchases, prior_year: roundRupee(priorExp * 0.56), note_ref: 'Note 22' },
        { code: 'E-2', label: 'Employee Benefit Expense', current_year: empExp, prior_year: roundRupee(priorExp * 0.2), note_ref: 'Note 23' },
        { code: 'E-3', label: 'Depreciation & Amortisation', current_year: dep, prior_year: roundRupee(priorExp * 0.08), note_ref: 'Note 24' },
        { code: 'E-4', label: 'Finance Costs', current_year: finCost, prior_year: roundRupee(priorExp * 0.06), note_ref: 'Note 25' },
        { code: 'E-5', label: 'Other Expenses', current_year: otherExp, prior_year: priorExp - roundRupee(priorExp * 0.9), note_ref: 'Note 26' },
      ],
      total_revenue: totalRev,
      total_expenses: totalExp,
      profit_before_tax: pbt,
      tax_expense: tax,
      profit_after_tax: pat,
      prior_total_revenue: priorRev,
      prior_total_expenses: priorExp,
      prior_profit_after_tax: priorPat,
    },
    cash_flow_statement: {
      operating_activities: [
        { code: 'CF-O1', label: 'Profit / (Loss) before tax', current_year: pbt, prior_year: priorRev - priorExp },
        { code: 'CF-O2', label: 'Non-cash adjustments (Dep, Impairment, Working Capital)', current_year: cfo - pbt, prior_year: roundRupee(dep * 0.9) },
      ],
      investing_activities: [
        { code: 'CF-I1', label: 'Capex, Subsidiary Investments & Disposals', current_year: cfi, prior_year: -roundRupee(priorTurnover * 0.05) },
      ],
      financing_activities: [
        { code: 'CF-F1', label: 'Net Debt Drawdown, Leases & Interest Paid', current_year: cff, prior_year: roundRupee(priorTurnover * 0.01) },
      ],
      net_cash_from_operating: cfo,
      net_cash_from_investing: cfi,
      net_cash_from_financing: cff,
      net_change_in_cash: netChangeCash,
      opening_cash: openingCash,
      closing_cash: closingCashFrom(openingCash, netChangeCash),
      reconciled: true,
    },
    notes_to_accounts: [
      { note_no: 'Note 1', title: 'Basis of Preparation', details: 'Prepared under Ind AS notified under Sec. 133 of Companies Act, 2013 as amended up to 27 December 2026.' },
      { note_no: 'Note 2', title: 'Key Estimates & Judgements', details: `Primary audit judgement focus: ${tpl.ind_as_focus}.` },
      { note_no: 'Note 20', title: 'Revenue Disaggregation', details: `Issued tax invoices total ${formatINR(turnover)} (excl. GST) reconciling to sales register.` },
      { note_no: 'Note 34', title: 'Contingent Liabilities & Guarantees', details: tpl.case_id === 'F11' ? 'Draft shows NIL corporate guarantees.' : 'Pending routine tax appeals disclosed; verify bank confirmations.' },
      { note_no: 'Note 40', title: 'Going Concern Assessment', details: isDistressed ? 'Management relies on restructuring/promoter support to prepare accounts on going-concern basis.' : 'Management prepares financial statements on going-concern basis.' },
    ],
    trial_balance: {
      rows: tbRows,
      total_debit: tbDebit,
      total_credit: tbCredit,
      balanced: tbDebit === tbCredit,
    },
    key_ledgers: keyLedgers,
    segment_reporting: [
      {
        segment: `Core ${tpl.industry.split(' ')[0]} Operations`,
        revenue_current: roundRupee(turnover * 0.72),
        revenue_prior: roundRupee(priorTurnover * 0.7),
        result_current: roundRupee(pbt * 0.8),
        assets_current: roundRupee(totalEL * 0.68),
        liabilities_current: roundRupee((ltBorrow + stBorrow + tradePay) * 0.65),
      },
      {
        segment: 'Group Services & Acquired Unit',
        revenue_current: turnover - roundRupee(turnover * 0.72),
        revenue_prior: priorTurnover - roundRupee(priorTurnover * 0.7),
        result_current: pbt - roundRupee(pbt * 0.8),
        assets_current: totalEL - roundRupee(totalEL * 0.68),
        liabilities_current: (ltBorrow + stBorrow + tradePay) - roundRupee((ltBorrow + stBorrow + tradePay) * 0.65),
      },
    ],
    related_party_note:
      'Management declares all disclosed RPTs under Ind AS 24 are conducted at arm’s length. Cross-check MBP-1, MGT-7 beneficial ownership, and SEBI LODR Reg. 23 materiality.',
    contingent_liabilities_note:
      tpl.case_id === 'F11' || tpl.case_id === 'F40'
        ? 'Draft contingent liability note reports NIL undisclosed guarantees / material litigation.'
        : 'Routine indirect tax appeals and commercial performance bank guarantees disclosed.',
    going_concern_note: isDistressed
      ? 'Entity reports eroded net worth / debt stress. Evaluate SA 570 Material Uncertainty vs. Emphasis of Matter placement carefully.'
      : 'No material uncertainty noted by management in draft disclosures.',
    significant_accounting_policies: [
      `Revenue Recognition: ${tpl.ind_as_focus}.`,
      'Impairment (Ind AS 36): Assets & CGUs tested when indicators arise; goodwill tested annually.',
      'Inventories (Ind AS 2): Lower of cost (weighted avg) and NRV.',
      'Leases (Ind AS 116): Discounted at incremental borrowing rate of comparable term and security.',
      'Financial Guarantees (Ind AS 109): Measured initially at fair value regardless of default likelihood.',
    ],
    net_worth_note: isDistressed
      ? `Net worth is NEGATIVE (${formatINR(netWorth)}).`
      : `Net worth stands at ${formatINR(netWorth)}.`,
    working_capital_current: wcCurr,
    working_capital_prior: wcPrior,
  };

  return { statements, borrowings: ltBorrow + stBorrow, netWorth, openingCash, closingCash: cash };
}

function closingCashFrom(opening: number, change: number): number {
  return opening + change;
}

function buildFinalFinancialInfo(
  rng: SeededRng,
  tpl: CaFinalCaseTemplate,
  cp: CaFinalCompanyProfile,
  issued: BillRecord[],
  received: BillRecord[],
  primaryCustomer: string,
  primaryVendor: string,
  turnover: number,
  disputedAmt: number,
): CaFinalFinancialInformation {
  const bankName = rng.pick(BANK_NAMES);
  const sTax = issued.reduce((s, b) => s + b.taxable_value, 0);
  const sGst = issued.reduce((s, b) => s + b.gst, 0);
  const pTax = received.reduce((s, b) => s + b.taxable_value, 0);
  const pGst = received.reduce((s, b) => s + b.gst, 0);

  return {
    sales_register: {
      total_taxable: sTax,
      total_gst: sGst,
      total_invoice_value: sTax + sGst,
      invoice_count: issued.length,
      reconciles_to_issued_bills: true,
      entries: issued.map((b) => ({
        date: b.date,
        bill_id: b.bill_id,
        invoice_number: b.invoice_number,
        customer: b.party_name,
        gstin: b.gstin,
        taxable_value: b.taxable_value,
        gst: b.gst,
        total: b.total,
        eway_bill: b.eway_bill_number,
        ledger_account: b.ledger_posting,
      })),
    },
    purchase_register: {
      total_taxable: pTax,
      total_gst: pGst,
      total_invoice_value: pTax + pGst,
      invoice_count: received.length,
      reconciles_to_received_bills: true,
      entries: received.map((b) => ({
        date: b.date,
        bill_id: b.bill_id,
        invoice_number: b.invoice_number,
        vendor: b.party_name,
        gstin: b.gstin,
        taxable_value: b.taxable_value,
        gst: b.gst,
        total: b.total,
        itc_claimed: b.gst,
        ledger_account: b.ledger_posting,
      })),
    },
    bank_statements: [
      {
        account_name: 'Primary Cash Credit / Operating Account',
        bank_name: bankName,
        account_number: `XXXX-${rng.int(1000, 9999)}`,
        opening_balance: roundRupee(turnover * 0.03),
        closing_balance: roundRupee(turnover * 0.04),
        transactions: [
          {
            date: '2026-03-28',
            ref_no: `RTGS/${rng.int(100000, 999999)}`,
            narration: `Transfer / settlement linked to ${primaryVendor}`,
            withdrawal: roundRupee(disputedAmt * 0.6),
            deposit: 0,
            balance: roundRupee(turnover * 0.025),
          },
          {
            date: '2026-03-30',
            ref_no: `RTGS/${rng.int(100000, 999999)}`,
            narration: `Inward credit reference ${primaryCustomer}`,
            withdrawal: 0,
            deposit: roundRupee(disputedAmt * 0.58),
            balance: roundRupee(turnover * 0.04),
          },
        ],
      },
    ],
    gst_returns: [
      {
        period: 'FY 2025-26 (Annual Summary)',
        gstr1_taxable: sTax,
        gstr1_output_tax: sGst,
        gstr3b_taxable: sTax,
        gstr3b_output_tax: sGst,
        gstr2b_itc: pGst,
        gstr3b_itc_claimed: pGst,
        variance_note: 'Cross-verify e-way bill vehicle records, HSN reciprocity & ITC-04 job-work filings.',
      },
    ],
    tds_pf_esi_challans: [
      {
        challan_id: 'CH-TDS-Q4',
        statute: 'TDS (Income-tax Act, 2025)',
        period: 'Q4 FY 25-26',
        due_date: '2026-04-30',
        deposit_date: '2026-04-28',
        amount_due: roundRupee(turnover * 0.012),
        amount_paid: roundRupee(turnover * 0.012),
        status: 'PAID_ON_TIME',
        reference: `CIN-${rng.int(100000, 999999)}`,
      },
      {
        challan_id: 'CH-EPF-03',
        statute: 'EPF',
        period: 'Mar 2026',
        due_date: '2026-04-15',
        deposit_date: tpl.case_id === 'F29' ? null : '2026-04-14',
        amount_due: roundRupee(turnover * 0.008),
        amount_paid: tpl.case_id === 'F29' ? roundRupee(turnover * 0.005) : roundRupee(turnover * 0.008),
        status: tpl.case_id === 'F29' ? 'SHORT_PAID' : 'PAID_ON_TIME',
        reference: `TRRN-${rng.int(1000000, 9999999)}`,
      },
    ],
    payroll_register: [
      {
        month: 'Mar 2026',
        headcount: cp.employee_count,
        gross_salary: roundRupee(turnover * 0.015),
        pf_deducted: roundRupee(turnover * 0.0012),
        esi_deducted: roundRupee(turnover * 0.0003),
        tds_deducted: roundRupee(turnover * 0.0015),
        net_pay: roundRupee(turnover * 0.012),
        bank_disbursed: roundRupee(turnover * 0.012),
      },
    ],
    inventory_records: [
      {
        sku: `${tpl.hsn_sales}-A`,
        item_name: tpl.sales_desc,
        unit: 'MT/Units',
        opening_qty: 1200,
        inward_qty: 4800,
        outward_qty: 4950,
        book_closing_qty: 1050,
        physical_qty: tpl.case_id === 'F15' ? 890 : 1050,
        unit_cost: 4200,
        book_value: 44_10_000,
        ageing_bucket: tpl.case_id === 'F14' ? '>365 days' : '0-90 days',
      },
    ],
    fixed_asset_register: [
      {
        asset_id: 'FA-PLANT-01',
        description: 'Core Plant & Machinery Block',
        block: 'Plant & Machinery',
        acquisition_date: '2019-06-15',
        gross_cost: roundRupee(turnover * 0.35),
        useful_life_years: 15,
        depreciation_rate_pct: 6.33,
        accumulated_dep: roundRupee(turnover * 0.14),
        net_block: roundRupee(turnover * 0.21),
        capitalisation_doc: 'CAPEX-BOARD-2019',
      },
    ],
    debtor_ageing: [
      {
        party: primaryCustomer,
        gstin: issued[0].gstin,
        total_due: roundRupee(turnover * 0.08),
        b_0_30: tpl.case_id === 'F06' || tpl.case_id === 'F32' ? 0 : roundRupee(turnover * 0.04),
        b_31_90: roundRupee(turnover * 0.01),
        b_91_180: roundRupee(turnover * 0.01),
        b_over_180: tpl.case_id === 'F06' || tpl.case_id === 'F32' ? roundRupee(turnover * 0.06) : roundRupee(turnover * 0.02),
        confirmation_status: tpl.case_id === 'F32' ? 'Forwarded via CFO email (review reliability)' : 'Pending / review',
      },
    ],
    creditor_ageing: [
      {
        party: primaryVendor,
        gstin: received[0].gstin,
        total_due: roundRupee(turnover * 0.05),
        b_0_30: roundRupee(turnover * 0.03),
        b_31_90: roundRupee(turnover * 0.02),
        b_91_180: 0,
        b_over_180: 0,
        statement_status: 'Reconciled',
      },
    ],
    related_party_register: [
      {
        entry_id: 'RPT-001',
        party_name: `${cp.name.split(' ')[0]} Infra & Logistics Ltd`,
        relationship: 'Wholly Owned Subsidiary',
        section_ref: 'Ind AS 24 / Sec. 188',
        nature_of_tx: 'Intercompany Sales / Services',
        amount: disputedAmt,
        arm_length_basis: 'Verify CUP / external benchmark support',
        board_approval_ref: 'AC-MIN-2025-Q1',
        disclosed_in_mbp4: true,
      },
    ],
    board_committee_minutes: [
      {
        meeting_id: 'BM-2026-04',
        body: 'Audit Committee',
        date: '2026-05-18',
        agenda_summary: `Review of FY 25-26 close and ${tpl.ind_as_focus}`,
        resolution_no: 'AC/25-26/19',
        extract: 'Committee noted management assurances; verify completeness of independent external evidence and CARO checklist.',
      },
    ],
    agreements: [
      {
        agreement_id: 'AGR-MAIN-01',
        title: `Master Commercial Agreement — ${primaryCustomer}`,
        counterparty: primaryCustomer,
        effective_date: '2025-04-01',
        expiry_date: '2027-03-31',
        key_terms: 'Review side letters, return circulars, guarantees, or enforceability carve-outs.',
        value_limit: roundRupee(turnover * 0.18),
        status: 'EXECUTED',
      },
    ],
    manual_journal_entries: [
      {
        je_id: 'JE-9901',
        date: '2026-03-29',
        posted_by: tpl.case_id === 'F27' ? 'CFO_ID' : 'SR_ACCT_02',
        approved_by: null,
        debit_account: tpl.secondary_ledger,
        credit_account: tpl.primary_expense_ledger,
        amount: roundRupee(disputedAmt * 0.4),
        narration: 'Year-end close adjustment — verify supporting voucher & approval trail',
        timing_flag: 'HOLIDAY',
      },
      {
        je_id: 'JE-9902',
        date: '2026-03-31',
        posted_by: 'ERP_AUTO',
        approved_by: 'CONTROLLER',
        debit_account: 'Depreciation Expense',
        credit_account: 'Accumulated Depreciation',
        amount: roundRupee(turnover * 0.005),
        narration: 'Routine automated monthly depreciation entry',
        timing_flag: 'ROUTINE',
      },
    ],
    impairment_workings: [
      {
        asset_or_cgu: tpl.case_id === 'F13' ? 'Acquired SaaS CGU' : 'Subsidiary / Core Plant CGU',
        carrying_value: roundRupee(turnover * 0.24),
        recoverable_amount_mgmt: roundRupee(turnover * 0.25),
        discount_rate_pct: tpl.case_id === 'F13' ? 8.5 : tpl.case_id === 'F18' ? 19.0 : 10.2,
        terminal_growth_pct: tpl.case_id === 'F13' ? 8.0 : 4.0,
        benchmark_rate_pct: tpl.case_id === 'F18' ? 9.8 : 12.8,
        status: 'Evaluate Ind AS 36 / 116 assumptions & sensitivity independently',
      },
    ],
    cash_flow_forecast: [
      {
        period: 'Q1–Q4 FY 2026-27',
        mgmt_projected_inflow: roundRupee(turnover * (tpl.case_id === 'F22' ? 1.45 : 1.05)),
        mgmt_projected_outflow: roundRupee(turnover * 0.96),
        debt_service_due: roundRupee(turnover * (tpl.negative_net_worth ? 0.28 : 0.08)),
        headroom_mgmt: roundRupee(turnover * 0.04),
        historical_accuracy_pct: tpl.case_id === 'F22' ? 62 : 88,
        assumptions_note: 'Test historical accuracy, binding order book & enforceable funding sources under SA 570.',
      },
    ],
    caro_workings: [
      {
        clause: '3(ii) / 3(iv) / 3(ix)(c)',
        requirement: 'Inventory discrepancies, Sec. 185/186 compliance & term-loan diversion',
        management_position: 'NIL adverse exceptions claimed in draft response',
        auditor_preliminary_note: 'Cross-check against primary evidence and bank trails',
      },
      {
        clause: '3(xi)(a)/(b)/(c)',
        requirement: 'Fraud noticed, Form ADT-4 filing u/s 143(12), whistle-blower complaints',
        management_position: 'Draft states "No fraud / No complaints"',
        auditor_preliminary_note: 'Verify vigil logs, board minutes, and gross fraud thresholds',
      },
      {
        clause: '3(xiii) / 3(xvii) / 3(xix) / 3(xx)',
        requirement: 'RPT Sec. 177/188, cash losses, 1-year solvency & unspent CSR',
        management_position: 'Draft cross-refers Financial Note',
        auditor_preliminary_note: 'Note disclosure never replaces mandatory CARO reporting',
      },
    ],
    mca_filings: [
      {
        form_no: 'AOC-4 Ind AS / MGT-7',
        srn: `DEMO${rng.int(1000, 9999)}`,
        filed_date: '2025-10-28',
        financial_year: 'FY 2024-25',
        summary: 'Prior year financial statements & annual return filed cleanly.',
        status: tpl.case_id === 'F37' ? 'DISCREPANCY' : 'FILED',
      },
      {
        form_no: 'MBP-1 / DIR-8',
        srn: `COOL${rng.int(1000, 9999)}`,
        filed_date: '2025-04-12',
        financial_year: 'FY 2025-26',
        summary: 'Director declarations submitted — independently verify against MCA public records.',
        status: tpl.case_id === 'F09' || tpl.case_id === 'F37' ? 'DISCREPANCY' : 'FILED',
      },
    ],
    forensic_report_extracts: [
      {
        extract_id: 'FOR-EXT-01',
        author: 'Independent Forensic Advisory Firm',
        date: '2026-11-12',
        observation: `Highlights anomalous patterns around ${tpl.short_title}.`,
        disclaimer: 'Investigative aid based on management-provided records. Does NOT constitute conclusive legal proof or substitute for independent statutory audit / Reg. 35A opinion.',
      },
    ],
  };
}

function buildTestimonies(
  rng: SeededRng,
  tpl: CaFinalCaseTemplate,
  cp: CaFinalCompanyProfile,
  usedNames: Set<string>,
): TestimonyRecord[] {
  const records: TestimonyRecord[] = [];
  const core = tpl.witness_templates.map((wt, idx) => ({
    witness_id: `WIT-${String(idx + 1).padStart(2, '0')}`,
    name: makeFullName(rng, usedNames),
    role: wt.role,
    organisation: wt.org_type === 'internal' ? cp.name : `${wt.org_type.replace('_', ' ').toUpperCase()} Entity`,
    date: formatDateISO(2026, rng.int(10, 12), rng.int(2, 24)),
    statement: wt.statement_template,
    reliability_flag: wt.reliability,
    stance: wt.stance,
  }));

  // Guarantee 10–12 testimonies with at least 3 benign distractors
  const extraDistractors = rng.pickMany(DISTRACTOR_WITNESS_TEMPLATES, 4).map((dt, i) => ({
    witness_id: `WIT-${String(core.length + i + 1).padStart(2, '0')}`,
    name: makeFullName(rng, usedNames),
    role: dt.role,
    organisation: dt.org_type === 'internal' ? cp.name : 'External Routine Vendor',
    date: formatDateISO(2026, rng.int(9, 12), rng.int(1, 25)),
    statement: dt.statement,
    reliability_flag: 'DISTRACTOR' as const,
    stance: 'DISTRACTOR' as const,
  }));

  records.push(...core, ...extraDistractors);
  return rng.shuffle(records).slice(0, 12);
}

export function generateCaFinalAuditEvidenceCase(
  options: GenerateCaFinalCaseOptions = {},
): CaFinalAuditEvidenceCasePack {
  const seed = options.seed?.trim() || generateSeedString().replace('AE-', 'CAF-');
  const rng = createRng(seed);

  let pool = CA_FINAL_CASE_LIBRARY;
  if (options.forceCaseId) {
    const found = pool.find((c) => c.case_id === options.forceCaseId);
    if (found) pool = [found];
  } else if (options.excludeCaseId) {
    pool = pool.filter((c) => c.case_id !== options.excludeCaseId);
  }
  const tpl = rng.pick(pool);

  const usedNames = new Set<string>();
  const usedParties = new Set<string>();

  const turnover = roundRupee(rng.int(45, 260) * 1_00_00_000); // ₹45 Cr – ₹260 Cr
  const priorTurnover = roundRupee(turnover * rng.float(0.84, 1.06));
  const purchases = roundRupee(turnover * rng.float(0.52, 0.64));
  const disputedAmt = roundRupee(turnover * rng.float(0.08, 0.16));

  // Preliminary profile built first, then financials balance & update net worth / borrowings
  const prelimProfile = buildFinalCompanyProfile(
    rng,
    tpl,
    turnover,
    priorTurnover,
    roundRupee(turnover * 0.4),
    roundRupee(turnover * 0.25),
    usedNames,
  );

  const { issued, received, primaryCustomer, primaryVendor } = buildBills(
    rng,
    tpl,
    prelimProfile,
    turnover,
    purchases,
    usedParties,
  );

  const { statements, borrowings, netWorth } = buildBalancedFinancials(
    rng,
    tpl,
    turnover,
    priorTurnover,
    purchases,
    prelimProfile,
    issued,
    received,
  );

  const companyProfile: CaFinalCompanyProfile = {
    ...prelimProfile,
    total_borrowings: borrowings,
    net_worth: netWorth,
  };

  const groupStructure = buildGroupStructure(rng, companyProfile, tpl, turnover, usedNames);
  const financialInfo = buildFinalFinancialInfo(
    rng,
    tpl,
    companyProfile,
    issued,
    received,
    primaryCustomer,
    primaryVendor,
    turnover,
    disputedAmt,
  );

  const testimonies = buildTestimonies(rng, tpl, companyProfile, usedNames);

  // Build core + corroborating + missing evidence
  const formatSummary = (s: string) =>
    s
      .replaceAll('{COMPANY}', companyProfile.name)
      .replaceAll('{CUSTOMER}', primaryCustomer)
      .replaceAll('{VENDOR}', primaryVendor)
      .replaceAll('{AMT}', formatINR(disputedAmt))
      .replaceAll('{AMT_HALF}', formatINR(roundRupee(disputedAmt * 0.5)));

  const coreEvidence: CaFinalOtherEvidenceItem[] = tpl.core_evidence_specs.map((spec, idx) => ({
    evidence_id: `EV-${String(idx + 1).padStart(2, '0')}`,
    category: spec.category,
    title: spec.title,
    date: formatDateISO(2026, rng.int(4, 12), rng.int(1, 26)),
    source: spec.source_role,
    summary: formatSummary(spec.summary_template),
    reference_no: `${tpl.case_id}/DOC/${rng.int(100, 999)}`,
    amount: spec.slot === 'CORE_A' || spec.slot === 'CORR_1' ? disputedAmt : undefined,
    requires_request: spec.requires_request,
    _role: spec.slot.startsWith('MISSING')
      ? 'missing'
      : spec.slot.startsWith('CORE')
        ? 'core'
        : 'corroborating',
  }));

  // Guarantee ≥ 25 plausible distractors (use 26!)
  const distractorPick = rng.pickMany(DISTRACTOR_EVIDENCE_POOL, 26);
  const distractorItems: CaFinalOtherEvidenceItem[] = distractorPick.map((d, i) => ({
    evidence_id: `EV-D${String(i + 1).padStart(2, '0')}`,
    category: d.category,
    title: d.title,
    date: formatDateISO(rng.bool(0.3) ? 2025 : 2026, rng.int(1, 12), rng.int(1, 28)),
    source: d.source,
    summary: d.summary,
    reference_no: `GEN/${rng.int(1000, 9999)}`,
    _role: 'distractor',
  }));

  const otherEvidence = rng.shuffle([...coreEvidence, ...distractorItems]);

  const playerVisibleEvidence: CaFinalPlayerVisibleEvidence[] = otherEvidence.map((item) => ({
    evidence_id: item.evidence_id,
    category: item.category,
    title: item.title,
    date: item.date,
    source: item.source,
    summary: item.summary,
    reference_no: item.reference_no,
    amount: item.amount,
    tab_hint: 'other_evidence',
    requires_request: item.requires_request,
  }));

  // Correct expected relations
  const coreA = coreEvidence.find((e) => e._role === 'core')?.evidence_id ?? 'EV-01';
  const coreB = coreEvidence.filter((e) => e._role === 'core')[1]?.evidence_id ?? 'EV-02';
  const corr1 = coreEvidence.find((e) => e._role === 'corroborating')?.evidence_id ?? 'EV-03';
  const missing1 = coreEvidence.find((e) => e._role === 'missing')?.evidence_id;

  const rfNode = tpl.target_nodes.find((n) => n.target_kind === 'red_flag') ?? tpl.target_nodes[3];
  const fhNode = tpl.target_nodes.find((n) => n.target_kind === 'fraud_hypothesis') ?? tpl.target_nodes[4];
  const lcNode = tpl.target_nodes.find((n) => n.target_kind === 'legal_conclusion') ?? tpl.target_nodes[5];
  const asNode = tpl.target_nodes.find((n) => n.target_kind === 'audit_assertion') ?? tpl.target_nodes[2];

  const correctRelations: CaFinalExpectedRelation[] = [
    {
      relation_id: 'REL-1',
      source_ids: [coreA],
      target_id: rfNode.target_id,
      target_kind: 'red_flag',
      target_label: rfNode.label,
      relation_type: 'SUPPORTS',
      weight: 9,
      is_critical: true,
      explanation: `Primary item ${coreA} flags the core red flag: ${rfNode.label}.`,
    },
    {
      relation_id: 'REL-2',
      source_ids: [coreB],
      target_id: asNode.target_id,
      target_kind: 'audit_assertion',
      target_label: asNode.label,
      relation_type: (tpl.relation_type_override ?? 'CONTRADICTS') as RelationType,
      weight: 9,
      is_critical: true,
      explanation: `${coreB} contradicts or tests management’s assertion (${asNode.label}).`,
    },
    {
      relation_id: 'REL-3',
      source_ids: [corr1],
      target_id: rfNode.target_id,
      target_kind: 'red_flag',
      target_label: rfNode.label,
      relation_type: 'CORROBORATES',
      weight: 8,
      is_critical: true,
      explanation: `${corr1} independently corroborates the red flag — preventing single-document over-reliance.`,
    },
    {
      relation_id: 'REL-4',
      source_ids: [coreA, coreB, corr1],
      target_id: fhNode.target_id,
      target_kind: 'fraud_hypothesis',
      target_label: fhNode.label,
      relation_type: 'CHAIN',
      weight: 10,
      is_critical: true,
      explanation: `Chain links corroborated items directly into hypothesis: ${fhNode.label}.`,
    },
    {
      relation_id: 'REL-5',
      source_ids: [coreA, corr1],
      target_id: lcNode.target_id,
      target_kind: 'legal_conclusion',
      target_label: lcNode.label,
      relation_type: 'CHAIN',
      weight: 10,
      is_critical: true,
      explanation: `Links evidence chain to statutory CA Final conclusion: ${lcNode.label}.`,
    },
  ];

  if (missing1) {
    correctRelations.push({
      relation_id: 'REL-6',
      source_ids: [missing1],
      target_id: asNode.target_id,
      target_kind: 'audit_assertion',
      target_label: asNode.label,
      relation_type: 'MISSING',
      weight: 6,
      is_critical: false,
      explanation: `Absence of ${missing1} weakens sufficiency and prevents conclusive fraud/compliance sign-off.`,
    });
  }

  const targetOptions: CaFinalRelationTargetOption[] = tpl.target_nodes.map((n) => ({
    target_id: n.target_id,
    target_kind: n.target_kind,
    label: n.label,
    detail: n.detail,
  }));

  const redFlagChoices = rng.shuffle([
    { id: 'RF-CORRECT', label: tpl.red_flag_statement },
    ...tpl.plausible_distractor_red_flags.map((label, i) => ({ id: `RF-D${i + 1}`, label })),
  ]);

  const fraudHypothesisChoices = rng.shuffle([
    { id: 'FH-CORRECT', label: tpl.fraud_hypothesis },
    ...tpl.plausible_distractor_hypotheses.map((label, i) => ({ id: `FH-D${i + 1}`, label })),
  ]);

  const legalConclusionChoices = rng.shuffle([
    { id: 'LC-CORRECT', label: tpl.legal_conclusion },
    ...tpl.plausible_distractor_conclusions.map((label, i) => ({ id: `LC-D${i + 1}`, label })),
  ]);

  const hiddenAnswerKey: CaFinalHiddenAnswerKey = {
    case_id: tpl.case_id,
    case_title: tpl.short_title,
    fraud_hypothesis: tpl.fraud_hypothesis,
    legal_conclusion: tpl.legal_conclusion,
    red_flag: tpl.red_flag_statement,
    primary_assertion: tpl.primary_assertion,
    correct_relations: correctRelations,
    minimum_sufficient_evidence: [coreA, coreB, corr1],
    corroboration_pairs: [
      [coreA, corr1],
      [coreA, coreB],
    ],
    distractors: distractorItems.map((d) => d.evidence_id),
    missing_evidence_ids: missing1 ? [missing1] : [],
    legal_rationale: tpl.legal_citations,
    expected_judgement: tpl.expected_judgement,
    scoring_weights: {
      correct_relations: 30,
      corroboration_chains: 15,
      red_flag_and_hypothesis: 15,
      legal_conclusion: 10,
      judgement_layer: 20,
      legal_rationale: 10,
      false_positive_penalty_per_distractor: 6,
      conclusive_shortcut_penalty: 10,
      max_volume_ratio_before_cap: 12,
    },
    corroboration_reminder:
      'CA Final Rule: A single red flag, forensic report, or MRL never constitutes conclusive proof. Build a corroborated chain and test sufficiency before concluding.',
    hidden_statutory_notes: tpl.hidden_statutory_notes,
  };

  const scoringRules: ScoringRules = {
    max_score: 100,
    dimensions: [
      { key: 'correct_relations', label: 'Evidence Relations', max_points: 30, description: 'Accurate links from sources to assertions, red flags, hypotheses & legal conclusions.' },
      { key: 'corroboration_chains', label: 'Corroboration Chains', max_points: 15, description: 'Multi-source chains avoiding single-document over-reliance.' },
      { key: 'red_flag_and_hypothesis', label: 'Red Flag & Hypothesis', max_points: 15, description: 'Pinpointing core anomaly & underlying fraud/bias hypothesis.' },
      { key: 'legal_conclusion', label: 'Legal / Audit Conclusion', max_points: 10, description: 'Applying Ind AS, SA, Companies Act, SEBI & IBC conclusion accurately.' },
      { key: 'judgement_layer', label: 'CA Final Judgement (4 Axes)', max_points: 20, description: 'Sufficiency, Issue Nature, Forensic/MR/Component Weight & Reporting Outcome.' },
      { key: 'legal_rationale', label: 'Statutory Rationale', max_points: 10, description: 'Citing standards, sections, and distinguishing rules clearly.' },
    ],
    false_positive_rule: 'Linking plausible distractors as conclusive evidence deducts 6 pts each; dumping >12 low-value links triggers volume cap penalty.',
    corroboration_rule: 'Over-relying on a single document or treating forensic reports/MRLs as conclusive proof triggers a 10-pt judgement penalty.',
    evidence_request_policy: 'Use "Request Additional Evidence" to unlock missing statutory/third-party records before finalising sufficiency.',
  };

  return {
    case_id: tpl.case_id,
    case_number: tpl.case_number,
    level: 'CA_FINAL',
    random_seed: seed,
    case_hint_title: `${tpl.judgement_theme}`,
    judgement_theme: tpl.judgement_theme,
    allow_additional_evidence: tpl.allow_additional_evidence,
    company_profile: companyProfile,
    group_structure: groupStructure,
    financial_statements: statements,
    financial_information: financialInfo,
    bills_issued: issued,
    bills_received: received,
    testimonies,
    other_evidence: otherEvidence,
    player_visible_evidence: playerVisibleEvidence,
    target_options: targetOptions,
    red_flag_choices: redFlagChoices,
    fraud_hypothesis_choices: fraudHypothesisChoices,
    legal_conclusion_choices: legalConclusionChoices,
    hidden_answer_key: hiddenAnswerKey,
    scoring_rules: scoringRules,
  };
}

export function buildCaFinalRedactedPlayerJson(pack: CaFinalAuditEvidenceCasePack) {
  return {
    case_id: pack.case_id,
    level: pack.level,
    random_seed: pack.random_seed,
    company_profile: pack.company_profile,
    group_structure: pack.group_structure,
    financial_statements: pack.financial_statements,
    financial_information: pack.financial_information,
    bills_issued: pack.bills_issued.map(({ _meta: _ignored, ...rest }) => rest),
    bills_received: pack.bills_received.map(({ _meta: _ignored, ...rest }) => rest),
    testimonies: pack.testimonies.map(({ reliability_flag: _r, stance: _s, ...rest }) => rest),
    other_evidence: pack.other_evidence
      .filter((e) => !e.requires_request)
      .map(({ _role: _ignored, ...rest }) => rest),
    player_visible_evidence: pack.player_visible_evidence.filter((e) => !e.requires_request),
    scoring_rules: pack.scoring_rules,
  };
}

export function verifyCaFinalCaseQuality(pack: CaFinalAuditEvidenceCasePack): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  if (pack.bills_issued.length < 50) errors.push(`Issued bills ${pack.bills_issued.length} < 50`);
  if (pack.bills_received.length < 50) errors.push(`Received bills ${pack.bills_received.length} < 50`);
  if (pack.bills_issued.length + pack.bills_received.length < 100) errors.push('Total bills < 100');
  if (!pack.financial_statements.balance_sheet.balanced) errors.push('Balance sheet unbalanced');
  if (!pack.financial_statements.trial_balance.balanced) errors.push('Trial balance unbalanced');
  if (!pack.financial_statements.cash_flow_statement.reconciled) errors.push('Cash flow unreconciled');
  if (!pack.financial_information.sales_register.reconciles_to_issued_bills) errors.push('Sales register mismatch');
  if (!pack.financial_information.purchase_register.reconciles_to_received_bills) errors.push('Purchase register mismatch');
  if (pack.testimonies.length < 10 || pack.testimonies.length > 14) errors.push(`Testimonies ${pack.testimonies.length} outside 10–14`);
  const witnessDistractors = pack.testimonies.filter((t) => t.stance === 'DISTRACTOR').length;
  if (witnessDistractors < 3) errors.push(`Witness distractors ${witnessDistractors} < 3`);
  if (pack.hidden_answer_key.distractors.length < 25) errors.push(`Distractors ${pack.hidden_answer_key.distractors.length} < 25`);

  const playerJsonStr = JSON.stringify(buildCaFinalRedactedPlayerJson(pack));
  if (playerJsonStr.includes('')) errors.push('Player JSON contains');
  if (playerJsonStr.includes('hidden_answer_key')) errors.push('Player JSON leaked hidden_answer_key');

  return { ok: errors.length === 0, errors };
}

export function getLastCaFinalCaseId(): string | undefined {
  try {
    return typeof window !== 'undefined'
      ? window.localStorage.getItem(LAST_CA_FINAL_CASE_STORAGE_KEY) || undefined
      : undefined;
  } catch {
    return undefined;
  }
}

export function saveLastCaFinalCaseId(caseId: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LAST_CA_FINAL_CASE_STORAGE_KEY, caseId);
    }
  } catch {
    // ignore storage errors
  }
}
