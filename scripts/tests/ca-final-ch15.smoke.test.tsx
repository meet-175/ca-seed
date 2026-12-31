import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CH15_LAW_REFERENCES,
  CH15_MERGERS_CATALOGUE,
  CH15_MERGERS_MODULES,
  CH15_STORAGE_KEY,
  getCh15Module,
} from '../../src/data/corp/caFinal/ch15Mergers';
import { CH11_DIRECTORS_MODULES } from '../../src/data/corp/caFinal/ch11Directors';
import { CH12_BOARD_POWERS_MODULES } from '../../src/data/corp/caFinal/ch12BoardPowers';
import { CH13_REMUNERATION_MODULES } from '../../src/data/corp/caFinal/ch13Remuneration';
import { CH14_INVESTIGATION_MODULES } from '../../src/data/corp/caFinal/ch14Investigation';
import { Ch15MergersLab } from '../../src/components/corp-engine/secwise/Ch15MergersLab';

describe('CA Final Chapter XV (Compromises, Arrangements & Amalgamations, Sec. 230–240) — 7 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 7 distinct dual-role modules with zero company/mechanic overlap across Ch XI–XV', () => {
    expect(CH15_MERGERS_MODULES).toHaveLength(7);
    expect(CH15_MERGERS_CATALOGUE).toHaveLength(7);
    expect(CH15_LAW_REFERENCES.length).toBeGreaterThanOrEqual(9);

    const ids = new Set(CH15_MERGERS_MODULES.map((m) => m.id));
    const companies = new Set(CH15_MERGERS_MODULES.map((m) => m.companyProfile.name));
    const mechanics = new Set(CH15_MERGERS_MODULES.map((m) => m.companyProfile.primaryMechanic));
    expect(ids.size).toBe(7);
    expect(companies.size).toBe(7);
    expect(mechanics.size).toBe(7);

    const priorCompanies = new Set([
      ...CH11_DIRECTORS_MODULES.map((m) => m.companyProfile.name),
      ...CH12_BOARD_POWERS_MODULES.map((m) => m.companyProfile.name),
      ...CH13_REMUNERATION_MODULES.map((m) => m.companyProfile.name),
      ...CH14_INVESTIGATION_MODULES.map((m) => m.companyProfile.name),
    ]);
    for (const name of companies) {
      expect(priorCompanies.has(name)).toBe(false);
    }

    for (const m of CH15_MERGERS_MODULES) {
      expect(getCh15Module(m.id)?.id).toBe(m.id);
      expect(m.estimatedMinutes).toBe(120);
      expect(m.crossLinks.companiesActChapters.length).toBeGreaterThanOrEqual(2);
      expect(m.crossLinks.alliedLaws.length).toBeGreaterThanOrEqual(1);
      expect(m.exhibits.length).toBeGreaterThanOrEqual(4);
      expect(m.calculators.length).toBeGreaterThanOrEqual(2);
      expect(m.cmPath.decisions.length).toBeGreaterThanOrEqual(8);
      expect(m.bmPath.decisions.length).toBeGreaterThanOrEqual(8);
      expect(m.bmPath.decisions.filter((d) => d.isHandoffCheck).length).toBeGreaterThanOrEqual(2);
      expect(m.bmPath.standaloneDecision).toBeDefined();
      expect(m.cmPath.handoffArtifact.content.length).toBeGreaterThan(40);
      expect(m.draftingTask.requiredKeywords.length).toBeGreaterThanOrEqual(4);
      expect(m.adversarialChallenge.options).toHaveLength(4);
      expect(m.filingCascade.length).toBeGreaterThanOrEqual(3);
      expect(m.landmarkDebrief.length).toBeGreaterThanOrEqual(2);
      for (const opt of m.adversarialChallenge.options) {
        expect(opt.label).not.toMatch(/\[VERIFY\]/i);
      }
      for (const d of [...m.cmPath.decisions, ...m.bmPath.decisions]) {
        for (const opt of d.options) {
          expect(opt.label).not.toMatch(/\[VERIFY\]/i);
        }
      }
    }
  });

  it('defaults to CM when cmCompleted is false and toggles cleanly with no warning in CM', () => {
    render(<Ch15MergersLab initialModuleId="ch15-m3-sec233-fasttrack" onExit={() => {}} />);

    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    // Switch to BM before CM completion -> amber banner with Switch to CM Now
    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    expect(screen.getByTestId('deepcase-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('completes CM -> handoffArtifact -> BM flow and persists under deepcase:ch15:v1', () => {
    const mod = getCh15Module('ch15-m7-takeover-combo')!;
    render(<Ch15MergersLab initialModuleId={mod.id} onExit={() => {}} />);

    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correctOpt.label).closest('button')!);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    const saved = window.localStorage.getItem(CH15_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
