import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  FilePlus2,
  GitBranch,
  RefreshCw,
  Search,
  Send,
  Trash2,
  Unlock,
} from 'lucide-react';
import type {
  AuditEvidenceCasePack,
  EvaluationReport,
  PlayerFiledRelation,
  RelationType,
} from '../../types/corp/auditEvidence';
import {
  buildRedactedPlayerJson,
  evaluateFiledRelations,
  formatINR,
  generateAuditEvidenceCase,
  getLastPlayedCaseId,
  saveLastPlayedCaseId,
} from '../../data/corp/auditEvidence';
import { AuditEvidenceStatements } from './AuditEvidenceStatements';
import { ReadingPreferencesControls } from '../ReadingPreferencesControls';

interface AuditEvidenceSimulationProps {
  onBack?: () => void;
  onEvaluated?: (report: EvaluationReport, companyName: string) => void;
}

const RELATION_TYPES: Array<{ value: RelationType; label: string; hint: string }> = [
  { value: 'SUPPORTS', label: 'SUPPORTS', hint: 'Evidence supports a finding or hypothesis' },
  { value: 'CONTRADICTS', label: 'CONTRADICTS', hint: 'Evidence conflicts with books or claims' },
  { value: 'CORROBORATES', label: 'CORROBORATES', hint: 'Independently confirms another record' },
  { value: 'DISTRACTOR', label: 'DISTRACTOR', hint: 'Irrelevant benign item (noise)' },
  { value: 'MISSING', label: 'MISSING', hint: 'Absent required record weakens assertion' },
  { value: 'CHAIN', label: 'CHAIN', hint: 'Connects evidence → red flag → hypothesis' },
];

type MainTab =
  | 'overview'
  | 'financials'
  | 'registers'
  | 'bills'
  | 'testimonies'
  | 'evidence'
  | 'json';

export const AuditEvidenceSimulation: React.FC<AuditEvidenceSimulationProps> = ({
  onBack,
  onEvaluated,
}) => {
  const [casePack, setCasePack] = useState<AuditEvidenceCasePack>(() => {
    const lastId = getLastPlayedCaseId();
    const initial = generateAuditEvidenceCase({ excludeCaseId: lastId });
    saveLastPlayedCaseId(initial.case_id);
    return initial;
  });

  const [seedInput, setSeedInput] = useState('');
  const [activeTab, setActiveTab] = useState<MainTab>('overview');
  const [billFilter, setBillFilter] = useState<'ISSUED' | 'RECEIVED'>('ISSUED');
  const [searchQuery, setSearchQuery] = useState('');
  const [extraUnlocked, setExtraUnlocked] = useState(false);

  // Relation Filing Workbench State
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [targetId, setTargetId] = useState<string>(() => casePack.target_options[3]?.target_id ?? casePack.target_options[0]?.target_id ?? '');
  const [relationType, setRelationType] = useState<RelationType>('SUPPORTS');
  const [reason, setReason] = useState('');
  const [filedRelations, setFiledRelations] = useState<PlayerFiledRelation[]>([]);

  // Final Conclusion & Submission State
  const [selectedRedFlagId, setSelectedRedFlagId] = useState('');
  const [selectedFraudHypId, setSelectedFraudHypId] = useState('');
  const [concludingRationale, setConcludingRationale] = useState('');
  const [redFlagTreatedConclusive, setRedFlagTreatedConclusive] = useState(false);
  const [report, setReport] = useState<EvaluationReport | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  const resetForPack = (nextPack: AuditEvidenceCasePack) => {
    saveLastPlayedCaseId(nextPack.case_id);
    setCasePack(nextPack);
    setSelectedSourceIds([]);
    setTargetId(nextPack.target_options[3]?.target_id ?? nextPack.target_options[0]?.target_id ?? '');
    setRelationType('SUPPORTS');
    setReason('');
    setFiledRelations([]);
    setSelectedRedFlagId('');
    setSelectedFraudHypId('');
    setConcludingRationale('');
    setRedFlagTreatedConclusive(false);
    setExtraUnlocked(false);
    setReport(null);
    setActiveTab('overview');
  };

  const handleNewRandomCase = () => {
    const nextPack = generateAuditEvidenceCase({ excludeCaseId: casePack.case_id });
    resetForPack(nextPack);
  };

  const handleLoadSeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seedInput.trim()) return;
    const nextPack = generateAuditEvidenceCase({ seed: seedInput.trim() });
    resetForPack(nextPack);
  };

  const toggleSourceId = (id: string) => {
    setSelectedSourceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const visibleOtherEvidence = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return casePack.other_evidence
      .filter((item) => extraUnlocked || !item.requires_request)
      .filter((item) =>
        !q
          ? true
          : item.title.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q) ||
            item.evidence_id.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q),
      );
  }, [casePack.other_evidence, extraUnlocked, searchQuery]);

  const hiddenRequestCount = useMemo(
    () => casePack.other_evidence.filter((e) => e.requires_request).length,
    [casePack.other_evidence],
  );

  const activeBills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = billFilter === 'ISSUED' ? casePack.bills_issued : casePack.bills_received;
    if (!q) return list;
    return list.filter(
      (b) =>
        b.bill_id.toLowerCase().includes(q) ||
        b.party_name.toLowerCase().includes(q) ||
        b.invoice_number.toLowerCase().includes(q) ||
        b.hsn_sac.toLowerCase().includes(q) ||
        (b.eway_bill_number ?? '').toLowerCase().includes(q),
    );
  }, [billFilter, casePack.bills_issued, casePack.bills_received, searchQuery]);

  const handleFileRelation = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSourceIds.length === 0 || !targetId) return;
    const targetObj = casePack.target_options.find((t) => t.target_id === targetId);
    if (!targetObj) return;
    const newRel: PlayerFiledRelation = {
      id: `FR-${Date.now()}-${filedRelations.length + 1}`,
      source_ids: [...selectedSourceIds],
      target_id: targetObj.target_id,
      target_kind: targetObj.target_kind,
      target_label: targetObj.label,
      relation_type: relationType,
      reason: reason.trim() || `${relationType} link to ${targetObj.label}`,
      created_at: new Date().toISOString(),
    };
    setFiledRelations((prev) => [newRel, ...prev]);
    setSelectedSourceIds([]);
    setReason('');
  };

  const handleRemoveRelation = (id: string) => {
    setFiledRelations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSubmit = () => {
    const evalReport = evaluateFiledRelations(casePack, {
      relations: filedRelations,
      selected_red_flag_id: selectedRedFlagId,
      selected_fraud_hypothesis_id: selectedFraudHypId,
      concluding_rationale: concludingRationale,
      treats_red_flag_as_conclusive_without_corroboration: redFlagTreatedConclusive,
    });
    setReport(evalReport);
    onEvaluated?.(evalReport, casePack.company_profile.name);
  };

  const exportedJsonObject = useMemo(
    () => (report ? casePack : buildRedactedPlayerJson(casePack)),
    [casePack, report],
  );

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNotice(`${label} copied`);
      window.setTimeout(() => setCopiedNotice(null), 1800);
    } catch {
      setCopiedNotice(`Copy ready for ${label}`);
      window.setTimeout(() => setCopiedNotice(null), 1800);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(exportedJsonObject, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${casePack.case_id}-${casePack.random_seed}-${report ? 'full' : 'player'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cp = casePack.company_profile;
  const fs = casePack.financial_statements;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:px-6 text-slate-100">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#22314B] pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white mr-2 whitespace-nowrap"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back
              </button>
            )}
            <span>CA Inter Audit Simulator</span>
            <span aria-hidden="true">·</span>
            <span>Audit-Evidence Simulation</span>
            <span aria-hidden="true">·</span>
            <span>Law as on 27 Dec 2026</span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-white">
            {cp.name}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
            <span className="font-mono text-[#E7C878]">Seed: {casePack.random_seed}</span>
            <button
              type="button"
              onClick={() => handleCopyText(casePack.random_seed, 'Seed')}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white whitespace-nowrap"
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              Copy
            </button>
            <span aria-hidden="true">·</span>
            <span>{casePack.bills_issued.length + casePack.bills_received.length} bills</span>
            <span aria-hidden="true">·</span>
            <span>{casePack.testimonies.length} testimonies</span>
            <span aria-hidden="true">·</span>
            <span>FY 2025-26</span>
            {copiedNotice && <span className="text-emerald-300 ml-2">{copiedNotice}</span>}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleLoadSeed} className="flex items-center gap-1.5">
            <input
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="Replay seed..."
              aria-label="Replay random seed"
              className="h-9 w-36 rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 font-mono text-xs text-slate-200 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 rounded-lg border border-[#22314B] bg-[#131C2E] px-3 text-xs font-medium text-slate-200 hover:text-white whitespace-nowrap"
            >
              Load
            </button>
          </form>
          <button
            type="button"
            data-testid="audit-evidence-new-case"
            onClick={handleNewRandomCase}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            New Case
          </button>

          <ReadingPreferencesControls tone="dark" />
        </div>
      </div>

      {/* Post-Submission Evaluation Banner & Report */}
      {report && (
        <section
          data-testid="audit-evidence-report"
          className="rounded-xl border border-[#D4A448]/50 bg-[#111A2D] p-5 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
            <div>
              <div className="text-xs text-[#E7C878] font-medium">
                Evaluation Complete · Case {report.case_id} · Seed {report.random_seed}
              </div>
              <h2 className="mt-1 text-lg font-semibold text-white">
                Score: {report.total_score}/{report.max_score} — {report.grade}
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                {report.answer_key.corroboration_reminder}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-xs font-medium text-slate-200 hover:text-white whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Full Case JSON
              </button>
              <button
                type="button"
                onClick={handleNewRandomCase}
                className="rounded-lg bg-[#D4A448] px-3 py-2 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] whitespace-nowrap"
              >
                Next Random Case
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6 text-xs tabular-nums">
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3">
              <div className="text-slate-400">Relations</div>
              <div className="mt-1 text-base font-semibold text-white">{report.breakdown.correct_relations}/40</div>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3">
              <div className="text-slate-400">Corroboration</div>
              <div className="mt-1 text-base font-semibold text-white">{report.breakdown.corroboration_chains}/20</div>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3">
              <div className="text-slate-400">Red Flag</div>
              <div className="mt-1 text-base font-semibold text-white">{report.breakdown.red_flag_identification}/15</div>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3">
              <div className="text-slate-400">Hypothesis</div>
              <div className="mt-1 text-base font-semibold text-white">{report.breakdown.fraud_hypothesis_identification}/15</div>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3">
              <div className="text-slate-400">Legal Rationale</div>
              <div className="mt-1 text-base font-semibold text-white">{report.breakdown.legal_rationale}/10</div>
            </div>
            <div className="rounded-lg border border-[#22314B] bg-[#0B1220] p-3">
              <div className="text-slate-400">Penalties</div>
              <div className="mt-1 text-base font-semibold text-rose-300">
                -{report.breakdown.false_positive_penalty + report.breakdown.volume_penalty}
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2 text-xs">
            <div className="space-y-3 rounded-lg border border-[#22314B] bg-[#0B1220] p-4">
              <div className="font-semibold text-[#E7C878]">Hidden Answer Key Revealed</div>
              <div>
                <div className="text-slate-400">Red Flag ({report.answer_key.case_id}):</div>
                <p className="mt-0.5 text-slate-100">{report.answer_key.red_flag}</p>
              </div>
              <div>
                <div className="text-slate-400">Fraud / Misstatement Hypothesis:</div>
                <p className="mt-0.5 text-slate-100">{report.answer_key.fraud_hypothesis}</p>
              </div>
              <div>
                <div className="text-slate-400">Minimum Sufficient Evidence Set:</div>
                <p className="mt-0.5 font-mono text-emerald-300">{report.answer_key.minimum_sufficient_evidence.join(' · ')}</p>
              </div>
              <div>
                <div className="text-slate-400">Corroboration Pairs:</div>
                <p className="mt-0.5 font-mono text-slate-200">
                  {report.answer_key.corroboration_pairs.map((p) => `[${p[0]} ↔ ${p[1]}]`).join('  ')}
                </p>
              </div>
              <div>
                <div className="text-slate-400">Key Feedback:</div>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-300">
                  {report.feedback_summary.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 rounded-lg border border-[#22314B] bg-[#0B1220] p-4">
              <div className="font-semibold text-[#E7C878]">Legal &amp; Audit Rationale (27 Dec 2026)</div>
              <div className="space-y-2">
                {report.answer_key.legal_rationale.map((lr, idx) => (
                  <div key={idx} className="border-b border-[#1B263B] pb-2 last:border-b-0 last:pb-0">
                    <div className="font-medium text-slate-100">{lr.citation}</div>
                    <p className="mt-0.5 text-slate-400">{lr.principle}</p>
                  </div>
                ))}
              </div>
              {report.missed_relations.length > 0 && (
                <div className="pt-2 border-t border-[#22314B]">
                  <div className="font-medium text-amber-300">Missed Expected Relations ({report.missed_relations.length})</div>
                  <ul className="mt-1 space-y-1 text-slate-300">
                    {report.missed_relations.map((mr) => (
                      <li key={mr.relation_id}>
                        <span className="font-mono text-slate-200">{mr.source_ids.join(' + ')}</span>{' '}
                        <span className="text-[#E7C878]">{mr.relation_type}</span> → {mr.target_label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {report.false_positives.length > 0 && (
                <div className="pt-2 border-t border-[#22314B]">
                  <div className="font-medium text-rose-300">False Positives Penalised ({report.false_positives.length})</div>
                  <ul className="mt-1 space-y-1 text-slate-300">
                    {report.false_positives.map((fp) => (
                      <li key={fp.filed.id}>
                        <span className="font-mono">{fp.filed.source_ids.join(', ')}</span> → {fp.feedback}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Main Two-Zone Simulation Layout */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(340px,1fr)] items-start">
        {/* LEFT ZONE: Evidence Vault */}
        <div className="space-y-4 min-w-0">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#22314B] bg-[#090F1D] p-1">
            {[
              { id: 'overview', label: 'Profile & Brief' },
              { id: 'financials', label: 'Statements' },
              { id: 'registers', label: 'Registers' },
              { id: 'bills', label: `Bills (${casePack.bills_issued.length + casePack.bills_received.length})` },
              { id: 'testimonies', label: `Testimonies (${casePack.testimonies.length})` },
              { id: 'evidence', label: `Evidence (${visibleOtherEvidence.length})` },
              { id: 'json', label: 'JSON' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as MainTab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#D4A448] text-[#090F1D]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-4 text-xs tabular-nums">
                <div className="rounded-lg border border-[#22314B] bg-[#111A2D] p-3.5">
                  <div className="text-slate-400">FY 2025-26 Turnover</div>
                  <div className="mt-1 text-base font-semibold text-white">{formatINR(cp.turnover)}</div>
                </div>
                <div className="rounded-lg border border-[#22314B] bg-[#111A2D] p-3.5">
                  <div className="text-slate-400">Balance Sheet Check</div>
                  <div className="mt-1 text-sm font-semibold text-emerald-300">
                    {fs.balance_sheet.balanced ? 'Balanced' : 'Check Variance'}
                  </div>
                </div>
                <div className="rounded-lg border border-[#22314B] bg-[#111A2D] p-3.5">
                  <div className="text-slate-400">Bill Reconciliation</div>
                  <div className="mt-1 text-sm font-semibold text-emerald-300">52 Issued / 52 Recv</div>
                </div>
                <div className="rounded-lg border border-[#22314B] bg-[#111A2D] p-3.5">
                  <div className="text-slate-400">Employees</div>
                  <div className="mt-1 text-base font-semibold text-white">{cp.employee_count}</div>
                </div>
              </div>

              <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-5 space-y-4 text-xs">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <div className="font-semibold text-[#E7C878]">Company Profile</div>
                    <div className="text-slate-300"><span className="text-slate-400">CIN:</span> <span className="font-mono">{cp.cin}</span></div>
                    <div className="text-slate-300"><span className="text-slate-400">PAN:</span> <span className="font-mono">{cp.pan}</span> · <span className="text-slate-400">GSTIN:</span> <span className="font-mono">{cp.gstin}</span></div>
                    <div className="text-slate-300"><span className="text-slate-400">Location:</span> {cp.city}, {cp.state}</div>
                    <div className="text-slate-300"><span className="text-slate-400">Industry:</span> {cp.industry}</div>
                    <div className="text-slate-300"><span className="text-slate-400">Incorporated:</span> {cp.incorporation_date}</div>
                    <div className="text-slate-300 tabular-nums"><span className="text-slate-400">Capital:</span> Auth {formatINR(cp.authorised_capital)} · Paid-up {formatINR(cp.paid_up_capital)}</div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-semibold text-[#E7C878]">Statutory Auditors &amp; Board</div>
                    <div className="text-slate-300">{cp.auditors.firm_name} (FRN {cp.auditors.frn})</div>
                    <div className="text-slate-400">Partner: {cp.auditors.engagement_partner} · M.No. {cp.auditors.membership_no}</div>
                    <ul className="mt-2 space-y-1 text-slate-300">
                      {cp.directors.map((d, idx) => (
                        <li key={`${d.din}-${idx}`}>
                          {d.name} — {d.designation} <span className="font-mono text-slate-500">DIN {d.din}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[#22314B] pt-4 space-y-1.5 text-slate-300">
                  <div className="font-semibold text-[#E7C878]">How to File Relations</div>
                  <p>1. Browse Statements, Registers, 104 Bills, 10 Testimonies, and Evidence cards. Select one or more source evidence items using the checkboxes.</p>
                  <p>2. In the right-hand File Relations workbench, choose a target node (Ledger, Assertion, Red Flag, or Hypothesis), pick a relation type (<span className="font-mono">SUPPORTS</span>, <span className="font-mono">CONTRADICTS</span>, <span className="font-mono">CORROBORATES</span>, <span className="font-mono">DISTRACTOR</span>, <span className="font-mono">MISSING</span>, or <span className="font-mono">CHAIN</span>), and record a short rationale.</p>
                  <p>3. A red flag is only an indicator — never conclusive proof of fraud. Build a corroborated chain and submit your final hypothesis to unlock the hidden answer key and score breakdown.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'financials' && (
            <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-4">
              <AuditEvidenceStatements pack={casePack} mode="statements" />
            </div>
          )}

          {activeTab === 'registers' && (
            <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-4">
              <AuditEvidenceStatements pack={casePack} mode="registers" />
            </div>
          )}

          {activeTab === 'bills' && (
            <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-[#090F1D] p-1 border border-[#22314B]">
                  <button
                    type="button"
                    onClick={() => setBillFilter('ISSUED')}
                    className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap ${
                      billFilter === 'ISSUED' ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300'
                    }`}
                  >
                    Issued ({casePack.bills_issued.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillFilter('RECEIVED')}
                    className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap ${
                      billFilter === 'RECEIVED' ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300'
                    }`}
                  >
                    Received ({casePack.bills_received.length})
                  </button>
                </div>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter party, invoice, e-way..."
                    className="h-8 rounded-lg border border-[#22314B] bg-[#0B1220] pl-8 pr-3 text-xs text-slate-200 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto max-h-[540px] overflow-y-auto rounded-lg border border-[#22314B]">
                <table className="w-full text-xs tabular-nums">
                  <thead className="sticky top-0 bg-[#090F1D] border-b border-[#22314B] text-slate-400">
                    <tr>
                      <th className="px-2 py-2 text-left">Pick</th>
                      <th className="px-2 py-2 text-left">Bill / Date</th>
                      <th className="px-2 py-2 text-left">Party / Invoice</th>
                      <th className="px-2 py-2 text-left">HSN / E-Way</th>
                      <th className="px-2 py-2 text-right">Taxable</th>
                      <th className="px-2 py-2 text-right">GST</th>
                      <th className="px-2 py-2 text-right">Total</th>
                      <th className="px-2 py-2 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B263B] bg-[#0B1220]">
                    {activeBills.map((b) => {
                      const checked = selectedSourceIds.includes(b.bill_id);
                      return (
                        <tr key={b.bill_id} className={checked ? 'bg-[#D4A448]/10' : ''}>
                          <td className="px-2 py-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleSourceId(b.bill_id)}
                              aria-label={`Select bill ${b.bill_id}`}
                              className="h-4 w-4 accent-[#D4A448]"
                            />
                          </td>
                          <td className="px-2 py-2 font-mono text-slate-300">
                            {b.bill_id}
                            <div className="text-[11px] text-slate-500">{b.date}</div>
                          </td>
                          <td className="px-2 py-2 text-slate-200">
                            {b.party_name}
                            <div className="text-[11px] font-mono text-slate-400">{b.invoice_number}</div>
                          </td>
                          <td className="px-2 py-2 font-mono text-slate-400">
                            {b.hsn_sac}
                            <div className="text-[11px]">{b.eway_bill_number ?? '—'}</div>
                          </td>
                          <td className="px-2 py-2 text-right text-slate-100">{formatINR(b.taxable_value)}</td>
                          <td className="px-2 py-2 text-right text-slate-300">{formatINR(b.gst)}</td>
                          <td className="px-2 py-2 text-right font-medium text-white">{formatINR(b.total)}</td>
                          <td className="px-2 py-2 text-slate-300">{b.payment_status.replace(/_/g, ' ')}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'testimonies' && (
            <div className="grid gap-3 md:grid-cols-2">
              {casePack.testimonies.map((t) => {
                const checked = selectedSourceIds.includes(t.witness_id);
                return (
                  <label
                    key={t.witness_id}
                    className={`cursor-pointer rounded-xl border p-4 text-xs transition-colors ${
                      checked
                        ? 'border-[#D4A448] bg-[#D4A448]/10'
                        : 'border-[#22314B] bg-[#111A2D] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-mono text-[11px] text-[#E7C878]">{t.witness_id} · {t.date}</div>
                        <div className="mt-0.5 text-sm font-semibold text-white">{t.name}</div>
                        <div className="text-slate-400">{t.role} · {t.organisation}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSourceId(t.witness_id)}
                        className="mt-1 h-4 w-4 accent-[#D4A448]"
                      />
                    </div>
                    <p className="mt-2.5 text-slate-200 leading-relaxed">“{t.statement}”</p>
                    {report && (
                      <div className="mt-2 pt-2 border-t border-[#22314B] text-[11px] text-slate-400">
                        Revealed reliability: <span className="font-medium text-[#E7C878]">{t.reliability_flag}</span> · Stance: <span className="font-medium text-slate-200">{t.stance}</span>
                      </div>
                    )}
                  </label>
                );
              })}
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search confirmations, emails, stock sheets, notices..."
                    className="h-9 w-full rounded-lg border border-[#22314B] bg-[#0B1220] pl-8 pr-3 text-xs text-slate-200 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
                  />
                </div>
                {casePack.allow_additional_evidence && hiddenRequestCount > 0 && !extraUnlocked && (
                  <button
                    type="button"
                    onClick={() => setExtraUnlocked(true)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D4A448]/50 bg-[#D4A448]/15 px-3 text-xs font-medium text-[#E7C878] hover:bg-[#D4A448]/25 whitespace-nowrap"
                  >
                    <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                    Request More Evidence ({hiddenRequestCount})
                  </button>
                )}
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {visibleOtherEvidence.map((item) => {
                  const checked = selectedSourceIds.includes(item.evidence_id);
                  return (
                    <label
                      key={item.evidence_id}
                      className={`cursor-pointer rounded-xl border p-3.5 text-xs transition-colors ${
                        checked
                          ? 'border-[#D4A448] bg-[#D4A448]/10'
                          : 'border-[#22314B] bg-[#111A2D] hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                            <span className="font-mono text-[#E7C878]">{item.evidence_id}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.category.replace(/_/g, ' ')}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.date}</span>
                          </div>
                          <div className="mt-1 font-semibold text-white">{item.title}</div>
                          <div className="text-[11px] text-slate-400">Source: {item.source} · Ref {item.reference_no}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSourceId(item.evidence_id)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#D4A448]"
                        />
                      </div>
                      <p className="mt-2 text-slate-300 leading-relaxed">{item.summary}</p>
                      {item.amount !== undefined && (
                        <div className="mt-1.5 font-mono text-[11px] text-slate-200 tabular-nums">
                          Reference Amount: {formatINR(item.amount)}
                        </div>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'json' && (
            <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-300">
                  {report ? 'Full Case Pack JSON (Answer Key Unlocked)' : 'Player Case Pack JSON (Hidden Answer Key Redacted)'}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyText(JSON.stringify(exportedJsonObject, null, 2), 'JSON')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-1.5 text-slate-200 hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A448] px-3 py-1.5 font-semibold text-[#090F1D]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </button>
                </div>
              </div>
              <pre className="max-h-[460px] overflow-auto rounded-lg border border-[#22314B] bg-[#090F1D] p-3 font-mono text-[11px] text-slate-300">
                {JSON.stringify(exportedJsonObject, null, 2).slice(0, 14000)}
                {JSON.stringify(exportedJsonObject, null, 2).length > 14000 ? '\n... (download JSON for complete 104-bill pack)' : ''}
              </pre>
            </div>
          )}
        </div>

        {/* RIGHT ZONE: Sticky File Relations Workbench */}
        <aside className="space-y-4 lg:sticky lg:top-4">
          <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[#22314B] pb-3">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-white">File Relations Workbench</h2>
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                {filedRelations.length} filed
              </span>
            </div>

            <form onSubmit={handleFileRelation} className="space-y-3 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-medium text-slate-300">Source Evidence ({selectedSourceIds.length})</label>
                  {selectedSourceIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSourceIds([])}
                      className="text-[11px] text-slate-400 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {selectedSourceIds.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-[#22314B] bg-[#0B1220] px-3 py-2 text-slate-500">
                    Tick one or more bills, testimonies, or evidence cards on the left to attach here.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#22314B] bg-[#0B1220] p-2">
                    {selectedSourceIds.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => toggleSourceId(id)}
                        className="font-mono text-[11px] text-[#E7C878] hover:text-white"
                      >
                        {id} ×
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="ae-target" className="block font-medium text-slate-300 mb-1">
                  Target Node
                </label>
                <select
                  id="ae-target"
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 text-xs text-slate-100 focus:border-[#D4A448] focus:outline-none"
                >
                  {casePack.target_options.map((t) => (
                    <option key={t.target_id} value={t.target_id}>
                      [{t.target_kind.replace(/_/g, ' ')}] {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="font-medium text-slate-300 mb-1.5">Relation Type</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {RELATION_TYPES.map((rt) => (
                    <button
                      key={rt.value}
                      type="button"
                      title={rt.hint}
                      onClick={() => setRelationType(rt.value)}
                      className={`rounded-md border px-2 py-1.5 font-mono text-[10px] font-semibold transition-colors whitespace-nowrap ${
                        relationType === rt.value
                          ? 'border-[#D4A448] bg-[#D4A448] text-[#090F1D]'
                          : 'border-[#22314B] bg-[#0B1220] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {rt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="ae-reason" className="block font-medium text-slate-300 mb-1">
                  Short Reason
                </label>
                <input
                  id="ae-reason"
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Why does this evidence establish this relation?"
                  className="h-9 w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={selectedSourceIds.length === 0}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
                File Relation
              </button>
            </form>

            {/* Filed Chain Preview */}
            {filedRelations.length > 0 && (
              <div className="border-t border-[#22314B] pt-3 space-y-2">
                <div className="text-[11px] font-medium text-slate-400">Filed Relation Chain</div>
                <svg viewBox="0 0 320 44" className="w-full h-11 rounded-lg bg-[#090F1D] border border-[#22314B]" role="img" aria-label="Evidence to Red Flag to Fraud Hypothesis flow">
                  <rect x="8" y="10" width="84" height="24" rx="5" fill="#131F36" stroke="#2D436B" />
                  <text x="50" y="25" textAnchor="middle" fill="#E7C878" fontSize="9" fontFamily="monospace">
                    {filedRelations.length} Link(s)
                  </text>
                  <line x1="92" y1="22" x2="116" y2="22" stroke="#D4A448" strokeWidth="1.5" />
                  <rect x="116" y="10" width="84" height="24" rx="5" fill="#131F36" stroke="#2D436B" />
                  <text x="158" y="25" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontFamily="sans-serif">
                    Red Flag
                  </text>
                  <line x1="200" y1="22" x2="224" y2="22" stroke="#D4A448" strokeWidth="1.5" />
                  <rect x="224" y="10" width="88" height="24" rx="5" fill="#131F36" stroke="#2D436B" />
                  <text x="268" y="25" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="sans-serif">
                    Hypothesis
                  </text>
                </svg>

                <ul className="max-h-44 overflow-y-auto space-y-1.5 text-xs">
                  {filedRelations.map((r) => (
                    <li
                      key={r.id}
                      className="flex items-start justify-between gap-2 rounded-lg border border-[#22314B] bg-[#0B1220] p-2"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-[#E7C878] truncate">
                          {r.source_ids.join(' + ')} · {r.relation_type}
                        </div>
                        <div className="text-slate-200 truncate">→ {r.target_label}</div>
                        <div className="text-[11px] text-slate-400 truncate">{r.reason}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveRelation(r.id)}
                        aria-label={`Remove relation ${r.id}`}
                        className="text-slate-500 hover:text-rose-300 shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Submit Assessment Panel */}
          <div className="rounded-xl border border-[#22314B] bg-[#111A2D] p-4 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-semibold text-white">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Final Audit Conclusion
            </div>

            <div>
              <label htmlFor="ae-rf" className="block text-slate-300 mb-1">Identified Red Flag</label>
              <select
                id="ae-rf"
                value={selectedRedFlagId}
                onChange={(e) => setSelectedRedFlagId(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 text-xs text-slate-100 focus:border-[#D4A448] focus:outline-none"
              >
                <option value="">Select primary red flag indicator...</option>
                {casePack.red_flag_choices.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ae-fh" className="block text-slate-300 mb-1">Corroborated Fraud / Misstatement Hypothesis</label>
              <select
                id="ae-fh"
                value={selectedFraudHypId}
                onChange={(e) => setSelectedFraudHypId(e.target.value)}
                className="h-9 w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 text-xs text-slate-100 focus:border-[#D4A448] focus:outline-none"
              >
                <option value="">Select fraud/misstatement hypothesis...</option>
                {casePack.fraud_hypothesis_choices.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ae-rationale" className="block text-slate-300 mb-1">Legal &amp; Audit Rationale (SA / Act Citations)</label>
              <textarea
                id="ae-rationale"
                rows={3}
                value={concludingRationale}
                onChange={(e) => setConcludingRationale(e.target.value)}
                placeholder="Cite relevant Companies Act 2013 sections, GST/PF/TDS rules, Standards on Auditing, and why corroboration is required..."
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] p-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2 text-[11px] text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={redFlagTreatedConclusive}
                onChange={(e) => setRedFlagTreatedConclusive(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 accent-[#D4A448]"
              />
              <span>Conclude fraud is conclusively proved from the single red flag without corroboration.</span>
            </label>

            <button
              type="button"
              data-testid="audit-evidence-submit"
              onClick={handleSubmit}
              className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 text-xs font-semibold text-[#052e16] hover:bg-emerald-400"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Submit for Evaluation &amp; Unlock Key
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AuditEvidenceSimulation;
