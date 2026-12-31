import type {
  AuditEvidenceCasePack,
  BillRecord,
  CaseTemplate,
  CompanyProfile,
  DirectorInfo,
  ExpectedRelation,
  FinancialInformation,
  FinancialStatements,
  HiddenAnswerKey,
  KeyLedger,
  LedgerEntry,
  OtherEvidenceItem,
  PlayerVisibleEvidence,
  RelationTargetOption,
  ScoringRules,
  TestimonyRecord,
  TrialBalanceRow,
} from '../../../types/corp/auditEvidence';
import { CASE_LIBRARY_PART_1 } from './caseLibraryPart1';
import { CASE_LIBRARY_PART_2 } from './caseLibraryPart2';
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
  generateSeedString,
  makeCin,
  makeGstin,
  makePan,
  roundRupee,
  type SeededRng,
} from './seedUtils';

export const CASE_LIBRARY: CaseTemplate[] = [
  ...CASE_LIBRARY_PART_1,
  ...CASE_LIBRARY_PART_2,
];

export const LAST_CASE_STORAGE_KEY = 'audit_evidence_last_case_id_v1';

export interface GenerateCaseOptions {
  seed?: string;
  forceCaseId?: string;
  excludeCaseId?: string;
}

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

function makeEwayBill(rng: SeededRng, yearShort: string): string {
  const num = `${yearShort}${rng.int(1000000000, 9999999999)}`.slice(0, 12);
  return num;
}

function buildCompanyProfile(
  rng: SeededRng,
  tpl: CaseTemplate,
  turnover: number,
  priorTurnover: number,
  usedNames: Set<string>,
): CompanyProfile {
  const loc = rng.pick(INDIAN_STATES);
  const city = rng.pick(loc.cities);
  const prefix = rng.pick(COMPANY_PREFIXES);
  const industryToken = tpl.industry.split(/[&\s]/)[0] || 'Industries';
  const name = `${prefix} ${industryToken} Private Limited`;
  const incYear = rng.int(2011, 2021);
  const pan = makePan(rng, 'C', prefix[0] ?? 'N');
  const gstin = makeGstin(rng, loc.code, pan);
  const cin = makeCin(rng, loc.cinCode, incYear, false);

  const paidUp = roundRupee(rng.int(15, 80) * 10_00_000); // ₹1.5 Cr – ₹8 Cr
  const authorised = paidUp * rng.pick([2, 3]);

  const directors: DirectorInfo[] = [
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Managing Director',
      appointedOn: formatDateISO(incYear, rng.int(1, 12), rng.int(1, 28)),
    },
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Whole-Time Director (Finance)',
      appointedOn: formatDateISO(incYear + rng.int(0, 2), rng.int(1, 12), rng.int(1, 28)),
    },
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Non-Executive Director',
      appointedOn: formatDateISO(incYear + rng.int(1, 3), rng.int(1, 12), rng.int(1, 28)),
    },
    {
      name: makeFullName(rng, usedNames),
      din: String(rng.int(10000, 99999)).padStart(7, '0'),
      designation: 'Independent Director',
      appointedOn: formatDateISO(Math.min(2024, incYear + rng.int(2, 4)), rng.int(1, 12), rng.int(1, 28)),
      isIndependent: true,
    },
  ];

  const firm = rng.pick(AUDITOR_FIRMS);
  const partner = makeFullName(rng, usedNames);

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
    auditors: {
      firm_name: firm,
      frn: `${rng.int(100000, 199999)}W`,
      engagement_partner: partner,
      membership_no: String(rng.int(110000, 299999)),
      appointed_fy: `FY ${Math.max(2021, 2025 - rng.int(0, 3))}-${String(Math.max(2022, 2026 - rng.int(0, 3))).slice(2)}`,
    },
    financial_year: 'FY 2025-26',
    audit_anchor_date: '2026-12-27',
    turnover,
    prior_year_turnover: priorTurnover,
    employee_count: rng.int(65, 340),
  };
}

function buildBills(
  rng: SeededRng,
  tpl: CaseTemplate,
  company: CompanyProfile,
  usedParties: Set<string>,
): { billsIssued: BillRecord[]; billsReceived: BillRecord[] } {
  const customers = Array.from({ length: 14 }, () => ({
    name: makePartyName(rng, CUSTOMER_PREFIXES, CUSTOMER_SUFFIXES, usedParties),
    state: rng.pick(INDIAN_STATES),
  })).map((c) => {
    const pan = makePan(rng, 'C', c.name[0] ?? 'A');
    return { ...c, gstin: makeGstin(rng, c.state.code, pan) };
  });

  const vendors = Array.from({ length: 14 }, () => ({
    name: makePartyName(rng, VENDOR_PREFIXES, VENDOR_SUFFIXES, usedParties),
    state: rng.pick(INDIAN_STATES),
  })).map((v) => {
    const pan = makePan(rng, 'C', v.name[0] ?? 'V');
    return { ...v, gstin: makeGstin(rng, v.state.code, pan) };
  });

  const invoicePrefix = company.name.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
  const billsIssued: BillRecord[] = [];
  const billsReceived: BillRecord[] = [];

  const issuedCount = 52;
  const receivedCount = 52;

  for (let i = 1; i <= issuedCount; i++) {
    // Spread across FY 2025-26 (Apr 2025 – Mar 2026), weighted slightly toward Q4
    const monthOffset = i > 42 ? rng.int(9, 11) : rng.int(0, 11);
    const calYear = monthOffset < 9 ? 2025 : 2026;
    const calMonth = monthOffset < 9 ? monthOffset + 4 : monthOffset - 8;
    const date = formatDateISO(calYear, calMonth, rng.int(2, 28));
    const cust = rng.pick(customers);

    const isCore = i <= 4;
    const isDistractor = i > 46;
    const baseTaxable = isCore
      ? rng.int(6500, 14500) * 100
      : isDistractor
        ? rng.int(120, 480) * 100
        : rng.int(1200, 6200) * 100;

    // For C04 (GST mismatch), make 3 core bills have 0% billed GST despite standard HSN
    const appliedGstRate =
      tpl.case_id === 'C04' && isCore && i <= 3 ? 0 : tpl.gst_rate_sales;
    const gst = roundRupee((baseTaxable * appliedGstRate) / 100);
    const total = baseTaxable + gst;

    const paymentRoll = rng.next();
    let payment_status: BillRecord['payment_status'] = 'PAID';
    let paid_amount = total;
    if (isCore && (tpl.anomaly_type === 'revenue_inflation' || tpl.case_id === 'C25' || tpl.case_id === 'C06')) {
      payment_status = 'UNPAID';
      paid_amount = 0;
    } else if (paymentRoll > 0.78) {
      payment_status = 'UNPAID';
      paid_amount = 0;
    } else if (paymentRoll > 0.62) {
      payment_status = 'PARTIALLY_PAID';
      paid_amount = roundRupee(total * rng.float(0.35, 0.75));
    }

    const needsEway = tpl.is_goods_sales && baseTaxable > 50000;
    let eway: string | null = needsEway ? makeEwayBill(rng, String(calYear).slice(2)) : null;
    if (tpl.case_id === 'C35' && isCore && i <= 3) {
      eway = i === 1 ? null : `${makeEwayBill(rng, String(calYear).slice(2))} (CANCELLED)`;
    }

    billsIssued.push({
      bill_id: `SI-${String(i).padStart(3, '0')}`,
      bill_type: 'ISSUED',
      date,
      party_name: cust.name,
      gstin: cust.gstin,
      invoice_number: `${invoicePrefix}/25-26/${String(1000 + i * 7 + rng.int(1, 5))}`,
      hsn_sac: tpl.hsn_sales,
      description: isDistractor
        ? `Ancillary Scrap / Misc Service (${tpl.sales_desc})`
        : tpl.sales_desc,
      taxable_value: baseTaxable,
      gst_rate: appliedGstRate,
      gst,
      total,
      payment_status,
      paid_amount,
      eway_bill_number: eway,
      ledger_posting: tpl.case_id === 'C40' && isCore ? 'Related-Party Sales' : 'Domestic/Export Sales',
      is_goods: tpl.is_goods_sales,
      _meta: {
        tag: isCore ? 'core' : isDistractor ? 'distractor' : 'routine',
      },
    });
  }

  for (let i = 1; i <= receivedCount; i++) {
    const monthOffset = i > 42 ? rng.int(9, 11) : rng.int(0, 11);
    const calYear = monthOffset < 9 ? 2025 : 2026;
    const calMonth = monthOffset < 9 ? monthOffset + 4 : monthOffset - 8;
    const date = formatDateISO(calYear, calMonth, rng.int(2, 28));
    const vend = rng.pick(vendors);

    const isCore = i <= 4;
    const isDistractor = i > 46;
    const baseTaxable = isCore
      ? rng.int(2800, 6800) * 100
      : isDistractor
        ? rng.int(90, 420) * 100
        : rng.int(650, 3100) * 100;

    const appliedGstRate = tpl.gst_rate_purchase;
    const gst = roundRupee((baseTaxable * appliedGstRate) / 100);
    const total = baseTaxable + gst;

    const paymentRoll = rng.next();
    let payment_status: BillRecord['payment_status'] = 'PAID';
    let paid_amount = total;
    if (isCore && (tpl.case_id === 'C26' || tpl.case_id === 'C34')) {
      payment_status = 'UNPAID';
      paid_amount = 0;
    } else if (paymentRoll > 0.76) {
      payment_status = 'UNPAID';
      paid_amount = 0;
    } else if (paymentRoll > 0.58) {
      payment_status = 'PARTIALLY_PAID';
      paid_amount = roundRupee(total * rng.float(0.3, 0.7));
    }

    const needsEway = tpl.is_goods_purchase && baseTaxable > 50000;
    const eway = needsEway ? makeEwayBill(rng, String(calYear).slice(2)) : null;

    billsReceived.push({
      bill_id: `PI-${String(i).padStart(3, '0')}`,
      bill_type: 'RECEIVED',
      date,
      party_name: vend.name,
      gstin: vend.gstin,
      invoice_number: `V${rng.int(100, 999)}/25-26/${String(200 + i * 11)}`,
      hsn_sac: tpl.hsn_purchase,
      description: isDistractor ? 'Office Consumables & General Maintenance' : tpl.purchase_desc,
      taxable_value: baseTaxable,
      gst_rate: appliedGstRate,
      gst,
      total,
      payment_status,
      paid_amount,
      eway_bill_number: eway,
      ledger_posting: isDistractor ? 'Administrative & Office Expenses' : tpl.primary_expense_ledger,
      is_goods: tpl.is_goods_purchase,
      _meta: {
        tag: isCore ? 'core' : isDistractor ? 'distractor' : 'routine',
      },
    });
  }

  return { billsIssued, billsReceived };
}

function buildStatementsAndRegisters(
  rng: SeededRng,
  tpl: CaseTemplate,
  company: CompanyProfile,
  billsIssued: BillRecord[],
  billsReceived: BillRecord[],
  aGrowthPct: number,
  bGrowthPct: number,
): {
  financial_statements: FinancialStatements;
  financial_information: FinancialInformation;
} {
  // Exact bill totals
  const salesTaxable = billsIssued.reduce((s, b) => s + b.taxable_value, 0);
  const salesGst = billsIssued.reduce((s, b) => s + b.gst, 0);
  const salesTotal = billsIssued.reduce((s, b) => s + b.total, 0);
  const salesCollected = billsIssued.reduce((s, b) => s + b.paid_amount, 0);
  const tradeReceivables = salesTotal - salesCollected;

  const purchTaxable = billsReceived.reduce((s, b) => s + b.taxable_value, 0);
  const purchGst = billsReceived.reduce((s, b) => s + b.gst, 0);
  const purchTotal = billsReceived.reduce((s, b) => s + b.total, 0);
  const purchPaid = billsReceived.reduce((s, b) => s + b.paid_amount, 0);
  const tradePayables = purchTotal - purchPaid;

  // Derived operational items so double-entry TB & BS balance to exact ₹0 difference
  const otherIncome = roundRupee(rng.int(2, 9) * 100000);
  const employeeBenefits = roundRupee(salesTaxable * rng.float(0.16, 0.24));
  const depreciation = roundRupee(rng.int(12, 28) * 100000);
  const financeCost = roundRupee(rng.int(6, 15) * 100000);
  const adminOtherExp = roundRupee(salesTaxable * rng.float(0.08, 0.13));

  const totalRevenue = salesTaxable + otherIncome;
  const totalExpenses = purchTaxable + employeeBenefits + depreciation + financeCost + adminOtherExp;
  const pbt = totalRevenue - totalExpenses;
  const taxExpense = pbt > 0 ? roundRupee(pbt * 0.25168) : 0; // Sec. 115BAA / IT Act 2025 eq.
  const pat = pbt - taxExpense;

  // Balance Sheet structure (exact accounting equation via cash plug inside double-entry)
  const shareCapital = company.paid_up_capital;
  const openingReserves = roundRupee(rng.int(45, 160) * 100000);
  const closingReserves = openingReserves + pat;
  const longTermBorrowings = roundRupee(rng.int(40, 120) * 100000);
  const taxPayable = taxExpense;
  const gstNetPayable = Math.max(0, salesGst - purchGst);
  const gstItcAsset = Math.max(0, purchGst - salesGst);
  const statutoryPayables = roundRupee(employeeBenefits * 0.08); // PF/ESI/TDS payable

  const openingPpeGross = roundRupee(rng.int(120, 260) * 100000);
  const ppeAdditions = roundRupee(rng.int(10, 35) * 100000);
  const openingAccDep = roundRupee(openingPpeGross * 0.28);
  const closingAccDep = openingAccDep + depreciation;
  const netPpe = openingPpeGross + ppeAdditions - closingAccDep;
  const inventoryClosing = roundRupee(purchTaxable * rng.float(0.18, 0.30));
  const otherNonCurrentAssets = roundRupee(rng.int(8, 22) * 100000); // security deposits etc.

  const totalEquityAndLiabilities =
    shareCapital +
    closingReserves +
    longTermBorrowings +
    tradePayables +
    gstNetPayable +
    taxPayable +
    statutoryPayables;

  const nonCashAssets =
    netPpe +
    otherNonCurrentAssets +
    inventoryClosing +
    tradeReceivables +
    gstItcAsset;

  // Derive exact Cash & Bank balance from BS equation so Assets === Equity + Liabilities
  let cashAndBank = totalEquityAndLiabilities - nonCashAssets;
  let adjustedLongTermBorrowings = longTermBorrowings;
  if (cashAndBank < 1200000) {
    const topUp = 2500000 - cashAndBank;
    adjustedLongTermBorrowings += topUp;
    cashAndBank += topUp;
  }

  const finalTotalEquityAndLiab =
    shareCapital +
    closingReserves +
    adjustedLongTermBorrowings +
    tradePayables +
    gstNetPayable +
    taxPayable +
    statutoryPayables;
  const finalTotalAssets = nonCashAssets + cashAndBank;

  // Cash Flow Statement derived to reconcile exactly
  const openingInventory = roundRupee(inventoryClosing * rng.float(0.84, 0.96));
  const deltaInventory = inventoryClosing - openingInventory;
  const openingReceivables = roundRupee(tradeReceivables * rng.float(0.62, 0.85));
  const deltaReceivables = tradeReceivables - openingReceivables;
  const openingPayables = roundRupee(tradePayables * rng.float(0.75, 0.95));
  const deltaPayables = tradePayables - openingPayables;

  const operatingCash =
    pat +
    depreciation +
    taxExpense -
    deltaInventory -
    deltaReceivables +
    deltaPayables +
    gstNetPayable -
    gstItcAsset +
    statutoryPayables;
  const investingCash = -ppeAdditions;
  const financingCash = roundRupee(rng.int(-5, 18) * 100000);
  const netChangeInCash = operatingCash + investingCash + financingCash;
  const openingCash = cashAndBank - netChangeInCash;
  const closingCash = openingCash + netChangeInCash;

  // Prior year comparatives (for analytical pattern)
  const priorRevenue = Math.max(
    1000000,
    roundRupee(salesTaxable / (1 + Math.max(-0.5, aGrowthPct / 100))),
  );
  const priorPurch = Math.max(
    500000,
    roundRupee(purchTaxable / (1 + Math.max(-0.5, bGrowthPct / 100))),
  );
  const priorOtherInc = roundRupee(otherIncome * 0.9);
  const priorTotalRev = priorRevenue + priorOtherInc;
  const priorEmp = roundRupee(employeeBenefits * 0.94);
  const priorDep = roundRupee(depreciation * 0.98);
  const priorFin = roundRupee(financeCost * 0.96);
  const priorAdmin = roundRupee(adminOtherExp * 0.93);
  const priorTotalExp = priorPurch + priorEmp + priorDep + priorFin + priorAdmin;
  const priorPbt = priorTotalRev - priorTotalExp;
  const priorTax = priorPbt > 0 ? roundRupee(priorPbt * 0.25168) : 0;
  const priorPat = priorPbt - priorTax;
  const priorTotalEqLiab = roundRupee(finalTotalEquityAndLiab * 0.89);

  // Double-entry Trial Balance rows matching EXACTLY BS + P&L (where reserves = opening + P&L)
  const tbRows: TrialBalanceRow[] = [
    { account_code: '1010', account_name: 'Property, Plant & Equipment (Net)', category: 'Asset', debit: netPpe, credit: 0 },
    { account_code: '1020', account_name: 'Other Non-Current Assets & Deposits', category: 'Asset', debit: otherNonCurrentAssets, credit: 0 },
    { account_code: '1110', account_name: 'Inventories', category: 'Asset', debit: inventoryClosing, credit: 0 },
    { account_code: '1120', account_name: 'Trade Receivables (Debtors)', category: 'Asset', debit: tradeReceivables, credit: 0 },
    { account_code: '1130', account_name: 'Cash & Bank Balances', category: 'Asset', debit: cashAndBank, credit: 0 },
    ...(gstItcAsset > 0
      ? [{ account_code: '1140', account_name: 'GST Input Tax Credit Receivable', category: 'Asset' as const, debit: gstItcAsset, credit: 0 }]
      : []),
    { account_code: '2010', account_name: 'Equity Share Capital', category: 'Equity', debit: 0, credit: shareCapital },
    { account_code: '2020', account_name: 'Opening Reserves & Surplus', category: 'Equity', debit: 0, credit: openingReserves },
    { account_code: '2110', account_name: 'Long-Term Borrowings', category: 'Liability', debit: 0, credit: adjustedLongTermBorrowings },
    { account_code: '2210', account_name: 'Trade Payables (Creditors)', category: 'Liability', debit: 0, credit: tradePayables },
    ...(gstNetPayable > 0
      ? [{ account_code: '2220', account_name: 'Net GST Output Liability', category: 'Liability' as const, debit: 0, credit: gstNetPayable }]
      : []),
    { account_code: '2230', account_name: 'Income-Tax Provision Payable', category: 'Liability', debit: 0, credit: taxPayable },
    { account_code: '2240', account_name: 'Statutory Dues Payable (PF/ESI/TDS)', category: 'Liability', debit: 0, credit: statutoryPayables },
    { account_code: '4010', account_name: 'Revenue from Operations (Sales)', category: 'Income', debit: 0, credit: salesTaxable },
    { account_code: '4020', account_name: 'Other Income', category: 'Income', debit: 0, credit: otherIncome },
    { account_code: '5010', account_name: tpl.primary_expense_ledger, category: 'Expense', debit: purchTaxable, credit: 0 },
    { account_code: '5020', account_name: 'Employee Benefits Expense', category: 'Expense', debit: employeeBenefits, credit: 0 },
    { account_code: '5030', account_name: 'Depreciation & Amortisation', category: 'Expense', debit: depreciation, credit: 0 },
    { account_code: '5040', account_name: 'Finance Costs', category: 'Expense', debit: financeCost, credit: 0 },
    { account_code: '5050', account_name: 'Administrative & Other Expenses', category: 'Expense', debit: adminOtherExp, credit: 0 },
    { account_code: '5060', account_name: 'Current Tax Expense', category: 'Expense', debit: taxExpense, credit: 0 },
  ];

  const tbDebit = tbRows.reduce((s, r) => s + r.debit, 0);
  const tbCredit = tbRows.reduce((s, r) => s + r.credit, 0);

  // Key ledgers reconciling directly to bills
  const buildSalesLedger = (): KeyLedger => {
    let bal = 0;
    const entries: LedgerEntry[] = billsIssued.slice(0, 10).map((b) => {
      bal += b.taxable_value;
      return {
        date: b.date,
        voucher_no: b.invoice_number,
        particulars: `${b.party_name} (${b.bill_id})`,
        debit: 0,
        credit: b.taxable_value,
        balance: bal,
        ref_id: b.bill_id,
      };
    });
    const remaining = salesTaxable - bal;
    entries.push({
      date: '2026-03-31',
      voucher_no: 'SUM-SI',
      particulars: `Aggregate of remaining ${billsIssued.length - 10} issued bills`,
      debit: 0,
      credit: remaining,
      balance: salesTaxable,
    });
    return {
      account_code: '4010',
      account_name: 'Revenue from Operations (Sales)',
      opening_balance: 0,
      opening_type: 'Cr',
      entries,
      closing_balance: salesTaxable,
      closing_type: 'Cr',
    };
  };

  const buildPurchaseLedger = (): KeyLedger => {
    let bal = 0;
    const entries: LedgerEntry[] = billsReceived.slice(0, 10).map((b) => {
      bal += b.taxable_value;
      return {
        date: b.date,
        voucher_no: b.invoice_number,
        particulars: `${b.party_name} (${b.bill_id})`,
        debit: b.taxable_value,
        credit: 0,
        balance: bal,
        ref_id: b.bill_id,
      };
    });
    const remaining = purchTaxable - bal;
    entries.push({
      date: '2026-03-31',
      voucher_no: 'SUM-PI',
      particulars: `Aggregate of remaining ${billsReceived.length - 10} received bills`,
      debit: remaining,
      credit: 0,
      balance: purchTaxable,
    });
    return {
      account_code: '5010',
      account_name: tpl.primary_expense_ledger,
      opening_balance: 0,
      opening_type: 'Dr',
      entries,
      closing_balance: purchTaxable,
      closing_type: 'Dr',
    };
  };

  const buildDebtorsLedger = (): KeyLedger => {
    const entries = [
      {
        date: '2025-04-01',
        voucher_no: 'OPN',
        particulars: 'Opening Trade Receivables b/f',
        debit: 0,
        credit: 0,
        balance: 0,
      },
      {
        date: '2026-03-31',
        voucher_no: 'SR-FY26',
        particulars: 'Gross Sales Invoices incl. GST (52 bills)',
        debit: salesTotal,
        credit: 0,
        balance: salesTotal,
      },
      {
        date: '2026-03-31',
        voucher_no: 'RCPT-FY26',
        particulars: 'Customer Collections Cleared',
        debit: 0,
        credit: salesCollected,
        balance: tradeReceivables,
      },
    ];
    return {
      account_code: '1120',
      account_name: 'Trade Receivables (Control Account)',
      opening_balance: 0,
      opening_type: 'Dr',
      entries,
      closing_balance: tradeReceivables,
      closing_type: 'Dr',
    };
  };

  const buildCreditorsLedger = (): KeyLedger => {
    const entries = [
      {
        date: '2026-03-31',
        voucher_no: 'PR-FY26',
        particulars: 'Gross Vendor Invoices incl. GST (52 bills)',
        debit: 0,
        credit: purchTotal,
        balance: purchTotal,
      },
      {
        date: '2026-03-31',
        voucher_no: 'PMT-FY26',
        particulars: 'Vendor Payments Released',
        debit: purchPaid,
        credit: 0,
        balance: tradePayables,
      },
    ];
    return {
      account_code: '2210',
      account_name: 'Trade Payables (Control Account)',
      opening_balance: 0,
      opening_type: 'Cr',
      entries,
      closing_balance: tradePayables,
      closing_type: 'Cr',
    };
  };

  const financial_statements: FinancialStatements = {
    currency: 'INR',
    financial_year: 'FY 2025-26',
    prior_year: 'FY 2024-25',
    balance_sheet: {
      equity_and_liabilities: [
        { code: 'E1', label: 'Equity Share Capital', current_year: shareCapital, prior_year: shareCapital, note_ref: 'Note 1' },
        { code: 'E2', label: 'Reserves & Surplus', current_year: closingReserves, prior_year: openingReserves, note_ref: 'Note 2' },
        { code: 'L1', label: 'Long-Term Borrowings', current_year: adjustedLongTermBorrowings, prior_year: roundRupee(adjustedLongTermBorrowings * 0.85), note_ref: 'Note 3' },
        { code: 'L2', label: 'Trade Payables (Creditors)', current_year: tradePayables, prior_year: openingPayables, note_ref: 'Note 4' },
        ...(gstNetPayable > 0
          ? [{ code: 'L3', label: 'GST Output Liability (Net)', current_year: gstNetPayable, prior_year: roundRupee(gstNetPayable * 0.8), note_ref: 'Note 5' }]
          : []),
        { code: 'L4', label: 'Current Tax Provision Payable', current_year: taxPayable, prior_year: priorTax, note_ref: 'Note 5' },
        { code: 'L5', label: 'Statutory Dues Payable (PF/ESI/TDS)', current_year: statutoryPayables, prior_year: roundRupee(statutoryPayables * 0.9), note_ref: 'Note 5' },
      ],
      assets: [
        { code: 'A1', label: 'Property, Plant & Equipment (Net Block)', current_year: netPpe, prior_year: openingPpeGross - openingAccDep, note_ref: 'Note 6' },
        { code: 'A2', label: 'Other Non-Current Assets & Security Deposits', current_year: otherNonCurrentAssets, prior_year: roundRupee(otherNonCurrentAssets * 0.92), note_ref: 'Note 7' },
        { code: 'A3', label: 'Inventories', current_year: inventoryClosing, prior_year: openingInventory, note_ref: 'Note 8' },
        { code: 'A4', label: 'Trade Receivables (Debtors)', current_year: tradeReceivables, prior_year: openingReceivables, note_ref: 'Note 9' },
        ...(gstItcAsset > 0
          ? [{ code: 'A5', label: 'GST Input Tax Credit Receivable', current_year: gstItcAsset, prior_year: 0, note_ref: 'Note 5' }]
          : []),
        { code: 'A6', label: 'Cash & Bank Balances', current_year: cashAndBank, prior_year: openingCash, note_ref: 'Note 10' },
      ],
      total_equity_and_liabilities: finalTotalEquityAndLiab,
      total_assets: finalTotalAssets,
      prior_total_equity_and_liabilities: priorTotalEqLiab,
      prior_total_assets: priorTotalEqLiab,
      balanced: finalTotalEquityAndLiab === finalTotalAssets,
    },
    statement_of_profit_and_loss: {
      revenue: [
        { code: 'R1', label: 'Revenue from Operations (52 Issued Bills)', current_year: salesTaxable, prior_year: priorRevenue, note_ref: 'Note 11' },
        { code: 'R2', label: 'Other Income', current_year: otherIncome, prior_year: priorOtherInc, note_ref: 'Note 12' },
      ],
      expenses: [
        { code: 'X1', label: `${tpl.primary_expense_ledger} (52 Received Bills)`, current_year: purchTaxable, prior_year: priorPurch, note_ref: 'Note 13' },
        { code: 'X2', label: 'Employee Benefits Expense', current_year: employeeBenefits, prior_year: priorEmp, note_ref: 'Note 14' },
        { code: 'X3', label: 'Depreciation & Amortisation Expense', current_year: depreciation, prior_year: priorDep, note_ref: 'Note 6' },
        { code: 'X4', label: 'Finance Costs', current_year: financeCost, prior_year: priorFin, note_ref: 'Note 15' },
        { code: 'X5', label: 'Administrative & Other Expenses', current_year: adminOtherExp, prior_year: priorAdmin, note_ref: 'Note 16' },
      ],
      total_revenue: totalRevenue,
      total_expenses: totalExpenses,
      profit_before_tax: pbt,
      tax_expense: taxExpense,
      profit_after_tax: pat,
      prior_total_revenue: priorTotalRev,
      prior_total_expenses: priorTotalExp,
      prior_profit_after_tax: priorPat,
    },
    cash_flow_statement: {
      operating_activities: [
        { code: 'CF1', label: 'Profit After Tax', current_year: pat, prior_year: priorPat },
        { code: 'CF2', label: 'Add: Depreciation & Amortisation', current_year: depreciation, prior_year: priorDep },
        { code: 'CF3', label: 'Add: Current Tax Provision (Unpaid)', current_year: taxExpense, prior_year: priorTax },
        { code: 'CF4', label: 'Working Capital: Change in Inventories', current_year: -deltaInventory, prior_year: roundRupee(-deltaInventory * 0.5) },
        { code: 'CF5', label: 'Working Capital: Change in Trade Receivables', current_year: -deltaReceivables, prior_year: roundRupee(-deltaReceivables * 0.5) },
        { code: 'CF6', label: 'Working Capital: Change in Trade Payables & Statutory Dues', current_year: deltaPayables + gstNetPayable - gstItcAsset + statutoryPayables, prior_year: roundRupee(deltaPayables * 0.4) },
      ],
      investing_activities: [
        { code: 'CF7', label: 'Purchase of Property, Plant & Equipment', current_year: -ppeAdditions, prior_year: roundRupee(-ppeAdditions * 0.6) },
      ],
      financing_activities: [
        { code: 'CF8', label: 'Net Movement in Borrowings & Working Capital Lines', current_year: financingCash, prior_year: roundRupee(financingCash * 0.5) },
      ],
      net_cash_from_operating: operatingCash,
      net_cash_from_investing: investingCash,
      net_cash_from_financing: financingCash,
      net_change_in_cash: netChangeInCash,
      opening_cash: openingCash,
      closing_cash: closingCash,
      reconciled: openingCash + netChangeInCash === closingCash && closingCash === cashAndBank,
    },
    notes_to_accounts: [
      { note_no: 'Note 1', title: 'Share Capital', details: `Authorised capital ₹${(company.authorised_capital / 100000).toFixed(2)} L; issued, subscribed & paid-up ₹${(shareCapital / 100000).toFixed(2)} L equity shares of ₹10 each.` },
      { note_no: 'Note 2', title: 'Reserves & Surplus', details: `Opening retained earnings ₹${(openingReserves / 100000).toFixed(2)} L + PAT FY 2025-26 ₹${(pat / 100000).toFixed(2)} L = closing ₹${(closingReserves / 100000).toFixed(2)} L.` },
      { note_no: 'Note 6', title: 'Property, Plant & Equipment', details: `Opening gross block ₹${(openingPpeGross / 100000).toFixed(2)} L, additions ₹${(ppeAdditions / 100000).toFixed(2)} L, accumulated depreciation ₹${(closingAccDep / 100000).toFixed(2)} L.` },
      { note_no: 'Note 11', title: 'Revenue Recognition', details: `Revenue from operations comprises 52 issued invoices reconciling strictly to the Sales Register (taxable value ₹${salesTaxable.toLocaleString('en-IN')}).` },
      { note_no: 'Note 17', title: 'Related-Party & Statutory Disclosures', details: 'Compiled under AS 18 / Ind AS 24 and Schedule III of the Companies Act, 2013 as amended up to 27 December 2026.' },
    ],
    trial_balance: {
      rows: tbRows,
      total_debit: tbDebit,
      total_credit: tbCredit,
      balanced: tbDebit === tbCredit,
    },
    key_ledgers: [
      buildSalesLedger(),
      buildPurchaseLedger(),
      buildDebtorsLedger(),
      buildCreditorsLedger(),
    ],
  };

  // Build bank statement tied to opening/closing cash
  const bankName = rng.pick(BANK_NAMES);
  const bankAcctNo = String(rng.int(10000000000, 99999999999));
  let running = openingCash;
  const bankTx = [
    { date: '2025-04-02', ref_no: 'OPN-BAL', narration: 'Opening Balance Carried Forward', withdrawal: 0, deposit: 0, balance: running },
    { date: '2025-06-30', ref_no: 'COL-Q1', narration: 'Customer Receipts (Q1 NEFT/POS)', withdrawal: 0, deposit: roundRupee(salesCollected * 0.24), balance: (running += roundRupee(salesCollected * 0.24)) },
    { date: '2025-06-30', ref_no: 'VEN-Q1', narration: 'Vendor Payouts (Q1)', withdrawal: roundRupee(purchPaid * 0.25), deposit: 0, balance: (running -= roundRupee(purchPaid * 0.25)) },
    { date: '2025-09-30', ref_no: 'COL-Q2', narration: 'Customer Receipts (Q2 NEFT/POS)', withdrawal: 0, deposit: roundRupee(salesCollected * 0.25), balance: (running += roundRupee(salesCollected * 0.25)) },
    { date: '2025-09-30', ref_no: 'VEN-Q2', narration: 'Vendor Payouts (Q2)', withdrawal: roundRupee(purchPaid * 0.24), deposit: 0, balance: (running -= roundRupee(purchPaid * 0.24)) },
    { date: '2025-12-31', ref_no: 'COL-Q3', narration: 'Customer Receipts (Q3 NEFT/POS)', withdrawal: 0, deposit: roundRupee(salesCollected * 0.26), balance: (running += roundRupee(salesCollected * 0.26)) },
    { date: '2025-12-31', ref_no: 'VEN-Q3', narration: 'Vendor Payouts (Q3)', withdrawal: roundRupee(purchPaid * 0.26), deposit: 0, balance: (running -= roundRupee(purchPaid * 0.26)) },
    { date: '2026-03-31', ref_no: 'COL-Q4', narration: 'Customer Receipts (Q4 Final)', withdrawal: 0, deposit: salesCollected - roundRupee(salesCollected * 0.24) - roundRupee(salesCollected * 0.25) - roundRupee(salesCollected * 0.26), balance: 0 },
  ];
  // Recompute Q4 running & net adjustment to equal exact closing cash
  bankTx[bankTx.length - 1].balance = running + bankTx[bankTx.length - 1].deposit;
  running = bankTx[bankTx.length - 1].balance;
  const remainingVendorOut = purchPaid - roundRupee(purchPaid * 0.25) - roundRupee(purchPaid * 0.24) - roundRupee(purchPaid * 0.26);
  bankTx.push({
    date: '2026-03-31',
    ref_no: 'VEN-Q4',
    narration: 'Vendor Payouts (Q4 Final)',
    withdrawal: remainingVendorOut,
    deposit: 0,
    balance: (running -= remainingVendorOut),
  });
  const otherNet = cashAndBank - running;
  bankTx.push({
    date: '2026-03-31',
    ref_no: 'OPS-NET',
    narration: 'Payroll, Capex, Financing & Operating Cash Flows (Net)',
    withdrawal: otherNet < 0 ? Math.abs(otherNet) : 0,
    deposit: otherNet > 0 ? otherNet : 0,
    balance: cashAndBank,
  });

  // GST returns
  const quarters = ['Q1 (Apr-Jun 2025)', 'Q2 (Jul-Sep 2025)', 'Q3 (Oct-Dec 2025)', 'Q4 (Jan-Mar 2026)'];
  const gstReturns = quarters.map((period, idx) => {
    const share = idx === 3 ? 0.34 : 0.22;
    const g1Taxable = roundRupee(salesTaxable * share);
    const g1Out = roundRupee(salesGst * share);
    const isGstCase = tpl.case_id === 'C04' || tpl.case_id === 'C34';
    const g3bOut = tpl.case_id === 'C04' && idx === 3 ? roundRupee(g1Out * 0.58) : g1Out;
    const g2bItc = roundRupee(purchGst * share);
    const g3bItc = tpl.case_id === 'C34' && idx === 3 ? roundRupee(g2bItc * 1.48) : g2bItc;
    return {
      period,
      gstr1_taxable: g1Taxable,
      gstr1_output_tax: g1Out,
      gstr3b_taxable: g1Taxable,
      gstr3b_output_tax: g3bOut,
      gstr2b_itc: g2bItc,
      gstr3b_itc_claimed: g3bItc,
      variance_note:
        isGstCase && idx === 3
          ? 'Unreconciled variance flagged in Q4 return pending supporting invoices / tax code review.'
          : 'Reconciled within tolerance.',
    };
  });

  // Payroll + PF/ESI/TDS challans
  const months = ['2025-04', '2025-06', '2025-09', '2025-12', '2026-02', '2026-03'];
  const payrollRegister = months.map((m, idx) => {
    const headcount = tpl.case_id === 'C11' || tpl.case_id === 'C12'
      ? company.employee_count + (idx >= 3 ? 32 : 0)
      : company.employee_count;
    const gross = roundRupee((employeeBenefits / 12) * (tpl.case_id === 'C11' && idx >= 3 ? 1.32 : 1));
    const pf = roundRupee(gross * 0.08);
    const esi = roundRupee(gross * 0.0075);
    const tds = roundRupee(gross * 0.06);
    const net = gross - pf - esi - tds;
    return { month: m, headcount, gross_salary: gross, pf_deducted: pf, esi_deducted: esi, tds_deducted: tds, net_pay: net, bank_disbursed: net };
  });

  const challans: FinancialInformation['tds_pf_esi_challans'] = [
    {
      challan_id: 'CHL-TDS-01',
      statute: 'TDS (Income-tax Act, 2025)',
      period: 'Q4 FY 2025-26',
      due_date: '2026-04-30',
      deposit_date: '2026-04-28',
      amount_due: roundRupee(employeeBenefits * 0.015),
      amount_paid: roundRupee(employeeBenefits * 0.015),
      status: 'PAID_ON_TIME',
      reference: `CIN-${rng.int(100000, 999999)}`,
    },
    {
      challan_id: 'CHL-EPF-01',
      statute: 'EPF',
      period: 'March 2026',
      due_date: '2026-04-15',
      deposit_date: tpl.case_id === 'C11' ? null : '2026-04-14',
      amount_due: roundRupee((employeeBenefits / 12) * 0.12),
      amount_paid: tpl.case_id === 'C11' ? roundRupee((employeeBenefits / 12) * 0.06) : roundRupee((employeeBenefits / 12) * 0.12),
      status: tpl.case_id === 'C11' ? 'SHORT_PAID' : 'PAID_ON_TIME',
      reference: `ECR-${rng.int(100000, 999999)}`,
    },
    {
      challan_id: 'CHL-ESI-01',
      statute: 'ESI',
      period: 'March 2026',
      due_date: '2026-04-15',
      deposit_date: tpl.case_id === 'C11' ? null : '2026-04-13',
      amount_due: roundRupee((employeeBenefits / 12) * 0.04),
      amount_paid: tpl.case_id === 'C11' ? 0 : roundRupee((employeeBenefits / 12) * 0.04),
      status: tpl.case_id === 'C11' ? 'UNPAID' : 'PAID_ON_TIME',
      reference: `ESIC-${rng.int(100000, 999999)}`,
    },
  ];

  // Debtor & Creditor Ageing derived directly from tradeReceivables & tradePayables
  const topDebtors = billsIssued
    .filter((b) => b.payment_status !== 'PAID')
    .slice(0, 5);
  const debtorAgeing: FinancialInformation['debtor_ageing'] = topDebtors.map((b, idx) => {
    const due = b.total - b.paid_amount;
    const old = idx < 2 && (tpl.case_id === 'C06' || tpl.case_id === 'C25');
    return {
      party: b.party_name,
      gstin: b.gstin,
      total_due: due,
      b_0_30: old ? 0 : roundRupee(due * 0.5),
      b_31_90: old ? roundRupee(due * 0.25) : roundRupee(due * 0.5),
      b_91_180: old ? roundRupee(due * 0.35) : 0,
      b_over_180: old ? due - roundRupee(due * 0.25) - roundRupee(due * 0.35) : 0,
      confirmation_status:
        tpl.case_id === 'C25' && idx < 2
          ? 'NEGATIVE / UNANSWERED'
          : 'PENDING FOLLOW-UP',
    };
  });

  const topCreditors = billsReceived
    .filter((b) => b.payment_status !== 'PAID')
    .slice(0, 5);
  const creditorAgeing: FinancialInformation['creditor_ageing'] = topCreditors.map((b, idx) => {
    const due = b.total - b.paid_amount;
    return {
      party: b.party_name,
      gstin: b.gstin,
      total_due: due,
      b_0_30: roundRupee(due * 0.6),
      b_31_90: roundRupee(due * 0.4),
      b_91_180: 0,
      b_over_180: 0,
      statement_status:
        tpl.case_id === 'C26' && idx < 2
          ? 'VENDOR STATEMENT HIGHER THAN BOOKS'
          : 'MATCHED',
    };
  });

  const inventoryRecords: FinancialInformation['inventory_records'] = [
    {
      sku: `SKU-${tpl.hsn_sales}-A`,
      item_name: `${tpl.sales_desc} — Prime Line`,
      unit: 'Units',
      opening_qty: 420,
      inward_qty: 1680,
      outward_qty: 1560,
      book_closing_qty: 540,
      physical_qty: tpl.case_id === 'C23' ? 430 : 540,
      unit_cost: Math.max(100, roundRupee((inventoryClosing * 0.65) / 540)),
      book_value: roundRupee(inventoryClosing * 0.65),
      ageing_bucket: '0-90 days',
    },
    {
      sku: `SKU-${tpl.hsn_sales}-B`,
      item_name: `${tpl.sales_desc} — Legacy Series`,
      unit: 'Units',
      opening_qty: 280,
      inward_qty: 40,
      outward_qty: 30,
      book_closing_qty: 290,
      physical_qty: tpl.case_id === 'C23' ? 245 : 290,
      unit_cost: Math.max(100, roundRupee((inventoryClosing * 0.35) / 290)),
      book_value: inventoryClosing - roundRupee(inventoryClosing * 0.65),
      ageing_bucket: tpl.case_id === 'C24' ? '>365 days' : '91-180 days',
    },
  ];

  const far: FinancialInformation['fixed_asset_register'] = [
    {
      asset_id: 'FA-101',
      description: 'Primary Operating Plant & Equipment',
      block: 'Plant & Machinery',
      acquisition_date: '2020-07-15',
      gross_cost: openingPpeGross,
      useful_life_years: tpl.case_id === 'C20' ? 28 : 15,
      depreciation_rate_pct: tpl.case_id === 'C20' ? 3.57 : 6.67,
      accumulated_dep: closingAccDep,
      net_block: openingPpeGross - closingAccDep,
      capitalisation_doc: 'GRN & Commissioning Cert #2020/14',
    },
    {
      asset_id: 'FA-204',
      description: 'FY 2025-26 Additions (Machinery / Setup)',
      block: 'Plant & Machinery',
      acquisition_date: '2026-03-26',
      gross_cost: ppeAdditions,
      useful_life_years: 15,
      depreciation_rate_pct: 6.67,
      accumulated_dep: 0,
      net_block: ppeAdditions,
      capitalisation_doc:
        tpl.case_id === 'C19' ? 'MISSING — No commissioning / CWIP transfer' : 'Handover Memo #2026/08',
    },
  ];

  const financial_information: FinancialInformation = {
    sales_register: {
      total_taxable: salesTaxable,
      total_gst: salesGst,
      total_invoice_value: salesTotal,
      invoice_count: billsIssued.length,
      reconciles_to_issued_bills: true,
      entries: billsIssued.map((b) => ({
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
      total_taxable: purchTaxable,
      total_gst: purchGst,
      total_invoice_value: purchTotal,
      invoice_count: billsReceived.length,
      reconciles_to_received_bills: true,
      entries: billsReceived.map((b) => ({
        date: b.date,
        bill_id: b.bill_id,
        invoice_number: b.invoice_number,
        vendor: b.party_name,
        gstin: b.gstin,
        taxable_value: b.taxable_value,
        gst: b.gst,
        total: b.total,
        itc_claimed: tpl.case_id === 'C34' ? roundRupee(b.gst * 1.15) : b.gst,
        ledger_account: b.ledger_posting,
      })),
    },
    bank_statements: [
      {
        account_name: `${company.name} — Operating Current A/c`,
        bank_name: bankName,
        account_number: bankAcctNo,
        opening_balance: openingCash,
        closing_balance: cashAndBank,
        transactions: bankTx,
      },
    ],
    gst_returns: gstReturns,
    tds_pf_esi_challans: challans,
    payroll_register: payrollRegister,
    inventory_records: inventoryRecords,
    fixed_asset_register: far,
    debtor_ageing: debtorAgeing,
    creditor_ageing: creditorAgeing,
    related_party_register: [
      {
        entry_id: 'MBP4-001',
        party_name: `${company.directors[0].name} (MD Remuneration)`,
        relationship: 'Key Managerial Personnel',
        section_ref: 'Sec. 197 / 188',
        nature_of_tx: 'Managerial Remuneration',
        amount: roundRupee(rng.int(18, 42) * 100000),
        arm_length_basis: 'Board Nomination & Remuneration Approval',
        board_approval_ref: 'BR/2025-26/04',
        disclosed_in_mbp4: true,
      },
      ...(tpl.case_id === 'C16' || tpl.case_id === 'C40'
        ? [
            {
              entry_id: 'MBP4-GAP',
              party_name: `Director-Linked Associate Entity (${tpl.case_id})`,
              relationship: 'Entity controlled by KMP / relative',
              section_ref: 'Sec. 188 / Sec. 189',
              nature_of_tx: tpl.case_id === 'C40' ? 'Below-market bulk sale' : 'Unrecorded vendor payouts',
              amount: roundRupee(billsIssued[0]?.taxable_value ?? 850000),
              arm_length_basis: 'No benchmarking available',
              board_approval_ref: 'MISSING',
              disclosed_in_mbp4: false,
            },
          ]
        : []),
    ],
    board_committee_minutes: [
      {
        meeting_id: 'BM-01',
        body: 'Board of Directors',
        date: '2025-05-14',
        agenda_summary: 'Approval of Annual Budget & FY 2024-25 Financials',
        resolution_no: 'RES/BM/2025/01',
        extract: 'Approved operating budget, statutory auditor coordination, and bank signatory mandate.',
      },
      {
        meeting_id: 'AC-02',
        body: 'Audit Committee',
        date: '2025-11-12',
        agenda_summary: 'Half-Yearly Internal Financial Controls Review',
        resolution_no: 'RES/AC/2025/02',
        extract: 'Committee emphasized timely statutory reconciliations and arm’s-length documentation.',
      },
      {
        meeting_id: 'BM-04',
        body: 'Board of Directors',
        date: '2026-03-19',
        agenda_summary: 'Year-End Closing Readiness & Statutory Filings',
        resolution_no: 'RES/BM/2026/04',
        extract: 'Noted pending year-end external confirmations and upcoming MCA filings (AOC-4 / MGT-7 / DIR-3-KYC-Web).',
      },
    ],
    agreements: [
      {
        agreement_id: 'AGR-001',
        title: 'Master Bank Working-Capital Sanction Letter',
        counterparty: bankName,
        effective_date: '2025-04-01',
        expiry_date: '2026-03-31',
        key_terms: 'Floating interest 9.85% p.a.; quarterly stock statement & minimum DSCR 1.35x covenant.',
        value_limit: adjustedLongTermBorrowings,
        status: 'EXECUTED',
      },
      {
        agreement_id: 'AGR-002',
        title: `Primary Operating Agreement — ${tpl.purchase_desc}`,
        counterparty: billsReceived[0]?.party_name ?? 'Key Vendor',
        effective_date: '2024-04-01',
        expiry_date: '2027-03-31',
        key_terms: 'Standard net-45 payment terms with GST tax invoice and documented support.',
        value_limit: roundRupee(purchTaxable * 0.4),
        status: tpl.case_id === 'C15' || tpl.case_id === 'C31' ? 'MISSING' : 'EXECUTED',
      },
    ],
  };

  return { financial_statements, financial_information };
}

export function generateAuditEvidenceCase(
  options: GenerateCaseOptions = {},
): AuditEvidenceCasePack {
  const seed = options.seed?.trim() || generateSeedString();
  const rng = createRng(seed);

  let selectedTemplate: CaseTemplate | undefined;
  if (options.forceCaseId) {
    selectedTemplate = CASE_LIBRARY.find((c) => c.case_id === options.forceCaseId);
  }
  if (!selectedTemplate) {
    const candidates = options.excludeCaseId
      ? CASE_LIBRARY.filter((c) => c.case_id !== options.excludeCaseId)
      : CASE_LIBRARY;
    selectedTemplate = rng.pick(candidates);
  }
  const tpl = selectedTemplate;

  const usedNames = new Set<string>();
  const usedParties = new Set<string>();

  const aGrowthPct = rng.int(tpl.metric_pattern.a_growth_pct[0], tpl.metric_pattern.a_growth_pct[1]);
  const bGrowthPct = rng.int(tpl.metric_pattern.b_growth_pct[0], tpl.metric_pattern.b_growth_pct[1]);

  // Preliminary turnover placeholder — overwritten cleanly from actual reconciled bills
  const company = buildCompanyProfile(rng, tpl, 1, 1, usedNames);
  const { billsIssued, billsReceived } = buildBills(rng, tpl, company, usedParties);
  const reconciledTurnover = billsIssued.reduce((s, b) => s + b.taxable_value, 0);
  company.turnover = reconciledTurnover;
  company.prior_year_turnover = Math.max(
    1000000,
    roundRupee(reconciledTurnover / (1 + Math.max(-0.5, aGrowthPct / 100))),
  );

  const { financial_statements, financial_information } = buildStatementsAndRegisters(
    rng,
    tpl,
    company,
    billsIssued,
    billsReceived,
    aGrowthPct,
    bGrowthPct,
  );

  // Build 10 Testimonies (within 8–12, shuffled, >=2 distractors)
  const testimonies: TestimonyRecord[] = rng
    .shuffle(tpl.witness_templates)
    .map((wt, idx) => ({
      witness_id: `WIT-${String(idx + 1).padStart(2, '0')}`,
      name: makeFullName(rng, usedNames),
      role: wt.role,
      organisation:
        wt.org_type === 'internal'
          ? company.name
          : wt.org_type === 'vendor'
            ? billsReceived[idx % billsReceived.length]?.party_name ?? 'External Vendor'
            : wt.org_type === 'customer'
              ? billsIssued[idx % billsIssued.length]?.party_name ?? 'Customer Entity'
              : 'Independent Advisory Firm',
      date: formatDateISO(2026, rng.int(4, 11), rng.int(2, 26)),
      statement: wt.statement_template
        .replace('{A_PCT}', `${aGrowthPct >= 0 ? '+' : ''}${aGrowthPct}`)
        .replace('{B_PCT}', `${bGrowthPct >= 0 ? '+' : ''}${bGrowthPct}`),
      reliability_flag: wt.reliability,
      stance: wt.stance,
    }));

  // Build Core + Corroborating + Missing evidence documents
  const coreDocs: OtherEvidenceItem[] = tpl.core_evidence_specs.map((spec, idx) => {
    const id = `EV-${spec.slot}`;
    const amount =
      spec.slot === 'CORE_A'
        ? reconciledTurnover
        : spec.slot === 'CORE_B'
          ? billsReceived.reduce((s, b) => s + b.taxable_value, 0)
          : undefined;
    return {
      evidence_id: id,
      category: spec.category,
      title: spec.title,
      date: formatDateISO(2026, rng.int(3, 12), rng.int(1, 25)),
      source: spec.source_role,
      summary: spec.summary_template
        .replace('{A_PCT}', `${aGrowthPct >= 0 ? '+' : ''}${aGrowthPct}`)
        .replace('{B_PCT}', `${bGrowthPct >= 0 ? '+' : ''}${bGrowthPct}`),
      reference_no: `${tpl.case_id}-${spec.slot}-${rng.int(100, 999)}`,
      amount,
      requires_request: Boolean(spec.requires_request && tpl.allow_additional_evidence),
      _role:
        spec.slot.startsWith('CORE')
          ? 'core'
          : spec.slot.startsWith('CORR')
            ? 'corroborating'
            : 'missing',
    };
  });

  // Add 22 randomised plausible distractor evidence items (exceeds >=20 minimum!)
  const distractorSpecs = rng.pickMany(DISTRACTOR_EVIDENCE_POOL, 22);
  const distractorDocs: OtherEvidenceItem[] = distractorSpecs.map((ds, idx) => ({
    evidence_id: `EV-D${String(idx + 1).padStart(2, '0')}`,
    category: ds.category,
    title: ds.title,
    date: formatDateISO(rng.bool(0.35) ? 2025 : 2026, rng.int(1, 12), rng.int(1, 28)),
    source: ds.source,
    summary: ds.summary,
    reference_no: `DOC-${rng.int(1000, 9999)}`,
    requires_request: false,
    _role: 'distractor',
  }));

  const other_evidence: OtherEvidenceItem[] = rng.shuffle([...coreDocs, ...distractorDocs]);

  // Build player-visible evidence deck (ZERO spoiler metadata!)
  const keyWitnessIds = testimonies
    .filter((t) => t.stance === 'CORROBORATING' || t.stance === 'CONTRADICTING')
    .slice(0, 2)
    .map((t) => t.witness_id);

  const player_visible_evidence: PlayerVisibleEvidence[] = rng.shuffle([
    ...other_evidence.map((d): PlayerVisibleEvidence => ({
      evidence_id: d.evidence_id,
      category: d.category,
      title: d.title,
      date: d.date,
      source: d.source,
      summary: d.summary,
      reference_no: d.reference_no,
      amount: d.amount,
      tab_hint: 'other_evidence',
      requires_request: d.requires_request,
    })),
    ...testimonies.map((t): PlayerVisibleEvidence => ({
      evidence_id: t.witness_id,
      category: 'testimony',
      title: `Witness Testimony: ${t.name} (${t.role})`,
      date: t.date,
      source: t.organisation,
      summary: t.statement,
      reference_no: t.witness_id,
      tab_hint: 'testimonies',
    })),
    ...billsIssued.slice(0, 4).map((b): PlayerVisibleEvidence => ({
      evidence_id: b.bill_id,
      category: 'bill_issued',
      title: `Issued Bill ${b.invoice_number} — ${b.party_name}`,
      date: b.date,
      source: 'Sales Register',
      summary: `${b.description} · Taxable ₹${b.taxable_value.toLocaleString('en-IN')} · GST ₹${b.gst.toLocaleString('en-IN')} · Status: ${b.payment_status}`,
      reference_no: b.invoice_number,
      amount: b.total,
      tab_hint: 'bills_issued',
    })),
    ...billsReceived.slice(0, 4).map((b): PlayerVisibleEvidence => ({
      evidence_id: b.bill_id,
      category: 'bill_received',
      title: `Received Bill ${b.invoice_number} — ${b.party_name}`,
      date: b.date,
      source: 'Purchase Register',
      summary: `${b.description} · Taxable ₹${b.taxable_value.toLocaleString('en-IN')} · GST ₹${b.gst.toLocaleString('en-IN')} · Status: ${b.payment_status}`,
      reference_no: b.invoice_number,
      amount: b.total,
      tab_hint: 'bills_received',
    })),
  ]);

  // Build Target Options for File Relations UI
  const target_options: RelationTargetOption[] = tpl.target_nodes.map((tn) => ({ ...tn }));

  // Shuffled Red Flag & Fraud Hypothesis multiple-choice options (prevents spoiling)
  const red_flag_choices = rng.shuffle([
    { id: 'RF-CORRECT', label: tpl.red_flag_statement },
    ...tpl.plausible_distractor_red_flags.map((label, idx) => ({
      id: `RF-D${idx + 1}`,
      label,
    })),
  ]);

  const fraud_hypothesis_choices = rng.shuffle([
    { id: 'FH-CORRECT', label: tpl.fraud_hypothesis },
    ...tpl.plausible_distractor_hypotheses.map((label, idx) => ({
      id: `FH-D${idx + 1}`,
      label,
    })),
  ]);

  // Hidden Answer Key (strictly withheld in UI until submission)
  const distractorIds = [
    ...distractorDocs.map((d) => d.evidence_id),
    ...testimonies.filter((t) => t.stance === 'DISTRACTOR').map((t) => t.witness_id),
  ];

  const correct_relations: ExpectedRelation[] = [
    {
      relation_id: 'REL-1',
      source_ids: ['EV-CORE_A'],
      target_id: 'T-REDFLAG',
      target_kind: 'red_flag',
      target_label: tpl.target_nodes.find((n) => n.target_id === 'T-REDFLAG')?.label ?? 'Primary Red Flag',
      relation_type: 'SUPPORTS',
      weight: 10,
      is_critical: true,
      explanation: `Primary analytical/register record (${tpl.metric_pattern.a_name} ${aGrowthPct >= 0 ? '+' : ''}${aGrowthPct}%) establishes the initial anomaly indicator.`,
    },
    {
      relation_id: 'REL-2',
      source_ids: ['EV-CORE_B'],
      target_id: 'T-REDFLAG',
      target_kind: 'red_flag',
      target_label: tpl.target_nodes.find((n) => n.target_id === 'T-REDFLAG')?.label ?? 'Primary Red Flag',
      relation_type: 'CONTRADICTS',
      weight: 10,
      is_critical: true,
      explanation: `Independent counter-metric / external confirmation (${tpl.metric_pattern.b_name} ${bGrowthPct >= 0 ? '+' : ''}${bGrowthPct}%) contradicts the booked trend.`,
    },
    {
      relation_id: 'REL-3',
      source_ids: ['EV-CORE_A', 'EV-CORE_B'],
      target_id: 'T-ASSERT',
      target_kind: 'audit_assertion',
      target_label: tpl.target_nodes.find((n) => n.target_id === 'T-ASSERT')?.label ?? tpl.primary_assertion,
      relation_type: 'CORROBORATES',
      weight: 10,
      is_critical: true,
      explanation: `Pairing internal books with independent third-party/operational evidence corroborates risk at the ${tpl.primary_assertion} assertion level.`,
    },
    {
      relation_id: 'REL-4',
      source_ids: ['EV-CORR_1', 'EV-CORR_2'],
      target_id: 'T-HYP',
      target_kind: 'fraud_hypothesis',
      target_label: tpl.target_nodes.find((n) => n.target_id === 'T-HYP')?.label ?? 'Fraud Hypothesis',
      relation_type: 'CORROBORATES',
      weight: 10,
      is_critical: true,
      explanation: 'Corroborating documentary evidence upgrades a red flag indicator to a substantiated fraud/misstatement hypothesis.',
    },
    {
      relation_id: 'REL-5',
      source_ids: ['EV-MISSING_1', 'EV-MISSING_2'],
      target_id: 'T-ASSERT',
      target_kind: 'audit_assertion',
      target_label: tpl.target_nodes.find((n) => n.target_id === 'T-ASSERT')?.label ?? tpl.primary_assertion,
      relation_type: 'MISSING',
      weight: 8,
      is_critical: false,
      explanation: 'Identifying missing statutory/supporting records prevents unsupported management assertions.',
    },
    {
      relation_id: 'REL-6',
      source_ids: ['EV-CORE_A', 'EV-CORR_1'],
      target_id: 'T-HYP',
      target_kind: 'fraud_hypothesis',
      target_label: tpl.target_nodes.find((n) => n.target_id === 'T-HYP')?.label ?? 'Fraud Hypothesis',
      relation_type: 'CHAIN',
      weight: 12,
      is_critical: true,
      explanation: 'Complete evidence-to-red-flag-to-hypothesis chain demonstrates professional skepticism under SA 240.',
    },
    ...(keyWitnessIds.length > 0
      ? [
          {
            relation_id: 'REL-7',
            source_ids: [keyWitnessIds[0]],
            target_id: 'T-REDFLAG',
            target_kind: 'red_flag' as const,
            target_label: tpl.target_nodes.find((n) => n.target_id === 'T-REDFLAG')?.label ?? 'Primary Red Flag',
            relation_type: 'CORROBORATES' as const,
            weight: 6,
            is_critical: false,
            explanation: 'Independent witness testimony corroborates documentary findings (never relied on alone without documents).',
          },
        ]
      : []),
  ];

  const hidden_answer_key: HiddenAnswerKey = {
    case_id: tpl.case_id,
    case_title: tpl.short_title,
    fraud_hypothesis: tpl.fraud_hypothesis,
    red_flag: tpl.red_flag_statement,
    primary_assertion: tpl.primary_assertion,
    correct_relations,
    minimum_sufficient_evidence: ['EV-CORE_A', 'EV-CORE_B', 'EV-CORR_1', 'EV-MISSING_1'],
    corroboration_pairs: [
      ['EV-CORE_A', 'EV-CORE_B'],
      ['EV-CORR_1', 'EV-CORR_2'],
      ['EV-MISSING_1', 'EV-MISSING_2'],
    ],
    distractors: distractorIds,
    missing_evidence_ids: ['EV-MISSING_1', 'EV-MISSING_2'],
    legal_rationale: tpl.legal_citations,
    scoring_weights: {
      correct_relations: 40,
      corroboration_chains: 20,
      red_flag_identification: 15,
      fraud_hypothesis_identification: 15,
      legal_rationale: 10,
      false_positive_penalty_per_distractor: 6,
      max_volume_ratio_before_cap: 18,
    },
    corroboration_reminder:
      'A red flag is an indicator, not conclusive proof. Fraud conclusions require corroborated, sufficient appropriate audit evidence (SA 240 & SA 500) before escalation or reporting.',
  };

  const scoring_rules: ScoringRules = {
    max_score: 100,
    dimensions: [
      { key: 'correct_relations', label: 'Accurate Evidence Relations', max_points: 40, description: 'Linking core, corroborating, contradicting, and missing evidence to the right targets.' },
      { key: 'corroboration_chains', label: 'Corroboration & Chain Building', max_points: 20, description: 'Building evidence → red flag → fraud hypothesis chains with independent corroboration pairs.' },
      { key: 'red_flag_identification', label: 'Red Flag Identification', max_points: 15, description: 'Selecting the genuine anomaly indicator supported by financial/operational data.' },
      { key: 'fraud_hypothesis_identification', label: 'Fraud Hypothesis Selection', max_points: 15, description: 'Framing the corroborated hypothesis without jumping to uncorroborated conclusions.' },
      { key: 'legal_rationale', label: 'Legal & Audit Rationale', max_points: 10, description: 'Citing relevant Companies Act 2013, GST/PF/TDS, and Standards on Auditing principles (as on 27 Dec 2026).' },
    ],
    false_positive_rule: 'Deducts 6 points for each distractor evidence item linked as SUPPORTS, CORROBORATES, or CHAIN conclusive evidence.',
    corroboration_rule: 'A single red flag alone is never conclusive proof of fraud; full credit requires at least one corroborated pair and a CHAIN relation.',
    evidence_request_policy: tpl.allow_additional_evidence
      ? 'One additional corroborating evidence document can be unlocked via Request Additional Evidence.'
      : 'All case evidence is immediately visible.',
  };

  return {
    case_id: tpl.case_id,
    case_number: tpl.case_number,
    random_seed: seed,
    case_hint_title: `${company.industry} — FY 2025-26 Statutory & Evidence Audit`,
    allow_additional_evidence: tpl.allow_additional_evidence,
    company_profile: company,
    financial_statements,
    financial_information,
    bills_issued: billsIssued,
    bills_received: billsReceived,
    testimonies,
    other_evidence,
    player_visible_evidence,
    target_options,
    red_flag_choices,
    fraud_hypothesis_choices,
    hidden_answer_key,
    scoring_rules,
  };
}

export function verifyCaseQuality(pack: AuditEvidenceCasePack): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  if (pack.bills_issued.length < 50) errors.push(`Expected >=50 issued bills, got ${pack.bills_issued.length}`);
  if (pack.bills_received.length < 50) errors.push(`Expected >=50 received bills, got ${pack.bills_received.length}`);
  if (pack.bills_issued.length + pack.bills_received.length < 100) errors.push('Total bills < 100');
  if (!pack.financial_statements.balance_sheet.balanced) errors.push('Balance sheet does not balance');
  if (!pack.financial_statements.trial_balance.balanced) errors.push('Trial balance does not balance');
  if (!pack.financial_statements.cash_flow_statement.reconciled) errors.push('Cash flow statement does not reconcile');
  if (pack.testimonies.length < 8 || pack.testimonies.length > 12) errors.push(`Expected 8-12 testimonies, got ${pack.testimonies.length}`);
  const distractorWitnesses = pack.testimonies.filter((t) => t.stance === 'DISTRACTOR').length;
  if (distractorWitnesses < 2) errors.push(`Expected >=2 distractor testimonies, got ${distractorWitnesses}`);
  if (pack.hidden_answer_key.distractors.length < 20) errors.push(`Expected >=20 distractors, got ${pack.hidden_answer_key.distractors.length}`);
  const sumIssued = pack.bills_issued.reduce((s, b) => s + b.taxable_value, 0);
  if (sumIssued !== pack.financial_information.sales_register.total_taxable) errors.push('Issued bills do not reconcile to Sales Register');
  const sumRecv = pack.bills_received.reduce((s, b) => s + b.taxable_value, 0);
  if (sumRecv !== pack.financial_information.purchase_register.total_taxable) errors.push('Received bills do not reconcile to Purchase Register');
  const jsonText = JSON.stringify(pack);
  if (jsonText.includes('[' + 'VERIFY]')) errors.push('Unresolved verification tag detected in case pack');
  return { ok: errors.length === 0, errors };
}

export function getLastPlayedCaseId(): string | undefined {
  try {
    return window.localStorage.getItem(LAST_CASE_STORAGE_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

export function saveLastPlayedCaseId(caseId: string): void {
  try {
    window.localStorage.setItem(LAST_CASE_STORAGE_KEY, caseId);
  } catch {
    // ignore
  }
}

export function buildRedactedPlayerJson(pack: AuditEvidenceCasePack) {
  return {
    case_id: pack.case_id,
    random_seed: pack.random_seed,
    company_profile: pack.company_profile,
    financial_statements: pack.financial_statements,
    financial_information: pack.financial_information,
    bills_issued: pack.bills_issued.map(({ _meta, ...rest }) => rest),
    bills_received: pack.bills_received.map(({ _meta, ...rest }) => rest),
    testimonies: pack.testimonies.map(({ reliability_flag, stance, ...rest }) => rest),
    other_evidence: pack.other_evidence
      .filter((e) => !e.requires_request)
      .map(({ _role, ...rest }) => rest),
    player_visible_evidence: pack.player_visible_evidence,
    hidden_answer_key: {
      status: 'REDACTED_UNTIL_SUBMISSION',
    },
    scoring_rules: pack.scoring_rules,
  };
}
