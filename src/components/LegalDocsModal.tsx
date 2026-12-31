import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  IndianRupee,
  Mail,
  MapPin,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { openCookiePreferences } from './CookieConsentBanner';
import { ReadingPreferencesControls } from './ReadingPreferencesControls';

export type LegalDocTab =
  | 'about'
  | 'pricing'
  | 'privacy'
  | 'terms'
  | 'refunds'
  | 'grievance'
  | 'compliance';

export interface LegalDocsModalProps {
  isOpen: boolean;
  initialTab?: LegalDocTab;
  onClose: () => void;
}

export const LEGAL_TABS: Array<{
  id: LegalDocTab;
  label: string;
  route: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'about', label: 'About Us', route: '/about', icon: Users },
  { id: 'pricing', label: 'Pricing', route: '/pricing', icon: IndianRupee },
  { id: 'privacy', label: 'Privacy Policy', route: '/privacy', icon: ShieldCheck },
  { id: 'terms', label: 'Terms & Conditions', route: '/terms', icon: FileText },
  { id: 'refunds', label: 'Refund & Cancellation', route: '/refunds', icon: RotateCcw },
  { id: 'grievance', label: 'Grievance Officer', route: '/grievance', icon: Mail },
  { id: 'compliance', label: 'Indian Law Checklist', route: '/compliance', icon: Scale },
];

export function resolveLegalTabFromPath(pathname: string): LegalDocTab | null {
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

const COMPLIANCE_AUDIT_ITEMS: Array<{
  num: string;
  item: string;
  status: 'Active' | 'Action Needed';
  detail: string;
}> = [
  { num: '01', item: 'Privacy Policy page', status: 'Active', detail: 'Published at /privacy and in the footer modal.' },
  { num: '02', item: 'Terms & Conditions page', status: 'Active', detail: 'Published at /terms covering disclaimers and Indian law.' },
  { num: '03', item: 'Refund & Cancellation page', status: 'Active', detail: 'Published at /refunds (24-hour window, no autopay).' },
  { num: '04', item: 'Cookie consent notice', status: 'Active', detail: 'Bottom-left consent banner with Manage Preferences and footer reopen link.' },
  { num: '05', item: 'Consent checkbox on forms', status: 'Active', detail: 'Explicit checkboxes required on Signup and Checkout before submission.' },
  { num: '06', item: 'Only essential data (DPDP Act)', status: 'Active', detail: 'Collects only name, email, login metadata, age band, consent timestamp, progress & order receipts.' },
  { num: '07', item: 'Analytics & third-party embeds', status: 'Active', detail: 'Zero ad SDKs, zero analytics trackers, zero third-party iframes. Only Firebase, Google Fonts & optional Stripe.' },
  { num: '08', item: 'Business name & address in footer', status: 'Active', detail: 'Business name, creator & address (New Dhodiayawad St, Vyara, Gujarat, India) shown on every footer.' },
  { num: '09', item: 'Grievance Officer details', status: 'Active', detail: 'Meet Patel · Chartered.seed.support@gmail.com · 48h ack / 30d resolution.' },
  { num: '10', item: 'No fake reviews', status: 'Active', detail: 'Zero fabricated testimonials or star ratings anywhere in the UI.' },
  { num: '11', item: 'No “India’s No. 1” claims', status: 'Active', detail: 'Zero exaggerated ranking or guaranteed-pass claims.' },
  { num: '12', item: 'No fake countdown timers', status: 'Active', detail: 'Zero artificial urgency/scarcity timers (only local exam practice elapsed clocks).' },
  { num: '13', item: 'No hidden charges', status: 'Active', detail: 'Flat ₹99 one-time 30-day pass, manual renewal, zero autopay or extra platform fees.' },
  { num: '14', item: 'Image copyrights check', status: 'Active', detail: 'Zero stock photos or third-party copyrighted images in the app; icons are ISC-licensed lucide-react & custom SVGs.' },
  { num: '15', item: 'Alt text & accessible labels', status: 'Active', detail: 'Decorative SVGs use aria-hidden; controls carry accessible aria-label attributes.' },
  { num: '16', item: 'Indian law risk review', status: 'Action Needed', detail: 'Covered: DPDP Act 2023, Consumer Protection (E-Commerce) Rules 2020, IT Rules 2021, CA Act 1949 Sec. 24A hygiene, RBI no-autopay. Review GST registration requirement once revenue crosses statutory threshold and verify live Stripe webhook DB writes before charging real money.' },
];

export const LegalDocBody: React.FC<{
  activeTab: LegalDocTab;
  onSelectTab?: (tab: LegalDocTab) => void;
  onStartApp?: () => void;
}> = ({ activeTab, onSelectTab, onStartApp }) => {
  if (activeTab === 'about') {
    return (
      <div className="space-y-5">
        <div
          className="rounded-2xl border p-5 sm:p-6 space-y-2"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--accent-border)',
          }}
        >
          <p className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent-text)' }}>
            Independent Educational Simulation Platform
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Learn CA Inter &amp; CA Final by actually running the desk.
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
            Chartered Seed Studio was built by <strong>Meet Patel</strong> for fun and practical, hands-on learning — turning Auditing &amp; Ethics, Corporate &amp; Economic Laws, and Financial Management / AFM into realistic interactive case files instead of passive reading.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Auditing & Ethics',
              body: 'Statutory audit engagements, fieldwork verification labs, SA 330 control rooms, Clause Checkers, and CA Final fraud investigations.',
            },
            {
              icon: BookOpen,
              title: 'Corporate & Economic Laws',
              body: 'Company Ledger governance scenarios, Shadow Boardroom meetings, and filing-desk drills built around fictional entities.',
            },
            {
              icon: Sparkles,
              title: 'FM & AFM Desks',
              body: 'CA Inter Investor’s Desk valuation memos and CA Final Advisory Desk mandates spanning derivatives, forex, M&A, and risk.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="card-spotlight rounded-xl border p-4 space-y-2"
              style={{ borderColor: 'var(--hairline-subtle)' }}
            >
              <div
                className="w-9 h-9 rounded-lg border flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent-text)',
                }}
              >
                <item.icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                {item.title}
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <section
          className="rounded-xl border p-4 sm:p-5 space-y-2 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline-subtle)',
            color: 'var(--ink-2)',
          }}
        >
          <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            Meet Your Built-In Senior Mentor &amp; Trophy Room
          </h4>
          <p>
            Inside every module, fictional Senior Audit &amp; Advisory Manager <strong>Raghav Sen</strong> helps you unblock tricky cases in exchange for Studio Time Tokens (you start with <strong>50 free tokens</strong>, get a daily +15 Tea Break refill, and earn +5 tokens for every trophy unlocked out of <strong>50 total trophies</strong>).
          </p>
        </section>

        <section
          className="rounded-xl border p-4 sm:p-5 space-y-2 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline-subtle)',
            color: 'var(--ink-2)',
          }}
        >
          <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            Good-Faith Intent &amp; Non-Affiliation
          </h4>
          <p>
            Chartered Seed Studio is an independent project operated solely by <strong>Meet Patel</strong>. It is <strong>not</strong> affiliated with, endorsed by, or sponsored by ICAI, MCA, SEBI, RBI, GSTN, IBBI, or CBDT. All companies, banks, characters, numbers, and filing IDs are fictional training material created purely for learning.
          </p>
          <p>
            If you spot any outdated provision, mistake, or concern, please email{' '}
            <a
              href="mailto:Chartered.seed.support@gmail.com"
              className="font-semibold underline"
              style={{ color: 'var(--accent-text)' }}
            >
              Chartered.seed.support@gmail.com
            </a>{' '}
            so we can resolve it peacefully and quickly.
          </p>
        </section>

        {onStartApp && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStartApp}
              className="btn-premium-primary btn-magnetic px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold cursor-pointer"
            >
              Open Chartered Seed Studio
            </button>
            {onSelectTab && (
              <button
                type="button"
                onClick={() => onSelectTab('pricing')}
                className="px-4 py-2.5 min-h-[42px] rounded-xl border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--elevated)',
                  borderColor: 'var(--hairline-subtle)',
                  color: 'var(--ink)',
                }}
              >
                View Pricing
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'pricing') {
    return (
      <div className="space-y-5">
        <div
          className="rounded-xl border px-4 py-3 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--ink)',
          }}
        >
          <strong>Transparent pricing promise:</strong> One flat price, zero autopay, zero hidden charges, zero fake countdown timers, and a <strong>24-hour refund window</strong> from the time of payment.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Free Tier */}
          <div
            className="card-spotlight rounded-2xl border p-5 flex flex-col justify-between gap-5"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                  Free Starter
                </h3>
                <span className="font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                  ₹0
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                Free forever — no payment card or UPI required.
              </p>
              <ul className="space-y-2 text-xs" style={{ color: 'var(--ink-2)' }}>
                {[
                  'Full Flagship Audit Desk simulation (21 working papers)',
                  'CA Inter FM Investor’s Desk & Corporate Affairs core access',
                  'Senior Mentor Raghav Sen with 50 starting Time Tokens',
                  'Daily +15 Time Token Tea Break refill',
                  'Full 50-Trophy Room (+5 Time Tokens per trophy)',
                  'Dark (Charcoal & Copper) & Light (White & Black) themes',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            {onStartApp && (
              <button
                type="button"
                onClick={onStartApp}
                className="w-full min-h-[42px] px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--elevated)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink)',
                }}
              >
                Start Free
              </button>
            )}
          </div>

          {/* Pro 30-Day Pass */}
          <div
            className="card-spotlight rounded-2xl border p-5 flex flex-col justify-between gap-5"
            style={{ borderColor: 'var(--accent-border)' }}
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                  Pro 30-Day Pass
                </h3>
                <div className="text-right">
                  <span className="font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--accent-text)' }}>
                    ₹99
                  </span>
                  <span className="block text-[10px] font-mono" style={{ color: 'var(--ink-muted)' }}>
                    one-time / 30 days
                  </span>
                </div>
              </div>
              <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                No autopay &middot; No e-mandate &middot; Manual renewal only.
              </p>
              <ul className="space-y-2 text-xs" style={{ color: 'var(--ink-2)' }}>
                {[
                  'Everything in Free Starter',
                  'All CA Inter & CA Final Audit workbenches unlocked',
                  'SA 330 Control Room & Verification Desk fieldwork labs',
                  'All CARO 2020, Ethics & Companies Act Clause Checkers',
                  'CA Final Command Center & Forensic Fraud Case Files',
                  'Full access for 30 days — zero extra or hidden fees',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            {onStartApp && (
              <button
                type="button"
                onClick={onStartApp}
                className="btn-premium-primary btn-magnetic w-full min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer tabular-nums"
              >
                Continue to App · ₹99 Pass
              </button>
            )}
          </div>
        </div>

        <section
          className="rounded-xl border p-4 space-y-2.5 text-xs"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline-subtle)',
            color: 'var(--ink-2)',
          }}
        >
          <h4 className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
            Billing &amp; Refund FAQ
          </h4>
          <p>
            <strong>Will I be charged automatically next month?</strong> No. There is zero autopay or recurring mandate. You renew manually only when you want another 30 days.
          </p>
          <p>
            <strong>Are there hidden fees or extra taxes added after checkout?</strong> No hidden charges. The exact payable amount and any applicable taxes (if registered for GST) are shown clearly before you confirm payment.
          </p>
          <p>
            <strong>What is the refund policy?</strong> Refunds are available within <strong>24 hours of payment</strong> (not afterward) by emailing{' '}
            <a href="mailto:Chartered.seed.support@gmail.com" className="underline font-semibold" style={{ color: 'var(--accent-text)' }}>
              Chartered.seed.support@gmail.com
            </a>{' '}
            with your order ID. Verified failed or duplicate debits are reversed in full.
          </p>
        </section>
      </div>
    );
  }

  if (activeTab === 'privacy') {
    return (
      <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        <div
          className="rounded-xl border px-4 py-3 text-xs"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--ink)',
          }}
        >
          Aligned with India&rsquo;s <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> and applicable rules. We collect only the minimum data needed to run your learning workspace.
        </div>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>1. Personal Data We Collect</h3>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li><strong>Account identity:</strong> Display name, email address, optional HTTPS profile photo URL, and authentication provider (email/password or Google Sign-In).</li>
            <li><strong>Age &amp; consent record:</strong> Confirmation of 18+ or under 18 with parent/guardian consent, plus acceptance timestamp for Terms and Privacy Policy.</li>
            <li><strong>Login metadata:</strong> Sign-in timestamps and essential session tokens needed to protect your account.</li>
            <li><strong>Learning progress:</strong> Simulation progress, completed cases, saved drafts, scores, trophy unlocks, and Time Token wallet stored locally in your browser.</li>
            <li><strong>Pass &amp; order records:</strong> Plan identifier, order ID, payment amount, currency, status, and validity dates. We do <strong>not</strong> store card numbers, CVV, or UPI PINs on our servers.</li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>2. Third-Party Services, Cookies &amp; Analytics</h3>
          <p className="text-xs sm:text-sm">
            Chartered Seed Studio does <strong>not</strong> sell personal data and does <strong>not</strong> integrate advertising networks, tracking pixels, behavioral analytics SDKs, or third-party iframe embeds. Only essential infrastructure providers are used:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li><strong>Firebase Auth &amp; Cloud Firestore:</strong> Account sign-in, profile, and order/entitlement storage.</li>
            <li><strong>Stripe (when live payments are enabled):</strong> Hosted checkout page processing payments directly — we never touch your card or UPI credentials.</li>
            <li><strong>Google Fonts:</strong> Typography stylesheets (can be toggled in{' '}
              <button
                type="button"
                onClick={openCookiePreferences}
                className="underline font-semibold cursor-pointer"
                style={{ color: 'var(--accent-text)' }}
              >
                Cookie Settings
              </button>
              ).
            </li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>3. Children &amp; Minors (DPDP Act, Sec. 9)</h3>
          <p className="text-xs sm:text-sm">
            Users under 18 may only create an account with parent or legal guardian consent, confirmed during signup. We perform zero behavioral tracking or targeted advertising toward any user.
          </p>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>4. Your Rights &amp; Data Deletion</h3>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li><strong>Access &amp; Correction:</strong> Request a summary or correction of your account data via our Grievance Officer.</li>
            <li><strong>Withdraw Consent &amp; Erase Data:</strong> Permanently delete your account, profile, entitlements, and linked order records anytime via <em>Profile Menu &rarr; Delete Account</em>.</li>
            <li><strong>Grievance Redressal:</strong> Contact our Grievance Officer before approaching the Data Protection Board of India.</li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>5. Data Retention &amp; Security</h3>
          <p className="text-xs sm:text-sm">
            Data is retained while your account stays active. Upon self-service deletion, active account, entitlement, and app order records are erased immediately (minimal tax records may be retained only where legally mandated for commercial billing).
          </p>
        </section>
      </div>
    );
  }

  if (activeTab === 'terms') {
    return (
      <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        <div
          className="rounded-xl border px-4 py-3 text-xs"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--ink)',
          }}
        >
          <strong>Important Disclaimer:</strong> Chartered Seed Studio is an independent educational simulation platform. It is <strong>not</strong> affiliated with, endorsed by, or connected to ICAI, MCA, SEBI, RBI, GSTN, IBBI, CBDT, or any government authority.
        </div>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>1. Educational Purpose &amp; Good-Faith Intent</h3>
          <p className="text-xs sm:text-sm">
            Created and managed by <strong>Meet Patel</strong> purely for fun and practical, interactive learning. All case studies, companies, people, financial statements, mock filing portals, reference numbers, market prices, and corporate actions are fictional training material and are not intended to harm or defame any person, entity, or property.
          </p>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>2. No Guarantee of Exam Results &amp; No Professional Advice</h3>
          <p className="text-xs sm:text-sm">
            Simulations do not guarantee exam passes, ranks, or scores, and do not constitute professional audit, accounting, legal, tax, secretarial, or investment advice. Do not rely on simulation outputs for real-world filings or financial decisions.
          </p>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>3. Changing Laws &amp; Outdated Provisions</h3>
          <p className="text-xs sm:text-sm">
            Laws, sections, thresholds, and exam syllabi evolve over time. If you find any difference from current law or an outdated provision, please email{' '}
            <a href="mailto:Chartered.seed.support@gmail.com" className="underline font-semibold" style={{ color: 'var(--accent-text)' }}>
              Chartered.seed.support@gmail.com
            </a>{' '}
            so we can review and update it.
          </p>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>4. Acceptable Use &amp; Peaceful Resolution</h3>
          <p className="text-xs sm:text-sm">
            Keep your login credentials confidential and do not scrape, redistribute content commercially, or disrupt platform services. For any complaint or concern, please contact us first so we can solve the matter peacefully. These Terms are governed by the laws of India.
          </p>
        </section>
      </div>
    );
  }

  if (activeTab === 'refunds') {
    return (
      <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        <div
          className="rounded-xl border px-4 py-3 text-xs"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--hairline-subtle)',
            color: 'var(--ink)',
          }}
        >
          Published in line with India&rsquo;s <strong>Consumer Protection (E-Commerce) Rules, 2020</strong> for clear pricing, cancellation, and refund rules.
        </div>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>1. One-Time ₹99 Pass &amp; No Autopay</h3>
          <p className="text-xs sm:text-sm">
            Paid access is a <strong>one-time 30-day pass at ₹99</strong> with no hidden charges. There is <strong>no autopay, no e-mandate, and no automatic renewal</strong> — you renew manually yourself only if you want another 30 days.
          </p>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>2. 24-Hour Refund Window</h3>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li><strong>Within 24 hours of payment:</strong> Email{' '}
              <a href="mailto:Chartered.seed.support@gmail.com" className="underline font-semibold" style={{ color: 'var(--accent-text)' }}>
                Chartered.seed.support@gmail.com
              </a>{' '}
              with your registered email and order ID to request a refund.
            </li>
            <li><strong>After 24 hours:</strong> Refunds are <strong>not available afterward</strong>.</li>
            <li><strong>Processing time:</strong> Approved refunds return to your original payment method in <strong>5–7 business days</strong>.</li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>3. Failed or Duplicate Debits</h3>
          <p className="text-xs sm:text-sm">
            Failed debits are typically auto-reversed by your bank or payment gateway within 5–7 business days. Verified duplicate charges for the same 30-day pass are refunded in full.
          </p>
        </section>
      </div>
    );
  }

  if (activeTab === 'compliance') {
    return (
      <div className="space-y-4">
        <div
          className="rounded-xl border px-4 py-3 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--ink)',
          }}
        >
          Live pre-launch audit covering all <strong>16 Indian legal &amp; website safety checks</strong>. Items marked <em>Action Needed</em> must be finalized by Meet Patel before opening paid public billing.
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {COMPLIANCE_AUDIT_ITEMS.map((entry) => (
            <div
              key={entry.num}
              className="rounded-xl border p-3.5 flex items-start justify-between gap-3 text-xs"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--hairline-subtle)',
              }}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="font-mono font-semibold shrink-0" style={{ color: 'var(--accent-text)' }}>
                  {entry.num}
                </span>
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                    {entry.item}
                  </p>
                  <p className="leading-relaxed" style={{ color: 'var(--ink-2)' }}>
                    {entry.detail}
                  </p>
                </div>
              </div>
              <span
                className="text-[10px] font-mono uppercase font-semibold px-2 py-1 rounded-md border shrink-0 whitespace-nowrap"
                style={
                  entry.status === 'Active'
                    ? {
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent-text)',
                      }
                    : {
                        backgroundColor: 'rgba(190, 18, 60, 0.14)',
                        borderColor: 'rgba(244, 63, 94, 0.45)',
                        color: 'var(--ink)',
                      }
                }
              >
                {entry.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // grievance
  return (
    <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
      <p className="text-xs sm:text-sm">
        Chartered Seed Studio is independently run and managed by <strong>Meet Patel</strong> (Sole Creator &amp; Grievance Officer). For questions, privacy requests, refunds (within 24 hours of payment), outdated law corrections, or complaints, contact us below so we can resolve matters peacefully.
      </p>

      <div
        className="rounded-xl border p-5 space-y-3.5 text-xs sm:text-sm"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--hairline-subtle)',
        }}
      >
        <div className="flex items-start gap-3">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Business Name &amp; Grievance Officer
            </div>
            <div className="font-semibold" style={{ color: 'var(--ink)' }}>
              Chartered Seed Studio &middot; Meet Patel (Sole Creator &amp; Grievance Officer)
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Registered Address
            </div>
            <div className="font-medium" style={{ color: 'var(--ink)' }}>
              New Dhodiayawad St, Vyara, Gujarat, India
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Grievance &amp; Support Email
            </div>
            <a
              href="mailto:Chartered.seed.support@gmail.com"
              className="font-semibold underline break-all"
              style={{ color: 'var(--accent-text)' }}
            >
              Chartered.seed.support@gmail.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Response &amp; Redressal SLA
            </div>
            <div className="font-medium" style={{ color: 'var(--ink)' }}>
              Acknowledgment within <strong>48 hours</strong> &middot; Resolution within <strong>30 days</strong> of receipt.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LegalDocsModal: React.FC<LegalDocsModalProps> = ({
  isOpen,
  initialTab = 'privacy',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<LegalDocTab>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-docs-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative flex w-full max-w-4xl max-h-[88vh] flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--canvas)',
          borderColor: 'var(--hairline)',
          color: 'var(--ink)',
        }}
      >
        <div
          className="surface-glass flex items-start justify-between border-b px-5 sm:px-6 py-4 gap-3"
          style={{ borderColor: 'var(--hairline-subtle)' }}
        >
          <div>
            <h2 id="legal-docs-modal-title" className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
              Chartered Seed Studio — Info, Pricing &amp; Legal
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
              Last updated: December 2026 &middot; Governed by the laws of India
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal documents"
            className="min-w-[40px] min-h-[40px] rounded-lg border flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: 'var(--elevated)',
              borderColor: 'var(--hairline-subtle)',
              color: 'var(--ink-2)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex gap-1.5 overflow-x-auto no-scrollbar border-b px-4 sm:px-6 py-2.5"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--hairline-subtle)',
          }}
          role="tablist"
          aria-label="Info and legal sections"
        >
          {LEGAL_TABS.map(({ id, label, icon: Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 min-h-[36px] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  selected ? 'segmented-active border-transparent' : ''
                }`}
                style={
                  selected
                    ? undefined
                    : {
                        backgroundColor: 'var(--elevated)',
                        borderColor: 'var(--hairline-subtle)',
                        color: 'var(--ink-2)',
                      }
                }
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          <LegalDocBody activeTab={activeTab} onSelectTab={setActiveTab} />
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t px-5 sm:px-6 py-3 text-[11px]"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline-subtle)',
            color: 'var(--ink-muted)',
          }}
        >
          <span>
            Chartered Seed Studio &middot; Meet Patel &middot; New Dhodiayawad St, Vyara, Gujarat, India
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCookiePreferences}
              className="underline cursor-pointer"
              style={{ color: 'var(--ink-2)' }}
            >
              Cookie Settings
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--elevated)',
                borderColor: 'var(--hairline)',
                color: 'var(--ink)',
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PublicInfoPage: React.FC<{
  initialTab: LegalDocTab;
  onBack: () => void;
}> = ({ initialTab, onBack }) => {
  const [activeTab, setActiveTab] = useState<LegalDocTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleSelectTab = (tab: LegalDocTab) => {
    setActiveTab(tab);
    const meta = LEGAL_TABS.find((t) => t.id === tab);
    if (meta && typeof window !== 'undefined' && window.location.pathname !== meta.route) {
      window.history.pushState({ publicInfo: tab }, '', meta.route);
    }
  };

  return (
    <div
      className="audit-lab-root min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--canvas)',
        color: 'var(--ink)',
      }}
    >
      <header
        className="surface-glass sticky top-0 z-30 border-b px-4 sm:px-8 py-3 flex items-center justify-between gap-4"
        style={{ borderColor: 'var(--hairline-subtle)' }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'var(--elevated)',
              borderColor: 'var(--hairline-subtle)',
              color: 'var(--ink)',
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
          <span className="font-editorial text-base font-semibold truncate" style={{ color: 'var(--ink)' }}>
            Chartered Seed Studio
          </span>
        </div>
        <ReadingPreferencesControls />
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-5">
        <nav
          className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1"
          aria-label="Info and legal pages"
        >
          {LEGAL_TABS.map(({ id, label, icon: Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 min-h-[38px] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  selected ? 'segmented-active border-transparent' : ''
                }`}
                style={
                  selected
                    ? undefined
                    : {
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--hairline-subtle)',
                        color: 'var(--ink-2)',
                      }
                }
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div
          className="rounded-2xl border p-5 sm:p-7"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--hairline)',
          }}
        >
          <LegalDocBody
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            onStartApp={onBack}
          />
        </div>
      </main>

      <footer
        className="border-t px-4 sm:px-8 py-5 text-[11px] space-y-2"
        style={{
          backgroundColor: 'var(--surface-alt)',
          borderColor: 'var(--hairline-subtle)',
          color: 'var(--ink-muted)',
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>
            <strong>Chartered Seed Studio</strong> &middot; Operated by Meet Patel (Sole Creator) &middot; New Dhodiayawad St, Vyara, Gujarat, India &middot;{' '}
            <a href="mailto:Chartered.seed.support@gmail.com" className="underline" style={{ color: 'var(--ink-2)' }}>
              Chartered.seed.support@gmail.com
            </a>
          </p>
          <button
            type="button"
            onClick={openCookiePreferences}
            className="underline cursor-pointer whitespace-nowrap self-start sm:self-auto"
            style={{ color: 'var(--ink-2)' }}
          >
            Cookie Settings
          </button>
        </div>
      </footer>
    </div>
  );
};

export default LegalDocsModal;
