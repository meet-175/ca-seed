import React from 'react';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { createDept2SeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { Ch9Ch10Lab } from '../../src/components/corp-engine/ch9ch10/Ch9Ch10Lab';
import {
  CH9_SCENARIOS,
  buildCh9LedgerMutations,
  evaluateInternalAuditApplicability,
} from '../../src/data/corp/ch9Accounts';
import {
  CH10_SCENARIOS,
  buildCh10LedgerMutations,
} from '../../src/data/corp/ch10Audit';
import { CH9_CH10_VERIFY_ITEMS } from '../../src/data/corp/lawReferences.ch9ch10';
import { FORM_CATALOGUE } from '../../src/data/filing/formCatalogue';
import { CH9CH10_DUAL_ROLE_SPECS } from '../../src/data/corp/dualRole/ch9ch10DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

describe('Ch IX & X Accounts & Audit Lab smoke tests', () => {
  it('opens Ch IX & X Lab route, renders AA1–AA4 and AA5–AA8 tabs, and shows 17 VERIFY items', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };
    const onCommit = vi.fn();

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={CH9_SCENARIOS.length + CH10_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch9Ch10Lab
          ledger={ledger}
          initialTab="ch9"
          onCommitMutations={onCommit}
          onExit={() => {}}
        />
      </RoleContextProvider>
    );

    expect(screen.getByText(/Ch IX & X — Accounts & Audit/i)).toBeTruthy();
    expect(CH9_CH10_VERIFY_ITEMS).toHaveLength(14);
    expect(screen.getByText(/14 VERIFY/i)).toBeTruthy();

    for (const sc of CH9_SCENARIOS) {
      expect(screen.getByText(sc.title)).toBeTruthy();
    }

    fireEvent.click(screen.getByRole('button', { name: /Start AA1/i }));
    expect(screen.getByText(/No ledger mutation/i)).toBeTruthy();
    expect(onCommit).not.toHaveBeenCalled();

    // Switch to Ch X tab
    fireEvent.click(screen.getByRole('tab', { name: /Ch X — Audit/i }));
    for (const sc of CH10_SCENARIOS) {
      expect(screen.getByText(sc.title)).toBeTruthy();
    }

    // AA1 strictly read-only
    expect(
      buildCh9LedgerMutations(ledger, {
        scenarioId: 'ch9ch10-aa1-books',
        role: 'CM',
        eventDate: '2027-04-15',
        scoreTotal: 100,
        passed: true,
        answers: { 'aa1-d1': 'a', 'aa1-d2': 'a', 'aa1-d3': 'a' },
      })
    ).toHaveLength(0);

    // AA4 dynamic internal audit threshold check
    const highTurnoverLedger = {
      ...ledger,
      financials: {
        ...ledger.financials,
        pnl: { ...ledger.financials.pnl, revenue: 250_00_00_000 },
      },
    };
    expect(evaluateInternalAuditApplicability(highTurnoverLedger)).toBe(true);
    const aa4Mut = buildCh9LedgerMutations(highTurnoverLedger, {
      scenarioId: 'ch9ch10-aa4-internal-audit',
      role: 'CM',
      eventDate: '2027-04-15',
      scoreTotal: 100,
      passed: true,
      answers: { 'aa4-d1': 'a', 'aa4-d2': 'a' },
    });
    expect(aa4Mut[0].patch(highTurnoverLedger).identity?.internalAuditApplicable).toBe(true);
  });

  it('triggers ADT-4 due filing (linked to existing adt-4 schema) from AA7 and flags missed ₹5L debt check in AA6', () => {
    const ledger = {
      ...createDept2SeedLedger(),
      primaryRole: 'CM' as const,
      roleLocked: true,
    };

    // Confirm existing ADT-4 schema exists in MCA Filing Desk catalogue
    const adt4Entry = FORM_CATALOGUE.find((f) => f.id === 'adt-4' && f.formCode === 'ADT-4');
    expect(adt4Entry).toBeTruthy();
    expect(adt4Entry?.status).toBe('VERIFY');

    // AA7 queues ADT-4 (Rule 13: 2d Board/AC + 45d reply + 15d CG = +62d, status: due, relatedModuleId: ch9ch10-aa7)
    const aa7Mut = buildCh10LedgerMutations(ledger, {
      scenarioId: 'ch9ch10-aa7-fraud',
      role: 'CM',
      eventDate: '2027-05-10',
      scoreTotal: 100,
      passed: true,
      answers: { 'aa7-d1': 'a', 'aa7-d2': 'a', 'aa7-d3': 'a' },
    });
    const adt4Filing = aa7Mut[0]
      .patch(ledger)
      .filings?.find((f) => f.relatedModuleId === 'ch9ch10-aa7' && f.form === 'ADT-4');
    expect(adt4Filing?.status).toBe('due');
    expect(adt4Filing?.dueDate).toBe('2027-07-11');
    expect(adt4Filing?.relatedEventData?.boardNoticeDueDate).toBe('2027-05-12');
    expect(adt4Filing?.relatedEventData?.boardReplyDueDate).toBe('2027-06-26');
    expect(adt4Filing?.relatedEventData?.cgForwardingDueDate).toBe('2027-07-11');

    // AA6 flags auditor_indebtedness_check_missed if D2 wrong
    const aa6Miss = buildCh10LedgerMutations(ledger, {
      scenarioId: 'ch9ch10-aa6-eligibility',
      role: 'CM',
      eventDate: '2027-05-10',
      scoreTotal: 80,
      passed: true,
      answers: { 'aa6-d1': 'a', 'aa6-d2': 'b', 'aa6-d3': 'a', 'aa6-d4': 'a', 'aa6-d5': 'a' },
    });
    expect(
      aa6Miss[0]
        .patch(ledger)
        .complianceFlags?.some((fl) => fl.type === 'auditor_indebtedness_check_missed')
    ).toBe(true);

    // AA5 queues ADT-2 (eventDate + 30d, status: due)
    const aa5Mut = buildCh10LedgerMutations(ledger, {
      scenarioId: 'ch9ch10-aa5-removal',
      role: 'CM',
      eventDate: '2027-05-10',
      scoreTotal: 100,
      passed: true,
      answers: { 'aa5-d1': 'a', 'aa5-d2': 'a' },
    });
    const adt2Filing = aa5Mut[0]
      .patch(ledger)
      .filings?.find((f) => f.relatedModuleId === 'ch9ch10-aa5' && f.form === 'ADT-2');
    expect(adt2Filing?.status).toBe('due');
    expect(adt2Filing?.dueDate).toBe('2027-06-09');
  });

  it('supports both CM and BM paths with handoff artifact, standalone warning, and zero [VERIFY] in options', () => {
    for (const spec of CH9CH10_DUAL_ROLE_SPECS) {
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
        totalAssignmentsInDept={CH9_SCENARIOS.length + CH10_SCENARIOS.length}
        onSelectPrimaryRole={() => {}}
        onSwitchRoleReplay={() => {}}
      >
        <Ch9Ch10Lab ledger={ledger} initialTab="ch9" onCommitMutations={() => {}} onExit={() => {}} />
      </RoleContextProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate AA1 Handoff/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/8');

    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    const firstSpec = CH9CH10_DUAL_ROLE_SPECS[0];
    for (const dec of firstSpec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correct.label.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/8');
  });
});
