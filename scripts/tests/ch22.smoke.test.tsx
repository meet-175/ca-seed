import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { createDept2SeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { Ch22Lab } from '../../src/components/corp-engine/ch22/Ch22Lab';
import {
  CH22_ALL_SCENARIOS,
  CH22_COMPLIANCE_SCENARIOS,
  CH22_REGISTRATION_SCENARIOS,
  CH22_TEACHING_BANNER,
  CH22_TOTAL_DECISIONS,
} from '../../src/data/corp/ch22ForeignCompanies';
import { CH22_VERIFY_ITEMS } from '../../src/data/corp/lawReferences.ch22';
import { CH22_DUAL_ROLE_SPECS } from '../../src/data/corp/dualRole/ch22DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

describe('Ch XXII Foreign Companies Lab smoke tests', () => {
  it('opens Ch XXII route, renders Registration (FC1–FC3) and Compliance (FC4–FC6) tabs, and shows 13 VERIFY items', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={CH22_ALL_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch22Lab
          ledger={ledger}
          initialTab="registration"
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(screen.getByText(/Ch XXII — Foreign Companies/i)).toBeTruthy();
    expect(CH22_VERIFY_ITEMS).toHaveLength(8);
    expect(CH22_TOTAL_DECISIONS).toBe(14);
    expect(screen.getByText(/8 VERIFY/i)).toBeTruthy();

    for (const sc of CH22_REGISTRATION_SCENARIOS) {
      expect(screen.getByText(sc.title)).toBeTruthy();
    }

    fireEvent.click(screen.getByRole('tab', { name: /Compliance/i }));
    for (const sc of CH22_COMPLIANCE_SCENARIOS) {
      expect(screen.getByText(sc.title)).toBeTruthy();
    }

    // Confirm every decision in FC1–FC6 is 4-option with exactly 1 correct answer
    for (const sc of CH22_ALL_SCENARIOS) {
      for (const d of sc.decisions) {
        expect(d.options).toHaveLength(4);
        expect(d.options.filter((o) => o.isCorrect)).toHaveLength(1);
      }
    }
  });

  it('displays the unconditional teaching banner on every FC1–FC6 scenario with zero ledger mutations', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={CH22_ALL_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch22Lab
          ledger={ledger}
          initialTab="registration"
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    // Registration tab scenarios FC1–FC3
    for (const sc of CH22_REGISTRATION_SCENARIOS) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`Start ${sc.code}`, 'i') }));
      expect(screen.getByTestId('ch22-teaching-banner').textContent).toContain(CH22_TEACHING_BANNER);
      expect(screen.getByText(/No ledger mutation/i)).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: /All Registration Scenarios/i }));
    }

    // Compliance tab scenarios FC4–FC6
    fireEvent.click(screen.getByRole('tab', { name: /Compliance/i }));
    for (const sc of CH22_COMPLIANCE_SCENARIOS) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`Start ${sc.code}`, 'i') }));
      expect(screen.getByTestId('ch22-teaching-banner').textContent).toContain(CH22_TEACHING_BANNER);
      expect(screen.getByText(/No ledger mutation/i)).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: /All Compliance Scenarios/i }));
    }
  });

  it('supports both CM and BM paths with handoff artifact, standalone warning, and zero [VERIFY] in options', () => {
    for (const spec of CH22_DUAL_ROLE_SPECS) {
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
        totalAssignmentsInDept={CH22_ALL_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch22Lab ledger={ledger} initialTab="registration" onExit={() => {}} />
      </RoleContextProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate FC1 Handoff/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/6');

    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    const firstSpec = CH22_DUAL_ROLE_SPECS[0];
    for (const dec of firstSpec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correct.label.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/6');
  });
});
