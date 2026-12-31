import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';

export type GuideTrackId = 'fm_inter' | 'audit_basics' | 'corp_private';

export interface GuideStep {
  id: string;
  /** Value of `data-guide-target="..."` to spotlight and allow real clicks on. */
  target: string;
  title: string;
  whereToClick: string;
  whatToDo: string;
  whatCanHappen: string;
  scoringImpact: string;
  /** Optional hook run when entering this step (e.g., switch to the right tab). */
  onEnter?: () => void;
  /** If true, clicking the highlighted target auto-advances after a tiny delay. */
  advanceOnTargetClick?: boolean;
}

const GUIDE_STORAGE_KEYS: Readonly<Record<GuideTrackId, string>> = {
  fm_inter: 'ca_studio_guide_done_fm_inter_v1',
  audit_basics: 'ca_studio_guide_done_audit_basics_v1',
  corp_private: 'ca_studio_guide_done_corp_private_v1',
};

export function isGuideCompleted(trackId: GuideTrackId): boolean {
  try {
    return window.localStorage.getItem(GUIDE_STORAGE_KEYS[trackId]) === '1';
  } catch {
    return false;
  }
}

export function markGuideCompleted(trackId: GuideTrackId): void {
  try {
    window.localStorage.setItem(GUIDE_STORAGE_KEYS[trackId], '1');
  } catch {
    // Ignore storage errors (private browsing / quota)
  }
}

export function resetGuideCompleted(trackId: GuideTrackId): void {
  try {
    window.localStorage.removeItem(GUIDE_STORAGE_KEYS[trackId]);
  } catch {
    // Ignore storage errors
  }
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface InteractiveGuideOverlayProps {
  trackId: GuideTrackId;
  trackLabel: string;
  open: boolean;
  steps: ReadonlyArray<GuideStep>;
  initialStepIndex?: number;
  onFinish: () => void;
  onSkip: () => void;
}

const PAD = 6;
const CARD_WIDTH = 340;
const VIEWPORT_MARGIN = 12;

export function InteractiveGuideOverlay({
  trackId,
  trackLabel,
  open,
  steps,
  initialStepIndex = 0,
  onFinish,
  onSkip,
}: InteractiveGuideOverlayProps) {
  const [stepIdx, setStepIdx] = useState(initialStepIndex);
  const [rect, setRect] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardHeight, setCardHeight] = useState(320);
  const enteredRef = useRef<string | null>(null);

  const step = steps[stepIdx] ?? null;

  useEffect(() => {
    if (open) {
      setStepIdx(Math.min(initialStepIndex, Math.max(0, steps.length - 1)));
      enteredRef.current = null;
    }
  }, [open, initialStepIndex, steps.length, trackId]);

  const measureTarget = useCallback((selector: string | undefined) => {
    if (!selector) {
      setRect(null);
      return null;
    }
    const el = document.querySelector<HTMLElement>(`[data-guide-target="${selector}"]`);
    if (!el) {
      setRect(null);
      return null;
    }
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) {
      setRect(null);
      return null;
    }
    setRect({
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
    return el;
  }, []);

  // Run step onEnter hook and locate target (scroll into view + retry for lazy renders)
  useEffect(() => {
    if (!open || !step) return;

    const enterKey = `${trackId}:${step.id}`;
    if (enteredRef.current !== enterKey) {
      enteredRef.current = enterKey;
      step.onEnter?.();
    }

    let scrolled = false;
    const locate = () => {
      const el = measureTarget(step.target);
      if (el && !scrolled) {
        scrolled = true;
        const r = el.getBoundingClientRect();
        const inView = r.top >= 72 && r.bottom <= window.innerHeight - 72;
        if (!inView) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        }
      }
    };

    locate();
    const timers = [80, 220, 480, 900].map((ms) => window.setTimeout(locate, ms));

    const handleViewportChange = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      measureTarget(step.target);
    };

    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, true);

    const observer = new MutationObserver(() => {
      measureTarget(step.target);
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
      observer.disconnect();
    };
  }, [open, step, trackId, measureTarget]);

  // Measure tooltip card height for viewport-safe positioning
  useLayoutEffect(() => {
    if (cardRef.current) {
      setCardHeight(cardRef.current.getBoundingClientRect().height);
    }
  }, [stepIdx, open, rect]);

  const handleComplete = useCallback(() => {
    markGuideCompleted(trackId);
    onFinish();
  }, [trackId, onFinish]);

  const handleSkip = useCallback(() => {
    markGuideCompleted(trackId);
    onSkip();
  }, [trackId, onSkip]);

  const goNext = useCallback(() => {
    if (stepIdx >= steps.length - 1) {
      handleComplete();
    } else {
      setStepIdx((i) => i + 1);
    }
  }, [stepIdx, steps.length, handleComplete]);

  const goPrev = useCallback(() => {
    if (stepIdx > 0) setStepIdx((i) => i - 1);
  }, [stepIdx]);

  // Auto-advance when the user clicks the real highlighted target element
  useEffect(() => {
    if (!open || !step || step.advanceOnTargetClick === false) return;

    const handleClick = (e: MouseEvent) => {
      const targetNode = e.target as HTMLElement | null;
      if (!targetNode) return;
      const match = targetNode.closest(`[data-guide-target="${step.target}"]`);
      if (!match) return;
      window.setTimeout(() => {
        setStepIdx((cur) => {
          if (cur !== stepIdx) return cur;
          if (cur >= steps.length - 1) {
            markGuideCompleted(trackId);
            onFinish();
            return cur;
          }
          return cur + 1;
        });
      }, 160);
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [open, step, stepIdx, steps.length, trackId, onFinish]);

  // Escape skips safely
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, handleSkip]);

  // Cutout coordinates clamped inside viewport
  const cutout = useMemo(() => {
    if (!rect) return null;
    const top = Math.max(0, rect.top - PAD);
    const left = Math.max(0, rect.left - PAD);
    const right = Math.min(viewport.w, rect.left + rect.width + PAD);
    const bottom = Math.min(viewport.h, rect.top + rect.height + PAD);
    return { top, left, right, bottom, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
  }, [rect, viewport]);

  // Smart tooltip card placement (never clipped)
  const cardStyle = useMemo<React.CSSProperties>(() => {
    const width = Math.min(CARD_WIDTH, viewport.w - VIEWPORT_MARGIN * 2);
    if (!cutout) {
      return {
        top: '50%',
        left: '50%',
        width,
        transform: 'translate(-50%, -50%)',
      };
    }

    const spaceBelow = viewport.h - cutout.bottom;
    const spaceAbove = cutout.top;
    const spaceRight = viewport.w - cutout.right;
    const spaceLeft = cutout.left;

    let top = cutout.bottom + 14;
    let left = cutout.left;

    if (spaceBelow >= cardHeight + 24) {
      top = cutout.bottom + 14;
      left = Math.min(Math.max(VIEWPORT_MARGIN, cutout.left), viewport.w - width - VIEWPORT_MARGIN);
    } else if (spaceAbove >= cardHeight + 24) {
      top = cutout.top - cardHeight - 14;
      left = Math.min(Math.max(VIEWPORT_MARGIN, cutout.left), viewport.w - width - VIEWPORT_MARGIN);
    } else if (spaceRight >= width + 24) {
      left = cutout.right + 14;
      top = Math.min(Math.max(VIEWPORT_MARGIN, cutout.top), viewport.h - cardHeight - VIEWPORT_MARGIN);
    } else if (spaceLeft >= width + 24) {
      left = cutout.left - width - 14;
      top = Math.min(Math.max(VIEWPORT_MARGIN, cutout.top), viewport.h - cardHeight - VIEWPORT_MARGIN);
    } else {
      top = Math.max(VIEWPORT_MARGIN, viewport.h - cardHeight - VIEWPORT_MARGIN);
      left = Math.max(VIEWPORT_MARGIN, (viewport.w - width) / 2);
    }

    return { top, left, width };
  }, [cutout, viewport, cardHeight]);

  if (!open || !step) return null;

  const isLast = stepIdx === steps.length - 1;
  const dimStyle: React.CSSProperties = {
    backgroundColor: 'rgba(0, 0, 0, 0.68)',
    pointerEvents: 'auto',
  };

  return (
    <div
      className="fixed inset-0 z-[95]"
      style={{ pointerEvents: 'none' }}
      aria-live="polite"
      role="dialog"
      aria-modal="false"
      aria-label={`${trackLabel} Interactive Guide Step ${stepIdx + 1} of ${steps.length}`}
    >
      {/* 4 Dimmed Click-Blocking Panels Around Cutout (leaves target unobstructed & clickable) */}
      {cutout ? (
        <>
          <div
            className="fixed left-0 right-0 top-0"
            style={{ ...dimStyle, height: cutout.top }}
            aria-hidden="true"
          />
          <div
            className="fixed left-0"
            style={{
              ...dimStyle,
              top: cutout.top,
              width: cutout.left,
              height: cutout.height,
            }}
            aria-hidden="true"
          />
          <div
            className="fixed right-0"
            style={{
              ...dimStyle,
              top: cutout.top,
              left: cutout.right,
              height: cutout.height,
            }}
            aria-hidden="true"
          />
          <div
            className="fixed left-0 right-0 bottom-0"
            style={{ ...dimStyle, top: cutout.bottom }}
            aria-hidden="true"
          />
          {/* Highlight ring around target (does not block clicks) */}
          <div
            className="fixed rounded-lg ring-2 ring-[var(--theme-accent,#c87c4b)] shadow-[0_0_0_4px_rgba(200,124,75,0.28)] transition-all duration-200"
            style={{
              top: cutout.top,
              left: cutout.left,
              width: cutout.width,
              height: cutout.height,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          className="fixed inset-0"
          style={dimStyle}
          aria-hidden="true"
        />
      )}

      {/* Structured Tooltip Card */}
      <div
        ref={cardRef}
        className="fixed rounded-2xl border border-[var(--theme-border-strong,#c87c4b)] bg-[var(--theme-surface,#18181b)] text-[var(--theme-text,#f4f4f5)] shadow-2xl p-4 space-y-3"
        style={{ ...cardStyle, pointerEvents: 'auto' }}
      >
        {/* Top Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[var(--theme-accent,#c87c4b)]">
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{trackLabel} · Step {stepIdx + 1} / {steps.length}</span>
            </div>
            <h3 className="font-editorial text-base font-semibold leading-snug mt-0.5 text-[var(--theme-text,#f4f4f5)]">
              {step.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            aria-label="Skip Guide"
            className="p-1 rounded-md text-[var(--theme-text-muted,#a1a1aa)] hover:text-[var(--theme-text,#f4f4f5)] hover:bg-[var(--theme-surface-muted,#27272a)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full rounded-full bg-[var(--theme-surface-muted,#27272a)] overflow-hidden">
          <div
            className="theme-progress-bar h-full rounded-full bg-[var(--theme-accent,#c87c4b)] transition-all duration-300"
            style={{ width: `${Math.round(((stepIdx + 1) / steps.length) * 100)}%` }}
          />
        </div>

        {/* 4 Structured Sections */}
        <div className="space-y-2 text-[11px] leading-relaxed">
          <div className="rounded-lg border border-[var(--theme-border,#3f3f46)] bg-[var(--theme-surface-elevated,#202024)] px-2.5 py-1.5">
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[var(--theme-accent,#c87c4b)]">
              Where to Click
            </span>
            <p className="text-[var(--theme-text,#f4f4f5)]">{step.whereToClick}</p>
          </div>

          <div className="px-0.5">
            <span className="font-semibold text-[var(--theme-text,#f4f4f5)]">What to Do: </span>
            <span className="text-[var(--theme-text-muted,#d4d4d8)]">{step.whatToDo}</span>
          </div>

          <div className="px-0.5">
            <span className="font-semibold text-[var(--theme-text,#f4f4f5)]">What Can Happen: </span>
            <span className="text-[var(--theme-text-muted,#d4d4d8)]">{step.whatCanHappen}</span>
          </div>

          <div className="px-0.5">
            <span className="font-semibold text-[var(--theme-text,#f4f4f5)]">Scoring Impact: </span>
            <span className="text-[var(--theme-text-muted,#d4d4d8)]">{step.scoringImpact}</span>
          </div>

          {!cutout && (
            <p className="text-[10px] italic text-[var(--theme-accent,#c87c4b)] pt-0.5">
              This control isn&rsquo;t visible yet — click Next Step to continue or interact directly once visible.
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--theme-border,#3f3f46)]">
          <button
            type="button"
            onClick={handleSkip}
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[var(--theme-text-muted,#a1a1aa)] hover:text-[var(--theme-text,#f4f4f5)] hover:bg-[var(--theme-surface-muted,#27272a)] cursor-pointer whitespace-nowrap"
          >
            Skip Guide
          </button>

          <div className="flex items-center gap-1.5">
            {stepIdx > 0 && (
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--theme-border,#3f3f46)] text-[11px] font-semibold hover:bg-[var(--theme-surface-muted,#27272a)] cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" /> Back
              </button>
            )}
            <button
              type="button"
              onClick={goNext}
              className="btn-premium-primary inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap"
            >
              <span>{isLast ? 'Finish Guide' : 'Next Step'}</span>
              {!isLast && <ArrowRight className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InteractiveGuideOverlay;
