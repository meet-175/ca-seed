import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Database,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import type { CompanyLedger } from '../../../types/corp/companyLedger';
import {
  CH22_LAW_REFERENCES,
  CH22_VERIFY_ITEMS,
} from '../../../data/corp/lawReferences.ch22';
import {
  CH22_COMPLIANCE_DECISIONS,
  CH22_COMPLIANCE_SCENARIOS,
  CH22_REGISTRATION_DECISIONS,
  CH22_REGISTRATION_SCENARIOS,
} from '../../../data/corp/ch22ForeignCompanies';
import { CORP_DIFFICULTY_PROFILE } from '../../../data/corp/difficultyConfig';
import { useCorpRole } from '../RoleContext';
import { LedgerInspector } from '../LedgerInspector';
import { ForeignRegistrationWorkbench } from './ForeignRegistrationWorkbench';
import { ForeignComplianceWorkbench } from './ForeignComplianceWorkbench';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../../data/corp/dualRole/types';
import {
  CH22_DUAL_ROLE_SPECS,
  CH22_DUAL_ROLE_STORAGE_KEY,
} from '../../../data/corp/dualRole/ch22DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from '../dualRole/DualRoleLabBanner';

export interface Ch22LabProps {
  ledger: CompanyLedger;
  initialTab?: 'registration' | 'compliance';
  initialScenarioId?: string;
  onExit: () => void;
}

export const Ch22Lab: React.FC<Ch22LabProps> = ({
  ledger,
  initialTab = 'registration',
  initialScenarioId,
  onExit,
}) => {
  const { currentRole } = useCorpRole();
  const [activeTab, setActiveTab] = useState<'registration' | 'compliance'>(initialTab);
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(CH22_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(currentRole ?? 'CM');
  const [selectedSpecId, setSelectedSpecId] = useState<string>(
    initialScenarioId && CH22_DUAL_ROLE_SPECS.some((s) => s.scenarioId === initialScenarioId)
      ? initialScenarioId
      : initialTab === 'compliance'
        ? 'ch22-fc4-accounts-audit'
        : 'ch22-fc1-definition'
  );

  const role = activeRole;
  const verifyCount = CH22_VERIFY_ITEMS.length;
  const tabSpecs = CH22_DUAL_ROLE_SPECS.filter((s) =>
    activeTab === 'registration'
      ? ['FC1', 'FC2', 'FC3'].includes(s.code)
      : ['FC4', 'FC5', 'FC6'].includes(s.code)
  );
  const activeSpec =
    tabSpecs.find((s) => s.scenarioId === selectedSpecId) ?? tabSpecs[0];
  const progress = countDualRoleProgress(
    dualRoleState,
    CH22_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(CH22_DUAL_ROLE_STORAGE_KEY, updated);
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
      persistLabDualRoleState(CH22_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(CH22_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSelectTab = (tab: 'registration' | 'compliance') => {
    setActiveTab(tab);
    const nextFirst = CH22_DUAL_ROLE_SPECS.find((s) =>
      tab === 'registration' ? s.code === 'FC1' : s.code === 'FC4'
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
            Chapter XXII · Foreign Companies (Sec. 379–393A) · Teaching Only
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Ch XXII — Foreign Companies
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
            <span>Ch. XXII Law Index ({verifyCount} VERIFY)</span>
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
        labTitle="Ch XXII"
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
              Chapter XXII Legal Reference Index (Sec. 379–393A &amp; Rule 2)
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
                  <th className="py-2 pr-3">Workbench</th>
                  <th className="py-2 pr-3">Citation</th>
                  <th className="py-2 pr-3">Effective From</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Verification Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A263D]">
                {CH22_LAW_REFERENCES.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-mono text-slate-400">
                      {ref.tab === 'registration' ? 'Reg.' : 'Comp.'} · {ref.scenarioCode}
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

      {/* 2 Tabs: Registration / Compliance */}
      <div
        role="tablist"
        aria-label="Chapter XXII workbenches"
        className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#22314B] bg-[#0B1220] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'registration'}
          onClick={() => handleSelectTab('registration')}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'registration'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Registration ({CH22_REGISTRATION_SCENARIOS.length} scenarios · {CH22_REGISTRATION_DECISIONS} decisions)
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'compliance'}
          onClick={() => handleSelectTab('compliance')}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'compliance'
              ? 'bg-[#D4A448] text-[#090F1D]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            Compliance ({CH22_COMPLIANCE_SCENARIOS.length} scenarios · {CH22_COMPLIANCE_DECISIONS} decisions)
          </span>
        </button>
      </div>

      {activeRole === 'CM' ? (
        <div className="space-y-6">
          {activeTab === 'registration' ? (
            <ForeignRegistrationWorkbench
              role={role}
              initialScenarioId={initialTab === 'registration' ? initialScenarioId : undefined}
            />
          ) : (
            <ForeignComplianceWorkbench
              role={role}
              initialScenarioId={initialTab === 'compliance' ? initialScenarioId : undefined}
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
