import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  CreditCard,
  Info,
  Loader2,
  Receipt,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  MONTHLY_PRICE_INR,
  PRICE_TAX_LABEL,
  PRICING_PLANS,
  PaidModuleId,
  PaymentMethod,
  PaymentOrderRecord,
  PlanId,
  formatInr,
  formatShortDate,
  getPlanById,
} from '../../lib/plans';
import type { LegalDocTab } from '../LegalDocsModal';

export interface PaymentModalProps {
  open: boolean;
  initialTab?: 'plans' | 'history';
  initialPlanId?: PlanId;
  onClose: () => void;
  onLaunchModule?: (moduleId: PaidModuleId) => void;
  onOpenLegal?: (tab: LegalDocTab) => void;
}

type SandboxMethod = Exclude<PaymentMethod, 'stripe_checkout' | 'razorpay_checkout'>;

const METHOD_OPTIONS: {
  id: SandboxMethod;
  label: string;
  desc: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  { id: 'upi', label: 'UPI', desc: 'GPay · PhonePe · Paytm', Icon: Smartphone },
  { id: 'card', label: 'Card', desc: 'Visa · Mastercard · RuPay', Icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', desc: 'Major Indian Banks', Icon: Building2 },
];

export const PaymentModal: React.FC<PaymentModalProps> = ({
  open,
  initialTab = 'plans',
  initialPlanId = 'monthly-all-access',
  onClose,
  onLaunchModule,
  onOpenLegal,
}) => {
  const {
    orders,
    paymentMode,
    isAdmin,
    isSubscriptionActive,
    subscriptionExpiresAt,
    completePurchase,
    setPaymentResult,
  } = useAuth();

  const [tab, setTab] = useState<'plans' | 'history'>(initialTab);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>(initialPlanId);
  const [method, setMethod] = useState<SandboxMethod>('upi');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<PaymentOrderRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setSelectedPlanId('monthly-all-access');
    setTermsAccepted(false);
    setErrorMsg(null);
    setReceipt(null);
  }, [open, initialTab, initialPlanId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedPlan = getPlanById(selectedPlanId) ?? PRICING_PLANS[0];
  const hasActivePass = isAdmin || isSubscriptionActive;

  const handleCheckout = async () => {
    setErrorMsg(null);
    if (!termsAccepted) {
      setErrorMsg('Please acknowledge the educational simulation disclaimer before proceeding to checkout.');
      return;
    }
    setProcessing(true);
    try {
      const result = await completePurchase(selectedPlan.id, method);
      if (result.redirected) return;
      if (!result.ok) {
        const ref = `PAY-ERR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        setPaymentResult({
          status: 'failed',
          reference: ref,
          planLabel: selectedPlan.name,
          amountInr: selectedPlan.priceInr,
          method,
          paymentMode,
          timestampIso: new Date().toISOString(),
          message:
            result.error ??
            'Your payment could not be completed. No charge was applied — save your reference number above and try again.',
        });
        onClose();
        return;
      }
      if (result.order) {
        setPaymentResult({
          status: 'success',
          reference: result.order.reference,
          orderId: result.order.orderId,
          planLabel: result.order.planLabel,
          amountInr: result.order.amountInr,
          method: result.order.method,
          paymentMode: result.order.paymentMode,
          periodEndIso: result.order.periodEndIso,
          timestampIso: result.order.createdAtIso ?? new Date().toISOString(),
          message:
            result.order.paymentMode === 'sandbox'
              ? `Recorded in Test Mode (no real charge was made). All 3 tracks are unlocked until ${formatShortDate(result.order.periodEndIso)}.`
              : `Thank you! Your payment is confirmed and all 3 tracks are unlocked until ${formatShortDate(result.order.periodEndIso)}.`,
        });
        onClose();
        return;
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/65 backdrop-blur-[2px] overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#F8FAFC] border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-[#0F766E]">
              30-DAY PASS &amp; BILLING
            </p>
            <h2
              id="payment-modal-title"
              className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942] mt-0.5"
            >
              {receipt ? '30-Day Pass Activated' : 'Pro 30-Day Pass'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close billing dialog"
            className="p-1.5 text-slate-400 hover:text-[#0F2942] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Strip */}
        {!receipt && (
          <div className="px-6 border-b border-slate-200 flex items-center gap-6 bg-white">
            <button
              type="button"
              onClick={() => setTab('plans')}
              className={`py-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'plans'
                  ? 'border-[#0F2942] text-[#0F2942]'
                  : 'border-transparent text-slate-500 hover:text-[#0F2942]'
              }`}
            >
              30-Day Pass
            </button>
            <button
              type="button"
              onClick={() => setTab('history')}
              className={`py-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                tab === 'history'
                  ? 'border-[#0F2942] text-[#0F2942]'
                  : 'border-transparent text-slate-500 hover:text-[#0F2942]'
              }`}
            >
              Billing History ({orders.length})
            </button>
          </div>
        )}

        <div className="p-6 max-h-[78vh] overflow-y-auto">
          {receipt ? (
            <div className="space-y-6">
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5 text-xs sm:text-sm text-emerald-900">
                  <p className="font-semibold">
                    All 3 full tracks are now unlocked until {formatShortDate(receipt.periodEndIso)}.
                  </p>
                  <p className="text-emerald-800">
                    {receipt.paymentMode === 'sandbox'
                      ? 'Recorded in Sandbox Test Mode — no real charge was made.'
                      : 'Verified via live Stripe one-time 30-day pass payment.'}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 divide-y divide-slate-200 text-xs sm:text-sm">
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Order ID</span>
                  <span className="font-mono font-medium text-[#0F2942]">
                    {receipt.orderId}
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Reference</span>
                  <span className="font-mono text-slate-700">
                    {receipt.reference}
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Active Through</span>
                  <span className="font-mono font-medium text-[#0F2942]">
                    {formatShortDate(receipt.periodEndIso)}
                  </span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Amount</span>
                  <span className="font-mono font-semibold text-[#0F2942] tabular-nums">
                    {formatInr(receipt.amountInr)} (30 days)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 min-h-[42px] text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  Back to Studio
                </button>
                {onLaunchModule && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onLaunchModule('audit');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                    >
                      <span>Audit &amp; Ethics</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden={true} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onLaunchModule('law');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                    >
                      <span>Corporate Affairs</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden={true} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onLaunchModule('fm');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#0d625b] rounded-lg cursor-pointer"
                    >
                      <span>FM Desk</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden={true} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : tab === 'plans' ? (
            <div className="space-y-6">
              {/* Transparent Mode Banner */}
              {paymentMode === 'sandbox' ? (
                <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-900">
                  <Info
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    <span className="font-semibold">Test Mode active:</span> No real
                    card, UPI, or bank account is charged. Completing checkout saves a
                    30-day test pass receipt and unlocks all 3 tracks right away.
                    Set <code className="font-mono">RAZORPAY_KEY_ID</code> &amp;{' '}
                    <code className="font-mono">RAZORPAY_KEY_SECRET</code> on the server
                    to activate live UPI, Card &amp; Net Banking checkout (no autopay).
                  </p>
                </div>
              ) : paymentMode === 'razorpay' ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-xs text-emerald-900">
                  <ShieldCheck
                    className="w-4 h-4 text-emerald-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    One-time 30-day pass processed securely via Razorpay (UPI, Cards &amp; Net Banking). No autopay — renew manually when needed.
                  </span>
                </div>
              ) : (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-xs text-emerald-900">
                  <ShieldCheck
                    className="w-4 h-4 text-emerald-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    One-time 30-day pass payment processed securely via Stripe Checkout. No autopay — renew manually when needed.
                  </span>
                </div>
              )}

              {/* Active status indicator */}
              {hasActivePass && (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2.5 text-xs text-emerald-900">
                  <CalendarClock className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden={true} />
                  <span>
                    {isAdmin
                      ? 'Master Access is active on this account across every track.'
                      : `Your Pro 30-Day Pass is active until ${formatShortDate(subscriptionExpiresAt)}.`}
                  </span>
                </div>
              )}

              {/* Featured 30-Day Pass Card */}
              <div className="rounded-xl border-2 border-[#0F2942] bg-slate-50/70 p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[#0F766E]">
                      ALL-ACCESS 30-DAY PASS · NO AUTOPAY
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#0F2942]">
                      {selectedPlan.name}
                    </h3>
                    <p className="text-xs text-slate-600">{selectedPlan.tagline}</p>
                  </div>

                  <div className="text-left sm:text-right font-mono tabular-nums">
                    <p className="text-3xl font-semibold text-[#0F2942]">
                      {formatInr(MONTHLY_PRICE_INR)}
                      <span className="text-sm font-normal text-slate-500">/30 days</span>
                    </p>
                    <p className="text-[11px] text-slate-600">{PRICE_TAX_LABEL}</p>
                    <p className="text-[11px] text-slate-500">≈ ₹3.30 / day</p>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 pt-3 border-t border-slate-200">
                  {selectedPlan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment Method (Sandbox Mode) */}
              {paymentMode === 'sandbox' && !isAdmin && (
                <div className="space-y-2.5 pt-1">
                  <p className="text-xs font-semibold text-[#0F2942]">
                    Select checkout method (Test Mode)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {METHOD_OPTIONS.map(({ id, label, desc, Icon }) => {
                      const chosen = method === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setMethod(id)}
                          className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                            chosen
                              ? 'border-[#0F2942] bg-slate-50 ring-1 ring-[#0F2942]'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              chosen ? 'text-[#0F2942]' : 'text-slate-400'
                            }`}
                            aria-hidden={true}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#0F2942]">
                              {label}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!isAdmin && (
                <div className="space-y-2.5">
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    One-time 30-day pass — no autopay or auto-renewal (you renew manually if you wish to continue). Refunds are available only within 24 hours of payment.{' '}
                    {onOpenLegal && (
                      <button
                        type="button"
                        onClick={() => onOpenLegal('refunds')}
                        className="font-semibold text-[#0F2942] underline hover:text-[#0F766E] cursor-pointer"
                      >
                        Read Refund &amp; Cancellation Policy
                      </button>
                    )}
                  </p>
                  <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      id="payment-terms-checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0F2942] focus:ring-[#0F2942]"
                    />
                    <span>
                      I agree to the Terms, Privacy Policy, and 24-hour Refund Policy, acknowledge there is <strong>no autopay and no hidden charges</strong>, and understand that Chartered Seed Studio is an independent educational simulation not affiliated with ICAI, MCA, SEBI, IBBI, or CBDT (exam practice only, not professional advice).
                    </span>
                  </label>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
                >
                  {errorMsg}
                </div>
              )}

              <details className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-[11px] text-slate-600">
                <summary className="font-semibold text-[#0F2942] cursor-pointer select-none">
                  Having trouble paying with Razorpay? View quick checklist
                </summary>
                <ul className="mt-2 space-y-1 list-disc list-inside leading-relaxed">
                  <li>Allow pop-ups and pause strict ad blockers so the Razorpay sheet loads cleanly.</li>
                  <li>For UPI, approve the request promptly in GPay, PhonePe, or Paytm without switching away too long.</li>
                  <li>For cards, verify domestic online transactions are enabled in your bank app.</li>
                  <li>If an amount is deducted but access does not unlock, share your payment reference at <span className="font-mono">Chartered.seed.support@gmail.com</span>.</li>
                </ul>
              </details>

              {/* Checkout Action Bar */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-slate-600">
                  <p className="font-semibold text-[#0F2942]">
                    {isAdmin
                      ? 'Master Access active'
                      : isSubscriptionActive
                        ? 'Extend / renew 30-day access manually'
                        : 'Unlock all 3 full tracks today'}
                  </p>
                  <p className="font-mono text-slate-500 tabular-nums">
                    30-day pass · no autopay · 1 large flagship module per track stays free
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={processing || isAdmin || !termsAccepted}
                    onClick={handleCheckout}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap tabular-nums"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Processing...</span>
                      </>
                    ) : isAdmin ? (
                      <span>Master Access Active</span>
                    ) : (
                      <span>
                        {paymentMode === 'razorpay'
                          ? `Pay ${formatInr(MONTHLY_PRICE_INR)} with Razorpay`
                          : paymentMode === 'stripe'
                            ? `Buy 30-Day Pass · ${formatInr(MONTHLY_PRICE_INR)}`
                            : isSubscriptionActive
                              ? `Renew 30 Days · ${formatInr(MONTHLY_PRICE_INR)}`
                              : `Start 30-Day Pass · ${formatInr(MONTHLY_PRICE_INR)}`}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Billing History Tab */
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-slate-200 rounded-lg">
                  <Receipt
                    className="w-8 h-8 text-slate-300 mx-auto"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0F2942]">
                      No pass receipts yet
                    </p>
                    <p className="text-xs text-slate-500">
                      Your 30-day pass receipts and active dates will appear here.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab('plans')}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                  >
                    View 30-Day Pass
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-mono">
                        <th className="py-2.5 px-3 font-medium">Reference</th>
                        <th className="py-2.5 px-3 font-medium">Plan</th>
                        <th className="py-2.5 px-3 font-medium">Active Until</th>
                        <th className="py-2.5 px-3 font-medium text-right">Amount</th>
                        <th className="py-2.5 px-3 font-medium text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.map((order) => (
                        <tr key={order.orderId} className="hover:bg-slate-50/70">
                          <td className="py-3 px-3 font-mono text-[#0F2942]">
                            <div>{order.reference}</div>
                            <div className="text-[10px] text-slate-400">{order.orderId}</div>
                          </td>
                          <td className="py-3 px-3 font-semibold text-[#0F2942]">
                            {order.planLabel}
                            <div className="text-[10px] font-normal text-slate-500">
                              {order.paymentMode === 'sandbox' ? 'Test Mode' : 'Stripe'}
                            </div>
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-600 tabular-nums">
                            {formatShortDate(order.periodEndIso)}
                          </td>
                          <td className="py-3 px-3 font-mono font-semibold text-[#0F2942] text-right tabular-nums">
                            {formatInr(order.amountInr)}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setPaymentResult({
                                  status: 'success',
                                  reference: order.reference,
                                  orderId: order.orderId,
                                  planLabel: order.planLabel,
                                  amountInr: order.amountInr,
                                  method: order.method,
                                  paymentMode: order.paymentMode,
                                  periodEndIso: order.periodEndIso,
                                  timestampIso: order.createdAtIso ?? new Date().toISOString(),
                                  message:
                                    order.paymentMode === 'sandbox'
                                      ? `Test Mode receipt saved — no real charge was made. Active through ${formatShortDate(order.periodEndIso)}.`
                                      : `Confirmed payment receipt. Active through ${formatShortDate(order.periodEndIso)}.`,
                                });
                                onClose();
                              }}
                              className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              View Receipt
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {onOpenLegal && (
          <div className="px-6 py-2.5 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
            <button type="button" onClick={() => onOpenLegal('about')} className="hover:underline cursor-pointer">
              About Us
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => onOpenLegal('pricing')} className="hover:underline cursor-pointer">
              Pricing
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:underline cursor-pointer">
              Privacy Policy
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => onOpenLegal('terms')} className="hover:underline cursor-pointer">
              Terms
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => onOpenLegal('refunds')} className="hover:underline cursor-pointer">
              Refunds
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => onOpenLegal('grievance')} className="hover:underline cursor-pointer">
              Grievance Officer
            </button>
            <span aria-hidden="true">&bull;</span>
            <button type="button" onClick={() => onOpenLegal('compliance')} className="hover:underline cursor-pointer">
              Compliance
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
