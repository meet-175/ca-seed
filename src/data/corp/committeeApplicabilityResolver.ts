import type { CompanyLedger } from '../../types/corp/companyLedger';
import type { CommitteeTypeId } from './committeeCatalogue';

export type CommitteeShortCode = 'AC' | 'NRC' | 'SRC' | 'CSR' | 'RMC';

export interface CommitteeApplicability {
  applicable: boolean;
  reason: string;
  thresholdGap?: {
    metric: string;
    current: number;
    required: number;
  };
}

export function committeeTypeIdToShortCode(typeId: CommitteeTypeId): CommitteeShortCode {
  if (typeId === 'audit_committee' || typeId === 'audit_committee_lodr') return 'AC';
  if (typeId === 'nrc' || typeId === 'nrc_lodr') return 'NRC';
  if (typeId === 'src' || typeId === 'src_lodr') return 'SRC';
  if (typeId === 'csr_committee') return 'CSR';
  if (typeId === 'rmc_lodr') return 'RMC';
  return 'AC';
}

function getBorrowingsCr(ledger: CompanyLedger): number {
  const charges = (ledger.registers.chargeRecords ?? [])
    .filter((c) => c.status !== 'satisfied')
    .reduce((sum, c) => sum + (Number.isFinite(c.amount) ? c.amount : 0), 0);
  const debentures = (ledger.capital.debentures ?? []).reduce(
    (sum, d) => sum + (Number.isFinite(d.amount) ? d.amount : 0),
    0
  );
  const deposits = (ledger.registers.deposits ?? [])
    .filter((d) => d.status === 'active')
    .reduce((sum, d) => sum + (Number.isFinite(d.amount) ? d.amount : 0), 0);
  return Number(((charges + debentures + deposits) / 1e7).toFixed(2));
}

function closestThresholdGap(
  candidates: Array<{ metric: string; current: number; required: number }>
): { metric: string; current: number; required: number } {
  return candidates.reduce((best, item) => {
    const bestPct = best.required > 0 ? best.current / best.required : 0;
    const itemPct = item.required > 0 ? item.current / item.required : 0;
    return itemPct > bestPct ? item : best;
  });
}

/**
 * Live state-driven committee applicability resolver reading exclusively from `ledger`.
 */
export function resolveCommitteeApplicability(
  committeeType: CommitteeShortCode,
  ledger: CompanyLedger
): CommitteeApplicability {
  const isPublic = ledger.identity.type === 'Public';
  const isListed = Boolean(ledger.identity.listed);
  const paidUpCr = Number((ledger.constitution.paidUpCapital / 1e7).toFixed(2));
  const turnoverCr = Number((ledger.financials.pnl.revenue / 1e7).toFixed(2));
  const borrowingsCr = getBorrowingsCr(ledger);
  const netWorthCr = Number((ledger.financials.balanceSheet.netWorth / 1e7).toFixed(2));
  const netProfitCr = Number((ledger.financials.pnl.netProfit / 1e7).toFixed(2));

  if (committeeType === 'AC' || committeeType === 'NRC') {
    const label = committeeType === 'AC' ? 'AC' : 'NRC';
    const section = committeeType === 'AC' ? 'Sec. 177' : 'Sec. 178';

    if (!isPublic) {
      return {
        applicable: false,
        reason: `Private companies are outside Rule 6 — ${label} applies to listed public companies and public companies crossing thresholds.`,
        thresholdGap: {
          metric: 'Paid-up Capital (after Sec. 14 conversion)',
          current: paidUpCr,
          required: 10,
        },
      };
    }

    if (isListed) {
      return {
        applicable: true,
        reason: `Listed public company — ${label} (${section}) is mandatory under Rule 6 & SEBI (LODR).`,
      };
    }

    const hits: string[] = [];
    if (paidUpCr >= 10) hits.push(`paid-up ₹${paidUpCr} Cr ≥ ₹10 Cr`);
    if (turnoverCr >= 100) hits.push(`turnover ₹${turnoverCr} Cr ≥ ₹100 Cr`);
    if (borrowingsCr >= 50) hits.push(`borrowings ₹${borrowingsCr} Cr ≥ ₹50 Cr`);

    if (hits.length > 0) {
      return {
        applicable: true,
        reason: `Public company meets Rule 6 threshold (${hits.join(', ')}) — ${label} (${section}) is mandatory.`,
      };
    }

    return {
      applicable: false,
      reason: `Public company below Rule 6 thresholds — paid-up ₹${paidUpCr} Cr (< ₹10 Cr), turnover ₹${turnoverCr} Cr (< ₹100 Cr), borrowings ₹${borrowingsCr} Cr (< ₹50 Cr).`,
      thresholdGap: closestThresholdGap([
        { metric: 'Paid-up Capital (₹ Cr)', current: paidUpCr, required: 10 },
        { metric: 'Turnover (₹ Cr)', current: turnoverCr, required: 100 },
        { metric: 'Borrowings / Deposits / NCDs (₹ Cr)', current: borrowingsCr, required: 50 },
      ]),
    };
  }

  if (committeeType === 'SRC') {
    const securityHolders =
      ledger.registers.members.length +
      (ledger.capital.debentures?.length ?? 0) +
      (ledger.registers.deposits?.length ?? 0);

    if (securityHolders >= 1000) {
      return {
        applicable: true,
        reason: `Sec. 178(5) triggered — ${securityHolders} total security holders (≥ 1,000); SRC applies to both private and public companies.`,
      };
    }

    return {
      applicable: false,
      reason: `Below Sec. 178(5) threshold — ${securityHolders} security holders (< 1,000). SRC applies to private companies too once crossed.`,
      thresholdGap: {
        metric: 'Total Security Holders',
        current: securityHolders,
        required: 1000,
      },
    };
  }

  if (committeeType === 'CSR') {
    const hits: string[] = [];
    if (netWorthCr >= 500) hits.push(`net worth ₹${netWorthCr} Cr ≥ ₹500 Cr`);
    if (turnoverCr >= 1000) hits.push(`turnover ₹${turnoverCr} Cr ≥ ₹1,000 Cr`);
    if (netProfitCr >= 5) hits.push(`net profit ₹${netProfitCr} Cr ≥ ₹5 Cr`);

    if (hits.length > 0) {
      return {
        applicable: true,
        reason: `Sec. 135 triggered (${hits.join(', ')}) — CSR applies to both private and public companies.`,
      };
    }

    return {
      applicable: false,
      reason: `Below Sec. 135 thresholds — net worth ₹${netWorthCr} Cr (< ₹500 Cr), turnover ₹${turnoverCr} Cr (< ₹1,000 Cr), net profit ₹${netProfitCr} Cr (< ₹5 Cr).`,
      thresholdGap: closestThresholdGap([
        { metric: 'Net Worth (₹ Cr)', current: netWorthCr, required: 500 },
        { metric: 'Turnover (₹ Cr)', current: turnoverCr, required: 1000 },
        { metric: 'Net Profit (₹ Cr)', current: netProfitCr, required: 5 },
      ]),
    };
  }

  // RMC — SEBI (LODR) Reg. 21 (listed-only, not a Companies Act committee)
  if (!isListed) {
    return {
      applicable: false,
      reason: 'SEBI (LODR) Reg. 21 — RMC applies only to top 1,000 listed entities by market cap or high-value debt listed entities (not a Companies Act committee).',
      thresholdGap: {
        metric: 'Listing Status (LODR Reg. 21)',
        current: 0,
        required: 1,
      },
    };
  }

  return {
    applicable: true,
    reason: 'SEBI (LODR) Reg. 21 — Listed entity; confirm top-1,000 market-cap or high-value debt listed status for mandatory RMC.',
  };
}
