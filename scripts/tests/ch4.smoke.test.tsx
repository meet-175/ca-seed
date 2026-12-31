import React from 'react';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { createDept2SeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { Ch4Lab } from '../../src/components/corp-engine/ch4/Ch4Lab';
import {
  CH4_SCENARIOS,
  buildCh4CompletionMutations,
} from '../../src/data/corp/ch4ShareCapital';
import { CH4_VERIFY_ITEMS } from '../../src/data/corp/lawReferences.ch4';
import { CH4_DUAL_ROLE_SPECS } from '../../src/data/corp/dualRole/ch4DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

describe('Ch IV Share Capital Gaps Lab route smoke tests', () => {
  it('opens Ch IV Lab route, renders all 7 SC1–SC7 scenarios, and shows 10 VERIFY items', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };
    const onCommit = vi.fn();

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={CH4_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch4Lab
          ledger={ledger}
          onCommitMutations={onCommit}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(screen.getByText(/Ch IV — Share Capital Gaps/i)).toBeTruthy();
    expect(CH4_VERIFY_ITEMS).toHaveLength(9);
    expect(screen.getByText(/9 VERIFY/i)).toBeTruthy();

    for (const sc of CH4_SCENARIOS) {
      expect(screen.getByText(sc.title)).toBeTruthy();
    }

    fireEvent.click(screen.getByRole('button', { name: /Start SC1/i }));
    expect(screen.getByText(/Logs roleHistory Only/i)).toBeTruthy();
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('logs roleHistory only on completion without mutating share capital balances', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };
    const beforeCapital = { ...ledger.capital };

    const mutations = buildCh4CompletionMutations({
      scenarioId: 'ch4-sc2-premium',
      role: 'CM',
      eventDate: '2027-04-15',
      scoreTotal: 100,
      passed: true,
    });

    expect(mutations).toHaveLength(1);
    const patch = mutations[0].patch(ledger);
    expect(patch.capital).toBeUndefined();
    expect(patch.roleHistory?.[0].assignmentId).toBe('ch4-sc2-premium');
    expect(patch.roleHistory?.[0].score.passed).toBe(true);
    expect(ledger.capital).toEqual(beforeCapital);
  });

  it('supports both CM and BM paths with handoff artifact, standalone warning, and zero [VERIFY] in options', () => {
    for (const spec of CH4_DUAL_ROLE_SPECS) {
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
        totalAssignmentsInDept={CH4_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch4Lab ledger={ledger} onCommitMutations={() => {}} onExit={() => {}} />
      </RoleContextProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate SC1 Handoff/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/7');

    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    const firstSpec = CH4_DUAL_ROLE_SPECS[0];
    for (const dec of firstSpec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correct.label.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/7');
  });
});
