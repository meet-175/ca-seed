import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Database,
  Layers,
} from 'lucide-react';
import type { CompanyLedger, LedgerMutation } from '../../../types/corp/companyLedger';
import {
  CH4_LAW_REFERENCES,
  CH4_VERIFY_ITEMS,
} from '../../../data/corp/lawReferences.ch4';
import {
  CH4_SCENARIOS,
  CH4_TOTAL_DECISIONS,
} from '../../../data/corp/ch4ShareCapital';
import { CORP_DIFFICULTY_PROFILE } from '../../../data/corp/difficultyConfig';
import { useCorpRole } from '../RoleContext';
import { LedgerInspector } from '../LedgerInspector';
import { ShareCapitalGapsWorkbench } from './ShareCapitalGapsWorkbench';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../../data/corp/dualRole/types';
import {
  CH4_DUAL_ROLE_SPECS,
  CH4_DUAL_ROLE_STORAGE_KEY,
} from '../../../data/corp/dualRole/ch4DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from '../dualRole/DualRoleLabBanner';

export interface Ch4LabProps {
  ledger: CompanyLedger;
  initialScenarioId?: string;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onExit: () => void;
}

export const Ch4Lab: React.FC<Ch4LabProps> = ({
  ledger,
  initialScenarioId,
  onCommitMutations,
  onExit,
}) => {
  const { currentRole } = useCorpRole();
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(CH4_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(currentRole ?? 'CM');

  const role = activeRole;
  const verifyCount = CH4_VERIFY_ITEMS.length;
  const activeSpec =
    CH4_DUAL_ROLE_SPECS.find((s) => s.scenarioId === selectedScenarioId) ??
    CH4_DUAL_ROLE_SPECS[0];
  const progress = countDualRoleProgress(
    dualRoleState,
    CH4_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(CH4_DUAL_ROLE_STORAGE_KEY, updated);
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
      persistLabDualRoleState(CH4_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(CH4_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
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
            Chapter IV · Share Capital &amp; Debentures Gaps
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Ch IV — Share Capital Gaps
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {ledger.identity.name} ({ledger.identity.type}) · {CH4_SCENARIOS.length} workbenches ·{' '}
            {CH4_TOTAL_DECISIONS} decisions · Role:{' '}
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
            <span>Ch. IV Law Index ({verifyCount} VERIFY)</span>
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
        labTitle="Ch IV — Share Capital"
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
              Chapter IV Legal Reference Index (Sec. 43, 52, 53, 55, 56–59, 66 &amp; 67)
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
                  <th className="py-2 pr-3">Scenario</th>
                  <th className="py-2 pr-3">Citation</th>
                  <th className="py-2 pr-3">Effective From</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Verification Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A263D]">
                {CH4_LAW_REFERENCES.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">{ref.scenarioCode}</td>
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

      {/* Quick Scenario Tabs */}
      <div
        role="tablist"
        aria-label="Chapter IV share capital gap workbenches"
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#22314B] bg-[#0B1220] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedScenarioId === null}
          onClick={() => setSelectedScenarioId(null)}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
            selectedScenarioId === null
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All ({CH4_SCENARIOS.length})</span>
        </button>
        {CH4_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={selectedScenarioId === sc.id}
            onClick={() => setSelectedScenarioId(sc.id)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
              selectedScenarioId === sc.id
                ? 'bg-[#D4A448] text-[#090F1D]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>{sc.code}</span>
          </button>
        ))}
      </div>

      {/* Workbench */}
      {activeRole === 'CM' ? (
        <div className="space-y-6">
          <ShareCapitalGapsWorkbench
            ledger={ledger}
            role={role}
            initialScenarioId={selectedScenarioId ?? undefined}
            onSelectScenarioId={setSelectedScenarioId}
            onCommitMutations={onCommitMutations}
          />
          <DualRoleHandoffSaveBar
            spec={activeSpec}
            moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
            onSaveCm={handleSaveCm}
            onSwitchToBm={(scenarioId) => {
              setSelectedScenarioId(scenarioId);
              handleChangeRole('BM');
            }}
          />
        </div>
      ) : (
        <DualRoleBmPanel
          key={activeSpec.scenarioId}
          spec={activeSpec}
          moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
          onSaveBm={handleSaveBm}
          onSwitchToCm={() => handleChangeRole('CM')}
        />
      )}
    </div>
  );
};
