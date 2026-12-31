import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  SEBI_CH8_DELISTING_CATALOGUE,
  SEBI_CH8_DELISTING_MODULES,
  SEBI_CH8_LAW_REFERENCES,
  SEBI_CH8_STORAGE_KEY,
  getSebiCh8Module,
} from '../../src/data/corp/sebi/sebiCh8Delisting';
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
import { CH25_STATS_MODULES } from '../../src/data/corp/caFinal/ch25Statistics';
import { CH26_NIDHI_MODULES } from '../../src/data/corp/caFinal/ch26Nidhis';
import { CH27_NCLT_MODULES } from '../../src/data/corp/caFinal/ch27Nclt';
import { CH28_SPECIAL_COURTS_MODULES } from '../../src/data/corp/caFinal/ch28SpecialCourts';
import { CH29_MISC_MODULES } from '../../src/data/corp/caFinal/ch29Misc';
import { IBC_CH1_PRELIM_MODULES } from '../../src/data/corp/ibc/ibcCh1Prelim';
import { IBC_CH2_INITIATION_MODULES } from '../../src/data/corp/ibc/ibcCh2Initiation';
import { IBC_CH3_MORATORIUM_MODULES } from '../../src/data/corp/ibc/ibcCh3Moratorium';
import { IBC_CH4_COC_MODULES } from '../../src/data/corp/ibc/ibcCh4Coc';
import { IBC_CH5_RESOLUTION_PLAN_MODULES } from '../../src/data/corp/ibc/ibcCh5ResolutionPlan';
import { IBC_CH6_LIQUIDATION_MODULES } from '../../src/data/corp/ibc/ibcCh6Liquidation';
import { IBC_CH7_PUFE_MODULES } from '../../src/data/corp/ibc/ibcCh7Pufe';
import { IBC_CH8_SPECIAL_MODULES } from '../../src/data/corp/ibc/ibcCh8Special';
import { SEBI_CH1_ACT_MODULES } from '../../src/data/corp/sebi/sebiCh1Act';
import { SEBI_CH2_SCRA_MODULES } from '../../src/data/corp/sebi/sebiCh2Scra';
import { SEBI_CH3_LODR_MODULES } from '../../src/data/corp/sebi/sebiCh3Lodr';
import { SEBI_CH4_ICDR_MODULES } from '../../src/data/corp/sebi/sebiCh4Icdr';
import { SEBI_CH5_SAST_MODULES } from '../../src/data/corp/sebi/sebiCh5Sast';
import { SEBI_CH6_PIT_MODULES } from '../../src/data/corp/sebi/sebiCh6Pit';
import { SEBI_CH7_BUYBACK_MODULES } from '../../src/data/corp/sebi/sebiCh7Buyback';
import { SebiCh8DelistingLab } from '../../src/components/corp-engine/secwise/SebiCh8DelistingLab';

describe('SEBI (Delisting) Regulations, 2021 (SEBI Ch 8) — 5 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 5 distinct dual-role modules with zero company/mechanic overlap across Ch XI–XXIX + IBC 1–8 + SEBI Ch 1–7', () => {
    expect(SEBI_CH8_DELISTING_MODULES).toHaveLength(5);
    expect(SEBI_CH8_DELISTING_CATALOGUE).toHaveLength(5);
    expect(SEBI_CH8_LAW_REFERENCES.length).toBeGreaterThanOrEqual(5);

    const ids = new Set(SEBI_CH8_DELISTING_MODULES.map((m) => m.id));
    const companies = new Set(
      SEBI_CH8_DELISTING_MODULES.map((m) => m.companyProfile.name)
    );
    const mechanics = new Set(
      SEBI_CH8_DELISTING_MODULES.map((m) => m.companyProfile.primaryMechanic)
    );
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
      ...CH25_STATS_MODULES.map((m) => m.companyProfile.name),
      ...CH26_NIDHI_MODULES.map((m) => m.companyProfile.name),
      ...CH27_NCLT_MODULES.map((m) => m.companyProfile.name),
      ...CH28_SPECIAL_COURTS_MODULES.map((m) => m.companyProfile.name),
      ...CH29_MISC_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH1_PRELIM_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH2_INITIATION_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH3_MORATORIUM_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH4_COC_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH5_RESOLUTION_PLAN_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH6_LIQUIDATION_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH7_PUFE_MODULES.map((m) => m.companyProfile.name),
      ...IBC_CH8_SPECIAL_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH1_ACT_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH2_SCRA_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH3_LODR_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH4_ICDR_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH5_SAST_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH6_PIT_MODULES.map((m) => m.companyProfile.name),
      ...SEBI_CH7_BUYBACK_MODULES.map((m) => m.companyProfile.name),
    ]);
    for (const name of companies) {
      expect(priorCompanies.has(name)).toBe(false);
    }

    for (const m of SEBI_CH8_DELISTING_MODULES) {
      expect(getSebiCh8Module(m.id)?.id).toBe(m.id);
      expect(m.estimatedMinutes).toBe(120);
      expect(m.crossLinks.companiesActChapters.length).toBeGreaterThanOrEqual(2);
      expect(m.crossLinks.alliedLaws.length).toBeGreaterThanOrEqual(1);
      expect(m.exhibits.length).toBeGreaterThanOrEqual(4);
      expect(m.calculators.length).toBeGreaterThanOrEqual(2);
      expect(m.cmPath.decisions.length).toBeGreaterThanOrEqual(8);
      expect(m.bmPath.decisions.length).toBeGreaterThanOrEqual(8);
      expect(
        m.bmPath.decisions.filter((d) => d.isHandoffCheck).length
      ).toBeGreaterThanOrEqual(2);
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
    render(
      <SebiCh8DelistingLab initialModuleId="delist-m1-init-gov" onExit={() => {}} />
    );

    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    expect(screen.getByTestId('deepcase-no-cm-banner')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('completes CM -> handoffArtifact -> BM flow and persists under deepcase:sebi-ch8:v1', () => {
    const mod = getSebiCh8Module('delist-m2-pricing-rbb')!;
    render(<SebiCh8DelistingLab initialModuleId={mod.id} onExit={() => {}} />);

    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    const decisionPanel = screen.getByTestId('deepcase-panel-decisions');
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      const promptEl = screen.getByText(d.prompt);
      const card =
        promptEl.closest('section, article, div.rounded-xl') ?? decisionPanel;
      const btns = Array.from(card.querySelectorAll('button')).filter((b) =>
        b.textContent?.includes(correctOpt.label)
      );
      fireEvent.click(btns[0]);
    }

    fireEvent.click(
      screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i })
    );
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    const saved = window.localStorage.getItem(SEBI_CH8_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
