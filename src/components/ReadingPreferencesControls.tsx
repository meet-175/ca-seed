import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export type TextScaleMode = 'normal' | 'large';
export type ReadingThemeMode = 'dark' | 'light';

export interface ReadingPrefs {
  textScale: TextScaleMode;
  readingTheme: ReadingThemeMode;
}

export const READING_PREFS_STORAGE_KEY = 'ca-studio:reading-prefs:v1';
const READING_PREFS_EVENT = 'ca-reading-prefs-changed';

const DEFAULT_PREFS: ReadingPrefs = {
  textScale: 'normal',
  readingTheme: 'dark',
};

export function loadReadingPrefs(): ReadingPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(READING_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<ReadingPrefs>;
    return {
      textScale: parsed.textScale === 'large' ? 'large' : 'normal',
      readingTheme: parsed.readingTheme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function applyReadingPrefs(prefs: ReadingPrefs): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.textScale = prefs.textScale;
  document.documentElement.dataset.readingTheme = prefs.readingTheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', prefs.readingTheme === 'light' ? '#FFFFFF' : '#0E0E10');
  }
}

function persistReadingPrefs(prefs: ReadingPrefs): void {
  applyReadingPrefs(prefs);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(READING_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    window.dispatchEvent(new CustomEvent<ReadingPrefs>(READING_PREFS_EVENT, { detail: prefs }));
  } catch {
    // Ignore storage quota errors inside sandboxed iframes
  }
}

function canUsePointerEffects(e: React.PointerEvent<HTMLElement>): boolean {
  if (e.pointerType === 'touch') return false;
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function magneticHandlers(strength = 0.22): {
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
  onPointerLeave: (e: React.PointerEvent<HTMLElement>) => void;
} {
  return {
    onPointerMove: (e) => {
      if (!canUsePointerEffects(e)) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-8, Math.min(8, relX * strength));
      const y = Math.max(-5, Math.min(5, relY * strength));
      el.style.setProperty('--mag-x', `${x.toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${y.toFixed(2)}px`);
    },
    onPointerLeave: (e) => {
      const el = e.currentTarget;
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    },
  };
}

export const spotlightHandlers = {
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
    if (!canUsePointerEffects(e)) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
    el.dataset.spot = 'on';
  },
  onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
    delete e.currentTarget.dataset.spot;
  },
};

export interface ReadingPreferencesControlsProps {
  tone?: 'light' | 'dark';
  showThemeToggle?: boolean;
}

export const ReadingPreferencesControls: React.FC<ReadingPreferencesControlsProps> = ({
  showThemeToggle = true,
}) => {
  const [prefs, setPrefs] = useState<ReadingPrefs>(() => loadReadingPrefs());

  useEffect(() => {
    applyReadingPrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    const onSync = (event: Event) => {
      const detail = (event as CustomEvent<ReadingPrefs>).detail;
      if (detail) setPrefs(detail);
    };
    window.addEventListener(READING_PREFS_EVENT, onSync);
    return () => window.removeEventListener(READING_PREFS_EVENT, onSync);
  }, []);

  const updatePrefs = (patch: Partial<ReadingPrefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      persistReadingPrefs(next);
      return next;
    });
  };

  return (
    <div className="inline-flex items-center gap-1.5 shrink-0" data-testid="reading-prefs-controls">
      <div
        role="group"
        aria-label="Text size"
        className="theme-control-shell inline-flex items-center rounded-lg border p-0.5"
      >
        <button
          type="button"
          onClick={() => updatePrefs({ textScale: 'normal' })}
          aria-pressed={prefs.textScale === 'normal'}
          title="Standard text size (100%)"
          className={`min-h-[30px] rounded-md px-2 text-xs font-semibold cursor-pointer transition-colors ${
            prefs.textScale === 'normal' ? 'theme-control-active' : 'theme-control-idle'
          }`}
        >
          A
        </button>
        <button
          type="button"
          onClick={() => updatePrefs({ textScale: 'large' })}
          aria-pressed={prefs.textScale === 'large'}
          title="Larger reading text (115%)"
          className={`min-h-[30px] rounded-md px-2 text-xs font-semibold cursor-pointer transition-colors ${
            prefs.textScale === 'large' ? 'theme-control-active' : 'theme-control-idle'
          }`}
        >
          A+
        </button>
      </div>

      {showThemeToggle && (
        <button
          type="button"
          {...magneticHandlers(0.16)}
          onClick={() =>
            updatePrefs({ readingTheme: prefs.readingTheme === 'light' ? 'dark' : 'light' })
          }
          aria-label={
            prefs.readingTheme === 'light'
              ? 'Switch to charcoal & copper dark mode'
              : 'Switch to clean white & black light mode'
          }
          aria-pressed={prefs.readingTheme === 'light'}
          title={
            prefs.readingTheme === 'light'
              ? 'Light mode: White & Black (click for Charcoal & Copper)'
              : 'Dark mode: Charcoal & Copper (click for White & Black)'
          }
          className="theme-control-shell btn-magnetic inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          {prefs.readingTheme === 'light' ? (
            <>
              <Sun className="h-3.5 w-3.5 theme-accent-icon" aria-hidden="true" />
              <span className="hidden lg:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 theme-accent-icon" aria-hidden="true" />
              <span className="hidden lg:inline">Dark</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};
