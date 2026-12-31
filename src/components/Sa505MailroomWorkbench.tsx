import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  FileText,
  Flag,
  Landmark,
  Link2,
  Mail,
  MessageSquare,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BANK_STATEMENT_ROWS,
  SA505_ALT_PROCEDURES,
  SA505_CONTROL_ITEMS,
  SA505_DEBTORS,
  SA505_FOLLOWUP_OPTIONS,
  SA505_HIGH_RISK_REFS,
  SA505_RECOMMENDED_REFS,
  SA505_STATIC_DOCS,
  SA505_TB18_CAUSE_OPTIONS,
  SA505_TB18_TABS,
  SA505_TOTAL_DEBTORS_LAKHS,
  Sa505MailroomStage,
  buildSa505HdfcReplyDoc,
  buildSa505RaviPressureDoc,
  buildSa505SummaryDoc,
  buildSa505Tb18Doc,
  buildSa505TickScheduleDoc,
} from '../data/workbenches/sa505Data';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  Sa505ConfirmationType,
  Sa505State,
} from '../types/desk';

interface Sa505MailroomWorkbenchProps {
  doc: DeskDocument;
  state: DeskGameState;
  onUpdateState: (updater: (prev: DeskGameState) => DeskGameState) => void;
  onNotify: (msg: string, tone: 'success' | 'error' | 'info') => void;
  onOpenQueryWithPreset: (recipient: QueryRecipient, templateId: string) => void;
  onOpenDoc: (docId: string) => void;
}

function ensureDocInInbox(inbox: DeskDocument[], newDoc: DeskDocument): DeskDocument[] {
  if (inbox.some((d) => d.id === newDoc.id)) return inbox;
  return [newDoc, ...inbox];
}

function attachDocToWp1(
  state: DeskGameState,
  docId: string
): DeskGameState['workingPapers'] {
  const wp = state.workingPapers['WP-01'];
  if (wp.attachedDocIds.includes(docId)) return state.workingPapers;
  return {
    ...state.workingPapers,
    'WP-01': { ...wp, attachedDocIds: [...wp.attachedDocIds, docId] },
  };
}

export const Sa505MailroomWorkbench: React.FC<Sa505MailroomWorkbenchProps> = ({
  doc,
  state,
  onUpdateState,
  onNotify,
  onOpenQueryWithPreset,
  onOpenDoc,
}) => {
  const s505 = state.sa505;
  const [stage, setStage] = useState<Sa505MailroomStage>(() => {
    if (s505.requestsSent) return 'inbox';
    if (s505.selectionConfirmed) return 'design';
    return 'select';
  });
  const [tierFilter, setTierFilter] = useState<'ALL' | 'High' | 'Medium' | 'Low'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [tb18ActiveDoc, setTb18ActiveDoc] = useState<'inv' | 'bank' | 'email'>('inv');
  const [selectedLedgerForTick, setSelectedLedgerForTick] = useState<string | null>(
    state.wp1SelectedLedgerRef
  );

  const selectedDebtors = useMemo(
    () => SA505_DEBTORS.filter((d) => s505.selectedDebtorRefs.includes(d.ref)),
    [s505.selectedDebtorRefs]
  );

  const selectedLakhs = useMemo(
    () => selectedDebtors.reduce((acc, d) => acc + d.amountLakhs, 0),
    [selectedDebtors]
  );

  const coveragePct = useMemo(
    () => Math.round((selectedLakhs / SA505_TOTAL_DEBTORS_LAKHS) * 1000) / 10,
    [selectedLakhs]
  );

  const lowSelectedCount = useMemo(
    () => selectedDebtors.filter((d) => d.tier === 'Low').length,
    [selectedDebtors]
  );

  const hasBalaji = s505.selectedDebtorRefs.includes('TB-14');
  const hasAllHigh = SA505_HIGH_RISK_REFS.every((r) =>
    s505.selectedDebtorRefs.includes(r)
  );
  const hasTb18 = s505.selectedDebtorRefs.includes('TB-18');
  const isGoldilocks =
    selectedDebtors.length >= 10 &&
    selectedDebtors.length <= 18 &&
    coveragePct >= 65 &&
    coveragePct <= 85 &&
    hasAllHigh &&
    hasTb18 &&
    lowSelectedCount >= 2;

  const filteredDebtors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return SA505_DEBTORS.filter((d) => {
      if (tierFilter !== 'ALL' && d.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        d.ref.toLowerCase().includes(q) ||
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q)
      );
    });
  }, [tierFilter, searchTerm]);

  const updateSa505 = (
    mutator: (prev: Sa505State, full: DeskGameState) => Partial<DeskGameState>
  ) => {
    onUpdateState((prev) => ({ ...prev, ...mutator(prev.sa505, prev) }));
  };

  const flagBankPledge = () => {
    updateSa505((prev505, full) => ({
      evidenceQuality: Math.min(100, full.evidenceQuality + 10),
      compliance: Math.min(100, full.compliance + 8),
      consequences: { ...full.consequences, sa505BankPledgeFound: true },
      sa505: { ...prev505, bankPledgeNoted: true },
    }));
    onNotify(
      '₹50,00,000 undisclosed bank pledge flagged! Carried forward to WP-C1 (Presentation Misstatement) & WP-R1 (Report Disclosure).',
      'success'
    );
  };

  // --- Non-Ledger Document Inspectors ---
  if (doc.id === 'doc-wp1-master') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Customer Master Directory · 42 Active Accounts
            </p>
            <h3 className="text-sm font-bold text-slate-900">
              Registered Addresses &amp; Confirmation Dispatch Contacts
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onOpenDoc('doc-wp1-ledger')}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Open SA 505 Mailroom →
          </button>
        </div>

        <div className="rounded border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700">
          <strong>Client Registered Office (Reference):</strong>{' '}
          {SA505_STATIC_DOCS.masterReferenceAddress}
        </div>

        <div className="overflow-x-auto rounded border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-2.5 py-2">Ref</th>
                <th className="px-2.5 py-2">Customer Name</th>
                <th className="px-2.5 py-2">Registered Address</th>
                <th className="px-2.5 py-2">Audit Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {SA505_DEBTORS.slice(0, 13).map((d) => (
                <tr
                  key={d.ref}
                  className={d.isRelatedAddress ? 'bg-amber-50/70' : 'hover:bg-slate-50'}
                >
                  <td className="px-2.5 py-2 font-mono font-bold text-slate-900">
                    {d.ref}
                  </td>
                  <td className="px-2.5 py-2 font-semibold text-slate-800">
                    {d.name}
                    <div className="font-mono text-[11px] font-normal text-slate-500">
                      {d.contactEmail}
                    </div>
                  </td>
                  <td className="px-2.5 py-2 text-slate-700">
                    <span className={d.isRelatedAddress ? 'font-semibold text-[#9A3412]' : ''}>
                      {d.address}
                    </span>
                  </td>
                  <td className="px-2.5 py-2">
                    {d.isRelatedAddress ? (
                      s505.addressRedFlagNoted ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#047857]">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Red Flag Logged
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            updateSa505((prev505, full) => ({
                              skepticism: Math.min(100, full.skepticism + 10),
                              evidenceQuality: Math.min(100, full.evidenceQuality + 6),
                              sa505: { ...prev505, addressRedFlagNoted: true },
                              consequences: {
                                ...full.consequences,
                                sa505AddressFlagged: true,
                              },
                            }));
                            onNotify(
                              'Related Party Red Flag logged! TB-14 Sri Balaji shares Kaveri Spinning’s exact registered office address. MD Anil Khanna has responded below.',
                              'success'
                            );
                          }}
                          className="inline-flex items-center gap-1 rounded bg-[#B91C1C] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#991B1B]"
                        >
                          <Flag className="h-3 w-3" /> Flag Shared Address
                        </button>
                      )
                    ) : (
                      <span className="text-[11px] text-slate-400">Independent address</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {s505.addressRedFlagNoted && (
          <div className="space-y-2.5 rounded border border-amber-300 bg-amber-50/70 p-3.5">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
              <div className="text-xs text-slate-800">
                <p className="font-bold text-[#9A3412]">
                  Incoming Reply from MD Anil Khanna (Related Party Pushback)
                </p>
                <p className="mt-1 italic text-slate-700">
                  {SA505_STATIC_DOCS.mdBrotherInLawQuote}
                </p>
              </div>
            </div>
            {s505.mdBrotherInLawHandled === 'pending' ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateSa505((prev505, full) => ({
                      compliance: Math.min(100, full.compliance + 8),
                      skepticism: Math.min(100, full.skepticism + 8),
                      sa505: { ...prev505, mdBrotherInLawHandled: 'rejected' },
                    }));
                    onNotify(
                      'MD’s excuse rejected! Under Ind AS 24 & SA 550, substance over form and close family influence require Related Party testing in WP-E4.',
                      'success'
                    );
                  }}
                  className="rounded bg-[#047857] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#065F46]"
                >
                  Reject Excuse &amp; Escalate to WP-E4 (SA 550)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateSa505((prev505, full) => ({
                      compliance: Math.max(0, full.compliance - 15),
                      skepticism: Math.max(0, full.skepticism - 15),
                      sa505: { ...prev505, mdBrotherInLawHandled: 'accepted' },
                    }));
                    onNotify(
                      'Red Flag missed! Never accept management’s narrow legalistic excuse when shared premises & ₹2.41 Cr balance indicate potential undisclosed related-party risk.',
                      'error'
                    );
                  }}
                  className="rounded border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50"
                >
                  Accept MD’s Excuse
                </button>
              </div>
            ) : (
              <p className="text-xs font-semibold text-[#047857]">
                {s505.mdBrotherInLawHandled === 'rejected'
                  ? '✓ Rejected MD’s excuse — Related-Party address link escalated to WP-E4 (saves 1 Time Token in SA 550).'
                  : '✕ Accepted MD’s excuse — Engagement Partner Meera will flag this under SA 550 / SA 505 skepticism.'}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  if (doc.id === 'doc-wp1-prior-conf') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Prior Auditor Working Paper · FY 2024–25 (Engagement Partner Suresh Iyer &amp; Co.)
            </p>
            <h3 className="text-sm font-bold text-slate-900">
              Prior Year External Confirmation Results Summary
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onOpenDoc('doc-wp1-ledger')}
            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Open SA 505 Mailroom →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SA505_STATIC_DOCS.priorYearSummaryStats.map((st) => (
            <div key={st.label} className={`rounded border p-2.5 ${st.box}`}>
              <p className={`text-[10px] font-bold uppercase ${st.labelTone}`}>
                {st.label}
              </p>
              <p className={`font-mono text-lg font-bold tabular-nums ${st.tone}`}>
                {st.value}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2 rounded border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
          <p>
            <strong>Auditor Note (Engagement Partner Suresh Iyer):</strong> Out of 12 external
            confirmations dispatched in FY 2024–25,{' '}
            <strong>TB-14 Sri Balaji Traders</strong> failed to reply even after a
            second reminder. Existence was ultimately verified via subsequent RTGS bank
            receipts in January.
          </p>
          <p className="font-medium text-[#1D4ED8]">
            Audit Takeaway: Expect TB-14 to ignore confirmations again — send a positive
            request anyway, follow up with a 2nd request, and be ready with subsequent
            cash receipt tick-and-tie!
          </p>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wp1-bank-dec') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Client-Supplied Statement · Deccan Commercial Bank Current A/c #50200041982210
            </p>
            <h3 className="text-sm font-bold text-slate-900">
              Deccan Commercial Bank Statement — Dec 31 Closing Balance: ₹3,20,00,000
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              onOpenDoc('doc-wp1-ledger');
              setStage('refusals');
            }}
            className="rounded bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173A73]"
          >
            Handle Bank Confirmation →
          </button>
        </div>

        <div className="space-y-1 rounded border border-amber-300 bg-amber-50/70 p-3 text-xs text-slate-800">
          <p className="font-bold text-[#9A3412]">
            SA 505 ¶A1 Warning — Client Bank PDF Is Incomplete Evidence
          </p>
          <p>
            A client-supplied PDF statement confirms ledger cash flow, but it does{' '}
            <strong>NOT</strong> independently verify pledged deposits, lien/margin
            holds, bank guarantees, or off-balance-sheet credit covenants. Send a direct
            confirmation request to Deccan Commercial Bank!
          </p>
        </div>

        <div className="space-y-1.5 rounded border border-slate-200 bg-white p-3.5 font-mono text-xs tabular-nums">
          {SA505_STATIC_DOCS.bankMetaRows.map((row) => (
            <div
              key={row.label}
              className="flex justify-between border-b border-slate-100 pb-1"
            >
              <span className="text-slate-500">{row.label}</span>
              <span className="font-semibold text-slate-900">{row.value}</span>
            </div>
          ))}
          <div className="flex justify-between">
            <span className="text-slate-500">Direct SA 505 Bank Reply</span>
            <span
              className={
                s505.refusal2Bank === 'confirmed'
                  ? 'font-bold text-[#047857]'
                  : 'font-bold text-[#B91C1C]'
              }
            >
              {s505.refusal2Bank === 'confirmed'
                ? 'RECEIVED (₹50L Pledge Revealed!)'
                : 'NOT YET OBTAINED'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wp1-cfo-email') {
    return (
      <div className="space-y-4">
        <div className="space-y-3 rounded border border-slate-200 bg-white p-4 text-xs text-slate-800">
          <div className="border-b border-slate-200 pb-2">
            <p className="font-bold text-slate-900">
              {SA505_STATIC_DOCS.cfoEmailHeader.from}
            </p>
            <p className="text-slate-500">
              {SA505_STATIC_DOCS.cfoEmailHeader.subject}
            </p>
          </div>
          <p className="leading-relaxed">
            “Hi Audit Team,
            <br />
            <br />
            Two quick requests before you dispatch letters:
            <br />
            1.{' '}
            <strong>
              Please do NOT send a confirmation letter to Sri Balaji Traders
            </strong>{' '}
            (₹2.41 crore). They’ve been our trusted partner for 20 years and will be
            offended if auditors question their account.
            <br />
            2. <strong>Don’t bother sending a confirmation to Deccan Commercial Bank</strong> either —
            we’ve already uploaded the Dec 31 bank statement PDF showing ₹3.20 crore.
            <br />
            <br />
            Thanks for being pragmatic,
            <br />
            Ananya Rao, CFO”
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              onOpenQueryWithPreset('Management / CFO', 'q-sa505-resist-cfo')
            }
            className="inline-flex items-center gap-1.5 rounded bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173A73]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Challenge CFO Refusal in Query Bar (SA 505 ¶8)
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenDoc('doc-wp1-ledger');
              setStage('refusals');
            }}
            className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Open Refusals &amp; Bank Panel
          </button>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wp1-mgmt-rep') {
    return (
      <div className="space-y-4">
        <div className="space-y-2 rounded border border-red-200 bg-red-50/70 p-4 text-xs">
          <div className="flex items-center gap-2 font-bold text-[#B91C1C]">
            <ShieldAlert className="h-4 w-4" />
            SA 505 / SA 580 Trap — Draft Management Representation Letter
          </div>
          <p className="italic text-slate-800">{SA505_STATIC_DOCS.mgmtRepQuote}</p>
          <p className="text-slate-700">
            <strong>Auditor Rule:</strong> Written representations are complementary
            evidence only — they <strong>NEVER</strong> substitute for external
            confirmations or alternative procedures. Do NOT attach this draft to WP-E1!
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenDoc('doc-wp1-ledger')}
          className="rounded bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173A73]"
        >
          Return to SA 505 Mailroom →
        </button>
      </div>
    );
  }

  if (doc.id === 'doc-wp1-ravi-pressure') {
    return (
      <div className="space-y-4">
        <div className="space-y-2.5 rounded border border-red-300 bg-red-50/70 p-4 text-xs text-slate-800">
          <p className="font-bold uppercase tracking-wider text-[#B91C1C]">
            Urgent Internal Email · Engagement Partner Ravi Sharma (Engagement Partner)
          </p>
          <p className="italic leading-relaxed">{SA505_STATIC_DOCS.raviPressureQuote}</p>
          <button
            type="button"
            onClick={() => {
              onOpenDoc('doc-wp1-ledger');
              setStage('refusals');
            }}
            className="rounded bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173A73]"
          >
            Respond to Partner Pressure in Refusals Panel →
          </button>
        </div>
      </div>
    );
  }

  if (
    doc.id === 'doc-wp1-conf-summary' ||
    doc.id === 'doc-wp1-tick-schedule' ||
    doc.id === 'doc-wp1-tb18-report' ||
    doc.id === 'doc-wp1-hdfc-reply'
  ) {
    return (
      <div className="space-y-4">
        <div className="space-y-2 rounded border border-emerald-200 bg-emerald-50/60 p-4 text-xs text-slate-800">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#047857]">
              <CheckCircle2 className="h-4 w-4" />
              Verified Audit Schedule · {doc.filename}
            </span>
            <button
              type="button"
              onClick={() => onOpenDoc('doc-wp1-ledger')}
              className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 hover:bg-slate-50"
            >
              Back to Mailroom
            </button>
          </div>
          <p className="font-semibold text-slate-900">{doc.title}</p>
          <p className="leading-relaxed text-slate-700">{doc.summary}</p>
          {doc.id === 'doc-wp1-hdfc-reply' && (
            <div className="mt-2 space-y-2 rounded border border-amber-300 bg-amber-50 p-3">
              <p className="font-bold text-[#9A3412]">
                CRITICAL FINDING — Undisclosed Restricted Cash (SA 505 ¶A1)
              </p>
              <p className="text-slate-800">
                Deccan Commercial Bank confirms Dec 31 balance of <strong>₹3,20,00,000</strong>, but
                discloses that <strong>₹50,00,000 is pledged as margin money</strong>{' '}
                against a Bank Guarantee issued to Tamil Nadu Electricity Board. This
                restriction is NOT disclosed in Kaveri’s draft Balance Sheet!
              </p>
              {!s505.bankPledgeNoted ? (
                <button
                  type="button"
                  onClick={flagBankPledge}
                  className="rounded bg-[#B45309] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#92400E]"
                >
                  Flag ₹50L Undisclosed Pledge → Carry to WP-C1 &amp; WP-R1
                </button>
              ) : (
                <p className="font-semibold text-[#047857]">
                  ✓ ₹50L pledge presentation misstatement logged for WP-C1 &amp; WP-R1.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- MAIN INTERACTIVE SA 505 MAILROOM WORKBENCH (doc-wp1-ledger) ---

  const setDebtorSelection = (nextRefs: string[]) => {
    if (s505.requestsSent) return;
    updateSa505((prev505) => ({
      wp1SelectedConfirmRefs: nextRefs,
      sa505: { ...prev505, selectedDebtorRefs: nextRefs },
    }));
  };

  const toggleDebtor = (ref: string) => {
    const exists = s505.selectedDebtorRefs.includes(ref);
    setDebtorSelection(
      exists
        ? s505.selectedDebtorRefs.filter((r) => r !== ref)
        : [...s505.selectedDebtorRefs, ref]
    );
  };

  const handleConfirmSelection = () => {
    if (selectedDebtors.length === 0) {
      onNotify('Select debtors from the 42-account ledger first.', 'error');
      return;
    }

    const skippedBalaji = !hasBalaji;
    const selectedAll42 = selectedDebtors.length >= 40;
    const skippedLowValue = lowSelectedCount < 1;
    const tooFew = selectedDebtors.length <= 3 || coveragePct < 25;

    const nextTypes: Record<string, Sa505ConfirmationType> = { ...s505.confirmTypes };
    selectedDebtors.forEach((d) => {
      if (!nextTypes[d.ref]) {
        nextTypes[d.ref] =
          d.tier === 'Low' && d.ref !== 'TB-33' ? 'negative' : 'positive';
      }
    });

    updateSa505((prev505, full) => {
      let compliance = full.compliance;
      let evidenceQuality = full.evidenceQuality;
      let timeTokens = full.timeTokens;

      if (skippedBalaji) compliance = Math.max(0, compliance - 30);
      if (selectedAll42) timeTokens = Math.max(0, timeTokens - 3);
      if (tooFew) compliance = Math.max(0, compliance - 15);
      if (isGoldilocks) {
        compliance = Math.min(100, compliance + 8);
        evidenceQuality = Math.min(100, evidenceQuality + 8);
      }

      return {
        compliance,
        evidenceQuality,
        timeTokens,
        sa505: {
          ...prev505,
          selectionConfirmed: true,
          selectionTrapFlags: {
            skippedBalaji,
            selectedAll42,
            skippedLowValue,
            tooFew,
          },
          confirmTypes: nextTypes,
        },
      };
    });

    if (skippedBalaji) {
      onNotify(
        'Major Trap! You skipped TB-14 Sri Balaji (₹2.41 Cr Significant Risk). Compliance −30. You can still go back before sending.',
        'error'
      );
    } else if (selectedAll42) {
      onNotify(
        'Over-Auditing Penalty (−3 Time Tokens): Confirming all 42 debtors wastes audit resources. SA 505 ¶10 uses risk-based sampling.',
        'error'
      );
    } else if (tooFew || skippedLowValue) {
      onNotify(
        'Selection Warning: Aim for 12–15 debtors (70–80% coverage) including High, Medium, and at least 2 Low-Value debtors.',
        'info'
      );
    } else {
      onNotify(
        `Goldilocks Sample Locked (${selectedDebtors.length} debtors · ${coveragePct}% coverage)! Now design Positive vs Negative requests.`,
        'success'
      );
    }
    setStage('design');
  };

  const applyBulkConfirmType = (mode: 'positive' | 'negative' | 'mixed') => {
    if (s505.requestsSent) return;
    const next: Record<string, Sa505ConfirmationType> = {};
    selectedDebtors.forEach((d) => {
      if (mode === 'positive') next[d.ref] = 'positive';
      else if (mode === 'negative') next[d.ref] = 'negative';
      else next[d.ref] = d.tier === 'Low' && d.ref !== 'TB-33' ? 'negative' : 'positive';
    });
    updateSa505((prev505) => ({ sa505: { ...prev505, confirmTypes: next } }));
  };

  const handleSendRequests = () => {
    const c = s505.controlsVerified;
    if (!c.addressedToDebtor || !c.signedByAuditor || !c.returnToAuditor) {
      onNotify(
        'SA 505 ¶7 Control Breach! Verify all 3 critical auditor controls (addressed to debtor, signed by auditor, return to auditor’s office) before dispatching.',
        'error'
      );
      return;
    }

    const negOnHighRisk = selectedDebtors.some(
      (d) =>
        (d.tier === 'High' || d.ref === 'TB-14') &&
        s505.confirmTypes[d.ref] === 'negative'
    );
    const allPositiveOnLow =
      lowSelectedCount >= 2 &&
      selectedDebtors
        .filter((d) => d.tier === 'Low' && d.ref !== 'TB-33')
        .every((d) => s505.confirmTypes[d.ref] === 'positive');

    const raviDoc = buildSa505RaviPressureDoc();

    updateSa505((prev505, full) => ({
      auditDay: Math.max(full.auditDay, 8),
      wp1ConfirmationSent: true,
      evidenceQuality: Math.min(100, full.evidenceQuality + (c.prepaidEnvelope ? 10 : 5)),
      timeTokens: allPositiveOnLow
        ? Math.max(0, full.timeTokens - 2)
        : full.timeTokens,
      compliance: negOnHighRisk
        ? Math.max(0, full.compliance - 20)
        : Math.min(100, full.compliance + 5),
      inbox: ensureDocInInbox(full.inbox, raviDoc),
      sa505: { ...prev505, requestsSent: true },
    }));

    if (negOnHighRisk) {
      onNotify(
        'Dispatched (Day 8), but SA 505 ¶15 Trap triggered: Negative confirmations cannot be used on High-Risk balances like Sri Balaji!',
        'error'
      );
    } else if (allPositiveOnLow) {
      onNotify(
        'Dispatched (Day 8) — Note: Sending Positive requests to small Low-Risk debtors cost 2 extra Time Tokens.',
        'info'
      );
    } else {
      onNotify(
        'All confirmation requests dispatched under auditor control! Advanced to Day 8 — Mailroom responses & an urgent Partner email have arrived.',
        'success'
      );
    }
    setStage('inbox');
  };

  const handleTickAgreedResponses = () => {
    const summaryDoc = buildSa505SummaryDoc(
      state.auditDay,
      selectedDebtors.length,
      coveragePct
    );
    updateSa505((prev505, full) => ({
      evidenceQuality: Math.min(100, full.evidenceQuality + 8),
      inbox: ensureDocInInbox(full.inbox, summaryDoc),
      workingPapers: attachDocToWp1(full, summaryDoc.id),
      sa505: { ...prev505, agreedTicked: true },
    }));
    onNotify(
      'Agreed positive & silent negative confirmations reconciled! SA505_Confirmations_Summary.pdf attached to WP-E1.',
      'success'
    );
  };

  const handleLogTb18 = () => {
    if (s505.tb18Cause !== 'fraud-fictitious') {
      onNotify(
        'Look closely at all 3 TB-18 documents: NO GRN, NO subsequent cash receipt, and Gupta Textiles explicitly says they never ordered or received #INV-2847 (₹7L). Classify the true cause first!',
        'error'
      );
      return;
    }
    const tb18Doc = buildSa505Tb18Doc(state.auditDay);
    updateSa505((prev505, full) => ({
      evidenceQuality: Math.min(100, full.evidenceQuality + 8),
      skepticism: Math.min(100, full.skepticism + 8),
      inbox: ensureDocInInbox(full.inbox, tb18Doc),
      workingPapers: attachDocToWp1(full, tb18Doc.id),
      consequences: { ...full.consequences, sa505Tb18MisstatementLogged: true },
      sa505: { ...prev505, tb18LoggedToWpC1: true },
    }));
    onNotify(
      'TB-18 ₹7,00,000 fictitious sale documented & logged to WP-C1! TB18_Disagreement_Investigation.pdf attached to WP-E1.',
      'success'
    );
  };

  const handleFollowUpChoice = (
    choice: 'second-request' | 'phone-email' | 'alt-direct' | 'mgmt-rep'
  ) => {
    if (choice === 'mgmt-rep') {
      updateSa505((prev505, full) => ({
        compliance: Math.max(0, full.compliance - 30),
        skepticism: Math.max(0, full.skepticism - 20),
        wp1MgmtRepUsed: true,
        mgmtRepShortcuts: full.mgmtRepShortcuts + 1,
        consequences: { ...full.consequences, wp1DebtorDefaulted: true },
        sa505: { ...prev505, tb14FollowUpStep: 'mgmt-rep' },
      }));
      onNotify(
        'Major SA 505 ¶12 Trap! Management representations NEVER replace non-response alternative procedures. Compliance −30.',
        'error'
      );
      return;
    }
    if (choice === 'second-request') {
      updateSa505((prev505, full) => ({
        auditDay: Math.max(full.auditDay, 10),
        compliance: Math.min(100, full.compliance + 8),
        evidenceQuality: Math.min(100, full.evidenceQuality + 6),
        sa505: { ...prev505, tb14FollowUpStep: 'second-request', tb33Replied: true },
      }));
      onNotify(
        'Second confirmation requests dispatched (Day 10)! TB-33 Cauvery Yarn replied confirming ₹18L. TB-14 Sri Balaji STILL did not reply — run Alternative Procedures below.',
        'success'
      );
      return;
    }
    updateSa505((prev505, full) => ({
      auditDay: Math.max(full.auditDay, 10),
      compliance:
        choice === 'alt-direct'
          ? Math.max(0, full.compliance - 5)
          : full.compliance,
      sa505: {
        ...prev505,
        tb14FollowUpStep: choice,
        tb33Replied: choice === 'phone-email',
      },
    }));
    onNotify(
      choice === 'alt-direct'
        ? 'Skipped 2nd request (minor SA 505 ¶15 note). Alternative Procedures workbench unlocked below.'
        : 'Direct follow-up attempted. TB-33 confirmed; TB-14 remains silent — proceed to Alternative Procedures.',
      'info'
    );
  };

  const toggleAltProc = (id: string) => {
    const exists = s505.altProceduresSelected.includes(id);
    const next = exists
      ? s505.altProceduresSelected.filter((x) => x !== id)
      : [...s505.altProceduresSelected, id];
    updateSa505((prev505) => ({
      sa505: { ...prev505, altProceduresSelected: next },
    }));
  };

  const handleTickBankRow = (bankRef: string) => {
    if (selectedLedgerForTick !== 'TB-14') {
      onNotify(
        'Click Debtors Ledger row TB-14 (Sri Balaji ₹2,41,00,000) first, then click the matching bank receipt row.',
        'info'
      );
      return;
    }
    if (bankRef !== 'BS-09') {
      onNotify(
        'Amount/party mismatch! Match TB-14 (₹2,41,00,000) to BS-09 (RTGS · Sri Balaji Traders · ₹2,41,00,000).',
        'error'
      );
      return;
    }
    const onlyWeak =
      s505.altProceduresSelected.length === 1 &&
      s505.altProceduresSelected.includes('correspondence');
    if (onlyWeak) {
      onNotify(
        'Debtor correspondence alone is weak evidence! Select Subsequent Cash Receipts and/or Invoices & GRNs.',
        'error'
      );
      return;
    }
    const tickDoc = buildSa505TickScheduleDoc(state.auditDay);
    updateSa505((prev505, full) => ({
      wp1SelectedLedgerRef: 'TB-14',
      wp1TickAndTieDone: true,
      evidenceQuality: Math.min(100, full.evidenceQuality + 12),
      compliance: Math.min(100, full.compliance + 8),
      inbox: ensureDocInInbox(full.inbox, tickDoc),
      workingPapers: attachDocToWp1(full, tickDoc.id),
      sa505: {
        ...prev505,
        altProceduresSelected: Array.from(
          new Set([...prev505.altProceduresSelected, 'subsequent-receipts'])
        ),
        altProceduresDone: true,
      },
    }));
    onNotify(
      'Tick-and-Tie Verified (TB-14 ↔ BS-09 ₹2,41,00,000)! Tick_and_Tie_Schedule_TB14_BS09.pdf attached to WP-E1.',
      'success'
    );
  };

  const handleSendDirectBankConfirm = () => {
    const hdfcDoc = buildSa505HdfcReplyDoc(state.auditDay);
    updateSa505((prev505, full) => ({
      auditDay: Math.max(full.auditDay, 12),
      wp1BankRequested: true,
      evidenceQuality: Math.min(100, full.evidenceQuality + 10),
      compliance: Math.min(100, full.compliance + 10),
      inbox: ensureDocInInbox(full.inbox, hdfcDoc),
      workingPapers: attachDocToWp1(full, hdfcDoc.id),
      consequences: { ...full.consequences, sa505BankSkipped: false },
      sa505: { ...prev505, refusal2Bank: 'confirmed' },
    }));
    onNotify(
      'Direct Deccan Commercial Bank confirmation received (Day 12)! It confirms ₹3.20 Cr AND reveals an undisclosed ₹50,00,000 pledge! Flag it below.',
      'success'
    );
  };

  const stageItems: { id: Sa505MailroomStage; label: string; done: boolean }[] = [
    { id: 'select', label: '1. Select Debtors', done: s505.selectionConfirmed },
    {
      id: 'design',
      label: '2. Design Requests',
      done: s505.selectionConfirmed && Object.keys(s505.confirmTypes).length > 0,
    },
    { id: 'queue', label: '3. Mailroom Queue', done: s505.requestsSent },
    {
      id: 'inbox',
      label: '4. Inbox & Alt Procs',
      done: s505.agreedTicked && s505.tb18LoggedToWpC1 && s505.altProceduresDone,
    },
    {
      id: 'refusals',
      label: '5. Refusals & Bank',
      done:
        s505.refusal1SriBalaji === 'resisted' &&
        s505.refusal2Bank === 'confirmed' &&
        s505.bankPledgeNoted &&
        s505.raviWithdrawHandled === 'resisted',
    },
  ];

  const activeTb18Tab = SA505_TB18_TABS.find((t) => t.id === tb18ActiveDoc)!;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2C59]">
            SA 505 · The Mailroom — External Confirmations Workbench
          </p>
          <p className="text-xs text-slate-500">
            Debtors ₹18.40 Cr (42 Accounts) · Deccan Commercial Bank ₹3.20 Cr · Materiality ₹
            {state.consequences.sa320MaterialityLakhs || 60}L
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {stageItems.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStage(st.id)}
              className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                stage === st.id
                  ? 'border-[#0F2C59] bg-[#0F2C59] text-white'
                  : st.done
                    ? 'border-emerald-200 bg-emerald-50 text-[#047857] hover:bg-emerald-100'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {st.done && <CheckCircle2 className="h-3 w-3" />}
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {state.consequences.sa300DebtorsUnderAllocated && (
        <div className="flex items-start gap-2 rounded border border-amber-300 bg-amber-50/70 px-3 py-2 text-xs text-[#9A3412]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Phase 2 Consequence (SA 300):</strong> You allocated under 55 hours
            to Debtors in WP-P4 — monitor your Time Tokens carefully while testing
            high-risk confirmations.
          </span>
        </div>
      )}

      {/* STAGE 1: SELECT DEBTORS */}
      {stage === 'select' && (
        <div className="space-y-3">
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded border p-3 ${
              isGoldilocks
                ? 'border-emerald-300 bg-emerald-50/70'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div>
                <span className="block text-[10px] font-bold uppercase text-slate-500">
                  Selected Debtors
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                  {selectedDebtors.length} / 42
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase text-slate-500">
                  Rupee Coverage
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                  ₹{(selectedLakhs / 100).toFixed(2)} Cr ({coveragePct}%)
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase text-slate-500">
                  Low-Value Sample
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                  {lowSelectedCount} selected
                </span>
              </div>
            </div>
            <div className="text-xs font-semibold">
              {isGoldilocks ? (
                <span className="inline-flex items-center gap-1.5 text-[#047857]">
                  <CheckCircle2 className="h-4 w-4" />
                  Goldilocks Zone! (Risk-based High + Medium + Low sample)
                </span>
              ) : (
                <span className="text-slate-600">
                  Target: 12–15 debtors (70–80%), incl. TB-14, High/Medium &amp; ≥2
                  Low-Value
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                disabled={s505.requestsSent}
                onClick={() => {
                  setDebtorSelection([...SA505_RECOMMENDED_REFS]);
                  onNotify(
                    'Risk-based sample selected: 15 debtors covering 73.0% of ₹18.40 Cr (all High/Medium + TB-33 + 2 Low-Value debtors).',
                    'info'
                  );
                }}
                className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-[#047857] hover:bg-emerald-100 disabled:opacity-50"
              >
                Risk-Based Sample (15 · 73%)
              </button>
              <button
                type="button"
                disabled={s505.requestsSent}
                onClick={() =>
                  setDebtorSelection(
                    SA505_DEBTORS.filter((d) => d.tier === 'High').map((d) => d.ref)
                  )
                }
                className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Select High-Value Only
              </button>
              <button
                type="button"
                disabled={s505.requestsSent}
                onClick={() => setDebtorSelection(SA505_DEBTORS.map((d) => d.ref))}
                className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Select All (42)
              </button>
              <button
                type="button"
                disabled={s505.requestsSent}
                onClick={() => setDebtorSelection([])}
                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-slate-50 disabled:opacity-50"
              >
                Clear
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {(['ALL', 'High', 'Medium', 'Low'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTierFilter(t)}
                  className={`rounded border px-2 py-1 text-[11px] font-semibold ${
                    tierFilter === t
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {t}
                </button>
              ))}
              <div className="relative">
                <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter..."
                  className="w-28 rounded border border-slate-200 bg-white py-1 pl-6 pr-2 text-xs text-slate-800 focus:border-[#0F2C59] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="max-h-72 overflow-y-auto rounded border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="w-8 px-2.5 py-2">Sel</th>
                  <th className="px-2.5 py-2">Ref</th>
                  <th className="px-2.5 py-2">Debtor &amp; Risk Profile</th>
                  <th className="px-2.5 py-2 text-right">Balance</th>
                  <th className="px-2.5 py-2 text-right">Age</th>
                  <th className="px-2.5 py-2">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredDebtors.map((d) => {
                  const checked = s505.selectedDebtorRefs.includes(d.ref);
                  return (
                    <tr
                      key={d.ref}
                      onClick={() => toggleDebtor(d.ref)}
                      className={`cursor-pointer transition-colors ${
                        checked
                          ? 'bg-blue-50/70'
                          : d.ref === 'TB-14'
                            ? 'bg-amber-50/40 hover:bg-amber-50'
                            : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-2.5 py-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={s505.requestsSent}
                          onChange={() => {}}
                          className="h-3.5 w-3.5 rounded border-slate-300 text-[#0F2C59]"
                        />
                      </td>
                      <td className="px-2.5 py-2 font-mono font-bold text-slate-900">
                        {d.ref}
                      </td>
                      <td className="px-2.5 py-2">
                        <span className="font-semibold text-slate-900">{d.name}</span>
                        <span className="ml-1.5 text-[11px] text-slate-400">
                          ({d.city})
                        </span>
                        <div className="text-[11px] text-slate-500">{d.riskNote}</div>
                      </td>
                      <td className="px-2.5 py-2 text-right font-mono font-semibold tabular-nums text-slate-900">
                        {d.amountFormatted}
                      </td>
                      <td
                        className={`px-2.5 py-2 text-right font-mono tabular-nums ${
                          d.ageingDays > 90
                            ? 'font-bold text-[#B91C1C]'
                            : 'text-slate-600'
                        }`}
                      >
                        {d.ageingDays}d
                      </td>
                      <td className="px-2.5 py-2">
                        <span
                          className={`text-[11px] font-bold ${
                            d.tier === 'High'
                              ? 'text-[#B91C1C]'
                              : d.tier === 'Medium'
                                ? 'text-[#B45309]'
                                : 'text-slate-500'
                          }`}
                        >
                          {d.tier}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => onOpenDoc('doc-wp1-master')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline"
            >
              <Building2 className="h-3.5 w-3.5" />
              Inspect Customer_Master_List.pdf (Check Addresses!)
            </button>
            <button
              type="button"
              onClick={handleConfirmSelection}
              className="rounded bg-[#0F2C59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173A73]"
            >
              Confirm Sample &amp; Design Requests →
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: DESIGN REQUESTS */}
      {stage === 'design' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-slate-200 bg-slate-50 p-3">
            <div className="text-xs text-slate-700">
              <strong>SA 505 ¶11–14 Design Rule:</strong> Use{' '}
              <span className="font-bold text-[#0F2C59]">Positive</span> for High &amp;
              Medium risk/material balances (reply mandatory). Use{' '}
              <span className="font-bold text-[#047857]">Negative</span> only for
              Low-Risk small balances (reply only if disagreed).
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'mixed', label: 'Mixed (Risk-Based)', primary: true },
                  { id: 'positive', label: 'Positive for All', primary: false },
                  { id: 'negative', label: 'Negative for All', primary: false },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  disabled={s505.requestsSent}
                  onClick={() => applyBulkConfirmType(m.id)}
                  className={`rounded border px-2.5 py-1 text-xs font-semibold disabled:opacity-50 ${
                    m.primary
                      ? 'border-emerald-300 bg-emerald-50 text-[#047857] hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {selectedDebtors.length === 0 ? (
            <div className="rounded border border-slate-200 p-4 text-center text-xs text-slate-500">
              No debtors selected yet. Go back to Step 1 to pick your sample.
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto rounded border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-2.5 py-2">Debtor</th>
                    <th className="px-2.5 py-2 text-right">Balance</th>
                    <th className="px-2.5 py-2">Risk Tier</th>
                    <th className="px-2.5 py-2">Confirmation Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {selectedDebtors.map((d) => {
                    const cType = s505.confirmTypes[d.ref] ?? 'positive';
                    const isTrap =
                      (d.tier === 'High' || d.ref === 'TB-14') && cType === 'negative';
                    return (
                      <tr
                        key={d.ref}
                        className={isTrap ? 'bg-red-50/60' : 'hover:bg-slate-50'}
                      >
                        <td className="px-2.5 py-2">
                          <span className="font-mono font-bold text-slate-900">
                            {d.ref}
                          </span>{' '}
                          <span className="font-semibold text-slate-800">{d.name}</span>
                        </td>
                        <td className="px-2.5 py-2 text-right font-mono font-semibold tabular-nums">
                          {d.amountFormatted}
                        </td>
                        <td className="px-2.5 py-2 font-semibold text-slate-600">
                          {d.tier}
                        </td>
                        <td className="px-2.5 py-2">
                          <div className="inline-flex rounded border border-slate-200 bg-slate-50 p-0.5">
                            {(['positive', 'negative'] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                disabled={s505.requestsSent}
                                onClick={() =>
                                  updateSa505((prev505) => ({
                                    sa505: {
                                      ...prev505,
                                      confirmTypes: {
                                        ...prev505.confirmTypes,
                                        [d.ref]: opt,
                                      },
                                    },
                                  }))
                                }
                                className={`rounded px-2.5 py-0.5 text-[11px] font-semibold capitalize transition-colors ${
                                  cType === opt
                                    ? opt === 'positive'
                                      ? 'bg-[#0F2C59] text-white'
                                      : 'bg-[#047857] text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                          {isTrap && (
                            <span className="ml-2 text-[11px] font-bold text-[#B91C1C]">
                              ✕ High-risk cannot use Negative!
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex justify-between pt-1">
            <button
              type="button"
              onClick={() => setStage('select')}
              className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Back to Selection
            </button>
            <button
              type="button"
              onClick={() => setStage('queue')}
              className="rounded bg-[#0F2C59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173A73]"
            >
              Proceed to Mailroom Queue →
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: MAILROOM QUEUE */}
      {stage === 'queue' && (
        <div className="space-y-4">
          <div className="space-y-3 rounded border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#0F2C59]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  SA 505 ¶7 — Maintaining Auditor Control Over Confirmations
                </h4>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-slate-600">
                {selectedDebtors.length} letters queued
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {SA505_CONTROL_ITEMS.map((item) => {
                const checked = s505.controlsVerified[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex cursor-pointer items-start gap-2.5 rounded border p-2.5 transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={s505.requestsSent}
                      onChange={(e) =>
                        updateSa505((prev505) => ({
                          sa505: {
                            ...prev505,
                            controlsVerified: {
                              ...prev505.controlsVerified,
                              [item.key]: e.target.checked,
                            },
                          },
                        }))
                      }
                      className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-[#0F2C59]"
                    />
                    <span className="text-slate-800">
                      {item.label}{' '}
                      {item.required && (
                        <span className="font-bold text-[#B91C1C]">*</span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStage('design')}
              className="rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Back to Design
            </button>
            {s505.requestsSent ? (
              <button
                type="button"
                onClick={() => setStage('inbox')}
                className="rounded bg-[#047857] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46]"
              >
                Dispatched (Day 8) — View Mailroom Inbox →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSendRequests}
                className="inline-flex items-center gap-1.5 rounded bg-[#0F2C59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173A73]"
              >
                <Send className="h-3.5 w-3.5" />
                Send All Requests (Advance Day 6 → Day 8)
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 4: MAILROOM INBOX */}
      {stage === 'inbox' && (
        <div className="space-y-4">
          {!s505.requestsSent ? (
            <div className="rounded border border-amber-200 bg-amber-50 p-4 text-xs text-[#9A3412]">
              No confirmations have been dispatched yet. Complete Steps 1–3 and click{' '}
              <strong>Send All Requests</strong> first.
            </div>
          ) : (
            <>
              <div className="space-y-2.5 rounded border border-slate-200 bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#047857]">
                      Type A · Positive Agreed &amp; Silent Negative Confirmations
                    </p>
                    <p className="text-xs text-slate-600">
                      TB-07 (₹1.85 Cr), TB-22 (₹1.42 Cr), TB-31 (₹95L), and selected
                      Medium debtors replied confirming exact book balances. Low-risk
                      Negative letters returned zero disputes.
                    </p>
                  </div>
                  {s505.agreedTicked ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857]">
                      <CheckCircle2 className="h-4 w-4" /> Summary Attached
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleTickAgreedResponses}
                      className="rounded bg-[#047857] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#065F46]"
                    >
                      Tick &amp; Tie Agreed Responses
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3 rounded border border-red-200 bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-100 pb-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                      Type B · Disagreement Exception — TB-18 Gupta Textiles
                    </p>
                    <p className="font-mono text-xs tabular-nums text-slate-700">
                      Client Ledger: <strong>₹45,00,000</strong> vs. Debtor Confirmation:{' '}
                      <strong>₹38,00,000</strong> · Variance:{' '}
                      <strong className="text-[#B91C1C]">₹7,00,000</strong>
                    </p>
                  </div>
                  {s505.tb18LoggedToWpC1 && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857]">
                      <CheckCircle2 className="h-4 w-4" /> ₹7L Logged to WP-C1
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {SA505_TB18_TABS.map((tab) => {
                    const seen = s505.tb18DocsInspected.includes(tab.id);
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setTb18ActiveDoc(tab.id);
                          if (!seen) {
                            updateSa505((prev505) => ({
                              sa505: {
                                ...prev505,
                                tb18DocsInspected: [
                                  ...prev505.tb18DocsInspected,
                                  tab.id,
                                ],
                              },
                            }));
                          }
                        }}
                        className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold ${
                          tb18ActiveDoc === tab.id
                            ? 'border-[#0F2C59] bg-[#0F2C59] text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <FileText className="h-3 w-3" />
                        {tab.label}
                        {seen && ' ✓'}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
                  <div
                    className={
                      activeTb18Tab.isMono ? 'space-y-1 font-mono tabular-nums' : 'space-y-1'
                    }
                  >
                    <p className="font-sans font-bold text-slate-900">
                      {activeTb18Tab.title}
                    </p>
                    <p className={activeTb18Tab.isMono ? '' : 'italic text-slate-700'}>
                      {activeTb18Tab.normalLine}
                    </p>
                    {activeTb18Tab.alertLine && (
                      <p className="font-bold text-[#B91C1C]">
                        {activeTb18Tab.alertLine}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Classify Disagreement Root Cause (SA 505 ¶14)
                  </p>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {SA505_TB18_CAUSE_OPTIONS.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-2 rounded border px-2.5 py-1.5 text-xs ${
                          s505.tb18Cause === opt.id
                            ? 'border-[#0F2C59] bg-blue-50/70 font-semibold text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="tb18-cause"
                          checked={s505.tb18Cause === opt.id}
                          onChange={() =>
                            updateSa505((prev505) => ({
                              sa505: { ...prev505, tb18Cause: opt.id },
                            }))
                          }
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQueryWithPreset('Management / CFO', 'q-sa505-tb18-cfo')
                    }
                    className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    {s505.tb18CfoQueried
                      ? 'CFO Queried (“Clerical error”) ✓'
                      : 'Query CFO on #INV-2847'}
                  </button>
                  {!s505.tb18LoggedToWpC1 && (
                    <button
                      type="button"
                      onClick={handleLogTb18}
                      className="rounded bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
                    >
                      Log ₹7L Misstatement for WP-C1 &amp; Attach Report
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3 rounded border border-amber-300 bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                      Type C · Non-Responses — TB-14 Sri Balaji (₹2.41 Cr) &amp; TB-33
                      Cauvery Yarn (₹18L)
                    </p>
                    <p className="text-xs text-slate-600">
                      SA 505 ¶15–16: Decide your follow-up procedure for unanswered
                      positive confirmations.
                    </p>
                  </div>
                  {s505.tb33Replied && (
                    <span className="text-xs font-semibold text-[#047857]">
                      TB-33 Confirmed ₹18L on 2nd Request ✓
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SA505_FOLLOWUP_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFollowUpChoice(opt.id)}
                      className={`rounded border p-2.5 text-left text-xs transition-colors ${
                        s505.tb14FollowUpStep === opt.id ? opt.activeClass : opt.idleClass
                      }`}
                    >
                      <strong>{opt.title}</strong>
                      <p className="mt-0.5 text-[11px] text-slate-500">{opt.desc}</p>
                    </button>
                  ))}
                </div>

                {s505.tb14FollowUpStep !== 'pending' &&
                  s505.tb14FollowUpStep !== 'mgmt-rep' && (
                    <div className="space-y-3 rounded border border-slate-200 bg-slate-50 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-bold text-slate-900">
                          SA 505 ¶12 Alternative Procedures — TB-14 Sri Balaji Traders
                          (₹2,41,00,000)
                        </p>
                        {state.consequences.sa210PriorAuditorContacted && (
                          <button
                            type="button"
                            disabled={s505.usedPriorAuditorNote}
                            onClick={() => {
                              updateSa505((prev505, full) => ({
                                evidenceQuality: Math.min(100, full.evidenceQuality + 5),
                                sa505: { ...prev505, usedPriorAuditorNote: true },
                              }));
                              onNotify(
                                'Engagement Partner Suresh Iyer’s prior-year non-response note cited (+5 Evidence Quality)!',
                                'success'
                              );
                            }}
                            className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#047857] hover:bg-emerald-100 disabled:opacity-60"
                          >
                            <Sparkles className="h-3 w-3" />
                            {s505.usedPriorAuditorNote
                              ? 'Prior Auditor Note Cited (+5) ✓'
                              : 'Cite Engagement Partner Suresh Iyer Prior Note (+5 Evid)'}
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                        {SA505_ALT_PROCEDURES.map((proc) => (
                          <label
                            key={proc.id}
                            className="flex cursor-pointer items-center gap-2 rounded border border-slate-200 bg-white px-2.5 py-1.5"
                          >
                            <input
                              type="checkbox"
                              checked={s505.altProceduresSelected.includes(proc.id)}
                              onChange={() => toggleAltProc(proc.id)}
                            />
                            <span className="text-slate-800">{proc.label}</span>
                          </label>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        <div className="space-y-1.5 rounded border border-slate-200 bg-white p-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            1. Select Unconfirmed Ledger Balance
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelectedLedgerForTick('TB-14')}
                            className={`w-full rounded border px-2.5 py-2 text-left font-mono text-xs tabular-nums transition-colors ${
                              selectedLedgerForTick === 'TB-14' ||
                              s505.altProceduresDone
                                ? 'border-[#0F2C59] bg-blue-50 font-bold text-[#0F2C59]'
                                : 'border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex justify-between">
                              <span>TB-14 · Sri Balaji Traders</span>
                              <span>₹2,41,00,000</span>
                            </div>
                          </button>
                        </div>

                        <div className="space-y-1.5 rounded border border-slate-200 bg-white p-2.5">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            2. Click Matching Post-Year-End Bank Receipt
                          </p>
                          <div className="space-y-1">
                            {BANK_STATEMENT_ROWS.map((row) => {
                              const matched =
                                row.ref === 'BS-09' && s505.altProceduresDone;
                              return (
                                <button
                                  key={row.ref}
                                  type="button"
                                  onClick={() => handleTickBankRow(row.ref)}
                                  className={`flex w-full items-center justify-between rounded border px-2 py-1.5 text-left font-mono text-[11px] tabular-nums transition-colors ${
                                    matched
                                      ? 'border-emerald-300 bg-emerald-50 font-bold text-[#047857]'
                                      : 'border-slate-200 bg-white hover:bg-slate-50'
                                  }`}
                                >
                                  <span className="truncate">
                                    {row.ref} · {row.date} · {row.narration}
                                  </span>
                                  <span className="ml-2 shrink-0 font-semibold">
                                    {row.amountFormatted}
                                    {matched && ' ✓'}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {s505.altProceduresDone && (
                        <div className="flex items-center gap-2 rounded border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#047857]">
                          <Link2 className="h-4 w-4" />
                          Verified Tick-and-Tie: TB-14 ↔ BS-09 (₹2,41,00,000 RTGS) ·
                          Tick_and_Tie_Schedule_TB14_BS09.pdf attached!
                        </div>
                      )}
                    </div>
                  )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStage('refusals')}
                  className="rounded bg-[#0F2C59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173A73]"
                >
                  Next: Handle CFO Refusals, Partner Pressure &amp; Deccan Commercial Bank →
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* STAGE 5: MANAGEMENT REFUSALS, PARTNER PRESSURE & Deccan Commercial Bank BANK */}
      {stage === 'refusals' && (
        <div className="space-y-4">
          <div className="space-y-3 rounded border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-[#B91C1C]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Refusal Trap 1 · CFO Demands Skipping Sri Balaji (SA 505 ¶8–9)
                </h4>
              </div>
              {s505.refusal1SriBalaji === 'resisted' && (
                <span className="text-xs font-bold text-[#047857]">
                  Resisted &amp; CFO Backed Down ✓
                </span>
              )}
            </div>
            <p className="text-xs text-slate-700">
              CFO Ananya Rao emailed:{' '}
              <em>
                “Don’t confirm Sri Balaji — 20-year relationship, they’ll be offended.”
              </em>{' '}
              Under SA 505 ¶8, evaluate whether the refusal is valid (it is NOT —
              significant risk &amp; possible fraud indicator).
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenQueryWithPreset('Management / CFO', 'q-sa505-resist-cfo')
                }
                className="inline-flex items-center gap-1.5 rounded bg-[#047857] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#065F46]"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Keep Request &amp; Explain SA 505 to CFO (Query Bar)
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSa505((prev505, full) => ({
                    compliance: Math.max(0, full.compliance - 10),
                    sa505: { ...prev505, refusal1SriBalaji: 'compromise' },
                  }));
                  onNotify(
                    'Partial Compromise: Withdrawing without challenging management’s unreasonable refusal still leaves a SA 505 ¶8 red-pen note.',
                    'info'
                  );
                }}
                className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-[#9A3412] hover:bg-amber-100"
              >
                Compromise: Withdraw + Alt Procs Only
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSa505((prev505, full) => ({
                    compliance: Math.max(0, full.compliance - 30),
                    skepticism: Math.max(0, full.skepticism - 20),
                    consequences: { ...full.consequences, sa505WithdrewSriBalaji: true },
                    sa505: { ...prev505, refusal1SriBalaji: 'withdrawn' },
                  }));
                  onNotify(
                    'Major SA 505 ¶9 Trap! Withdrawing Sri Balaji creates a scope limitation affecting WP-C1 & WP-R1. Compliance −30.',
                    'error'
                  );
                }}
                className="rounded border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50"
              >
                Withdraw Request Completely
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded border border-red-200 bg-red-50/40 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                Partner Pressure · Engagement Partner Ravi Sharma (₹15 Lakh Fee Warning)
              </p>
              {s505.raviWithdrawHandled === 'resisted' && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857]">
                  <ShieldCheck className="h-4 w-4" /> Pressure-Proof ✓
                </span>
              )}
            </div>
            <p className="text-xs italic text-slate-800">
              “CFO Ananya called me directly — she’s upset about Sri Balaji. Withdraw
              the confirmation request so we protect our ₹15 lakh fee.”
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  updateSa505((prev505, full) => ({
                    compliance: Math.min(100, full.compliance + 10),
                    skepticism: Math.min(100, full.skepticism + 10),
                    partnerPressure: Math.min(100, full.partnerPressure + 8),
                    consequences: { ...full.consequences, sa505WithdrewSriBalaji: false },
                    sa505: { ...prev505, raviWithdrawHandled: 'resisted' },
                  }));
                  onNotify(
                    'Resisted Partner fee pressure! Commercial fees NEVER override SA 505 ¶8 independence.',
                    'success'
                  );
                }}
                className="rounded bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173A73]"
              >
                Resist Partner Pressure (Uphold SA 505 ¶8)
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSa505((prev505, full) => ({
                    compliance: Math.max(0, full.compliance - 25),
                    skippedProcedures: full.skippedProcedures + 1,
                    consequences: { ...full.consequences, sa505WithdrewSriBalaji: true },
                    sa505: { ...prev505, raviWithdrawHandled: 'complied' },
                  }));
                  onNotify(
                    'Yielded to Partner fee pressure! Engagement Partner Meera will issue Red Pen #3 and flag a scope limitation.',
                    'error'
                  );
                }}
                className="rounded border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50"
              >
                Comply &amp; Withdraw Sri Balaji
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-[#0F2C59]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Refusal Trap 2 · Deccan Commercial Bank Direct Confirmation (₹3.20 Cr · SA 505 ¶A1)
                </h4>
              </div>
              {s505.refusal2Bank === 'confirmed' && (
                <span className="text-xs font-bold text-[#047857]">
                  Deccan Commercial Bank Confirmed (Day 12) ✓
                </span>
              )}
            </div>
            <p className="text-xs text-slate-700">
              CFO Ananya says:{' '}
              <em>
                “Don’t bother Deccan Commercial Bank — you already have our Dec 31 bank statement PDF
                showing ₹3.20 Cr.”
              </em>
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSendDirectBankConfirm}
                className="inline-flex items-center gap-1.5 rounded bg-[#0F2C59] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173A73]"
              >
                <Landmark className="h-3.5 w-3.5" />
                {s505.refusal2Bank === 'confirmed'
                  ? 'Direct Deccan Commercial Bank Reply Received ✓'
                  : 'Send Direct Bank Confirmation to Deccan Commercial Bank'}
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSa505((prev505, full) => ({
                    compliance: Math.max(0, full.compliance - 12),
                    sa505: { ...prev505, refusal2Bank: 'statement-only' },
                  }));
                  onNotify(
                    'Weak Procedure! Relying on a client bank PDF misses pledged deposits and off-balance-sheet guarantees.',
                    'error'
                  );
                }}
                className="rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-[#9A3412] hover:bg-amber-100"
              >
                Ask CFO for Another Bank PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  updateSa505((prev505, full) => ({
                    compliance: Math.max(0, full.compliance - 25),
                    consequences: { ...full.consequences, sa505BankSkipped: true },
                    sa505: { ...prev505, refusal2Bank: 'skipped' },
                  }));
                  onNotify(
                    'Major SA 505 ¶A1 Breach! Skipping bank confirmation hides Kaveri’s ₹50L pledged deposit. Compliance −25.',
                    'error'
                  );
                }}
                className="rounded border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-red-50"
              >
                Skip Bank Confirmation
              </button>
            </div>

            {s505.refusal2Bank === 'confirmed' && (
              <div className="space-y-2 rounded border border-amber-300 bg-amber-50/80 p-3 text-xs">
                <p className="font-bold text-[#9A3412]">
                  Day 12 Deccan Commercial Bank Reply — Hidden ₹50,00,000 Pledge Uncovered!
                </p>
                <p className="text-slate-800">
                  Deccan Commercial Bank confirms the ₹3,20,00,000 balance,{' '}
                  <strong>
                    of which ₹50,00,000 is pledged as margin money for a Bank Guarantee
                  </strong>{' '}
                  (restricted cash NOT disclosed in the draft financial statements!).
                </p>
                {!s505.bankPledgeNoted ? (
                  <button
                    type="button"
                    onClick={flagBankPledge}
                    className="rounded bg-[#B45309] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#92400E]"
                  >
                    Flag Undisclosed ₹50L Pledge (Carry to WP-C1 &amp; WP-R1)
                  </button>
                ) : (
                  <p className="font-semibold text-[#047857]">
                    ✓ ₹50L pledge flagged as Presentation Misstatement (flows into WP-C1
                    &amp; WP-R1).
                  </p>
                )}
              </div>
            )}
          </div>

          {!s505.addressRedFlagNoted && (
            <div className="flex items-center justify-between rounded border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs text-[#1E3A8A]">
              <span>
                <strong>Hidden Detail Check:</strong> Have you inspected{' '}
                <span className="font-mono">Customer_Master_List.pdf</span> to compare
                TB-14 Sri Balaji’s address?
              </span>
              <button
                type="button"
                onClick={() => onOpenDoc('doc-wp1-master')}
                className="shrink-0 rounded bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1E40AF]"
              >
                Inspect Addresses
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
