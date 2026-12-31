import React from 'react';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { createSeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { Ch1Ch2Lab } from '../../src/components/corp-engine/ch1ch2/Ch1Ch2Lab';
import { buildCh2LedgerMutations } from '../../src/data/corp/ch2IncorporationGaps';
import { CH1_CH2_VERIFY_ITEMS } from '../../src/data/corp/lawReferences.ch1ch2';
import { CH1CH2_DUAL_ROLE_SPECS } from '../../src/data/corp/dualRole/ch1ch2DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

describe('Ch I & II Lab route smoke tests', () => {
  it('opens Ch I Entity Types route, shows VERIFY badge, and does not mutate ledger', () => {
    const ledger = { ...createSeedLedger(), primaryRole: 'CM' as const, roleLocked: true };
    const onCommit = vi.fn();

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={3}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch1Ch2Lab
          ledger={ledger}
          initialTab="ch1"
          onCommitMutations={onCommit}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(screen.getByText(/Ch I & II — Entity Types & Incorporation/i)).toBeTruthy();
    expect(screen.getByText(new RegExp(`${CH1_CH2_VERIFY_ITEMS.length} VERIFY`, 'i'))).toBeTruthy();
    expect(screen.getByText(/Entity Type Triage/i)).toBeTruthy();
    expect(screen.getByText(/KMP & Officer in Default/i)).toBeTruthy();
    expect(screen.getByText(/Small Company Thresholds/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Start 1A/i }));
    expect(screen.getByText(/No Ledger Mutation/i)).toBeTruthy();
    expect(onCommit).not.toHaveBeenCalled();
  });

  it('opens Ch II Incorporation Gaps route, shows already-incorporated Sec. 8 banner, and guards sec8License mutation', () => {
    const preIncLedger = { ...createSeedLedger(), primaryRole: 'CM' as const, roleLocked: true };
    const incPvtLedger = {
      ...preIncLedger,
      identity: { ...preIncLedger.identity, incorporationDate: '2027-04-01', status: 'Active' as const },
    };

    // Pre-incorporation draft (incorporationDate: 'PENDING') may receive Sec. 8 licence
    const preIncMutations = buildCh2LedgerMutations(preIncLedger, {
      scenarioId: 'ch2-2a-sec8',
      role: 'CM',
      eventDate: '2027-04-01',
      scoreTotal: 100,
      passed: true,
      draftPassed: true,
    });
    expect(preIncMutations).toHaveLength(1);
    expect(preIncMutations[0].patch(preIncLedger).identity?.sec8License).toBe(true);

    // Incorporated company (Pvt or Public) must NEVER receive Sec. 8 mutation retrospectively
    const incMutations = buildCh2LedgerMutations(incPvtLedger, {
      scenarioId: 'ch2-2a-sec8',
      role: 'CM',
      eventDate: '2027-04-01',
      scoreTotal: 100,
      passed: true,
      draftPassed: true,
    });
    expect(incMutations).toHaveLength(0);

    const sec12Mutations = buildCh2LedgerMutations(incPvtLedger, {
      scenarioId: 'ch2-2b-sec12',
      role: 'CM',
      eventDate: '2027-04-01',
      scoreTotal: 100,
      passed: true,
      newOfficeAddress: 'Vadodara Tower, Gujarat',
    });
    expect(sec12Mutations[0].patch(incPvtLedger).identity?.registeredOfficeAddress).toBe('Vadodara Tower, Gujarat');

    const sec13Mutations = buildCh2LedgerMutations(incPvtLedger, {
      scenarioId: 'ch2-2c-sec13',
      role: 'CM',
      eventDate: '2027-04-01',
      scoreTotal: 100,
      passed: true,
      newCompanyName: 'Aarav Mobility Private Limited',
    });
    expect(sec13Mutations[0].patch(incPvtLedger).identity?.name).toBe('Aarav Mobility Private Limited');

    render(
      <RoleContextProvider
        ledger={incPvtLedger}
        totalAssignmentsInDept={5}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch1Ch2Lab
          ledger={incPvtLedger}
          initialTab="ch2"
          initialScenarioId="ch2-2a-sec8"
          onCommitMutations={() => {}}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(
      screen.getByText(/Aarav is already incorporated — the Sec 8 licence is granted at the incorporation stage under Sec 8\(1\)/i)
    ).toBeTruthy();
  });

  it('supports both CM and BM paths with handoff artifact, standalone warning, and zero [VERIFY] in options', () => {
    for (const spec of CH1CH2_DUAL_ROLE_SPECS) {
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

    const ledger = { ...createSeedLedger(), primaryRole: 'CM' as const, roleLocked: true };
    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={3}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch1Ch2Lab ledger={ledger} initialTab="ch1" onCommitMutations={() => {}} onExit={() => {}} />
      </RoleContextProvider>
    );

    // Open BM before CM -> standalone warning shown
    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();
    expect(screen.getByText(/Standalone Board Decision/i)).toBeTruthy();

    // Switch back to CM, save handoff artifact -> CM counter increments
    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate 1A Handoff/i }));
    expect(screen.getByText(/CM Saved/i)).toBeTruthy();
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/8');

    // Open BM review -> handoff card shown, submit BM -> BM counter increments independently
    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    expect(screen.getByText(/Cross-Role Handoff Check/i)).toBeTruthy();
    const firstSpec = CH1CH2_DUAL_ROLE_SPECS[0];
    for (const dec of firstSpec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correct.label.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/8');
  });
});
