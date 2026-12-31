import { describe, expect, it } from 'vitest';
import {
  createDept2SeedLedger,
  createDept3SeedLedger,
  createSeedLedger,
} from '../../src/data/corp/ledgerSeed';
import {
  recomputePaidUpCapital,
  sumPaidUpCapitalFromShares,
} from '../../src/utils/corp/ledgerHelpers';
import type { CompanyLedger } from '../../src/types/corp/companyLedger';

function assertPaidUpMatchesShares(ledger: CompanyLedger, moduleName: string) {
  const expected = sumPaidUpCapitalFromShares(ledger.capital.shares);
  const actual = ledger.constitution.paidUpCapital;
  expect(
    actual,
    `[${moduleName}] paidUpCapital drift: expected sum(capital.shares) = ${expected}, got constitution.paidUpCapital = ${actual}`
  ).toBe(expected);
}

describe('paidUpCapital consistency across share-capital modules', () => {
  it('matches sum(capital.shares) on all seeded ledgers', () => {
    assertPaidUpMatchesShares(createSeedLedger(), 'createSeedLedger');
    assertPaidUpMatchesShares(createDept2SeedLedger(), 'createDept2SeedLedger');
    assertPaidUpMatchesShares(createDept3SeedLedger(), 'createDept3SeedLedger');
  });

  it('recomputes to ₹50.05 Cr after CH3.13 ₹50 Cr raise', () => {
    const base = createDept3SeedLedger();
    const afterRaise = recomputePaidUpCapital(
      {
        ...base,
        capital: {
          ...base.capital,
          shares: [
            ...base.capital.shares,
            {
              className: 'Equity Shares (₹50 Cr Raise — CH3.13)',
              faceValue: 10,
              authorizedShares: 50_000_000,
              issuedShares: 50_000_000,
            },
          ],
        },
      },
      'ch3_13'
    );
    expect(afterRaise.constitution.paidUpCapital).toBe(500_500_000);
    assertPaidUpMatchesShares(afterRaise, 'ch3_13');
    expect(afterRaise.eventLog.at(-1)?.action).toBe('recomputePaidUpCapital');
    expect(afterRaise.eventLog.at(-1)?.detail).toContain('previous=500000');
    expect(afterRaise.eventLog.at(-1)?.detail).toContain('next=500500000');
  });

  it('respects paidUpPerShare for partly-paid share classes', () => {
    const base = createDept3SeedLedger();
    const partlyPaid = recomputePaidUpCapital(
      {
        ...base,
        capital: {
          ...base.capital,
          shares: [
            ...base.capital.shares,
            {
              className: 'Partly-Paid Equity',
              faceValue: 100,
              paidUpPerShare: 25,
              authorizedShares: 10_000,
              issuedShares: 4_000,
            },
          ],
        },
      },
      'partly-paid-test'
    );
    // 5,000 * 100 + 4,000 * 25 = 500,000 + 100,000 = 600,000
    expect(partlyPaid.constitution.paidUpCapital).toBe(600_000);
    assertPaidUpMatchesShares(partlyPaid, 'partly-paid-test');
  });

  it('recomputes cleanly after sweat equity issuance (sc-2-4)', () => {
    const base = createDept2SeedLedger();
    const afterSweat = recomputePaidUpCapital(
      {
        ...base,
        capital: {
          ...base.capital,
          shares: [
            ...base.capital.shares,
            {
              className: 'Equity Shares (Sweat Equity — CTO)',
              faceValue: 100,
              authorizedShares: 1500,
              issuedShares: 1500,
              isSweatEquity: true,
            },
          ],
        },
      },
      'department2.sc-2-4'
    );
    expect(afterSweat.constitution.paidUpCapital).toBe(650_000);
    assertPaidUpMatchesShares(afterSweat, 'department2.sc-2-4');
  });

  it('recomputes cleanly after buy-back reduction (sc-2-5)', () => {
    const base = createDept2SeedLedger();
    const afterBuyback = recomputePaidUpCapital(
      {
        ...base,
        capital: {
          ...base.capital,
          shares: base.capital.shares.map((s) =>
            s.className === 'Equity Shares'
              ? { ...s, issuedShares: Math.max(0, s.issuedShares - 400) }
              : s
          ),
        },
      },
      'department2.sc-2-5'
    );
    expect(afterBuyback.constitution.paidUpCapital).toBe(460_000);
    assertPaidUpMatchesShares(afterBuyback, 'department2.sc-2-5');
  });
});
