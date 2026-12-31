import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CH12_BOARD_POWERS_CATALOGUE,
  CH12_BOARD_POWERS_MODULES,
  CH12_LAW_REFERENCES,
  CH12_STORAGE_KEY,
  getCh12Module,
} from '../../src/data/corp/caFinal/ch12BoardPowers';
import { CH11_DIRECTORS_MODULES } from '../../src/data/corp/caFinal/ch11Directors';
import { Ch12BoardPowersLab } from '../../src/components/corp-engine/secwise/Ch12BoardPowersLab';

describe('CA Final Chapter XII (Board Meetings & Powers, Sec. 173–195) — 8 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 8 distinct dual-role modules with zero company/mechanic overlap across Ch XI & XII', () => {
    expect(CH12_BOARD_POWERS_MODULES).toHaveLength(8);
    expect(CH12_BOARD_POWERS_CATALOGUE).toHaveLength(8);
    expect(CH12_LAW_REFERENCES.length).toBeGreaterThanOrEqual(8);

    const ids = new Set(CH12_BOARD_POWERS_MODULES.map((m) => m.id));
    const companies = new Set(CH12_BOARD_POWERS_MODULES.map((m) => m.companyProfile.name));
    const mechanics = new Set(CH12_BOARD_POWERS_MODULES.map((m) => m.companyProfile.primaryMechanic));
    expect(ids.size).toBe(8);
    expect(companies.size).toBe(8);
    expect(mechanics.size).toBe(8);

    // Confirm distinct company profiles vs Chapter XI
    const ch11Companies = new Set(CH11_DIRECTORS_MODULES.map((m) => m.companyProfile.name));
    for (const name of companies) {
      expect(ch11Companies.has(name)).toBe(false);
    }

    for (const m of CH12_BOARD_POWERS_MODULES) {
      expect(getCh12Module(m.id)?.id).toBe(m.id);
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
    render(<Ch12BoardPowersLab initialModuleId="ch12-m3-powers-179-180" onExit={() => {}} />);

    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    // Switch to BM before CM completion -> amber banner with Switch to CM Now
    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    expect(screen.getByTestId('deepcase-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('completes CM -> handoffArtifact -> BM flow and persists under deepcase:ch12:v1', () => {
    const mod = getCh12Module('ch12-m7-sec188-rpt')!;
    render(<Ch12BoardPowersLab initialModuleId={mod.id} onExit={() => {}} />);

    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correctOpt.label).closest('button')!);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    const saved = window.localStorage.getItem(CH12_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
