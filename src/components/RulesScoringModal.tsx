import { useEffect, useState } from 'react';
import { Award, BookOpen, CheckCircle2, Scale, ShieldCheck, TrendingUp, X } from 'lucide-react';

export type RulesScoringTab = 'fm' | 'audit' | 'corp';

export interface RulesScoringModalProps {
  open: boolean;
  initialTab?: RulesScoringTab;
  onClose: () => void;
}

const TABS: ReadonlyArray<{ id: RulesScoringTab; label: string; paper: string }> = [
  { id: 'fm', label: "FM Investor's Desk", paper: 'Paper 6A' },
  { id: 'audit', label: 'Auditing & Ethics', paper: 'Paper 5' },
  { id: 'corp', label: 'Corporate Laws', paper: 'Paper 2' },
];

export function RulesScoringModal({
  open,
  initialTab = 'fm',
  onClose,
}: RulesScoringModalProps) {
  const [activeTab, setActiveTab] = useState<RulesScoringTab>(initialTab);

  useEffect(() => {
    if (open) setActiveTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rules and Scoring Reference"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-glass w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface)] text-[var(--theme-text)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-[var(--theme-border)]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] font-semibold text-[var(--theme-accent)]">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>1-Page Reference Sheet · CA Inter</span>
            </p>
            <h2 className="font-editorial text-xl font-semibold leading-tight mt-0.5 text-[var(--theme-text)]">
              Rules &amp; Scoring Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Rules and Scoring modal"
            className="p-2 rounded-lg border border-[var(--theme-border)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-muted)] cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Subject Tabs */}
        <div
          role="tablist"
          aria-label="Subject scoring tabs"
          className="flex flex-wrap gap-1.5 px-5 py-2.5 border-b border-[var(--theme-border)] bg-[var(--theme-surface-muted)]"
        >
          {TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'segmented-active bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-xs'
                    : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] border border-transparent hover:border-[var(--theme-border)]'
                }`}
              >
                <span>{t.label}</span>
                <span className="ml-1.5 font-mono text-[10px] opacity-75">{t.paper}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs leading-relaxed">
          {activeTab === 'fm' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <ShieldCheck className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>Clean Book %</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Rises when <strong>Management Deck</strong> or <strong>3rd-Party Screener</strong> discrepancies are accurately flagged against Audited Statements. Drops when unflagged discrepancies slip into filings or false flags are raised.
                  </p>
                </div>

                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <TrendingUp className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>LP Satisfaction (0–100) &amp; Redemptions</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Driven by <strong>Clean Book %</strong> plus <strong>Portfolio Return / Net P&amp;L</strong>. If LP satisfaction drops below <strong>~25</strong>, LPs trigger capital redemption requests that shrink your Capital Pool.
                  </p>
                </div>

                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5 sm:col-span-2">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <Award className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>Reputation (0–100) &amp; Rank (#1–100)</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Rises with disciplined risk-adjusted returns (<strong>ROCE &gt; WACC</strong>, positive Margin of Safety buys, and accurate <strong>STAY</strong> passes on overvalued stocks) and timely Deliverables. Falls on idle cash drag or unfulfilled LP redemptions.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface-muted)] p-4 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[var(--theme-accent)]">
                  Core Action Loop &amp; Valuation Formula
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-medium text-[var(--theme-text)]">
                  {[
                    '6 Action Slots / Cycle',
                    'Reconcile Filings',
                    'File 3/3 Core Pillars',
                    'Execute Invest / Stay / Divest',
                    'Advance Cycle',
                  ].map((step, i, arr) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="px-2 py-1 rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[11px]">
                        {step}
                      </span>
                      {i < arr.length - 1 && (
                        <span className="text-[var(--theme-accent)] font-mono" aria-hidden="true">→</span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-[11px] text-[var(--theme-text-muted)] pt-1">
                  Margin of Safety = (Blended Fair Value − CMP) / Blended Fair Value · Negative % indicates an overvalued stock.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <ShieldCheck className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>Compliance %</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Share of working papers signed off or qualified accurately without falling for distractors or missing SA violations. Unresolved Red Pen markups lower Compliance and Meera Trust.
                  </p>
                </div>

                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <Award className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>Progress % &amp; Trophies (38 core / 50 total)</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Tracks working papers completed across <strong>SA 200–706</strong>, <strong>CARO 2020</strong>, <strong>Sec. 139–144</strong>, and token allocation efficiency in <strong>SA 330 (24 tokens)</strong>. The Trophy Room awards 30 Audit/Fieldwork/Case/Career badges + 8 FM badges (38 non-corporate) alongside 12 Corporate badges.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface-muted)] p-4 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[var(--theme-accent)]">
                  Free Basics Workflow (SA 200 &amp; SA 210)
                </div>
                <ul className="space-y-1.5 text-[var(--theme-text-muted)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                    <span>Open the first working paper document in the <strong>Client Inbox</strong> and review all facts carefully.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                    <span>Cite valid supporting documents against <strong>SA 210 ¶9</strong> preconditions; reject traps and incomplete letters.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                    <span>Select the right conclusion and click <strong>Sign &amp; Submit to Senior</strong> to pass EQCR review and advance the audit day.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'corp' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <Scale className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>Compliance Score &amp; Penalty Avoidance</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Measures accuracy in applying <strong>Companies Act, 2013</strong> thresholds, statutory timelines, and MCA V3 forms: <span className="font-mono">SPICe+</span>, <span className="font-mono">PAS-3</span>, <span className="font-mono">CHG-1</span>, <span className="font-mono">MGT-14</span>, <span className="font-mono">AOC-4</span>, and <span className="font-mono">ADT-1</span>.
                  </p>
                </div>

                <div className="card-spotlight rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm text-[var(--theme-text)]">
                    <Award className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>Trophies (12 Corporate Affairs)</span>
                  </div>
                  <p className="text-[var(--theme-text-muted)]">
                    Earn all <strong>12 Corporate Affairs trophies</strong> (part of 50 Studio trophies total) by completing tracks with zero statutory defaults, passing Shadow Meeting Room traps, and filing forms on time as both <strong>CM</strong> &amp; <strong>BM</strong>.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--theme-border-strong)] bg-[var(--theme-surface-muted)] p-4 space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[var(--theme-accent)]">
                  Dual-Role Private Company Loop
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-medium text-[var(--theme-text)]">
                  {[
                    'Switch CM / BM Hat',
                    'Open Agenda Scenario',
                    'Verify Sec. Limits & Quorum',
                    'Draft Minutes / Form',
                    'Submit Without Breach',
                  ].map((step, i, arr) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      <span className="px-2 py-1 rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[11px]">
                        {step}
                      </span>
                      {i < arr.length - 1 && (
                        <span className="text-[var(--theme-accent)] font-mono" aria-hidden="true">→</span>
                      )}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-[var(--theme-text-muted)] pt-1">
                  Note: Check statutory amendments against current ICAI Study Material; this is an independent educational simulation.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-[var(--theme-border)] bg-[var(--theme-surface-muted)] text-[11px] text-[var(--theme-text-muted)]">
          <span>Press <kbd className="font-mono px-1.5 py-0.5 rounded border border-[var(--theme-border)] bg-[var(--theme-surface)]">Esc</kbd> to close · Available anytime from the header</span>
          <button
            type="button"
            onClick={onClose}
            className="btn-premium-primary px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}

export default RulesScoringModal;
