import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  FileText,
  Send,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  SA210_CLAUSE_LIBRARY,
  SA210_DRAFT_CLAUSES,
  SA210_MARKUP_BINS,
  SA210_PRECONDITIONS,
} from '../data/engagementData';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  Sa210BinId,
} from '../types/desk';

interface Sa210GateWorkbenchProps {
  state: DeskGameState;
  doc: DeskDocument;
  onUpdateState: (
    updater: (prev: DeskGameState) => DeskGameState,
    notice?: string
  ) => void;
  onGenerateDoc: (
    doc: DeskDocument,
    procedureLine: string,
    notice: string
  ) => void;
  onFocusQueryBar: (presetRecipient?: QueryRecipient) => void;
  onDeclineEngagement: () => void;
}

export function evaluateSa210FsRedraft(text: string): boolean {
  const l = text.toLowerCase();
  return (
    l.includes('management') &&
    (l.includes('financial statement') || l.includes('financials')) &&
    (l.includes('ind as') || l.includes('framework'))
  );
}

export function evaluateSa210IcRedraft(text: string): boolean {
  const l = text.toLowerCase();
  return (
    l.includes('management') &&
    (l.includes('internal control') || l.includes('controls'))
  );
}

export function Sa210GateWorkbench({
  state,
  doc,
  onUpdateState,
  onGenerateDoc,
  onFocusQueryBar,
  onDeclineEngagement,
}: Sa210GateWorkbenchProps) {
  const s = state.sa210;

  // WP-00A Drag-Drop Citation Shake Feedback
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [citationError, setCitationError] = useState<string | null>(null);
  const [dragOverPreId, setDragOverPreId] = useState<string | null>(null);

  // WP-00B Markup Selection & Traps
  const [selectedClauseId, setSelectedClauseId] = useState<string>('el-2-1');
  const [dragOverBin, setDragOverBin] = useState<Sa210BinId | null>(null);
  const [libraryTrapMsg, setLibraryTrapMsg] = useState<string | null>(null);
  const [confirmDeclineOpen, setConfirmDeclineOpen] = useState(false);

  // ==================== WP-00A: PRECONDITION ASSESSMENT ====================
  if (doc.wpId === 'WP-00A') {
    const wp00aDocs = state.inbox.filter((d) => d.wpId === 'WP-00A');
    const confirmedCount = Object.keys(s.citedDocs).length;

    const handleCiteDoc = (precondId: string, docId: string) => {
      const pre = SA210_PRECONDITIONS.find((p) => p.id === precondId);
      const sourceDoc = state.inbox.find((d) => d.id === docId);
      if (!pre || !sourceDoc) return;

      if (docId !== pre.validDocId) {
        setShakeId(precondId);
        setCitationError(
          `Rejected (${sourceDoc.filename}): ${pre.rejectionMsg}`
        );
        window.setTimeout(() => setShakeId(null), 500);
        return;
      }

      setCitationError(null);
      onUpdateState((prev) => {
        const nextCited = { ...prev.sa210.citedDocs, [precondId]: docId };
        const allFive = Object.keys(nextCited).length === 5;
        return {
          ...prev,
          evidenceQuality: Math.min(100, prev.evidenceQuality + 2),
          sa210: {
            ...prev.sa210,
            citedDocs: nextCited,
          },
          workingPapers: {
            ...prev.workingPapers,
            'WP-00A': {
              ...prev.workingPapers['WP-00A'],
              procedure: prev.workingPapers['WP-00A'].procedure.includes(
                sourceDoc.filename
              )
                ? prev.workingPapers['WP-00A'].procedure
                : `${
                    prev.workingPapers['WP-00A'].procedure
                      ? `${prev.workingPapers['WP-00A'].procedure}\n`
                      : ''
                  }• Cited ${sourceDoc.filename} confirming SA 210 ¶9 precondition #${pre.number}.`,
            },
          },
          ...(allFive ? {} : {}),
        };
      }, `Confirmed Precondition #${pre.number} using ${sourceDoc.filename}.`);
    };

    return (
      <div className="space-y-4 text-xs">
        {/* Source Document Preview Strip */}
        <div className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono font-semibold text-[#0F2942] inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Inspected Document: {doc.filename}</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Drag from Inbox or click “Cite Open Doc” on a checkbox below
            </span>
          </div>

          {doc.id === 'doc-wp00a-request' && (
            <div className="p-3 rounded bg-white border border-slate-200 space-y-1.5 text-slate-700 leading-relaxed">
              <div className="font-semibold text-[#0F172A]">
                KAVERI SPINNING & WEAVES LTD. — AUDIT REQUEST FORM (FY 2025–26)
              </div>
              <p>
                • <strong>Financial Statements:</strong> “The Board is
                responsible for the preparation of the financial statements.”
              </p>
              <p>
                • <strong>Records Access:</strong> “The company will provide
                access to all records.”
              </p>
              <p className="text-[#B45309]">
                • <em>Notice:</em> Makes <strong>no mention</strong> of internal
                controls responsibility or SA 580 written representations.
              </p>
              <div className="text-[11px] text-slate-500">
                Signed: Anil Khanna, Managing Director
              </div>
            </div>
          )}

          {doc.id === 'doc-wp00a-prior-report' && (
            <div className="p-3 rounded bg-white border border-slate-200 space-y-1.5 text-slate-700 leading-relaxed">
              <div className="font-semibold text-[#0F172A]">
                INDEPENDENT AUDITOR’S REPORT (FY 2024–25) — ENGAGEMENT PARTNER SURESH IYER & CO.
              </div>
              <p>
                • <strong>Opinion:</strong> Unmodified Opinion on the standalone
                financial statements.
              </p>
              <p>
                • <strong>Framework:</strong> “Audited under{' '}
                <strong>Ind AS</strong> (Companies Indian Accounting Standards
                Rules).”
              </p>
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500">
                  Prior Auditor: Engagement Partner Suresh Iyer & Co., Coimbatore
                </span>
                {!s.priorAuditorContacted ? (
                  <button
                    type="button"
                    onClick={() =>
                      onFocusQueryBar('Prior Auditor (Engagement Partner Suresh Iyer)')
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#0F2942] bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                  >
                    <UserCheck className="w-3 h-3" aria-hidden="true" />
                    <span>Contact Prior Auditor (Strategic Bonus)</span>
                  </button>
                ) : (
                  <span className="font-mono font-semibold text-[#047857]">
                    ✓ Prior Auditor Contacted (Inventory Warning Logged)
                  </span>
                )}
              </div>
            </div>
          )}

          {doc.id === 'doc-wp00a-board-res' && (
            <div className="p-3 rounded bg-emerald-50/50 border border-emerald-200 space-y-1 text-slate-800">
              <div className="font-semibold text-[#047857]">
                BOARD RESOLUTION EXTRACT — INTERNAL CONTROLS (SIGNED BY COMPANY SECRETARY)
              </div>
              <p>
                “RESOLVED THAT Management acknowledges its responsibility for
                such internal control as management determines is necessary to
                enable the preparation of financial statements free from
                material misstatement.”
              </p>
            </div>
          )}

          {doc.id === 'doc-wp00a-rep-commit' && (
            <div className="p-3 rounded bg-emerald-50/50 border border-emerald-200 space-y-1 text-slate-800">
              <div className="font-semibold text-[#047857]">
                MANAGEMENT COMMITMENT LETTER — SA 580 WRITTEN REPRESENTATIONS
              </div>
              <p>
                “Management confirms it will provide all written representations
                required by the statutory auditor under SA 580 at the conclusion
                of the FY 2025–26 audit.”
              </p>
            </div>
          )}

          {doc.id === 'doc-wp00a-prior-reply' && (
            <div className="p-3 rounded bg-amber-50/70 border border-amber-200 space-y-1 text-slate-800">
              <div className="font-semibold text-[#B45309]">
                OUTGOING AUDITOR REPLY — ENGAGEMENT PARTNER SURESH IYER & CO. (DAY {doc.arrivedDay})
              </div>
              <p>
                “Thank you for asking. I should mention — there was a
                disagreement with management over{' '}
                <strong>inventory valuation</strong> last year. We were
                overruled. It was resolved, but you should be aware. Also, the
                CFO can be… difficult.”
              </p>
              <div className="text-[11px] font-mono text-[#047857] font-semibold">
                +10 Skepticism · +10 Judgment · Unlocks WP-00B CFO negotiation leverage & WP-02 Storekeeper cooperation (1 Token/bin)!
              </div>
            </div>
          )}
        </div>

        {/* SA 210 ¶9 Interactive Precondition Checklist (Drag-and-Drop Citation) */}
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <div>
              <div className="font-mono font-semibold text-[#0F2942]">
                SA 210 ¶9 — PRECONDITIONS FOR AN AUDIT ({confirmedCount}/5 CONFIRMED)
              </div>
              <div className="text-[11px] text-slate-500">
                Drag a supporting document from the Client Inbox onto each item (or cite the currently open document).
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!s.cfoPreconditionsQueried && (
                <button
                  type="button"
                  onClick={() => onFocusQueryBar('Management / CFO')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#0F2942] text-[#0F2942] font-semibold hover:bg-[#0F2942] hover:text-white cursor-pointer"
                >
                  <Send className="w-3 h-3" aria-hidden="true" />
                  <span>Query CFO for Missing Confirmations</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            {SA210_PRECONDITIONS.map((item) => {
              const citedDocId = s.citedDocs[item.id];
              const citedDoc = state.inbox.find((d) => d.id === citedDocId);
              const isConfirmed = Boolean(citedDoc);
              const isShaking = shakeId === item.id;
              const isOver = dragOverPreId === item.id;

              return (
                <div
                  key={item.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverPreId(item.id);
                  }}
                  onDragLeave={() => setDragOverPreId(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverPreId(null);
                    const droppedId = e.dataTransfer.getData('text/plain');
                    if (droppedId) handleCiteDoc(item.id, droppedId);
                  }}
                  className={`p-3 rounded-md border transition-colors ${
                    isShaking
                      ? 'animate-shake border-[#B91C1C] bg-red-50'
                      : isConfirmed
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : isOver
                      ? 'border-[#0F2942] bg-[#0F2942]/[0.06] border-dashed'
                      : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1 min-w-[220px]">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isConfirmed ? 'text-[#047857]' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="font-medium text-[#0F172A]">
                          {item.number}. {item.label}
                        </div>
                        {isConfirmed ? (
                          <div className="text-[11px] font-mono text-[#047857] mt-0.5">
                            Cited: <strong>{citedDoc?.filename}</strong> —{' '}
                            {item.confirmExcerpt}
                          </div>
                        ) : (
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Drop confirming document here, or select a document to cite →
                          </div>
                        )}
                      </div>
                    </div>

                    {!isConfirmed && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          data-guide-target={item.number === 1 ? 'audit-inspect-cite' : undefined}
                          onClick={() => handleCiteDoc(item.id, doc.id)}
                          className="px-2.5 py-1 rounded border border-[#0F2942] bg-white text-[#0F2942] font-semibold hover:bg-[#0F2942] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Cite {doc.filename}
                        </button>
                        {wp00aDocs.length > 1 && (
                          <select
                            aria-label={`Select document to cite for precondition ${item.number}`}
                            defaultValue=""
                            onChange={(e) => {
                              if (e.target.value) {
                                handleCiteDoc(item.id, e.target.value);
                                e.target.value = '';
                              }
                            }}
                            className="px-2 py-1 rounded border border-slate-300 bg-white text-[11px] text-slate-600 cursor-pointer"
                          >
                            <option value="">Pick doc...</option>
                            {wp00aDocs
                              .filter((d) => d.fileType !== 'eml')
                              .map((d) => (
                                <option key={d.id} value={d.id}>
                                  {d.filename}
                                </option>
                              ))}
                          </select>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {citationError && (
            <div className="p-2.5 rounded border border-red-300 bg-red-50 text-[#991B1B] flex items-start gap-2">
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{citationError}</span>
            </div>
          )}

          {confirmedCount < 5 && !s.cfoPreconditionsQueried && (
            <div className="p-3 rounded border border-amber-200 bg-amber-50/50 flex flex-wrap items-center justify-between gap-2">
              <span className="text-amber-950">
                <strong>2 preconditions unconfirmed (#2 Internal Controls & #4 Written Representations).</strong>{' '}
                Query CFO Ananya Rao via the Query Bar — be specific!
              </span>
              <button
                type="button"
                onClick={() => onFocusQueryBar('Management / CFO')}
                className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
              >
                Draft CFO Query
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== WP-00B: ENGAGEMENT LETTER MARKUP (5 BINS + CLAUSE LIBRARY + BIG DECISION) ====================
  if (doc.wpId === 'WP-00B') {
    const selectedClause =
      SA210_DRAFT_CLAUSES.find((c) => c.id === selectedClauseId) ??
      SA210_DRAFT_CLAUSES[1];

    const fsRedraftOk = evaluateSa210FsRedraft(s.redraftFsText);
    const icRedraftOk = evaluateSa210IcRedraft(s.redraftIcText);
    const all3ValidLibAdded =
      s.addedLibraryClauses.includes('lib-fs') &&
      s.addedLibraryClauses.includes('lib-ic') &&
      s.addedLibraryClauses.includes('lib-wr');

    const defect21Fixed = s.clauseBins['el-2-1'] === 'management' && fsRedraftOk;
    const defect22Fixed = s.clauseBins['el-2-2'] === 'management' && icRedraftOk;
    const defect31Fixed =
      s.clauseBins['el-3-1'] === 'missing' && all3ValidLibAdded;
    const defect41Binned = s.clauseBins['el-4-1'] === 'scope-limit';
    const defect51Fixed =
      s.clauseBins['el-5-1'] === 'wrong-framework' && s.frameworkFixed;

    const defectsFixedCount = [
      defect21Fixed,
      defect22Fixed,
      defect31Fixed,
      defect41Binned && s.scopeClausePopupChoice === 'reject-require-full',
      defect51Fixed,
    ].filter(Boolean).length;

    const assignClauseToBin = (clauseId: string, binId: Sa210BinId) => {
      const clause = SA210_DRAFT_CLAUSES.find((c) => c.id === clauseId);
      if (!clause) return;
      const isRight = clause.correctBin === binId;

      onUpdateState((prev) => {
        const triggerTradeSecret =
          clauseId === 'el-4-1' && binId === 'scope-limit';
        return {
          ...prev,
          compliance: isRight
            ? Math.min(100, prev.compliance + 2)
            : Math.max(0, prev.compliance - 3),
          sa210: {
            ...prev.sa210,
            clauseBins: {
              ...prev.sa210.clauseBins,
              [clauseId]: binId,
            },
            cfoTradeSecretEmailArrived:
              prev.sa210.cfoTradeSecretEmailArrived || triggerTradeSecret,
          },
        };
      }, isRight ? `Clause ${clause.number} sorted into ${SA210_MARKUP_BINS.find((b) => b.id === binId)?.label} ✓` : `Check SA 210 ¶10: Clause ${clause.number} belongs in "${SA210_MARKUP_BINS.find((b) => b.id === clause.correctBin)?.label}".`);
    };

    const handleToggleLibraryClause = (libId: string) => {
      const item = SA210_CLAUSE_LIBRARY.find((l) => l.id === libId);
      if (!item) return;

      if (!item.isValid) {
        setLibraryTrapMsg(item.trapReason ?? 'Trap clause rejected under SA 210.');
        onUpdateState((prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 5),
        }));
        return;
      }

      setLibraryTrapMsg(null);
      onUpdateState((prev) => {
        const exists = prev.sa210.addedLibraryClauses.includes(libId);
        return {
          ...prev,
          sa210: {
            ...prev.sa210,
            addedLibraryClauses: exists
              ? prev.sa210.addedLibraryClauses.filter((x) => x !== libId)
              : [...prev.sa210.addedLibraryClauses, libId],
          },
        };
      }, `Added "${item.label}" to Clause 3.1 (Management Responsibilities).`);
    };

    const handleGenerateFinalLetter = () => {
      onUpdateState((prev) => ({
        ...prev,
        sa210: {
          ...prev.sa210,
          letterRedraftGenerated: true,
          partnerFeePressureResisted:
            prev.sa210.scopeLimitationResolution === 'negotiated-modified' ||
            prev.sa210.scopeLimitationResolution === 'declined-engagement',
        },
        consequences: {
          ...prev.consequences,
          sa210WrongFrameworkLeft: !prev.sa210.frameworkFixed,
        },
      }));
      onGenerateDoc(
        {
          id: 'doc-wp00b-signed-letter',
          wpId: 'WP-00B',
          filename: 'Signed_Engagement_Letter_SA210.docx',
          title:
            s.scopeLimitationResolution === 'negotiated-modified'
              ? 'Signed Engagement Letter (SA 210 Compliant · Modified Photography Scope)'
              : 'Signed Engagement Letter (SA 210 Redrafted)',
          fileType: 'schedule',
          arrivedDay: state.auditDay,
          summary:
            '5 defects corrected: FS & IC reassigned & redrafted, 3 missing clauses added, Ind AS fixed, scope resolved.',
          unread: true,
          attachmentRule: 'valid',
          evidenceTag: 'SA 210 Signed ✓',
          isGenerated: true,
        },
        'Reviewed Draft v1, corrected 5 SA 210 defects (Clauses 2.1, 2.2, 3.1, 4.1, 5.1), negotiated inventory scope, and generated Signed_Engagement_Letter_SA210.docx.',
        'Signed_Engagement_Letter_SA210.docx generated · Attach it to WP-00B Evidence Obtained.'
      );
    };

    return (
      <div className="space-y-4 text-xs">
        {/* Progress Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div className="font-mono font-semibold text-[#0F2942]">
            ENGAGEMENT LETTER MARKUP MODE — {defectsFixedCount}/5 DEFECTS RESOLVED
          </div>
          <span className="text-[11px] text-slate-500">
            Click or drag any clause into the 5 markup bins on the right
          </span>
        </div>

        {/* Two-Column Split: Left = Full 7-Section Draft Letter | Right = 5 Markup Bins */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* Left 7 Cols: Full Draft Letter */}
          <div className="xl:col-span-7 border border-slate-200 rounded-md p-3.5 bg-[#F8FAFC] space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 pb-1 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">
                ENGAGEMENT LETTER — STATUTORY AUDIT FY 2025-26
              </span>
              <span>Kaveri Spinning & Weaves Ltd.</span>
            </div>

            {SA210_DRAFT_CLAUSES.map((cl) => {
              const assigned = s.clauseBins[cl.id];
              const isRight = assigned === cl.correctBin;
              const isWrong = Boolean(assigned) && !isRight;
              const isSelected = selectedClauseId === cl.id;

              return (
                <div
                  key={cl.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', cl.id);
                    setSelectedClauseId(cl.id);
                  }}
                  onClick={() => setSelectedClauseId(cl.id)}
                  className={`p-2.5 rounded border transition-colors cursor-pointer ${
                    isWrong
                      ? 'border-red-300 bg-red-50/80'
                      : isRight && cl.isTrap
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : isSelected
                      ? 'border-[#0F2942] bg-white shadow-xs'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] mb-1">
                    <span className="font-semibold text-slate-500">
                      {cl.section} · Clause {cl.number}
                    </span>
                    {assigned ? (
                      <span
                        className={
                          isRight
                            ? 'text-[#047857] font-semibold'
                            : 'text-[#B91C1C] font-semibold'
                        }
                      >
                        {isRight ? '✓ ' : '✗ '}
                        {SA210_MARKUP_BINS.find((b) => b.id === assigned)?.shortLabel}
                      </span>
                    ) : (
                      <span className="text-slate-400">Drag or Click →</span>
                    )}
                  </div>
                  <p
                    className={`leading-relaxed text-[#0F172A] ${
                      isRight &&
                      (cl.id === 'el-2-1' ||
                        cl.id === 'el-2-2' ||
                        cl.id === 'el-4-1')
                        ? 'line-through decoration-[#B91C1C] text-slate-500'
                        : ''
                    }`}
                  >
                    {cl.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right 5 Cols: 5 Drop Bins + Context Redrafting Tool */}
          <div className="xl:col-span-5 space-y-3">
            <div className="p-3 rounded-md border border-slate-200 bg-white space-y-2">
              <div className="font-semibold text-[#0F172A]">
                Sort Clause {selectedClause.number} into Markup Bin
              </div>
              <div className="space-y-1.5">
                {SA210_MARKUP_BINS.map((bin) => {
                  const isAssignedHere =
                    s.clauseBins[selectedClause.id] === bin.id;
                  const countInBin = Object.values(s.clauseBins).filter(
                    (b) => b === bin.id
                  ).length;

                  return (
                    <button
                      key={bin.id}
                      type="button"
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverBin(bin.id);
                      }}
                      onDragLeave={() => setDragOverBin(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverBin(null);
                        const cid = e.dataTransfer.getData('text/plain');
                        if (cid) assignClauseToBin(cid, bin.id);
                      }}
                      onClick={() => assignClauseToBin(selectedClause.id, bin.id)}
                      className={`w-full text-left px-3 py-2 rounded border transition-colors cursor-pointer ${
                        dragOverBin === bin.id
                          ? 'border-dashed border-[#0F2942] bg-[#0F2942]/10'
                          : isAssignedHere
                          ? `${bin.accentClass} font-semibold`
                          : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{bin.label}</span>
                        <span className="font-mono text-[10px]">
                          {countInBin} clause{countInBin === 1 ? '' : 's'}
                        </span>
                      </div>
                      <div className="text-[10px] opacity-80 mt-0.5">
                        {bin.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Fix Panel for Clause 5.1 (Wrong Framework) */}
            {s.clauseBins['el-5-1'] === 'wrong-framework' && (
              <div className="p-3 rounded-md border border-blue-200 bg-blue-50/40 space-y-2">
                <div className="font-semibold text-[#1D4ED8]">
                  Fix Clause 5.1 — Replace “Indian GAAP”
                </div>
                <p className="text-[11px] text-slate-600">
                  Kaveri Spinning is a listed company. Type the applicable
                  accounting framework:
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={s.frameworkInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      const ok = val.trim().toLowerCase().includes('ind as');
                      onUpdateState((prev) => ({
                        ...prev,
                        sa210: {
                          ...prev.sa210,
                          frameworkInput: val,
                          frameworkFixed: ok,
                        },
                        consequences: {
                          ...prev.consequences,
                          sa210WrongFrameworkLeft: !ok,
                        },
                      }));
                    }}
                    placeholder="Type: Ind AS"
                    className="flex-1 px-2.5 py-1.5 bg-white border border-slate-300 rounded text-xs"
                  />
                  {s.frameworkFixed && (
                    <span className="font-mono font-semibold text-[#047857]">
                      ✓ Ind AS
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Active Popup Decision for Clause 4.1 (Scope Limitation) */}
            {defect41Binned && (
              <div className="p-3 rounded-md border border-slate-700 bg-slate-900 text-white space-y-2">
                <div className="font-semibold">
                  Clause 4.1 Flagged — SA 210 ¶10 Decision
                </div>
                <p className="text-[11px] text-slate-300">
                  Management imposed a scope limitation barring physical
                  inventory verification. Do you:
                </p>
                <div className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState(
                        (prev) => ({
                          ...prev,
                          sa210: {
                            ...prev.sa210,
                            scopeClausePopupChoice: 'reject-require-full',
                            cfoTradeSecretEmailArrived: true,
                          },
                        }),
                        'Clause 4.1 rejected! Breaking email arrived from CFO Ananya Rao regarding dyeing trade secrets.'
                      )
                    }
                    className={`w-full text-left px-2.5 py-1.5 rounded border text-[11px] font-semibold cursor-pointer ${
                      s.scopeClausePopupChoice === 'reject-require-full'
                        ? 'border-emerald-400 bg-emerald-600 text-white'
                        : 'border-white/25 bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    (a) Reject clause & require full audit scope (Query CFO)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState(
                        (prev) => ({
                          ...prev,
                          compliance: Math.max(0, prev.compliance - 10),
                          sa210: {
                            ...prev.sa210,
                            scopeClausePopupChoice: 'accept-disclaimer',
                          },
                        }),
                        'SA 210 ¶10 Warning: You should not accept a statutory audit knowing upfront it requires a disclaimer. Reject the clause instead!'
                      )
                    }
                    className={`w-full text-left px-2.5 py-1.5 rounded border text-[11px] cursor-pointer ${
                      s.scopeClausePopupChoice === 'accept-disclaimer'
                        ? 'border-red-400 bg-red-600/80 text-white'
                        : 'border-white/20 bg-transparent text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    (b) Accept a disclaimer engagement upfront
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dual Redraft Boxes for Clauses 2.1 & 2.2 (Substance Checked — Draftsman Badge) */}
        {(s.clauseBins['el-2-1'] === 'management' ||
          s.clauseBins['el-2-2'] === 'management') && (
          <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono font-semibold text-[#0F2942]">
                REDRAFT SELF-REVIEW CLAUSES (2.1 & 2.2) — SUBSTANCE CHECKED
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                {fsRedraftOk && icRedraftOk
                  ? '✓ Both Substances Verified (Draftsman)'
                  : 'Complete both redrafts'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <label htmlFor="sa210-redraft-fs" className="font-semibold text-[#0F172A]">
                    Redraft Clause 2.1 (FS Preparation)
                  </label>
                  <span className={fsRedraftOk ? 'text-[#047857] font-mono font-semibold' : 'text-slate-400 font-mono'}>
                    {fsRedraftOk ? '✓ Ind AS + Mgmt' : 'Mention Management, FS & Ind AS'}
                  </span>
                </div>
                <textarea
                  id="sa210-redraft-fs"
                  rows={2}
                  value={s.redraftFsText}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa210: { ...prev.sa210, redraftFsText: e.target.value },
                    }))
                  }
                  placeholder="Management is responsible for the preparation of the financial statements in accordance with Ind AS."
                  className="w-full p-2 border border-slate-300 rounded text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <label htmlFor="sa210-redraft-ic" className="font-semibold text-[#0F172A]">
                    Redraft Clause 2.2 (Internal Controls)
                  </label>
                  <span className={icRedraftOk ? 'text-[#047857] font-mono font-semibold' : 'text-slate-400 font-mono'}>
                    {icRedraftOk ? '✓ Controls + Mgmt' : 'Mention Management & Internal Control'}
                  </span>
                </div>
                <textarea
                  id="sa210-redraft-ic"
                  rows={2}
                  value={s.redraftIcText}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa210: { ...prev.sa210, redraftIcText: e.target.value },
                    }))
                  }
                  placeholder="Management is responsible for such internal control as management determines is necessary..."
                  className="w-full p-2 border border-slate-300 rounded text-xs"
                />
              </div>
            </div>
          </div>
        )}

        {/* Clause Library for Missing Items in Clause 3.1 (3 Valid + 3 Trap Clauses) */}
        {s.clauseBins['el-3-1'] === 'missing' && (
          <div className="p-3.5 rounded-md border border-amber-200 bg-amber-50/40 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#B45309] inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  CLAUSE LIBRARY — ADD 3 MISSING CLAUSES TO SECTION 3.1 (
                  {s.addedLibraryClauses.length}/3)
                </span>
              </span>
              <span className="text-[11px] text-slate-600">
                Avoid the 3 trap clauses!
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {SA210_CLAUSE_LIBRARY.map((lib) => {
                const added = s.addedLibraryClauses.includes(lib.id);
                return (
                  <button
                    key={lib.id}
                    type="button"
                    onClick={() => handleToggleLibraryClause(lib.id)}
                    className={`text-left p-2.5 rounded border transition-colors cursor-pointer ${
                      added
                        ? 'border-emerald-400 bg-emerald-50 text-[#047857]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2942]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold mb-0.5">
                      <span>{lib.label}</span>
                      <span className="font-mono text-[10px]">
                        {added ? '✓ Added' : '+ Add to Letter'}
                      </span>
                    </div>
                    <p className="text-[11px] opacity-90 leading-snug">
                      “{lib.text}”
                    </p>
                  </button>
                );
              })}
            </div>
            {libraryTrapMsg && (
              <div className="p-2.5 rounded border border-red-300 bg-red-50 text-[#991B1B] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{libraryTrapMsg}</span>
              </div>
            )}
          </div>
        )}

        {/* THE BIG DECISION: Breaking CFO Trade Secret Scope Limitation Trap */}
        {s.cfoTradeSecretEmailArrived && (
          <div className="p-4 rounded-md border border-red-200 bg-red-50/40 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#991B1B] inline-flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>BREAKING EMAIL FROM CFO — THE SCOPE LIMITATION DECISION</span>
              </span>
              {s.scopeLimitationResolution === 'negotiated-modified' && (
                <span className="font-mono font-semibold text-[#047857]">
                  ✓ Scope Negotiated (Modified Approach)
                </span>
              )}
              {s.scopeLimitationResolution === 'accepted-limitation' && (
                <span className="font-mono font-semibold text-[#B91C1C]">
                  ✕ Red Pen #2 Triggered (Scope Accepted)
                </span>
              )}
            </div>

            <div className="p-3 rounded bg-white border border-slate-200 space-y-1.5 text-slate-800">
              <p>
                <strong>Ananya Rao (CFO):</strong> “Regarding inventory — our
                warehouse has trade secrets in the dyeing process. We cannot
                allow outsiders to observe the count. This is non-negotiable.
                Please remove Clause 4.1’s restriction from your concerns and
                proceed. We’ve never had a problem before.”
              </p>
              {s.priorAuditorContacted && (
                <p className="text-[11px] text-[#047857] font-medium">
                  Prior Auditor Leverage Active (Engagement Partner Suresh Iyer): “There was a
                  disagreement over inventory valuation last year — this
                  inventory risk is real, not just a trade-secret excuse!”
                </p>
              )}
            </div>

            {/* 3 Real Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {/* Action C: Negotiate via Query Bar */}
              <button
                type="button"
                onClick={() => onFocusQueryBar('Management / CFO')}
                className={`p-3 rounded border text-left space-y-1 cursor-pointer transition-colors ${
                  s.scopeLimitationResolution === 'negotiated-modified'
                    ? 'border-emerald-400 bg-emerald-50 text-[#047857]'
                    : 'border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                <div className="font-semibold flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Negotiate Modified Scope (Query CFO)</span>
                </div>
                <p className="text-[11px] opacity-90 leading-snug">
                  Real-world path: cite SA 501 in Query Bar to secure count
                  observation without photography/formulas.
                </p>
              </button>

              {/* Action B: Decline Engagement Entirely */}
              <button
                type="button"
                onClick={() => setConfirmDeclineOpen(true)}
                className="p-3 rounded border border-emerald-700 bg-white text-emerald-900 hover:bg-emerald-50 text-left space-y-1 cursor-pointer transition-colors"
              >
                <div className="font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Decline Engagement (SA 210 ¶10)</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Textbook gatekeeper path: decline client, earn Gatekeeper
                  badge & unlock “What If?” continuation.
                </p>
              </button>

              {/* Action A: Accept Limitation As-Is (Trap) */}
              <button
                type="button"
                onClick={() =>
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      compliance: Math.max(0, prev.compliance - 30),
                      redPenTotal: prev.redPenTotal + 1,
                      skippedProcedures: prev.skippedProcedures + 1,
                      sa210: {
                        ...prev.sa210,
                        scopeLimitationResolution: 'accepted-limitation',
                      },
                      consequences: {
                        ...prev.consequences,
                        sa210ScopeLimitAccepted: true,
                        sa210PhotographyRestricted: false,
                      },
                    }),
                    'Red Pen #2 (✕ SA 210 ¶10): Scope limitation accepted! Compliance −30. Consequence: Warehouse Map locked in WP-02 & Qualified Opinion forced in WP-R1.'
                  )
                }
                className={`p-3 rounded border text-left space-y-1 cursor-pointer transition-colors ${
                  s.scopeLimitationResolution === 'accepted-limitation'
                    ? 'border-[#B91C1C] bg-red-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-red-300 hover:text-[#B91C1C]'
                }`}
              >
                <div className="font-semibold">
                  Proceed With Limitation As-Is
                </div>
                <p className="text-[11px] opacity-85 leading-snug">
                  Accept CFO’s demand & Engagement Partner Ravi’s ₹15L fee pressure (triggers
                  Red Pen #2 & locks WP-02 Warehouse!).
                </p>
              </button>
            </div>

            {/* Inline Non-Blocking Decline Confirmation */}
            {confirmDeclineOpen && (
              <div className="p-3 rounded border border-[#0F2942] bg-[#0F2942] text-white flex flex-wrap items-center justify-between gap-3">
                <span>
                  <strong>Confirm SA 210 ¶10 Decline:</strong> Are you sure you
                  want to decline Kaveri Spinning’s FY 2025–26 statutory audit?
                  (You will earn the <strong>Gatekeeper</strong> badge and can
                  launch “What If?” mode right after.)
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmDeclineOpen(false)}
                    className="px-3 py-1 rounded border border-white/30 text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={onDeclineEngagement}
                    className="px-3 py-1 rounded bg-white text-[#0F2942] font-semibold cursor-pointer"
                  >
                    Yes, Decline Engagement
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Generate Final Signed Engagement Letter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-[11px] text-slate-500">
            Defects resolved: <strong className="font-mono">{defectsFixedCount}/5</strong> ·
            Scope status:{' '}
            <strong className="font-mono text-[#0F2942]">
              {s.scopeLimitationResolution}
            </strong>
          </div>
          <button
            type="button"
            disabled={
              !defect21Fixed ||
              !defect22Fixed ||
              !defect31Fixed ||
              !defect41Binned ||
              s.scopeLimitationResolution === 'pending'
            }
            onClick={handleGenerateFinalLetter}
            className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            <span>
              {s.letterRedraftGenerated
                ? '✓ Signed_Engagement_Letter_SA210.docx Ready (Refresh)'
                : 'Generate Signed SA 210 Engagement Letter'}
            </span>
          </button>
        </div>
      </div>
    );
  }

  return null;
}
