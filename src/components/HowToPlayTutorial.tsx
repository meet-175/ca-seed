import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  GripVertical,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { CharacterAvatar } from './CharacterAvatar';

export interface HowToPlayTutorialProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOTAL_SLIDES = 4;

export const HowToPlayTutorial: React.FC<HowToPlayTutorialProps> = ({
  isOpen,
  onClose,
}) => {
  const [slide, setSlide] = useState<number>(0);
  const [sandboxCompleted, setSandboxCompleted] = useState<boolean>(false);
  const [sandboxHint, setSandboxHint] = useState<string | null>(null);
  const [dropHover, setDropHover] = useState<boolean>(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSandboxDrop = (cardId: string) => {
    if (cardId === 'special-resolution') {
      setSandboxCompleted(true);
      setSandboxHint(null);
    } else {
      setSandboxHint(
        'Close! Under Section 54 of the Companies Act, Sweat Equity Shares require a Special Resolution—not just a Board Resolution. Try dragging the Special Resolution card!'
      );
    }
  };

  const canAdvance = slide !== 2 || sandboxCompleted;

  const handleCloseAndFinish = () => {
    setSlide(0);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0F172A]/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border-t sm:border border-slate-200 rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Progress Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
              Step {slide + 1} of {TOTAL_SLIDES}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    idx === slide
                      ? 'w-7 bg-[#0F2942]'
                      : idx < slide
                        ? 'w-3 bg-emerald-500'
                        : 'w-3 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close onboarding tutorial"
            className="p-2 text-slate-500 hover:text-[#0F2942] rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Slide Content Area */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1">
          {/* SLIDE 1: WELCOME TO THE AUDIT LAB */}
          {slide === 0 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6">
                <div className="shrink-0">
                  <CharacterAvatar
                    characterId="meera-eqcr"
                    displayName="Engagement Partner Meera Deshmukh"
                    size="lg"
                    tone="emerald"
                  />
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <p className="text-xs font-mono font-semibold text-[#0F766E]">
                    ENGAGEMENT PARTNER MEERA DESHMUKH · EQCR REVIEW PARTNER
                  </p>
                  <h2
                    id="tutorial-modal-title"
                    className="font-editorial text-2xl font-semibold text-[#0F2942]"
                  >
                    Welcome to the Audit Lab
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    “Welcome to the firm! In this game, you don’t just read about audits—you perform them. You will review evidence, talk to clients, and make real decisions.”
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-1">
                  <p className="font-semibold text-[#0F2942]">Real Working Papers</p>
                  <p className="leading-relaxed">
                    Inspect invoices, bank letters, and memos instead of static MCQs.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-1">
                  <p className="font-semibold text-[#0F2942]">ICAI Standards Built-In</p>
                  <p className="leading-relaxed">
                    Every trap maps directly to SAs, Schedule III, CARO 2020, and Ind AS.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-1">
                  <p className="font-semibold text-[#0F2942]">Zero Risk Practice</p>
                  <p className="leading-relaxed">
                    Learn from Red Pens here so you never make the same mistake in exams.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: THE 3-STEP DECISION LOOP */}
          {slide === 1 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-mono font-semibold text-[#0F766E]">
                  HOW EVERY CASE WORKS
                </p>
                <h2
                  id="tutorial-modal-title"
                  className="font-editorial text-2xl font-semibold text-[#0F2942]"
                >
                  The 3-Step Decision Loop
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every case follows three steps: <strong className="text-[#0F2942]">1. Read the Evidence. 2. Identify the Rule/Assertion. 3. Make the Call.</strong> Choose wisely—a lazy decision today will trigger a Red Pen tomorrow!
                </p>
              </div>

              {/* 3 Miniature UI Mockups */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#0F766E] font-semibold">
                    <span>STEP 01</span>
                    <FileSearch className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#0F2942]">
                    Read the Evidence
                  </p>
                  <div className="rounded bg-white border border-slate-200 p-2.5 text-[11px] font-mono text-slate-600 space-y-1">
                    <div className="text-[#0F2942] font-semibold">GRN #4082 · Apr 2</div>
                    <div className="text-slate-500">Invoice booked Mar 31</div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-amber-700 font-semibold">
                    <span>STEP 02</span>
                    <Scale className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#0F2942]">
                    Identify the Rule
                  </p>
                  <div className="rounded bg-white border border-slate-200 p-2.5 text-[11px] space-y-1">
                    <div className="text-slate-400">Assertion Selected:</div>
                    <div className="font-mono font-semibold text-[#0F2942]">
                      Cut-off (Revenue)
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-700 font-semibold">
                    <span>STEP 03</span>
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#0F2942]">
                    Make the Call
                  </p>
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                    <span className="flex-1 text-center py-1.5 rounded bg-emerald-600 text-white">
                      Propose Adj.
                    </span>
                    <span className="flex-1 text-center py-1.5 rounded bg-rose-100 text-rose-700 border border-rose-200">
                      Red Pen Trap
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: INTERACTIVE MINI-DEMO (THE SANDBOX) */}
          {slide === 2 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-mono font-semibold text-[#0F766E]">
                  INTERACTIVE MINI-DEMO · HANDS-ON SANDBOX
                </p>
                <h2
                  id="tutorial-modal-title"
                  className="font-editorial text-2xl font-semibold text-[#0F2942]"
                >
                  Try It Now: Drag &amp; Drop Evidence
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Try it now. Drag the <strong className="text-[#0F2942]">‘Special Resolution’</strong> into the box to authorize Sweat Equity Shares (or tap it on mobile).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                {/* Draggable Evidence Cards */}
                <div className="space-y-2.5">
                  <p className="text-[11px] font-mono text-slate-500">
                    CLIENT DOCUMENT DRAWER
                  </p>

                  {!sandboxCompleted && (
                    <>
                      <div
                        draggable
                        onDragStart={(e) => {
                          setDraggingId('board-resolution');
                          e.dataTransfer.setData('text/plain', 'board-resolution');
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragEnd={() => setDraggingId(null)}
                        onClick={() => handleSandboxDrop('board-resolution')}
                        className={`rounded-lg border p-3.5 bg-white transition-all cursor-grab active:cursor-grabbing flex items-center justify-between gap-2 ${
                          draggingId === 'board-resolution'
                            ? 'border-amber-400 opacity-60'
                            : 'border-slate-300 hover:border-[#0F2942] hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <GripVertical
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#0F2942]">
                              Board Resolution
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Internal Directors’ Approval
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">
                          Drag / Tap
                        </span>
                      </div>

                      <div
                        draggable
                        onDragStart={(e) => {
                          setDraggingId('special-resolution');
                          e.dataTransfer.setData('text/plain', 'special-resolution');
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragEnd={() => setDraggingId(null)}
                        onClick={() => handleSandboxDrop('special-resolution')}
                        className={`rounded-lg border p-3.5 bg-white transition-all cursor-grab active:cursor-grabbing flex items-center justify-between gap-2 ${
                          draggingId === 'special-resolution'
                            ? 'border-emerald-500 opacity-60'
                            : 'border-slate-300 hover:border-emerald-600 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <GripVertical
                            className="w-4 h-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-[#0F2942]">
                              Special Resolution
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Shareholders’ Approval (Sec. 54)
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                          Drag / Tap
                        </span>
                      </div>
                    </>
                  )}

                  {sandboxCompleted && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800 space-y-1">
                      <p className="font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span>Evidence Vouched Correctly!</span>
                      </p>
                      <p className="leading-relaxed">
                        Section 54 requires a Special Resolution to authorize Sweat Equity Shares. You’re ready for the final slide!
                      </p>
                    </div>
                  )}
                </div>

                {/* Drop Target Box */}
                <div className="flex flex-col space-y-2.5">
                  <p className="text-[11px] font-mono text-slate-500">
                    AUDIT WORKING PAPER DROP ZONE
                  </p>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDropHover(true);
                    }}
                    onDragLeave={() => setDropHover(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDropHover(false);
                      const id = e.dataTransfer.getData('text/plain');
                      if (id) handleSandboxDrop(id);
                    }}
                    className={`flex-1 rounded-xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center gap-2 transition-colors min-h-[144px] ${
                      sandboxCompleted
                        ? 'border-emerald-500 bg-emerald-50/80'
                        : dropHover
                          ? 'border-[#0F2942] bg-blue-50/70'
                          : 'border-slate-300 bg-[#F8FAFC]'
                    }`}
                  >
                    {sandboxCompleted ? (
                      <>
                        <CheckCircle2
                          className="w-8 h-8 text-emerald-600"
                          aria-hidden="true"
                        />
                        <p className="text-sm font-semibold text-emerald-900">
                          Special Resolution Filed
                        </p>
                        <p className="text-[11px] font-mono text-emerald-700">
                          Sweat Equity Authorized · Sec. 54 Verified
                        </p>
                      </>
                    ) : (
                      <>
                        <Sparkles
                          className="w-6 h-6 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <p className="text-xs font-semibold text-[#0F2942]">
                          Drop ‘Special Resolution’ Here
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Authorize Sweat Equity Shares
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {sandboxHint && (
                <div
                  role="status"
                  className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 flex items-start gap-2.5"
                >
                  <ShieldAlert
                    className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{sandboxHint}</p>
                </div>
              )}
            </div>
          )}

          {/* SLIDE 4: YOU'RE READY! */}
          {slide === 3 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-mono font-semibold text-emerald-700">
                  ONBOARDING COMPLETE
                </p>
                <h2
                  id="tutorial-modal-title"
                  className="font-editorial text-2xl font-semibold text-[#0F2942]"
                >
                  You’re Ready!
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Watch your <strong className="text-[#0F2942]">‘Firm Reputation’</strong> meter. Too many Red Pens and you’ll fail the audit. Ready to start your first case?
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3.5">
                {[
                  {
                    title: 'Protect Your Firm Reputation (100%)',
                    detail:
                      'Clean audit calls keep your standing high across Deshmukh & Associates; shortcuts trigger Red Pens.',
                  },
                  {
                    title: 'Toggle Practice Mode Anytime',
                    detail:
                      'Play sequentially in Career Mode or switch Practice Mode ON to jump straight to any exam chapter.',
                  },
                  {
                    title: 'Progress Saves Automatically',
                    detail:
                      'Resume Kaveri Spinning or replay any specialized workbench right from your Home Hub.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <ShieldCheck
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-[#0F2942]">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            disabled={slide === 0}
            onClick={() => setSlide((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>

          {slide < TOTAL_SLIDES - 1 ? (
            <button
              type="button"
              disabled={!canAdvance}
              onClick={() => setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1))}
              className="inline-flex items-center gap-1.5 px-5 py-2 min-h-[44px] text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
            >
              <span>
                {slide === 2 && !sandboxCompleted
                  ? 'Drag Special Resolution to Continue'
                  : 'Next'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCloseAndFinish}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors cursor-pointer"
            >
              <span>Let’s Go!</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default HowToPlayTutorial;
