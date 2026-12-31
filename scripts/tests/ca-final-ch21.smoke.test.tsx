import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CH21_LAW_REFERENCES,
  CH21_PRODUCER_CATALOGUE,
  CH21_PRODUCER_MODULES,
  CH21_STORAGE_KEY,
  getCh21Module,
} from '../../src/data/corp/caFinal/ch21Producer';
import { CH11_DIRECTORS_MODULES } from '../../src/data/corp/caFinal/ch11Directors';
import { CH12_BOARD_POWERS_MODULES } from '../../src/data/corp/caFinal/ch12BoardPowers';
import { CH13_REMUNERATION_MODULES } from '../../src/data/corp/caFinal/ch13Remuneration';
import { CH14_INVESTIGATION_MODULES } from '../../src/data/corp/caFinal/ch14Investigation';
import { CH15_MERGERS_MODULES } from '../../src/data/corp/caFinal/ch15Mergers';
import { CH16_OPPRESSION_MODULES } from '../../src/data/corp/caFinal/ch16Oppression';
import { CH17_VALUERS_MODULES } from '../../src/data/corp/caFinal/ch17Valuers';
import { CH18_STRIKEOFF_MODULES } from '../../src/data/corp/caFinal/ch18StrikeOff';
import { CH19_REPEALED_BRIDGE_MODULES } from '../../src/data/corp/caFinal/ch19RepealedBridge';
import { CH20_WINDING_UP_MODULES } from '../../src/data/corp/caFinal/ch20WindingUp';
import { Ch21ProducerLab } from '../../src/components/corp-engine/secwise/Ch21ProducerLab';

describe('CA Final Chapter XXI (Part I Conversion & Producer Companies) — 5 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 5 distinct dual-role modules with zero company/mechanic overlap across Ch XI–XXI', () => {
    expect(CH21_PRODUCER_MODULES).toHaveLength(5);
    expect(CH21_PRODUCER_CATALOGUE).toHaveLength(5);
    expect(CH21_LAW_REFERENCES.length).toBeGreaterThanOrEqual(6);

    const ids = new Set(CH21_PRODUCER_MODULES.map((m) => m.id));
    const companies = new Set(CH21_PRODUCER_MODULES.map((m) => m.companyProfile.name));
    const mechanics = new Set(CH21_PRODUCER_MODULES.map((m) => m.companyProfile.primaryMechanic));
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
      ...CH18_STRIKEOFF_MODULES.map((m) => m.companyProfile.name),
      ...CH19_REPEALED_BRIDGE_MODULES.map((m) => m.companyProfile.name),
      ...CH20_WINDING_UP_MODULES.map((m) => m.companyProfile.name),
    ]);
    for (const name of companies) {
      expect(priorCompanies.has(name)).toBe(false);
    }

    for (const m of CH21_PRODUCER_MODULES) {
      expect(getCh21Module(m.id)?.id).toBe(m.id);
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
    render(<Ch21ProducerLab initialModuleId="ch21-m3-producer-gov" onExit={() => {}} />);

    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    expect(screen.getByTestId('deepcase-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('completes CM -> handoffArtifact -> BM flow and persists under deepcase:ch21:v1', () => {
    const mod = getCh21Module('ch21-m5-producer-reorg')!;
    render(<Ch21ProducerLab initialModuleId={mod.id} onExit={() => {}} />);

    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correctOpt.label).closest('button')!);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    const saved = window.localStorage.getItem(CH21_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
