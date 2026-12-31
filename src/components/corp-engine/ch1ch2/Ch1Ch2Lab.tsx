import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Building2,
  Database,
  Scale,
} from 'lucide-react';
import type { CompanyLedger, LedgerMutation } from '../../../types/corp/companyLedger';
import {
  CH1_CH2_LAW_REFERENCES,
  CH1_CH2_VERIFY_ITEMS,
} from '../../../data/corp/lawReferences.ch1ch2';
import { CH1_SCENARIOS, CH1_TOTAL_DECISIONS } from '../../../data/corp/ch1EntityTypes';
import { CH2_SCENARIOS, CH2_TOTAL_DECISIONS } from '../../../data/corp/ch2IncorporationGaps';
import { CORP_DIFFICULTY_PROFILE } from '../../../data/corp/difficultyConfig';
import { useCorpRole } from '../RoleContext';
import { LedgerInspector } from '../LedgerInspector';
import { EntityTypesWorkbench } from './EntityTypesWorkbench';
import { IncorporationGapsWorkbench } from './IncorporationGapsWorkbench';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../../data/corp/dualRole/types';
import {
  CH1CH2_DUAL_ROLE_SPECS,
  CH1CH2_DUAL_ROLE_STORAGE_KEY,
} from '../../../data/corp/dualRole/ch1ch2DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from '../dualRole/DualRoleLabBanner';

export interface Ch1Ch2LabProps {
  ledger: CompanyLedger;
  initialTab?: 'ch1' | 'ch2';
  initialScenarioId?: string;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onExit: () => void;
}

export const Ch1Ch2Lab: React.FC<Ch1Ch2LabProps> = ({
  ledger,
  initialTab = 'ch1',
  initialScenarioId,
  onCommitMutations,
  onExit,
}) => {
  const { currentRole } = useCorpRole();
  const [activeTab, setActiveTab] = useState<'ch1' | 'ch2'>(initialTab);
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(CH1CH2_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(currentRole ?? 'CM');
  const [selectedSpecId, setSelectedSpecId] = useState<string>(
    initialScenarioId && CH1CH2_DUAL_ROLE_SPECS.some((s) => s.scenarioId === initialScenarioId)
      ? initialScenarioId
      : initialTab === 'ch2'
        ? 'ch2-2a-sec8'
        : 'ch1-1a-entity-triage'
  );

  const role = activeRole;
  const verifyCount = CH1_CH2_VERIFY_ITEMS.length;
  const tabSpecs = CH1CH2_DUAL_ROLE_SPECS.filter((s) =>
    activeTab === 'ch1' ? s.scenarioId.startsWith('ch1-') : s.scenarioId.startsWith('ch2-')
  );
  const activeSpec =
    tabSpecs.find((s) => s.scenarioId === selectedSpecId) ?? tabSpecs[0];
  const progress = countDualRoleProgress(
    dualRoleState,
    CH1CH2_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(CH1CH2_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveCm = (scenarioId: string, artifact: SecWiseHandoffArtifact) => {
    const attempt: SecWiseRoleAttempt = {
      score: 100,
      rubrics: [20, 20, 20, 20, 20],
      decisions: [scenarioId],
      completedAt: new Date().toISOString(),
    };
    setDualRoleState((prev) => {
      const updated = recordLabCmCompletion(prev, scenarioId, attempt, artifact);
      persistLabDualRoleState(CH1CH2_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(CH1CH2_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSelectTab = (tab: 'ch1' | 'ch2') => {
    setActiveTab(tab);
    const nextFirst = CH1CH2_DUAL_ROLE_SPECS.find((s) =>
      tab === 'ch1' ? s.scenarioId.startsWith('ch1-') : s.scenarioId.startsWith('ch2-')
    );
    if (nextFirst) setSelectedSpecId(nextFirst.scenarioId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div>
          <button
            type="button"
            onClick={onExit}
            className="mb-2 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Corporate Affairs Home</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            Chapters I &amp; II · Preliminary &amp; Incorporation Gaps
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Ch I &amp; II — Entity Types &amp; Incorporation
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {ledger.identity.name} ({ledger.identity.type}) · Role:{' '}
            {role === 'CM' ? 'Compliance Manager' : 'Board Member'} · Standard: ≥{' '}
            {CORP_DIFFICULTY_PROFILE.passTotalThreshold}/100 total &amp; ≥{' '}
            {CORP_DIFFICULTY_PROFILE.passRubricMin}/20 per rubric
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLawDrawer((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#0F1829] px-3 text-xs font-medium text-amber-200 hover:border-amber-300 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ch. I &amp; II Law Index ({verifyCount} VERIFY)</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLedger((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0F1829] px-3 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
          >
            <Database className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{showLedger ? 'Hide Ledger' : 'Inspect Ledger'}</span>
          </button>
        </div>
      </div>

      <DualRoleLabBanner
        labTitle="Ch I & II"
        activeRole={activeRole}
        cmDone={progress.cmDone}
        bmDone={progress.bmDone}
        totalScenarios={progress.total}
        onChangeRole={handleChangeRole}
      />

      {showLedger && (
        <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
          <LedgerInspector ledger={ledger} onClose={() => setShowLedger(false)} />
        </div>
      )}

      {showLawDrawer && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              Chapter I &amp; II Legal Reference Index (Sec. 2, 8, 12, 13, 16, 19 &amp; 20)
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
                  <th className="py-2 pr-3">Chapter</th>
                  <th className="py-2 pr-3">Citation</th>
                  <th className="py-2 pr-3">Effective From</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Verification Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A263D]">
                {CH1_CH2_LAW_REFERENCES.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">{ref.chapter}</td>
                    <td className="py-2 pr-3 font-medium text-white">{ref.citation}</td>
                    <td className="py-2 pr-3 font-mono tabular-nums text-slate-300">
                      {ref.effectiveFrom}
                    </td>
                    <td className="py-2 pr-3">
                      <span
                        className={`font-mono font-semibold ${
                          ref.status === 'VERIFIED' ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {ref.status}
                      </span>
                    </td>
                    <td className="py-2 text-slate-400">{ref.sourceVerification}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2 Tabs: Ch I / Ch II */}
      <div
        role="tablist"
        aria-label="Chapter I and II workbenches"
        className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#22314B] bg-[#0B1220] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ch1'}
          onClick={() => handleSelectTab('ch1')}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'ch1'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Ch I — Entity Types ({CH1_SCENARIOS.length} scenarios · {CH1_TOTAL_DECISIONS} decisions)
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ch2'}
          onClick={() => handleSelectTab('ch2')}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'ch2'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Ch II — Incorporation Gaps ({CH2_SCENARIOS.length} scenarios · {CH2_TOTAL_DECISIONS} decisions)
          </span>
        </button>
      </div>

      {/* Active Tab Content */}
      {activeRole === 'CM' ? (
        <div className="space-y-6">
          {activeTab === 'ch1' ? (
            <EntityTypesWorkbench
              ledger={ledger}
              role={role}
              initialScenarioId={initialTab === 'ch1' ? initialScenarioId : undefined}
            />
          ) : (
            <IncorporationGapsWorkbench
              ledger={ledger}
              role={role}
              onCommitMutations={onCommitMutations}
              initialScenarioId={initialTab === 'ch2' ? initialScenarioId : undefined}
            />
          )}

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {tabSpecs.map((spec) => {
                const done = Boolean(dualRoleState.scenarios[spec.scenarioId]?.cm);
                const selected = activeSpec.scenarioId === spec.scenarioId;
                return (
                  <button
                    key={spec.scenarioId}
                    type="button"
                    onClick={() => setSelectedSpecId(spec.scenarioId)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-mono cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                        : 'border-[#22314B] bg-[#0B1220] text-slate-400 hover:text-white'
                    }`}
                  >
                    {spec.code} {done ? '✓' : ''}
                  </button>
                );
              })}
            </div>
            <DualRoleHandoffSaveBar
              spec={activeSpec}
              moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
              onSaveCm={handleSaveCm}
              onSwitchToBm={(scenarioId) => {
                setSelectedSpecId(scenarioId);
                handleChangeRole('BM');
              }}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#22314B] bg-[#0B1220] p-1.5">
            {tabSpecs.map((spec) => {
              const cmDone = Boolean(dualRoleState.scenarios[spec.scenarioId]?.cm);
              const bmDone = Boolean(dualRoleState.scenarios[spec.scenarioId]?.bm);
              const selected = activeSpec.scenarioId === spec.scenarioId;
              return (
                <button
                  key={spec.scenarioId}
                  type="button"
                  onClick={() => setSelectedSpecId(spec.scenarioId)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#38BDF8] text-[#082F49]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{spec.code}</span>
                  <span className="font-mono text-[10px] opacity-80">
                    {cmDone ? 'CM✓' : 'CM·'}/{bmDone ? 'BM✓' : 'BM·'}
                  </span>
                </button>
              );
            })}
          </div>
          <DualRoleBmPanel
            key={activeSpec.scenarioId}
            spec={activeSpec}
            moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
            onSaveBm={handleSaveBm}
            onSwitchToCm={() => handleChangeRole('CM')}
          />
        </div>
      )}
    </div>
  );
};
