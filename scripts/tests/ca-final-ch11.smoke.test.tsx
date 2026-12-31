import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CH11_DIRECTORS_CATALOGUE,
  CH11_DIRECTORS_MODULES,
  CH11_LAW_REFERENCES,
  CH11_STORAGE_KEY,
  getCh11Module,
} from '../../src/data/corp/caFinal/ch11Directors';
import { Ch11DirectorsLab } from '../../src/components/corp-engine/secwise/Ch11DirectorsLab';

describe('CA Final Chapter XI (Directors, Sec. 149–172) — 8 Deep Case Modules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('ships 8 distinct dual-role modules with unique companies and mechanics', () => {
    expect(CH11_DIRECTORS_MODULES).toHaveLength(8);
    expect(CH11_DIRECTORS_CATALOGUE).toHaveLength(8);
    expect(CH11_LAW_REFERENCES.length).toBeGreaterThanOrEqual(8);

    const ids = new Set(CH11_DIRECTORS_MODULES.map((m) => m.id));
    const companies = new Set(CH11_DIRECTORS_MODULES.map((m) => m.companyProfile.name));
    const mechanics = new Set(CH11_DIRECTORS_MODULES.map((m) => m.companyProfile.primaryMechanic));
    expect(ids.size).toBe(8);
    expect(companies.size).toBe(8);
    expect(mechanics.size).toBe(8);

    for (const m of CH11_DIRECTORS_MODULES) {
      expect(getCh11Module(m.id)?.id).toBe(m.id);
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
    }
  });

  it('defaults to CM when cmCompleted is false and never shows BM warning in CM mode', () => {
    render(<Ch11DirectorsLab initialModuleId="ch11-m1-composition" onExit={() => {}} />);

    // Default active view is Data Room in CM mode, with zero warning banner
    expect(screen.getByTestId('deepcase-panel-data_room')).toBeTruthy();
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();

    // Switch to BM before completing CM -> amber banner appears with one-click Switch button
    fireEvent.click(screen.getByTestId('deepcase-pick-bm'));
    const banner = screen.getByTestId('deepcase-no-cm-banner');
    expect(banner).toBeTruthy();

    // Click "Switch to CM Now" inside banner -> returns to CM and hides banner
    fireEvent.click(screen.getByRole('button', { name: /Switch to CM Now/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
  });

  it('persists CM completion, reveals handoffArtifact to BM, and writes to deepcase:ch11:v1', () => {
    const mod = getCh11Module('ch11-m2-independent')!;
    render(<Ch11DirectorsLab initialModuleId={mod.id} onExit={() => {}} />);

    // Step through Stage 2 Calculator verification
    fireEvent.click(screen.getByTestId('deepcase-stage-calculator'));
    expect(screen.getByTestId('deepcase-panel-calculator')).toBeTruthy();

    // Go to Stage 3 Decisions & pick correct option ('a') for all CM decisions
    fireEvent.click(screen.getByTestId('deepcase-stage-decisions'));
    for (const d of mod.cmPath.decisions) {
      const correctOpt = d.options.find((o) => o.isCorrect)!;
      const btn = screen.getByText(correctOpt.label).closest('button')!;
      fireEvent.click(btn);
    }

    // Submit CM Path
    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByTestId('deepcase-panel-filings')).toBeTruthy();

    // Verify localStorage persistence
    const saved = window.localStorage.getItem(CH11_STORAGE_KEY);
    expect(saved).toBeTruthy();
    expect(saved).toContain(mod.id);

    // Click "Review as BM ->" -> warning banner gone & handoffArtifact visible!
    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.queryByTestId('deepcase-no-cm-banner')).toBeNull();
    expect(screen.getByTestId('deepcase-handoff-artifact')).toBeTruthy();
  });
});
