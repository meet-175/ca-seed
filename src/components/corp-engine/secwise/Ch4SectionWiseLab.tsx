import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import {
  CH4_SECTION_CATALOGUE,
  CH4_SECWISE_TOTAL_CORE_DECISIONS,
  SECWISE_LAW_REFERENCES,
  SECWISE_VERIFY_ITEMS,
  getSecWiseModule,
  type SecWiseHandoffArtifact,
  type SecWiseRoleAttempt,
  type SecWiseStorageState,
} from '../../../data/corp/secwise';
import {
  getSecWiseModuleState,
  loadSecWiseState,
  recordSecWiseBmCompletion,
  recordSecWiseCmCompletion,
} from './SecWiseStore';
import { SectionWiseWorkbench } from './SectionWiseWorkbench';

export interface Ch4SectionWiseLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch4SectionWiseLab: React.FC<Ch4SectionWiseLabProps> = ({
  initialModuleId,
  onExit,
}) => {
  const [store, setStore] = useState<SecWiseStorageState>(() => loadSecWiseState());
  const [activeModuleId, setActiveModuleId] = useState<string | null>(initialModuleId ?? null);
  const [showLawDrawer, setShowLawDrawer] = useState(false);

  const activeModule = useMemo(
    () => (activeModuleId ? getSecWiseModule(activeModuleId) ?? null : null),
    [activeModuleId]
  );

  const handleSaveCm = (
    moduleId: string,
    attempt: SecWiseRoleAttempt,
    artifact: SecWiseHandoffArtifact
  ) => {
    setStore((prev) => recordSecWiseCmCompletion(prev, { moduleId, attempt, artifact }));
  };

  const handleSaveBm = (moduleId: string, attempt: SecWiseRoleAttempt) => {
    setStore((prev) => recordSecWiseBmCompletion(prev, { moduleId, attempt }));
  };

  if (activeModule) {
    return (
      <SectionWiseWorkbench
        key={activeModule.id}
        module={activeModule}
        moduleState={getSecWiseModuleState(store, activeModule.id)}
        onSaveCm={handleSaveCm}
        onSaveBm={handleSaveBm}
        onBack={() => setActiveModuleId(null)}
      />
    );
  }

  const cmDone = CH4_SECTION_CATALOGUE.filter((e) =>
    Boolean(getSecWiseModuleState(store, e.id).cm)
  ).length;
  const bmDone = CH4_SECTION_CATALOGUE.filter((e) =>
    Boolean(getSecWiseModuleState(store, e.id).bm)
  ).length;

  return (
    <div className="space-y-6">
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
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Chapter IV Remaining · {CH4_SECTION_CATALOGUE.length} Section Modules · {CH4_SECWISE_TOTAL_CORE_DECISIONS} Core Decisions · Dual-Role CM + BM
            </span>
          </p>
          <h2 className="text-2xl font-semibold text-white">
            Ch IV — Share Capital (Section-Wise)
          </h2>
          <p className="text-xs leading-relaxed text-slate-300">
            Separate dual-role workbenches for Sec 46, 47, 61, 62(1)(b), 62(1)(c), 64, and 72. Select your role inside each section module; all modules are teaching-only with zero Aarav ledger mutations.
          </p>
          <p className="pt-1 font-mono text-xs text-sky-300" data-testid="secwise-progress">
            Completed: {cmDone} of {CH4_SECTION_CATALOGUE.length} CM | {bmDone} of {CH4_SECTION_CATALOGUE.length} BM
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowLawDrawer((v) => !v)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#0F1829] px-3.5 text-xs font-medium text-amber-200 hover:border-amber-300 cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Section-Wise Law Index ({SECWISE_VERIFY_ITEMS.length} VERIFY)</span>
        </button>
      </div>

      {/* Law Index Drawer */}
      {showLawDrawer && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              Ch IV Section-Wise Legal References ({SECWISE_VERIFY_ITEMS.length} VERIFY)
            </h3>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SECWISE_VERIFY_ITEMS.length} items marked VERIFY</span>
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
                {SECWISE_LAW_REFERENCES.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">{ref.moduleId.toUpperCase()}</td>
                    <td className="py-2 pr-3 font-medium text-white">{ref.citation}</td>
                    <td className="py-2 pr-3 font-mono tabular-nums text-slate-300">
                      {ref.effectiveFrom}
                    </td>
                    <td className="py-2 pr-3 font-mono font-semibold text-amber-300">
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

      {/* 7 Separate Section Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {CH4_SECTION_CATALOGUE.map((entry) => {
          const mod = getSecWiseModule(entry.id);
          const st = getSecWiseModuleState(store, entry.id);
          const isCmDone = Boolean(st.cm);
          const isBmDone = Boolean(st.bm);

          return (
            <div
              key={entry.id}
              data-testid={`secwise-card-${entry.id}`}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="font-semibold text-[#E7C878]">
                    {entry.section} · {entry.role}
                  </span>
                  {isCmDone && isBmDone ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Done</span>
                    </span>
                  ) : isCmDone ? (
                    <span className="font-semibold text-sky-300">CM Done</span>
                  ) : (
                    <span className="text-slate-400">eff. {entry.effectiveFrom}</span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white leading-snug">{entry.title}</h3>
                <p className="font-mono text-[10px] text-slate-400">
                  {mod ? `${mod.cmPath.decisions.length} CM + ${mod.bmPath.decisions.length} BM decisions` : 'Dual-role'}
                  {' · '}Teaching-only
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveModuleId(entry.id)}
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#D4A448] px-3 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
              >
                <span>Open {entry.section}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
