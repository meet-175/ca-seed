import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createDept3SeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { Chapter3Lab } from '../../src/components/corp-engine/Chapter3Lab';
import {
  CH3_DUAL_ROLE_SPECS,
  getCh3DualRoleSpec,
} from '../../src/data/corp/dualRole/ch3DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('Chapter III Dual-Role (CM + BM) upgrade smoke tests', () => {
  it('defines valid CM handoff + BM decisions + standalone decision with zero [VERIFY] across all 13 stations', () => {
    expect(CH3_DUAL_ROLE_SPECS).toHaveLength(13);

    for (const spec of CH3_DUAL_ROLE_SPECS) {
      expect(spec.handoffArtifact.content).not.toMatch(/\[VERIFY\]/i);
      expect(spec.bmDecisions.length).toBeGreaterThanOrEqual(2);
      expect(spec.bmDecisions.some((d) => d.isHandoffCheck)).toBe(true);

      for (const dec of [...spec.bmDecisions, spec.standaloneDecision]) {
        expect(dec.prompt).not.toMatch(/\[VERIFY\]/i);
        expect(dec.options).toHaveLength(4);
        expect(dec.options.filter((o) => o.isCorrect)).toHaveLength(1);
        for (const opt of dec.options) {
          expect(opt.label).not.toMatch(/\[VERIFY\]/i);
          expect(opt.citation).not.toMatch(/\[VERIFY\]/i);
        }
      }
    }

    // Verify Dec 2026 Rule 9B & Small Company thresholds in CH3.12
    const dematSpec = getCh3DualRoleSpec('ch3_12')!;
    expect(dematSpec.handoffArtifact.content).toMatch(/₹10 Cr/i);
    expect(dematSpec.handoffArtifact.content).toMatch(/₹100 Cr/i);
    expect(dematSpec.handoffArtifact.content).toMatch(/30 Jun 2025/i);
    expect(dematSpec.handoffArtifact.content).toMatch(/18-month rolling/i);
  });

  it('renders CM/BM badges on all hub cards, enforces Pvt locks, and completes PA1 dual-role loop', () => {
    const pvtLedger = { ...createDept3SeedLedger(), primaryRole: 'CM' as const, roleLocked: true };

    render(
      <RoleContextProvider
        ledger={pvtLedger}
        totalAssignmentsInDept={13}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Chapter3Lab
          ledger={pvtLedger}
          onCommitMutations={() => {}}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 0/13');
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 0/13');

    for (const spec of CH3_DUAL_ROLE_SPECS) {
      expect(screen.getByTestId(`ch3-badges-${spec.scenarioId}`)).toBeTruthy();
    }

    // Open PA1 (unlocked for Pvt)
    fireEvent.click(screen.getByRole('button', { name: /Open PA1 — Route Triage/i }));

    // Open BM before CM -> standalone warning shown
    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();
    expect(screen.getByText(/Standalone Board Decision/i)).toBeTruthy();

    // Switch to CM, save handoff -> CM updates to 1/13
    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate PA1 Handoff/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/13');

    // Open BM review -> handoff card shown, submit BM -> BM updates to 1/13
    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    const pa1Spec = getCh3DualRoleSpec('pa1')!;
    for (const dec of pa1Spec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(escapeRegex(correct.label.slice(0, 24))) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/13');

    // Back to hub -> PA1 badge shows both CM ✓ and BM ✓
    fireEvent.click(screen.getByRole('button', { name: /Back to Chapter III Hub/i }));
    const pa1Badge = screen.getByTestId('ch3-badges-pa1').textContent ?? '';
    expect(pa1Badge).toContain('CM ✓');
    expect(pa1Badge).toContain('BM ✓');
  });

  it('requires both CM compliance clearance and BM board authorisation for CH3.13 Capstone sign-off', () => {
    const publicLedger = {
      ...createDept3SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
      identity: { ...createDept3SeedLedger().identity, type: 'Public' as const },
    };

    render(
      <RoleContextProvider
        ledger={publicLedger}
        totalAssignmentsInDept={13}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Chapter3Lab
          ledger={publicLedger}
          initialTrack="ch3_13"
          onCommitMutations={() => {}}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(screen.getByTestId('ch3-capstone-dual-signoff').textContent).toContain('CM Compliance Pending');
    expect(screen.getByTestId('ch3-capstone-dual-signoff').textContent).toContain('BM Board Authorisation Pending');
    expect(screen.queryByText(/Dual-Role Capstone Complete/i)).toBeNull();

    // Save CM clearance only -> still not complete
    fireEvent.click(screen.getByRole('button', { name: /Generate CH3\.13 Handoff/i }));
    expect(screen.getByTestId('ch3-capstone-dual-signoff').textContent).toContain('CM Compliance Cleared');
    expect(screen.queryByText(/Dual-Role Capstone Complete/i)).toBeNull();

    // Complete BM authorisation -> now dual-role sign-off completes
    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    const capSpec = getCh3DualRoleSpec('ch3_13')!;
    for (const dec of capSpec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(escapeRegex(correct.label.slice(0, 24))) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByText(/Dual-Role Capstone Complete/i)).toBeTruthy();
  });
});
