import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createDept3SeedLedger } from '../../src/data/corp/ledgerSeed';
import {
  DEPT5_ALL_SPECS,
  resolveDept5SpecByCode,
} from '../../src/data/corp/dualRole/dept5DualRole';
import { MeetingRoomWorkbench } from '../../src/components/corp-engine/MeetingRoomWorkbench';
import { CommitteeMeetingWorkbench } from '../../src/components/corp-engine/CommitteeMeetingWorkbench';
import { DebentureMeetingWorkbench } from '../../src/components/corp-engine/DebentureMeetingWorkbench';
import { Sec230CreditorsWorkbench } from '../../src/components/corp-engine/Sec230CreditorsWorkbench';
import { Sec354WindingUpWorkbench } from '../../src/components/corp-engine/Sec354WindingUpWorkbench';
import { RoleContextProvider, useCorpRole } from '../../src/components/corp-engine/RoleContext';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('Department 5 Dual-Role (CM + BM) upgrade smoke tests', () => {
  it('defines all 41 Dept 5 specs (26 CM_PRIMARY + 15 BM_PRIMARY) including M1–M12 with handoff checks, Dec 2026 amendments, and zero [VERIFY]', () => {
    expect(DEPT5_ALL_SPECS).toHaveLength(41);
    expect(DEPT5_ALL_SPECS.filter((s) => s.direction === 'CM_PRIMARY')).toHaveLength(26);
    expect(DEPT5_ALL_SPECS.filter((s) => s.direction === 'BM_PRIMARY')).toHaveLength(15);

    for (const spec of DEPT5_ALL_SPECS) {
      expect(spec.handoffArtifact.title).not.toMatch(/\[VERIFY\]/i);
      expect(spec.handoffArtifact.content).not.toMatch(/\[VERIFY\]/i);
      expect(spec.counterpartBriefing).not.toMatch(/\[VERIFY\]/i);
      expect(spec.counterpartDecisions.length).toBeGreaterThanOrEqual(2);
      expect(spec.counterpartDecisions.some((d) => d.isHandoffCheck)).toBe(true);

      for (const dec of [...spec.counterpartDecisions, spec.standaloneDecision]) {
        expect(dec.prompt).not.toMatch(/\[VERIFY\]/i);
        expect(dec.options).toHaveLength(4);
        expect(dec.options.filter((o) => o.isCorrect)).toHaveLength(1);
        for (const opt of dec.options) {
          expect(opt.label).not.toMatch(/\[VERIFY\]/i);
          expect(opt.citation).not.toMatch(/\[VERIFY\]/i);
        }
      }
    }

    // Core M1–M12 resolver checks
    for (let i = 1; i <= 12; i += 1) {
      expect(resolveDept5SpecByCode(`M${i}`)).toBeDefined();
    }

    // Dec 2026 amendment checks: Small Co ₹10 Cr / ₹100 Cr, CSR ZCZP SSE 10%, AOC-1/AOC-2 & Rule 8(5), electronic ADT-4
    const m1 = resolveDept5SpecByCode('M1')!;
    expect(m1.handoffArtifact.content).toMatch(/AOC-1/i);
    expect(m1.handoffArtifact.content).toMatch(/POSH/i);
    expect(m1.handoffArtifact.content).toMatch(/14 Jul 2025/i);

    const m2 = resolveDept5SpecByCode('M2')!;
    expect(m2.handoffArtifact.content).toMatch(/ADT-4/i);
    expect(m2.handoffArtifact.content).toMatch(/14 Jul 2025/i);

    const m515 = resolveDept5SpecByCode('M5.15')!;
    expect(m515.handoffArtifact.content).toMatch(/₹10 Cr/i);
    expect(m515.handoffArtifact.content).toMatch(/₹100 Cr/i);
    expect(m515.handoffArtifact.content).toMatch(/1 Dec 2025/i);

    const m524 = resolveDept5SpecByCode('M5.24')!;
    expect(m524.handoffArtifact.content).toMatch(/ZCZP/i);
    expect(m524.handoffArtifact.content).toMatch(/10%/i);
    expect(m524.handoffArtifact.content).toMatch(/27 May 2026/i);

    // Code suffix stripping resolver check
    expect(resolveDept5SpecByCode('M5.15-A')?.code).toBe('M5.15');
    expect(resolveDept5SpecByCode('CR2-B')?.code).toBe('CR2');
  });

  it('renders unified dual-role banner (0/41) on MeetingRoomWorkbench hub and supports switching roles', () => {
    const ledger = createDept3SeedLedger();
    render(
      <MeetingRoomWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
      />
    );

    const banner = screen.getByTestId('dual-role-banner');
    expect(banner.textContent).toContain('CM: 0/41');
    expect(banner.textContent).toContain('BM: 0/41');

    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 0/41');
  });

  it('allows free CM ↔ BM role switching in RoleContext even when roleLocked is true', () => {
    const switched: string[] = [];
    const lockedLedger = { ...createDept3SeedLedger(), primaryRole: 'CM' as const, roleLocked: true };
    function Harness() {
      const { currentRole, roleLocked, canSwitchRoleReplay, setCurrentRole } = useCorpRole();
      return (
        <div>
          <span data-testid="role-val">{currentRole}</span>
          <span data-testid="locked-val">{String(roleLocked)}</span>
          <span data-testid="switch-val">{String(canSwitchRoleReplay)}</span>
          <button type="button" onClick={() => setCurrentRole('BM')}>To BM</button>
          <button type="button" onClick={() => setCurrentRole('CM')}>To CM</button>
        </div>
      );
    }

    render(
      <RoleContextProvider
        ledger={lockedLedger}
        totalAssignmentsInDept={10}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={(next) => switched.push(next)}
      >
        <Harness />
      </RoleContextProvider>
    );

    expect(screen.getByTestId('role-val').textContent).toBe('CM');
    expect(screen.getByTestId('locked-val').textContent).toBe('false');
    expect(screen.getByTestId('switch-val').textContent).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'To BM' }));
    expect(screen.getByTestId('role-val').textContent).toBe('BM');
    expect(switched).toEqual(['BM']);

    fireEvent.click(screen.getByRole('button', { name: 'To CM' }));
    expect(screen.getByTestId('role-val').textContent).toBe('CM');
    expect(switched).toEqual(['BM', 'CM']);
  });

  it('completes CM_PRIMARY loop in DebentureMeetingWorkbench (CR1): standalone BM warning -> save CS note -> BM handoff review', () => {
    const ledger = createDept3SeedLedger();
    render(
      <DebentureMeetingWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
      />
    );

    // Start in CM -> handoff strip shown
    expect(screen.getByTestId('dept5-handoff-strip-cr1-debenture-meeting')).toBeTruthy();

    // Switch to BM before CS saves -> standalone warning shown
    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();
    expect(screen.getByText(/Standalone Board Decision/i)).toBeTruthy();

    // Switch back to CM, save CS note -> CM becomes 1/41
    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Save CR1 CM Note/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/41');

    // Switch to BM -> CS handoff card shown; submit Chairperson decisions -> BM becomes 1/41
    fireEvent.click(screen.getByRole('button', { name: /Open Chairperson \(BM\) Path/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    const cr1 = resolveDept5SpecByCode('CR1')!;
    for (const dec of cr1.counterpartDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(escapeRegex(correct.label.slice(0, 24))) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit Chairperson Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/41');
  });

  it('renders CR2 Sec. 230 and CR3 Sec. 354 dual-role panels cleanly', () => {
    const ledger = createDept3SeedLedger();

    const { unmount } = render(
      <Sec230CreditorsWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
      />
    );
    expect(screen.getByTestId('dept5-handoff-strip-cr2-sec230-creditors')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dept5-panel-bm-cr2-sec230-creditors')).toBeTruthy();
    unmount();
    window.localStorage.clear();

    render(
      <Sec354WindingUpWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
      />
    );
    expect(screen.getByTestId('dept5-handoff-strip-cr3-sec354-winding-up')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dept5-panel-bm-cr3-sec354-winding-up')).toBeTruthy();
  });

  it('completes BM_PRIMARY loop in CommitteeMeetingWorkbench (M5.22): CM CS compliance note unlocks Chairperson banner', () => {
    const ledger = createDept3SeedLedger();
    render(
      <CommitteeMeetingWorkbench
        ledger={ledger}
        role="BM"
        onCommitMutations={() => {}}
      />
    );

    // Starts in BM; CS handoff banner not present yet
    expect(screen.queryByTestId('dept5-cs-handoff-banner')).toBeNull();

    // Switch to CM -> CS Compliance panel shown
    fireEvent.click(screen.getByRole('button', { name: /^CM Path$/i }));
    expect(screen.getByTestId('dept5-panel-cm-m5-22-audit-committee')).toBeTruthy();

    const acSpec = resolveDept5SpecByCode('M5.22')!;
    for (const dec of acSpec.counterpartDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(escapeRegex(correct.label.slice(0, 24))) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit CS Compliance Checklist/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/41');

    // Return to BM -> CS compliance note ready banner is now visible to Chairperson
    fireEvent.click(screen.getByRole('button', { name: /Open Chairperson \(BM\) Path/i }));
    expect(screen.getByTestId('dept5-cs-handoff-banner')).toBeTruthy();
  });
});
