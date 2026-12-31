import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Database,
  FileSpreadsheet,
  ShieldCheck,
} from 'lucide-react';
import type { CompanyLedger, LedgerMutation } from '../../../types/corp/companyLedger';
import {
  CH9_CH10_LAW_REFERENCES,
  CH9_CH10_VERIFY_ITEMS,
} from '../../../data/corp/lawReferences.ch9ch10';
import { CH9_SCENARIOS, CH9_TOTAL_DECISIONS } from '../../../data/corp/ch9Accounts';
import { CH10_SCENARIOS, CH10_TOTAL_DECISIONS } from '../../../data/corp/ch10Audit';
import { CORP_DIFFICULTY_PROFILE } from '../../../data/corp/difficultyConfig';
import { useCorpRole } from '../RoleContext';
import { LedgerInspector } from '../LedgerInspector';
import { AccountsGapsWorkbench } from './AccountsGapsWorkbench';
import { AuditGapsWorkbench } from './AuditGapsWorkbench';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../../data/corp/dualRole/types';
import {
  CH9CH10_DUAL_ROLE_SPECS,
  CH9CH10_DUAL_ROLE_STORAGE_KEY,
} from '../../../data/corp/dualRole/ch9ch10DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from '../dualRole/DualRoleLabBanner';

export interface Ch9Ch10LabProps {
  ledger: CompanyLedger;
  initialTab?: 'ch9' | 'ch10';
  initialScenarioId?: string;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onOpenFilingDesk?: (formId?: string) => void;
  onExit: () => void;
}

export const Ch9Ch10Lab: React.FC<Ch9Ch10LabProps> = ({
  ledger,
  initialTab = 'ch9',
  initialScenarioId,
  onCommitMutations,
  onOpenFilingDesk,
  onExit,
}) => {
  const { currentRole } = useCorpRole();
  const [activeTab, setActiveTab] = useState<'ch9' | 'ch10'>(initialTab);
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(CH9CH10_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(currentRole ?? 'CM');
  const [selectedSpecId, setSelectedSpecId] = useState<string>(
    initialScenarioId && CH9CH10_DUAL_ROLE_SPECS.some((s) => s.scenarioId === initialScenarioId)
      ? initialScenarioId
      : initialTab === 'ch10'
        ? 'ch9ch10-aa5-removal'
        : 'ch9ch10-aa1-books'
  );

  const role = activeRole;
  const verifyCount = CH9_CH10_VERIFY_ITEMS.length;
  const tabSpecs = CH9CH10_DUAL_ROLE_SPECS.filter((s) =>
    activeTab === 'ch9'
      ? ['AA1', 'AA2', 'AA3', 'AA4'].includes(s.code)
      : ['AA5', 'AA6', 'AA7', 'AA8'].includes(s.code)
  );
  const activeSpec =
    tabSpecs.find((s) => s.scenarioId === selectedSpecId) ?? tabSpecs[0];
  const progress = countDualRoleProgress(
    dualRoleState,
    CH9CH10_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(CH9CH10_DUAL_ROLE_STORAGE_KEY, updated);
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
      persistLabDualRoleState(CH9CH10_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(CH9CH10_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSelectTab = (tab: 'ch9' | 'ch10') => {
    setActiveTab(tab);
    const nextFirst = CH9CH10_DUAL_ROLE_SPECS.find((s) =>
      tab === 'ch9' ? s.code === 'AA1' : s.code === 'AA5'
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
            Chapters IX &amp; X · Accounts &amp; Audit Gaps (Highest Weightage)
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Ch IX &amp; X — Accounts &amp; Audit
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
            <span>Ch. IX &amp; X Law Index ({verifyCount} VERIFY)</span>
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
        labTitle="Ch IX & X"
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
              Chapter IX &amp; X Legal Reference Index (Sec. 128–138 &amp; 140–148)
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
                {CH9_CH10_LAW_REFERENCES.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">
                      {ref.chapter} · {ref.scenarioCode}
                    </td>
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

      {/* 2 Tabs: Ch IX / Ch X */}
      <div
        role="tablist"
        aria-label="Chapter IX and X workbenches"
        className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#22314B] bg-[#0B1220] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ch9'}
          onClick={() => handleSelectTab('ch9')}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'ch9'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Ch IX — Accounts ({CH9_SCENARIOS.length} scenarios · {CH9_TOTAL_DECISIONS} decisions)
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ch10'}
          onClick={() => handleSelectTab('ch10')}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'ch10'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Ch X — Audit ({CH10_SCENARIOS.length} scenarios · {CH10_TOTAL_DECISIONS} decisions)
          </span>
        </button>
      </div>

      {activeRole === 'CM' ? (
        <div className="space-y-6">
          {activeTab === 'ch9' ? (
            <AccountsGapsWorkbench
              ledger={ledger}
              role={role}
              initialScenarioId={initialTab === 'ch9' ? initialScenarioId : undefined}
              onCommitMutations={onCommitMutations}
            />
          ) : (
            <AuditGapsWorkbench
              ledger={ledger}
              role={role}
              initialScenarioId={initialTab === 'ch10' ? initialScenarioId : undefined}
              onCommitMutations={onCommitMutations}
              onOpenFilingDesk={onOpenFilingDesk}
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
