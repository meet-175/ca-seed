import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  PLAYABLE_PUBLIC_MODULE_IDS,
  PUBLIC_CA_INTER_EXTRAS_LAW_REFERENCES,
  PUBLIC_CH1CH2_LAW_REFERENCES,
  PUBLIC_CH1CH2_VERIFY_ITEMS,
  PUBLIC_CHAPTER_GROUPS,
  PUBLIC_PC2_TO_5_LAW_REFERENCES,
  PUBLIC_PC6_LAW_REFERENCES,
  PUBLIC_TRACK_CATALOGUE,
  getPublicSectionModule,
} from '../../../data/corp/publicTrack';
import { PublicRoleContextProvider, usePublicRole } from './PublicRoleContext';
import { PublicSectionEngine } from './PublicSectionEngine';

export interface PublicTrackLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

const PublicTrackLabInner: React.FC<PublicTrackLabProps> = ({
  initialModuleId,
  onExit,
}) => {
  const { currentRole, setRole, getModuleState } = usePublicRole();
  const [activeModuleId, setActiveModuleId] = useState<string | null>(initialModuleId ?? null);
  const [showLawDrawer, setShowLawDrawer] = useState(false);

  const activeModule = useMemo(
    () => (activeModuleId ? getPublicSectionModule(activeModuleId) ?? null : null),
    [activeModuleId]
  );

  const allLawRefs = useMemo(
    () => [
      ...PUBLIC_CH1CH2_LAW_REFERENCES,
      ...PUBLIC_CA_INTER_EXTRAS_LAW_REFERENCES,
      ...PUBLIC_PC2_TO_5_LAW_REFERENCES,
      ...PUBLIC_PC6_LAW_REFERENCES,
    ],
    []
  );
  const cmDoneCount = PLAYABLE_PUBLIC_MODULE_IDS.filter((id) => Boolean(getModuleState(id).cm)).length;
  const bmDoneCount = PLAYABLE_PUBLIC_MODULE_IDS.filter((id) => Boolean(getModuleState(id).bm)).length;
  const plannedCount = PUBLIC_TRACK_CATALOGUE.length - PLAYABLE_PUBLIC_MODULE_IDS.length;
  const verifyCount =
    PUBLIC_CH1CH2_VERIFY_ITEMS.length +
    PUBLIC_CA_INTER_EXTRAS_LAW_REFERENCES.filter((r) => r.status === 'VERIFY').length +
    PUBLIC_PC2_TO_5_LAW_REFERENCES.filter((r) => r.status === 'VERIFY').length +
    PUBLIC_PC6_LAW_REFERENCES.filter((r) => r.status === 'VERIFY').length;

  if (activeModule) {
    return (
      <PublicSectionEngine
        key={`${activeModule.id}-${currentRole}`}
        module={activeModule}
        onBack={() => setActiveModuleId(null)}
      />
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <button
            type="button"
            onClick={onExit}
            className="mb-1 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Corporate Affairs Home</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878] flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dual-Role Curriculum · {PUBLIC_TRACK_CATALOGUE.length} Modules ({PLAYABLE_PUBLIC_MODULE_IDS.length} Playable · {plannedCount} Planned)</span>
          </p>
          <h2 className="text-2xl font-semibold text-white">
            Public Company Track — Vindhya Tech Limited
          </h2>
          <p className="text-xs leading-relaxed text-slate-300">
            A listed public company (1,450 members). Every Companies Act section that applies to a public company — with CM and BM dual-role paths.
          </p>
          <p className="pt-1 font-mono text-xs text-sky-300" data-testid="public-track-progress">
            PC-1 to PC-6: {cmDoneCount} of {PLAYABLE_PUBLIC_MODULE_IDS.length} modules completed in CM role | {bmDoneCount} of {PLAYABLE_PUBLIC_MODULE_IDS.length} in BM role
          </p>
        </div>

        <div className="flex flex-col items-end gap-2.5">
          {/* Role selector top-right */}
          <div
            role="tablist"
            aria-label="Public Company Track Role"
            className="inline-flex items-center rounded-lg border border-[#22314B] bg-[#0B1220] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={currentRole === 'CM'}
              onClick={() => setRole('CM')}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                currentRole === 'CM'
                  ? 'bg-[#D4A448] text-[#090F1D]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              CM (Compliance Manager)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={currentRole === 'BM'}
              onClick={() => setRole('BM')}
              className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                currentRole === 'BM'
                  ? 'bg-[#38BDF8] text-[#082F49]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              BM (Board Member)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowLawDrawer((v) => !v)}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#0F1829] px-3 text-xs font-medium text-amber-200 hover:border-amber-300 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Law Index ({verifyCount} VERIFY)</span>
          </button>
        </div>
      </div>

      {/* Law Index Drawer */}
      {showLawDrawer && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              Public Company Track Legal References (PC-1 to PC-6)
            </h3>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{verifyCount} items marked VERIFY</span>
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#22314B] text-slate-400">
                  <th className="py-2 pr-3">Module</th>
                  <th className="py-2 pr-3">Citation</th>
                  <th className="py-2 pr-3">Effective From</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Verification Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A263D]">
                {allLawRefs.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">{ref.moduleId.toUpperCase()}</td>
                    <td className="py-2 pr-3 font-medium text-white">{ref.citation}</td>
                    <td className="py-2 pr-3 font-mono tabular-nums text-slate-300">
                      {ref.effectiveFrom}
                    </td>
                    <td
                      className={`py-2 pr-3 font-mono font-semibold ${
                        ref.status === 'VERIFY' ? 'text-amber-300' : 'text-emerald-400'
                      }`}
                    >
                      {ref.status}
                    </td>
                    <td className="py-2 text-slate-400">{ref.sourceVerification}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Chapter-Grouped 37-Card Roadmap */}
      <div className="space-y-8">
        {PUBLIC_CHAPTER_GROUPS.map((group) => {
          const cards = PUBLIC_TRACK_CATALOGUE.filter((m) => m.chapterGroupId === group.id);
          return (
            <section key={group.id} className="space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#22314B] pb-2">
                <div>
                  <h3 className="text-lg font-semibold text-white">{group.heading}</h3>
                  <p className="text-xs text-slate-400">{group.subtitle}</p>
                </div>
                {group.badgeLabel && (
                  <span
                    data-testid={`public-group-badge-${group.id}`}
                    className="inline-flex items-center rounded border border-violet-400/50 bg-violet-950/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-violet-200"
                  >
                    {group.badgeLabel}
                  </span>
                )}
                {group.plannedLabel && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#22314B] bg-[#0B1220] px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-400">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>{group.plannedLabel}</span>
                  </span>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {cards.map((card) => {
                  if (card.status === 'planned') {
                    return (
                      <div
                        key={card.id}
                        data-testid={`public-card-${card.id}`}
                        className="rounded-xl border border-[#1E293B] bg-[#0B1220]/60 p-4 flex flex-col justify-between gap-3 opacity-60"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-slate-500">
                            <span>{card.id.toUpperCase()} · {card.section}</span>
                            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </div>
                          <h4 className="text-sm font-semibold text-slate-300 leading-snug">
                            {card.title}
                          </h4>
                        </div>
                        <span className="inline-flex self-start rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                          {card.plannedBatch}
                        </span>
                      </div>
                    );
                  }

                  const st = getModuleState(card.id);
                  const cmDone = Boolean(st.cm);
                  const bmDone = Boolean(st.bm);

                  return (
                    <div
                      key={card.id}
                      data-testid={`public-card-${card.id}`}
                      className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                          <span className="font-semibold text-[#E7C878]">
                            {card.id.toUpperCase()} · {card.section}
                          </span>
                          {cmDone && bmDone ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              <span>Done</span>
                            </span>
                          ) : cmDone ? (
                            <span className="font-semibold text-sky-300">CM Done</span>
                          ) : (
                            <span className="text-slate-400">eff. {card.effectiveFrom}</span>
                          )}
                        </div>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          {card.title}
                        </h4>
                        {group.badgeLabel && (
                          <span className="inline-flex self-start rounded border border-violet-400/40 bg-violet-950/50 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-200">
                            {group.badgeLabel}
                          </span>
                        )}
                        {(cmDone || bmDone) && (
                          <p className="font-mono text-[10px] text-slate-400">
                            {cmDone ? `CM ${st.cm!.score}/100` : 'CM —'} ·{' '}
                            {bmDone ? `BM ${st.bm!.score}/100` : 'BM —'}
                          </p>
                        )}
                      </div>

                      {cmDone && bmDone ? (
                        <button
                          type="button"
                          onClick={() => setActiveModuleId(card.id)}
                          className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-950/50 cursor-pointer"
                        >
                          <span>✅ CM + BM complete — replay available</span>
                        </button>
                      ) : cmDone ? (
                        <button
                          type="button"
                          onClick={() => {
                            setRole('BM');
                            setActiveModuleId(card.id);
                          }}
                          className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#38BDF8] px-3 text-[11px] font-semibold text-[#082F49] hover:bg-[#7DD3FC] cursor-pointer"
                        >
                          <span>CM complete ✅ — Review as BM</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveModuleId(card.id)}
                          className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#D4A448] px-3 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
                        >
                          <span>{currentRole === 'BM' ? 'Play as BM' : 'Play as CM'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export const PublicTrackLab: React.FC<PublicTrackLabProps> = (props) => (
  <PublicRoleContextProvider>
    <PublicTrackLabInner {...props} />
  </PublicRoleContextProvider>
);
