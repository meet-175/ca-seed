import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { PublicTrackLab } from '../../src/components/corp-engine/publicTrack/PublicTrackLab';
import {
  ALL_PLAYABLE_PUBLIC_MODULES,
  PLAYABLE_PUBLIC_MODULE_IDS,
  PUBLIC_TRACK_CATALOGUE,
  PUBLIC_TRACK_NO_CM_BANNER,
  PUBLIC_TRACK_STORAGE_KEY,
  PUBLIC_TRACK_TEACHING_BANNER,
  VINDHYA_ANCHOR_FACTS,
} from '../../src/data/corp/publicTrack';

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

describe('Public Company Track — Vindhya Tech Limited (PC-1 to PC-6)', () => {
  it('fixes Vindhya listed-with-6-members contradiction (now 1,450 members)', () => {
    const joined = VINDHYA_ANCHOR_FACTS.join(' ');
    expect(joined).toContain('1,450');
    expect(joined).not.toMatch(/Members:\s*6\b/i);
  });

  it('dashboard shows 46 playable cards (0 planned), ch3-pub group, CA Final badge on Ch XI–XII, and persists CM/BM role toggle', () => {
    window.localStorage.setItem('ledger:aarav:sentinel', 'UNCHANGED');
    const beforeLedger = getLedgerKeysSnapshot();

    render(<PublicTrackLab onExit={() => {}} />);

    expect(screen.getByText(/Public Company Track — Vindhya Tech Limited/i)).toBeTruthy();
    expect(screen.getByTestId('public-track-progress').textContent).toContain(
      'PC-1 to PC-6: 0 of 46 modules completed in CM role | 0 of 46 in BM role'
    );
    expect(PUBLIC_TRACK_CATALOGUE).toHaveLength(46);
    expect(PLAYABLE_PUBLIC_MODULE_IDS).toHaveLength(46);
    expect(ALL_PLAYABLE_PUBLIC_MODULES).toHaveLength(46);

    for (const entry of PUBLIC_TRACK_CATALOGUE) {
      expect(screen.getByTestId(`public-card-${entry.id}`)).toBeTruthy();
    }

    const playableEntries = PUBLIC_TRACK_CATALOGUE.filter((e) => e.status === 'playable');
    const plannedEntries = PUBLIC_TRACK_CATALOGUE.filter((e) => e.status === 'planned');
    expect(playableEntries).toHaveLength(46);
    expect(plannedEntries).toHaveLength(0);
    expect(screen.getByText(/Ch III — Public Offer Prospectus, Liability & Demat/i)).toBeTruthy();
    expect(screen.getByTestId('public-group-badge-ch11-12').textContent).toContain(
      'CA Final / Advanced Governance'
    );
    expect(screen.getAllByText(/CA Final \/ Advanced Governance/i).length).toBeGreaterThanOrEqual(6);

    // Open law index drawer
    fireEvent.click(screen.getByRole('button', { name: /Law Index/i }));
    expect(screen.getByText(/Public Company Track Legal References \(PC-1 to PC-6\)/i)).toBeTruthy();

    // Toggle CM -> BM and verify persistence
    const bmTab = screen.getByRole('tab', { name: /BM \(Board Member\)/i });
    fireEvent.click(bmTab);
    expect(bmTab.getAttribute('aria-selected')).toBe('true');
    const stored = JSON.parse(window.localStorage.getItem(PUBLIC_TRACK_STORAGE_KEY) || '{}');
    expect(stored.currentRole).toBe('BM');
    expect(getLedgerKeysSnapshot()).toEqual(beforeLedger);
  });

  it('has zero [VERIFY] markers in any option label, citation, prompt, or handoff artifact across all 46 modules', () => {
    for (const mod of ALL_PLAYABLE_PUBLIC_MODULES) {
      expect(mod.cmPath.handoffArtifact.content).not.toMatch(/\[VERIFY\]/i);
      expect(mod.cmPath.handoffArtifact.title).not.toMatch(/\[VERIFY\]/i);

      const allDecisions = [
        ...mod.cmPath.decisions,
        ...mod.bmPath.decisions,
        mod.bmPath.standaloneDecision,
      ];
      for (const d of allDecisions) {
        expect(d.prompt, `${mod.id}/${d.id} prompt`).not.toMatch(/\[VERIFY\]/i);
        expect(d.options).toHaveLength(4);
        expect(d.options.filter((o) => o.isCorrect)).toHaveLength(1);
        for (const o of d.options) {
          expect(o.label, `${mod.id}/${d.id}/${o.id} label`).not.toMatch(/\[VERIFY\]/i);
          expect(o.citation, `${mod.id}/${d.id}/${o.id} citation`).not.toMatch(/\[VERIFY\]/i);
        }
      }
    }
  });

  it.each(ALL_PLAYABLE_PUBLIC_MODULES.map((m) => [m.id, m] as const))(
    'module %s: completes CM path, saves handoff artifact, and switches to BM handoff check cleanly',
    (moduleId, mod) => {
      window.localStorage.setItem('ledger:aarav:sentinel', 'UNCHANGED');
      const beforeLedger = getLedgerKeysSnapshot();

      expect(mod.cmPath.decisions.length).toBeGreaterThanOrEqual(2);
      expect(mod.bmPath.decisions.length).toBeGreaterThanOrEqual(2);
      expect(mod.bmPath.decisions[0].isHandoffCheck).toBe(true);
      expect(mod.ledgerMutations).toBe('none');

      // Stored currentRole='BM' from another module must NOT carry over to an uncompleted module
      window.localStorage.setItem(
        PUBLIC_TRACK_STORAGE_KEY,
        JSON.stringify({ currentRole: 'BM', modules: {} })
      );
      render(<PublicTrackLab initialModuleId={moduleId} onExit={() => {}} />);
      expect(screen.getByTestId('public-track-teaching-banner').textContent).toContain(
        PUBLIC_TRACK_TEACHING_BANNER
      );
      expect(screen.queryByTestId('public-track-no-cm-banner')).toBeNull();

      // Explicitly switch to BM before CM -> warning banner + Switch to CM Now CTA
      fireEvent.click(screen.getByRole('button', { name: /^BM Path$/i }));
      expect(screen.getByTestId('public-track-no-cm-banner').textContent).toContain(
        PUBLIC_TRACK_NO_CM_BANNER
      );

      // Switch back to CM via banner button, answer all correctly, submit
      fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
      expect(screen.queryByTestId('public-track-no-cm-banner')).toBeNull();
      for (const d of mod.cmPath.decisions) {
        const correctOpt = d.options.find((o) => o.isCorrect)!;
        fireEvent.click(
          screen.getByRole('button', { name: new RegExp(escapeRegex(correctOpt.label)) })
        );
      }
      fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));

      const stored = JSON.parse(window.localStorage.getItem(PUBLIC_TRACK_STORAGE_KEY) || '{}');
      expect(stored.modules?.[moduleId]?.handoff?.cmCompleted).toBe(true);

      // Switch to BM via handoff button
      fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
      expect(screen.getByTestId('public-track-handoff-artifact').textContent).toContain(
        mod.cmPath.handoffArtifact.title
      );
      expect(screen.getByText('HANDOFF CHECK')).toBeTruthy();
      expect(getLedgerKeysSnapshot()).toEqual(beforeLedger);
    }
  );
});

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
