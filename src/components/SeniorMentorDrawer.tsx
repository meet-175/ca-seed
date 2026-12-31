import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Coffee,
  Lock,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  canClaimDailyRefill,
  claimDailyRefill,
  DAILY_REFILL_AMOUNT,
  ensureMentorBadgeListener,
  getMentorState,
  getRecentNotes,
  INITIAL_TIME_TOKENS,
  recordModuleVisit,
  resolveModuleBriefing,
  SeniorMentorState,
  TIME_TOKENS_EVENT,
  TROPHY_BONUS_TOKENS,
  unlockSeniorHint,
} from '../utils/seniorMentor';
import {
  evaluateFmBadges,
  evaluateMentorBadges,
  readFmProgressSnapshot,
} from '../utils/badgeManager';
import { magneticHandlers, spotlightHandlers } from './ReadingPreferencesControls';

export interface SeniorMentorDrawerProps {
  activeScreen: string;
  activeClientId?: string;
  activeClauseCategory?: string;
}

function SeniorAvatar({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'w-7 h-7' : 'w-11 h-11';
  return (
    <div
      className={`${cls} rounded-full border shrink-0 flex items-center justify-center relative overflow-hidden`}
      style={{
        background: 'var(--btn-primary-gradient)',
        borderColor: 'var(--accent-border)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className="w-full h-full">
        <circle cx="18" cy="13.5" r="5.5" fill="currentColor" opacity="0.92" style={{ color: 'var(--btn-primary-ink)' }} />
        <path
          d="M8.5 31.5c0-5.4 4.25-9.2 9.5-9.2s9.5 3.8 9.5 9.2"
          fill="currentColor"
          opacity="0.92"
          style={{ color: 'var(--btn-primary-ink)' }}
        />
        <rect x="13" y="12.2" width="10" height="1.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.65" style={{ color: 'var(--btn-primary-ink)' }} />
      </svg>
    </div>
  );
}

export const SeniorMentorDrawer: React.FC<SeniorMentorDrawerProps> = ({
  activeScreen,
  activeClientId,
  activeClauseCategory,
}) => {
  const [open, setOpen] = useState(false);
  const [mentorState, setMentorState] = useState<SeniorMentorState>(() => getMentorState());
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [tab, setTab] = useState<'briefing' | 'history'>('briefing');
  const [justUnlockedId, setJustUnlockedId] = useState<string | null>(null);

  useEffect(() => {
    ensureMentorBadgeListener();
    const sync = () => setMentorState(getMentorState());
    const onTokens = (evt: Event) => {
      const detail = (evt as CustomEvent<SeniorMentorState>).detail;
      if (detail) {
        setMentorState(detail);
        evaluateMentorBadges({ consultCount: detail.consultCount, balance: detail.balance });
      } else {
        sync();
      }
    };
    window.addEventListener(TIME_TOKENS_EVENT, onTokens);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(TIME_TOKENS_EVENT, onTokens);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    const next = recordModuleVisit(activeScreen);
    setMentorState(next);
    const fmSnapshot = readFmProgressSnapshot();
    const visitedInter = next.visitedModules.includes('fm-inter') || activeScreen === 'fm-inter';
    const visitedFinal =
      next.visitedModules.includes('fm-final-advisory') || activeScreen === 'fm-final-advisory';
    evaluateFmBadges({
      visitedInter,
      visitedFinal,
      interMemos: fmSnapshot.interMemos,
      interLevel: fmSnapshot.interLevel,
      finalMandates: fmSnapshot.finalMandates,
    });
  }, [activeScreen]);

  const briefing = useMemo(
    () =>
      resolveModuleBriefing({
        activeScreen,
        activeClientId,
        activeClauseCategory,
      }),
    [activeScreen, activeClientId, activeClauseCategory]
  );

  const recentNotes = useMemo(() => getRecentNotes(mentorState, 12), [mentorState]);
  const dailyAvailable = canClaimDailyRefill(mentorState);
  const walletPct = Math.min(100, Math.round((mentorState.balance / Math.max(INITIAL_TIME_TOKENS, 100)) * 100));

  const handleUnlock = (hintId: string, cost: number, title: string, body: string) => {
    const res = unlockSeniorHint({
      hintId,
      cost,
      title,
      body,
      moduleLabel: briefing.moduleLabel,
    });
    setMentorState(res.state);
    if (!res.ok) {
      setFeedback({ kind: 'err', text: res.reason ?? 'Not enough Time Tokens.' });
      return;
    }
    evaluateMentorBadges({
      consultCount: res.state.consultCount,
      balance: res.state.balance,
    });
    setJustUnlockedId(hintId);
    setFeedback(
      res.alreadyUnlocked
        ? { kind: 'ok', text: 'Already unlocked — free to review anytime.' }
        : { kind: 'ok', text: `Unlocked “${title}” (−${cost} Time Tokens).` }
    );
  };

  const handleClaimDaily = () => {
    const res = claimDailyRefill();
    setMentorState(res.state);
    if (!res.ok) {
      setFeedback({ kind: 'err', text: 'Today’s Tea Break refill is already claimed.' });
      return;
    }
    evaluateMentorBadges({
      consultCount: res.state.consultCount,
      balance: res.state.balance,
    });
    setFeedback({
      kind: 'ok',
      text: `+${res.added} Time Tokens added from your Daily Tea Break!`,
    });
  };

  return (
    <>
      {/* Floating bottom-right trigger pill on every authenticated module */}
      <button
        type="button"
        onClick={() => {
          setFeedback(null);
          setOpen(true);
        }}
        aria-label={`Open Senior Mentor Raghav Sen (${mentorState.balance} Time Tokens)`}
        data-testid="senior-mentor-trigger"
        className="btn-magnetic btn-premium-primary fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 min-h-[44px] rounded-full border shadow-xl cursor-pointer whitespace-nowrap"
        style={{
          marginBottom: 'env(safe-area-inset-bottom)',
          borderColor: 'var(--accent-border)',
        }}
        {...magneticHandlers(0.18)}
      >
        <SeniorAvatar size="sm" />
        <span className="text-xs font-semibold tracking-tight">Senior</span>
        <span
          className="inline-flex items-center gap-1 pl-2 border-l text-xs font-mono font-semibold tabular-nums"
          style={{ borderColor: 'rgba(128,128,128,0.35)' }}
        >
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          {mentorState.balance}
        </span>
      </button>

      {/* Slide-over drawer */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Senior Mentor Raghav Sen"
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <aside
            className="w-full max-w-md h-full flex flex-col border-l shadow-2xl overflow-hidden"
            style={{
              backgroundColor: 'var(--canvas)',
              borderColor: 'var(--hairline)',
              color: 'var(--ink)',
            }}
          >
            {/* Header */}
            <header
              className="surface-glass px-5 py-4 border-b flex items-center justify-between gap-3"
              style={{ borderColor: 'var(--hairline-subtle)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <SeniorAvatar size="md" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2
                      className="font-editorial text-base font-semibold truncate"
                      style={{ color: 'var(--ink)' }}
                    >
                      Raghav Sen
                    </h2>
                  </div>
                  <p
                    className="text-[11px] truncate"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Senior Audit &amp; Advisory Manager
                  </p>
                  <p
                    className="text-[11px] font-medium truncate"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {briefing.moduleLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Senior Mentor"
                className="btn-magnetic min-w-[40px] min-h-[40px] rounded-lg border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'var(--elevated)',
                  borderColor: 'var(--hairline-subtle)',
                  color: 'var(--ink-2)',
                }}
                {...magneticHandlers(0.18)}
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Wallet Card */}
            <div
              className="px-5 py-3.5 border-b space-y-3"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline-subtle)',
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p
                    className="text-[10px] font-mono uppercase tracking-wider"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    Studio Time Tokens
                  </p>
                  <p
                    className="text-2xl font-bold font-mono tabular-nums leading-tight"
                    style={{ color: 'var(--ink)' }}
                  >
                    {mentorState.balance}
                    <span
                      className="text-xs font-normal ml-1.5"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      available
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!dailyAvailable}
                  onClick={handleClaimDaily}
                  className={`btn-magnetic btn-progress px-3 py-2 min-h-[38px] rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${
                    dailyAvailable ? 'btn-premium-primary border-transparent' : ''
                  }`}
                  style={
                    dailyAvailable
                      ? ({ '--btn-progress': '0' } as React.CSSProperties)
                      : {
                          backgroundColor: 'var(--elevated)',
                          borderColor: 'var(--hairline-subtle)',
                          color: 'var(--ink-muted)',
                        }
                  }
                  {...magneticHandlers(0.12)}
                >
                  <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{dailyAvailable ? `Daily +${DAILY_REFILL_AMOUNT}` : 'Claimed Today'}</span>
                </button>
              </div>

              <div
                className="h-1.5 w-full rounded-full overflow-hidden"
                style={{ backgroundColor: 'var(--elevated-2)' }}
              >
                <div
                  className="theme-progress-bar h-full rounded-full transition-all duration-300"
                  style={{ width: `${walletPct}%` }}
                />
              </div>

              <div
                className="flex items-center justify-between text-[11px] font-mono tabular-nums"
                style={{ color: 'var(--ink-muted)' }}
              >
                <span>Earned {mentorState.totalEarned} · Spent {mentorState.totalSpent}</span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent-text)' }}>
                  <Trophy className="w-3 h-3" aria-hidden="true" />
                  +{TROPHY_BONUS_TOKENS}/trophy
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div
              className="px-5 py-2 border-b flex items-center gap-2"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--hairline-subtle)',
              }}
            >
              <button
                type="button"
                onClick={() => setTab('briefing')}
                className={`btn-magnetic flex-1 min-h-[36px] rounded-lg border text-xs font-semibold cursor-pointer ${
                  tab === 'briefing' ? 'segmented-active border-transparent' : ''
                }`}
                style={
                  tab === 'briefing'
                    ? undefined
                    : {
                        backgroundColor: 'var(--elevated)',
                        borderColor: 'var(--hairline-subtle)',
                        color: 'var(--ink-2)',
                      }
                }
                {...magneticHandlers(0.1)}
              >
                Module Briefing
              </button>
              <button
                type="button"
                onClick={() => setTab('history')}
                className={`btn-magnetic flex-1 min-h-[36px] rounded-lg border text-xs font-semibold cursor-pointer tabular-nums ${
                  tab === 'history' ? 'segmented-active border-transparent' : ''
                }`}
                style={
                  tab === 'history'
                    ? undefined
                    : {
                        backgroundColor: 'var(--elevated)',
                        borderColor: 'var(--hairline-subtle)',
                        color: 'var(--ink-2)',
                      }
                }
                {...magneticHandlers(0.1)}
              >
                Saved Notes ({recentNotes.length})
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {feedback && (
                <div
                  role={feedback.kind === 'err' ? 'alert' : 'status'}
                  className="rounded-xl border px-3.5 py-2.5 text-xs leading-snug"
                  style={
                    feedback.kind === 'ok'
                      ? {
                          backgroundColor: 'var(--accent-soft)',
                          borderColor: 'var(--accent-border)',
                          color: 'var(--ink)',
                        }
                      : {
                          backgroundColor: 'rgba(190, 18, 60, 0.14)',
                          borderColor: 'rgba(244, 63, 94, 0.45)',
                          color: 'var(--ink)',
                        }
                  }
                >
                  {feedback.text}
                </div>
              )}

              {tab === 'briefing' ? (
                <>
                  {/* Senior intro card */}
                  <div
                    className="rounded-xl border p-3.5 space-y-1.5"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--hairline-subtle)',
                    }}
                  >
                    <p
                      className="text-[10px] font-mono uppercase tracking-wider"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {briefing.seniorMood}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                      “{briefing.greeting}”
                    </p>
                  </div>

                  {/* 3 Progressive Hint Tiers */}
                  <section className="space-y-2.5">
                    <h3
                      className="text-xs font-semibold uppercase tracking-wider font-mono"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Help Tiers
                    </h3>
                    {briefing.tiers.map((tier) => {
                      const unlocked = Boolean(mentorState.unlockedHints[tier.id]);
                      const affordable = mentorState.balance >= tier.cost;
                      return (
                        <div
                          key={tier.id}
                          className="card-spotlight rounded-xl border p-3.5 space-y-2"
                          style={{
                            borderColor:
                              justUnlockedId === tier.id
                                ? 'var(--accent-border)'
                                : 'var(--hairline-subtle)',
                          }}
                          {...spotlightHandlers}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p
                                className="text-[10px] font-mono uppercase tracking-wider"
                                style={{ color: 'var(--accent-text)' }}
                              >
                                {tier.tierLabel}
                              </p>
                              <p
                                className="text-sm font-semibold leading-snug"
                                style={{ color: 'var(--ink)' }}
                              >
                                {tier.title}
                              </p>
                            </div>
                            {unlocked ? (
                              <span
                                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold shrink-0"
                                style={{ color: 'var(--accent-text)' }}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                Unlocked
                              </span>
                            ) : (
                              <button
                                type="button"
                                disabled={!affordable}
                                onClick={() =>
                                  handleUnlock(tier.id, tier.cost, tier.title, tier.body)
                                }
                                className={`btn-magnetic px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-mono font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed tabular-nums ${
                                  affordable ? 'btn-premium-primary border-transparent' : ''
                                }`}
                                style={
                                  affordable
                                    ? undefined
                                    : {
                                        backgroundColor: 'var(--elevated)',
                                        borderColor: 'var(--hairline-subtle)',
                                        color: 'var(--ink-muted)',
                                      }
                                }
                                {...magneticHandlers(0.14)}
                              >
                                <span className="inline-flex items-center gap-1">
                                  <Lock className="w-3 h-3" aria-hidden="true" />−{tier.cost}
                                </span>
                              </button>
                            )}
                          </div>
                          {unlocked ? (
                            <p
                              className="text-xs leading-relaxed pt-1 border-t"
                              style={{
                                borderColor: 'var(--hairline-subtle)',
                                color: 'var(--ink-2)',
                              }}
                            >
                              {tier.body}
                            </p>
                          ) : (
                            <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                              Spend {tier.cost} Time Tokens to unlock this briefing permanently for your account on this device.
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </section>

                  {/* Quick Topic Consult */}
                  <section className="space-y-2.5 pt-1">
                    <h3
                      className="text-xs font-semibold uppercase tracking-wider font-mono"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Quick Topic Consult
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {briefing.topics.map((topic) => {
                        const unlocked = Boolean(mentorState.unlockedHints[topic.id]);
                        const affordable = mentorState.balance >= topic.cost;
                        return (
                          <div
                            key={topic.id}
                            className="rounded-xl border p-3 space-y-2"
                            style={{
                              backgroundColor: 'var(--surface)',
                              borderColor: 'var(--hairline-subtle)',
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="inline-flex items-center gap-1.5 text-xs font-semibold"
                                style={{ color: 'var(--ink)' }}
                              >
                                <Sparkles
                                  className="w-3.5 h-3.5"
                                  style={{ color: 'var(--accent-text)' }}
                                  aria-hidden="true"
                                />
                                {topic.label}
                              </span>
                              {unlocked ? (
                                <span
                                  className="text-[10px] font-mono font-semibold"
                                  style={{ color: 'var(--accent-text)' }}
                                >
                                  Saved
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  disabled={!affordable}
                                  onClick={() =>
                                    handleUnlock(topic.id, topic.cost, topic.title, topic.body)
                                  }
                                  className="btn-magnetic px-2.5 py-1 min-h-[32px] rounded-md border text-[11px] font-mono font-semibold whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed tabular-nums"
                                  style={{
                                    backgroundColor: 'var(--elevated)',
                                    borderColor: 'var(--accent-border)',
                                    color: 'var(--accent-text)',
                                  }}
                                  {...magneticHandlers(0.12)}
                                >
                                  −{topic.cost} Tokens
                                </button>
                              )}
                            </div>
                            {unlocked && (
                              <p
                                className="text-xs leading-relaxed pt-1 border-t"
                                style={{
                                  borderColor: 'var(--hairline-subtle)',
                                  color: 'var(--ink-2)',
                                }}
                              >
                                {topic.body}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </>
              ) : (
                <section className="space-y-2.5">
                  {recentNotes.length === 0 ? (
                    <div
                      className="rounded-xl border p-6 text-center space-y-1.5"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--hairline-subtle)',
                      }}
                    >
                      <BookOpen
                        className="w-5 h-5 mx-auto"
                        style={{ color: 'var(--ink-muted)' }}
                        aria-hidden="true"
                      />
                      <p className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                        No unlocked notes yet
                      </p>
                      <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        Every briefing you unlock with Raghav Sen is saved here so you can revisit it anytime for free.
                      </p>
                    </div>
                  ) : (
                    recentNotes.map((note) => (
                      <article
                        key={note.id}
                        className="rounded-xl border p-3.5 space-y-1.5"
                        style={{
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--hairline-subtle)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10px] font-mono uppercase tracking-wider truncate"
                            style={{ color: 'var(--accent-text)' }}
                          >
                            {note.moduleLabel}
                          </span>
                          <span
                            className="text-[10px] font-mono tabular-nums shrink-0"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            −{note.cost} tokens
                          </span>
                        </div>
                        <h4
                          className="text-xs font-semibold"
                          style={{ color: 'var(--ink)' }}
                        >
                          {note.title}
                        </h4>
                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: 'var(--ink-2)' }}
                        >
                          {note.body}
                        </p>
                      </article>
                    ))
                  )}
                </section>
              )}
            </div>

            {/* Footer note */}
            <footer
              className="px-5 py-3 border-t text-[10px] leading-snug"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--hairline-subtle)',
                color: 'var(--ink-muted)',
              }}
            >
              Educational simulation mentor only. Notes are for exam practice and do not constitute official legal, audit, tax, or investment advice.
            </footer>
          </aside>
        </div>
      )}
    </>
  );
};

export default SeniorMentorDrawer;
