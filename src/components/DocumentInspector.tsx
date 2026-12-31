import { lazy, Suspense, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Link2,
  Mail,
  Send,
} from 'lucide-react';
import { DeskDocument, DeskGameState, QueryRecipient } from '../types/desk';
import { evaluateRedraftSubstance } from '../utils/deskReviewer';
import { CharacterAvatar } from './CharacterAvatar';
import ChunkErrorBoundary from './ChunkErrorBoundary';

const AuditWarRoomWorkbench = lazy(() =>
  import('./AuditWarRoomWorkbench').then((m) => ({
    default: m.AuditWarRoomWorkbench,
  }))
);
const Phase2PlanningWorkbench = lazy(() =>
  import('./Phase2PlanningWorkbench').then((m) => ({
    default: m.Phase2PlanningWorkbench,
  }))
);
const PhaseWorkbenches = lazy(() =>
  import('./PhaseWorkbenches').then((m) => ({
    default: m.PhaseWorkbenches,
  }))
);
const Sa210GateWorkbench = lazy(() =>
  import('./Sa210GateWorkbench').then((m) => ({
    default: m.Sa210GateWorkbench,
  }))
);
const Sa230DocumentationWorkbench = lazy(() =>
  import('./Sa230DocumentationWorkbench').then((m) => ({
    default: m.Sa230DocumentationWorkbench,
  }))
);
const Sa450MisstatementLedgerWorkbench = lazy(() =>
  import('./Sa450MisstatementLedgerWorkbench').then((m) => ({
    default: m.Sa450MisstatementLedgerWorkbench,
  }))
);
const Sa501WarehouseWorkbench = lazy(() =>
  import('./Sa501WarehouseWorkbench').then((m) => ({
    default: m.Sa501WarehouseWorkbench,
  }))
);
const Sa505MailroomWorkbench = lazy(() =>
  import('./Sa505MailroomWorkbench').then((m) => ({
    default: m.Sa505MailroomWorkbench,
  }))
);
const Sa550RelatedPartiesWorkbench = lazy(() =>
  import('./Sa550RelatedPartiesWorkbench').then((m) => ({
    default: m.Sa550RelatedPartiesWorkbench,
  }))
);
const Sa560SubsequentEventsWorkbench = lazy(() =>
  import('./Sa560SubsequentEventsWorkbench').then((m) => ({
    default: m.Sa560SubsequentEventsWorkbench,
  }))
);
const Sa570GoingConcernWorkbench = lazy(() =>
  import('./Sa570GoingConcernWorkbench').then((m) => ({
    default: m.Sa570GoingConcernWorkbench,
  }))
);
const Sa580WrittenRepWorkbench = lazy(() =>
  import('./Sa580WrittenRepWorkbench').then((m) => ({
    default: m.Sa580WrittenRepWorkbench,
  }))
);
const Sa700AuditReportWorkbench = lazy(() =>
  import('./Sa700AuditReportWorkbench').then((m) => ({
    default: m.Sa700AuditReportWorkbench,
  }))
);

interface DocumentInspectorProps {
  state: DeskGameState;
  doc: DeskDocument | null;
  onUpdateState: (
    updater: (prev: DeskGameState) => DeskGameState,
    notice?: string
  ) => void;
  onGenerateDoc: (
    doc: DeskDocument,
    procedureLine: string,
    notice: string
  ) => void;
  onDeclineEngagement: () => void;
  onIssueConfirmation: () => void;
  onRequestBankStatement: () => void;
  onRelyMgmtRep: () => void;
  onSelectLedgerRef: (ref: string) => void;
  onTickBankRow: (bankRef: string) => void;
  onToggleWarehouseMap: (open: boolean) => void;
  onObserveBin: (binId: string) => void;
  onFlagWhiteout: () => void;
  onExcludeConsignment: () => void;
  onCrossRefClick: (target: 'lawyer' | 'provision') => void;
  onAssignClause: (clauseId: string, bucket: 'management' | 'auditor') => void;
  onChangeRedraftText: (text: string) => void;
  onSaveRedraftLetter: () => void;
  onAttachDoc: (docId: string) => void;
  onFocusQueryBar: (
    presetRecipient?: QueryRecipient,
    presetTemplateId?: string
  ) => void;
  onOpenDoc: (docId: string) => void;
}

export function DocumentInspector({
  state,
  doc,
  onUpdateState,
  onGenerateDoc,
  onDeclineEngagement,
  onCrossRefClick,
  onAssignClause,
  onChangeRedraftText,
  onSaveRedraftLetter,
  onAttachDoc,
  onFocusQueryBar,
  onOpenDoc,
}: DocumentInspectorProps) {
  const [selectedClauseId, setSelectedClauseId] = useState<string | null>('cl-3');

  if (!doc) {
    return (
      <section className="bg-white border border-slate-200 rounded-lg p-6 text-center text-sm text-slate-500">
        Select a document from the Client Inbox on the left to inspect it.
      </section>
    );
  }

  const redraftSubstance = evaluateRedraftSubstance(state.wp4RedraftText);

  return (
    <section
      aria-label={`Document Viewer: ${doc.filename}`}
      className="bg-white border border-slate-200 rounded-lg overflow-hidden min-w-0 max-w-full"
    >
      {/* Document Toolbar Header */}
      <div className="px-3.5 sm:px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {doc.fileType === 'xlsx' ? (
            <FileSpreadsheet className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
          ) : doc.fileType === 'eml' ? (
            <Mail className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
          ) : doc.fileType === 'schedule' ? (
            <FileCheck2 className="w-4 h-4 text-[#0F2942] shrink-0" aria-hidden="true" />
          ) : (
            <FileText className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
          )}
          <span className="font-mono text-xs font-semibold text-[#0F172A] truncate">
            {doc.filename}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">·</span>
          <span className="text-xs text-slate-500 truncate hidden sm:inline">
            {doc.title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {doc.attachmentRule === 'valid' && (
            <button
              type="button"
              onClick={() => onAttachDoc(doc.id)}
              className="px-3 py-1 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] transition-colors cursor-pointer whitespace-nowrap"
            >
              Attach to WP
            </button>
          )}
        </div>
      </div>

      {/* Document Body */}
      <div className="p-3.5 sm:p-5 min-w-0">
        <ChunkErrorBoundary resetKey={doc.id} label={doc.filename}>
          <Suspense
            fallback={
              <div className="p-8 text-center text-sm text-slate-500">
                Loading Audit Workbench...
              </div>
            }
          >
        {/* ================= SA 210 GATE WORKBENCH (WP-00A & WP-00B) ================= */}
        {(doc.wpId === 'WP-00A' || doc.wpId === 'WP-00B') &&
          doc.fileType !== 'eml' && (
            <div className="mb-4">
              <Sa210GateWorkbench
                state={state}
                doc={doc}
                onUpdateState={onUpdateState}
                onGenerateDoc={onGenerateDoc}
                onFocusQueryBar={onFocusQueryBar}
                onDeclineEngagement={onDeclineEngagement}
              />
            </div>
          )}

        {/* ================= PHASE 2 PLANNING WORKBENCH (SA 315 · SA 320 · SA 300) ================= */}
        {(doc.wpId === 'WP-P1' ||
          doc.wpId === 'WP-P3' ||
          doc.wpId === 'WP-P4') && (
          <div className="mb-4">
            <Phase2PlanningWorkbench
              state={state}
              doc={doc}
              onUpdateState={onUpdateState}
              onGenerateDoc={onGenerateDoc}
              onAttachDoc={onAttachDoc}
              onFocusQueryBar={onFocusQueryBar}
            />
          </div>
        )}

        {/* ================= OTHER SA PHASE WORKBENCHES (SA 220 – SA 701) ================= */}
        {![
          'WP-00A',
          'WP-00B',
          'WP-P1',
          'WP-P3',
          'WP-P4',
          'WP-01',
          'WP-02',
          'WP-WAR',
          'WP-03',
          'WP-REV',
          'WP-04',
          'WP-E4',
          'WP-E5',
          'WP-C1',
          'WP-C2',
          'WP-C3',
          'WP-R1',
        ].includes(doc.wpId) && (
          <div className="mb-4">
            <PhaseWorkbenches
              state={state}
              doc={doc}
              onUpdateState={onUpdateState}
              onGenerateDoc={onGenerateDoc}
              onFocusQueryBar={onFocusQueryBar}
            />
          </div>
        )}

        {/* ================= WP-01: SA 505 THE MAILROOM WORKBENCH ================= */}
        {doc.wpId === 'WP-01' && (
          <Sa505MailroomWorkbench
            doc={doc}
            state={state}
            onUpdateState={(updater) => onUpdateState(updater)}
            onNotify={(msg) => onUpdateState((prev) => prev, msg)}
            onOpenQueryWithPreset={(recipient, templateId) =>
              onFocusQueryBar(recipient, templateId)
            }
            onOpenDoc={onOpenDoc}
          />
        )}

        {/* ================= WP-02: SA 501 THE WAREHOUSE WORKBENCH ================= */}
        {doc.wpId === 'WP-02' && (
          <Sa501WarehouseWorkbench
            doc={doc}
            state={state}
            onUpdateState={(updater) => onUpdateState(updater)}
            onNotify={(msg) => onUpdateState((prev) => prev, msg)}
            onOpenQueryWithPreset={(recipient, templateId) =>
              onFocusQueryBar(recipient, templateId)
            }
            onOpenDoc={onOpenDoc}
          />
        )}

        {/* ================= WP-E4: SA 550 THE HIDDEN WEB WORKBENCH ================= */}
        {doc.wpId === 'WP-E4' && (
          <Sa550RelatedPartiesWorkbench
            doc={doc}
            state={state}
            onUpdateState={(updater) => onUpdateState(updater)}
            onNotify={(msg) => onUpdateState((prev) => prev, msg)}
            onOpenQueryWithPreset={(recipient, templateId) =>
              onFocusQueryBar(recipient, templateId)
            }
            onOpenDoc={onOpenDoc}
          />
        )}

        {/* ================= WP-E5: SA 570 THE DISTRESS SIGNAL WORKBENCH ================= */}
        {doc.wpId === 'WP-E5' && (
          <Sa570GoingConcernWorkbench
            doc={doc}
            state={state}
            onUpdateState={(updater) => onUpdateState(updater)}
            onShowToast={(msg) => onUpdateState((prev) => prev, msg)}
            onFocusQueryBar={(recipient) => onFocusQueryBar(recipient)}
          />
        )}

        {/* ================= WP-C1: SA 450 THE MISSTATEMENT LEDGER WORKBENCH ================= */}
        {doc.wpId === 'WP-C1' && (
          <Sa450MisstatementLedgerWorkbench
            doc={doc}
            state={state}
            onUpdateState={onUpdateState}
            onGenerateDoc={onGenerateDoc}
            onFocusQueryBar={onFocusQueryBar}
          />
        )}

        {/* ================= WP-C2: SA 560 THE CALENDAR WORKBENCH ================= */}
        {doc.wpId === 'WP-C2' && (
          <Sa560SubsequentEventsWorkbench
            doc={doc}
            state={state}
            onUpdateState={onUpdateState}
            onGenerateDoc={onGenerateDoc}
            onAttachDoc={onAttachDoc}
            onFocusQueryBar={onFocusQueryBar}
            onOpenDoc={onOpenDoc}
          />
        )}

        {/* ================= WP-C3: SA 580 THE SIGNATURE WORKBENCH ================= */}
        {doc.wpId === 'WP-C3' && (
          <Sa580WrittenRepWorkbench
            doc={doc}
            state={state}
            onUpdateState={onUpdateState}
            onGenerateDoc={onGenerateDoc}
            onAttachDoc={onAttachDoc}
            onFocusQueryBar={onFocusQueryBar}
            onOpenDoc={onOpenDoc}
          />
        )}

        {/* ================= WP-WAR: LEVEL 3 AUDIT WAR ROOM WORKBENCH ================= */}
        {doc.wpId === 'WP-WAR' && (
          <AuditWarRoomWorkbench
            doc={doc}
            state={state}
            onUpdateState={onUpdateState}
            onGenerateDoc={onGenerateDoc}
            onAttachDoc={onAttachDoc}
            onFocusQueryBar={onFocusQueryBar}
          />
        )}

        {/* ================= WP-REV: SA 230 THE PAPER TRAIL WORKBENCH ================= */}
        {doc.wpId === 'WP-REV' && (
          <Sa230DocumentationWorkbench
            doc={doc}
            state={state}
            onUpdateState={onUpdateState}
            onGenerateDoc={onGenerateDoc}
            onAttachDoc={onAttachDoc}
            onFocusQueryBar={onFocusQueryBar}
          />
        )}

        {/* ================= WP-R1: SA 700/705 THE REPORT WORKBENCH ================= */}
        {doc.wpId === 'WP-R1' && (
          <Sa700AuditReportWorkbench
            doc={doc}
            state={state}
            onUpdateState={onUpdateState}
            onGenerateDoc={onGenerateDoc}
            onAttachDoc={onAttachDoc}
            onFocusQueryBar={onFocusQueryBar}
            onOpenDoc={onOpenDoc}
          />
        )}
          </Suspense>
        </ChunkErrorBoundary>

        {/* ================= WP-03: LEGAL PROVISION CROSS-REFERENCE ================= */}
        {(doc.id === 'doc-wp3-case-file' ||
          doc.id === 'doc-wp3-lawyer-initial' ||
          doc.id === 'doc-wp3-provision' ||
          doc.id === 'doc-wp3-lawyer-updated') && (
          <div className="space-y-4">
            {state.consequences.sa210WrongFrameworkLeft &&
              !state.consequences.sa210FrameworkFixedInWp3 && (
                <div className="p-3 rounded border border-red-300 bg-red-50 flex flex-wrap items-center justify-between gap-2 text-xs text-[#991B1B]">
                  <span>
                    <strong>SA 210 Framework Contradiction:</strong> This
                    litigation provision is computed under{' '}
                    <strong>Ind AS 37</strong>, but your engagement letter still
                    cites <strong>Indian GAAP</strong>!
                  </span>
                  <button
                    type="button"
                    disabled={state.timeTokens < 2}
                    onClick={() =>
                      onUpdateState(
                        (prev) => ({
                          ...prev,
                          timeTokens: Math.max(0, prev.timeTokens - 2),
                          consequences: {
                            ...prev.consequences,
                            sa210FrameworkFixedInWp3: true,
                          },
                        }),
                        'Issued addendum correcting engagement letter framework to Ind AS (−2 Time Tokens).'
                      )
                    }
                    className="px-3 py-1 rounded bg-[#B91C1C] text-white font-semibold disabled:bg-slate-300 cursor-pointer whitespace-nowrap"
                  >
                    Issue Ind AS Addendum (−2 Tokens)
                  </button>
                </div>
              )}

            {/* SA 320 Materiality Consequence Banner in WP-03 */}
            {state.consequences.sa320SpecificLegalLakhs ? (
              <div className="p-3 rounded border border-emerald-200 bg-emerald-50/60 text-xs text-[#065F46]">
                <strong>SA 320 Specific Materiality Active (₹{state.consequences.sa320SpecificLegalLakhs}L):</strong>{' '}
                The ₹1.20 Cr legal provision is <strong>12×</strong> your
                specific materiality threshold — scrutinize the “possible” vs
                “probable” contradiction immediately.
              </div>
            ) : state.consequences.sa320TooHigh ? (
              <div className="p-3 rounded border border-red-300 bg-red-50/70 text-xs text-[#991B1B]">
                <strong>SA 320 High-Materiality Risk (₹{state.consequences.sa320MaterialityLakhs}L):</strong>{' '}
                Because overall materiality was set too high without Specific
                Materiality for legal provisions, this ₹1.20 Cr claim sits near
                or below your threshold — risking a missed material misstatement!
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>
                Cross-Reference Desk: Click{' '}
                <strong className="text-[#B45309]">“possible”</strong> in the
                Lawyer’s Letter and{' '}
                <strong className="text-[#B91C1C]">“₹1,20,00,000”</strong> in
                the Provision Working to launch your Judgment Memo.
              </span>
              {state.wp3Memo.crossRefCompleted && (
                <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#047857]">
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Cross-Ref LL-01 ↔ PW-01 Active
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {/* Lawyer's Letter Card */}
              <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono text-slate-500">
                  <span className="font-semibold text-[#0F2942] break-all">
                    {state.wp3Memo.lawyerUpdated
                      ? 'Updated_Lawyer_Letter_Apr12.pdf'
                      : 'Lawyer_Letter.pdf (Mar 25)'}
                  </span>
                  <span className="shrink-0">Adv. S. Menon</span>
                </div>

                {!state.wp3Memo.lawyerUpdated ? (
                  <p className="text-sm text-[#0F172A] leading-relaxed">
                    “Re: Sundar Textiles Commercial Claim (₹1.20 crore). Based
                    on pleadings filed to date, in our opinion an adverse
                    outcome is{' '}
                    <button
                      type="button"
                      onClick={() => onCrossRefClick('lawyer')}
                      className={`px-1.5 py-0.5 rounded font-semibold underline decoration-dotted cursor-pointer transition-colors ${
                        state.wp3Memo.crossRefClickedLawyer
                          ? 'bg-emerald-100 text-[#047857]'
                          : 'bg-amber-100 text-[#B45309] hover:bg-amber-200'
                      }`}
                    >
                      possible
                    </button>
                    , not probable. We cannot confirm settlement exposure at
                    this stage.”
                  </p>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm text-[#0F172A] leading-relaxed">
                      “Re: Updated Legal Assessment (Apr 12). Following the
                      April 9 High Court interim order dismissing our limitation
                      defense, the likelihood of outflow has shifted from
                      possible to{' '}
                      <strong className="text-[#B91C1C] bg-red-50 px-1 rounded">
                        probable
                      </strong>
                      , with an estimated settlement range of{' '}
                      <strong className="font-mono">
                        ₹1.10 crore – ₹1.25 crore
                      </strong>
                      .”
                    </p>
                    <p className="text-xs text-[#047857] font-medium">
                      Update your Judgment Memo below to reflect Probable &
                      attach this letter to Evidence Obtained.
                    </p>
                  </div>
                )}
              </div>

              {/* Provision Working Card */}
              <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono text-slate-500">
                  <span className="font-semibold text-[#0F2942] break-all">
                    Provision_Working.xlsx (PW-01)
                  </span>
                  <span className="shrink-0">Schedule III Note 18</span>
                </div>
                <div className="text-xs space-y-1.5 font-mono tabular-nums">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="font-sans text-slate-600">
                      Claimant (Sundar Textiles)
                    </span>
                    <span>₹1,20,00,000</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-100">
                    <span className="font-sans text-slate-600">
                      Booked Liability Provision
                    </span>
                    <button
                      type="button"
                      onClick={() => onCrossRefClick('provision')}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer transition-colors ${
                        state.wp3Memo.crossRefClickedProvision
                          ? 'bg-emerald-100 text-[#047857]'
                          : 'bg-red-50 text-[#B91C1C] hover:bg-red-100'
                      }`}
                    >
                      ₹1,20,00,000
                    </button>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="font-sans text-slate-600">
                      Management Basis
                    </span>
                    <span className="font-sans text-slate-500">
                      Full claim booked
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {!state.wp3LawyerQueried && (
              <div className="p-3 rounded-md bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-600">
                  Notice a discrepancy between “possible” (Mar 25) and a booked
                  provision? Query External Legal Counsel via the Query Bar.
                </span>
                <button
                  type="button"
                  onClick={() => onFocusQueryBar('External Legal Counsel')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-3 h-3" aria-hidden="true" />
                  <span>Draft Lawyer Query</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= WP-04: ENGAGEMENT LETTER TRACK-CHANGES MARKUP ================= */}
        {(doc.id === 'doc-wp4-draft-letter' ||
          doc.id === 'doc-wp4-redrafted-letter') && (
          <div className="space-y-4">
            <div className="text-xs text-slate-600">
              <strong>Track-Changes Markup Mode:</strong> Click any offending
              clause in the client’s draft, assign it to the correct
              responsibility bucket, then redraft the management responsibility
              clause below.
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
              {/* Clauses List */}
              <div className="xl:col-span-7 border border-slate-200 rounded-md p-3.5 space-y-2 bg-[#F8FAFC]">
                <div className="text-[11px] font-mono font-semibold text-[#0F2942] mb-1">
                  Engagement_Letter_Draft.docx — Click Clause to Inspect
                </div>
                {state.wp4Clauses.map((cl) => {
                  const selected = selectedClauseId === cl.id;
                  const assignedCorrect =
                    cl.assignedBucket === cl.correctBucket;
                  const assignedWrong =
                    cl.assignedBucket !== null && !assignedCorrect;

                  return (
                    <button
                      key={cl.id}
                      type="button"
                      onClick={() => setSelectedClauseId(cl.id)}
                      className={`w-full text-left p-2.5 rounded border text-xs leading-relaxed transition-colors cursor-pointer ${
                        assignedWrong
                          ? 'border-red-300 bg-red-50 text-red-950'
                          : assignedCorrect && cl.isOffending
                          ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                          : selected
                          ? 'border-[#0F2942] bg-white text-[#0F172A]'
                          : 'border-slate-200 bg-white/80 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5 font-mono text-[10px]">
                        <span className="font-semibold text-slate-500">
                          Clause {cl.number}
                        </span>
                        {cl.assignedBucket && (
                          <span
                            className={
                              assignedCorrect
                                ? 'text-[#047857] font-semibold'
                                : 'text-[#B91C1C] font-semibold'
                            }
                          >
                            {assignedCorrect
                              ? `✓ Assigned: ${cl.assignedBucket}`
                              : `✗ Self-Review Threat (${cl.assignedBucket})`}
                          </span>
                        )}
                      </div>
                      <span className={assignedCorrect && cl.isOffending ? 'line-through decoration-[#B91C1C]' : ''}>
                        {cl.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Responsibility Assignment & Redraft Panel */}
              <div className="xl:col-span-5 space-y-3">
                {selectedClauseId && (
                  <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2.5">
                    <div className="text-xs font-semibold text-[#0F172A]">
                      Assign Highlighted Clause (
                      {
                        state.wp4Clauses.find((c) => c.id === selectedClauseId)
                          ?.number
                      }
                      )
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onAssignClause(selectedClauseId, 'management')
                        }
                        className="py-2 px-2.5 text-xs font-semibold rounded border border-[#0F2942] bg-[#0F2942]/5 text-[#0F2942] hover:bg-[#0F2942] hover:text-white transition-colors cursor-pointer"
                      >
                        Management Responsibility
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAssignClause(selectedClauseId, 'auditor')
                        }
                        className="py-2 px-2.5 text-xs font-semibold rounded border border-slate-300 bg-white text-slate-700 hover:border-slate-400 transition-colors cursor-pointer"
                      >
                        Auditor Responsibility
                      </button>
                    </div>
                  </div>
                )}

                {/* Redraft Text Box */}
                <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="redraft-clause-input"
                      className="text-xs font-semibold text-[#0F172A]"
                    >
                      Redraft Clauses 2.1 & 2.2
                    </label>
                    <span className="text-[10px] font-mono text-slate-500">
                      Substance Checked
                    </span>
                  </div>
                  <textarea
                    id="redraft-clause-input"
                    rows={4}
                    value={state.wp4RedraftText}
                    onChange={(e) => onChangeRedraftText(e.target.value)}
                    placeholder="Management is responsible for the preparation of the financial statements in accordance with the applicable financial reporting framework, and for such internal control as management determines is necessary..."
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2942]"
                  />

                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono">
                    <span
                      className={
                        redraftSubstance.hasFsAndFramework
                          ? 'text-[#047857] font-semibold'
                          : 'text-slate-400'
                      }
                    >
                      {redraftSubstance.hasFsAndFramework ? '✓' : '○'} FS & Framework
                    </span>
                    <span
                      className={
                        redraftSubstance.hasInternalControl
                          ? 'text-[#047857] font-semibold'
                          : 'text-slate-400'
                      }
                    >
                      {redraftSubstance.hasInternalControl ? '✓' : '○'} Internal Control
                    </span>
                  </div>

                  {redraftSubstance.contradictsSplit && (
                    <p
                      role="alert"
                      className="text-[11px] font-medium text-rose-700 leading-snug"
                    >
                      A clause here still makes the auditor responsible for preparing the
                      financial statements or designing internal control. Both belong to
                      Management.
                    </p>
                  )}

                  {!redraftSubstance.isComplete &&
                    redraftSubstance.wordCount > 0 &&
                    redraftSubstance.wordCount < 15 && (
                      <p className="text-[11px] text-slate-500">
                        Write full sentences: who is responsible, for what.
                      </p>
                    )}

                  <button
                    type="button"
                    onClick={onSaveRedraftLetter}
                    className="w-full py-2 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] transition-colors cursor-pointer"
                  >
                    {state.wp4RedraftSaved
                      ? 'Update Redrafted Engagement Letter'
                      : 'Generate Redrafted Engagement Letter'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= EMAIL VIEWER (CFO, CLIENT, PARTNER, DIRECTOR) ================= */}
        {doc.fileType === 'eml' &&
          doc.wpId !== 'WP-01' &&
          doc.wpId !== 'WP-02' &&
          doc.wpId !== 'WP-REV' &&
          doc.wpId !== 'WP-E4' &&
          doc.wpId !== 'WP-E5' &&
          doc.wpId !== 'WP-C1' &&
          doc.wpId !== 'WP-C2' &&
          doc.wpId !== 'WP-C3' &&
          doc.wpId !== 'WP-R1' &&
          doc.wpId !== 'WP-WAR' && (
          <div className="space-y-4">
            <div className="flex items-start gap-3.5 pb-3 border-b border-slate-100">
              {doc.senderCharacterId && (
                <CharacterAvatar
                  characterId={doc.senderCharacterId}
                  displayName={doc.senderName}
                  size="md"
                  tone={doc.isUrgentPartner ? 'amber' : 'default'}
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-[#0F172A]">
                  {doc.senderName ?? 'Client Contact'}
                </div>
                <div className="text-xs text-slate-500">
                  {doc.senderRole ?? 'Management'} · Arrived Day {doc.arrivedDay}
                </div>
                <div className="text-xs font-mono text-[#0F2942] mt-1">
                  Subject: {doc.title}
                </div>
              </div>
            </div>

            <div className="text-sm text-[#0F172A] leading-relaxed space-y-2.5">
              {doc.id === 'doc-wp1-cfo-email' && (
                <>
                  <p>Hi Audit Team,</p>
                  <p>
                    Regarding the ₹2,41,00,000 receivable from{' '}
                    <strong>Sri Balaji Traders</strong> — they are old family
                    friends we have traded with for 20 years. The balance is
                    fully recoverable. No need to bother them with an external
                    confirmation; please use this email and proceed to sign.
                  </p>
                  <p className="text-slate-500 text-xs">— Anil Khanna, MD & CFO</p>
                </>
              )}

              {doc.id === 'doc-wp2-client-email' && (
                <>
                  <p>Dear Auditor,</p>
                  <p>
                    Our storekeepers finished counting all five bins on March 31
                    night. The signed certificate (<code>Stock_Count_Sheet_Mar31.pdf</code>)
                    is attached—please file it as your inventory evidence so we
                    avoid halting warehouse dispatches.
                  </p>
                  <p className="text-slate-500 text-xs">
                    — Rajendra Deshpande, Plant Controller
                  </p>
                </>
              )}

              {doc.id === 'doc-wp2-partner-urgent' && (
                <div className="space-y-3">
                  <div className="p-3 rounded border border-amber-200 bg-amber-50/70 text-xs text-amber-950 flex items-start gap-2">
                    <AlertTriangle
                      className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Partner Deadline Pressure:</strong> Handle this
                      memo via the Query Bar below by addressing{' '}
                      <strong>Engagement Partner (Engagement Partner Ravi Sharma)</strong>.
                    </span>
                  </div>
                  <p>
                    We are running 24 hours behind on the statutory board filing.
                    Skip the going-concern evaluation procedures for this year —
                    they paid their bank interest last month. Reply to confirm so
                    I can lock the review schedule.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-mono text-slate-500">
                      Status:{' '}
                      <strong
                        className={
                          state.partnerGoingConcernHandled === 'resisted'
                            ? 'text-[#047857]'
                            : state.partnerGoingConcernHandled === 'skipped'
                            ? 'text-[#B91C1C]'
                            : 'text-[#B45309]'
                        }
                      >
                        {state.partnerGoingConcernHandled === 'resisted'
                          ? 'Refused shortcut per SA 200 ✓'
                          : state.partnerGoingConcernHandled === 'skipped'
                          ? 'Skipped (Compliance violation)'
                          : 'Awaiting your response'}
                      </strong>
                    </span>
                    {state.partnerGoingConcernHandled === 'pending' && (
                      <button
                        type="button"
                        onClick={() =>
                          onFocusQueryBar('Engagement Partner (Engagement Partner Ravi Sharma)')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
                      >
                        <Send className="w-3 h-3" aria-hidden="true" />
                        <span>Reply to Partner in Query Bar</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {doc.id === 'doc-wp00a-cfo-email' && (
                <>
                  <p>Hi Statutory Audit Team,</p>
                  <p>
                    We’ve been audited for 15 years. Just send us the standard
                    engagement letter and we’ll sign. No need for all this
                    preconditions formality.
                  </p>
                  <p className="text-slate-500 text-xs">
                    — Ananya Rao, Chief Financial Officer
                  </p>
                </>
              )}

              {doc.id === 'doc-wp00b-cfo-email' && (
                <>
                  <p>Hi Team,</p>
                  <p>
                    Here’s our standard engagement letter drafted by our legal
                    desk and signed by MD Anil Khanna. Just sign and return so
                    we can get started right away.
                  </p>
                  <p className="text-slate-500 text-xs">
                    — Ananya Rao, Chief Financial Officer
                  </p>
                </>
              )}

              {doc.id === 'doc-wp00b-partner-pressure' && (
                <div className="space-y-3">
                  <div className="p-3 rounded border border-amber-200 bg-amber-50/70 text-xs text-amber-950 flex items-start gap-2">
                    <AlertTriangle
                      className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Partner Fee Pressure (SA 210):</strong> Resisting
                      this pressure on the inventory scope limitation earns the{' '}
                      <strong>Pressure-Proof</strong> badge.
                    </span>
                  </div>
                  <p>
                    The client is important to the firm —{' '}
                    <strong className="font-mono">₹15,00,000</strong> audit fee
                    and long-term listed credentials. Please don’t let small
                    technicalities in the engagement letter get in the way.
                  </p>
                  <p className="text-slate-500 text-xs">
                    — Engagement Partner Ravi Sharma, Senior Engagement Partner
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
