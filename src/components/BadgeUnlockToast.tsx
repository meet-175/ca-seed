import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BADGE_BY_ID, BadgeDef } from '../data/badges';
import { BadgeGlyph, TIER_STYLE } from './BadgeIcon';

// Mirrors BADGE_UNLOCKED_EVENT in src/utils/badgeManager.ts without pulling game/corp data into entry chunk.
const BADGE_UNLOCKED_EVENT = 'ca-practice-badge-unlocked';

export const BadgeUnlockToast: React.FC = () => {
  const [queue, setQueue] = useState<BadgeDef[]>([]);

  useEffect(() => {
    const onUnlocked = (event: Event) => {
      const custom = event as CustomEvent<{ badgeIds?: string[] }>;
      const ids = custom.detail?.badgeIds ?? [];
      const defs = ids
        .map((id) => BADGE_BY_ID[id])
        .filter((b): b is BadgeDef => Boolean(b));
      if (defs.length > 0) {
        setQueue((prev) => [...prev, ...defs]);
      }
    };
    window.addEventListener(BADGE_UNLOCKED_EVENT, onUnlocked);
    return () => window.removeEventListener(BADGE_UNLOCKED_EVENT, onUnlocked);
  }, []);

  const current = queue[0] ?? null;

  useEffect(() => {
    if (!current) return;
    const timer = window.setTimeout(() => {
      setQueue((prev) => prev.slice(1));
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [current]);

  if (!current) return null;

  const tier = TIER_STYLE[current.tier];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 right-4 z-[9998] max-w-sm rounded-xl border border-yellow-300 bg-white px-4 py-3 shadow-xl flex items-start gap-3"
    >
      <div
        className={`w-10 h-10 rounded-lg border ${tier.ring} ${tier.bg} ${tier.text} flex items-center justify-center shrink-0`}
      >
        <BadgeGlyph icon={current.icon} className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-mono uppercase tracking-wider text-amber-700 font-semibold">
          Trophy Unlocked · {tier.label}
        </p>
        <p className="text-sm font-semibold text-[#0F2942] leading-snug">
          {current.name}
        </p>
        <p className="text-xs text-slate-600 mt-0.5 leading-snug">
          {current.description}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setQueue((prev) => prev.slice(1))}
        aria-label="Dismiss trophy notification"
        className="p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
