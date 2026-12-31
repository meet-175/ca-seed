import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Database,
  Layers,
} from 'lucide-react';
import type { CompanyLedger, LedgerMutation } from '../../../types/corp/companyLedger';
import {
  CH5TO8_LAW_REFERENCES,
  CH5TO8_VERIFY_ITEMS,
  getCh5to8LawRefById,
} from '../../../data/corp/lawReferences.ch5to8';
import {
  CH5TO8_SCENARIOS,
  CH5TO8_TOTAL_DECISIONS,
} from '../../../data/corp/ch5to8Gaps';
import { CORP_DIFFICULTY_PROFILE } from '../../../data/corp/difficultyConfig';
import { useCorpRole } from '../RoleContext';
import { LedgerInspector } from '../LedgerInspector';
import { DepositsEligiblePublicWorkbench } from './DepositsEligiblePublicWorkbench';
import { ChargesRegisterWorkbench } from './ChargesRegisterWorkbench';
import { RegistersBeneficialWorkbench } from './RegistersBeneficialWorkbench';
import { SboWorkbench } from './SboWorkbench';
import { AnnualReturnWorkbench } from './AnnualReturnWorkbench';
import { DividendRule3Workbench } from './DividendRule3Workbench';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../../data/corp/dualRole/types';
import {
  CH5TO8_DUAL_ROLE_SPECS,
  CH5TO8_DUAL_ROLE_STORAGE_KEY,
} from '../../../data/corp/dualRole/ch5to8DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from '../dualRole/DualRoleLabBanner';

export type Ch5to8TabId = 'hub' | 'CV1' | 'CV2' | 'CV3' | 'CV4' | 'CV5' | 'CV6';

export interface Ch5to8LabProps {
  ledger: CompanyLedger;
  initialTab?: Ch5to8TabId;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onExit: () => void;
}

export const Ch5to8Lab: React.FC<Ch5to8LabProps> = ({
  ledger,
  initialTab = 'hub',
  onCommitMutations,
  onExit,
}) => {
  const { currentRole } = useCorpRole();
  const [activeTab, setActiveTab] = useState<Ch5to8TabId>(initialTab);
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(CH5TO8_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(currentRole ?? 'CM');

  const role = activeRole;
  const verifyCount = CH5TO8_VERIFY_ITEMS.length;
  const activeSpec =
    CH5TO8_DUAL_ROLE_SPECS.find((s) => s.code === activeTab) ?? CH5TO8_DUAL_ROLE_SPECS[0];
  const progress = countDualRoleProgress(
    dualRoleState,
    CH5TO8_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(CH5TO8_DUAL_ROLE_STORAGE_KEY, updated);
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
      persistLabDualRoleState(CH5TO8_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(CH5TO8_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const renderActiveWorkbench = () => {
    switch (activeTab) {
      case 'CV1':
        return <DepositsEligiblePublicWorkbench ledger={ledger} role={role} onCommitMutations={onCommitMutations} />;
      case 'CV2':
        return <ChargesRegisterWorkbench ledger={ledger} role={role} onCommitMutations={onCommitMutations} />;
      case 'CV3':
        return <RegistersBeneficialWorkbench ledger={ledger} role={role} onCommitMutations={onCommitMutations} />;
      case 'CV4':
        return <SboWorkbench ledger={ledger} role={role} onCommitMutations={onCommitMutations} />;
      case 'CV5':
        return <AnnualReturnWorkbench ledger={ledger} role={role} onCommitMutations={onCommitMutations} />;
      case 'CV6':
        return <DividendRule3Workbench ledger={ledger} role={role} onCommitMutations={onCommitMutations} />;
      default:
        return (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CH5TO8_SCENARIOS.map((sc) => {
              const scVerifyCount = sc.lawRefIds
                .map((id) => getCh5to8LawRefById(id))
                .filter((r) => r?.status === 'VERIFY').length;
              return (
                <div
                  key={sc.id}
                  className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-semibold text-[#E7C878]">
                        {sc.code} · {sc.decisions.length} Decisions
                      </span>
                      <span className="text-slate-400">{sc.estimatedMinutes} min</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{sc.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-300">{sc.subtitle}</p>
                    <p className="font-mono text-[10px] text-sky-300">{sc.mutationSummary}</p>
                    {scVerifyCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded border border-amber-400/50 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {scVerifyCount} VERIFY {scVerifyCount === 1 ? 'item' : 'items'}
                        </span>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab(sc.code)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors cursor-pointer"
                  >
                    <span>Start {sc.code}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        );
    }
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
            Chapters V–VIII · Deposits, Charges, Registers, SBO, Annual Return &amp; Dividend
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Ch V–VIII — Deposits, Charges, Registers, SBO, Annual Return, Dividend
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {ledger.identity.name} ({ledger.identity.type}) · {CH5TO8_SCENARIOS.length} workbenches ·{' '}
            {CH5TO8_TOTAL_DECISIONS} decisions · Role:{' '}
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
            <span>Ch. V–VIII Law Index ({verifyCount} VERIFY)</span>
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
        labTitle="Ch V–VIII"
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
              Chapters V–VIII Legal Reference Index (Sec. 76, 85, 87, 88, 89, 90, 92, 121, Rule 3 &amp; 124)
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
                {CH5TO8_LAW_REFERENCES.map((ref) => (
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

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Chapter V–VIII gap workbenches"
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#22314B] bg-[#0B1220] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'hub'}
          onClick={() => setActiveTab('hub')}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'hub'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All ({CH5TO8_SCENARIOS.length})</span>
        </button>
        {CH5TO8_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={activeTab === sc.code}
            onClick={() => setActiveTab(sc.code)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === sc.code
                ? 'bg-[#D4A448] text-[#090F1D]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>{sc.code}</span>
          </button>
        ))}
      </div>

      {activeRole === 'CM' ? (
        <div className="space-y-6">
          {renderActiveWorkbench()}
          <DualRoleHandoffSaveBar
            spec={activeSpec}
            moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
            onSaveCm={handleSaveCm}
            onSwitchToBm={(scenarioId) => {
              const target = CH5TO8_DUAL_ROLE_SPECS.find((s) => s.scenarioId === scenarioId);
              if (target) setActiveTab(target.code as Ch5to8TabId);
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
