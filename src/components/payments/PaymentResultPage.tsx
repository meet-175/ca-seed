import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Printer,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import successArtUrl from '../../assets/images/gujarati_payment_success_art.webp';
import failedArtUrl from '../../assets/images/gujarati_payment_failed_art.webp';
import {
  MONTHLY_PRICE_INR,
  PaidModuleId,
  PaymentMethod,
  PaymentMode,
  formatInr,
  formatShortDate,
} from '../../lib/plans';
import { ReadingPreferencesControls } from '../ReadingPreferencesControls';

export interface PaymentResultData {
  status: 'success' | 'failed';
  reference: string;
  orderId?: string;
  planLabel?: string;
  amountInr?: number;
  method?: PaymentMethod;
  paymentMode?: PaymentMode;
  periodEndIso?: string;
  timestampIso: string;
  message: string;
}

export interface PaymentResultPageProps {
  result: PaymentResultData;
  onBackToStudio: () => void;
  onLaunchModule?: (moduleId: PaidModuleId) => void;
  onRetryPayment: () => void;
  onOpenBillingHistory: () => void;
}

const METHOD_LABELS: Record<PaymentMethod, string> = {
  upi: 'UPI',
  card: 'Debit / Credit Card',
  netbanking: 'Net Banking',
  stripe_checkout: 'Stripe Checkout',
  razorpay_checkout: 'Razorpay (UPI / Card / Net Banking)',
};

/**
 * Pure geometric Gujarati Patola / Bandhani inspired repeating Toran border
 * crafted as inline SVG so it stays razor-sharp at any DPI in both themes.
 */
const GujaratiToranBorder: React.FC<{ variant: 'success' | 'failed'; flip?: boolean }> = ({
  variant,
  flip = false,
}) => {
  const accentPrimary = variant === 'success' ? '#C47E4D' : '#8C624A';
  const accentSecondary = variant === 'success' ? '#1E7A74' : '#58677E';
  const dotColor = variant === 'success' ? '#E4A853' : '#B99278';

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''}`}
    >
      <svg
        viewBox="0 0 960 36"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-7 sm:h-9 block"
      >
        {/* Top double-stitch Bandhani border */}
        <line x1="0" y1="2" x2="960" y2="2" stroke={accentPrimary} strokeWidth="2" opacity="0.85" />
        <line x1="0" y1="6" x2="960" y2="6" stroke={accentSecondary} strokeWidth="1" opacity="0.7" />
        {Array.from({ length: 16 }).map((_, idx) => {
          const x = idx * 60;
          return (
            <g key={idx} transform={`translate(${x}, 0)`}>
              {/* Scalloped toran arch */}
              <path
                d="M0 8 Q30 34 60 8"
                fill="none"
                stroke={accentPrimary}
                strokeWidth="1.6"
                opacity="0.9"
              />
              {/* Inner Patola diamond medallion */}
              <polygon
                points="30,10 38,18 30,26 22,18"
                fill={accentSecondary}
                fillOpacity="0.22"
                stroke={accentSecondary}
                strokeWidth="1.2"
              />
              {/* Mirror-work Lippan center dot */}
              <circle cx="30" cy="18" r="2.6" fill={dotColor} />
              {/* Flanking Bandhani dots */}
              <circle cx="12" cy="12" r="1.4" fill={dotColor} opacity="0.8" />
              <circle cx="48" cy="12" r="1.4" fill={dotColor} opacity="0.8" />
              <circle cx="0" cy="12" r="2" fill={accentPrimary} />
              <line x1="30" y1="26" x2="30" y2="33" stroke={accentPrimary} strokeWidth="1.2" />
              <circle cx="30" cy="34" r="1.8" fill={dotColor} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

function formatIstTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return `${date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })} IST`;
}

export const PaymentResultPage: React.FC<PaymentResultPageProps> = ({
  result,
  onBackToStudio,
  onLaunchModule,
  onRetryPayment,
  onOpenBillingHistory,
}) => {
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isSuccess = result.status === 'success';
  const artSrc = isSuccess ? successArtUrl : failedArtUrl;

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(result.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="audit-lab-root theme-canvas min-h-screen flex flex-col"
      style={{
        backgroundImage: isSuccess
          ? 'radial-gradient(circle at 12% 18%, rgba(196, 126, 77, 0.11), transparent 38%), radial-gradient(circle at 88% 82%, rgba(30, 122, 116, 0.11), transparent 40%)'
          : 'radial-gradient(circle at 15% 20%, rgba(140, 98, 74, 0.09), transparent 38%), radial-gradient(circle at 85% 80%, rgba(88, 103, 126, 0.1), transparent 40%)',
      }}
    >
      {/* Top Bar Contract */}
      <header className="surface-glass sticky top-0 z-30 border-b theme-divider px-4 sm:px-8 py-3 flex items-center justify-between gap-4 print:hidden">
        <button
          type="button"
          onClick={onBackToStudio}
          className="font-editorial text-lg font-semibold theme-ink whitespace-nowrap shrink-0 cursor-pointer"
        >
          Chartered Seed Studio
        </button>

        <div className="flex items-center gap-3 shrink-0">
          <ReadingPreferencesControls />
          <button
            type="button"
            onClick={onBackToStudio}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg border theme-divider theme-elevated text-xs font-semibold theme-ink inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Studio</span>
          </button>
        </div>
      </header>

      {/* Main Gujarati-Art Framed Receipt Landing Canvas */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <article className="rounded-2xl border theme-divider theme-surface overflow-hidden shadow-lg">
          <GujaratiToranBorder variant={result.status} />

          {/* Hero Artwork Band */}
          <div className="relative w-full aspect-[16/9] max-h-[340px] overflow-hidden border-b theme-divider bg-[#18191E]">
            {!imgFailed ? (
              <img
                src={artSrc}
                alt={
                  isSuccess
                    ? 'Gujarati Kutchi Lippan and Patola folk art tapestry with marigold toran, peacocks, lotus mandala, and glowing diyas celebrating a successful payment'
                    : 'Serene Gujarati Adalaj Stepwell carved sandstone arch artwork with calm lotus pond reflection and Bandhani border'
                }
                referrerPolicy="no-referrer"
                decoding="async"
                fetchPriority="high"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center p-6 text-center"
                style={{
                  background: isSuccess
                    ? 'linear-gradient(135deg, #1E1E24 0%, #7A3B2E 50%, #1B5E5A 100%)'
                    : 'linear-gradient(135deg, #1F242D 0%, #4A5568 55%, #7C5A46 100%)',
                }}
              >
                <p className="font-editorial text-2xl text-amber-100">
                  {isSuccess ? 'આભાર · Chartered Seed Studio' : 'Chartered Seed Studio'}
                </p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono tracking-[0.08em] text-amber-200">
                  {isSuccess ? 'આભાર · Payment Confirmed' : 'મદદ માટે તૈયાર · Payment Incomplete'}
                </p>
                <h1 className="font-editorial text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                  {isSuccess ? 'Payment Successful' : 'Payment Unsuccessful'}
                </h1>
              </div>
              <div
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 border ${
                  isSuccess
                    ? 'bg-emerald-600/90 border-emerald-200/70 text-white'
                    : 'bg-amber-700/90 border-amber-200/70 text-white'
                }`}
              >
                {isSuccess ? (
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <XCircle className="w-6 h-6" aria-hidden="true" />
                )}
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-9 space-y-8">
            <p className="text-sm sm:text-base theme-ink-2 leading-relaxed max-w-2xl">
              {result.message}
            </p>

            {/* Highlighted Payment Reference Number Row */}
            <div className="rounded-xl border theme-divider theme-elevated p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-mono theme-ink-muted">
                  Payment Reference Number
                </p>
                <p className="font-mono text-lg sm:text-xl font-semibold theme-ink break-all tabular-nums">
                  {result.reference}
                </p>
                <p className="text-[11px] theme-ink-muted">
                  Keep this reference number for receipts, billing history, or support inquiries.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyReference}
                className="min-h-[42px] px-4 py-2 rounded-lg border theme-divider theme-surface hover:opacity-90 text-xs font-semibold theme-ink inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 print:hidden"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>Copied Reference</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 theme-accent-icon" aria-hidden="true" />
                    <span>Copy Reference</span>
                  </>
                )}
              </button>
            </div>

            {/* Clean Ledger Details */}
            <div className="border-t border-b theme-divider divide-y theme-divider text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="theme-ink-muted">Status</span>
                <span
                  className={`font-semibold ${
                    isSuccess ? 'text-emerald-600' : 'text-amber-600'
                  }`}
                >
                  {isSuccess ? 'Payment Successful' : 'Payment Unsuccessful'}
                </span>
              </div>
              {result.orderId && (
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="theme-ink-muted">Order ID</span>
                  <span className="font-mono font-medium theme-ink break-all text-right">
                    {result.orderId}
                  </span>
                </div>
              )}
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="theme-ink-muted">Plan</span>
                <span className="font-medium theme-ink text-right">
                  {result.planLabel ?? 'Pro 30-Day Pass'}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="theme-ink-muted">Amount</span>
                <span className="font-mono font-semibold theme-ink tabular-nums">
                  {formatInr(result.amountInr ?? MONTHLY_PRICE_INR)}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="theme-ink-muted">Payment Method</span>
                <span className="font-medium theme-ink text-right">
                  {result.method ? METHOD_LABELS[result.method] : 'Standard Checkout'}
                  {result.paymentMode === 'sandbox' ? ' · Test Mode' : ''}
                </span>
              </div>
              {isSuccess && result.periodEndIso && (
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="theme-ink-muted">Access Valid Until</span>
                  <span className="font-mono font-medium theme-ink tabular-nums">
                    {formatShortDate(result.periodEndIso)}
                  </span>
                </div>
              )}
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="theme-ink-muted">Recorded At</span>
                <span className="font-mono text-xs sm:text-sm theme-ink-2 tabular-nums text-right">
                  {formatIstTimestamp(result.timestampIso)}
                </span>
              </div>
            </div>

            {/* Quick Razorpay Troubleshooting Checklist (Failed / Cancelled) */}
            {!isSuccess && (
              <section
                aria-label="Payment troubleshooting checklist"
                className="rounded-xl border theme-divider theme-elevated p-4 sm:p-5 space-y-2.5 print:hidden"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wide theme-ink">
                  Quick Razorpay Troubleshooting Checklist
                </h3>
                <ul className="text-xs theme-ink-muted space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>
                    <strong className="theme-ink">Money debited?</strong> Do not pay twice. Banks usually auto-refund failed UPI/card attempts in 3–5 business days, or email your reference ID below for instant verification.
                  </li>
                  <li>
                    <strong className="theme-ink">UPI timeout or decline:</strong> Keep GPay, PhonePe, or Paytm open to approve the collect request before the timer expires, or try a UPI ID directly.
                  </li>
                  <li>
                    <strong className="theme-ink">Card declined:</strong> Ensure domestic online / e-commerce usage is enabled in your bank app and enter the OTP before refreshing the page.
                  </li>
                  <li>
                    <strong className="theme-ink">Pop-up or blocker:</strong> Temporarily disable strict ad/pop-up blockers and switch off VPN if the Razorpay window closes immediately.
                  </li>
                </ul>
              </section>
            )}

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 print:hidden">
              <div className="flex flex-wrap items-center gap-2.5">
                {isSuccess && onLaunchModule ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onLaunchModule('audit')}
                      className="btn-premium-primary min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <span>Open Audit &amp; Ethics</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchModule('law')}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border theme-divider theme-elevated text-xs sm:text-sm font-semibold theme-ink cursor-pointer whitespace-nowrap"
                    >
                      Corporate Affairs
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchModule('fm')}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border theme-divider theme-elevated text-xs sm:text-sm font-semibold theme-ink cursor-pointer whitespace-nowrap"
                    >
                      FM Desk
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onRetryPayment}
                      className="btn-premium-primary min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <RefreshCw className="w-4 h-4" aria-hidden="true" />
                      <span>Try Payment Again</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenBillingHistory}
                      className="min-h-[44px] px-4 py-2.5 rounded-xl border theme-divider theme-elevated text-xs sm:text-sm font-semibold theme-ink cursor-pointer whitespace-nowrap"
                    >
                      Billing History
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isSuccess && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="min-h-[42px] px-4 py-2 rounded-lg border theme-divider theme-surface text-xs font-semibold theme-ink inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Print Receipt</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onBackToStudio}
                  className="min-h-[42px] px-4 py-2 rounded-lg border theme-divider theme-surface text-xs font-semibold theme-ink cursor-pointer whitespace-nowrap"
                >
                  Back to Studio
                </button>
              </div>
            </div>

            {/* Support Footer Note */}
            <div className="pt-4 border-t theme-divider flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs theme-ink-muted">
              <p className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Questions? Share reference <span className="font-mono theme-ink-2">{result.reference}</span> at{' '}
                  <a href="mailto:Chartered.seed.support@gmail.com" className="underline theme-accent-text">
                    Chartered.seed.support@gmail.com
                  </a>
                </span>
              </p>
              <span className="whitespace-nowrap">
                New Dhodiayawad St, Vyara, Gujarat, India
              </span>
            </div>
          </div>

          <GujaratiToranBorder variant={result.status} flip />
        </article>
      </main>
    </div>
  );
};

export default PaymentResultPage;
