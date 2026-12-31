import React from 'react';
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  MinusCircle,
  Scale,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Silhouette } from './Silhouette';
import {
  type CharacterVoteCardData,
  type ComputedMeetingVoteResult,
  type LegalValidityVerdict,
} from './legalChecks';

export interface VotingProps {
  resolutionTitle: string;
  result: ComputedMeetingVoteResult;
  /** Optional unit string for weighted values (e.g., "%" or "Rs Cr"). */
  weightUnitLabel?: string;
  className?: string;
}

const VOTE_BADGE_STYLES: Record<
  CharacterVoteCardData['voteDisplay'],
  { box: string; text: string; icon: React.ReactNode }
> = {
  Yes: {
    box: 'bg-emerald-50 border-emerald-300',
    text: 'text-[#047857]',
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />,
  },
  No: {
    box: 'bg-red-50 border-red-300',
    text: 'text-[#B91C1C]',
    icon: <XCircle className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />,
  },
  Abstain: {
    box: 'bg-slate-100 border-slate-300',
    text: 'text-slate-700',
    icon: <MinusCircle className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />,
  },
};

const VALIDITY_THEME: Record<
  LegalValidityVerdict,
  {
    container: string;
    label: string;
    titleColor: string;
    icon: React.ReactNode;
  }
> = {
  valid: {
    container: 'bg-emerald-50/70 border-emerald-300',
    label: 'LEGAL VERDICT · VALID',
    titleColor: 'text-[#047857]',
    icon: <ShieldCheck className="w-5 h-5 text-[#047857] shrink-0" aria-hidden="true" />,
  },
  challengeable: {
    container: 'bg-amber-50/80 border-amber-300',
    label: 'LEGAL VERDICT · CHALLENGEABLE',
    titleColor: 'text-[#B45309]',
    icon: <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0" aria-hidden="true" />,
  },
  void: {
    container: 'bg-red-50/80 border-red-300',
    label: 'LEGAL VERDICT · VOID',
    titleColor: 'text-[#B91C1C]',
    icon: <Ban className="w-5 h-5 text-[#B91C1C] shrink-0" aria-hidden="true" />,
  },
};

export const Voting: React.FC<VotingProps> = ({
  resolutionTitle,
  result,
  weightUnitLabel = 'wt',
  className = '',
}) => {
  const validityTheme = VALIDITY_THEME[result.legalValidity.verdict];

  return (
    <section
      aria-label={`Voting Tally & Legal Verdict: ${resolutionTitle}`}
      className={`space-y-6 ${className}`}
    >
      {/* 1. PASS / FAIL BANNER */}
      <div
        role="status"
        className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
          result.passed
            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
            : 'bg-red-50 border-red-300 text-red-950'
        }`}
      >
        <div className="flex items-start gap-3">
          {result.passed ? (
            <CheckCircle2
              className="w-6 h-6 text-[#047857] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <XCircle
              className="w-6 h-6 text-[#B91C1C] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span
                className={`font-bold ${
                  result.passed ? 'text-[#047857]' : 'text-[#B91C1C]'
                }`}
              >
                {result.passed ? 'RESOLUTION PASSED' : 'RESOLUTION FAILED'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-700">{result.ruleLabel}</span>
            </div>
            <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#0F2942]">
              {resolutionTitle}
            </h3>
            <p className="text-xs font-mono text-slate-600">
              Basis: {result.statutoryReference}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-baseline sm:items-end justify-between gap-1 font-mono tabular-nums shrink-0 border-t sm:border-t-0 border-slate-200/70 pt-2 sm:pt-0">
          <span className="text-[11px] text-slate-600">Approval (Weight / Count)</span>
          <span className="text-lg font-bold text-[#0F2942]">
            {result.yesWeightPct.toFixed(1)}% / {result.yesCountPct.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* 2. LEGAL VALIDITY VERDICT (VALID / VOID / CHALLENGEABLE) */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${validityTheme.container}`}
      >
        <div className="flex items-start gap-3">
          {validityTheme.icon}
          <div className="space-y-1 min-w-0">
            <p className={`text-xs font-mono font-bold ${validityTheme.titleColor}`}>
              {validityTheme.label}
            </p>
            <h4 className="text-base font-semibold text-[#0F2942]">
              {result.legalValidity.headline}
            </h4>
          </div>
        </div>

        <ul className="space-y-1.5 pl-8 text-sm text-slate-800 list-disc">
          {result.legalValidity.reasons.map((reason, idx) => (
            <li key={idx} className="leading-relaxed">
              {reason}
            </li>
          ))}
        </ul>

        <div className="pl-8 pt-1 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-600">
          <Scale className="w-3.5 h-3.5 text-[#0F2942] shrink-0" aria-hidden="true" />
          <span>{result.legalValidity.statutoryBasis.join(' · ')}</span>
        </div>
      </div>

      {/* 3. VOTE CARDS PER CHARACTER (YES / NO / ABSTAIN + ONE-LINE REASON) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942]">
            Individual Member Votes ({result.voteCards.length})
          </h4>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            Yes {result.yesCount} · No {result.noCount} · Abstain {result.abstainCount}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {result.voteCards.map((card) => {
            const badge = VOTE_BADGE_STYLES[card.voteDisplay];
            return (
              <article
                key={card.characterId}
                className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Silhouette
                      variant={card.variant ?? 'default'}
                      tone={card.tone ?? 'navy'}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F2942] truncate">
                        {card.name}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 truncate">
                        {card.role}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-xs font-mono font-semibold shrink-0 ${badge.box} ${badge.text}`}
                  >
                    {badge.icon}
                    <span>{card.voteDisplay}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-700 leading-snug line-clamp-2 border-t border-slate-100 pt-2">
                  {card.reason}
                </p>

                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 tabular-nums">
                  <span className="truncate">{card.holdingLabel}</span>
                  <span className="shrink-0 font-semibold text-[#0F2942]">
                    {card.weightApplied} {weightUnitLabel}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 4. TALLY TABLE & RULE THRESHOLD CHECKS */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 sm:px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-editorial text-base font-semibold text-[#0F2942]">
            Statutory Vote Tally &amp; Threshold Verification
          </h4>
          <span className="text-xs font-mono text-slate-500">
            Thresholds marked VERIFY
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-mono text-slate-600">
                <th className="py-2.5 px-4 font-semibold">Vote Option</th>
                <th className="py-2.5 px-3 font-semibold text-right">Headcount</th>
                <th className="py-2.5 px-3 font-semibold text-right">Count %</th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  Weight ({weightUnitLabel})
                </th>
                <th className="py-2.5 px-4 font-semibold text-right">Weight %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums font-mono">
              <tr>
                <td className="py-2.5 px-4 font-sans font-semibold text-[#047857]">
                  Yes (In Favour)
                </td>
                <td className="py-2.5 px-3 text-right">{result.yesCount}</td>
                <td className="py-2.5 px-3 text-right">
                  {result.yesCountPct.toFixed(2)}%
                </td>
                <td className="py-2.5 px-3 text-right">
                  {result.yesWeight.toFixed(2)}
                </td>
                <td className="py-2.5 px-4 text-right font-semibold text-[#047857]">
                  {result.yesWeightPct.toFixed(2)}%
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-sans font-semibold text-[#B91C1C]">
                  No (Against)
                </td>
                <td className="py-2.5 px-3 text-right">{result.noCount}</td>
                <td className="py-2.5 px-3 text-right">
                  {result.noCountPct.toFixed(2)}%
                </td>
                <td className="py-2.5 px-3 text-right">
                  {result.noWeight.toFixed(2)}
                </td>
                <td className="py-2.5 px-4 text-right font-semibold text-[#B91C1C]">
                  {result.noWeightPct.toFixed(2)}%
                </td>
              </tr>
              <tr className="text-slate-600">
                <td className="py-2.5 px-4 font-sans font-medium">Abstain</td>
                <td className="py-2.5 px-3 text-right">{result.abstainCount}</td>
                <td className="py-2.5 px-3 text-right">—</td>
                <td className="py-2.5 px-3 text-right">
                  {result.abstainWeight.toFixed(2)}
                </td>
                <td className="py-2.5 px-4 text-right">—</td>
              </tr>
              <tr className="bg-slate-50 font-semibold text-[#0F2942]">
                <td className="py-2.5 px-4 font-sans">
                  Rule Denominator / Total Present ({result.totalAttendees})
                </td>
                <td className="py-2.5 px-3 text-right">
                  {result.denominatorCount}
                </td>
                <td className="py-2.5 px-3 text-right">100.00%</td>
                <td className="py-2.5 px-3 text-right">
                  {result.denominatorWeight.toFixed(2)}
                </td>
                <td className="py-2.5 px-4 text-right">100.00%</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Threshold Rule Checks */}
        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {result.checks.map((chk) => (
            <div
              key={chk.id}
              className="px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs"
            >
              <div className="space-y-0.5">
                <p className="font-semibold text-[#0F2942]">
                  {chk.criterionLabel}
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  Required: {chk.requiredLabel}
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums">
                <span className="text-slate-700">{chk.actualLabel}</span>
                {chk.passed ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Met</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Missed</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Voting;
