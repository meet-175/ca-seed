import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, PenLine } from 'lucide-react';
import { WP_ORDER } from '../data/deskData';
import { DeskGameState } from '../types/desk';

interface DeskMetersBarProps {
  state: DeskGameState;
}

export function DeskMetersBar({ state }: DeskMetersBarProps) {
  const signedCount = WP_ORDER.filter(
    (id) => state.workingPapers[id].status === 'signed-off'
  ).length;

  const prevSignedRef = useRef(signedCount);
  const prevComplianceRef = useRef(state.compliance);
  const [signedPulse, setSignedPulse] = useState(0);
  const [compliancePulse, setCompliancePulse] = useState<{
    key: number;
    dir: 'up' | 'down';
  } | null>(null);

  useEffect(() => {
    if (signedCount > prevSignedRef.current) {
      setSignedPulse((k) => k + 1);
      prevSignedRef.current = signedCount;
      const t = window.setTimeout(() => setSignedPulse(0), 950);
      return () => window.clearTimeout(t);
    }
    prevSignedRef.current = signedCount;
  }, [signedCount]);

  useEffect(() => {
    const prev = prevComplianceRef.current;
    prevComplianceRef.current = state.compliance;
    if (state.compliance !== prev) {
      setCompliancePulse({
        key: Date.now(),
        dir: state.compliance > prev ? 'up' : 'down',
      });
      const t = window.setTimeout(() => setCompliancePulse(null), 950);
      return () => window.clearTimeout(t);
    }
  }, [state.compliance]);

  return (
    <div className="bg-white border-b border-slate-200 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-x-4 sm:gap-x-5 gap-y-1.5 text-[11px] sm:text-xs font-mono tabular-nums min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Evidence</span>
            <span
              className={`font-semibold ${
                state.evidenceQuality >= 75
                  ? 'text-[#047857]'
                  : state.evidenceQuality < 50
                  ? 'text-[#B91C1C]'
                  : 'text-[#0F2942]'
              }`}
            >
              {state.evidenceQuality}
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>

          <div
            key={compliancePulse ? `comp-${compliancePulse.key}` : 'comp-idle'}
            className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded transition-colors duration-300 ${
              compliancePulse
                ? compliancePulse.dir === 'up'
                  ? 'bg-emerald-50 border border-emerald-200 animate-wp-compliance-bump'
                  : 'bg-red-50 border border-red-200 animate-wp-compliance-bump-warn'
                : 'border border-transparent'
            }`}
          >
            <span className="text-slate-500">Compliance</span>
            <span
              className={`font-semibold transition-colors duration-300 ${
                state.compliance >= 70
                  ? 'text-[#047857]'
                  : state.compliance < 50
                  ? 'text-[#B91C1C]'
                  : 'text-[#B45309]'
              }`}
            >
              {state.compliance}
            </span>
            {compliancePulse?.dir === 'up' && (
              <CheckCircle2
                className="w-3 h-3 text-[#047857] animate-wp-check-pop"
                aria-hidden="true"
              />
            )}
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Skepticism</span>
            <span className="font-semibold text-[#0F2942]">
              {state.skepticism}
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Judgment</span>
            <span className="font-semibold text-[#0F2942]">
              {state.judgment}
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Client Mood</span>
            <span
              className={`font-semibold ${
                state.clientMood >= 70
                  ? 'text-[#047857]'
                  : state.clientMood < 45
                  ? 'text-[#B91C1C]'
                  : 'text-[#B45309]'
              }`}
            >
              {state.clientMood}
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Meera Trust</span>
            <span
              className={`font-semibold ${
                state.reviewerTrust >= 80
                  ? 'text-[#047857]'
                  : state.reviewerTrust < 55
                  ? 'text-[#B91C1C]'
                  : 'text-[#0F2942]'
              }`}
            >
              {state.reviewerTrust}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 min-w-0">
          <div className="flex items-center gap-1.5 text-slate-700">
            <Clock className="w-3.5 h-3.5 text-[#0F2942]" aria-hidden="true" />
            <span>
              Day <strong className="text-[#0F2942]">{state.auditDay}</strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <span
              className={
                state.timeTokens <= 3
                  ? 'text-[#B91C1C] font-semibold'
                  : 'text-[#0F2942] font-semibold'
              }
            >
              {state.timeTokens} Tokens
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <PenLine className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
            <span className="text-slate-500">Red Pens</span>
            <span
              className={`font-semibold ${
                state.redPenTotal >= 5
                  ? 'text-[#B91C1C]'
                  : state.redPenTotal > 0
                  ? 'text-[#B45309]'
                  : 'text-[#047857]'
              }`}
            >
              {state.redPenTotal}/{state.maxRedPens}
            </span>
          </div>

          <div
            key={signedPulse ? `signed-${signedPulse}` : 'signed-idle'}
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors duration-300 ${
              signedPulse
                ? 'bg-emerald-50 border border-emerald-200 text-[#047857] animate-wp-compliance-bump'
                : 'border border-transparent text-slate-500'
            }`}
          >
            {signedPulse > 0 && (
              <CheckCircle2
                className="w-3 h-3 text-[#047857] animate-wp-check-pop"
                aria-hidden="true"
              />
            )}
            <span>Signed</span>
            <strong
              className={
                signedPulse ? 'text-[#047857]' : 'text-[#0F2942]'
              }
            >
              {signedCount}/{WP_ORDER.length}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
