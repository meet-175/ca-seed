import { describe, expect, it } from 'vitest';
import {
  CA_GAMES_CATALOG,
  CA_TRACK_FILTERS,
  getGameById,
  getPlayableCatalogCount,
} from '../../src/data/caGamesCatalog';
import {
  SPECIALIZED_REGISTRY,
  getSpecializedByCaFinalCaseId,
  getSpecializedByClientId,
  getSpecializedByGameId,
  getSpecializedByRoute,
} from '../../src/data/specializedRegistry';

describe('caGamesCatalog registry', () => {
  it('contains unique game IDs and valid track filters', () => {
    const ids = CA_GAMES_CATALOG.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(CA_GAMES_CATALOG.length).toBeGreaterThan(100);
    expect(CA_TRACK_FILTERS.length).toBeGreaterThan(3);
  });

  it('resolves every catalog entry via getGameById and falls back cleanly', () => {
    for (const g of CA_GAMES_CATALOG) {
      expect(getGameById(g.id).id).toBe(g.id);
    }
    expect(getGameById('non-existent-id' as any)).toBe(CA_GAMES_CATALOG[0]);
  });

  it('computes playable counts overall and per track', () => {
    const allPlayable = getPlayableCatalogCount();
    expect(allPlayable).toBeGreaterThan(0);
    for (const f of CA_TRACK_FILTERS) {
      if (f.id === 'all') continue;
      expect(getPlayableCatalogCount(f.id)).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('specializedRegistry', () => {
  it('has unique clientIds, routes, and gameIds', () => {
    expect(new Set(SPECIALIZED_REGISTRY.map((e) => e.clientId)).size).toBe(SPECIALIZED_REGISTRY.length);
    expect(new Set(SPECIALIZED_REGISTRY.map((e) => e.route)).size).toBe(SPECIALIZED_REGISTRY.length);
    expect(new Set(SPECIALIZED_REGISTRY.map((e) => e.gameId)).size).toBe(SPECIALIZED_REGISTRY.length);
  });

  it('resolves entries by clientId, gameId, route, and caFinalCaseId', () => {
    for (const entry of SPECIALIZED_REGISTRY) {
      expect(getSpecializedByClientId(entry.clientId).clientId).toBe(entry.clientId);
      expect(getSpecializedByGameId(entry.gameId)?.clientId).toBe(entry.clientId);
      expect(getSpecializedByRoute(entry.route)?.clientId).toBe(entry.clientId);
      if (entry.caFinalCaseId) {
        expect(getSpecializedByCaFinalCaseId(entry.caFinalCaseId)?.clientId).toBe(entry.clientId);
      }
    }
    expect(getSpecializedByClientId('unknown' as any)).toBe(SPECIALIZED_REGISTRY[0]);
    expect(getSpecializedByGameId('unknown' as any)).toBeUndefined();
    expect(getSpecializedByRoute('/does-not-exist')).toBeUndefined();
    expect(getSpecializedByCaFinalCaseId('unknown' as any)).toBeUndefined();
  });
});
