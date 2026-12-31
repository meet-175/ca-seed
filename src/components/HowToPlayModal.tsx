import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileText,
  FolderOpen,
  GitBranch,
  Inbox,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ENGAGEMENT_PHASES } from '../data/engagementData';
import { WpId } from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeWpId: WpId;
}

type GuideTab = 'desk' | 'phases' | 'consequences';

export function HowToPlayModal({
  isOpen,
  onClose,
  activeWpId,
}: HowToPlayModalProps) {
  const [tab, setTab] = useState<GuideTab>('desk');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-white border border-slate-200 rounded-lg shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-[#F8FAFC]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#0F766E] font-semibold">
              CA Inter Full Statutory Engagement · FY 2025–26
            </p>
            <h2
              id="how-to-play-title"
              className="font-editorial text-xl font-semibold text-[#0F2942] mt-0.5"
            >
              How to Play — The Audit Desk (5 Phases · 18 SAs)
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Perform the complete statutory audit of Kaveri Spinning & Weaves
              Ltd. from SA 210 Engagement Acceptance to SA 701 Key Audit
              Matters—with real consequence chains, live character reactions,
              and Engagement Partner Meera’s Red Pen review.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close How to Play guide"
            className="p-1.5 text-slate-500 hover:text-[#0F2942] hover:bg-slate-200/60 rounded-md transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 pt-3 border-b border-slate-200 flex items-center gap-6 text-xs font-medium bg-white">
          {(
            [
              { id: 'desk', label: '1. Desk, Arjun & Tone Queries' },
              { id: 'phases', label: '2. Full 5-Phase SA Map (19 WPs)' },
              { id: 'consequences', label: '3. Consequence Chains & Scoring' },
            ] as { id: GuideTab; label: string }[]
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`pb-2.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#0F2942] text-[#0F2942] font-semibold'
                    : 'border-transparent text-slate-500 hover:text-[#0F2942]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs text-slate-700 leading-relaxed">
          {tab === 'desk' && (
            <>
              <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                <CharacterAvatar
                  characterId="arjun-manager"
                  size="sm"
                  tone="emerald"
                />
                <div>
                  <p className="font-semibold text-[#0F2942]">
                    Arjun Nair (Audit Senior) & Hint Cost Economy
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    You start with <strong>10 Time Tokens</strong> and earn{' '}
                    <strong>+1 bonus Token</strong> every time Engagement Partner Meera signs
                    off a Working Paper cleanly on your first try! WP-00A and WP-00B’s
                    Senior walkthroughs are free; on later Working Papers,
                    unlocking Arjun’s exact step-by-step guide costs{' '}
                    <strong>1 Time Token</strong>—so asking for help is a real
                    resource decision.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-md border border-slate-200 bg-white">
                  <div className="flex items-center gap-2 text-[#0F2942] font-semibold">
                    <Inbox className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Left · Client Inbox</span>
                  </div>
                  <p className="mt-1.5 text-slate-600">
                    Open ledgers, drafts, legal letters, and generated audit
                    schedules. Drag valid schedules (or click Attach) into
                    Evidence Obtained. Client shortcuts shake red and get
                    rejected.
                  </p>
                </div>

                <div className="p-3.5 rounded-md border border-slate-200 bg-white">
                  <div className="flex items-center gap-2 text-[#0F2942] font-semibold">
                    <FileText className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Centre · Interactive Workbench & WP</span>
                  </div>
                  <p className="mt-1.5 text-slate-600">
                    Each SA plugs its own hands-on tool into the centre desk:
                    Preconditions, Team Puzzle, Risk Matrix, Materiality
                    Calculator, Warehouse Map, Sampling Lab, Registry Search,
                    Error Ledger, and Report Builder.
                  </p>
                </div>

                <div className="p-3.5 rounded-md border border-slate-200 bg-white">
                  <div className="flex items-center gap-2 text-[#0F2942] font-semibold">
                    <FolderOpen className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Right · 5-Phase Binder & Unlock All SAs</span>
                  </div>
                  <p className="mt-1.5 text-slate-600">
                    Play sequentially from Day 0 to Day 45, or click{' '}
                    <strong>Unlock All SAs</strong> in the File tab to jump
                    straight into any CA Inter Standard for focused practice.
                  </p>
                </div>

                <div className="p-3.5 rounded-md border border-slate-200 bg-white">
                  <div className="flex items-center gap-2 text-[#0F2942] font-semibold">
                    <Send className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Bottom · Tone-Sensitive Query Bar</span>
                  </div>
                  <p className="mt-1.5 text-slate-600">
                    Pick your recipient AND your <strong>Tone</strong>: Firm &
                    SA-Cited Professional queries lift{' '}
                    <strong>Client Mood</strong>; Curt/Demanding queries drop
                    Client Mood and make management push back!
                  </p>
                </div>
              </div>
            </>
          )}

          {tab === 'phases' && (
            <div className="space-y-3">
              {ENGAGEMENT_PHASES.map((phase) => (
                <div
                  key={phase.id}
                  className="p-3.5 rounded-md border border-slate-200 bg-white space-y-1.5"
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-[#0F2942]">
                      PHASE {phase.number} · {phase.label.toUpperCase()}
                    </span>
                    <span className="text-[#0F766E]">{phase.standards}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {phase.wpIds.map((id) => (
                      <span
                        key={id}
                        className={`px-2 py-0.5 rounded font-mono text-[11px] border ${
                          id === activeWpId
                            ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {id}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'consequences' && (
            <div className="space-y-3.5">
              <div className="p-3.5 rounded-md border border-amber-200 bg-amber-50/50 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#B45309]">
                  <GitBranch className="w-4 h-4" aria-hidden="true" />
                  <span>Live Consequence Chains Across Phases</span>
                </div>
                <ul className="space-y-1 list-disc list-inside text-slate-700">
                  <li>
                    <strong>SA 210 → SA 501 → SA 705:</strong> In WP-00B, accepting
                    the CFO’s inventory “trade secret” limitation locks Bin 22 in
                    WP-02 and forces a <strong>Qualified Opinion</strong> in
                    WP-R1. Contacting Prior Auditor Engagement Partner Suresh Iyer in WP-00A
                    halves WP-02 bin cost (1 Token vs 2), and leaving Indian GAAP
                    unfixed triggers an Ind AS 37 contradiction in WP-03.
                  </li>
                  <li>
                    <strong>SA 320 → SA 530 & SA 450:</strong> Your exact
                    calculated Materiality (₹60L at 5% PBT) carries forward into
                    Sampling projection and Uncorrected Misstatements.
                  </li>
                  <li>
                    <strong>SA 450 → SA 705:</strong> Aggregate uncorrected
                    misstatements exceeding Materiality require a{' '}
                    <strong>Qualified Opinion</strong> in WP-R1.
                  </li>
                  <li>
                    <strong>SA 570 → SA 706:</strong> Flagging Going Concern
                    Material Uncertainty in WP-E5 requires an{' '}
                    <strong>Emphasis of Matter</strong> paragraph in WP-R3.
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-[#0F2942]">
                    <ShieldCheck className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                    <span>Dynamic Relationship Meters</span>
                  </div>
                  <p className="text-slate-600">
                    <strong>Client Mood</strong> reacts to your Query Bar tone.{' '}
                    <strong>Meera Trust</strong> rises with clean WPs (+1 bonus
                    Token) and increases red-pen scrutiny if trust drops below
                    55.
                  </p>
                </div>

                <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-[#991B1B]">
                    <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                    <span>Red Pens & Win Condition</span>
                  </div>
                  <p className="text-slate-600">
                    Fix any red-pen mark and resubmit right away. Keep total Red
                    Pens under <strong>8</strong> and Compliance{' '}
                    <strong>≥ 70</strong> to earn a clean statutory sign-off.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-md border border-slate-200 bg-[#F8FAFC] flex items-center gap-2 text-slate-700">
                <BookOpen className="w-4 h-4 text-[#0F2942] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Rulebook & Hints:</strong> Unlocking an SA Rulebook
                  entry or Arjun’s exact WP walkthrough costs 1 Time Token.
                </span>
              </div>
              <div className="p-3 rounded-md border border-slate-200 bg-emerald-50/40 flex items-center gap-2 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                <span>
                  Earn bonus Time Tokens automatically whenever Engagement Partner Meera signs
                  off a Working Paper on your first submission!
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-3">
          <span className="text-[11px] text-slate-500">
            Reopen How to Play anytime from the top bar or the Senior strip.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer whitespace-nowrap"
          >
            Back to Audit Desk
          </button>
        </div>
      </div>
    </div>
  );
}
