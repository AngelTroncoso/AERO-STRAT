import { describe, expect, it } from 'vitest';
import { parseRouteFromUrl } from '../urlState';

describe('SEO programmatic URL deep-link parsing', () => {
  it('parses valid tab, vehicleId, and partId parameters', () => {
    const route = parseRouteFromUrl(
      '?tab=analyzer&vehicle=u2s-dragon-lady&part=u2-artumu-core',
      'f22a-raptor'
    );
    expect(route).toEqual({
      tab: 'analyzer',
      vehicleId: 'u2s-dragon-lady',
      partId: 'u2-artumu-core',
    });
  });

  it('falls back safely for unknown tabs', () => {
    const route = parseRouteFromUrl('?tab=unknown_xyz', 'u2s-dragon-lady');
    expect(route.tab).toBe('analyzer');
    expect(route.vehicleId).toBe('u2s-dragon-lady');
  });
});
