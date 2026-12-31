/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthPage } from './components/auth/AuthPage';
import ChunkErrorBoundary from './components/ChunkErrorBoundary';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { OfflineIndicator } from './components/pwa/PwaControls';
import type { LegalDocTab } from './components/LegalDocsModal';

const AuthenticatedShell = lazy(async () => {
  try {
    return await import('./app/AuthenticatedShell');
  } catch (firstErr) {
    const msg = firstErr instanceof Error ? firstErr.message : String(firstErr);
    if (/dynamically imported module|loading chunk|failed to fetch/i.test(msg)) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return import('./app/AuthenticatedShell');
    }
    throw firstErr;
  }
});

const PublicInfoPage = lazy(() =>
  import('./components/LegalDocsModal').then((m) => ({ default: m.PublicInfoPage }))
);

function resolvePublicTabFromPath(pathname: string): LegalDocTab | null {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  if (clean === '/about' || clean === '/about-us') return 'about';
  if (clean === '/pricing' || clean === '/plans') return 'pricing';
  if (clean === '/privacy' || clean === '/privacy-policy') return 'privacy';
  if (clean === '/terms' || clean === '/terms-and-conditions') return 'terms';
  if (clean === '/refunds' || clean === '/refund-policy' || clean === '/cancellation') return 'refunds';
  if (clean === '/grievance' || clean === '/contact') return 'grievance';
  if (clean === '/compliance' || clean === '/legal') return 'compliance';
  return null;
}

function AppRoot() {
  const { authReady, user } = useAuth();
  const [publicTab, setPublicTab] = useState<LegalDocTab | null>(() =>
    typeof window !== 'undefined' ? resolvePublicTabFromPath(window.location.pathname) : null
  );

  useEffect(() => {
    const onPop = () => setPublicTab(resolvePublicTabFromPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  if (publicTab !== null) {
    return (
      <ChunkErrorBoundary resetKey={`public-${publicTab}`} label="Chartered Seed Studio">
        <Suspense
          fallback={
            <div className="audit-lab-root min-h-screen flex items-center justify-center p-8 text-sm">
              Loading page...
            </div>
          }
        >
          <PublicInfoPage
            initialTab={publicTab}
            onBack={() => {
              if (typeof window !== 'undefined') {
                window.history.pushState({}, '', '/');
              }
              setPublicTab(null);
            }}
          />
        </Suspense>
      </ChunkErrorBoundary>
    );
  }

  if (!authReady) {
    return (
      <div className="audit-lab-root min-h-screen bg-[#F8FAFC] text-slate-600 flex items-center justify-center p-8 text-sm">
        Checking account session...
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <ChunkErrorBoundary resetKey="authenticated-shell" label="Chartered Seed Studio">
      <Suspense
        fallback={
          <div className="audit-lab-root min-h-screen bg-[#F8FAFC] text-slate-600 flex items-center justify-center p-8 text-sm">
            Loading Chartered Seed Studio...
          </div>
        }
      >
        <AuthenticatedShell />
      </Suspense>
    </ChunkErrorBoundary>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoot />
      <CookieConsentBanner />
      <OfflineIndicator />
    </AuthProvider>
  );
}
