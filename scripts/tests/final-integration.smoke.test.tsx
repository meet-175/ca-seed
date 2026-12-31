import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { FORM_CATALOGUE } from '../../src/data/filing/formCatalogue';
import {
  CA_FINAL_IBC_SEBI_FORM_IDS,
  getFormSchemaAsync,
  isLazyFormId,
} from '../../src/data/filing/formSchemas';
import {
  CA_FINAL_HUB_PACKS,
  CaFinalHubSection,
  type CaFinalHubCallbacks,
} from '../../src/components/corp-engine/CaFinalHubSection';

const EXPECTED_NEW_FORM_IDS = [
  // Companies Act (19)
  'dir-3',
  'dir-3-kyc',
  'dir-11',
  'mr-1',
  'mr-3',
  'caa-11',
  'inc-28',
  'stk-2',
  'urc-1',
  'msme-form-1',
  'ndh-1',
  'ndh-3',
  'ndh-4',
  'gnl-1',
  'adj',
  'msc-1',
  'msc-3',
  'msc-4',
  'cg-1',
  // IBC 2016 (10)
  'ibc-form-1',
  'ibc-form-3',
  'ibc-form-a',
  'ibc-form-b',
  'ibc-form-c',
  'ibc-form-ca',
  'ibc-form-fa',
  'ibc-form-g',
  'ibc-form-h',
  'ibc-form-p4',
  // SEBI (7)
  'sebi-lodr-30',
  'sebi-lodr-24a',
  'sebi-lodr-27',
  'sebi-sast-29',
  'sebi-sast-31',
  'sebi-pit-form-b',
  'sebi-pit-form-c',
];

function makeCallbacks(): CaFinalHubCallbacks {
  const cbs: CaFinalHubCallbacks = {};
  for (const pack of CA_FINAL_HUB_PACKS) {
    cbs[pack.callbackKey] = vi.fn();
  }
  return cbs;
}

const PROMOTED_SYNC_IDS = new Set([
  'inc-28',
  'dir-3',
  'dir-3-kyc',
  'dir-11',
  'mr-1',
  'stk-2',
  'urc-1',
  'gnl-1',
  'adj',
  'msc-1',
  'msc-3',
  'msc-4',
  'cg-1',
  'msme-form-1',
  'ndh-1',
  'ndh-3',
  'ndh-4',
  'mr-3',
  'caa-11',
]);

describe('Final Integration Pass — Forms Catalogue (240 forms) & Tabbed CA Final Hub (34 packs)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('registers all 17 remaining lazy IBC / SEBI forms (240 total incl. Batches 1–7 & 2026 Amendments) and lazy-loads full interactive schemas', async () => {
    expect(FORM_CATALOGUE).toHaveLength(240);
    expect(CA_FINAL_IBC_SEBI_FORM_IDS).toHaveLength(17);

    const catalogueIds = new Set(FORM_CATALOGUE.map((f) => f.id));
    expect(catalogueIds.size).toBe(240);

    for (const id of EXPECTED_NEW_FORM_IDS) {
      expect(catalogueIds.has(id)).toBe(true);
      if (PROMOTED_SYNC_IDS.has(id)) {
        // Promoted to full synchronous Batch 1 / 2 / 4A / 4B schema
        expect(isLazyFormId(id)).toBe(false);
      } else {
        expect(isLazyFormId(id)).toBe(true);
      }
    }

    const sampleIds = [
      'dir-3',
      'caa-11',
      'msc-1',
      'inc-28',
      'ibc-form-1',
      'ibc-form-fa',
      'ibc-form-h',
      'ibc-form-p4',
      'sebi-lodr-30',
      'sebi-lodr-27',
      'sebi-sast-31',
      'sebi-pit-form-c',
    ];

    for (const id of sampleIds) {
      const schema = await getFormSchemaAsync(id);
      expect(schema).toBeDefined();
      expect(schema?.formId).toBe(id);
      expect(schema?.sections.length).toBeGreaterThanOrEqual(1);
      expect(schema?.guide.mcaV3Steps.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders 34 chapter packs across 3 sub-tabs (18 / 8 / 8), totals 192 modules, and dispatches exact callbacks', () => {
    const companies = CA_FINAL_HUB_PACKS.filter((p) => p.track === 'companies');
    const ibc = CA_FINAL_HUB_PACKS.filter((p) => p.track === 'ibc');
    const sebi = CA_FINAL_HUB_PACKS.filter((p) => p.track === 'sebi');

    expect(CA_FINAL_HUB_PACKS).toHaveLength(34);
    expect(companies).toHaveLength(18);
    expect(ibc).toHaveLength(8);
    expect(sebi).toHaveLength(8);
    expect(CA_FINAL_HUB_PACKS.reduce((sum, p) => sum + p.moduleCount, 0)).toBe(192);

    const callbacks = makeCallbacks();
    render(<CaFinalHubSection callbacks={callbacks} />);

    // Default tab: Companies Act Ch XI–XXIX (18 cards)
    expect(screen.getByTestId('ca-final-track-panel-companies')).toBeTruthy();
    expect(screen.getByTestId('open-ca-final-ch11')).toBeTruthy();
    expect(screen.getByTestId('open-ca-final-ch29')).toBeTruthy();
    expect(screen.queryByTestId('open-ibc-ch1')).toBeNull();
    expect(screen.queryByTestId('open-sebi-ch1')).toBeNull();

    // Time badge check
    expect(screen.getAllByText(/~2 hrs\/module/i).length).toBeGreaterThanOrEqual(18);

    // Click callback on Ch XI
    fireEvent.click(screen.getByTestId('open-ca-final-ch11'));
    expect(callbacks.onOpenCaFinalCh11).toHaveBeenCalledTimes(1);

    // Switch to IBC 2016 (8 cards)
    fireEvent.click(screen.getByTestId('ca-final-subtab-ibc'));
    expect(screen.getByTestId('ca-final-track-panel-ibc')).toBeTruthy();
    expect(screen.getByTestId('open-ibc-ch1')).toBeTruthy();
    expect(screen.getByTestId('open-ibc-ch8')).toBeTruthy();
    fireEvent.click(screen.getByTestId('open-ibc-ch8'));
    expect(callbacks.onOpenIbcCh8).toHaveBeenCalledTimes(1);

    // Switch to SEBI & SCRA (8 cards)
    fireEvent.click(screen.getByTestId('ca-final-subtab-sebi'));
    expect(screen.getByTestId('ca-final-track-panel-sebi')).toBeTruthy();
    expect(screen.getByTestId('open-sebi-ch1')).toBeTruthy();
    expect(screen.getByTestId('open-sebi-ch8')).toBeTruthy();
    fireEvent.click(screen.getByTestId('open-sebi-ch8'));
    expect(callbacks.onOpenSebiCh8).toHaveBeenCalledTimes(1);
  });

  it('filters by cross-act tags and displays live CM/BM progress counters from localStorage', () => {
    window.localStorage.setItem(
      'deepcase:ch11:v1',
      JSON.stringify({
        modules: {
          'ch11-m1': {
            handoff: { cmCompleted: true },
          },
        },
      }),
    );
    window.localStorage.setItem(
      'deepcase:sebi-ch8:v1',
      JSON.stringify({
        modules: {
          'delist-m1-init-gov': {
            handoff: { cmCompleted: true },
            bm: { role: 'BM', score: 100, completedAt: '2026-01-01T00:00:00.000Z', decisions: {} },
          },
        },
      }),
    );

    render(<CaFinalHubSection callbacks={makeCallbacks()} />);

    expect(screen.getByTestId('progress-ch11').textContent).toContain('CM ✓ 1/8 | BM ○ 0/8');
    expect(screen.getByTestId('ca-final-suite-progress').textContent).toContain(
      'CM ✓ 2/192 | BM ✓ 1/192',
    );

    // Filter Companies Act by FEMA
    fireEvent.click(screen.getByTestId('ca-final-filter-fema'));
    expect(screen.getByTestId('ca-final-card-ch11')).toBeTruthy();
    expect(screen.getByTestId('ca-final-card-ch15')).toBeTruthy();
    expect(screen.queryByTestId('ca-final-card-ch24')).toBeNull();

    // Switch to SEBI tab and confirm SEBI Ch 8 live progress persists
    fireEvent.click(screen.getByTestId('ca-final-filter-all'));
    fireEvent.click(screen.getByTestId('ca-final-subtab-sebi'));
    expect(screen.getByTestId('progress-sebi-ch8').textContent).toContain('CM ✓ 1/5 | BM ✓ 1/5');
  });
});
