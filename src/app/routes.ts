import {
  getSpecializedByClientId,
  getSpecializedByRoute,
} from '../data/specializedRegistry';
import type { ClauseCheckerCategory } from '../types/clauseChecker';
import type { SpecializedClientId } from '../types/careerHub';

export type AppScreen =
  | 'studio'
  | 'home'
  | 'desk'
  | 'ca-final'
  | 'clause-checker'
  | 'sa330'
  | 'specialized'
  | 'fm-inter'
  | 'fm-final-advisory';

export interface RouteResolution {
  screen: AppScreen;
  specializedClient?: SpecializedClientId;
  returnToCaFinal?: boolean;
  clauseCategory?: ClauseCheckerCategory;
}

export const FIELDWORK_CLIENT_IDS = new Set<SpecializedClientId>([
  'fw-vouching',
  'fw-stock',
  'fw-bank',
  'fw-payroll',
  'case-phantom-balance',
  'case-escrow',
]);

export function resolveRouteFromPathname(pathname: string): RouteResolution {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/audit-hub') return { screen: 'home' };
  if (normalized === '/ca-final') return { screen: 'ca-final' };
  if (normalized === '/audit-desk') return { screen: 'desk' };
  if (normalized === '/audit-lab/sa-330') return { screen: 'sa330' };
  if (normalized === '/audit-lab/clause-checker') {
    return { screen: 'clause-checker', clauseCategory: 'caro' };
  }
  if (normalized === '/fm-inter') return { screen: 'fm-inter' };
  if (normalized === '/fm-final' || normalized === '/fm-final-advisory') {
    return { screen: 'fm-final-advisory' };
  }
  const specialized = getSpecializedByRoute(normalized);
  if (specialized) {
    return { screen: 'specialized', specializedClient: specialized.clientId };
  }
  return { screen: 'studio' };
}

export function routePathForScreen(target: RouteResolution): string {
  switch (target.screen) {
    case 'home':
      return '/audit-hub';
    case 'ca-final':
      return '/ca-final';
    case 'desk':
      return '/audit-desk';
    case 'sa330':
      return '/audit-lab/sa-330';
    case 'clause-checker':
      return '/audit-lab/clause-checker';
    case 'specialized':
      return getSpecializedByClientId(target.specializedClient ?? 'ngo').route;
    case 'fm-inter':
      return '/fm-inter';
    case 'fm-final-advisory':
      return '/fm-final';
    case 'studio':
    default:
      return '/';
  }
}
