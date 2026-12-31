import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { GenericSectionWiseLab } from '../../src/components/corp-engine/secwise/GenericSectionWiseLab';
import { loadSecWiseState } from '../../src/components/corp-engine/secwise/SecWiseStore';
import {
  PVT_SECTIONS_CATALOGUE,
  PVT_SECTIONS_LAW_REFERENCES,
  PVT_SECTIONS_MODULES,
  PVT_SECTIONS_STORAGE_KEY,
  PVT_SECTIONS_VERIFY_ITEMS,
  getPvtSectionModule,
} from '../../src/data/corp/pvtSections';
import {
  INSTRUMENTS_CATALOGUE,
  INSTRUMENTS_LAW_REFERENCES,
  INSTRUMENTS_MODULES,
  INSTRUMENTS_STORAGE_KEY,
  INSTRUMENTS_VERIFY_ITEMS,
  getInstrumentModule,
} from '../../src/data/corp/instruments';
import {
  LLP_CATALOGUE,
  LLP_DP_RUBRIC_LABELS,
  LLP_LAW_REFERENCES,
  LLP_MODULES,
  LLP_STORAGE_KEY,
  LLP_TEACHING_BANNER,
  LLP_VERIFY_ITEMS,
  getLlpModule,
} from '../../src/data/corp/llp';
import type { SecWiseModule } from '../../src/data/corp/secwise/types';

const LEDGER_STORAGE_KEY = 'corp_affairs_company_ledger_v1';

function assertModuleIntegrity(mod: SecWiseModule) {
  expect(mod.cmPath.decisions.length).toBeGreaterThanOrEqual(3);
  expect(mod.bmPath.decisions.length).toBeGreaterThanOrEqual(3);
  expect(mod.bmPath.decisions[0].isHandoffCheck).toBe(true);
  expect(mod.bmPath.standaloneDecision).toBeDefined();
  expect(mod.cmPath.handoffArtifact.title.length).toBeGreaterThan(3);
  expect(mod.cmPath.handoffArtifact.content.length).toBeGreaterThan(10);
  expect(mod.ledgerMutations).toBe('none');

  const allDecisions = [
    ...mod.cmPath.decisions,
    ...mod.bmPath.decisions,
    mod.bmPath.standaloneDecision,
  ];
  for (const d of allDecisions) {
    expect(d.options).toHaveLength(4);
    expect(d.options.filter((o) => o.isCorrect)).toHaveLength(1);
    for (const c of d.requiredCitations) {
      expect(c).not.toContain('[VERIFY]');
    }
    for (const o of d.options) {
      expect(o.label).not.toContain('[VERIFY]');
      expect(o.citation).not.toContain('[VERIFY]');
    }
  }
}

describe('Private-Company Sections, Instrument Updates & LLP Act Chapter', () => {
  beforeEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('registers exact expected module counts and isolated storage keys', () => {
    expect(PVT_SECTIONS_CATALOGUE).toHaveLength(31);
    expect(INSTRUMENTS_CATALOGUE).toHaveLength(3);
    expect(LLP_CATALOGUE).toHaveLength(6);

    const pvtSections = PVT_SECTIONS_CATALOGUE.map((e) => e.id);
    expect(pvtSections).toEqual([
      'sec-9',
      'sec-15',
      'sec-17',
      'sec-3a',
      'sec-5-entrench',
      'sec-opc',
      'sec-44',
      'sec-45',
      'sec-49-51',
      'sec-65',
      'sec-56-transmission',
      'sec-69-70',
      'sec-75',
      'sec-81',
      'sec-83',
      'sec-84',
      'sec-86',
      'rule-2-1-c',
      'sec-78-80',
      'sec-91',
      'sec-95',
      'sec-116',
      'sec-119',
      'sec-120',
      'sec-122',
      'sec-94-102',
      'sec-109-115',
      'sec-126-127',
      'sec-130-131',
      'sec-137',
      'sec-139-146',
    ]);

    expect(INSTRUMENTS_CATALOGUE.map((e) => e.id)).toEqual([
      'inst-posh',
      'inst-maternity',
      'inst-csr',
    ]);
    expect(LLP_CATALOGUE.map((e) => e.role).every((r) => r === 'CM+DP')).toBe(true);

    expect(new Set([PVT_SECTIONS_STORAGE_KEY, INSTRUMENTS_STORAGE_KEY, LLP_STORAGE_KEY]).size).toBe(3);
  });

  it('enforces dual-role integrity, 4 options, zero pre-submit [VERIFY] leaks, and valid lawRefIds across all 40 modules', () => {
    const pvtRefIds = new Set(PVT_SECTIONS_LAW_REFERENCES.map((r) => r.id));
    for (const mod of PVT_SECTIONS_MODULES) {
      assertModuleIntegrity(mod);
      for (const refId of mod.lawRefIds) {
        expect(pvtRefIds.has(refId)).toBe(true);
      }
    }
    const instRefIds = new Set(INSTRUMENTS_LAW_REFERENCES.map((r) => r.id));
    for (const mod of INSTRUMENTS_MODULES) {
      assertModuleIntegrity(mod);
      for (const refId of mod.lawRefIds) {
        expect(instRefIds.has(refId)).toBe(true);
      }
    }
    const llpRefIds = new Set(LLP_LAW_REFERENCES.map((r) => r.id));
    for (const mod of LLP_MODULES) {
      assertModuleIntegrity(mod);
      for (const refId of mod.lawRefIds) {
        expect(llpRefIds.has(refId)).toBe(true);
      }
    }
  });

  it('runs full CM -> handoff -> BM flow on a Private-Company section (sec-91) without mutating Aarav ledger', () => {
    const sentinel = JSON.stringify({ sentinel: 'untouched' });
    window.localStorage.setItem(LEDGER_STORAGE_KEY, sentinel);

    render(
      <GenericSectionWiseLab
        title="Private-Company Sections"
        eyebrow="Test"
        description="Test"
        lawDrawerTitle="Law"
        backLabel="Back"
        storageKey={PVT_SECTIONS_STORAGE_KEY}
        catalogue={PVT_SECTIONS_CATALOGUE}
        getModule={getPvtSectionModule}
        lawReferences={PVT_SECTIONS_LAW_REFERENCES}
        verifyItems={PVT_SECTIONS_VERIFY_ITEMS}
        enableChapterFilter
        onExit={() => {}}
      />
    );

    const card = screen.getByTestId('secwise-card-sec-91');
    fireEvent.click(card.querySelector('button')!);
    expect(screen.getByTestId('secwise-role-select')).toBeTruthy();

    // CM path first
    fireEvent.click(screen.getByTestId('secwise-pick-cm'));
    const mod = getPvtSectionModule('sec-91')!;
    for (const d of mod.cmPath.decisions) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));

    expect(screen.getByText(/CM Path Passed/i)).toBeTruthy();
    expect(loadSecWiseState(PVT_SECTIONS_STORAGE_KEY).modules['sec-91']?.cm?.score).toBe(100);

    // Switch to BM and verify handoff artifact with planted error is visible
    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.getByTestId('secwise-handoff-artifact')).toBeTruthy();
    expect(screen.getByText(/35 continuous days/i)).toBeTruthy();

    for (const d of mod.bmPath.decisions) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Review/i }));
    expect(screen.getByText(/BM Review Passed/i)).toBeTruthy();
    expect(loadSecWiseState(PVT_SECTIONS_STORAGE_KEY).modules['sec-91']?.bm?.score).toBe(100);

    expect(window.localStorage.getItem(LEDGER_STORAGE_KEY)).toBe(sentinel);
  });

  it('runs standalone BM fallback on CSR instrument update (inst-csr) when CM has not run yet', () => {
    render(
      <GenericSectionWiseLab
        title="Instruments"
        eyebrow="Test"
        description="Test"
        lawDrawerTitle="Law"
        backLabel="Back"
        storageKey={INSTRUMENTS_STORAGE_KEY}
        catalogue={INSTRUMENTS_CATALOGUE}
        getModule={getInstrumentModule}
        lawReferences={INSTRUMENTS_LAW_REFERENCES}
        verifyItems={INSTRUMENTS_VERIFY_ITEMS}
        initialModuleId="inst-csr"
        onExit={() => {}}
      />
    );

    fireEvent.click(screen.getByTestId('secwise-pick-bm'));
    expect(screen.getByTestId('secwise-no-cm-banner')).toBeTruthy();

    const mod = getInstrumentModule('inst-csr')!;
    const standalone = [mod.bmPath.standaloneDecision, ...mod.bmPath.decisions.slice(1)];
    for (const d of standalone) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Review/i }));
    expect(screen.getByText(/BM Review Passed/i)).toBeTruthy();
    expect(loadSecWiseState(INSTRUMENTS_STORAGE_KEY).modules['inst-csr']?.bm?.score).toBe(100);
  });

  it('uses Designated Partner (DP) as board role label throughout LLP Act chapter (llp-accounts)', () => {
    render(
      <GenericSectionWiseLab
        title="LLP Act Chapter"
        eyebrow="Test"
        description="Test"
        lawDrawerTitle="Law"
        backLabel="Back to LLP Act Index"
        storageKey={LLP_STORAGE_KEY}
        catalogue={LLP_CATALOGUE}
        getModule={getLlpModule}
        lawReferences={LLP_LAW_REFERENCES}
        verifyItems={LLP_VERIFY_ITEMS}
        initialModuleId="llp-accounts"
        boardRoleLabel="Designated Partner"
        boardRoleShort="DP"
        teachingBanner={LLP_TEACHING_BANNER}
        bmRubricLabels={LLP_DP_RUBRIC_LABELS}
        onExit={() => {}}
      />
    );

    expect(screen.getAllByText(/DESIGNATED PARTNER \(DP\)/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/BOARD MEMBER \(BM\)/i)).toBeNull();

    // Run CM -> DP handoff check
    fireEvent.click(screen.getByTestId('secwise-pick-cm'));
    const mod = getLlpModule('llp-accounts')!;
    for (const d of mod.cmPath.decisions) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByText(/CM Path Passed/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Review as DP/i }));
    expect(screen.getByTestId('secwise-handoff-artifact')).toBeTruthy();
    expect(screen.getByText(/DP Decision 1 of 3/i)).toBeTruthy();

    for (const d of mod.bmPath.decisions) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit DP Review/i }));
    expect(screen.getByText(/DP Review Passed/i)).toBeTruthy();
    expect(screen.getByText(/Partner governance/i)).toBeTruthy();
    expect(loadSecWiseState(LLP_STORAGE_KEY).modules['llp-accounts']?.bm?.score).toBe(100);
  });

  it('runs full CM -> handoff -> BM flow on new Ch IX module (sec-137) checking July 2025 e-AOC-1/e-AOC-2 & OPC 180d', () => {
    render(
      <GenericSectionWiseLab
        title="Private-Company Sections"
        eyebrow="Test"
        description="Test"
        lawDrawerTitle="Law"
        backLabel="Back"
        storageKey={PVT_SECTIONS_STORAGE_KEY}
        catalogue={PVT_SECTIONS_CATALOGUE}
        getModule={getPvtSectionModule}
        lawReferences={PVT_SECTIONS_LAW_REFERENCES}
        verifyItems={PVT_SECTIONS_VERIFY_ITEMS}
        enableChapterFilter
        initialModuleId="sec-137"
        onExit={() => {}}
      />
    );

    fireEvent.click(screen.getByTestId('secwise-pick-cm'));
    const mod = getPvtSectionModule('sec-137')!;
    for (const d of mod.cmPath.decisions) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit CM Path & Create Handoff/i }));
    expect(screen.getByText(/CM Path Passed/i)).toBeTruthy();
    expect(loadSecWiseState(PVT_SECTIONS_STORAGE_KEY).modules['sec-137']?.cm?.score).toBe(100);

    fireEvent.click(screen.getByRole('button', { name: /Review as BM/i }));
    expect(screen.getByTestId('secwise-handoff-artifact')).toBeTruthy();
    expect(screen.getByText(/skip AOC-4 until next year/i)).toBeTruthy();
    expect(screen.getByText(/scanned PDFs only/i)).toBeTruthy();

    for (const d of mod.bmPath.decisions) {
      const correct = d.options.find((o) => o.isCorrect)!;
      fireEvent.click(screen.getByText(correct.label));
    }
    fireEvent.click(screen.getByRole('button', { name: /Submit BM Review/i }));
    expect(screen.getByText(/BM Review Passed/i)).toBeTruthy();
    expect(loadSecWiseState(PVT_SECTIONS_STORAGE_KEY).modules['sec-137']?.bm?.score).toBe(100);
  });
});
