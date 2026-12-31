import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Ch4SectionWiseLab } from '../../src/components/corp-engine/secwise/Ch4SectionWiseLab';
import { SectionWiseWorkbench } from '../../src/components/corp-engine/secwise/SectionWiseWorkbench';
import {
  CH4_SECTION_CATALOGUE,
  CH4_SECWISE_MODULES,
  CH4_SECWISE_TOTAL_CORE_DECISIONS,
  SECWISE_NO_CM_BANNER,
  SECWISE_STORAGE_KEY,
  SECWISE_TEACHING_BANNER,
  SECWISE_VERIFY_ITEMS,
} from '../../src/data/corp/secwise';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

function getLedgerKeysSnapshot(): Record<string, string | null> {
  const snap: Record<string, string | null> = {};
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith('ledger:')) {
      snap[key] = window.localStorage.getItem(key);
    }
  }
  return snap;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('Ch IV — Share Capital (Section-Wise) dual-role workbenches', () => {
  it('index renders 7 separate section cards, 8 VERIFY items, and enforces CM/BM role-select before decisions', () => {
    window.localStorage.setItem('ledger:aarav:sentinel', 'UNCHANGED');
    const beforeLedger = getLedgerKeysSnapshot();

    render(<Ch4SectionWiseLab onExit={() => {}} />);

    expect(screen.getByText(/Ch IV — Share Capital \(Section-Wise\)/i)).toBeTruthy();
    expect(CH4_SECTION_CATALOGUE).toHaveLength(7);
    expect(CH4_SECWISE_MODULES).toHaveLength(7);
    expect(CH4_SECWISE_TOTAL_CORE_DECISIONS).toBe(30);
    expect(SECWISE_VERIFY_ITEMS).toHaveLength(8);

    for (const entry of CH4_SECTION_CATALOGUE) {
      expect(screen.getByTestId(`secwise-card-${entry.id}`)).toBeTruthy();
    }

    // Open law index drawer and confirm 8 VERIFY items
    fireEvent.click(screen.getByRole('button', { name: /Section-Wise Law Index \(8 VERIFY\)/i }));
    expect(screen.getByText(/8 items marked VERIFY/i)).toBeTruthy();

    // Opening a card shows role selection FIRST (before any decision options)
    fireEvent.click(screen.getByRole('button', { name: /Open Sec 61$/i }));
    expect(screen.getByTestId('secwise-role-select')).toBeTruthy();
    expect(screen.getByTestId('secwise-pick-cm')).toBeTruthy();
    expect(screen.getByTestId('secwise-pick-bm')).toBeTruthy();
    expect(screen.getByTestId('secwise-teaching-banner').textContent).toContain(
      SECWISE_TEACHING_BANNER
    );

    // Pick BM before CM -> shows warning banner
    fireEvent.click(screen.getByTestId('secwise-pick-bm'));
    expect(screen.getByTestId('secwise-no-cm-banner').textContent).toContain(SECWISE_NO_CM_BANNER);
    expect(screen.queryByTestId('secwise-handoff-artifact')).toBeNull();

    // Zero ledger mutations
    expect(getLedgerKeysSnapshot()).toEqual(beforeLedger);
  });

  it.each(CH4_SECWISE_MODULES.map((m) => [m.id, m] as const))(
    'route %s: renders teaching banner, enforces 4-option dual-role structure, persists CM handoff, and leaves Aarav ledger untouched',
    (moduleId, mod) => {
      window.localStorage.setItem('ledger:aarav:sentinel', 'UNCHANGED');
      const beforeLedger = getLedgerKeysSnapshot();

      // Structural verification: 4 options per decision, exactly 1 correct, zero mutations
      const allDecisions = [
        ...mod.cmPath.decisions,
        ...mod.bmPath.decisions,
        mod.bmPath.standaloneDecision,
      ];
      expect(mod.ledgerMutations).toBe('none');
      expect(mod.bmPath.decisions[0].isHandoffCheck).toBe(true);
      for (const d of allDecisions) {
        expect(d.options).toHaveLength(4);
        expect(d.options.filter((o) => o.isCorrect)).toHaveLength(1);
      }

      render(<Ch4SectionWiseLab initialModuleId={moduleId} onExit={() => {}} />);

      expect(screen.getByTestId('secwise-teaching-banner').textContent).toContain(
        SECWISE_TEACHING_BANNER
      );
      expect(screen.getByTestId('secwise-role-select')).toBeTruthy();

      // Pick CM path, answer all decisions correctly, submit
      fireEvent.click(screen.getByTestId('secwise-pick-cm'));
      for (const d of mod.cmPath.decisions) {
        const correctOpt = d.options.find((o) => o.isCorrect)!;
        fireEvent.click(
          screen.getByRole('button', { name: new RegExp(escapeRegex(correctOpt.label.slice(0, 42))) })
        );
      }
      fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));

      // Verify persisted handoff artifact under secwise:ch4:v1
      const stored = JSON.parse(window.localStorage.getItem(SECWISE_STORAGE_KEY) || '{}');
      expect(stored.modules?.[moduleId]?.handoff?.cmCompleted).toBe(true);
      expect(stored.modules?.[moduleId]?.handoff?.artifact?.title).toBe(
        mod.cmPath.handoffArtifact.title
      );

      // Switch to BM via handoff CTA -> displays handoff artifact + HANDOFF CHECK badge
      fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
      expect(screen.queryByTestId('secwise-no-cm-banner')).toBeNull();
      expect(screen.getByTestId('secwise-handoff-artifact').textContent).toContain(
        mod.cmPath.handoffArtifact.title
      );
      expect(screen.getByText('HANDOFF CHECK')).toBeTruthy();

      // Zero ledger mutations
      expect(getLedgerKeysSnapshot()).toEqual(beforeLedger);
    }
  );

  it('regression: selecting CM never renders secwise-no-cm-banner, always renders module.cmPath.decisions, and Switch to CM Now works', () => {
    const mod = CH4_SECWISE_MODULES[0];
    render(<Ch4SectionWiseLab initialModuleId={mod.id} onExit={() => {}} />);

    // Select CM card -> never shows no-CM banner and renders every CM decision prompt
    fireEvent.click(screen.getByTestId('secwise-pick-cm'));
    expect(screen.queryByTestId('secwise-no-cm-banner')).toBeNull();
    for (const d of mod.cmPath.decisions) {
      expect(screen.getByText(d.prompt)).toBeTruthy();
    }

    // Switch to BM before CM completion -> shows warning banner with Switch to CM Now button
    fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
    expect(screen.getByTestId('secwise-no-cm-banner')).toBeTruthy();

    // Clicking Switch to CM Now returns directly to CM and hides the banner
    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('secwise-no-cm-banner')).toBeNull();
    for (const d of mod.cmPath.decisions) {
      expect(screen.getByText(d.prompt)).toBeTruthy();
    }

    cleanup();

    // Passing initialRole='BM' on an uncompleted module defaults safely to CM
    render(
      <SectionWiseWorkbench
        module={mod}
        moduleState={{}}
        initialRole="BM"
        onSaveCm={() => {}}
        onSaveBm={() => {}}
        onBack={() => {}}
      />
    );
    expect(screen.queryByTestId('secwise-no-cm-banner')).toBeNull();
    for (const d of mod.cmPath.decisions) {
      expect(screen.getByText(d.prompt)).toBeTruthy();
    }
  });
});
