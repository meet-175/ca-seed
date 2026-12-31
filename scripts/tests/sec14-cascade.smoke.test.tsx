import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createDept3SeedLedger } from '../../src/data/corp/ledgerSeed';
import { getChapter3LockReason } from '../../src/data/corp/ch3LockGate';
import { resolveCommitteeApplicability } from '../../src/data/corp/committeeApplicabilityResolver';
import {
  buildSec14ConversionMutations,
  evaluateConversionUnlockCascade,
} from '../../src/components/corp-engine/ConversionUnlockCascade';
import { applyLedgerMutation } from '../../src/components/corp-engine/ledgerStorage';
import { recomputePaidUpCapital } from '../../src/utils/corp/ledgerHelpers';
import { DEPARTMENT_3_ASSIGNMENTS } from '../../src/data/corp/department3';
import { evaluateDeadlineAndExecution } from '../../src/components/corp-engine/DeadlineEngine';
import { buildDeterministicSrn } from '../../src/data/filing/sandboxConfigs';
import { Sec14ConversionWorkbench } from '../../src/components/corp-engine/Sec14ConversionWorkbench';
import { SEC14_DUAL_ROLE_SPECS } from '../../src/data/corp/dualRole/sec14DualRole';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(cleanup);

describe('Sec. 14 Conversion Cascade — End-to-End Smoke Trace', () => {
  it('propagates Private -> Public -> ₹50 Cr raise across CH3 gates, committees, Sec. 139(2), INC-27/MGT-14 due triggers, and Dept 3.1 rubric', () => {
    // 1. Seed post-Dept-3 private Aarav (paidUpCapital = ₹5,00,000)
    let ledger = createDept3SeedLedger();
    expect(ledger.identity.type).toBe('Pvt');
    expect(ledger.constitution.paidUpCapital).toBe(500_000);

    // 2. Public-only Chapter III modules locked; PA1, PA2, and CH3.12 (Rule 9A Demat Bridge) open
    expect(getChapter3LockReason('ch3-3', ledger)).toBeTruthy();
    expect(getChapter3LockReason('ch3-10', ledger)).toBeTruthy();
    expect(getChapter3LockReason('ch3_9', ledger)).toBeTruthy(); // Liability Tribunal (public-only in this repo)
    expect(getChapter3LockReason('ch3_13', ledger)).toBeTruthy(); // Capstone
    expect(getChapter3LockReason('pa1', ledger)).toBeNull();
    expect(getChapter3LockReason('pa2', ledger)).toBeNull();
    expect(getChapter3LockReason('ch3_12', ledger)).toBeNull(); // Demat Bridge & PAS-6 (both permitted)

    // 3. Committees inapplicable on private ₹5L company
    expect(resolveCommitteeApplicability('AC', ledger).applicable).toBe(false);
    expect(resolveCommitteeApplicability('NRC', ledger).applicable).toBe(false);
    expect(resolveCommitteeApplicability('SRC', ledger).applicable).toBe(false);
    expect(resolveCommitteeApplicability('CSR', ledger).applicable).toBe(false);
    expect(resolveCommitteeApplicability('RMC', ledger).applicable).toBe(false);

    // 4. Dept 3 Assignment 3.1 BM expects private exemption pre-conversion
    const dept3_1 = DEPARTMENT_3_ASSIGNMENTS.find((a) => a.id === 'ddc-3-1');
    expect(dept3_1).toBeTruthy();
    const bmExec = dept3_1!.bmPath.execute;
    expect(bmExec.getCorrectOptionId?.(ledger)).toBe('opt-private-exemption');
    const preConvEval = evaluateDeadlineAndExecution(
      bmExec,
      {
        selectedForms: [],
        calculatedDueDate: '',
        boardDecisionId: 'opt-private-exemption',
        justificationText: 'Under Sec. 180 and GSR 464(E), a private company is exempt and a Board Resolution suffices.',
      },
      ledger
    );
    expect(preConvEval.formsCorrect).toBe(true);

    // 5. Run Sec. 14 conversion mutation
    const { mutations } = buildSec14ConversionMutations(ledger, {
      actorRole: 'CM',
      eventDate: '2028-03-15',
      decisionScore: 20,
      passedCount: 10,
    });
    for (const mut of mutations) {
      ledger = applyLedgerMutation(ledger, mut);
    }

    // 6. Identity flipped to Public & LTD CIN; paid-up still ₹5L
    expect(ledger.identity.type).toBe('Public');
    expect(ledger.identity.cin).toContain('LTD');
    expect(ledger.identity.name).toBe('Aarav Technologies Limited');
    expect(ledger.constitution.paidUpCapital).toBe(500_000);

    // 6b. INC-27 triggered as 'due' (no SRN yet) with inc27_not_filed flag active
    const inc27Due = ledger.filings.find(
      (f) => f.form === 'INC-27' && f.relatedModuleId === 'sec14-conversion'
    );
    expect(inc27Due).toBeTruthy();
    expect(inc27Due?.status).toBe('due');
    expect(inc27Due?.dueDate).toBe('2028-05-14');
    expect(inc27Due?.srn).toBeUndefined();
    expect(
      ledger.complianceFlags.some((fl) => fl.type === 'inc27_not_filed' && !fl.resolved)
    ).toBe(true);

    // 6c. MGT-14 triggered as 'due' (30d under Sec. 117(3)) for conversion SR
    const mgt14Due = ledger.filings.find(
      (f) => f.form === 'MGT-14' && f.relatedModuleId === 'sec14-conversion'
    );
    expect(mgt14Due).toBeTruthy();
    expect(mgt14Due?.status).toBe('due');
    expect(mgt14Due?.dueDate).toBe('2028-04-14');

    // 6d. Pending banner appears before filing INC-27
    const { rerender } = render(
      <Sec14ConversionWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
        onOpenFilingDesk={() => {}}
        onExit={() => {}}
      />
    );
    expect(
      screen.getByText(/INC-27 filing pending — due by 2028-05-14/i)
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: /File INC-27 →/i })).toBeTruthy();

    // 6e. Complete INC-27 mock filing -> flips INC-27 to 'filed' with SRN and clears flag
    const mockInc27Srn = buildDeterministicSrn('INC-27', '2026');
    ledger = applyLedgerMutation(ledger, {
      actorRole: 'CM',
      assignmentId: 'sec14-conversion',
      action: 'Completed INC-27 sandbox walkthrough',
      detail: `Simulated SRN ${mockInc27Srn} generated.`,
      patch: (curr) => ({
        identity: { ...curr.identity, conversionRef: `INC-27:${mockInc27Srn}` },
        filings: curr.filings.map((f) =>
          f.form === 'INC-27' && f.status === 'due'
            ? { ...f, status: 'filed', filedDate: '2028-03-20', srn: mockInc27Srn }
            : f
        ),
        complianceFlags: curr.complianceFlags.map((fl) =>
          fl.type === 'inc27_not_filed' ? { ...fl, resolved: true } : fl
        ),
      }),
    });
    const inc27AfterMock = ledger.filings.find((f) => f.form === 'INC-27');
    expect(inc27AfterMock?.status).toBe('filed');
    expect(inc27AfterMock?.srn).toBe(mockInc27Srn);
    expect(
      ledger.complianceFlags.some((fl) => fl.type === 'inc27_not_filed' && !fl.resolved)
    ).toBe(false);

    rerender(
      <Sec14ConversionWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
        onOpenFilingDesk={() => {}}
        onExit={() => {}}
      />
    );
    expect(screen.getByText(/Conversion complete/i)).toBeTruthy();

    // 7. Public-only Chapter III modules now unlocked
    expect(getChapter3LockReason('ch3-3', ledger)).toBeNull();
    expect(getChapter3LockReason('ch3-10', ledger)).toBeNull();
    expect(getChapter3LockReason('ch3_9', ledger)).toBeNull();
    expect(getChapter3LockReason('ch3_13', ledger)).toBeNull();

    // 8. AC & NRC still inapplicable at ₹5L paid-up (threshold-gated on ₹10 Cr)
    const acPostConv = resolveCommitteeApplicability('AC', ledger);
    const nrcPostConv = resolveCommitteeApplicability('NRC', ledger);
    expect(acPostConv.applicable).toBe(false);
    expect(acPostConv.thresholdGap).toBeTruthy();
    expect(nrcPostConv.applicable).toBe(false);

    // 9. Post-conversion Dept 3.1 BM rubric flips to opt-public-sr
    expect(bmExec.getCorrectOptionId?.(ledger)).toBe('opt-public-sr');
    const postConvWrongEval = evaluateDeadlineAndExecution(
      bmExec,
      {
        selectedForms: [],
        calculatedDueDate: '',
        boardDecisionId: 'opt-private-exemption',
        justificationText: 'Claiming GSR 464(E) exemption after conversion to a public company.',
      },
      ledger
    );
    expect(postConvWrongEval.formsCorrect).toBe(false);
    const postConvRightEval = evaluateDeadlineAndExecution(
      bmExec,
      {
        selectedForms: [],
        calculatedDueDate: '',
        boardDecisionId: 'opt-public-sr',
        justificationText: 'Post conversion to public, Sec. 180(1)(c) requires SR and MGT-14 above paid-up plus reserves.',
      },
      ledger
    );
    expect(postConvRightEval.formsCorrect).toBe(true);

    // 10. Simulate CH3.13 ₹50 Cr equity raise with recomputePaidUpCapital
    ledger = recomputePaidUpCapital(
      {
        ...ledger,
        capital: {
          ...ledger.capital,
          shares: [
            ...ledger.capital.shares,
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

    // 11. paidUpCapital is now ₹50.05 Cr (500,500,000)
    expect(ledger.constitution.paidUpCapital).toBe(500_500_000);

    // 12. AC and NRC flip to applicable; SRC, CSR, RMC remain false
    expect(resolveCommitteeApplicability('AC', ledger).applicable).toBe(true);
    expect(resolveCommitteeApplicability('NRC', ledger).applicable).toBe(true);
    expect(resolveCommitteeApplicability('SRC', ledger).applicable).toBe(false);
    expect(resolveCommitteeApplicability('CSR', ledger).applicable).toBe(false);
    expect(resolveCommitteeApplicability('RMC', ledger).applicable).toBe(false);

    // 13. Unlock cascade reflects live AC, NRC, and Sec. 139(2) auditor rotation
    const cascade = evaluateConversionUnlockCascade(ledger);
    expect(cascade.ac.unlocked).toBe(true);
    expect(cascade.nrc.unlocked).toBe(true);
    expect(cascade.sec139Rotation.applicable).toBe(true);
  });

  it('supports both CM and BM paths with handoff artifact, standalone warning, and zero [VERIFY] in options', () => {
    const spec = SEC14_DUAL_ROLE_SPECS[0];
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

    const ledger = createDept3SeedLedger();
    render(
      <Sec14ConversionWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
        onOpenFilingDesk={() => {}}
        onExit={() => {}}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('dual-role-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Path/i }));
    fireEvent.click(screen.getByRole('button', { name: /Generate SEC-14 Handoff/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('CM: 1/1');

    fireEvent.click(screen.getByRole('button', { name: /Open BM Review/i }));
    expect(screen.getByTestId('bm-handoff-artifact-card')).toBeTruthy();
    for (const dec of spec.bmDecisions) {
      const correct = dec.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByRole('button', { name: new RegExp(correct.label.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Governance Review/i }));
    expect(screen.getByTestId('dual-role-banner').textContent).toContain('BM: 1/1');
  });
});
