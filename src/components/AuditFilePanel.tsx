import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FolderOpen,
  Lock,
  MessageSquare,
  PenLine,
  Unlock,
} from 'lucide-react';
import { SA200_RULEBOOK_ENTRIES, WP_ORDER } from '../data/deskData';
import { ENGAGEMENT_PHASES } from '../data/engagementData';
import { DeskGameState, RightPanelTab, WpId } from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface AuditFilePanelProps {
  state: DeskGameState;
  onSelectWp: (wpId: WpId) => void;
  onUnlockRulebook: (wpId: WpId) => void;
  onUnlockPracticeMode: () => void;
}

const TABS: { id: RightPanelTab; label: string }[] = [
  { id: 'file', label: 'File' },
  { id: 'correspondence', label: 'Queries' },
  { id: 'rulebook', label: 'Rulebook' },
  { id: 'notes', label: 'Red Pens' },
];

export function AuditFilePanel({
  state,
  onSelectWp,
  onUnlockRulebook,
  onUnlockPracticeMode,
}: AuditFilePanelProps) {
  const [tab, setTab] = useState<RightPanelTab>('file');
  const [freshSignedIds, setFreshSignedIds] = useState<Partial<Record<WpId, boolean>>>({});
  const prevStatusesRef = useRef<Partial<Record<WpId, string>>>({});

  useEffect(() => {
    const newlySigned: WpId[] = [];
    for (const id of WP_ORDER) {
      const nextStatus = state.workingPapers[id].status;
      const prevStatus = prevStatusesRef.current[id];
      if (prevStatus && prevStatus !== 'signed-off' && nextStatus === 'signed-off') {
        newlySigned.push(id);
      }
      prevStatusesRef.current[id] = nextStatus;
    }
    if (newlySigned.length === 0) return;
    setFreshSignedIds((prev) => {
      const next = { ...prev };
      for (const id of newlySigned) next[id] = true;
      return next;
    });
    const t = window.setTimeout(() => {
      setFreshSignedIds((prev) => {
        const next = { ...prev };
        for (const id of newlySigned) delete next[id];
        return next;
      });
    }, 1500);
    return () => window.clearTimeout(t);
  }, [state.workingPapers]);

  const isRulebookOpenForActive = state.rulebookUnlockedWps.includes(
    state.activeWpId
  );
  const allRedPens = WP_ORDER.flatMap((id) => state.workingPapers[id].redPens);
  const openRedPensCount = allRedPens.filter((n) => !n.resolved).length;

  return (
    <aside
      aria-label="Audit File and SA Rulebook"
      className="bg-white border border-slate-200 rounded-lg flex flex-col overflow-hidden"
    >
      {/* Segmented Tab Strip */}
      <div className="p-2 bg-slate-50 border-b border-slate-200 grid grid-cols-4 gap-1">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`py-1.5 px-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-[#0F2942] font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              {t.label}
              {t.id === 'notes' && openRedPensCount > 0 && (
                <span className="ml-1 font-mono text-[#B91C1C]">
                  ({openRedPensCount})
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 space-y-3 overflow-y-auto max-h-[720px]">
        {/* TAB 1: FULL 5-PHASE AUDIT BINDER */}
        {tab === 'file' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <FolderOpen className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
                <span>Full Audit Binder ({WP_ORDER.length} WPs)</span>
              </div>
              {!state.practiceModeUnlocked && (
                <button
                  type="button"
                  onClick={onUnlockPracticeMode}
                  className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  title="Unlock all 5 Phases (SA 210–SA 701) immediately for free exploration"
                >
                  <Unlock className="w-3 h-3" aria-hidden="true" />
                  <span>Unlock All SAs</span>
                </button>
              )}
            </div>

            <div className="space-y-4">
              {ENGAGEMENT_PHASES.map((phase) => (
                <div key={phase.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-1">
                    <span className="font-semibold text-[#0F2942]">
                      Phase {phase.number} · {phase.label}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {phase.wpIds.map((id) => {
                      const wp = state.workingPapers[id];
                      const isActive = state.activeWpId === id;
                      const locked =
                        wp.status === 'locked' && !state.practiceModeUnlocked;
                      const isFreshSigned = Boolean(freshSignedIds[id]);

                      return (
                        <button
                          key={id}
                          type="button"
                          disabled={locked}
                          onClick={() => onSelectWp(id)}
                          className={`w-full text-left p-2.5 rounded-md border transition-all duration-200 ease-out ${
                            isFreshSigned ? 'animate-wp-signed-row-flash ' : ''
                          }${
                            isActive
                              ? 'border-[#0F2942] bg-[#0F2942]/[0.05] shadow-sm shadow-[#0F2942]/10 hover:scale-[1.015] motion-reduce:hover:scale-100 hover:shadow-md hover:shadow-[#0F2942]/15'
                              : locked
                              ? 'border-slate-100 bg-slate-50/70 opacity-60 cursor-not-allowed'
                              : 'border-slate-200 bg-white hover:border-[#0F2942]/45 hover:scale-[1.015] motion-reduce:hover:scale-100 hover:shadow-md hover:shadow-[#0F2942]/12 cursor-pointer'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                            <span className="font-semibold text-[#0F2942]">
                              {wp.code} · {wp.saStandard}
                            </span>
                            {wp.status === 'signed-off' ? (
                              <span
                                key={`badge-${id}-${isFreshSigned ? 'fresh' : 'rest'}`}
                                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-50 border border-emerald-200 text-[#047857] ${
                                  isFreshSigned
                                    ? 'animate-wp-signoff-halo wp-signoff-sheen'
                                    : ''
                                }`}
                              >
                                <CheckCircle2
                                  className="w-3 h-3 shrink-0 animate-wp-check-pop"
                                  aria-hidden="true"
                                />
                                <span>Signed</span>
                              </span>
                            ) : wp.status === 'needs-revision' ? (
                              <PenLine
                                className="w-3.5 h-3.5 text-[#B91C1C]"
                                aria-hidden="true"
                              />
                            ) : locked ? (
                              <Lock className="w-3 h-3 text-slate-400" aria-hidden="true" />
                            ) : (
                              <span className="text-[10px] text-[#0F766E]">Open</span>
                            )}
                          </div>
                          <div className="text-xs font-medium text-[#0F172A] mt-0.5 leading-snug">
                            {wp.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Engagement Partner Meera Reviewer Presence Card */}
            <div className="pt-3 border-t border-slate-100 flex items-start gap-2.5">
              <CharacterAvatar
                characterId="meera-eqcr"
                displayName="Engagement Partner Meera Deshmukh"
                size="xs"
                tone={state.reviewerTrust < 55 ? 'crimson' : 'default'}
              />
              <p className="text-[11px] text-slate-600 leading-relaxed">
                <strong className="text-[#0F2942]">
                  Engagement Partner Meera (Trust {state.reviewerTrust}/100):
                </strong>{' '}
                {state.reviewerTrust < 55
                  ? '“Trust is low — I am reviewing every working paper with heightened scrutiny.”'
                  : '“Clean first-attempt working papers build trust and earn +1 bonus Time Token.”'}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: CORRESPONDENCE LOG */}
        {tab === 'correspondence' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
                <span>Audit Correspondence</span>
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                Client Mood: {state.clientMood}
              </span>
            </div>

            {state.correspondence.length === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                No queries dispatched yet. Use the Query Bar below—choose a
                firm, SA-cited professional tone to keep Client Mood high!
              </p>
            ) : (
              <div className="space-y-2.5">
                {state.correspondence.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-md border text-xs space-y-1 ${
                      item.direction === 'sent'
                        ? 'border-slate-200 bg-white'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                      <span className="font-semibold text-[#0F2942]">
                        {item.direction === 'sent' ? 'SENT →' : 'REPLY ←'}{' '}
                        {item.recipientOrSender}
                      </span>
                      <span>Day {item.day}</span>
                    </div>
                    <div className="font-semibold text-[#0F172A]">
                      {item.subject}
                    </div>
                    <p className="text-slate-600 leading-snug">{item.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SA RULEBOOK (COSTS 1 TIME TOKEN) */}
        {tab === 'rulebook' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <BookOpen className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
                <span>ICAI SA Rulebook</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                −1 Token / WP
              </span>
            </div>

            {!isRulebookOpenForActive ? (
              <div className="p-4 rounded-md border border-slate-200 bg-slate-50 space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Opening the official Standard text for{' '}
                  <strong>
                    {state.activeWpId} (
                    {state.workingPapers[state.activeWpId].saStandard})
                  </strong>{' '}
                  costs <strong>1 Time Token</strong> ({state.timeTokens}{' '}
                  remaining).
                </p>
                <button
                  type="button"
                  disabled={state.timeTokens <= 0}
                  onClick={() => onUnlockRulebook(state.activeWpId)}
                  className={`w-full py-2 text-xs font-semibold rounded transition-colors ${
                    state.timeTokens > 0
                      ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Open {state.workingPapers[state.activeWpId].saStandard} Text (−1 Token)
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {SA200_RULEBOOK_ENTRIES.filter((e) =>
                  state.rulebookUnlockedWps.includes(e.wpId)
                ).map((entry) => (
                  <div
                    key={entry.wpId}
                    className="p-3.5 rounded-md border border-slate-200 bg-[#FFFDF9] space-y-1.5"
                  >
                    <div className="text-[10px] font-mono font-semibold text-[#B45309]">
                      {entry.wpId} · {entry.para}
                    </div>
                    <div className="text-xs font-semibold text-[#0F172A]">
                      {entry.title}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {entry.rule}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SENIOR REVIEWER RED PEN NOTES */}
        {tab === 'notes' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
              <CharacterAvatar
                characterId="meera-eqcr"
                displayName="Engagement Partner Meera Deshmukh"
                size="xs"
                tone={openRedPensCount > 0 ? 'crimson' : 'emerald'}
              />
              <div>
                <div className="text-xs font-semibold text-[#0F172A]">
                  Engagement Partner Meera Deshmukh
                </div>
                <div className="text-[11px] text-slate-500">
                  Red Pen Marks ({state.redPenTotal}/{state.maxRedPens})
                </div>
              </div>
            </div>

            {allRedPens.length === 0 ? (
              <p className="text-xs text-[#047857] leading-relaxed">
                Clean file so far — zero red pen marks from Senior Review.
              </p>
            ) : (
              <div className="space-y-2">
                {allRedPens.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-md border text-xs space-y-1 ${
                      note.resolved
                        ? 'border-slate-200 bg-slate-50 text-slate-500'
                        : 'border-red-200 bg-red-50/70 text-[#991B1B]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-semibold">
                        {note.wpId} · {note.sa200Ref}
                      </span>
                      <span>{note.resolved ? 'Resolved ✓' : 'Open ✒'}</span>
                    </div>
                    <p className="leading-snug">{note.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
