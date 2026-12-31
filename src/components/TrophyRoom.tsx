import React, { useEffect, useState } from 'react';
import { Lock, Trophy, X } from 'lucide-react';
import { BADGES, BadgeGroup } from '../data/badges';
import { getBadgeState } from '../utils/badgeManager';
import { BadgeGlyph, TIER_STYLE } from './BadgeIcon';
import { magneticHandlers, spotlightHandlers } from './ReadingPreferencesControls';

const GROUPS: BadgeGroup[] = [
  'Career',
  'Field work',
  'Real-life cases',
  'Corporate Affairs',
  'FM & AFM',
];

type TrophyFilter = 'ALL' | 'UNLOCKED' | BadgeGroup;

export interface TrophyRoomProps {
  open: boolean;
  onClose: () => void;
}

export const TrophyRoom: React.FC<TrophyRoomProps> = ({ open, onClose }) => {
  const [filter, setFilter] = useState<TrophyFilter>('ALL');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { earned } = getBadgeState();
  const earnedCount = Object.keys(earned).length;
  const totalCount = BADGES.length;
  const pct = totalCount > 0 ? Math.round((earnedCount / totalCount) * 100) : 0;

  const visibleGroups =
    filter === 'ALL' || filter === 'UNLOCKED' ? GROUPS : GROUPS.filter((g) => g === filter);

  const filterOptions: Array<{ key: TrophyFilter; label: string }> = [
    { key: 'ALL', label: `All (${totalCount})` },
    { key: 'UNLOCKED', label: `Unlocked (${earnedCount})` },
    ...GROUPS.map((g) => ({
      key: g as TrophyFilter,
      label: `${g} (${BADGES.filter((b) => b.group === g).length})`,
    })),
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Trophy Room"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="rounded-2xl border shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--hairline)',
          color: 'var(--ink)',
        }}
      >
        <div
          className="surface-glass px-5 sm:px-6 py-4 border-b flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--hairline-subtle)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl border trophy-tier-gold-ring trophy-tier-gold-bg trophy-tier-gold-text flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                className="font-editorial text-lg sm:text-xl font-semibold truncate"
                style={{ color: 'var(--ink)' }}
              >
                Chartered Seed Studio — Trophy Room
              </h2>
              <p
                className="text-xs font-mono tabular-nums"
                style={{ color: 'var(--ink-muted)' }}
              >
                {earnedCount} of {totalCount} trophies unlocked ({pct}%) · +5 Time Tokens each
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Trophy Room"
            className="btn-magnetic min-w-[40px] min-h-[40px] p-2 rounded-lg border flex items-center justify-center transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--elevated)',
              borderColor: 'var(--hairline-subtle)',
              color: 'var(--ink-2)',
            }}
            {...magneticHandlers(0.18)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          className="px-5 sm:px-6 pt-3 pb-3 border-b space-y-3"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--hairline-subtle)',
          }}
        >
          <div
            className="h-2 w-full rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--elevated-2)' }}
          >
            <div
              className="theme-progress-bar h-full transition-all duration-300 rounded-full"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {filterOptions.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilter(opt.key)}
                  className={`btn-magnetic px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active ? 'segmented-active border-transparent' : ''
                  }`}
                  style={
                    active
                      ? undefined
                      : {
                          backgroundColor: 'var(--elevated)',
                          borderColor: 'var(--hairline-subtle)',
                          color: 'var(--ink-2)',
                        }
                  }
                  {...magneticHandlers(0.12)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6"
          style={{ backgroundColor: 'var(--canvas)' }}
        >
          {visibleGroups.map((group) => {
            const fullList = BADGES.filter((b) => b.group === group);
            const list =
              filter === 'UNLOCKED' ? fullList.filter((b) => Boolean(earned[b.id])) : fullList;
            if (filter === 'UNLOCKED' && list.length === 0) return null;
            const groupEarned = fullList.filter((b) => Boolean(earned[b.id])).length;
            return (
              <section key={group} className="space-y-3">
                <div
                  className="flex items-baseline justify-between border-b pb-1.5"
                  style={{ borderColor: 'var(--hairline-subtle)' }}
                >
                  <h3
                    className="font-editorial text-base font-semibold"
                    style={{ color: 'var(--ink)' }}
                  >
                    {group}
                  </h3>
                  <span
                    className="text-xs font-mono tabular-nums"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {groupEarned}/{fullList.length}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {list.map((badge) => {
                    const earnedAt = earned[badge.id];
                    const isEarned = Boolean(earnedAt);
                    const tier = TIER_STYLE[badge.tier];
                    return (
                      <div
                        key={badge.id}
                        className={`card-spotlight rounded-xl border p-3.5 flex items-start gap-3 transition-all ${
                          isEarned ? `${tier.ring}` : 'opacity-75'
                        }`}
                        style={
                          isEarned
                            ? undefined
                            : {
                                backgroundColor: 'var(--surface-alt)',
                                borderColor: 'var(--hairline-subtle)',
                              }
                        }
                        {...spotlightHandlers}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
                            isEarned ? `${tier.ring} ${tier.bg} ${tier.text}` : ''
                          }`}
                          style={
                            isEarned
                              ? undefined
                              : {
                                  backgroundColor: 'var(--elevated)',
                                  borderColor: 'var(--hairline-subtle)',
                                  color: 'var(--ink-muted)',
                                }
                          }
                        >
                          {isEarned ? (
                            <BadgeGlyph icon={badge.icon} className="w-5 h-5" />
                          ) : (
                            <Lock className="w-4 h-4" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className="text-xs font-semibold leading-snug"
                              style={{ color: 'var(--ink)' }}
                            >
                              {badge.name}
                            </p>
                            <span
                              className={`text-[10px] font-mono uppercase font-semibold shrink-0 ${
                                isEarned ? tier.text : ''
                              }`}
                              style={isEarned ? undefined : { color: 'var(--ink-muted)' }}
                            >
                              {tier.label}
                            </span>
                          </div>
                          <p
                            className="text-[11px] leading-snug"
                            style={{ color: 'var(--ink-2)' }}
                          >
                            {badge.description}
                          </p>
                          {isEarned && earnedAt && (
                            <p
                              className="text-[10px] font-mono pt-1"
                              style={{ color: 'var(--accent-text)' }}
                            >
                              Earned{' '}
                              {new Date(earnedAt).toLocaleDateString([], {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
          {filter === 'UNLOCKED' && earnedCount === 0 && (
            <div
              className="rounded-xl border p-8 text-center space-y-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline-subtle)',
              }}
            >
              <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                No trophies unlocked yet
              </p>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Open a module, consult Senior Raghav Sen, or complete your first audit file to earn trophies and +5 Time Tokens each.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
