import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Database,
  FileText,
  Flame,
  Gavel,
  GitBranch,
  Landmark,
  Layers,
  Lock,
  Megaphone,
  Scale,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';
import type { CompanyLedger, LedgerMutation } from '../../types/corp/companyLedger';
import { LAW_REFERENCES_CH3 } from '../../data/corp/lawReferences.ch3';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';
import { getChapter3LockReason } from '../../data/corp/ch3LockGate';
import { useCorpRole } from './RoleContext';
import { LedgerInspector } from './LedgerInspector';
import { RouteTriageWorkbench } from './RouteTriageWorkbench';
import { ProspectusLabWorkbench } from './ProspectusLabWorkbench';
import { ProspectusBuildWorkbench } from './ch3/ProspectusBuildWorkbench';
import { DeemedProspectusWorkbench } from './ch3/DeemedProspectusWorkbench';
import { AncillaryProspectusWorkbench } from './ch3/AncillaryProspectusWorkbench';
import { ShelfProspectusWorkbench } from './ch3/ShelfProspectusWorkbench';
import { RedHerringWorkbench } from './ch3/RedHerringWorkbench';
import { VariationOfObjectsWorkbench } from './ch3/VariationOfObjectsWorkbench';
import { LiabilityTribunalWorkbench } from './ch3/LiabilityTribunalWorkbench';
import { AllotmentGateWorkbench } from './ch3/AllotmentGateWorkbench';
import { ListingAndBankAccountWorkbench } from './ch3/ListingAndBankAccountWorkbench';
import { DematBridgeWorkbench } from './ch3/DematBridgeWorkbench';
import { Chapter3Capstone } from './ch3/Chapter3Capstone';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../data/corp/dualRole/types';
import {
  CH3_DUAL_ROLE_SPECS,
  CH3_DUAL_ROLE_STORAGE_KEY,
  getCh3DualRoleSpec,
} from '../../data/corp/dualRole/ch3DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from './dualRole/DualRoleLabBanner';

interface Chapter3LabProps {
  ledger: CompanyLedger;
  initialTrack?: 'pa1' | 'pa2' | 'ch3_3' | 'ch3_4' | 'ch3_5' | 'ch3_6' | 'ch3_7' | 'ch3_8' | 'ch3_9' | 'ch3_10' | 'ch3_11' | 'ch3_12' | 'ch3_13';
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onOpenConversion?: () => void;
  onExit: () => void;
}

export const Chapter3Lab: React.FC<Chapter3LabProps> = ({
  ledger,
  initialTrack,
  onCommitMutations,
  onOpenConversion,
  onExit,
}) => {
  const { currentRole } = useCorpRole();
  const [activeTrack, setActiveTrack] = useState<'hub' | 'pa1' | 'pa2' | 'ch3_3' | 'ch3_4' | 'ch3_5' | 'ch3_6' | 'ch3_7' | 'ch3_8' | 'ch3_9' | 'ch3_10' | 'ch3_11' | 'ch3_12' | 'ch3_13'>(
    initialTrack ?? 'hub'
  );
  const [showLedger, setShowLedger] = useState(false);
  const [showLawDrawer, setShowLawDrawer] = useState(false);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(CH3_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(currentRole ?? 'CM');

  const role = activeRole;
  const triageCount = (ledger.capital.triage ?? []).length;
  const offerCount = (ledger.capital.offers ?? []).length;
  const verifyCount = LAW_REFERENCES_CH3.filter((r) => r.status === 'VERIFY').length;
  const activeLockReason =
    activeTrack === 'hub' ? null : getChapter3LockReason(activeTrack, ledger);
  const activeSpec = activeTrack === 'hub' ? undefined : getCh3DualRoleSpec(activeTrack);
  const progress = countDualRoleProgress(
    dualRoleState,
    CH3_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(CH3_DUAL_ROLE_STORAGE_KEY, updated);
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
      persistLabDualRoleState(CH3_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(CH3_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const renderRoleBadges = (trackId: string) => {
    const st = dualRoleState.scenarios[trackId];
    const cmDone = Boolean(st?.cm);
    const bmDone = Boolean(st?.bm);
    return (
      <div
        data-testid={`ch3-badges-${trackId}`}
        className="flex items-center gap-1.5 font-mono text-[10px]"
      >
        <span
          className={`rounded border px-1.5 py-0.5 font-semibold ${
            cmDone
              ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
              : 'border-[#22314B] bg-[#0B1220] text-slate-400'
          }`}
        >
          CM {cmDone ? '✓' : '·'}
        </span>
        <span
          className={`rounded border px-1.5 py-0.5 font-semibold ${
            bmDone
              ? 'border-sky-500/40 bg-sky-950/40 text-sky-300'
              : 'border-[#22314B] bg-[#0B1220] text-slate-400'
          }`}
        >
          BM {bmDone ? '✓' : '·'}
        </span>
      </div>
    );
  };

  const renderCardAction = (
    trackId: 'ch3_3' | 'ch3_4' | 'ch3_5' | 'ch3_6' | 'ch3_7' | 'ch3_8' | 'ch3_9' | 'ch3_10' | 'ch3_11' | 'ch3_13',
    label: string,
    enabledClass: string
  ) => {
    const lockReason = getChapter3LockReason(trackId, ledger);
    if (!lockReason) {
      return (
        <button
          type="button"
          onClick={() => setActiveTrack(trackId)}
          className={`mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-[#090F1D] ${enabledClass}`}
        >
          <span>{label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      );
    }
    return (
      <div className="mt-6 space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-950/30 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Public Only — Convert first</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled
            title={lockReason}
            className="inline-flex min-h-[40px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[#22314B] bg-[#0B1220] px-3 text-xs font-semibold text-slate-500"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </button>
          {onOpenConversion && (
            <button
              type="button"
              onClick={onOpenConversion}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
            >
              <span>Go to Convert to Public</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div>
          <button
            type="button"
            onClick={activeTrack === 'hub' ? onExit : () => setActiveTrack('hub')}
            className="mb-2 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{activeTrack === 'hub' ? 'Back to Corporate Affairs Home' : 'Back to Chapter III Hub'}</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            Chapter III · Prospectus &amp; Allotment of Securities
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            {activeTrack === 'pa1'
              ? 'PA1 — Route Triage'
              : activeTrack === 'pa2'
                ? 'PA2 — Private Placement Execution'
                : activeTrack === 'ch3_3'
                  ? 'CH3.3 — Section 26: Prospectus Build & Filing'
                  : activeTrack === 'ch3_4'
                    ? 'CH3.4 — Sections 25 & 28: Deemed Prospectus'
                    : activeTrack === 'ch3_5'
                      ? 'CH3.5 — Sections 29, 30 & 33: Demat, Ad & Abridged'
                      : activeTrack === 'ch3_6'
                        ? 'CH3.6 — Section 31: Shelf Prospectus'
                        : activeTrack === 'ch3_7'
                          ? 'CH3.7 — Section 32: Red Herring Prospectus'
                          : activeTrack === 'ch3_8'
                            ? 'CH3.8 — Section 27: Variation of Objects'
                            : activeTrack === 'ch3_9'
                              ? 'CH3.9 — Sections 34, 35 & 36: Liability Tribunal'
                              : activeTrack === 'ch3_10'
                                ? 'CH3.10 — Section 39: Allotment Gate'
                                : activeTrack === 'ch3_11'
                                  ? 'CH3.11 — Section 40: Listing Permission & Separate Bank Account'
                                  : activeTrack === 'ch3_12'
                                    ? 'CH3.12 — Rule 9A: Demat Bridge & PAS-6'
                                    : activeTrack === 'ch3_13'
                                      ? 'CH3.13 — Capstone: The ₹50 Crore Raise'
                                      : 'Prospectus & Allotment Lab'}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            {ledger.identity.name} · Role: {role === 'CM' ? 'Compliance Manager' : 'Board Member'} · Standard: ≥ {CORP_DIFFICULTY_PROFILE.passTotalThreshold}/100 total &amp; ≥ {CORP_DIFFICULTY_PROFILE.passRubricMin}/20 per rubric
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLawDrawer((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0F1829] px-3 text-xs font-medium text-slate-200 hover:border-slate-500"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#E7C878]" aria-hidden="true" />
            <span>Ch. III Law Index ({verifyCount} VERIFY)</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLedger((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0F1829] px-3 text-xs font-medium text-slate-200 hover:border-slate-500"
          >
            <Database className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{showLedger ? 'Hide Ledger' : 'Inspect Ledger'}</span>
          </button>
        </div>
      </div>

      <DualRoleLabBanner
        labTitle="Ch III"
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
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-white">
              Chapter III Legal Reference Index (Sec. 23, 39, 42 &amp; Rules 12, 14 PAS Rules)
            </h3>
            <span className="font-mono text-xs text-amber-300">
              {verifyCount} items marked VERIFY
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#22314B] text-slate-400">
                  <th className="py-2 pr-3">Citation</th>
                  <th className="py-2 pr-3">Effective From</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2">Verification Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A263D]">
                {LAW_REFERENCES_CH3.map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2 pr-3 font-medium text-white">{ref.citation}</td>
                    <td className="py-2 pr-3 font-mono tabular-nums text-slate-300">{ref.effectiveFrom}</td>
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

      {/* Hub view */}
      {activeTrack === 'hub' && (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E7C878]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>PA1 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('pa1')}
                  <span className="font-mono text-xs text-slate-400">
                    {triageCount} note(s) logged
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Route Triage</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Test whether Aarav (Private) or Vindhya (Public) may raise capital via public offer, private placement, or rights/bonus issue. Includes Rule 14(2) 200-cap investor-mix math (QIB &amp; ESOP exclusions), drag-and-drop card triage, and shadow objections.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: appends draft note to <span className="font-mono text-slate-200">capital.triage</span> only (never <span className="font-mono text-slate-200">capital.offers[]</span>).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTrack('pa1')}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-4 text-sm font-semibold text-[#090F1D] hover:bg-[#E2B864]"
            >
              <span>Open PA1 — Route Triage</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#7DD3FC]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>PA2 · 4 Scenarios · 7 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('pa2')}
                  <span className="font-mono text-xs text-slate-400">
                    {offerCount} offer(s) recorded
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Private Placement Execution</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Execute Sec. 42 &amp; Rule 14 end-to-end: SR + MGT-14 (30d), blind typed PAS-4 / explanatory statement drafting, PAS-5 register, separate scheduled bank account enforcement, 60-day allotment / 15-day refund (+12% p.a.), and 15-day PAS-3 filing.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes to <span className="font-mono text-slate-200">capital.offers[]</span>, mutates <span className="font-mono text-slate-200">capital.shares</span> on PA2.1 pass, and logs compliance flags on defects.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTrack('pa2')}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 text-sm font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
            >
              <span>Open PA2 — Private Placement Lab</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-300">
                  <ScrollText className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.3 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_3')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Prospectus Build &amp; Filing</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Section 26 ordinary prospectus workbench: assemble 13 mandatory disclosures (+ SEBI ICDR overlay), enforce ROC filing before circulation (Sec. 26(2)), handle expert consent withdrawal (Sec. 26(5)), and review contract term variations (Sec. 26(3)).
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">type: &apos;public_offer&apos;</span>, filing date, ROC ack &amp; <span className="font-mono text-slate-200">expertConsents[]</span>.
              </p>
            </div>
            {renderCardAction('ch3_3', 'Open CH3.3 — Prospectus Build', 'bg-emerald-400 hover:bg-emerald-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-purple-300">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.4 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_4')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Deemed Prospectus &amp; OFS</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Sections 25 &amp; 28: classify offers for sale by a company or existing members/promoters, enforce Sec. 26 statements of details, filing before circulation, and Sec. 34–36 liability attachment.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">type: &apos;deemed_prospectus&apos;</span> with offerorType &amp; liability flags.
              </p>
            </div>
            {renderCardAction('ch3_4', 'Open CH3.4 — Deemed Prospectus', 'bg-purple-400 hover:bg-purple-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-300">
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.5 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_5')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Demat Offer, Advertisement &amp; Abridged Prospectus</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Sections 29, 30 &amp; 33: enforce demat-only public offers, audit prospectus advertisements against mandatory MOA disclosures, and verify every application form carries an abridged prospectus with matching printed number.
              </p>
            </div>
            {renderCardAction('ch3_5', 'Open CH3.5 — Demat, Ad & Abridged', 'bg-amber-400 hover:bg-amber-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.6 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_6')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Shelf Prospectus &amp; Information Memorandum</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Section 31 &amp; Rule 15 (PAS Rules): validate the 1-year validity ceiling, catch expired tranche traps, draft &amp; file the pre-offer Information Memorandum, and apply the SEBI ICDR overlay for listed issuers.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">type: &apos;shelf_prospectus&apos;</span>, <span className="font-mono text-slate-200">validUntil</span> &amp; <span className="font-mono text-slate-200">informationMemorandumFiled</span>.
              </p>
            </div>
            {renderCardAction('ch3_6', 'Open CH3.6 — Shelf Prospectus', 'bg-cyan-400 hover:bg-cyan-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-rose-300">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.7 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_7')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Red Herring Prospectus (RHP)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Section 32: verify RHP filing at least 3 days before offer opening, flag variations between the RHP and final prospectus, and enforce post-closing filing of the final prospectus with price and complete quantum.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">type: &apos;rhp&apos;</span>, <span className="font-mono text-slate-200">rhpFiledDate</span>, <span className="font-mono text-slate-200">rhpFiledThreeDaysBefore</span> &amp; <span className="font-mono text-slate-200">variationsHighlighted</span>.
              </p>
            </div>
            {renderCardAction('ch3_7', 'Open CH3.7 — Red Herring Prospectus', 'bg-rose-400 hover:bg-rose-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-300">
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.8 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_8')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Variation of Objects (Sec. 27)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Section 27 &amp; Rule 7 (PAS Rules): Special Resolution via postal ballot, prescribed explanatory notice particulars, English + vernacular newspaper publication, MGT-14, and Board-only shortcut trap.
              </p>
            </div>
            {renderCardAction('ch3_8', 'Open CH3.8 — Variation of Objects', 'bg-indigo-400 hover:bg-indigo-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-300">
                  <Gavel className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.9 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_9')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Liability for Misstatement Tribunal (Sec. 34–36)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Examine criminal liability (Sec. 34), civil compensation to subscribers (Sec. 35), and fraudulent inducement (Sec. 36) before a 7-participant tribunal.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">liabilityCases[]</span> and logs <span className="font-mono text-slate-200">prospectus_misstatement</span>.
              </p>
            </div>
            {renderCardAction('ch3_9', 'Open CH3.9 — Liability Tribunal', 'bg-orange-400 hover:bg-orange-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-300">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.10 · 4 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_10')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Allotment Gate (Sec. 39 &amp; Rules 11–12)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Minimum subscription check, ≥ 5% application money floor, 15-day refund + interest math, 30-day PAS-3 filing, and irregular allotment consequences.
              </p>
            </div>
            {renderCardAction('ch3_10', 'Open CH3.10 — Allotment Gate', 'bg-teal-400 hover:bg-teal-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-300">
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.11 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_11')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Listing Permission &amp; Separate Bank Account (Sec. 40)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Prior stock exchange listing permission &amp; prospectus disclosure (Sec. 40(1)), refusal consequences &amp; refunds (Sec. 40(2)), and separate scheduled bank account non-utilisation before allotment + PAS-3 (Sec. 40(3)).
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">listingPermission</span>, <span className="font-mono text-slate-200">listingPermissionDate</span>, <span className="font-mono text-slate-200">separateAccount</span> &amp; <span className="font-mono text-slate-200">applicationMoneyUtilised</span>.
              </p>
            </div>
            {renderCardAction('ch3_11', 'Open CH3.11 — Listing & Bank Account', 'bg-sky-400 hover:bg-sky-300')}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-300">
                  <Database className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.12 · 3 Scenarios · 6 Stages</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_12')}
                  <span className="font-mono text-xs text-slate-400">Both (Threshold Test)</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Demat Bridge &amp; PAS-6 (Rule 9A &amp; Sec. 29)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Small-company threshold check (paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr), half-yearly Form PAS-6 60-day deadline math, Rule 9A unlisted public compliance, and Sec. 29 demat public offers.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: writes <span className="font-mono text-slate-200">capital.dematCompliance</span> (<span className="font-mono text-slate-200">coveredByRule9A</span>, <span className="font-mono text-slate-200">smallCompanyExemption</span>, <span className="font-mono text-slate-200">pas6FiledDates[]</span>).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTrack('ch3_12')}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-violet-400 px-4 text-sm font-semibold text-[#090F1D] hover:bg-violet-300"
            >
              <span>Open CH3.12 — Demat Bridge &amp; PAS-6</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-yellow-500/40 bg-[#0F1829] p-6 md:col-span-2">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-yellow-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>CH3.13 · Capstone · 10 Stages · 5 Objections</span>
                </span>
                <div className="flex items-center gap-2">
                  {renderRoleBadges('ch3_13')}
                  <span className="font-mono text-xs text-slate-400">Public Only</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">Capstone: The ₹50 Crore Raise (Full Chapter III Integration)</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Choose between private placement (180 investors), public offer via RHP → final prospectus, or rights issue. Execute all 10 stages (resolutions, documents, filing sequence, listing, Sec. 30 ad, Sec. 33 abridged, Sec. 39 min sub/5%, allotment, PAS-3), rule on 5 stakeholder objections, and re-audit every remaining VERIFY item.
              </p>
              <p className="text-xs text-slate-400">
                Ledger impact: commits full <span className="font-mono text-slate-200">capital.offers[]</span>, <span className="font-mono text-slate-200">capital.shares</span> mutation, <span className="font-mono text-slate-200">filings[]</span> (MGT-14, Prospectus/PAS-4, PAS-3) &amp; <span className="font-mono text-slate-200">complianceFlags</span>.
              </p>
            </div>
            {renderCardAction('ch3_13', 'Launch CH3.13 — Capstone: The ₹50 Crore Raise', 'bg-yellow-400 hover:bg-yellow-300')}
          </div>
        </div>
      )}

      {activeTrack === 'pa1' && activeSpec && (
        activeRole === 'CM' ? (
          <div className="space-y-6">
            <RouteTriageWorkbench
              ledger={ledger}
              role={role}
              onCommitMutations={onCommitMutations}
            />
            <DualRoleHandoffSaveBar
              spec={activeSpec}
              moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
              onSaveCm={handleSaveCm}
              onSwitchToBm={() => handleChangeRole('BM')}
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
        )
      )}

      {activeTrack === 'pa2' && activeSpec && (
        activeRole === 'CM' ? (
          <div className="space-y-6">
            <ProspectusLabWorkbench
              ledger={ledger}
              role={role}
              onCommitMutations={onCommitMutations}
            />
            <DualRoleHandoffSaveBar
              spec={activeSpec}
              moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
              onSaveCm={handleSaveCm}
              onSwitchToBm={() => handleChangeRole('BM')}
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
        )
      )}

      {activeTrack !== 'hub' && activeLockReason ? (
        <section
          role="alert"
          className="rounded-2xl border border-amber-500/40 bg-[#0F1829] p-6 sm:p-8 space-y-4"
        >
          <div className="flex items-start gap-3">
            <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 p-3 text-amber-300 shrink-0">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                Workbench Locked · Sec. 14 Conversion Required
              </p>
              <h3 className="text-lg font-semibold text-white">
                {activeLockReason}
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                Current company type:{' '}
                <span className="font-mono text-amber-200">{ledger.identity.type}</span>. Complete the Section 14 conversion arc to switch to{' '}
                <span className="font-mono text-emerald-300">Public</span> and unlock all public-offer workbenches.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {onOpenConversion && (
              <button
                type="button"
                onClick={onOpenConversion}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878]"
              >
                <span>Open Convert to Public</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveTrack('hub')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#22314B] px-4 text-xs font-medium text-slate-300 hover:text-white"
            >
              <span>Back to Chapter III Hub</span>
            </button>
          </div>
        </section>
      ) : activeTrack !== 'hub' && activeTrack !== 'pa1' && activeTrack !== 'pa2' && activeSpec ? (
        <div className="space-y-6">
          {activeTrack === 'ch3_13' && (
            <div
              data-testid="ch3-capstone-dual-signoff"
              className="rounded-xl border border-yellow-500/40 bg-[#0F1829] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono">
                <span className="font-semibold text-yellow-300">CH3.13 Dual-Role Sign-Off:</span>
                <span className={dualRoleState.scenarios.ch3_13?.cm ? 'text-emerald-300' : 'text-slate-400'}>
                  CM Compliance {dualRoleState.scenarios.ch3_13?.cm ? 'Cleared ✓' : 'Pending'}
                </span>
                <span className="text-slate-600">+</span>
                <span className={dualRoleState.scenarios.ch3_13?.bm ? 'text-sky-300' : 'text-slate-400'}>
                  BM Board Authorisation {dualRoleState.scenarios.ch3_13?.bm ? 'Approved ✓' : 'Pending'}
                </span>
              </div>
              {dualRoleState.scenarios.ch3_13?.cm && dualRoleState.scenarios.ch3_13?.bm && (
                <span className="rounded border border-emerald-500/40 bg-emerald-950/40 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  Dual-Role Capstone Complete ✓
                </span>
              )}
            </div>
          )}

          {activeRole === 'BM' ? (
            <DualRoleBmPanel
              key={activeSpec.scenarioId}
              spec={activeSpec}
              moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
              onSaveBm={handleSaveBm}
              onSwitchToCm={() => handleChangeRole('CM')}
            />
          ) : (
            <div className="space-y-6">
              {activeTrack === 'ch3_3' && (
                <ProspectusBuildWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_4' && (
                <DeemedProspectusWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_5' && (
                <AncillaryProspectusWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_6' && (
                <ShelfProspectusWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_7' && (
                <RedHerringWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_8' && (
                <VariationOfObjectsWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_9' && (
                <LiabilityTribunalWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_10' && (
                <AllotmentGateWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_11' && (
                <ListingAndBankAccountWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_12' && (
                <DematBridgeWorkbench
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}
              {activeTrack === 'ch3_13' && (
                <Chapter3Capstone
                  ledger={ledger}
                  role={role}
                  onCommitMutations={onCommitMutations}
                />
              )}

              <DualRoleHandoffSaveBar
                spec={activeSpec}
                moduleState={dualRoleState.scenarios[activeSpec.scenarioId]}
                onSaveCm={handleSaveCm}
                onSwitchToBm={() => handleChangeRole('BM')}
              />
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export {
  RouteTriageWorkbench,
  ProspectusLabWorkbench,
  ProspectusBuildWorkbench,
  DeemedProspectusWorkbench,
  AncillaryProspectusWorkbench,
  ShelfProspectusWorkbench,
  RedHerringWorkbench,
  VariationOfObjectsWorkbench,
  LiabilityTribunalWorkbench,
  AllotmentGateWorkbench,
  ListingAndBankAccountWorkbench,
  DematBridgeWorkbench,
  Chapter3Capstone,
};
