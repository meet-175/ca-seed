import { describe, expect, it } from 'vitest';
import {
  resolveRouteFromPathname,
  routePathForScreen,
} from '../../src/app/routes';
import { SPECIALIZED_REGISTRY } from '../../src/data/specializedRegistry';

describe('specialised surface route smoke tests (one per surface)', () => {
  it.each(SPECIALIZED_REGISTRY.map((entry) => [entry.clientId, entry] as const))(
    'routes %s cleanly and round-trips pathname',
    (_clientId, entry) => {
      const resolved = resolveRouteFromPathname(entry.route);
      expect(resolved).toEqual({
        screen: 'specialized',
        specializedClient: entry.clientId,
      });
      expect(routePathForScreen(resolved)).toBe(entry.route);
      expect(resolveRouteFromPathname(`${entry.route}/`)).toEqual(resolved);
    }
  );
});
