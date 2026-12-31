import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import type {
  SecWiseCatalogueEntry,
  SecWiseHandoffArtifact,
  SecWiseLawReference,
  SecWiseModule,
  SecWiseRoleAttempt,
  SecWiseStorageState,
} from '../../../data/corp/secwise/types';
import {
  getSecWiseModuleState,
  loadSecWiseState,
  recordSecWiseBmCompletion,
  recordSecWiseCmCompletion,
} from './SecWiseStore';
import { SectionWiseWorkbench } from './SectionWiseWorkbench';

export interface GenericSectionWiseLabProps {
  title: string;
  eyebrow: string;
  description: string;
  lawDrawerTitle: string;
  backLabel: string;
  storageKey: string;
  catalogue: SecWiseCatalogueEntry[];
  getModule: (id: string) => SecWiseModule | undefined;
  lawReferences: SecWiseLawReference[];
  verifyItems: SecWiseLawReference[];
  initialModuleId?: string;
  complianceRoleLabel?: string;
  complianceRoleShort?: string;
  boardRoleLabel?: string;
  boardRoleShort?: string;
  teachingBanner?: string;
  cmRubricLabels?: readonly string[];
  bmRubricLabels?: readonly string[];
  enableChapterFilter?: boolean;
  onExit: () => void;
}

export const GenericSectionWiseLab: React.FC<GenericSectionWiseLabProps> = ({
  title,
  eyebrow,
  description,
  lawDrawerTitle,
  backLabel,
  storageKey,
  catalogue,
  getModule,
  lawReferences,
  verifyItems,
  initialModuleId,
  complianceRoleLabel = 'Compliance Manager',
  complianceRoleShort = 'CM',
  boardRoleLabel = 'Board Member',
  boardRoleShort = 'BM',
  teachingBanner,
  cmRubricLabels,
  bmRubricLabels,
  enableChapterFilter = false,
  onExit,
}) => {
  const [store, setStore] = useState<SecWiseStorageState>(() => loadSecWiseState(storageKey));
  const [activeModuleId, setActiveModuleId] = useState<string | null>(initialModuleId ?? null);
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');

  const chapters = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const entry of catalogue) {
      if (!seen.has(entry.chapter)) {
        seen.add(entry.chapter);
        list.push(entry.chapter);
      }
    }
    return list;
  }, [catalogue]);

  const visibleCatalogue = useMemo(
    () =>
      selectedChapter === 'ALL'
        ? catalogue
        : catalogue.filter((e) => e.chapter === selectedChapter),
    [catalogue, selectedChapter]
  );

  const activeModule = useMemo(
    () => (activeModuleId ? getModule(activeModuleId) ?? null : null),
    [activeModuleId, getModule]
  );

  const handleSaveCm = (
    moduleId: string,
    attempt: SecWiseRoleAttempt,
    artifact: SecWiseHandoffArtifact
  ) => {
    setStore((prev) =>
      recordSecWiseCmCompletion(prev, { moduleId, attempt, artifact }, storageKey)
    );
  };

  const handleSaveBm = (moduleId: string, attempt: SecWiseRoleAttempt) => {
    setStore((prev) => recordSecWiseBmCompletion(prev, { moduleId, attempt }, storageKey));
  };

  if (activeModule) {
    return (
      <SectionWiseWorkbench
        key={activeModule.id}
        module={activeModule}
        moduleState={getSecWiseModuleState(store, activeModule.id)}
        backLabel={backLabel}
        complianceRoleLabel={complianceRoleLabel}
        complianceRoleShort={complianceRoleShort}
        boardRoleLabel={boardRoleLabel}
        boardRoleShort={boardRoleShort}
        teachingBanner={teachingBanner}
        cmRubricLabels={cmRubricLabels}
        bmRubricLabels={bmRubricLabels}
        onSaveCm={handleSaveCm}
        onSaveBm={handleSaveBm}
        onBack={() => setActiveModuleId(null)}
      />
    );
  }

  const cmDone = catalogue.filter((e) => Boolean(getSecWiseModuleState(store, e.id).cm)).length;
  const bmDone = catalogue.filter((e) => Boolean(getSecWiseModuleState(store, e.id).bm)).length;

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
            <span>{eyebrow}</span>
          </p>
          <h2 className="text-2xl font-semibold text-white">{title}</h2>
          <p className="text-xs leading-relaxed text-slate-300">{description}</p>
          <p className="pt-1 font-mono text-xs text-sky-300" data-testid="secwise-progress">
            Completed: {cmDone} of {catalogue.length} {complianceRoleShort} | {bmDone} of{' '}
            {catalogue.length} {boardRoleShort}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowLawDrawer((v) => !v)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#0F1829] px-3.5 text-xs font-medium text-amber-200 hover:border-amber-300 cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Law Index ({verifyItems.length} VERIFY)</span>
        </button>
      </div>

      {/* Optional Chapter Filter */}
      {enableChapterFilter && chapters.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter modules by chapter"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedChapter('ALL')}
            className={`rounded-md px-3 py-1.5 font-mono text-xs cursor-pointer transition-colors ${
              selectedChapter === 'ALL'
                ? 'bg-[#D4A448] text-[#090F1D] font-semibold'
                : 'border border-[#22314B] bg-[#0F1829] text-slate-300 hover:text-white'
            }`}
          >
            All ({catalogue.length})
          </button>
          {chapters.map((ch) => {
            const count = catalogue.filter((e) => e.chapter === ch).length;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => setSelectedChapter(ch)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs cursor-pointer transition-colors ${
                  selectedChapter === ch
                    ? 'bg-[#D4A448] text-[#090F1D] font-semibold'
                    : 'border border-[#22314B] bg-[#0F1829] text-slate-300 hover:text-white'
                }`}
              >
                Ch. {ch} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Law Index Drawer */}
      {showLawDrawer && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">{lawDrawerTitle}</h3>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{verifyItems.length} items marked VERIFY</span>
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
                {lawReferences.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">
                      {ref.moduleId.toUpperCase()}
                    </td>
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

      {/* Module Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {visibleCatalogue.map((entry) => {
          const mod = getModule(entry.id);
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
                    <span className="font-semibold text-sky-300">{complianceRoleShort} Done</span>
                  ) : (
                    <span className="text-slate-400">Ch. {entry.chapter}</span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white leading-snug">{entry.title}</h3>
                <p className="font-mono text-[10px] text-slate-400">
                  {mod
                    ? `${mod.cmPath.decisions.length} ${complianceRoleShort} + ${mod.bmPath.decisions.length} ${boardRoleShort} decisions`
                    : 'Dual-role'}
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
