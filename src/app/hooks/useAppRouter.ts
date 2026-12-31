import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AppScreen,
  RouteResolution,
  resolveRouteFromPathname,
  routePathForScreen,
} from '../routes';
import type { ClauseCheckerCategory } from '../../types/clauseChecker';
import type { SpecializedClientId } from '../../types/careerHub';

export function useAppRouter(onPopStateRefresh: () => void) {
  const initialRoute = useMemo<RouteResolution>(() => {
    if (typeof window === 'undefined') return { screen: 'studio' };
    return resolveRouteFromPathname(window.location.pathname);
  }, []);

  const [screen, setScreen] = useState<AppScreen>(() => initialRoute.screen);
  const [activeSpecializedClient, setActiveSpecializedClient] =
    useState<SpecializedClientId>(() => initialRoute.specializedClient ?? 'ngo');
  const [returnToCaFinal, setReturnToCaFinal] = useState<boolean>(() =>
    Boolean(initialRoute.returnToCaFinal)
  );
  const [activeClauseCategory, setActiveClauseCategory] =
    useState<ClauseCheckerCategory>(() => initialRoute.clauseCategory ?? 'caro');

  const navigateTo = useCallback(
    (
      target: RouteResolution,
      options?: { replace?: boolean; skipScroll?: boolean }
    ) => {
      if (target.specializedClient) {
        setActiveSpecializedClient(target.specializedClient);
      }
      if (typeof target.returnToCaFinal === 'boolean') {
        setReturnToCaFinal(target.returnToCaFinal);
      }
      if (target.clauseCategory) {
        setActiveClauseCategory(target.clauseCategory);
      }
      setScreen(target.screen);

      if (typeof window !== 'undefined' && window.history) {
        const nextPath = routePathForScreen(target);
        const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
        if (options?.replace || currentPath === nextPath) {
          window.history.replaceState(target, '', nextPath);
        } else {
          window.history.pushState(target, '', nextPath);
        }
      }

      if (!options?.skipScroll && typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.history.state) {
      window.history.replaceState(
        initialRoute,
        '',
        routePathForScreen(initialRoute)
      );
    }

    const handlePopState = (event: PopStateEvent) => {
      const histState = event.state as RouteResolution | null;
      const resolved =
        histState && typeof histState.screen === 'string'
          ? histState
          : resolveRouteFromPathname(window.location.pathname);

      if (resolved.specializedClient) {
        setActiveSpecializedClient(resolved.specializedClient);
      }
      setReturnToCaFinal(Boolean(resolved.returnToCaFinal));
      if (resolved.clauseCategory) {
        setActiveClauseCategory(resolved.clauseCategory);
      }
      onPopStateRefresh();
      setScreen(resolved.screen);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [initialRoute, onPopStateRefresh]);

  return {
    screen,
    activeSpecializedClient,
    returnToCaFinal,
    activeClauseCategory,
    navigateTo,
  };
}
