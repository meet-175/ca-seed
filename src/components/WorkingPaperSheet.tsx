import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Paperclip,
  PenLine,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  CONCLUSION_OPTIONS,
  OBJECTIVE_SUGGESTIONS,
} from '../data/deskData';
import {
  DeskGameState,
  JudgmentMemoState,
  RedPenAnnotation,
  WorkingPaperState,
  WpId,
} from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface WorkingPaperSheetProps {
  state: DeskGameState;
  wp: WorkingPaperState;
  dropRejection: { message: string; key: number } | null;
  onUpdateField: (
    wpId: WpId,
    field: 'objective' | 'procedure' | 'conclusionChoice' | 'preparedBy',
    value: string
  ) => void;
  onDropEvidence: (docId: string) => void;
  onRemoveEvidence: (docId: string) => void;
  onUpdateMemo: (patch: Partial<JudgmentMemoState>) => void;
  onSubmitForReview: () => void;
  onProceedNextWp: () => void;
  hasNextWp: boolean;
}

function RedPenInlineMark({ notes }: { notes: RedPenAnnotation[] }) {
  const openNotes = notes.filter((n) => !n.resolved);
  if (openNotes.length === 0) return null;

  return (
    <div className="mt-2 space-y-1.5">
      {openNotes.map((note) => (
        <div
          key={note.id}
          className="px-3 py-2 rounded border border-red-300 bg-red-50/90 text-xs text-[#991B1B] flex items-start gap-2"
        >
          <span
            className="font-mono font-bold text-sm leading-none text-[#B91C1C] shrink-0 mt-0.5"
            aria-hidden="true"
          >
            {note.type === 'question'
              ? '?'
              : note.type === 'circle'
              ? '◯'
              : note.type === 'strikethrough'
              ? '✕'
              : '✒'}
          </span>
          <div className="leading-snug">
            <span className="font-semibold">{note.note}</span>
            <span className="ml-1.5 font-mono text-[10px] text-red-700/80">
              [{note.sa200Ref}]
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function WorkingPaperSheet({
  state,
  wp,
  dropRejection,
  onUpdateField,
  onDropEvidence,
  onRemoveEvidence,
  onUpdateMemo,
  onSubmitForReview,
  onProceedNextWp,
  hasNextWp,
}: WorkingPaperSheetProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [justSignedOff, setJustSignedOff] = useState(false);
  const prevStatusByWpRef = useRef<Partial<Record<WpId, WorkingPaperState['status']>>>({});

  useEffect(() => {
    const prev = prevStatusByWpRef.current[wp.id];
    prevStatusByWpRef.current[wp.id] = wp.status;
    if (prev && prev !== 'signed-off' && wp.status === 'signed-off') {
      setJustSignedOff(true);
      const t = window.setTimeout(() => setJustSignedOff(false), 1600);
      return () => window.clearTimeout(t);
    }
    setJustSignedOff(false);
  }, [wp.id, wp.status]);

  const attachedDocs = wp.attachedDocIds
    .map((id) => state.inbox.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const fieldNotes = (field: RedPenAnnotation['field']) =>
    wp.redPens.filter((n) => n.field === field && !n.resolved);

  const generalNotes = wp.redPens.filter(
    (n) => (n.field === 'document' || n.field === 'signoff') && !n.resolved
  );

  const isSignedOff = wp.status === 'signed-off';
  const isReportingWp = wp.id === 'WP-R1' || wp.id === 'WP-R3';

  return (
    <section
      aria-label={`Working Paper ${wp.code}`}
      className={`bg-[#FFFDF9] border rounded-lg overflow-hidden shadow-xs min-w-0 max-w-full transition-colors duration-500 ${
        justSignedOff
          ? 'border-emerald-400 ring-2 ring-emerald-200/70'
          : 'border-slate-300'
      }`}
    >
      {/* Working Paper Masthead */}
      <div
        className={`px-4 sm:px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 transition-colors duration-500 ${
          justSignedOff
            ? 'bg-emerald-50/60 border-emerald-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-slate-500">
            <span className="font-semibold text-[#0F2942]">{wp.code}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#0F766E]">{wp.saStandard}</span>
            <span aria-hidden="true">·</span>
            <span>{wp.clientName}</span>
            <span aria-hidden="true">·</span>
            <span>{wp.sa200Pillar}</span>
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-semibold text-[#0F172A] mt-0.5 break-words">
            Working Paper — {wp.title}
          </h2>
        </div>

        <div className="text-right font-mono text-xs">
          {isSignedOff ? (
            <span
              key={`signed-${wp.id}`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-emerald-300 bg-emerald-50 font-semibold text-[#047857] shadow-xs ${
                justSignedOff
                  ? 'animate-wp-signoff-halo wp-signoff-sheen'
                  : 'animate-wp-signoff-stamp'
              }`}
            >
              <CheckCircle2
                className="w-4 h-4 shrink-0 animate-wp-check-pop"
                aria-hidden="true"
              />
              <span>SIGNED OFF BY EQCR</span>
            </span>
          ) : wp.status === 'needs-revision' ? (
            <span
              key={`rev-${wp.id}-${wp.reviewCount}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-red-200 bg-red-50 font-semibold text-[#B91C1C] animate-red-shake"
            >
              <PenLine className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>RED PEN MARKUP ({wp.redPens.filter((n) => !n.resolved).length})</span>
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-1 rounded border border-slate-200 bg-slate-50 text-slate-500">
              DRAFT WORKING PAPER
            </span>
          )}
        </div>
      </div>

      {/* Reviewer Red Pen Header Banner when Marked Up */}
      {wp.status === 'needs-revision' &&
        wp.redPens.some((n) => !n.resolved) && (
          <div className="px-5 py-3 bg-red-50/80 border-b border-red-200 flex items-start gap-3">
            <CharacterAvatar
              characterId="meera-eqcr"
              displayName="Engagement Partner Meera Deshmukh"
              size="xs"
              tone="crimson"
            />
            <div className="text-xs text-[#991B1B] leading-relaxed">
              <strong className="font-semibold">
                Engagement Partner Meera Deshmukh (Senior Reviewer) marked up {wp.code}:
              </strong>{' '}
              Address each red-pen note directly on the working paper below and
              resubmit for sign-off.
            </div>
          </div>
        )}

      <div className="p-4 sm:p-5 space-y-5 min-w-0">
        {/* General Document / Sign-off Red Pens */}
        {generalNotes.length > 0 && <RedPenInlineMark notes={generalNotes} />}

        {/* FIELD 1: OBJECTIVE */}
        <div data-guide-target="audit-flag-trap">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor={`wp-obj-${wp.id}`}
              className="text-xs font-mono font-semibold text-[#0F2942]"
            >
              1. OBJECTIVE
            </label>
            {!isSignedOff && (
              <div className="flex flex-wrap gap-1.5">
                {OBJECTIVE_SUGGESTIONS[wp.id].map((sug, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onUpdateField(wp.id, 'objective', sug)}
                    className="text-[11px] text-slate-600 hover:text-[#0F2942] underline decoration-dotted cursor-pointer"
                  >
                    Draft Option {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
          <textarea
            id={`wp-obj-${wp.id}`}
            rows={2}
            disabled={isSignedOff}
            value={wp.objective}
            onChange={(e) => onUpdateField(wp.id, 'objective', e.target.value)}
            placeholder="State what this audit procedure is designed to achieve..."
            className="w-full p-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#0F172A] focus:outline-none focus:border-[#0F2942] disabled:bg-slate-50"
          />
          <RedPenInlineMark notes={fieldNotes('objective')} />
        </div>

        {/* FIELD 2: PROCEDURE PERFORMED */}
        <div>
          <label
            htmlFor={`wp-proc-${wp.id}`}
            className="block text-xs font-mono font-semibold text-[#0F2942] mb-1.5"
          >
            2. PROCEDURE PERFORMED
          </label>
          <textarea
            id={`wp-proc-${wp.id}`}
            rows={3}
            disabled={isSignedOff}
            value={wp.procedure}
            onChange={(e) => onUpdateField(wp.id, 'procedure', e.target.value)}
            placeholder="Procedures you execute in the documents (confirmations, tick-and-tie, bin observations, legal queries, letter redrafts) record here automatically — you may also refine them."
            className="w-full p-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#0F172A] focus:outline-none focus:border-[#0F2942] disabled:bg-slate-50"
          />
          <RedPenInlineMark notes={fieldNotes('procedure')} />
        </div>

        {/* EMBEDDED TOOL FOR WP-03: JUDGMENT MEMO */}
        {wp.id === 'WP-03' && (
          <div className="p-4 rounded-md border border-slate-300 bg-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-mono font-semibold text-[#0F2942]">
                JUDGMENT MEMO — SUNDAR TEXTILES PROVISION (₹1.20 CR)
              </h3>
              <span className="text-[11px] font-mono text-slate-500">
                {state.wp3Memo.lawyerUpdated
                  ? 'Updated Counsel Basis: Apr 12 (Probable)'
                  : 'Current Counsel Basis: Mar 25 (Possible)'}
              </span>
            </div>

            {!state.wp3Memo.crossRefCompleted ? (
              <p className="text-xs text-slate-500">
                Cross-reference <strong>“possible”</strong> in{' '}
                <code>Lawyer_Letter.pdf</code> with{' '}
                <strong>“₹1,20,00,000”</strong> in{' '}
                <code>Provision_Working.xlsx</code> above to unlock your
                Judgment Memo fields.
              </p>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="memo-likelihood"
                      className="block text-[11px] font-medium text-slate-600 mb-1"
                    >
                      Assessed Likelihood
                    </label>
                    <select
                      id="memo-likelihood"
                      disabled={isSignedOff}
                      value={state.wp3Memo.likelihood}
                      onChange={(e) =>
                        onUpdateMemo({
                          likelihood: e.target
                            .value as JudgmentMemoState['likelihood'],
                        })
                      }
                      className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-md"
                    >
                      <option value="">Select likelihood...</option>
                      <option value="Possible">Possible</option>
                      <option value="Probable">Probable</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="memo-provision"
                      className="block text-[11px] font-medium text-slate-600 mb-1"
                    >
                      Provision Required?
                    </label>
                    <select
                      id="memo-provision"
                      disabled={isSignedOff}
                      value={state.wp3Memo.provisionRequired}
                      onChange={(e) =>
                        onUpdateMemo({
                          provisionRequired: e.target
                            .value as JudgmentMemoState['provisionRequired'],
                        })
                      }
                      className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-md"
                    >
                      <option value="">Select accounting treatment...</option>
                      <option value="Yes">Yes (Recognise Provision)</option>
                      <option value="Disclose only">
                        Disclose only (Contingent Liability)
                      </option>
                      <option value="No">No (No Provision / Disclosure)</option>
                    </select>
                  </div>
                </div>

                {state.wp3Memo.likelihood === 'Possible' &&
                  state.wp3Memo.provisionRequired === 'Yes' && (
                    <div className="p-2.5 rounded border border-red-300 bg-red-50 text-xs text-[#991B1B] flex items-start gap-2">
                      <AlertTriangle
                        className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Contradiction Flagged:</strong> A possible
                        obligation is disclosed as a contingent liability, not
                        provided. Reconcile your memo with the lawyer’s letter
                        and query External Legal Counsel for updated status.
                      </span>
                    </div>
                  )}

                <div>
                  <label
                    htmlFor="memo-rationale"
                    className="block text-[11px] font-medium text-slate-600 mb-1"
                  >
                    Substance-Based Rationale
                  </label>
                  <select
                    id="memo-rationale"
                    disabled={isSignedOff}
                    value={state.wp3Memo.rationale}
                    onChange={(e) =>
                      onUpdateMemo({ rationale: e.target.value })
                    }
                    className="w-full max-w-full min-w-0 px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-md"
                  >
                    <option value="">Select substance rationale...</option>
                    <option value="Under Ind AS 37, a possible obligation requires disclosure only unless subsequent legal events shift likelihood to probable.">
                      Ind AS 37: Possible obligation → disclose only unless post-year-end legal update shifts likelihood to probable.
                    </option>
                    <option value="Updated Apr 12 High Court interim order confirms probable outflow within ₹1.10–₹1.25 cr; ₹1.20 cr provision is reasonable.">
                      Updated Apr 12 High Court interim order confirms probable outflow (₹1.10–₹1.25 cr range); ₹1.20 cr provision is reasonable.
                    </option>
                    <option value="Accept management's provision because ₹1.20 cr is conservative.">
                      Accept management’s figure solely because booking extra liabilities feels conservative.
                    </option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}

        {/* FIELD 3: EVIDENCE OBTAINED (DRAG-AND-DROP ZONE) */}
        {!isReportingWp && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-1 mb-1.5">
              <span className="text-xs font-mono font-semibold text-[#0F2942]">
                3. EVIDENCE OBTAINED (DRAG DOCUMENTS HERE)
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                {attachedDocs.length} attached
              </span>
            </div>

            <div
              key={dropRejection?.key ?? 0}
              onDragOver={(e) => {
                e.preventDefault();
                if (!isSignedOff) setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragOver(false);
                if (isSignedOff) return;
                const docId = e.dataTransfer.getData('text/plain');
                if (docId) onDropEvidence(docId);
              }}
              className={`rounded-md border-2 border-dashed p-3.5 transition-colors ${
                dropRejection
                  ? 'border-red-400 bg-red-50/40 animate-red-shake'
                  : isDragOver
                  ? 'border-[#0F2942] bg-[#0F2942]/[0.05]'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {attachedDocs.length === 0 ? (
                <div className="py-3 text-center text-xs text-slate-500 flex flex-col items-center gap-1">
                  <Paperclip className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  <span>
                    Drag verified evidence from the Client Inbox here (or click
                    “Attach” on a document).
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  {attachedDocs.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded border border-emerald-200 bg-emerald-50/50 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <FileCheck2
                          className="w-4 h-4 text-[#047857] shrink-0 animate-wp-check-pop"
                          aria-hidden="true"
                        />
                        <span className="font-mono font-semibold text-[#0F172A] truncate">
                          {d.filename}
                        </span>
                        {d.evidenceTag && (
                          <span className="font-mono text-[10px] text-[#047857] shrink-0 hidden sm:inline">
                            · {d.evidenceTag}
                          </span>
                        )}
                      </div>
                      {!isSignedOff && (
                        <button
                          type="button"
                          onClick={() => onRemoveEvidence(d.id)}
                          className="text-slate-400 hover:text-[#B91C1C] cursor-pointer shrink-0 p-1"
                          aria-label={`Remove ${d.filename}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {dropRejection && (
                <div className="mt-2.5 p-2.5 rounded border border-red-300 bg-red-50 text-xs text-[#991B1B] flex items-start gap-2">
                  <XCircle
                    className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Evidence Rejected:</strong> {dropRejection.message}
                  </span>
                </div>
              )}
            </div>
            <RedPenInlineMark notes={fieldNotes('evidence')} />
          </div>
        )}

        {/* FIELD 4: CONCLUSION */}
        <div>
          <label
            htmlFor={`wp-conc-${wp.id}`}
            className="block text-xs font-mono font-semibold text-[#0F2942] mb-1.5"
          >
            {isReportingWp ? '3.' : '4.'} CONCLUSION (MUST RECONCILE TO
            EVIDENCE)
          </label>
          <select
            id={`wp-conc-${wp.id}`}
            disabled={isSignedOff}
            value={wp.conclusionChoice}
            onChange={(e) =>
              onUpdateField(wp.id, 'conclusionChoice', e.target.value)
            }
            className="w-full max-w-full min-w-0 px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#0F172A] focus:outline-none focus:border-[#0F2942] disabled:bg-slate-50 cursor-pointer"
          >
            {CONCLUSION_OPTIONS[wp.id].map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <RedPenInlineMark notes={fieldNotes('conclusion')} />
        </div>

        {/* PREPARED BY / SIGN-OFF BAR */}
        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono text-slate-600 min-w-0">
            <label className="flex items-center gap-2 max-w-full">
              <span className="text-slate-400 shrink-0">Prepared By:</span>
              <input
                type="text"
                disabled={isSignedOff}
                value={wp.preparedBy}
                onChange={(e) =>
                  onUpdateField(wp.id, 'preparedBy', e.target.value)
                }
                className="px-2 py-1 border border-slate-300 rounded bg-white text-[#0F172A] text-xs w-36 sm:w-40 max-w-full disabled:bg-slate-50"
              />
            </label>
            <span className="whitespace-nowrap">
              Date: <strong className="text-[#0F172A]">Day {state.auditDay}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {!isSignedOff ? (
              <button
                type="button"
                data-guide-target="audit-submit-wp"
                onClick={onSubmitForReview}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer"
              >
                <PenLine className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {wp.status === 'needs-revision'
                    ? 'Resubmit for Senior Review'
                    : 'Sign & Submit to Senior'}
                </span>
              </button>
            ) : (
              <button
                key={`next-${wp.id}`}
                type="button"
                onClick={onProceedNextWp}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white bg-[#047857] rounded-md hover:bg-[#065f46] transition-colors cursor-pointer ${
                  justSignedOff ? 'animate-wp-signoff-halo wp-signoff-sheen' : ''
                }`}
              >
                <span>
                  {hasNextWp
                    ? 'Open Next Working Paper'
                    : 'Close Audit File & View Verdict'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
