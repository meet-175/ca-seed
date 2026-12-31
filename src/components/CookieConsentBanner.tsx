import React, { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

export const COOKIE_CONSENT_KEY = 'ca_studio_cookie_consent_v1';
export const OPEN_COOKIE_PREFS_EVENT = 'ca-studio:open-cookie-prefs';

export interface CookieConsentState {
  essential: true;
  fonts: boolean;
  analytics: false;
  decidedAt: string;
}

export function openCookiePreferences(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFS_EVENT));
  }
}

function readConsent(): CookieConsentState | null {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (parsed && typeof parsed.decidedAt === 'string') {
      return {
        essential: true,
        fonts: parsed.fonts !== false,
        analytics: false,
        decidedAt: parsed.decidedAt,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function saveConsent(state: CookieConsentState): void {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors
  }
}

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [fontsEnabled, setFontsEnabled] = useState(true);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) {
      setVisible(true);
    } else {
      setFontsEnabled(existing.fonts);
    }

    const onOpen = () => {
      const current = readConsent();
      if (current) setFontsEnabled(current.fonts);
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_PREFS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_COOKIE_PREFS_EVENT, onOpen);
  }, []);

  if (!visible) return null;

  const commitChoice = (fonts: boolean) => {
    saveConsent({
      essential: true,
      fonts,
      analytics: false,
      decidedAt: new Date().toISOString(),
    });
    setFontsEnabled(fonts);
    setShowPrefs(false);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie and browser storage preferences"
      className="fixed bottom-4 left-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl border shadow-2xl p-4 space-y-3"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--hairline)',
        color: 'var(--ink)',
        marginBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent-text)',
            }}
          >
            <Cookie className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
              Privacy &amp; Storage Notice
            </p>
            <p className="text-[10px] font-mono" style={{ color: 'var(--ink-muted)' }}>
              No ads &middot; No tracking cookies
            </p>
          </div>
        </div>
        {showPrefs && (
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Close cookie preferences"
            className="p-1.5 rounded-lg cursor-pointer"
            style={{ color: 'var(--ink-muted)' }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="text-[11px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        We use essential browser storage and session tokens only to keep you signed in and save your study progress (DPDP Act, 2023). We do <strong>not</strong> run ad trackers or analytics SDKs.
      </p>

      {showPrefs && (
        <div
          className="rounded-xl border p-3 space-y-2.5 text-[11px]"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--hairline-subtle)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                Essential Storage &amp; Auth
              </p>
              <p style={{ color: 'var(--ink-muted)' }}>
                Sign-in session, theme preference, saves &amp; Time Tokens.
              </p>
            </div>
            <span
              className="text-[10px] font-mono font-semibold uppercase whitespace-nowrap"
              style={{ color: 'var(--accent-text)' }}
            >
              Always On
            </span>
          </div>

          <div
            className="pt-2 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--hairline-subtle)' }}
          >
            <div>
              <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                Webfont Display (Google Fonts)
              </p>
              <p style={{ color: 'var(--ink-muted)' }}>
                Loads typography assets from Google Fonts CDN.
              </p>
            </div>
            <label className="inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={fontsEnabled}
                onChange={(e) => setFontsEnabled(e.target.checked)}
                className="h-4 w-4 rounded cursor-pointer"
                aria-label="Allow Google Fonts display assets"
              />
            </label>
          </div>

          <div
            className="pt-2 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--hairline-subtle)' }}
          >
            <div>
              <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                Ads &amp; Analytics Trackers
              </p>
              <p style={{ color: 'var(--ink-muted)' }}>
                None installed on Chartered Seed Studio.
              </p>
            </div>
            <span
              className="text-[10px] font-mono uppercase whitespace-nowrap"
              style={{ color: 'var(--ink-muted)' }}
            >
              Disabled
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => commitChoice(showPrefs ? fontsEnabled : true)}
          className="btn-premium-primary btn-magnetic flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{showPrefs ? 'Save Preferences' : 'Accept Essential'}</span>
        </button>
        {!showPrefs ? (
          <button
            type="button"
            onClick={() => setShowPrefs(true)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: 'var(--elevated)',
              borderColor: 'var(--hairline-subtle)',
              color: 'var(--ink-2)',
            }}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Manage</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => commitChoice(false)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap cursor-pointer"
            style={{
              backgroundColor: 'var(--elevated)',
              borderColor: 'var(--hairline-subtle)',
              color: 'var(--ink-2)',
            }}
          >
            Essential Only
          </button>
        )}
      </div>
    </div>
  );
};

export default CookieConsentBanner;
