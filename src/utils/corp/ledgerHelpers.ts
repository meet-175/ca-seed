import type { CompanyLedger, EventEntry, ShareClass } from '../../types/corp/companyLedger';

/**
 * Sum paid-up share capital across all share classes in `capital.shares`.
 * Uses `paidUpPerShare` when present (partly-paid shares), otherwise `faceValue` (fully paid).
 */
export function sumPaidUpCapitalFromShares(shares: ShareClass[]): number {
  return shares.reduce((sum, s) => {
    const qty = Number.isFinite(s.issuedShares) ? Math.max(0, s.issuedShares) : 0;
    const perShare = Number.isFinite(s.paidUpPerShare)
      ? Math.max(0, s.paidUpPerShare!)
      : Number.isFinite(s.faceValue)
        ? Math.max(0, s.faceValue)
        : 0;
    return sum + qty * perShare;
  }, 0);
}

/**
 * Returns a new immutable CompanyLedger with `constitution.paidUpCapital` recomputed
 * from `capital.shares` and an `eventLog` audit entry recording the recomputation.
 */
export function recomputePaidUpCapital(
  ledger: CompanyLedger,
  source = 'capital.shares'
): CompanyLedger {
  const previous = ledger.constitution.paidUpCapital;
  const next = sumPaidUpCapitalFromShares(ledger.capital.shares);

  const event: EventEntry = {
    id: `evt-recompute-puc-${Date.now()}-${ledger.eventLog.length}`,
    timestamp: new Date().toISOString(),
    actorRole: 'SYSTEM',
    action: 'recomputePaidUpCapital',
    detail: `previous=${previous}, next=${next}, source=${source}`,
  };

  return {
    ...ledger,
    constitution: {
      ...ledger.constitution,
      paidUpCapital: next,
    },
    eventLog: [...ledger.eventLog, event],
  };
}
