import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CH18_LAW_REFERENCES,
  CH18_STORAGE_KEY,
  CH18_STRIKEOFF_CATALOGUE,
  CH18_STRIKEOFF_MODULES,
  getCh18Module,
} from '../../src/data/corp/caFinal/ch18StrikeOff';
import { CH11_DIRECTORS_MODULES } from '../../src/data/corp/caFinal/ch11Directors';
import { CH12_BOARD_POWERS_MODULES } from '../../src/data/corp/caFinal/ch12BoardPowers';
import { CH13_REMUNERATION_MODULES } from '../../src/data/corp/caFinal/ch13Remuneration';
import { CH14_INVESTIGATION_MODULES } from '../../src/data/corp/caFinal/ch14Investigation';
import { CH15_MERGERS_MODULES } from '../../src/data/corp/caFinal/ch15Mergers';
import { CH16_OPPRESSION_MODULES } from '../../src/data/corp/caFinal/ch16Oppression';
import { CH17_VALUERS_MODULES } from '../../src/data/corp/caFinal/ch17Valuers';
import { Ch18StrikeOffLab } from '../../src/components/corp-engine/secwise/Ch18StrikeOffLab';

describe('CA Final Chapter XVIII (Strike-Off & Revival, Sec. 248–252) — 5 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 5 distinct dual-role modules with zero company/mechanic overlap across Ch XI–XVIII', () => {
    expect(CH18_STRIKEOFF_MODULES).toHaveLength(5);
    expect(CH18_STRIKEOFF_CATALOGUE).toHaveLength(5);
    expect(CH18_LAW_REFERENCES.length).toBeGreaterThanOrEqual(6);

    const ids = new Set(CH18_STRIKEOFF_MODULES.map((m) => m.id));
    const companies = new Set(CH18_STRIKEOFF_MODULES.map((m) => m.companyProfile.name));
    const mechanics = new Set(CH18_STRIKEOFF_MODULES.map((m) => m.companyProfile.primaryMechanic));
    expect(ids.size).toBe(5);
    expect(companies.size).toBe(5);
    expect(mechanics.size).toBe(5);

    const priorCompanies = new Set([
      ...CH11_DIRECTORS_MODULES.map((m) => m.companyProfile.name),
      ...CH12_BOARD_POWERS_MODULES.map((m) => m.companyProfile.name),
      ...CH13_REMUNERATION_MODULES.map((m) => m.companyProfile.name),
      ...CH14_INVESTIGATION_MODULES.map((m) => m.companyProfile.name),
      ...CH15_MERGERS_MODULES.map((m) => m.companyProfile.name),
      ...CH16_OPPRESSION_MODULES.map((m) => m.companyProfile.name),
      ...CH17_VALUERS_MODULES.map((m) => m.companyProfile.name),
    ]);
    for (const name of companies) {
      expect(priorCompanies.has(name)).toBe(false);
    }

    for (const m of CH18_STRIKEOFF_MODULES) {
      expect(getCh18Module(m.id)?.id).toBe(m.id);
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
    render(<Ch18StrikeOffLab initialModuleId="ch18-m2-voluntary-stk2" onExit={() => {}} />);

    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    expect(screen.getByTestId('deepcase-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('completes CM -> handoffArtifact -> BM flow and persists under deepcase:ch18:v1', () => {
    const mod = getCh18Module('ch18-m5-sec252-revival')!;
    render(<Ch18StrikeOffLab initialModuleId={mod.id} onExit={() => {}} />);

    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correctOpt.label).closest('button')!);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    const saved = window.localStorage.getItem(CH18_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
