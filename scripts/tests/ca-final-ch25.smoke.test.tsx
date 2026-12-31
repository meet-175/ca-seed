import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CH25_LAW_REFERENCES,
  CH25_STATS_CATALOGUE,
  CH25_STATS_MODULES,
  CH25_STORAGE_KEY,
  getCh25Module,
} from '../../src/data/corp/caFinal/ch25Statistics';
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
import { CH21_PRODUCER_MODULES } from '../../src/data/corp/caFinal/ch21Producer';
import { CH23_GOVT_MODULES } from '../../src/data/corp/caFinal/ch23GovtCompanies';
import { CH24_REG_MODULES } from '../../src/data/corp/caFinal/ch24RegOffices';
import { Ch25StatisticsLab } from '../../src/components/corp-engine/secwise/Ch25StatisticsLab';

describe('CA Final Chapter XXV (Statistics & MSME Reporting, Sec. 405) — 5 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 5 distinct dual-role modules with zero company/mechanic overlap across Ch XI–XXV', () => {
    expect(CH25_STATS_MODULES).toHaveLength(5);
    expect(CH25_STATS_CATALOGUE).toHaveLength(5);
    expect(CH25_LAW_REFERENCES.length).toBeGreaterThanOrEqual(6);

    const ids = new Set(CH25_STATS_MODULES.map((m) => m.id));
    const companies = new Set(CH25_STATS_MODULES.map((m) => m.companyProfile.name));
    const mechanics = new Set(CH25_STATS_MODULES.map((m) => m.companyProfile.primaryMechanic));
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
      ...CH21_PRODUCER_MODULES.map((m) => m.companyProfile.name),
      ...CH23_GOVT_MODULES.map((m) => m.companyProfile.name),
      ...CH24_REG_MODULES.map((m) => m.companyProfile.name),
    ]);
    for (const name of companies) {
      expect(priorCompanies.has(name)).toBe(false);
    }

    for (const m of CH25_STATS_MODULES) {
      expect(getCh25Module(m.id)?.id).toBe(m.id);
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
    render(<Ch25StatisticsLab initialModuleId="ch25-m1-msme-form1" onExit={() => {}} />);

    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    expect(screen.getByTestId('deepcase-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('completes CM -> handoffArtifact -> BM flow and persists under deepcase:ch25:v1', () => {
    const mod = getCh25Module('ch25-m4-sec405-penalty')!;
    render(<Ch25StatisticsLab initialModuleId={mod.id} onExit={() => {}} />);

    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    const decisionPanel = screen.getByTestId('deepcase-panel-decisions');
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      const promptEl = screen.getByText(d.prompt);
      const card = promptEl.closest('section, article, div.rounded-xl') ?? decisionPanel;
      const btns = Array.from(card.querySelectorAll('button')).filter(
        (b) => b.textContent?.includes(correctOpt.label)
      );
      fireEvent.click(btns[0]);
    }

    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    const saved = window.localStorage.getItem(CH25_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
