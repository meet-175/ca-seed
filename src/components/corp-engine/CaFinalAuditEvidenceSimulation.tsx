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
import type { RelationType } from '../../types/corp/auditEvidence';
import type {
  CaFinalAuditEvidenceCasePack,
  CaFinalEvaluationReport,
  CaFinalEvidenceSufficiency,
  CaFinalIssueNature,
  CaFinalPlayerFiledRelation,
  CaFinalReportingOutcome,
  CaFinalThirdPartyWeight,
} from '../../types/corp/caFinalAuditEvidence';
import {
  buildCaFinalRedactedPlayerJson,
  evaluateCaFinalFiledRelations,
  formatINR,
  generateCaFinalAuditEvidenceCase,
  getLastCaFinalCaseId,
  saveLastCaFinalCaseId,
} from '../../data/corp/caFinalAuditEvidence';
import { AuditEvidenceStatements } from './AuditEvidenceStatements';
import { ReadingPreferencesControls } from '../ReadingPreferencesControls';

interface Props {
  onBack?: () => void;
  onEvaluated?: (report: CaFinalEvaluationReport, companyName: string) => void;
}

const RELATION_TYPES: Array<{ value: RelationType; label: string }> = [
  { value: 'SUPPORTS', label: 'SUPPORTS' },
  { value: 'CONTRADICTS', label: 'CONTRADICTS' },
  { value: 'CORROBORATES', label: 'CORROBORATES' },
  { value: 'DISTRACTOR', label: 'DISTRACTOR' },
  { value: 'MISSING', label: 'MISSING' },
  { value: 'CHAIN', label: 'CHAIN' },
];

type MainTab =
  | 'overview'
  | 'statements'
  | 'final_workings'
  | 'registers'
  | 'bills'
  | 'testimonies'
  | 'evidence'
  | 'json';

export const CaFinalAuditEvidenceSimulation: React.FC<Props> = ({
  onBack,
  onEvaluated,
}) => {
  const [casePack, setCasePack] = useState<CaFinalAuditEvidenceCasePack>(() => {
    const lastId = getLastCaFinalCaseId();
    const initial = generateCaFinalAuditEvidenceCase({ excludeCaseId: lastId });
    saveLastCaFinalCaseId(initial.case_id);
    return initial;
  });

  const [seedInput, setSeedInput] = useState('');
  const [activeTab, setActiveTab] = useState<MainTab>('overview');
  const [billFilter, setBillFilter] = useState<'ISSUED' | 'RECEIVED'>('ISSUED');
  const [searchQuery, setSearchQuery] = useState('');
  const [extraUnlocked, setExtraUnlocked] = useState(false);

  // Workbench state
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [targetId, setTargetId] = useState<string>(
    () => casePack.target_options[3]?.target_id ?? casePack.target_options[0]?.target_id ?? '',
  );
  const [relationType, setRelationType] = useState<RelationType>('SUPPORTS');
  const [reason, setReason] = useState('');
  const [filedRelations, setFiledRelations] = useState<CaFinalPlayerFiledRelation[]>([]);

  // Conclusions & 4-axis CA Final judgement layer
  const [selectedRedFlagId, setSelectedRedFlagId] = useState('');
  const [selectedFraudHypId, setSelectedFraudHypId] = useState('');
  const [selectedLegalConcId, setSelectedLegalConcId] = useState('');
  const [evidenceSufficiency, setEvidenceSufficiency] = useState<CaFinalEvidenceSufficiency | ''>('');
  const [issueNature, setIssueNature] = useState<CaFinalIssueNature | ''>('');
  const [thirdPartyWeight, setThirdPartyWeight] = useState<CaFinalThirdPartyWeight | ''>('');
  const [reportingOutcome, setReportingOutcome] = useState<CaFinalReportingOutcome | ''>('');
  const [concludingRationale, setConcludingRationale] = useState('');
  const [redFlagConclusive, setRedFlagConclusive] = useState(false);
  const [forensicConclusive, setForensicConclusive] = useState(false);

  const [report, setReport] = useState<CaFinalEvaluationReport | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  const resetForPack = (next: CaFinalAuditEvidenceCasePack) => {
    saveLastCaFinalCaseId(next.case_id);
    setCasePack(next);
    setSelectedSourceIds([]);
    setTargetId(next.target_options[3]?.target_id ?? next.target_options[0]?.target_id ?? '');
    setRelationType('SUPPORTS');
    setReason('');
    setFiledRelations([]);
    setSelectedRedFlagId('');
    setSelectedFraudHypId('');
    setSelectedLegalConcId('');
    setEvidenceSufficiency('');
    setIssueNature('');
    setThirdPartyWeight('');
    setReportingOutcome('');
    setConcludingRationale('');
    setRedFlagConclusive(false);
    setForensicConclusive(false);
    setExtraUnlocked(false);
    setReport(null);
    setActiveTab('overview');
  };

  const handleNewRandomCase = () => {
    resetForPack(generateCaFinalAuditEvidenceCase({ excludeCaseId: casePack.case_id }));
  };

  const handleLoadSeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seedInput.trim()) return;
    resetForPack(generateCaFinalAuditEvidenceCase({ seed: seedInput.trim() }));
  };

  const toggleSource = (id: string) => {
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
        b.hsn_sac.toLowerCase().includes(q),
    );
  }, [billFilter, casePack.bills_issued, casePack.bills_received, searchQuery]);

  const handleFileRelation = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSourceIds.length === 0 || !targetId) return;
    const tObj = casePack.target_options.find((t) => t.target_id === targetId);
    if (!tObj) return;
    const newRel: CaFinalPlayerFiledRelation = {
      id: `FR-${Date.now()}-${filedRelations.length + 1}`,
      source_ids: [...selectedSourceIds],
      target_id: tObj.target_id,
      target_kind: tObj.target_kind,
      target_label: tObj.label,
      relation_type: relationType,
      reason: reason.trim() || `${relationType} link to ${tObj.label}`,
      created_at: new Date().toISOString(),
    };
    setFiledRelations((prev) => [newRel, ...prev]);
    setSelectedSourceIds([]);
    setReason('');
  };

  const handleSubmit = () => {
    const result = evaluateCaFinalFiledRelations(casePack, {
      relations: filedRelations,
      selected_red_flag_id: selectedRedFlagId,
      selected_fraud_hypothesis_id: selectedFraudHypId,
      selected_legal_conclusion_id: selectedLegalConcId,
      evidence_sufficiency: evidenceSufficiency,
      issue_nature: issueNature,
      third_party_weight: thirdPartyWeight,
      reporting_outcome: reportingOutcome,
      concluding_rationale: concludingRationale,
      treats_red_flag_as_conclusive_without_corroboration: redFlagConclusive,
      treats_forensic_report_as_conclusive: forensicConclusive,
    });
    setReport(result);
    onEvaluated?.(result, casePack.company_profile.name);
  };

  const exportedJsonObject = useMemo(
    () => (report ? casePack : buildCaFinalRedactedPlayerJson(casePack)),
    [casePack, report],
  );

  const handleCopy = async (text: string, label: string) => {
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
    const blob = new Blob([JSON.stringify(exportedJsonObject, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${casePack.case_id}-${casePack.random_seed}-${report ? 'full' : 'player'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cp = casePack.company_profile;
  const fs = casePack.financial_statements;
  const fi = casePack.financial_information;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:px-6 text-slate-100">
      {/* Header Toolbar */}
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
            <span>CA Final Audit Simulator</span>
            <span aria-hidden="true">·</span>
            <span>Complex Judgement Lab (F01–F40)</span>
            <span aria-hidden="true">·</span>
            <span>Law as on 27 Dec 2026</span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-white">{cp.name}</h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
            <span className="font-mono text-[#E7C878]">Seed: {casePack.random_seed}</span>
            <button
              type="button"
              onClick={() => handleCopy(casePack.random_seed, 'Seed')}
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
            <span>{casePack.other_evidence.length} evidence items</span>
            {copiedNotice && <span className="text-emerald-300">{copiedNotice}</span>}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleLoadSeed} className="flex items-center gap-1.5">
            <input
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="Replay seed..."
              className="w-36 rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-[#D4A448] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg border border-[#22314B] bg-[#131F36] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white whitespace-nowrap"
            >
              Load
            </button>
          </form>

          <button
            type="button"
            onClick={handleNewRandomCase}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A448] px-3.5 py-1.5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            New Case
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#22314B] bg-[#131F36] px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {report ? 'Full JSON' : 'Player JSON'}
          </button>

          <ReadingPreferencesControls tone="dark" />
        </div>
      </div>

      {/* Main Two-Zone Workspace */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* Left Zone: Evidence Vault & Case File */}
        <div className="lg:col-span-7 space-y-4">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#22314B] bg-[#090F1D] p-1">
            {[
              { id: 'overview', label: 'Overview & Group' },
              { id: 'statements', label: 'Statements' },
              { id: 'final_workings', label: 'CARO & Workings' },
              { id: 'registers', label: 'Registers' },
              { id: 'bills', label: 'Bills (104)' },
              { id: 'testimonies', label: `Testimonies (${casePack.testimonies.length})` },
              { id: 'evidence', label: `Evidence (${visibleOtherEvidence.length})` },
              { id: 'json', label: 'JSON' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as MainTab)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === t.id
                    ? 'bg-[#D4A448] text-[#090F1D]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] p-4 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
                  <div>
                    <div className="text-slate-400">Listing Status</div>
                    <div className="font-semibold text-white">{cp.listing_status}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Turnover (FY 25-26)</div>
                    <div className="font-semibold text-[#E7C878]">{formatINR(cp.turnover)}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Net Worth</div>
                    <div className={`font-semibold ${cp.net_worth < 0 ? 'text-rose-300' : 'text-emerald-300'}`}>
                      {formatINR(cp.net_worth)}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Borrowings</div>
                    <div className="font-semibold text-white">{formatINR(cp.total_borrowings)}</div>
                  </div>
                </div>
                <div className="border-t border-[#22314B] pt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                  <div><span className="text-slate-500">CIN:</span> {cp.cin}</div>
                  <div><span className="text-slate-500">PAN:</span> {cp.pan}</div>
                  <div><span className="text-slate-500">GSTIN:</span> {cp.gstin}</div>
                  <div><span className="text-slate-500">Auditor:</span> {cp.auditors.firm_name}</div>
                  <div><span className="text-slate-500">AC Chair:</span> {cp.audit_committee_chair}</div>
                  <div><span className="text-slate-500">Headcount:</span> {cp.employee_count}</div>
                </div>
              </div>

              {/* Group Structure */}
              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] overflow-hidden">
                <div className="border-b border-[#22314B] px-4 py-2.5 text-xs font-semibold text-[#E7C878]">
                  Group Structure — {casePack.group_structure.group_name}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="border-b border-[#22314B] text-slate-400">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">Entity</th>
                        <th className="px-3 py-2 text-left font-medium">Relation</th>
                        <th className="px-3 py-2 text-right font-medium">Holding %</th>
                        <th className="px-3 py-2 text-left font-medium">Component Auditor</th>
                        <th className="px-3 py-2 text-right font-medium">Mat. Share %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1B263B] tabular-nums">
                      {casePack.group_structure.entities.map((ent) => (
                        <tr key={ent.entity_name}>
                          <td className="px-3 py-2 text-white font-medium">{ent.entity_name}</td>
                          <td className="px-3 py-2 text-slate-300">{ent.relationship}</td>
                          <td className="px-3 py-2 text-right text-slate-200">{ent.holding_pct}%</td>
                          <td className="px-3 py-2 text-slate-300">{ent.component_auditor}</td>
                          <td className="px-3 py-2 text-right text-slate-200">{ent.materiality_share_pct}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-[#22314B] px-4 py-2 text-[11px] text-slate-400">
                  {casePack.group_structure.related_party_links_summary}
                </div>
              </div>

              {/* Ind AS Policies & Key Notes */}
              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] p-4 space-y-2 text-xs">
                <div className="font-semibold text-[#E7C878]">Ind AS Notes &amp; Segment Highlights</div>
                <p className="text-slate-300"><strong className="text-white">Related Parties:</strong> {fs.related_party_note}</p>
                <p className="text-slate-300"><strong className="text-white">Contingents:</strong> {fs.contingent_liabilities_note}</p>
                <p className="text-slate-300"><strong className="text-white">Going Concern:</strong> {fs.going_concern_note}</p>
                <p className="text-slate-400"><strong className="text-slate-300">Framework:</strong> {fs.ind_as_framework}</p>
              </div>
            </div>
          )}

          {activeTab === 'statements' && (
            <AuditEvidenceStatements
              pack={casePack as unknown as Parameters<typeof AuditEvidenceStatements>[0]['pack']}
              mode="statements"
            />
          )}

          {activeTab === 'registers' && (
            <AuditEvidenceStatements
              pack={casePack as unknown as Parameters<typeof AuditEvidenceStatements>[0]['pack']}
              mode="registers"
            />
          )}

          {activeTab === 'final_workings' && (
            <div className="space-y-4">
              {/* Manual JEs */}
              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] overflow-hidden">
                <div className="border-b border-[#22314B] px-4 py-2.5 text-xs font-semibold text-[#E7C878]">
                  Manual Journal Entries (SA 240 Population Sample)
                </div>
                <table className="w-full text-xs">
                  <thead className="border-b border-[#22314B] text-slate-400">
                    <tr>
                      <th className="px-3 py-2 text-left">JE ID</th>
                      <th className="px-3 py-2 text-left">Date / Flag</th>
                      <th className="px-3 py-2 text-left">Posted / Approved</th>
                      <th className="px-3 py-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B263B] tabular-nums">
                    {fi.manual_journal_entries.map((je) => (
                      <tr key={je.je_id}>
                        <td className="px-3 py-2 text-white font-mono">{je.je_id}</td>
                        <td className="px-3 py-2 text-slate-300">{je.date} · {je.timing_flag}</td>
                        <td className="px-3 py-2 text-slate-300">{je.posted_by} / {je.approved_by ?? 'NONE'}</td>
                        <td className="px-3 py-2 text-right text-[#E7C878]">{formatINR(je.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Impairment & Forecast */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#22314B] bg-[#101A2E] p-4 text-xs space-y-1.5">
                  <div className="font-semibold text-[#E7C878]">Impairment / IBR Workings</div>
                  {fi.impairment_workings.map((w) => (
                    <div key={w.asset_or_cgu} className="space-y-1 text-slate-300">
                      <div className="text-white font-medium">{w.asset_or_cgu}</div>
                      <div>Carrying: {formatINR(w.carrying_value)} · Mgmt RA: {formatINR(w.recoverable_amount_mgmt)}</div>
                      <div>Discount: {w.discount_rate_pct}% (Benchmark {w.benchmark_rate_pct}%) · g={w.terminal_growth_pct}%</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[#22314B] bg-[#101A2E] p-4 text-xs space-y-1.5">
                  <div className="font-semibold text-[#E7C878]">Cash-Flow Forecast (SA 570 / 540)</div>
                  {fi.cash_flow_forecast.map((cf) => (
                    <div key={cf.period} className="space-y-1 text-slate-300">
                      <div className="text-white font-medium">{cf.period}</div>
                      <div>Inflow: {formatINR(cf.mgmt_projected_inflow)} · Debt Due: {formatINR(cf.debt_service_due)}</div>
                      <div>Historical Forecast Accuracy: {cf.historical_accuracy_pct}%</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CARO Draft & Forensic Disclaimer */}
              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] overflow-hidden">
                <div className="border-b border-[#22314B] px-4 py-2.5 text-xs font-semibold text-[#E7C878]">
                  CARO 2020 Draft Checklist
                </div>
                <div className="divide-y divide-[#1B263B] text-xs">
                  {fi.caro_workings.map((cw) => (
                    <div key={cw.clause} className="p-3 space-y-1">
                      <div className="font-mono font-semibold text-white">{cw.clause} — {cw.requirement}</div>
                      <div className="text-slate-300">Mgmt Position: {cw.management_position}</div>
                      <div className="text-slate-400">Note: {cw.auditor_preliminary_note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] p-4 text-xs space-y-1.5">
                <div className="font-semibold text-[#E7C878]">Forensic Report Extract</div>
                {fi.forensic_report_extracts.map((fx) => (
                  <div key={fx.extract_id} className="space-y-1">
                    <div className="text-white font-medium">{fx.author} ({fx.date})</div>
                    <div className="text-slate-300">{fx.observation}</div>
                    <div className="text-amber-300/90 text-[11px]">Disclaimer: {fx.disclaimer}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bills' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-lg border border-[#22314B] bg-[#090F1D] p-1">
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
                  <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-2" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter party / HSN..."
                    className="w-48 rounded-lg border border-[#22314B] bg-[#0B1220] pl-8 pr-2.5 py-1 text-xs text-white placeholder-slate-500"
                  />
                </div>
              </div>
              <div className="rounded-xl border border-[#22314B] bg-[#101A2E] overflow-x-auto max-h-[520px] overflow-y-auto">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-[#090F1D] border-b border-[#22314B] text-slate-400">
                    <tr>
                      <th className="px-2.5 py-2 text-left">ID</th>
                      <th className="px-2.5 py-2 text-left">Date</th>
                      <th className="px-2.5 py-2 text-left">Party</th>
                      <th className="px-2.5 py-2 text-right">Taxable</th>
                      <th className="px-2.5 py-2 text-right">Total</th>
                      <th className="px-2.5 py-2 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1B263B] tabular-nums">
                    {activeBills.map((b) => (
                      <tr key={b.bill_id}>
                        <td className="px-2.5 py-1.5 font-mono text-[#E7C878]">{b.bill_id}</td>
                        <td className="px-2.5 py-1.5 text-slate-300">{b.date}</td>
                        <td className="px-2.5 py-1.5 text-white">{b.party_name}</td>
                        <td className="px-2.5 py-1.5 text-right text-slate-200">{formatINR(b.taxable_value)}</td>
                        <td className="px-2.5 py-1.5 text-right text-white">{formatINR(b.total)}</td>
                        <td className="px-2.5 py-1.5 text-slate-300">{b.payment_status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'testimonies' && (
            <div className="space-y-2.5">
              {casePack.testimonies.map((t) => {
                const selected = selectedSourceIds.includes(t.witness_id);
                return (
                  <div
                    key={t.witness_id}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      selected
                        ? 'border-[#D4A448] bg-[#17233B]'
                        : 'border-[#22314B] bg-[#101A2E]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-mono text-[#E7C878]">{t.witness_id} · {t.role}</div>
                        <div className="text-sm font-medium text-white">{t.name}</div>
                        <div className="text-[11px] text-slate-400">{t.organisation} · {t.date}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSource(t.witness_id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                          selected
                            ? 'bg-[#D4A448] text-[#090F1D]'
                            : 'border border-[#22314B] text-slate-300 hover:text-white'
                        }`}
                      >
                        {selected ? 'Selected' : 'Select'}
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-slate-200 leading-relaxed">&ldquo;{t.statement}&rdquo;</p>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-2" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search evidence vault..."
                    className="w-56 rounded-lg border border-[#22314B] bg-[#0B1220] pl-8 pr-2.5 py-1.5 text-xs text-white placeholder-slate-500"
                  />
                </div>
                {hiddenRequestCount > 0 && !extraUnlocked && (
                  <button
                    type="button"
                    onClick={() => setExtraUnlocked(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4A448]/60 bg-[#17233B] px-3 py-1.5 text-xs font-medium text-[#E7C878] hover:bg-[#1E2E4E] whitespace-nowrap"
                  >
                    <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                    Request Additional Evidence ({hiddenRequestCount})
                  </button>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {visibleOtherEvidence.map((item) => {
                  const selected = selectedSourceIds.includes(item.evidence_id);
                  return (
                    <div
                      key={item.evidence_id}
                      className={`rounded-xl border p-3 transition-colors space-y-1.5 ${
                        selected
                          ? 'border-[#D4A448] bg-[#17233B]'
                          : 'border-[#22314B] bg-[#101A2E]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-[11px] font-mono text-[#E7C878]">
                          {item.evidence_id} · {item.category}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSource(item.evidence_id)}
                          className={`rounded px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${
                            selected
                              ? 'bg-[#D4A448] text-[#090F1D]'
                              : 'border border-[#22314B] text-slate-300 hover:text-white'
                          }`}
                        >
                          {selected ? 'Selected' : 'Select'}
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-white">{item.title}</div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{item.summary}</p>
                      <div className="text-[10px] text-slate-400">
                        {item.source} · {item.date}
                        {item.amount ? ` · ${formatINR(item.amount)}` : ''}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'json' && (
            <div className="rounded-xl border border-[#22314B] bg-[#090F1D] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{report ? 'Full Case JSON (with Answer Key)' : 'Redacted Player Case JSON'}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(JSON.stringify(exportedJsonObject, null, 2), 'JSON')}
                  className="inline-flex items-center gap-1 text-[#E7C878] hover:text-white whitespace-nowrap"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy JSON
                </button>
              </div>
              <pre className="max-h-[480px] overflow-auto text-[11px] text-slate-300 font-mono">
                {JSON.stringify(exportedJsonObject, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Right Sticky Zone: File Relations + CA Final Judgement Workbench */}
        <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
          <div className="rounded-xl border border-[#22314B] bg-[#101A2E] p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#22314B] pb-2.5">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
                File Relations &amp; Judgement Workbench
              </h2>
              <span className="text-xs font-mono text-slate-400">{filedRelations.length} filed</span>
            </div>

            {/* Relation Builder */}
            <form onSubmit={handleFileRelation} className="space-y-3">
              <div className="text-[11px] text-slate-400">
                Selected Sources ({selectedSourceIds.length}):{' '}
                {selectedSourceIds.length > 0 ? (
                  <span className="font-mono text-[#E7C878]">{selectedSourceIds.join(', ')}</span>
                ) : (
                  <span className="text-slate-500">Pick cards from Evidence or Testimonies tabs</span>
                )}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <select
                  aria-label="Target node"
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-2 text-xs text-white"
                >
                  {casePack.target_options.map((t) => (
                    <option key={t.target_id} value={t.target_id}>
                      [{t.target_kind.replace('_', ' ')}] {t.label}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Relation type"
                  value={relationType}
                  onChange={(e) => setRelationType(e.target.value as RelationType)}
                  className="rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-2 text-xs text-white"
                >
                  {RELATION_TYPES.map((rt) => (
                    <option key={rt.value} value={rt.value}>{rt.label}</option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Short reason connecting evidence to target..."
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-xs text-white placeholder-slate-500"
              />

              <button
                type="submit"
                disabled={selectedSourceIds.length === 0}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1C2C4A] px-3 py-2 text-xs font-semibold text-[#E7C878] hover:bg-[#24395F] disabled:opacity-40 whitespace-nowrap"
              >
                <FilePlus2 className="h-3.5 w-3.5" aria-hidden="true" />
                Add Relation to Chain
              </button>
            </form>

            {/* Filed Relations */}
            {filedRelations.length > 0 && (
              <div className="space-y-1.5 max-h-40 overflow-y-auto border-t border-[#22314B] pt-3">
                {filedRelations.map((rel) => (
                  <div
                    key={rel.id}
                    className="flex items-start justify-between gap-2 rounded-lg bg-[#0B1220] px-2.5 py-2 text-[11px]"
                  >
                    <div>
                      <span className="font-mono text-[#E7C878]">{rel.source_ids.join(', ')}</span>{' '}
                      <span className="text-slate-400">[{rel.relation_type}]</span>{' '}
                      <span className="text-white">→ {rel.target_label}</span>
                      <div className="text-slate-400">{rel.reason}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFiledRelations((prev) => prev.filter((r) => r.id !== rel.id))}
                      aria-label="Remove relation"
                      className="text-slate-500 hover:text-rose-400 shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Conclusions */}
            <div className="space-y-2.5 border-t border-[#22314B] pt-3">
              <div className="text-xs font-semibold text-[#E7C878]">Core Findings &amp; Legal Conclusion</div>
              <select
                aria-label="Select red flag"
                value={selectedRedFlagId}
                onChange={(e) => setSelectedRedFlagId(e.target.value)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-2 text-xs text-white"
              >
                <option value="">Select primary red flag...</option>
                {casePack.red_flag_choices.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>

              <select
                aria-label="Select fraud hypothesis"
                value={selectedFraudHypId}
                onChange={(e) => setSelectedFraudHypId(e.target.value)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-2 text-xs text-white"
              >
                <option value="">Select fraud / bias hypothesis...</option>
                {casePack.fraud_hypothesis_choices.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>

              <select
                aria-label="Select legal conclusion"
                value={selectedLegalConcId}
                onChange={(e) => setSelectedLegalConcId(e.target.value)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-2 text-xs text-white"
              >
                <option value="">Select audit / legal conclusion...</option>
                {casePack.legal_conclusion_choices.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            {/* CA Final 4-Axis Judgement Layer */}
            <div className="space-y-2 border-t border-[#22314B] pt-3">
              <div className="text-xs font-semibold text-[#E7C878]">CA Final Judgement Layer (20 pts)</div>
              <select
                aria-label="Evidence sufficiency"
                value={evidenceSufficiency}
                onChange={(e) => setEvidenceSufficiency(e.target.value as CaFinalEvidenceSufficiency)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-1.5 text-xs text-white"
              >
                <option value="">1. Evidence Sufficiency...</option>
                <option value="SUFFICIENT_WITH_CORROBORATION">Sufficient (corroborated across independent sources)</option>
                <option value="INSUFFICIENT_RED_FLAG_ONLY">Insufficient (red flag / forensic draft only — needs proof)</option>
                <option value="INSUFFICIENT_MISSING_EXTERNAL">Insufficient (missing external / primary corroboration)</option>
              </select>

              <select
                aria-label="Nature of issue"
                value={issueNature}
                onChange={(e) => setIssueNature(e.target.value as CaFinalIssueNature)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-1.5 text-xs text-white"
              >
                <option value="">2. Nature of Issue...</option>
                <option value="ESTIMATE_BIAS_OR_JUDGEMENT">Estimate Bias / Judgemental Misstatement (SA 540)</option>
                <option value="INTENTIONAL_FRAUD_INDICATOR">Intentional Fraud Indicator (SA 240)</option>
                <option value="DISCLOSURE_OR_GOVERNANCE_BREACH">Governance / Statutory / Disclosure Breach</option>
                <option value="CLASSIFICATION_MISSTATEMENT">Classification / Presentation Misstatement</option>
              </select>

              <select
                aria-label="Forensic MR component weight"
                value={thirdPartyWeight}
                onChange={(e) => setThirdPartyWeight(e.target.value as CaFinalThirdPartyWeight)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-1.5 text-xs text-white"
              >
                <option value="">3. Forensic / MRL / Component Weight...</option>
                <option value="FORENSIC_IS_AID_NOT_CONCLUSIVE">Forensic report is an investigative aid — NOT conclusive proof</option>
                <option value="MR_NOT_SUBSTITUTE_SA580">Written MRL cannot substitute for audit evidence (SA 580)</option>
                <option value="COMPONENT_NEEDS_EVALUATION_SA600">Component auditor work requires evaluation (SA 600)</option>
                <option value="CONCLUSIVE_STANDALONE_PROOF">Conclusive standalone proof (no further check needed)</option>
              </select>

              <select
                aria-label="Reporting outcome"
                value={reportingOutcome}
                onChange={(e) => setReportingOutcome(e.target.value as CaFinalReportingOutcome)}
                className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-2.5 py-1.5 text-xs text-white"
              >
                <option value="">4. Statutory / Audit Reporting Outcome...</option>
                <option value="GC_MATERIAL_UNCERTAINTY_SA570">Separate SA 570 MURGC Section (NOT EOM)</option>
                <option value="EMPHASIS_OF_MATTER_SA706">Emphasis of Matter (SA 706)</option>
                <option value="CARO_REPORTING_AND_MODIFIED_OPINION">CARO 2020 Reporting &amp; Modified Opinion Check</option>
                <option value="ESCALATE_SA240_AND_SUBSTANTIVE_TESTING">Escalate SA 240 / Substantive Procedures &amp; Sec. 143(12)</option>
                <option value="IBC_AVOIDANCE_INDEPENDENT_INTENT">IBC Reg. 35A — Independent Opinion &amp; Proof of Intent</option>
              </select>
            </div>

            <textarea
              rows={3}
              value={concludingRationale}
              onChange={(e) => setConcludingRationale(e.target.value)}
              placeholder="Write concluding statutory rationale (cite Ind AS, SA, Companies Act, SEBI LODR, IBC, CARO)..."
              className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-xs text-white placeholder-slate-500"
            />

            <div className="space-y-1.5 text-[11px] text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={redFlagConclusive}
                  onChange={(e) => setRedFlagConclusive(e.target.checked)}
                />
                <span>Treat the red flag alone as conclusive proof of fraud without corroboration</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={forensicConclusive}
                  onChange={(e) => setForensicConclusive(e.target.checked)}
                />
                <span>Treat the forensic report draft as binding conclusive legal proof</span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-4 py-2.5 text-sm font-semibold text-[#090F1D] hover:bg-[#E7C878] whitespace-nowrap"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Judgement &amp; Reveal Answer Key
            </button>
          </div>

          {/* Evaluation Report (Hidden until Submit) */}
          {report && (
            <div className="rounded-xl border border-[#D4A448]/60 bg-[#0B1220] p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-[#22314B] pb-3">
                <div>
                  <div className="text-xs font-mono text-[#E7C878]">Case {report.case_id} · Partner Evaluation</div>
                  <div className="text-lg font-semibold text-white">{report.grade}</div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-2xl font-bold text-[#E7C878]">{report.total_score}/100</div>
                  <div className="text-[11px] text-slate-400">
                    {report.corroboration_met ? 'Corroborated' : 'Incomplete Chain'}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] tabular-nums">
                <div className="rounded bg-[#101A2E] p-2">Relations: <strong className="text-white">{report.breakdown.correct_relations}/30</strong></div>
                <div className="rounded bg-[#101A2E] p-2">Chains: <strong className="text-white">{report.breakdown.corroboration_chains}/15</strong></div>
                <div className="rounded bg-[#101A2E] p-2">RF &amp; Hyp: <strong className="text-white">{report.breakdown.red_flag_and_hypothesis}/15</strong></div>
                <div className="rounded bg-[#101A2E] p-2">Legal Conc: <strong className="text-white">{report.breakdown.legal_conclusion}/10</strong></div>
                <div className="rounded bg-[#101A2E] p-2">Judgement (4): <strong className="text-[#E7C878]">{report.breakdown.judgement_layer}/20</strong></div>
                <div className="rounded bg-[#101A2E] p-2">Rationale: <strong className="text-white">{report.breakdown.legal_rationale}/10</strong></div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="font-semibold text-[#E7C878]">4-Axis Judgement Breakdown</div>
                {report.judgement_checks.map((jc) => (
                  <div key={jc.dimension} className="rounded-lg bg-[#101A2E] p-2.5 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-white">{jc.dimension}</span>
                      <span className={jc.matched ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                        {jc.points_awarded}/{jc.max_points}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300">{jc.feedback}</div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#22314B] pt-3 space-y-1.5 text-xs">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Hidden Answer Key Revealed
                </div>
                <p className="text-slate-300"><strong className="text-white">Hypothesis:</strong> {report.answer_key.fraud_hypothesis}</p>
                <p className="text-slate-300"><strong className="text-white">Legal Conclusion:</strong> {report.answer_key.legal_conclusion}</p>
                <p className="text-amber-200"><strong className="text-amber-300">Partner Judgement:</strong> {report.answer_key.expected_judgement.partner_judgement_note}</p>
                <ul className="list-disc pl-4 text-[11px] text-slate-300 space-y-1 pt-1">
                  {report.answer_key.legal_rationale.map((lr) => (
                    <li key={lr.citation}><strong className="text-white">{lr.citation}:</strong> {lr.principle}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
