import React, { lazy, Suspense, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Scale,
  Search,
  TrendingUp,
  User,
} from 'lucide-react';
import { formatAuthError, useAuth } from '../../context/AuthContext';
import { AgeBand, MONTHLY_PRICE_INR, formatInr } from '../../lib/plans';
import type { LegalDocTab } from '../LegalDocsModal';
import { openCookiePreferences } from '../CookieConsentBanner';
import {
  ReadingPreferencesControls,
  magneticHandlers,
  spotlightHandlers,
} from '../ReadingPreferencesControls';

const LegalDocsModal = lazy(() =>
  import('../LegalDocsModal').then((m) => ({ default: m.LegalDocsModal }))
);

type AuthMode = 'login' | 'signup' | 'reset';

const ACCESS_OVERVIEW = [
  {
    id: 'audit',
    title: 'Audit & Ethics',
    meta: 'Free: 21-WP Statutory Desk · Pro: 129 labs',
    priceLabel: 'Included in Pro',
    unlocked: true,
    Icon: Search,
  },
  {
    id: 'law',
    title: 'Corporate Affairs',
    meta: 'Free: Shadow Meeting Room · Pro: Depts 1–6',
    priceLabel: 'Included in Pro',
    unlocked: true,
    Icon: Scale,
  },
  {
    id: 'fm',
    title: 'FM Investor’s Desk',
    meta: 'Free: 5-tab Core Analyst Desk · Pro: 9 tabs',
    priceLabel: 'Included in Pro',
    unlocked: true,
    Icon: TrendingUp,
  },
] as const;

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export const AuthPage: React.FC = () => {
  const { signInWithGoogle, signInWithEmail, signUpWithEmail, sendResetEmail } =
    useAuth();

  const [mode, setMode] = useState<AuthMode>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [ageBand, setAgeBand] = useState<AgeBand | null>(null);
  const [legalTab, setLegalTab] = useState<LegalDocTab | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [highlightConsent, setHighlightConsent] = useState(false);
  const consentSectionRef = useRef<HTMLDivElement | null>(null);

  const signupConsentReady = Boolean(ageBand && policyAccepted && termsAccepted);

  const focusMissingConsent = (message: string) => {
    setErrorMsg(message);
    setHighlightConsent(true);
    consentSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setErrorMsg(null);
    setSuccessMsg(null);
    setHighlightConsent(false);
  };

  const handleGoogle = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (mode === 'signup') {
      if (!ageBand) {
        focusMissingConsent('Please confirm your age group below before signing up with Google.');
        return;
      }
      if (!policyAccepted || !termsAccepted) {
        focusMissingConsent('Please check both consent boxes below (Terms/Privacy and simulation disclaimer) before signing up with Google.');
        return;
      }
    }
    setHighlightConsent(false);
    setGoogleBusy(true);
    try {
      await signInWithGoogle(mode === 'signup' && ageBand ? { ageBand } : undefined);
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setGoogleBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (mode === 'reset') {
      setSubmitting(true);
      try {
        await sendResetEmail(trimmedEmail);
        setSuccessMsg(
          'Password reset link sent. Check your inbox (and spam folder).'
        );
      } catch (err) {
        setErrorMsg(formatAuthError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (mode === 'signup' ? password.length < 8 : password.length < 6) {
      setErrorMsg(
        mode === 'signup'
          ? 'Please choose a stronger password (at least 8 characters).'
          : 'Password must be at least 6 characters.'
      );
      return;
    }

    if (mode === 'signup' && fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (mode === 'signup') {
      if (!ageBand) {
        focusMissingConsent('Please confirm whether you are 18+ or under 18 with parent/guardian consent.');
        return;
      }
      if (!policyAccepted) {
        focusMissingConsent('Please agree to the Terms of Service and Privacy Policy before creating an account.');
        return;
      }
      if (!termsAccepted) {
        focusMissingConsent('Please acknowledge the educational simulation disclaimer before creating an account.');
        return;
      }
    }
    setHighlightConsent(false);

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        await signUpWithEmail(fullName.trim(), trimmedEmail, password, {
          ageBand: ageBand!,
        });
      } else {
        await signInWithEmail(trimmedEmail, password);
      }
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const busy = submitting || googleBusy;
  const signupCompletedSteps =
    mode === 'signup'
      ? [
          fullName.trim().length >= 2,
          email.trim().includes('@'),
          password.length >= 8,
          Boolean(ageBand),
          policyAccepted,
          termsAccepted,
        ].filter(Boolean).length
      : 0;
  const submitProgress = mode === 'signup' ? signupCompletedSteps / 6 : 0;

  return (
    <div className="audit-lab-root theme-canvas min-h-screen flex flex-col lg:flex-row">
      {/* Left Brand & Track Access Column */}
      <aside className="theme-surface lg:w-[48%] xl:w-[46%] relative overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-12 py-10 lg:py-12 border-b lg:border-b-0 lg:border-r theme-divider">
        <div
          aria-hidden="true"
          className="paper-grid absolute inset-0 opacity-70 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none blur-3xl opacity-[0.14]"
          style={{ background: 'var(--accent)' }}
        />

        <div className="relative space-y-8 max-w-lg">
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] theme-accent-text uppercase">
              Chartered Seed Studio
            </p>
            <p className="text-xs theme-ink-muted">
              Interactive Simulations for CA Inter &amp; CA Final Exam Prep
            </p>
          </div>

          <div className="space-y-4">
            <h1 className="font-editorial text-3xl sm:text-4xl xl:text-[42px] font-semibold leading-[1.12] tracking-tight theme-ink">
              Practice inside real case files before exam day.
            </h1>
            <p className="text-sm sm:text-base theme-ink-2 leading-relaxed max-w-md">
              Every free account includes{' '}
              <span className="theme-ink font-semibold">
                1 large flagship module from each track
              </span>
              . Upgrade individual tracks or all three whenever you are ready.
            </p>
          </div>

          {/* Crisp 3-Track Access Ledger */}
          <div className="pt-4 border-t theme-divider space-y-3">
            <div className="flex items-center justify-between text-xs font-mono theme-ink-muted">
              <span>FREE IN EVERY TRACK</span>
              <span>UPGRADE</span>
            </div>

            <div className="divide-y theme-divider border-t border-b">
              {ACCESS_OVERVIEW.map(({ id, title, meta, priceLabel, Icon }) => (
                <div
                  key={id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg border theme-elevated flex items-center justify-center shrink-0">
                      <Icon
                        className="w-4 h-4 theme-accent-icon"
                        aria-hidden={true}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold theme-ink truncate">
                        {title}
                      </p>
                      <p className="text-xs theme-ink-muted truncate font-mono tabular-nums">
                        {meta}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 font-mono text-xs tabular-nums whitespace-nowrap">
                    <Check className="w-3.5 h-3.5 theme-accent-icon" aria-hidden={true} />
                    <span className="theme-ink-2">{priceLabel}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs theme-ink-muted font-mono tabular-nums">
              Pro Pass: {formatInr(MONTHLY_PRICE_INR)} / 30 days · no autopay · unlocks all 3 tracks
            </p>
          </div>
        </div>

        <p className="relative pt-8 text-xs theme-ink-muted max-w-md leading-relaxed">
          Chartered Seed Studio is an independent educational simulation not affiliated with or endorsed by ICAI, MCA, SEBI, IBBI, or CBDT; all scenarios, entities, banks, and filing IDs are fictional; and content is for exam practice only, not professional legal, tax, or audit advice.
        </p>
      </aside>

      {/* Right Authentication Form Panel */}
      <main className="flex-1 flex flex-col justify-center px-5 sm:px-8 py-8 sm:py-12 relative">
        <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-10">
          <ReadingPreferencesControls />
        </div>
        <div className="w-full max-w-[420px] mx-auto space-y-6 pt-8 sm:pt-4">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold theme-ink tracking-tight">
              {mode === 'login'
                ? 'Welcome back'
                : mode === 'signup'
                  ? 'Create your account'
                  : 'Reset password'}
            </h2>
            <p className="text-sm theme-ink-muted">
              {mode === 'login'
                ? 'Sign in to access your Audit labs, unlocked tracks, and receipts.'
                : mode === 'signup'
                  ? 'Start practicing Audit & Ethics free in under a minute.'
                  : 'We will email a secure reset link to your registered address.'}
            </p>
          </div>

          <div
            {...spotlightHandlers}
            className="card-spotlight rounded-2xl border p-6 sm:p-7 space-y-5 shadow-sm"
          >
            {/* Segmented Mode Switcher */}
            {mode !== 'reset' && (
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="segmented-track grid grid-cols-2 p-1 rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => switchMode('login')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    mode === 'login' ? 'segmented-active' : 'segmented-idle'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => switchMode('signup')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    mode === 'signup' ? 'segmented-active' : 'segmented-idle'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Google Sign-In */}
            {mode !== 'reset' && (
              <>
                <button
                  type="button"
                  {...magneticHandlers(0.14)}
                  data-loading={googleBusy ? 'true' : undefined}
                  disabled={busy}
                  onClick={handleGoogle}
                  className={`btn-magnetic btn-progress btn-premium-ghost w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap ${
                    mode === 'signup' && !signupConsentReady ? 'opacity-90' : ''
                  }`}
                >
                  {googleBusy ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <GoogleMark />
                  )}
                  <span>
                    {mode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
                  </span>
                </button>
                {mode === 'signup' && !signupConsentReady && (
                  <p className="text-[11px] theme-ink-muted text-center -mt-2">
                    Complete the 3 short confirmations below to unlock Google &amp; email sign-up.
                  </p>
                )}

                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 border-t theme-divider" />
                  <span className="text-xs theme-ink-muted font-mono">
                    or email
                  </span>
                  <div className="h-px flex-1 border-t theme-divider" />
                </div>
              </>
            )}

            {/* Error / Success Callouts */}
            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 leading-relaxed"
              >
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 leading-relaxed"
              >
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {mode === 'signup' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-fullname"
                    className="block text-xs font-semibold theme-ink"
                  >
                    Full name
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 theme-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-fullname"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={80}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="theme-input w-full min-h-[44px] pl-9 pr-3 py-2 text-sm rounded-xl border"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold theme-ink"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 theme-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="theme-input w-full min-h-[44px] pl-9 pr-3 py-2 text-sm rounded-xl border"
                  />
                </div>
              </div>

              {mode !== 'reset' && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-semibold theme-ink"
                    >
                      Password
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => switchMode('reset')}
                        className="text-xs font-semibold theme-accent-text hover:underline cursor-pointer"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 theme-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={
                        mode === 'signup' ? 'new-password' : 'current-password'
                      }
                      required
                      minLength={mode === 'signup' ? 8 : 6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        mode === 'signup'
                          ? 'At least 8 characters'
                          : 'Enter password'
                      }
                      className="theme-input w-full min-h-[44px] pl-9 pr-10 py-2 text-sm rounded-xl border"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="p-2 theme-ink-muted hover:opacity-80 absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'signup' && (
                <div
                  ref={consentSectionRef}
                  className={`space-y-3 rounded-xl transition-all ${
                    highlightConsent && !signupConsentReady
                      ? 'ring-2 ring-amber-500/80 p-1.5 -mx-1.5'
                      : ''
                  }`}
                >
                  {/* DPDP Act Sec. 9 Age & Guardian Consent Gate */}
                  <fieldset className="rounded-lg border theme-divider theme-elevated p-3 space-y-2">
                    <legend className="px-1 text-[11px] font-semibold theme-ink">
                      Age &amp; Guardian Consent (Required)
                    </legend>
                    <label className="flex items-start gap-2 text-[11px] leading-relaxed theme-ink-2 cursor-pointer">
                      <input
                        type="radio"
                        name="auth-age-band"
                        value="18_plus"
                        checked={ageBand === '18_plus'}
                        onChange={() => {
                          setAgeBand('18_plus');
                          setErrorMsg(null);
                        }}
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent)]"
                      />
                      <span>I confirm I am 18 years or older</span>
                    </label>
                    <label className="flex items-start gap-2 text-[11px] leading-relaxed theme-ink-2 cursor-pointer">
                      <input
                        type="radio"
                        name="auth-age-band"
                        value="under_18_guardian_consented"
                        checked={ageBand === 'under_18_guardian_consented'}
                        onChange={() => {
                          setAgeBand('under_18_guardian_consented');
                          setErrorMsg(null);
                        }}
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent)]"
                      />
                      <span>
                        I am under 18 and have my parent or legal guardian&rsquo;s consent to use this educational platform
                      </span>
                    </label>
                  </fieldset>

                  <label className="flex items-start gap-2.5 rounded-lg border theme-divider theme-elevated p-3 text-[11px] leading-relaxed theme-ink-2 cursor-pointer">
                    <input
                      type="checkbox"
                      id="auth-policy-checkbox"
                      checked={policyAccepted}
                      onChange={(e) => {
                        setPolicyAccepted(e.target.checked);
                        setErrorMsg(null);
                      }}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[var(--accent)]"
                    />
                    <span>
                      I agree to the{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setLegalTab('terms');
                        }}
                        className="font-semibold theme-accent-text underline cursor-pointer"
                      >
                        Terms of Service
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setLegalTab('privacy');
                        }}
                        className="font-semibold theme-accent-text underline cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                      .
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 rounded-lg border theme-divider theme-elevated p-3 text-[11px] leading-relaxed theme-ink-muted cursor-pointer">
                    <input
                      type="checkbox"
                      id="auth-terms-checkbox"
                      checked={termsAccepted}
                      onChange={(e) => {
                        setTermsAccepted(e.target.checked);
                        setErrorMsg(null);
                      }}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[var(--accent)]"
                    />
                    <span>
                      I understand that Chartered Seed Studio is an independent educational simulation not affiliated with or endorsed by ICAI, MCA, SEBI, IBBI, or CBDT; all scenarios, entities, banks, and filing IDs are fictional; and content is for exam practice only, not professional legal, tax, or audit advice.
                    </span>
                  </label>
                </div>
              )}

              <button
                type="submit"
                {...magneticHandlers(0.2)}
                data-loading={submitting ? 'true' : undefined}
                disabled={busy}
                style={
                  mode === 'signup'
                    ? ({ '--btn-progress': submitProgress } as React.CSSProperties)
                    : undefined
                }
                className={`btn-magnetic btn-progress btn-premium-primary w-full min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap ${
                  mode === 'signup' && !signupConsentReady ? 'opacity-85' : ''
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>
                      {mode === 'login'
                        ? 'Signing in...'
                        : mode === 'signup'
                          ? 'Creating account...'
                          : 'Sending link...'}
                    </span>
                  </>
                ) : (
                  <>
                    <span>
                      {mode === 'login'
                        ? 'Sign In'
                        : mode === 'signup'
                          ? signupConsentReady
                            ? 'Create Free Account'
                            : `Complete Setup (${signupCompletedSteps}/6)`
                          : 'Send Reset Link'}
                    </span>
                    <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {mode === 'reset' && (
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="w-full text-center text-xs font-semibold theme-accent-text hover:underline cursor-pointer"
              >
                Back to Sign In
              </button>
            )}
          </div>

          <p className="text-center text-xs theme-ink-muted">
            {mode === 'login' ? (
              <>
                New to the studio?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-semibold theme-accent-text hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-semibold theme-accent-text hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] theme-ink-muted pt-1">
            <button type="button" onClick={() => setLegalTab('about')} className="hover:underline cursor-pointer">
              About Us
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => setLegalTab('pricing')} className="hover:underline cursor-pointer">
              Pricing
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => setLegalTab('privacy')} className="hover:underline cursor-pointer">
              Privacy Policy
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => setLegalTab('terms')} className="hover:underline cursor-pointer">
              Terms
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => setLegalTab('refunds')} className="hover:underline cursor-pointer">
              Refunds
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => setLegalTab('grievance')} className="hover:underline cursor-pointer">
              Grievance Officer
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => setLegalTab('compliance')} className="hover:underline cursor-pointer">
              Compliance
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={openCookiePreferences} className="hover:underline cursor-pointer">
              Cookie Settings
            </button>
          </div>
          <p className="text-[10px] text-center leading-relaxed pt-1" style={{ color: 'var(--ink-muted)' }}>
            Chartered Seed Studio &middot; Operated by Meet Patel (Sole Creator) &middot; New Dhodiayawad St, Vyara, Gujarat, India &middot;{' '}
            <a href="mailto:Chartered.seed.support@gmail.com" className="underline">
              Chartered.seed.support@gmail.com
            </a>
          </p>
        </div>
      </main>

      {legalTab !== null && (
        <Suspense fallback={null}>
          <LegalDocsModal
            isOpen
            initialTab={legalTab}
            onClose={() => setLegalTab(null)}
          />
        </Suspense>
      )}
    </div>
  );
};

export default AuthPage;
