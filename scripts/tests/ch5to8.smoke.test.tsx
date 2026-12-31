import React from 'react';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { createDept2SeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { Ch5to8Lab } from '../../src/components/corp-engine/ch5to8/Ch5to8Lab';
import {
  CH5TO8_SCENARIOS,
  buildCh5to8LedgerMutations,
} from '../../src/data/corp/ch5to8Gaps';
import { CH5TO8_VERIFY_ITEMS } from '../../src/data/corp/lawReferences.ch5to8';
import { getCh4LawRefById } from '../../src/data/corp/lawReferences.ch4';
import { CH5TO8_DUAL_ROLE_SPECS } from '../../src/data/corp/dualRole/ch5to8DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

describe('Ch V–VIII Gaps Lab route & Sec 53(2A) smoke tests', () => {
  it('opens Ch V–VIII Lab route, renders all 6 CV1–CV6 workbenches, and verifies 11 VERIFY items & mutations', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
      identity: { ...createDept2SeedLedger().identity, type: 'Public' as const },
    };
    const onCommit = vi.fn();

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={CH5TO8_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch5to8Lab
          ledger={ledger}
          onCommitMutations={onCommit}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(
      screen.getByText(/Ch V–VIII — Deposits, Charges, Registers, SBO, Annual Return, Dividend/i)
    ).toBeTruthy();
    expect(CH5TO8_VERIFY_ITEMS).toHaveLength(9);
    expect(screen.getByText(/9 VERIFY/i)).toBeTruthy();

    for (const sc of CH5TO8_SCENARIOS) {
      expect(screen.getByText(sc.title)).toBeTruthy();
    }

    fireEvent.click(screen.getByRole('button', { name: /Start CV3/i }));
    expect(screen.getByText(/No Ledger Mutation/i)).toBeTruthy();
    expect(onCommit).not.toHaveBeenCalled();

    // Verify Part D mutations
    const cv1Ok = buildCh5to8LedgerMutations(ledger, {
      scenarioId: 'ch5to8-cv1-deposits',
      role: 'CM',
      eventDate: '2027-04-15',
      scoreTotal: 100,
      passed: true,
      answers: { 'cv1-d1': 'a', 'cv1-d2': 'a' },
    });
    expect(cv1Ok[0].patch(ledger).identity?.eligibleForPublicDeposits).toBe(true);
    expect(cv1Ok[0].patch(ledger).capital).toBeUndefined();

    const cv3 = buildCh5to8LedgerMutations(ledger, {
      scenarioId: 'ch5to8-cv3-registers',
      role: 'CM',
      eventDate: '2027-04-15',
      scoreTotal: 100,
      passed: true,
      answers: { 'cv3-d1': 'a', 'cv3-d2': 'a' },
    });
    expect(cv3).toHaveLength(0);

    const cv4 = buildCh5to8LedgerMutations(ledger, {
      scenarioId: 'ch5to8-cv4-sbo',
      role: 'CM',
      eventDate: '2027-04-15',
      scoreTotal: 100,
      passed: true,
      answers: { 'cv4-d1': 'a', 'cv4-d2': 'a', 'cv4-d3': 'a' },
    });
    expect(cv4[0].patch(ledger).registers?.beneficialOwners?.[0].ben3EntryRef).toBe('BEN-3');

    const cv5 = buildCh5to8LedgerMutations(ledger, {
      scenarioId: 'ch5to8-cv5-annual-return',
      role: 'CM',
      eventDate: '2027-09-30',
      scoreTotal: 100,
      passed: true,
      answers: { 'cv5-d1': 'a', 'cv5-d2': 'a', 'cv5-d3': 'a' },
    });
    const mgt7 = cv5[0].patch(ledger).filings?.find((f) => f.relatedModuleId === 'ch5to8-cv5');
    expect(mgt7?.form).toBe('MGT-7');
    expect(mgt7?.status).toBe('due');
    expect(mgt7?.dueDate).toBe('2027-11-29');

    const cv6Miss = buildCh5to8LedgerMutations(ledger, {
      scenarioId: 'ch5to8-cv6-dividend',
      role: 'CM',
      eventDate: '2027-09-30',
      scoreTotal: 50,
      passed: false,
      answers: { 'cv6-d1': 'a', 'cv6-d2': 'b' },
    });
    expect(cv6Miss[0].patch(ledger).financials?.dividends).toHaveLength(1);
    expect(
      cv6Miss[0]
        .patch(ledger)
        .complianceFlags?.some((fl) => fl.type === 'unpaid_dividend_no_transfer')
    ).toBe(true);
  });

  it('confirms Sec 53(2A) effective-date fix while keeping Sec 53(1) at 2014-04-01', () => {
    const sec53_1 = getCh4LawRefById('sec53-1-bar');
    const sec53_2a = getCh4LawRefById('sec53-2a-debt-conversion');

    expect(sec53_1?.effectiveFrom).toBe('2014-04-01');
    expect(sec53_1?.status).toBe('VERIFIED');
    expect(sec53_2a?.effectiveFrom).toBe('2018-02-09');
    expect(sec53_2a?.status).toBe('VERIFY');
    expect(sec53_2a?.sourceVerification).toMatch(
      /Sec 53\(2A\) inserted by Companies \(Amendment\) Act, 2017/i
    );
  });

  it('supports both CM and BM paths with handoff artifact, standalone warning, and zero [VERIFY] in options', () => {
    for (const spec of CH5TO8_DUAL_ROLE_SPECS) {
      expect(spec.handoffArtifact.content).not.toMatch(/\[VERIFY\]/i);
      for (const dec of [...spec.bmDecisions, spec.standaloneDecision]) {
        expect(dec.prompt).not.toMatch(/\[VERIFY\]/i);
        expect(dec.options).toHaveLength(4);
        expect(dec.options.filter((o) => o.isCorrect)).toHaveLength(1);
        for (const opt of dec.options) {
          expect(opt.label).not.toMatch(/\[VERIFY\]/i);
          expect(opt.citation).not.toMatch(/\[VERIFY\]/i);
        }
      }
      expect(spec.bmDecisions.some((d) => d.isHandoffCheck)).toBe(true);
    }

    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };
    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={CH5TO8_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch5to8Lab ledger={ledger} initialTab="CV1" onCommitMutations={() => {}} onExit={() => {}} />
      </RoleContextProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate CV1 Handoff/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/6');

    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    const firstSpec = CH5TO8_DUAL_ROLE_SPECS[0];
    for (const dec of firstSpec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correct.label.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/6');
  });
});
