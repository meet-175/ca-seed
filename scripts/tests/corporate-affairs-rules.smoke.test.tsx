import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  isCorrectOptionSelection,
  optionDisplayLetter,
  shuffleWithSeed,
} from '../../src/components/corp-engine/optionShuffle';
import { EntityTypesWorkbench } from '../../src/components/corp-engine/ch1ch2/EntityTypesWorkbench';
import { calculateChargeFilingDueDate } from '../../src/components/corp-engine/DeadlineEngine';
import { CH1_SCENARIOS } from '../../src/data/corp/ch1EntityTypes';
import { CH3_12_DEMAT_SCENARIOS } from '../../src/data/corp/ch3/ch3_12_demat';
import { CH10_SCENARIOS } from '../../src/data/corp/ch10Audit';
import { DEPARTMENT_3_ASSIGNMENTS } from '../../src/data/corp/department3';
import { CH1_CH2_LAW_REFERENCES } from '../../src/data/corp/lawReferences.ch1ch2';
import { LAW_REFERENCES_CH3 } from '../../src/data/corp/lawReferences.ch3';
import { CH9_CH10_LAW_REFERENCES } from '../../src/data/corp/lawReferences.ch9ch10';
import { LAW_REFERENCES_D3 } from '../../src/data/corp/lawReferences.d3';
import { adt4Schema } from '../../src/data/filing/formSchemas/adt4';
import { chg1Schema } from '../../src/data/filing/formSchemas/chg1';
import { FORM_CATALOGUE } from '../../src/data/filing/formCatalogue';
import { isLedgerSmallCompany } from '../../src/data/filing/utils';
import { createDept2SeedLedger } from '../../src/data/corp/ledgerSeed';

afterEach(cleanup);

function collectCorpTsFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectCorpTsFiles(full));
    else if (full.endsWith('.ts') || full.endsWith('.tsx')) out.push(full);
  }
  return out;
}

describe('Corporate Affairs — seeded option shuffle, VERIFY discipline & statutory fixes', () => {
  it('shuffles deterministically with a stable seed without mutating source options', () => {
    const opts = [
      { id: 'a', label: 'Option A', isCorrect: true },
      { id: 'b', label: 'Option B', isCorrect: false },
      { id: 'c', label: 'Option C', isCorrect: false },
      { id: 'd', label: 'Option D', isCorrect: false },
    ];
    const snapshot = opts.map((o) => o.id);

    const run1 = shuffleWithSeed(opts, 'ch1-1a-triage:ch1-1a-d1');
    const run2 = shuffleWithSeed(opts, 'ch1-1a-triage:ch1-1a-d1');

    expect(run1.map((o) => o.id)).toEqual(run2.map((o) => o.id));
    expect(run1.map((o) => o.id).sort()).toEqual(['a', 'b', 'c', 'd']);
    expect(opts.map((o) => o.id)).toEqual(snapshot);

    // Across many distinct seeds, the correct option must not stay pinned to index 0
    const firstPositions = new Set<number>();
    for (let i = 0; i < 40; i += 1) {
      const shuffled = shuffleWithSeed(opts, `decision-seed-${i}`);
      firstPositions.add(shuffled.findIndex((o) => o.id === 'a'));
    }
    expect(firstPositions.size).toBeGreaterThanOrEqual(3);

    // Scoring strictly checks option.id regardless of shuffled display index
    expect(isCorrectOptionSelection(run1, 'a')).toBe(true);
    expect(isCorrectOptionSelection(run1, 'b')).toBe(false);
    expect(isCorrectOptionSelection(run1, undefined)).toBe(false);
    expect(optionDisplayLetter(0)).toBe('A');
    expect(optionDisplayLetter(3)).toBe('D');
  });

  it('has zero [VERIFY] tags inside option labels, citations, or requiredCitations in src/data/corp', () => {
    const files = collectCorpTsFiles(path.resolve(process.cwd(), 'src/data/corp'));
    const offenders: string[] = [];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      content.split('\n').forEach((line, idx) => {
        if (/^\s*(label|citation|requiredCitations)\s*:/.test(line) && line.includes('[VERIFY')) {
          offenders.push(`${path.relative(process.cwd(), file)}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
    expect(offenders).toEqual([]);
  });

  it('hides Verification Flag note before submit and shows it only after submit', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };
    const scenario = CH1_SCENARIOS.find((s) => s.id === 'ch1-1a-entity-triage')!;

    render(
      <EntityTypesWorkbench
        ledger={ledger}
        role="CM"
        initialScenarioId={scenario.id}
      />
    );

    // Pre-submit: verify note must be hidden and option labels must not contain [VERIFY]
    expect(screen.queryByText(/Verification Flag:/i)).toBeNull();
    expect(screen.queryByText(/\[VERIFY/i)).toBeNull();

    // Select the correct option for every decision by text (independent of shuffled order)
    for (const decision of scenario.decisions) {
      const correctOpt = decision.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correctOpt.label).closest('button')!);
    }

    // Still hidden before clicking Submit
    expect(screen.queryByText(/Verification Flag:/i)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Submit & Grade/i }));

    // Post-submit: Verification Flag note is now visible and score is 100/100
    expect(screen.getByText(/Verification Flag:/i)).toBeTruthy();
    expect(screen.getByText(/100\/100/)).toBeTruthy();
  });

  it('enforces Small Company threshold (paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr) including Ch I 1C and CH3.12', () => {
    // Ch I 1C decision 1: ₹3 Cr paid-up & ₹55 Cr turnover IS a Small Company
    const ch1c = CH1_SCENARIOS.find((s) => s.code === '1C')!;
    const ch1cD1 = ch1c.decisions.find((d) => d.id === 'ch1-1c-d1')!;
    const ch1cCorrect = ch1cD1.options.find((o) => o.isCorrect)!;
    expect(ch1cCorrect.label).toMatch(/^Yes/i);
    expect(ch1cCorrect.label).toContain('₹10 Cr');
    expect(ch1cCorrect.label).toContain('₹100 Cr');

    // CH3.12.1: ₹5.20 Cr paid-up & ₹38.00 Cr turnover IS exempt as Small Company
    const ch312s1 = CH3_12_DEMAT_SCENARIOS.find((s) => s.id === 'ch3-12-s1-small-company-check')!;
    expect(ch312s1.isSmallCompanyExempt).toBe(true);
    expect(ch312s1.coveredByRule9A).toBe(false);
    const ch312Correct = ch312s1.smallCompanyCheck.options.find((o) => o.isCorrect)!;
    expect(ch312Correct.label).toMatch(/^Yes/i);
    expect(ch312Correct.label).toContain('₹10 Cr');
    expect(ch312Correct.label).toContain('₹100 Cr');

    // Law references updated
    const smallRef1 = CH1_CH2_LAW_REFERENCES.find((r) => r.id === 'sec2-85-small')!;
    expect(smallRef1.summary).toContain('₹10 crore');
    expect(smallRef1.summary).toContain('₹100 crore');

    const smallRef3 = LAW_REFERENCES_CH3.find((r) => r.id === 'ch3-rule-9a-small-co')!;
    expect(smallRef3.summary).toContain('₹10 Cr');
    expect(smallRef3.summary).toContain('₹100 Cr');

    // Filing Desk helper
    const base = createDept2SeedLedger();
    expect(
      isLedgerSmallCompany({
        ...base,
        identity: { ...base.identity, type: 'Pvt' },
        constitution: { ...base.constitution, paidUpCapital: 90_000_000 },
        financials: { ...base.financials, pnl: { ...base.financials.pnl, revenue: 990_000_000 } },
      })
    ).toBe(true);
    expect(
      isLedgerSmallCompany({
        ...base,
        identity: { ...base.identity, type: 'Pvt' },
        constitution: { ...base.constitution, paidUpCapital: 101_000_000 },
        financials: { ...base.financials, pnl: { ...base.financials.pnl, revenue: 500_000_000 } },
      })
    ).toBe(false);
    expect(
      isLedgerSmallCompany({
        ...base,
        identity: { ...base.identity, type: 'Pvt' },
        constitution: { ...base.constitution, paidUpCapital: 50_000_000 },
        financials: { ...base.financials, pnl: { ...base.financials.pnl, revenue: 1_010_000_000 } },
      })
    ).toBe(false);
    expect(
      isLedgerSmallCompany({
        ...base,
        identity: { ...base.identity, type: 'Public' },
        constitution: { ...base.constitution, paidUpCapital: 10_000_000 },
        financials: { ...base.financials, pnl: { ...base.financials.pnl, revenue: 10_000_000 } },
      })
    ).toBe(false);
  });

  it('enforces ADT-4 Rule 13 timeline (2 days Board/AC, 45 days reply, 15 days Central Govt)', () => {
    const aa7 = CH10_SCENARIOS.find((s) => s.id === 'ch9ch10-aa7-fraud')!;
    const aa7d2 = aa7.decisions.find((d) => d.id === 'aa7-d2')!;
    const correct = aa7d2.options.find((o) => o.isCorrect)!;
    expect(correct.label).toContain('2d');
    expect(correct.label).toContain('45d');
    expect(correct.label).toContain('15d');

    const ref = CH9_CH10_LAW_REFERENCES.find((r) => r.id === 'sec143-1-12-fraud')!;
    expect(ref.deadlineNote).toContain('2 days');
    expect(ref.deadlineNote).toContain('45 days');
    expect(ref.deadlineNote).toContain('15 days');

    expect(adt4Schema.dueDateRule.daysFromEvent).toBe(62);
    expect(adt4Schema.guide.dueDate).toContain('2 days');
    expect(adt4Schema.guide.dueDate).toContain('45 days');
    expect(adt4Schema.guide.dueDate).toContain('15 days');

    const catalogueAdt4 = FORM_CATALOGUE.find((f) => f.id === 'adt-4')!;
    expect(catalogueAdt4.dueDateRule.daysFromEvent).toBe(62);
  });

  it('enforces CHG-1 post-2019 Sec. 77(1) window (30 + 30 + 60 days = 120d max)', () => {
    expect(calculateChargeFilingDueDate('2027-10-15', false)).toBe('2027-11-14'); // +30
    expect(calculateChargeFilingDueDate('2027-10-15', true, false, false)).toBe('2027-12-14'); // +60
    expect(calculateChargeFilingDueDate('2027-10-15', true, false, true)).toBe('2028-02-12'); // +120
    expect(calculateChargeFilingDueDate('2027-10-15', true, true)).toBe('2028-08-10'); // +300 pre-2019

    const ddc31 = DEPARTMENT_3_ASSIGNMENTS.find((a) => a.id === 'ddc-3-1')!;
    expect(ddc31.cmPath.execute.secondaryDaysCheck?.expectedDays).toBe(120);
    expect(ddc31.cmPath.execute.instructions).toContain('30 + 30 + 60');

    const ref = LAW_REFERENCES_D3.find((r) => r.id === 'd3-sec-77-1')!;
    expect(ref.deadlineNote).toContain('30 + 30 + 60');

    expect(chg1Schema.dueDateRule.condonationDays).toBe(120);
    expect(chg1Schema.dueDateRule.summary).toContain('30 + 30 + 60');

    const catalogueChg1 = FORM_CATALOGUE.find((f) => f.id === 'chg-1')!;
    expect(catalogueChg1.dueDateRule.condonationDays).toBe(120);
    expect(catalogueChg1.dueDateRule.summary).toContain('30 + 30 + 60');
  });
});
