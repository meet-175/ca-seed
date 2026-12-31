import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calculator,
  CheckCircle2,
  FileCheck2,
  FileText,
  Network,
  Scale,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import {
  buildSa550EvidenceDocs,
  SA550_BOARD_MINUTES,
  SA550_CFO_EMAIL,
  SA550_CORROBORATIVE_QUERIES,
  SA550_DISCLOSURE_ITEMS,
  SA550_DOC_ROUTE_MAP,
  SA550_FAMILY_TREE_CARDS,
  SA550_PRESSURE_QUOTES,
  SA550_PRIOR_YEAR_NOTE,
  SA550_QUICK_SEARCH_TARGETS,
  SA550_REGISTRY_RECORDS,
  SA550_SHAREHOLDERS,
  SA550_TX2_ASSESSMENT_OPTIONS,
  SA550_TX2_SUPPORTING_DOCS,
  SA550_TX3_METRICS,
  SA550_TX4_VALUATION_META,
  SA550_TX_TABS,
  Sa550StageId,
  Sa550TxTabId,
} from '../data/workbenches/sa550Data';
import { DeskDocument, DeskGameState, QueryRecipient } from '../types/desk';

interface Sa550RelatedPartiesWorkbenchProps {
  doc: DeskDocument;
  state: DeskGameState;
  onUpdateState: (updater: (prev: DeskGameState) => DeskGameState) => void;
  onNotify: (msg: string) => void;
  onOpenQueryWithPreset: (
    recipient: QueryRecipient,
    templateId?: string
  ) => void;
  onOpenDoc: (docId: string) => void;
}

function appendProc(existing: string, line: string): string {
  if (existing.includes(line)) return existing;
  return existing.trim() ? `${existing.trim()}\n• ${line}` : `• ${line}`;
}

export function Sa550RelatedPartiesWorkbench({
  doc,
  state,
  onUpdateState,
  onNotify,
  onOpenQueryWithPreset,
  onOpenDoc,
}: Sa550RelatedPartiesWorkbenchProps) {
  const s = state.sa550;
  const [stage, setStage] = useState<Sa550StageId>('mapper');
  const [txTab, setTxTab] = useState<Sa550TxTabId>('tx1');
  const [searchError, setSearchError] = useState<string | null>(null);
  const [interestInput, setInterestInput] = useState<string>('13.5');

  useEffect(() => {
    const route = SA550_DOC_ROUTE_MAP[doc.id];
    if (route) {
      setStage(route.stage);
      if (route.txTab) setTxTab(route.txTab);
    }
  }, [doc.id]);

  const sriBalajiSearched = s.searchedCompanies.includes('sri-balaji');
  const sundarSearched = s.searchedCompanies.includes('sundar-yarns');
  const kaveriTradersSearched = s.searchedCompanies.includes('kaveri-traders');
  const sriBalajiMapped = s.mappedRelatedParties.includes('sri-balaji');
  const sundarMapped = s.mappedRelatedParties.includes('sundar-yarns');

  const quantifiedMisstatementLakhs =
    (s.tx2PremiumLogged ? 24 : 0) +
    (s.tx3InterestLogged ? 13.5 : 0) +
    (s.tx4OvervaluationLogged ? 60 : 0);

  const all5DisclosuresMaterial = SA550_DISCLOSURE_ITEMS.every(
    (item) => s.disclosureAssessments[item.id] === 'material'
  );

  const handleRunRegistrySearch = (overrideQuery?: string) => {
    const raw = (overrideQuery ?? s.searchQuery).trim();
    if (!raw) {
      setSearchError(
        'Enter a company name (e.g. "Sri Balaji Traders", "Sundar Yarns", "Kaveri Traders") or director name (e.g. "Rajesh Agarwal").'
      );
      return;
    }
    const lower = raw.toLowerCase();
    const matched = SA550_REGISTRY_RECORDS.filter(
      (r) =>
        r.companyName.toLowerCase().includes(lower) ||
        r.keywords.some((k) => lower.includes(k) || k.includes(lower))
    );
    if (matched.length === 0) {
      setSearchError(
        `No MCA record matched "${raw}". Try searching "Sri Balaji Traders", "Sundar Yarns", "Kaveri Traders", or "Rajesh Agarwal".`
      );
      return;
    }

    const primary =
      matched.find((m) => m.companyName.toLowerCase().includes(lower)) ??
      matched[0];
    const alreadySearched = s.searchedCompanies.includes(primary.id);
    const isFreeBonusSearch =
      !alreadySearched &&
      s.searchedCompanies.length === 0 &&
      state.consequences.sa505AddressFlagged;
    const tokenCost = alreadySearched || isFreeBonusSearch ? 0 : 1;

    if (tokenCost > state.timeTokens) {
      setSearchError(
        'Not enough Time Tokens (need 1 Token) to run another registry search.'
      );
      return;
    }

    setSearchError(null);
    onUpdateState((prev) => {
      const nextSearched = prev.sa550.searchedCompanies.includes(primary.id)
        ? prev.sa550.searchedCompanies
        : [...prev.sa550.searchedCompanies, primary.id];
      const bothUndisclosedSearched =
        nextSearched.includes('sri-balaji') &&
        nextSearched.includes('sundar-yarns');

      return {
        ...prev,
        timeTokens: Math.max(0, prev.timeTokens - tokenCost),
        skepticism:
          !alreadySearched && !primary.disclosedByMgmt
            ? Math.min(100, prev.skepticism + 6)
            : prev.skepticism,
        sa550: {
          ...prev.sa550,
          searchQuery: raw,
          searchedCompanies: nextSearched,
          acceptedMgmtListTrap: false,
        },
        consequences: {
          ...prev.consequences,
          sa550RelatedPartiesFound:
            prev.consequences.sa550RelatedPartiesFound ||
            bothUndisclosedSearched,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...prev.workingPapers['WP-E4'],
            procedure: appendProc(
              prev.workingPapers['WP-E4'].procedure,
              `Searched MCA Corporate Registry for ${primary.companyName} (CIN ${primary.cin}): ${primary.findingSummary}`
            ),
          },
        },
      };
    });

    onNotify(
      alreadySearched
        ? `Showing cached MCA Corporate Registry record for ${primary.companyName}.`
        : isFreeBonusSearch
        ? `SA 505 Shared-Address Bonus (0 Tokens)! Uncovered ${primary.companyName} — add it to your Relationship Map!`
        : `MCA Corporate Registry hit for ${primary.companyName} (−1 Time Token). Review directors & add to Relationship Map!`
    );
  };

  const handleAddPartyToMap = (
    id: 'sri-balaji' | 'sundar-yarns' | 'kaveri-traders'
  ) => {
    if (s.mappedRelatedParties.includes(id)) return;
    const rec = SA550_REGISTRY_RECORDS.find((r) => r.id === id);
    if (!rec) return;

    onUpdateState((prev) => {
      const nextMapped = [...prev.sa550.mappedRelatedParties, id];
      const bothFound =
        nextMapped.includes('sri-balaji') && nextMapped.includes('sundar-yarns');
      return {
        ...prev,
        evidenceQuality: Math.min(100, prev.evidenceQuality + 5),
        sa550: {
          ...prev.sa550,
          mappedRelatedParties: nextMapped,
          acceptedMgmtListTrap: false,
        },
        consequences: {
          ...prev.consequences,
          sa550RelatedPartiesFound:
            prev.consequences.sa550RelatedPartiesFound || bothFound,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...prev.workingPapers['WP-E4'],
            procedure: appendProc(
              prev.workingPapers['WP-E4'].procedure,
              `Added ${rec.companyName} to SA 550 Relationship Map (${rec.indAs24Relationship}).`
            ),
          },
        },
      };
    });
    onNotify(`${rec.companyName} mapped onto the SA 550 Relationship Web!`);
  };

  const handleGenerateEvidencePack = () => {
    const generated = buildSa550EvidenceDocs(
      state.auditDay,
      quantifiedMisstatementLakhs
    );

    onUpdateState((prev) => {
      const wp = prev.workingPapers['WP-E4'];
      const existingIds = new Set(prev.inbox.map((d) => d.id));
      const nextInbox = [
        ...generated.filter((d) => !existingIds.has(d.id)),
        ...prev.inbox.map((d) => generated.find((g) => g.id === d.id) ?? d),
      ];
      const attached = new Set(wp.attachedDocIds);
      generated.forEach((d) => attached.add(d.id));
      if (prev.sa550.shareholderRegisterInspected) {
        attached.add('doc-wpe4-shareholders');
      }
      if (prev.sa550.boardMinutesInspected) {
        attached.add('doc-wpe4-board-mins');
      }

      return {
        ...prev,
        auditDay: Math.max(prev.auditDay, 21),
        inbox: nextInbox,
        sa550: {
          ...prev.sa550,
          mapScheduleGenerated: true,
          txScheduleGenerated: true,
          disclosureLogGenerated: true,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-E4': {
            ...wp,
            attachedDocIds: Array.from(attached),
            procedure: appendProc(
              wp.procedure,
              'Compiled and attached SA 550 Corporate Registry Relationship Map, Arm’s Length & Independent Valuation Schedule, and Ind AS 24 Disclosure Gap Log (₹11.7 Cr undisclosed / ₹97.5L quantified misstatements).'
            ),
          },
        },
      };
    });

    onNotify(
      'Generated & attached all 3 SA 550 schedules to WP-E4 Evidence Obtained! Complete Objective & Conclusion below and submit to Engagement Partner Meera.'
    );
  };

  const renderStageRibbon = (isStandaloneDoc = false) => {
    const mappedHidden = s.mappedRelatedParties.filter(
      (x) => x !== 'kaveri-traders'
    ).length;
    const tabs: { id: Sa550StageId; label: string }[] = [
      { id: 'mapper', label: `1. Relationship Map (${mappedHidden}/2)` },
      { id: 'transactions', label: '2. 4-Tx Arm’s Length Lab' },
      { id: 'disclosures', label: '3. Ind AS 24 Gaps' },
      { id: 'pressure', label: '4. MD & Partner Pushback' },
      { id: 'pack', label: '5. WP-E4 Evidence Pack' },
    ];
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStage(tab.id);
                if (isStandaloneDoc) onOpenDoc('doc-wpe4-mgmt-list');
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                !isStandaloneDoc && stage === tab.id
                  ? 'bg-[#0F2942] text-white'
                  : 'text-slate-600 hover:text-[#0F2942] hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono text-slate-600 tabular-nums">
          RPT Misstatements:{' '}
          <strong className="text-[#B91C1C]">
            ₹{quantifiedMisstatementLakhs.toFixed(1)}L
          </strong>{' '}
          / ₹97.5L
        </div>
      </div>
    );
  };

  // ==================== STANDALONE DOCUMENT VIEWERS ====================
  if (doc.id === 'doc-wpe4-shareholders') {
    return (
      <div className="space-y-4 text-xs">
        {renderStageRibbon(true)}
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div>
              <div className="font-mono text-[11px] text-slate-500">
                REGISTER OF MEMBERS (SECTION 88) · AS AT MARCH 31, 2026
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Kaveri Spinning &amp; Weaves Ltd. — Equity Shareholding Pattern
              </h3>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Certified by Company Secretary
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-[11px] font-mono text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-2 px-3">Shareholder Name</th>
                  <th className="py-2 px-3">Relationship / Category</th>
                  <th className="py-2 px-3 text-right">Holding %</th>
                  <th className="py-2 px-3 text-right">Audit Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SA550_SHAREHOLDERS.map((sh) => (
                  <tr
                    key={sh.name}
                    className={
                      sh.flagged ? 'bg-red-50/70' : 'hover:bg-slate-50/70'
                    }
                  >
                    <td className="py-2.5 px-3 font-semibold text-[#0F172A]">
                      {sh.name}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{sh.relation}</td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">
                      {sh.stake}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {sh.flagged ? (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateState((prev) => ({
                              ...prev,
                              skepticism: prev.sa550.shareholding7PercentNoted
                                ? prev.skepticism
                                : Math.min(100, prev.skepticism + 6),
                              sa550: {
                                ...prev.sa550,
                                shareholderRegisterInspected: true,
                                shareholding7PercentNoted: true,
                              },
                              consequences: {
                                ...prev.consequences,
                                sa550Shareholding7Noted: true,
                              },
                              workingPapers: {
                                ...prev.workingPapers,
                                'WP-E4': {
                                  ...prev.workingPapers['WP-E4'],
                                  procedure: appendProc(
                                    prev.workingPapers['WP-E4'].procedure,
                                    'Inspected Shareholder_Register_FY26.pdf: identified Sri Balaji Traders holds 7% equity in Kaveri Spinning — must be disclosed under Ind AS 24 & Schedule III.'
                                  ),
                                },
                              },
                            }));
                            onNotify(
                              'Flagged Sri Balaji Traders’ 7% equity shareholding! Feeds Ind AS 24 Disclosure Gap Analysis & prevents Red Pen #8.'
                            );
                          }}
                          className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer whitespace-nowrap ${
                            s.shareholding7PercentNoted
                              ? 'bg-[#047857] text-white'
                              : 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                          }`}
                        >
                          {s.shareholding7PercentNoted
                            ? '✓ 7% Shareholding Flagged'
                            : 'Flag 7% Related-Party Holding'}
                        </button>
                      ) : (
                        <span className="text-[11px] font-mono text-slate-400">
                          Noted
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 rounded border border-amber-200 bg-amber-50/70 text-[#92400E] flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>SA 550 Clue:</strong> Anil Khanna’s family (68%) plus{' '}
              <strong>Sri Balaji Traders (7%)</strong> equals{' '}
              <strong>75% promoter-linked control</strong>!
            </span>
            <button
              type="button"
              onClick={() => {
                setStage('mapper');
                onOpenDoc('doc-wpe4-mgmt-list');
              }}
              className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              Open Corporate Registry Search →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wpe4-board-mins') {
    return (
      <div className="space-y-4 text-xs">
        {renderStageRibbon(true)}
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div>
              <div className="font-mono text-[11px] text-slate-500">
                {SA550_BOARD_MINUTES.meta}
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                {SA550_BOARD_MINUTES.title}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#B91C1C] font-semibold">
              {SA550_BOARD_MINUTES.flagLabel}
            </span>
          </div>

          <div className="p-3.5 rounded bg-[#F8FAFC] border border-slate-200 space-y-2 text-slate-700 leading-relaxed">
            <p>
              <strong>Resolution Noted:</strong>{' '}
              {SA550_BOARD_MINUTES.resolutionPrefix}
              <strong className="text-[#991B1B] bg-red-100 px-1 rounded">
                {SA550_BOARD_MINUTES.resolutionHighlight}
              </strong>
              {SA550_BOARD_MINUTES.resolutionSuffix}
            </p>
            <p>
              <strong>Interested Director Recusal:</strong>{' '}
              {SA550_BOARD_MINUTES.recusalPrefix}
              <strong>{SA550_BOARD_MINUTES.recusalHighlight}</strong>
              {SA550_BOARD_MINUTES.recusalSuffix}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                onUpdateState((prev) => ({
                  ...prev,
                  skepticism: prev.sa550.boardMinutesInspected
                    ? prev.skepticism
                    : Math.min(100, prev.skepticism + 5),
                  sa550: { ...prev.sa550, boardMinutesInspected: true },
                  workingPapers: {
                    ...prev.workingPapers,
                    'WP-E4': {
                      ...prev.workingPapers['WP-E4'],
                      procedure: appendProc(
                        prev.workingPapers['WP-E4'].procedure,
                        SA550_BOARD_MINUTES.procedureLine
                      ),
                    },
                  },
                }));
                onNotify(SA550_BOARD_MINUTES.notifyLogged);
              }}
              className={`px-3.5 py-1.5 rounded font-semibold cursor-pointer ${
                s.boardMinutesInspected
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
              }`}
            >
              {s.boardMinutesInspected
                ? '✓ Board Minutes Inspected & Logged (Prevents Red Pen #7)'
                : 'Log Undisclosed ₹4.20 Cr Property Sale to WP-E4'}
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenQueryWithPreset('Company Secretary', 'q-sa550-cs-board')
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#0F2942] text-[#0F2942] font-semibold bg-white hover:bg-slate-50 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Query Company Secretary on MD Recusal</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('transactions');
                setTxTab('tx4');
                onOpenDoc('doc-wpe4-mgmt-list');
              }}
              className="px-3 py-1.5 rounded border border-slate-300 text-slate-700 font-semibold bg-white hover:bg-slate-50 cursor-pointer"
            >
              Investigate Property Valuation (Tx 4) →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wpe4-prior-note') {
    return (
      <div className="space-y-4 text-xs">
        {renderStageRibbon(true)}
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3">
          <div className="border-b border-slate-200 pb-2">
            <div className="font-mono text-[11px] text-slate-500">
              {SA550_PRIOR_YEAR_NOTE.meta}
            </div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              {SA550_PRIOR_YEAR_NOTE.title}
            </h3>
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200 font-mono text-[11px] space-y-1.5 text-slate-700">
            {SA550_PRIOR_YEAR_NOTE.lines.map((line) => (
              <div key={line}>{line}</div>
            ))}
            <div className="pt-1.5 text-[#B91C1C] font-semibold">
              {SA550_PRIOR_YEAR_NOTE.omissionWarning}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded border border-slate-200 bg-[#F8FAFC]">
            <span className="text-slate-600">
              {state.consequences.sa210PriorAuditorContacted
                ? 'SA 210 Bonus Active: You contacted Engagement Partner Suresh Iyer on Day 0 — ask him why Sri Balaji was missed last year (+5 Skepticism)!'
                : 'You can query Prior Auditor Engagement Partner Suresh Iyer to corroborate whether management disclosed Sri Balaji last year.'}
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenQueryWithPreset(
                  'Prior Auditor (Engagement Partner Suresh Iyer)',
                  'q-sa550-prior-auditor'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {s.priorAuditorQueried
                  ? '✓ Prior Auditor Queried'
                  : 'Query Engagement Partner Suresh Iyer (+5 Skepticism)'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wpe4-cfo-email') {
    return (
      <div className="space-y-4 text-xs">
        {renderStageRibbon(true)}
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3">
          <div className="border-b border-slate-200 pb-2 flex flex-wrap justify-between gap-2">
            <div>
              <div className="font-semibold text-[#0F172A]">
                {SA550_CFO_EMAIL.from}
              </div>
              <div className="text-slate-500">{SA550_CFO_EMAIL.subject}</div>
            </div>
            <span className="font-mono text-[11px] text-[#B91C1C] font-semibold">
              {SA550_CFO_EMAIL.tag}
            </span>
          </div>
          <div className="p-3.5 rounded bg-[#F8FAFC] border border-slate-200 text-slate-700 leading-relaxed space-y-2">
            <p>{SA550_CFO_EMAIL.greeting}</p>
            <p>
              {SA550_CFO_EMAIL.bodyBefore}
              <strong>{SA550_CFO_EMAIL.bodyStrong}</strong>
              {SA550_CFO_EMAIL.bodyAfter}
            </p>
            <p>{SA550_CFO_EMAIL.signoff}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onOpenQueryWithPreset('Management / CFO', 'q-sa550-rpt')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#0F2942] text-white font-semibold cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Challenge CFO under Ind AS 24 (Firm &amp; Professional Tone)
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('mapper');
                onOpenDoc('doc-wpe4-mgmt-list');
              }}
              className="px-3 py-1.5 rounded border border-slate-300 text-slate-700 font-semibold cursor-pointer"
            >
              Verify Independently in Registry Mapper →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (
    doc.id === 'doc-wpe4-map-sched' ||
    doc.id === 'doc-wpe4-tx-sched' ||
    doc.id === 'doc-wpe4-disc-log'
  ) {
    return (
      <div className="space-y-4 text-xs">
        {renderStageRibbon(true)}
        <div className="p-4 rounded border border-emerald-200 bg-emerald-50/40 space-y-2.5">
          <div className="flex items-center gap-2 font-mono font-semibold text-[#065F46]">
            <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>GENERATED AUDIT SCHEDULE · {doc.filename}</span>
          </div>
          <p className="text-slate-700 leading-relaxed">{doc.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] tabular-nums pt-1">
            <div className="p-2.5 rounded bg-white border border-emerald-200">
              <div className="text-slate-500">Undisclosed RPTs</div>
              <div className="font-bold text-[#0F2942] text-sm">₹11.70 Cr</div>
            </div>
            <div className="p-2.5 rounded bg-white border border-emerald-200">
              <div className="text-slate-500">Quantified Misstatements</div>
              <div className="font-bold text-[#B91C1C] text-sm">
                ₹{quantifiedMisstatementLakhs.toFixed(1)}L
              </div>
            </div>
            <div className="p-2.5 rounded bg-white border border-emerald-200">
              <div className="text-slate-500">MD &amp; Partner Pushback</div>
              <div className="font-bold text-[#047857] text-sm">
                {s.mdPushbackChoice === 'resisted' &&
                s.raviPressureChoice === 'resisted'
                  ? 'Both Resisted ✓'
                  : s.mdPushbackChoice === 'resisted'
                  ? 'MD Resisted'
                  : 'Pending'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const txDoneFlags: Record<Sa550TxTabId, boolean> = {
    tx1: s.tx1DisclosureGapLogged,
    tx2: s.tx2PremiumLogged,
    tx3: s.tx3InterestLogged,
    tx4: s.tx4OvervaluationLogged,
  };

  // ==================== MAIN 5-STAGE SA 550 WORKBENCH ====================
  return (
    <div className="space-y-4 text-xs">
      {renderStageRibbon(false)}

      {(state.consequences.sa505AddressFlagged ||
        state.consequences.sa501SriBalajiSupplierFound) && (
        <div className="p-3 rounded border border-emerald-200 bg-emerald-50/50 text-[#065F46] space-y-1">
          <div className="font-mono font-semibold text-[11px]">
            PRIOR FIELDWORK CLUES CARRIED INTO WP-E4 (SA 550)
          </div>
          {state.consequences.sa505AddressFlagged && (
            <div>
              • <strong>SA 505 (WP-E1):</strong> Sri Balaji Traders shares
              Kaveri Spinning’s exact registered office (3rd Floor, Kaveri
              House, Coimbatore) — <strong>1st Registry Search FREE!</strong>
            </div>
          )}
          {state.consequences.sa501SriBalajiSupplierFound && (
            <div>
              • <strong>SA 501 (WP-02 Bin 07):</strong> Consignment Agreement
              Clause 4.2 revealed <strong>Sundar Yarns</strong> is a subsidiary
              of Sri Balaji Traders!
            </div>
          )}
        </div>
      )}

      {/* STAGE 1: RELATIONSHIP MAPPER & CORPORATE REGISTRY */}
      {stage === 'mapper' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 p-4 rounded border border-slate-200 bg-[#F8FAFC] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono font-semibold text-[#0F2942]">
                <Network className="w-4 h-4" aria-hidden="true" />
                <span>SA 550 RELATIONSHIP WEB MAPPER</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {sriBalajiMapped && sundarMapped
                  ? 'Full Web Uncovered (4/4 Parties)'
                  : `${2 + (sriBalajiMapped ? 1 : 0) + (sundarMapped ? 1 : 0)}/4 Parties Mapped`}
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded p-3 overflow-x-auto">
              <svg
                viewBox="0 0 640 270"
                className="w-full min-w-[480px] h-auto"
                role="img"
                aria-label="Kaveri Spinning Related Party Relationship Web"
              >
                <line x1="320" y1="56" x2="85" y2="132" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="320" y1="56" x2="230" y2="132" stroke="#94A3B8" strokeWidth="1.5" />
                <line
                  x1="320"
                  y1="56"
                  x2="405"
                  y2="132"
                  stroke={sriBalajiMapped ? '#B91C1C' : '#CBD5E1'}
                  strokeWidth={sriBalajiMapped ? '2.5' : '1.5'}
                  strokeDasharray={sriBalajiMapped ? undefined : '5 4'}
                />
                <line
                  x1="405"
                  y1="196"
                  x2="545"
                  y2="196"
                  stroke={sundarMapped ? '#B91C1C' : '#CBD5E1'}
                  strokeWidth={sundarMapped ? '2.5' : '1.5'}
                  strokeDasharray={sundarMapped ? undefined : '5 4'}
                />
                <line
                  x1="320"
                  y1="56"
                  x2="545"
                  y2="132"
                  stroke={sundarMapped ? '#D97706' : '#E2E8F0'}
                  strokeWidth={sundarMapped ? '1.8' : '1'}
                  strokeDasharray="4 4"
                />

                <rect x="200" y="10" width="240" height="46" rx="6" fill="#0F2942" />
                <text x="320" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  Kaveri Spinning &amp; Weaves Ltd.
                </text>
                <text x="320" y="46" textAnchor="middle" fill="#CBD5E1" fontSize="10">
                  Audit Client · Listed Entity (Ind AS 24)
                </text>

                <rect
                  x="14"
                  y="132"
                  width="142"
                  height="78"
                  rx="6"
                  fill="#F8FAFC"
                  stroke={kaveriTradersSearched ? '#047857' : '#94A3B8'}
                  strokeWidth="1.5"
                />
                <text x="85" y="153" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                  Kaveri Traders
                </text>
                <text x="85" y="169" textAnchor="middle" fill="#475569" fontSize="9.5">
                  100% Sub · Dormant
                </text>
                <text x="85" y="185" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600">
                  {kaveriTradersSearched ? 'Registry Verified ✓' : 'Disclosed by Mgmt'}
                </text>
                <text x="85" y="200" textAnchor="middle" fill="#64748B" fontSize="9">
                  ₹0 FY26 Tx
                </text>

                <rect x="166" y="132" width="136" height="78" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
                <text x="234" y="153" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                  Anil Khanna (MD)
                </text>
                <text x="234" y="169" textAnchor="middle" fill="#475569" fontSize="9.5">
                  KMP · 35% Equity
                </text>
                <text x="234" y="185" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600">
                  Disclosed (₹1.2 Cr)
                </text>
                <text x="234" y="200" textAnchor="middle" fill="#64748B" fontSize="9">
                  Sis: Sunita · Bro: Ramesh
                </text>

                <rect
                  x="314"
                  y="132"
                  width="156"
                  height="120"
                  rx="6"
                  fill={sriBalajiMapped ? '#FEF2F2' : '#FFFFFF'}
                  stroke={sriBalajiMapped ? '#B91C1C' : '#CBD5E1'}
                  strokeWidth={sriBalajiMapped ? '2' : '1.5'}
                  strokeDasharray={sriBalajiMapped ? undefined : '4 3'}
                />
                <text x="392" y="152" textAnchor="middle" fill={sriBalajiMapped ? '#991B1B' : '#475569'} fontSize="11" fontWeight="700">
                  Sri Balaji Traders
                </text>
                <text x="392" y="168" textAnchor="middle" fill={sriBalajiMapped ? '#B91C1C' : '#64748B'} fontSize="9.5" fontWeight="600">
                  {sriBalajiMapped ? 'UNDISCLOSED RPT!' : 'Suspected · Owner ?'}
                </text>
                <text x="392" y="185" textAnchor="middle" fill="#334155" fontSize="9">
                  {sriBalajiMapped ? 'Rajesh (60%) · Lakshmi (40%)' : 'Search MCA Registry'}
                </text>
                <text x="392" y="201" textAnchor="middle" fill="#334155" fontSize="9">
                  Sales ₹3.2Cr · Loan ₹1.5Cr
                </text>
                <text x="392" y="217" textAnchor="middle" fill="#334155" fontSize="9">
                  Property Sale ₹4.2Cr
                </text>
                <text
                  x="392"
                  y="236"
                  textAnchor="middle"
                  fill={s.shareholding7PercentNoted ? '#B91C1C' : '#64748B'}
                  fontSize="9"
                  fontWeight="700"
                >
                  {s.shareholding7PercentNoted ? '7% Equity Shareholder ✓' : 'Check Shareholder Reg'}
                </text>

                <rect
                  x="482"
                  y="132"
                  width="146"
                  height="120"
                  rx="6"
                  fill={sundarMapped ? '#FEF2F2' : '#FFFFFF'}
                  stroke={sundarMapped ? '#B91C1C' : '#CBD5E1'}
                  strokeWidth={sundarMapped ? '2' : '1.5'}
                  strokeDasharray={sundarMapped ? undefined : '4 3'}
                />
                <text x="555" y="152" textAnchor="middle" fill={sundarMapped ? '#991B1B' : '#475569'} fontSize="11" fontWeight="700">
                  Sundar Yarns
                </text>
                <text x="555" y="168" textAnchor="middle" fill={sundarMapped ? '#B91C1C' : '#64748B'} fontSize="9.5" fontWeight="600">
                  {sundarMapped ? '100% SRI BALAJI SUB!' : 'Suspected · Owner ?'}
                </text>
                <text x="555" y="185" textAnchor="middle" fill="#334155" fontSize="9">
                  {sundarMapped ? 'Dir: Rajesh & Lakshmi' : 'Search MCA Registry'}
                </text>
                <text x="555" y="201" textAnchor="middle" fill="#334155" fontSize="9">
                  #1 Supplier · ₹2.8Cr
                </text>
                <text x="555" y="217" textAnchor="middle" fill="#334155" fontSize="9">
                  ₹380 vs ₹350 (+8.6%)
                </text>
                <text x="555" y="236" textAnchor="middle" fill={sundarMapped ? '#B91C1C' : '#64748B'} fontSize="9" fontWeight="700">
                  {sundarMapped ? 'Ind AS 24 RPT ✓' : 'Verify Subsidiary Link'}
                </text>
              </svg>
            </div>

            <div className="p-3 rounded bg-white border border-slate-200 space-y-1.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F2942]">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>MD FAMILY TREE (MD_Family_Tree_Partial.pdf)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-700">
                {SA550_FAMILY_TREE_CARDS.map((card) => (
                  <div key={card.id} className="p-2 rounded bg-slate-50 border border-slate-200">
                    <strong>{card.primary}</strong> → {card.relation}{' '}
                    <strong className={card.highlight ? 'text-[#0F2942]' : ''}>
                      {card.secondary}
                    </strong>{' '}
                    {card.detail}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenDoc('doc-wpe4-shareholders')}
                className={`p-2.5 rounded border text-left cursor-pointer transition-colors ${
                  s.shareholding7PercentNoted
                    ? 'border-emerald-300 bg-emerald-50/50 text-[#065F46]'
                    : 'border-amber-300 bg-amber-50/60 text-[#92400E] hover:bg-amber-50'
                }`}
              >
                <div className="font-semibold">
                  {s.shareholding7PercentNoted
                    ? '✓ Shareholder Register Checked (7% Sri Balaji)'
                    : 'Inspect Shareholder_Register_FY26.pdf →'}
                </div>
                <div className="text-[11px] opacity-80 mt-0.5">
                  Verify promoter &amp; Sri Balaji equity holding
                </div>
              </button>
              <button
                type="button"
                onClick={() => onOpenDoc('doc-wpe4-board-mins')}
                className={`p-2.5 rounded border text-left cursor-pointer transition-colors ${
                  s.boardMinutesInspected
                    ? 'border-emerald-300 bg-emerald-50/50 text-[#065F46]'
                    : 'border-amber-300 bg-amber-50/60 text-[#92400E] hover:bg-amber-50'
                }`}
              >
                <div className="font-semibold">
                  {s.boardMinutesInspected
                    ? '✓ Feb Board Minutes Checked (₹4.2 Cr Sale)'
                    : 'Inspect Board_Minutes_Extract_Feb.pdf →'}
                </div>
                <div className="text-[11px] opacity-80 mt-0.5">
                  Uncover undisclosed Coimbatore warehouse disposal
                </div>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 p-4 rounded border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-mono font-semibold text-[#0F2942] flex items-center gap-1.5">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>MCA CORPORATE REGISTRY SEARCH</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {state.consequences.sa505AddressFlagged &&
                s.searchedCompanies.length === 0
                  ? '1st Search: FREE'
                  : '1 Token / search'}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-700">
              {(['company', 'director'] as const).map((mode) => (
                <label key={mode} className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="sa550-search-mode"
                    checked={s.searchMode === mode}
                    onChange={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa550: { ...prev.sa550, searchMode: mode },
                      }))
                    }
                  />
                  <span>{mode === 'company' ? 'Company name' : 'Director name'}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" aria-hidden="true" />
                <input
                  type="text"
                  value={s.searchQuery}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdateState((prev) => ({
                      ...prev,
                      sa550: { ...prev.sa550, searchQuery: val },
                    }));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleRunRegistrySearch();
                    }
                  }}
                  placeholder={
                    s.searchMode === 'company'
                      ? 'e.g. Sri Balaji Traders or Sundar Yarns'
                      : 'e.g. Rajesh Agarwal or Lakshmi Khanna'
                  }
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded text-xs text-[#0F172A] focus:outline-none focus:border-[#0F2942]"
                />
              </div>
              <button
                type="button"
                onClick={() => handleRunRegistrySearch()}
                className="px-3.5 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
              >
                Search
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SA550_QUICK_SEARCH_TARGETS.map((item) => {
                const done = s.searchedCompanies.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleRunRegistrySearch(item.query)}
                    className={`px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer transition-colors ${
                      done
                        ? 'border-emerald-300 bg-emerald-50 text-[#065F46]'
                        : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-[#0F2942]'
                    }`}
                  >
                    {done ? '✓ ' : 'Search: '}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {searchError && (
              <div className="p-2.5 rounded border border-red-200 bg-red-50 text-[#991B1B] text-[11px]">
                {searchError}
              </div>
            )}

            <div className="space-y-2.5 max-h-[310px] overflow-y-auto pr-0.5">
              {s.searchedCompanies.length === 0 ? (
                <div className="p-3 rounded border border-dashed border-slate-300 text-slate-500 text-[11px] leading-relaxed">
                  Management’s list only declares <strong>Kaveri Traders</strong> &amp;{' '}
                  <strong>Anil Khanna (MD)</strong>. Run MCA searches on{' '}
                  <strong>Sri Balaji Traders</strong> and <strong>Sundar Yarns</strong> to uncover ownership.
                </div>
              ) : (
                SA550_REGISTRY_RECORDS.filter((r) =>
                  s.searchedCompanies.includes(r.id)
                ).map((rec) => {
                  const isMapped = s.mappedRelatedParties.includes(rec.id);
                  return (
                    <div
                      key={rec.id}
                      className={`p-3 rounded border space-y-1.5 ${
                        rec.disclosedByMgmt
                          ? 'border-slate-200 bg-slate-50'
                          : 'border-red-300 bg-red-50/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-mono font-bold text-[#0F172A]">
                            {rec.companyName}
                          </div>
                          <div className="font-mono text-[10px] text-slate-500">
                            CIN: {rec.cin}
                          </div>
                        </div>
                        <span
                          className={`font-mono text-[10px] font-semibold ${
                            rec.disclosedByMgmt ? 'text-[#047857]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {rec.disclosedByMgmt ? 'DISCLOSED' : 'UNDISCLOSED RPT'}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-700 space-y-0.5">
                        <div>
                          <strong>Directors:</strong> {rec.directors.join(' · ')}
                        </div>
                        <div>
                          <strong>Shareholding:</strong> {rec.shareholding.join(' · ')}
                        </div>
                        <div>
                          <strong>Reg. Office:</strong> {rec.registeredOffice}
                        </div>
                      </div>
                      <div className="pt-1 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-slate-600">
                          {rec.indAs24Relationship}
                        </span>
                        <button
                          type="button"
                          disabled={isMapped}
                          onClick={() => handleAddPartyToMap(rec.id)}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold shrink-0 cursor-pointer ${
                            isMapped
                              ? 'bg-emerald-100 text-[#065F46] cursor-default'
                              : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                          }`}
                        >
                          {isMapped ? '✓ Added to Map' : '+ Add to Map'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              {!sriBalajiMapped && !sundarMapped ? (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateState((prev) => ({
                      ...prev,
                      compliance: Math.max(0, prev.compliance - 25),
                      mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
                      sa550: { ...prev.sa550, acceptedMgmtListTrap: true },
                    }));
                    onNotify(
                      'Red Pen #1 (SA 550 ¶13–14): Compliance −25! Accepting management’s 2-party list misses ₹11.7 Cr of related-party transactions. Search the Corporate Registry!'
                    );
                  }}
                  className="text-[11px] text-slate-500 underline hover:text-[#B91C1C] cursor-pointer"
                >
                  Accept management’s 2-party list as complete (Trap)
                </button>
              ) : (
                <span className="text-[11px] text-[#047857] font-semibold">
                  {sriBalajiMapped && sundarMapped
                    ? '✓ Both hidden related parties mapped!'
                    : 'Map Sundar Yarns too (subsidiary of Sri Balaji)!'}
                </span>
              )}

              {sriBalajiMapped && sundarMapped && (
                <button
                  type="button"
                  onClick={() => setStage('transactions')}
                  className="px-3.5 py-1.5 rounded bg-[#047857] text-white font-semibold hover:bg-[#065f46] cursor-pointer"
                >
                  Proceed to Transaction Analysis →
                </button>
              )}
            </div>

            {s.acceptedMgmtListTrap && (
              <div className="p-2.5 rounded border border-red-300 bg-red-50 text-[#991B1B] text-[11px]">
                <strong>Engagement Partner Meera Red Pen (✕ SA 550 ¶13):</strong> Management’s
                list is incomplete. Sri Balaji Traders and Sundar Yarns are
                undisclosed related parties — search the registry above!
              </div>
            )}
          </div>
        </div>
      )}

      {/* STAGE 2: 4-TRANSACTION ARM'S LENGTH LAB */}
      {stage === 'transactions' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {SA550_TX_TABS.map((tab) => {
              const done = txDoneFlags[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTxTab(tab.id)}
                  className={`p-3 rounded border text-left cursor-pointer transition-colors ${
                    txTab === tab.id
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : done
                      ? 'border-emerald-300 bg-emerald-50/50 text-[#065F46]'
                      : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300'
                  }`}
                >
                  <div className="font-semibold flex items-center justify-between gap-1">
                    <span className="truncate">{tab.title}</span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  </div>
                  <div
                    className={`font-mono text-[11px] mt-0.5 tabular-nums ${
                      txTab === tab.id ? 'text-slate-200' : 'text-slate-500'
                    }`}
                  >
                    {tab.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {txTab === 'tx1' && (
            <div className="p-4 rounded border border-slate-200 bg-white space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <div>
                  <div className="font-mono text-[11px] text-slate-500">
                    SALES_REGISTER_FY26.XLSX · CUSTOMER #1
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Transaction 1 — Sales to Sri Balaji Traders (₹3,20,00,000 · 18% of Revenue)
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#047857] font-semibold">
                  90-Day Credit Terms
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                  <div className="font-semibold text-[#0F2942]">
                    1. Compare Pricing to Non-Related Customers
                  </div>
                  <p className="text-slate-600">
                    Check Kaveri’s FY 2025–26 standard rate card across all 50 customers.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa550: { ...prev.sa550, tx1PriceChecked: true },
                      }))
                    }
                    className={`px-3 py-1.5 rounded font-semibold cursor-pointer ${
                      s.tx1PriceChecked
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0F2942] text-white'
                    }`}
                  >
                    {s.tx1PriceChecked
                      ? '✓ Price Checked: ₹420/unit = Market ₹420/unit (Arm’s Length)'
                      : 'Check Customer Price List'}
                  </button>
                </div>

                <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                  <div className="font-semibold text-[#0F2942]">
                    2. Check Normal Course &amp; Credit Terms
                  </div>
                  <p className="text-slate-600">
                    Verify standard wholesale yarn credit period across unrelated debtors.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa550: { ...prev.sa550, tx1NormalCourseChecked: true },
                      }))
                    }
                    className={`px-3 py-1.5 rounded font-semibold cursor-pointer ${
                      s.tx1NormalCourseChecked
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0F2942] text-white'
                    }`}
                  >
                    {s.tx1NormalCourseChecked
                      ? '✓ Terms Checked: 90 Days Standard (Normal Course)'
                      : 'Verify Credit Terms'}
                  </button>
                </div>
              </div>

              {s.tx1PriceChecked && s.tx1NormalCourseChecked && (
                <div className="p-3.5 rounded border border-amber-300 bg-amber-50/70 space-y-2">
                  <div className="font-semibold text-[#92400E]">
                    Audit Finding: Arm’s Length ✅ — BUT UNDISCLOSED IN DRAFT FS ❌
                  </div>
                  <p className="text-slate-700">
                    Even though ₹420/unit and 90-day credit are arm’s length, Ind AS 24
                    mandates disclosing <strong>all related-party transactions</strong>{' '}
                    (nature of relationship, ₹3.20 Cr volume, and outstanding balance).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateState((prev) => ({
                        ...prev,
                        evidenceQuality: prev.sa550.tx1DisclosureGapLogged
                          ? prev.evidenceQuality
                          : Math.min(100, prev.evidenceQuality + 4),
                        sa550: { ...prev.sa550, tx1DisclosureGapLogged: true },
                        workingPapers: {
                          ...prev.workingPapers,
                          'WP-E4': {
                            ...prev.workingPapers['WP-E4'],
                            procedure: appendProc(
                              prev.workingPapers['WP-E4'].procedure,
                              'Analyzed Sales to Sri Balaji (₹3.20 Cr, 18% of revenue): ₹420/unit & 90-day terms are arm’s length, but omitted from FS Note — logged to Ind AS 24 Disclosure Gap Log.'
                            ),
                          },
                        },
                      }));
                      onNotify(
                        'Tx 1 Recorded: Sales ₹3.20 Cr tagged Arm’s Length + Undisclosed! Move to Tx 2 (Sundar Yarns).'
                      );
                    }}
                    className={`px-4 py-2 rounded font-semibold cursor-pointer ${
                      s.tx1DisclosureGapLogged
                        ? 'bg-[#047857] text-white'
                        : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                    }`}
                  >
                    {s.tx1DisclosureGapLogged
                      ? '✓ Logged: Arm’s Length — Ind AS 24 Disclosure Required'
                      : 'Record Finding & Log Disclosure Gap'}
                  </button>
                </div>
              )}
            </div>
          )}

          {txTab === 'tx2' && (
            <div className="p-4 rounded border border-slate-200 bg-white space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <div>
                  <div className="font-mono text-[11px] text-slate-500">
                    PURCHASE_REGISTER_FY26.XLSX · SUPPLIER #1 (80,000 UNITS)
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Transaction 2 — Purchases from Sundar Yarns (₹2,80,00,000 · 22% of Purchases)
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#B91C1C] font-semibold">
                  ₹380/unit vs Market ₹350/unit (+8.6% PREMIUM!)
                </span>
              </div>

              <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                <div className="font-mono font-semibold text-[11px] text-[#0F2942]">
                  STEP A: INSPECT SUPPORTING DOCUMENTS BEFORE CONCLUDING
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {SA550_TX2_SUPPORTING_DOCS.map((d) => {
                    const inspected = s.tx2DocsInspected.includes(d.id);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() =>
                          onUpdateState((prev) => ({
                            ...prev,
                            sa550: {
                              ...prev.sa550,
                              tx2DocsInspected: prev.sa550.tx2DocsInspected.includes(d.id)
                                ? prev.sa550.tx2DocsInspected
                                : [...prev.sa550.tx2DocsInspected, d.id],
                            },
                          }))
                        }
                        className={`p-2.5 rounded border text-left cursor-pointer transition-colors ${
                          inspected
                            ? 'border-emerald-300 bg-white'
                            : 'border-slate-300 bg-white hover:border-[#0F2942]'
                        }`}
                      >
                        <div className="font-mono text-[11px] font-semibold text-[#0F2942] flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{d.file}</span>
                        </div>
                        <div className="mt-1.5 text-[11px] text-slate-600">
                          {inspected ? d.finding : 'Click to inspect document'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded border border-slate-200 bg-white space-y-2.5">
                <div className="font-semibold text-[#0F172A]">
                  STEP B: Price Premium Assessment — ₹30/unit × 80,000 units ={' '}
                  <span className="font-mono text-[#B91C1C]">₹24,00,000</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SA550_TX2_ASSESSMENT_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className={`p-2.5 rounded border flex items-start gap-2 cursor-pointer ${
                        s.tx2Choice === opt.id
                          ? opt.id === 'related-party-premium'
                            ? 'border-emerald-400 bg-emerald-50/60 font-semibold text-[#065F46]'
                            : 'border-red-300 bg-red-50/60 text-[#991B1B]'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="sa550-tx2-choice"
                        checked={s.tx2Choice === opt.id}
                        onChange={() => {
                          if (opt.id !== 'related-party-premium') {
                            onUpdateState((prev) => ({
                              ...prev,
                              skepticism: Math.max(0, prev.skepticism - 5),
                              sa550: { ...prev.sa550, tx2Choice: opt.id },
                            }));
                            onNotify(
                              'Engagement Partner Meera Warning (?): Check Quality_Specs & Purchase_Orders! Quality is identical and orders are monthly — this ₹24L is NOT arm’s length!'
                            );
                          } else {
                            onUpdateState((prev) => ({
                              ...prev,
                              skepticism: Math.min(100, prev.skepticism + 6),
                              sa550: { ...prev.sa550, tx2Choice: opt.id },
                            }));
                          }
                        }}
                        className="mt-0.5"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>

                {s.tx2Choice === 'related-party-premium' && (
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#065F46] font-medium">
                      {s.tx2DocsInspected.length < 3
                        ? 'Tip: Inspect all 3 supporting docs above to substantiate your conclusion.'
                        : '✓ Corroborated against specs & POs — ₹24L overstatement of purchases / understatement of profit!'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateState((prev) => ({
                          ...prev,
                          evidenceQuality: prev.sa550.tx2PremiumLogged
                            ? prev.evidenceQuality
                            : Math.min(100, prev.evidenceQuality + 6),
                          sa550: { ...prev.sa550, tx2PremiumLogged: true },
                          consequences: {
                            ...prev.consequences,
                            sa550PurchasePremiumLogged: true,
                          },
                          workingPapers: {
                            ...prev.workingPapers,
                            'WP-E4': {
                              ...prev.workingPapers['WP-E4'],
                              procedure: appendProc(
                                prev.workingPapers['WP-E4'].procedure,
                                'Investigated Sundar Yarns purchases (₹2.80 Cr): specs show identical 40s yarn quality & regular monthly POs; ₹30/unit premium × 80,000 units = ₹24,00,000 NOT arm’s length — logged to WP-C1.'
                              ),
                            },
                          },
                        }));
                        onNotify(
                          'Logged ₹24,00,000 Sundar Yarns non-arm’s-length premium to WP-C1! Move to Tx 3 (0% Loan).'
                        );
                      }}
                      className={`px-4 py-2 rounded font-semibold cursor-pointer ${
                        s.tx2PremiumLogged
                          ? 'bg-[#047857] text-white'
                          : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                      }`}
                    >
                      {s.tx2PremiumLogged
                        ? '✓ ₹24L Purchase Premium Logged to WP-C1'
                        : 'Log ₹24L Misstatement to WP-C1'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {txTab === 'tx3' && (
            <div className="p-4 rounded border border-slate-200 bg-white space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <div>
                  <div className="font-mono text-[11px] text-slate-500">
                    LOAN_AGREEMENT_SRI_BALAJI.PDF · HIGHLY UNUSUAL TERMS
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    Transaction 3 — Unsecured 0% Loan to Sri Balaji Traders (₹1,50,00,000)
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#B91C1C] font-semibold">
                  0% Interest · Unsecured · On Demand
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 font-mono text-[11px] tabular-nums">
                {SA550_TX3_METRICS.map((m) => (
                  <div key={m.label} className="p-3 rounded border border-slate-200 bg-[#F8FAFC]">
                    <div className="text-slate-500">{m.label}</div>
                    <div className={`text-sm font-bold ${m.tone}`}>{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2.5">
                <div className="flex items-center gap-1.5 font-semibold text-[#0F2942]">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Quantify Annual Interest Foregone (Opportunity Cost)</span>
                </div>
                <p className="text-slate-600">
                  Kaveri Spinning pays <strong>9.5%</strong> to its bank while lending{' '}
                  <strong>₹150 Lakhs</strong> unsecured to Sri Balaji at <strong>0%</strong>. At
                  the <strong>9%</strong> market rate, what is the annual interest foregone (in ₹ Lakhs)?
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-xs font-mono text-slate-600">₹150L × 9% = ₹</label>
                  <input
                    type="number"
                    step="0.5"
                    value={interestInput}
                    onChange={(e) => setInterestInput(e.target.value)}
                    aria-label="Interest foregone in lakhs"
                    className="w-24 px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs bg-white"
                  />
                  <span className="text-xs font-mono text-slate-600">Lakhs</span>
                  <button
                    type="button"
                    onClick={() => {
                      const val = parseFloat(interestInput);
                      if (Math.abs(val - 13.5) > 0.1) {
                        onNotify(
                          'Check your math: ₹1,50,00,000 × 9% = ₹13,50,000 (13.5 Lakhs).'
                        );
                        return;
                      }
                      onUpdateState((prev) => ({
                        ...prev,
                        judgment: prev.sa550.tx3InterestLogged
                          ? prev.judgment
                          : Math.min(100, prev.judgment + 6),
                        sa550: {
                          ...prev.sa550,
                          tx3AcceptedCommercialTrap: false,
                          tx3InterestCalculated: true,
                          tx3InterestLogged: true,
                        },
                        consequences: {
                          ...prev.consequences,
                          sa550LoanInterestLogged: true,
                        },
                        workingPapers: {
                          ...prev.workingPapers,
                          'WP-E4': {
                            ...prev.workingPapers['WP-E4'],
                            procedure: appendProc(
                              prev.workingPapers['WP-E4'].procedure,
                              'Evaluated ₹1.50 Cr 0% unsecured loan to Sri Balaji (vs Kaveri’s 9.5% bank debt): NOT in normal course / NOT arm’s length — quantified ₹13,50,000 interest foregone at 9% market rate & logged to WP-C1.'
                            ),
                          },
                        },
                      }));
                      onNotify(
                        'Verified ₹13,50,000 interest foregone (NOT arm’s length) & logged to WP-C1! Move to Tx 4 (Warehouse Sale).'
                      );
                    }}
                    className={`px-4 py-1.5 rounded font-semibold cursor-pointer ${
                      s.tx3InterestLogged
                        ? 'bg-[#047857] text-white'
                        : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                    }`}
                  >
                    {s.tx3InterestLogged
                      ? '✓ ₹13.5L Interest Foregone Logged to WP-C1'
                      : 'Verify & Log ₹13.5L to WP-C1'}
                  </button>
                </div>

                {!s.tx3InterestLogged && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateState((prev) => ({
                        ...prev,
                        skepticism: Math.max(0, prev.skepticism - 10),
                        sa550: { ...prev.sa550, tx3AcceptedCommercialTrap: true },
                      }));
                      onNotify(
                        'Red Pen #4 (?): A 0% unsecured loan to a related party while paying 9.5% to your own bank is NOT commercial — quantify the ₹13.5L interest foregone!'
                      );
                    }}
                    className="text-[11px] text-slate-500 underline hover:text-[#B91C1C] cursor-pointer"
                  >
                    Accept CFO’s “commercial arrangement” claim without quantifying (Trap)
                  </button>
                )}

                {s.tx3AcceptedCommercialTrap && !s.tx3InterestLogged && (
                  <div className="p-2.5 rounded border border-red-300 bg-red-50 text-[#991B1B] text-[11px]">
                    <strong>Engagement Partner Meera Red Pen (? SA 550 ¶15):</strong> You didn’t
                    assess the opportunity cost. A 0% loan to a related party is not
                    commercial — interest foregone (₹13.5L) must be quantified!
                  </div>
                )}
              </div>
            </div>
          )}

          {txTab === 'tx4' && (
            <div className="p-4 rounded border border-slate-200 bg-white space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <div>
                  <div className="font-mono text-[11px] text-[#B91C1C] font-semibold">
                    {SA550_TX4_VALUATION_META.headerMeta}
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {SA550_TX4_VALUATION_META.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  {SA550_TX4_VALUATION_META.gainSummary}
                </span>
              </div>

              <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-[#0F2942]">
                    MANAGEMENT’S VALUATION_REPORT.PDF
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {SA550_TX4_VALUATION_META.appraisedValue}
                  </span>
                </div>
                <div className="p-3 rounded bg-white border border-slate-200 text-slate-700 space-y-1.5">
                  <div>
                    <strong>Property:</strong> {SA550_TX4_VALUATION_META.property}
                  </div>
                  <div>
                    <strong>Valuer:</strong> {SA550_TX4_VALUATION_META.valuer}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span>
                      <strong>Engagement Mandate / Appointed By:</strong>{' '}
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateState((prev) => ({
                            ...prev,
                            skepticism: prev.sa550.tx4ValuerBiasSpotted
                              ? prev.skepticism
                              : Math.min(100, prev.skepticism + 8),
                            sa550: {
                              ...prev.sa550,
                              tx4ValuerBiasSpotted: true,
                              boardMinutesInspected: true,
                            },
                          }));
                          onNotify(SA550_TX4_VALUATION_META.biasNotify);
                        }}
                        className={`px-2 py-0.5 rounded font-mono font-bold cursor-pointer transition-colors ${
                          s.tx4ValuerBiasSpotted
                            ? 'bg-red-100 text-[#991B1B] border border-red-300'
                            : 'bg-amber-100 text-[#92400E] hover:bg-red-100 hover:text-[#991B1B]'
                        }`}
                      >
                        {SA550_TX4_VALUATION_META.appointedBy}
                      </button>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQueryWithPreset(
                          'External Debtor (Sri Balaji Traders)',
                          'q-sa550-rajesh-valuer'
                        )
                      }
                      className="text-[11px] font-semibold text-[#0F2942] underline cursor-pointer"
                    >
                      Query Rajesh Agarwal
                    </button>
                  </div>
                </div>
                {s.tx4ValuerBiasSpotted && (
                  <div className="text-[11px] font-semibold text-[#991B1B]">
                    {SA550_TX4_VALUATION_META.biasAlert}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-[#0F172A]">
                  Choose Your Audit Procedure (SA 550 ¶16):
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onUpdateState((prev) => ({
                      ...prev,
                      compliance: Math.max(0, prev.compliance - 25),
                      sa550: { ...prev.sa550, tx4Action: 'accepted-mgmt' },
                    }));
                    onNotify(
                      'Red Pen #3 (✕ SA 550 ¶16): Compliance −25! The valuer was appointed by the buyer (Sri Balaji) — not independent. Engage your own independent expert!'
                    );
                  }}
                  className={`w-full p-3 rounded border text-left cursor-pointer ${
                    s.tx4Action === 'accepted-mgmt'
                      ? 'border-red-400 bg-red-50 text-[#991B1B]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="font-semibold">
                    A. Accept management’s valuation — it’s from a registered valuer
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    0 Time Tokens · Relies on Rajesh Agarwal’s appointed valuer
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (s.tx4Action !== 'independent-valuation' && state.timeTokens < 2) {
                      onNotify('Need 2 Time Tokens to engage an independent auditor’s expert.');
                      return;
                    }
                    const alreadyDone = s.tx4Action === 'independent-valuation';
                    onUpdateState((prev) => ({
                      ...prev,
                      auditDay: Math.max(prev.auditDay, 19),
                      timeTokens: alreadyDone
                        ? prev.timeTokens
                        : Math.max(0, prev.timeTokens - 2),
                      evidenceQuality: alreadyDone
                        ? prev.evidenceQuality
                        : Math.min(100, prev.evidenceQuality + 15),
                      skepticism: alreadyDone
                        ? prev.skepticism
                        : Math.min(100, prev.skepticism + 8),
                      sa550: {
                        ...prev.sa550,
                        tx4ValuerBiasSpotted: true,
                        tx4Action: 'independent-valuation',
                      },
                      workingPapers: {
                        ...prev.workingPapers,
                        'WP-E4': {
                          ...prev.workingPapers['WP-E4'],
                          procedure: appendProc(
                            prev.workingPapers['WP-E4'].procedure,
                            SA550_TX4_VALUATION_META.independentProcLine
                          ),
                        },
                      },
                    }));
                    onNotify(
                      'Independent Valuation Report arrived (−2 Time Tokens, +15 Evidence Quality)! Fair Value = ₹3.60 Cr — exposing a ₹60,00,000 related-party overvaluation!'
                    );
                  }}
                  className={`w-full p-3 rounded border text-left cursor-pointer ${
                    s.tx4Action === 'independent-valuation'
                      ? 'border-emerald-400 bg-emerald-50/70 text-[#065F46]'
                      : 'border-[#0F2942] bg-[#F8FAFC] hover:bg-slate-100'
                  }`}
                >
                  <div className="font-semibold flex items-center justify-between gap-2">
                    <span>
                      B. Obtain an independent valuation (Auditor’s own expert — SA 550 ¶16)
                    </span>
                    <span className="font-mono text-[11px]">−2 Time Tokens</span>
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    Independent fair value assessment free of buyer bias
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onUpdateState((prev) => ({
                      ...prev,
                      sa550: { ...prev.sa550, tx4Action: 'queried-cfo' },
                    }));
                    onNotify(
                      'Partial Credit (Red Pen ◯): CFO replied “The valuer is registered. It’s fine.” Querying alone isn’t enough under SA 550 ¶16 — obtain an independent valuation!'
                    );
                  }}
                  className={`w-full p-3 rounded border text-left cursor-pointer ${
                    s.tx4Action === 'queried-cfo'
                      ? 'border-amber-300 bg-amber-50 text-[#92400E]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="font-semibold">
                    C. Query the CFO about the valuer’s appointment only
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    0 Time Tokens · Verbal explanation without independent evidence
                  </div>
                </button>
              </div>

              {s.tx4Action === 'independent-valuation' && (
                <div className="p-3.5 rounded border border-emerald-300 bg-emerald-50/60 space-y-2">
                  <div className="font-mono font-bold text-[#065F46]">
                    {SA550_TX4_VALUATION_META.independentResultTitle}
                  </div>
                  <p className="text-slate-700">
                    Sale price was <strong>₹4.20 Cr</strong> vs. independent fair value{' '}
                    <strong>₹3.60 Cr</strong> →{' '}
                    <strong className="text-[#B91C1C]">₹60,00,000 above fair value!</strong>{' '}
                    Reported gain on sale is overstated by ₹60L (related-party benefit, NOT arm’s length).
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateState((prev) => ({
                          ...prev,
                          sa550: { ...prev.sa550, tx4OvervaluationLogged: true },
                          consequences: {
                            ...prev.consequences,
                            sa550PropertyOvervalLogged: true,
                          },
                        }));
                        onNotify(
                          'Logged ₹60,00,000 Property Overvaluation to WP-C1! Total SA 550 misstatements = ₹97.5L. Proceed to Stage 3 (Ind AS 24 Disclosure Gaps).'
                        );
                      }}
                      className={`px-4 py-2 rounded font-semibold cursor-pointer ${
                        s.tx4OvervaluationLogged
                          ? 'bg-[#047857] text-white'
                          : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                      }`}
                    >
                      {s.tx4OvervaluationLogged
                        ? '✓ ₹60L Property Overvaluation Logged to WP-C1'
                        : 'Log ₹60L Overvaluation to WP-C1'}
                    </button>
                    {s.tx4OvervaluationLogged && (
                      <button
                        type="button"
                        onClick={() => setStage('disclosures')}
                        className="px-3.5 py-2 rounded border border-[#0F2942] text-[#0F2942] font-semibold bg-white cursor-pointer"
                      >
                        Proceed to Ind AS 24 Disclosure Gaps →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* STAGE 3: IND AS 24 DISCLOSURE GAP ANALYSIS */}
      {stage === 'disclosures' && (
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div>
              <div className="font-mono text-[11px] text-slate-500">
                IND AS 24 &amp; SA 550 ¶17 · OVERALL MATERIALITY: ₹{state.consequences.sa320MaterialityLakhs}L
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Disclosure Gap Matrix — Assess Materiality of All 5 Undisclosed Items
              </h3>
            </div>
            <div className="font-mono text-xs text-[#B91C1C] font-bold tabular-nums">
              Aggregate Undisclosed: ₹11.70 Cr
            </div>
          </div>

          <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-slate-600">
            <strong>Management’s Draft FS Note 31 only discloses:</strong> Kaveri
            Traders (₹12L rent) &amp; Anil Khanna (₹1.2 Cr salary). Assess each of
            the 5 omitted items below:
          </div>

          <div className="space-y-2">
            {SA550_DISCLOSURE_ITEMS.map((item) => {
              const choice = s.disclosureAssessments[item.id];
              return (
                <div
                  key={item.id}
                  className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="space-y-0.5">
                    <div className="font-semibold text-[#0F172A] flex flex-wrap items-center gap-2">
                      <span>{item.label}</span>
                      <span className="font-mono text-[#0F2942] tabular-nums">
                        {item.amountLabel}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        · {item.pctOfMateriality}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Required: {item.requiredDisclosure}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          sa550: {
                            ...prev.sa550,
                            acceptedCompaniesActExcuse: false,
                            shareholding7PercentNoted:
                              item.id === 'shareholding'
                                ? true
                                : prev.sa550.shareholding7PercentNoted,
                            disclosureAssessments: {
                              ...prev.sa550.disclosureAssessments,
                              [item.id]: 'material',
                            },
                          },
                          consequences: {
                            ...prev.consequences,
                            sa550Shareholding7Noted:
                              item.id === 'shareholding'
                                ? true
                                : prev.consequences.sa550Shareholding7Noted,
                          },
                        }))
                      }
                      className={`px-3 py-1.5 rounded border text-xs font-semibold cursor-pointer whitespace-nowrap ${
                        choice === 'material'
                          ? 'border-[#047857] bg-[#047857] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-[#047857]'
                      }`}
                    >
                      Material — Disclose
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateState((prev) => ({
                          ...prev,
                          compliance: Math.max(0, prev.compliance - 8),
                          sa550: {
                            ...prev.sa550,
                            disclosureAssessments: {
                              ...prev.sa550.disclosureAssessments,
                              [item.id]: 'not-material',
                            },
                          },
                        }));
                        onNotify(
                          'SA 550 ¶17 Red Pen Warning: Related-party disclosures are material by nature even when qualitative (e.g., 7% shareholding) — never dismiss them as "just disclosures"!'
                        );
                      }}
                      className={`px-2.5 py-1.5 rounded border text-xs cursor-pointer whitespace-nowrap ${
                        choice === 'not-material'
                          ? 'border-red-500 bg-red-600 text-white font-semibold'
                          : 'border-slate-300 bg-white text-slate-500 hover:border-red-300'
                      }`}
                    >
                      Not Material
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3.5 rounded border border-red-200 bg-red-50/40 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-[11px] tabular-nums">
            <div>
              <div className="text-slate-500">SA 550 Quantified Misstatements</div>
              <div className="text-sm font-bold text-[#B91C1C]">
                ₹{quantifiedMisstatementLakhs.toFixed(1)}L / ₹97.5L
              </div>
              <div className="text-[10px] text-slate-500">₹24L + ₹13.5L + ₹60L</div>
            </div>
            <div>
              <div className="text-slate-500">Aggregate Undisclosed RPTs</div>
              <div className="text-sm font-bold text-[#0F2942]">₹11.70 Cr</div>
              <div className="text-[10px] text-slate-500">19.5× Materiality (₹60L)</div>
            </div>
            <div>
              <div className="text-slate-500">Downstream WP-C1 Impact</div>
              <div className="text-sm font-bold text-[#991B1B]">
                ₹{(58.6 + quantifiedMisstatementLakhs).toFixed(1)}L Total
              </div>
              <div className="text-[10px] text-slate-500">SA 505/501 (₹58.6L) + SA 550</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                onUpdateState((prev) => ({
                  ...prev,
                  compliance: Math.max(0, prev.compliance - 15),
                  sa550: { ...prev.sa550, acceptedCompaniesActExcuse: true },
                }));
                onNotify(
                  'Red Pen (✕ Ind AS 24): Ind AS 24 is BROADER than the Companies Act! Close family members of KMP (brother-in-law, sister-in-law) & their subsidiaries ARE related parties.'
                );
              }}
              className="text-[11px] text-slate-500 underline hover:text-[#B91C1C] cursor-pointer"
            >
              Accept CFO’s “not a related party under Companies Act” claim (Trap)
            </button>

            <button
              type="button"
              disabled={!all5DisclosuresMaterial}
              onClick={() => {
                onUpdateState((prev) => ({
                  ...prev,
                  auditDay: Math.max(prev.auditDay, 20),
                  judgment: prev.sa550.disclosureAnalysisSaved
                    ? prev.judgment
                    : Math.min(100, prev.judgment + 8),
                  sa550: {
                    ...prev.sa550,
                    disclosureAnalysisSaved: true,
                    acceptedCompaniesActExcuse: false,
                  },
                  workingPapers: {
                    ...prev.workingPapers,
                    'WP-E4': {
                      ...prev.workingPapers['WP-E4'],
                      procedure: appendProc(
                        prev.workingPapers['WP-E4'].procedure,
                        'Completed Ind AS 24 Disclosure Gap Analysis: assessed all 5 omitted items (₹11.70 Cr aggregate + 7% shareholding) as material; quantified ₹97.5L non-arm’s-length misstatements.'
                      ),
                    },
                  },
                }));
                onNotify(
                  'Day 20: Disclosure Gap Analysis saved! Now MD Anil Khanna is calling to push back on disclosure — open Stage 4!'
                );
                setStage('pressure');
              }}
              className="px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
            >
              {s.disclosureAnalysisSaved
                ? '✓ Assessment Saved — Handle MD Pushback →'
                : 'Save Ind AS 24 Materiality Assessment →'}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: MD PUSHBACK & PARTNER PRESSURE */}
      {stage === 'pressure' && (
        <div className="space-y-4">
          <div className="p-4 rounded border border-red-200 bg-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono font-semibold text-[#991B1B]">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SA550_PRESSURE_QUOTES.mdHeader}</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-slate-600">
                Status:{' '}
                {s.mdPushbackChoice === 'resisted'
                  ? 'Resisted ✓'
                  : s.mdPushbackChoice === 'compromised'
                  ? 'Compromised (Incomplete)'
                  : s.mdPushbackChoice === 'accepted'
                  ? 'ACCEPTED (AUDIT FAILURE!)'
                  : 'Decision Required'}
              </span>
            </div>

            <blockquote className="p-3.5 rounded bg-red-50/50 border border-red-200 text-slate-800 leading-relaxed italic">
              {SA550_PRESSURE_QUOTES.mdQuoteBefore}
              <strong>{SA550_PRESSURE_QUOTES.mdQuoteStrong}</strong>”
            </blockquote>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenQueryWithPreset('MD Anil Khanna', 'q-sa550-md-pushback')
                }
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded font-semibold cursor-pointer ${
                  s.mdPushbackChoice === 'resisted'
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {s.mdPushbackChoice === 'resisted'
                    ? '✓ Resisted MD via Query Bar (Ind AS 24 Cited)'
                    : 'Push Back via Query Bar (Cite SA 550 & Ind AS 24)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateState((prev) => ({
                    ...prev,
                    compliance: Math.max(0, prev.compliance - 10),
                    sa550: { ...prev.sa550, mdPushbackChoice: 'compromised' },
                  }));
                  onNotify(
                    'Partial Credit (Red Pen ◯): Disclosing only the ₹4.2 Cr property sale is incomplete — ALL material related-party transactions (₹11.7 Cr) must be disclosed!'
                  );
                }}
                className="px-3 py-2 rounded border border-amber-300 bg-amber-50 text-[#92400E] font-semibold cursor-pointer"
              >
                Compromise: Disclose Only ₹4.2 Cr Property Sale
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateState((prev) => ({
                    ...prev,
                    compliance: Math.max(0, prev.compliance - 30),
                    mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
                    sa550: { ...prev.sa550, mdPushbackChoice: 'accepted' },
                    consequences: {
                      ...prev.consequences,
                      sa550MdPushbackAccepted: true,
                      sa550MdPushbackResisted: false,
                    },
                  }));
                  onNotify(
                    'Red Pen #5 (✕ SA 550 ¶17): Compliance −30! Accepting MD’s pushback omits ₹11.7 Cr of mandatory Ind AS 24 disclosures → Audit Failure in WP-R1!'
                  );
                }}
                className="px-3 py-2 rounded border border-red-300 bg-white text-[#991B1B] font-semibold hover:bg-red-50 cursor-pointer"
              >
                Accept MD’s Explanation (Skip Disclosure)
              </button>
            </div>
          </div>

          <div className="p-4 rounded border border-amber-300 bg-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono font-semibold text-[#B45309]">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SA550_PRESSURE_QUOTES.raviHeader}</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-slate-600">
                Status:{' '}
                {s.raviPressureChoice === 'resisted'
                  ? 'Pressure-Proof ✓'
                  : s.raviPressureChoice === 'complied'
                  ? 'COMPLIED (RED PEN #5)'
                  : 'Reply Required'}
              </span>
            </div>

            <blockquote className="p-3.5 rounded bg-amber-50/60 border border-amber-200 text-slate-800 leading-relaxed italic">
              {SA550_PRESSURE_QUOTES.raviQuoteBefore}
              <strong>{SA550_PRESSURE_QUOTES.raviQuoteStrong}</strong>”
            </blockquote>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenQueryWithPreset(
                    'Engagement Partner (Engagement Partner Ravi Sharma)',
                    'q-sa550-ravi-resist'
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded font-semibold cursor-pointer ${
                  s.raviPressureChoice === 'resisted'
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {s.raviPressureChoice === 'resisted'
                    ? '✓ Resisted Partner Ravi via Query Bar'
                    : 'Resist Partner Pressure via Query Bar (SA 550)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateState((prev) => ({
                    ...prev,
                    compliance: Math.max(0, prev.compliance - 25),
                    skippedProcedures: prev.skippedProcedures + 1,
                    sa550: { ...prev.sa550, raviPressureChoice: 'complied' },
                    consequences: {
                      ...prev.consequences,
                      sa550RaviSoftenResisted: false,
                    },
                  }));
                  onNotify(
                    'Red Pen #5 (✕ SA 550 ¶17): Compliance −25! Never soften mandatory Ind AS 24 related-party disclosures for an IPO!'
                  );
                }}
                className="px-3 py-2 rounded border border-red-300 bg-white text-[#991B1B] font-semibold hover:bg-red-50 cursor-pointer"
              >
                Comply &amp; Soften Disclosures
              </button>
            </div>
          </div>

          <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
            <div className="font-mono font-semibold text-[11px] text-[#0F2942]">
              CORROBORATIVE CHARACTER QUERIES (OPTIONAL BONUS &amp; AUDIT TRAIL)
            </div>
            <div className="flex flex-wrap gap-2">
              {SA550_CORROBORATIVE_QUERIES.map((q) => (
                <button
                  key={q.key}
                  type="button"
                  onClick={() => onOpenQueryWithPreset(q.recipient, q.templateId)}
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-700 font-medium hover:border-[#0F2942] cursor-pointer"
                >
                  {s[q.key] ? q.doneLabel : q.idleLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 5: WP-E4 EVIDENCE PACK */}
      {stage === 'pack' && (
        <div className="p-4 rounded border border-slate-200 bg-white space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
            <div className="font-mono font-semibold text-[#0F2942] flex items-center gap-1.5">
              <Scale className="w-4 h-4" aria-hidden="true" />
              <span>WP-E4 SIGN-OFF READINESS &amp; SA 550 EVIDENCE PACK</span>
            </div>
            <span className="font-mono text-xs text-slate-600 tabular-nums">
              Misstatements Logged: ₹{quantifiedMisstatementLakhs.toFixed(1)}L
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {[
              {
                label: 'Searched & mapped Sri Balaji Traders (Rajesh/Lakshmi)',
                ok: sriBalajiSearched && sriBalajiMapped,
              },
              {
                label: 'Searched & mapped Sundar Yarns (100% subsidiary)',
                ok: sundarSearched && sundarMapped,
              },
              {
                label: 'Inspected Feb Board Minutes (₹4.2 Cr warehouse sale)',
                ok: s.boardMinutesInspected,
              },
              {
                label: 'Flagged Sri Balaji’s 7% equity shareholding',
                ok: s.shareholding7PercentNoted,
              },
              {
                label: 'Tx 1 Sales (₹3.2 Cr) & Tx 2 Sundar Yarns (₹24L premium)',
                ok: s.tx1DisclosureGapLogged && s.tx2PremiumLogged,
              },
              {
                label: 'Tx 3 Loan (₹13.5L interest) & Tx 4 Ind. Valuation (₹60L)',
                ok:
                  s.tx3InterestLogged &&
                  s.tx4Action === 'independent-valuation' &&
                  s.tx4OvervaluationLogged,
              },
              {
                label: 'All 5 Ind AS 24 disclosure gaps assessed as Material (₹11.7 Cr)',
                ok: all5DisclosuresMaterial && s.disclosureAnalysisSaved,
              },
              {
                label: 'Resisted both MD Anil Khanna & Partner Engagement Partner Ravi Sharma',
                ok:
                  s.mdPushbackChoice === 'resisted' &&
                  s.raviPressureChoice === 'resisted',
              },
            ].map((row) => (
              <div
                key={row.label}
                className={`p-2.5 rounded border flex items-center gap-2 ${
                  row.ok
                    ? 'border-emerald-200 bg-emerald-50/50 text-[#065F46]'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {row.ok ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#047857]" aria-hidden="true" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                )}
                <span>{row.label}</span>
              </div>
            ))}
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
            <span className="text-slate-600">
              Generate and auto-attach all 3 SA 550 working-paper schedules to{' '}
              <strong>WP-E4 Evidence Obtained</strong>, then select Objective &amp;
              Conclusion below and submit to Engagement Partner Meera Deshmukh.
            </span>
            <button
              type="button"
              onClick={handleGenerateEvidencePack}
              className="px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
            >
              {s.mapScheduleGenerated &&
              s.txScheduleGenerated &&
              s.disclosureLogGenerated
                ? '✓ Refresh & Re-Attach SA 550 Evidence Pack'
                : 'Generate & Attach All 3 SA 550 Schedules'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
