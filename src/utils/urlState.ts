export type AppTab = 'story' | 'analyzer' | 'artumu' | 'labs' | 'matrix' | 'quiz' | 'commercial';

export interface RouteState {
  tab: AppTab;
  vehicleId?: string;
  partId?: string;
}

const VALID_TABS: Set<AppTab> = new Set([
  'story',
  'analyzer',
  'artumu',
  'labs',
  'matrix',
  'quiz',
  'commercial',
]);

export function parseRouteFromUrl(search: string, defaultVehicleId: string): RouteState {
  const params = new URLSearchParams(search);
  const rawTab = params.get('tab') as AppTab | null;
  const tab: AppTab = rawTab && VALID_TABS.has(rawTab) ? rawTab : 'analyzer';
  const vehicleId = params.get('vehicle') ?? defaultVehicleId;
  const partId = params.get('part') ?? undefined;
  return { tab, vehicleId, partId };
}

export function syncRouteToUrl(route: RouteState): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  params.set('tab', route.tab);
  if (route.vehicleId) params.set('vehicle', route.vehicleId);
  if (route.partId) params.set('part', route.partId);
  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, '', nextUrl);
}
