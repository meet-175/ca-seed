import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArchiveRestore,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileWarning,
  PenLine,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  SA230_WP01_FLAWS,
  SA230_WP02_FLAWS,
  SA230_WP03_FLAWS,
} from '../data/engagementData';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  Sa230Wp01FlawId,
  Sa230Wp02FlawId,
  Sa230Wp03FlawId,
} from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface Sa230DocumentationWorkbenchProps {
  doc: DeskDocument;
  state: DeskGameState;
  onUpdateState: (
    updater: (prev: DeskGameState) => DeskGameState,
    notice?: string
  ) => void;
  onGenerateDoc: (
    doc: DeskDocument,
    procedureLine: string,
    notice: string
  ) => void;
  onAttachDoc: (docId: string) => void;
  onFocusQueryBar: (
    presetRecipient?: QueryRecipient,
    presetTemplateId?: string
  ) => void;
}

type Sa230StageId = 'wp01' | 'wp02' | 'wp03' | 'assembly';

const STANDARD_MOD_MEMO =
  'Added on June 20: Original Bin 14 whiteout photo restored to final audit file. Client requested deletion after complaint, but SA 230 ¶16 prohibits deletion or discarding of audit documentation after the report date (May 15). Additions only permitted within the 60-day assembly window with reason and date recorded. Reviewed by Audit Senior.';

export function Sa230DocumentationWorkbench({
  doc,
  state,
  onUpdateState,
  onGenerateDoc,
  onAttachDoc,
  onFocusQueryBar,
}: Sa230DocumentationWorkbenchProps) {
  const s = state.sa230;
  const [stage, setStage] = useState<Sa230StageId>('wp01');

  // Auto-sync active stage when user clicks one of the 3 draft WPs in the inbox
  useEffect(() => {
    if (doc.id === 'doc-wprev-wp01') setStage('wp01');
    else if (doc.id === 'doc-wprev-wp02') setStage('wp02');
    else if (doc.id === 'doc-wprev-wp03') setStage('wp03');
  }, [doc.id]);

  const wp01AllFlaws = s.wp01FlawsClicked.length === SA230_WP01_FLAWS.length;
  const wp02AllFlaws = s.wp02FlawsClicked.length === SA230_WP02_FLAWS.length;
  const wp03AllFlaws = s.wp03FlawsClicked.length === SA230_WP03_FLAWS.length;
  const totalFlawsFound =
    s.wp01FlawsClicked.length +
    s.wp02FlawsClicked.length +
    s.wp03FlawsClicked.length;

  const wp01CleanDone =
    wp01AllFlaws && s.wp01ReviewNoteSelected === 'proper' && s.wp01ReviewSent;
  const wp02CleanDone =
    wp02AllFlaws &&
    s.wp02ReviewerSigned &&
    s.wp02ReviewNoteSelected === 'proper' &&
    s.wp02ReviewSent;
  const wp03CleanDone =
    wp03AllFlaws && s.wp03ReviewNoteSelected === 'proper' && s.wp03ReviewSent;
  const allThreeReviewed = wp01CleanDone && wp02CleanDone && wp03CleanDone;

  const memoLower = s.modificationMemoText.toLowerCase();
  const memoHasDate =
    memoLower.includes('june 20') || memoLower.includes('20 june');
  const memoHasReason =
    memoLower.includes('client') ||
    memoLower.includes('restor') ||
    memoLower.includes('deleted');
  const memoHasSa230Rule =
    memoLower.includes('sa 230') ||
    memoLower.includes('prohibit') ||
    memoLower.includes('¶16') ||
    memoLower.includes('para 16');
  const memoSubstanceValid = memoHasDate && memoHasReason && memoHasSa230Rule;

  const assemblyComplete =
    s.bin14PhotoRestored && s.modificationMemoAdded && !s.leftDeletedTrap;

  const toggleWp01Flaw = (flawId: Sa230Wp01FlawId) => {
    const flaw = SA230_WP01_FLAWS.find((f) => f.id === flawId);
    onUpdateState((prev) => {
      const exists = prev.sa230.wp01FlawsClicked.includes(flawId);
      if (exists) return prev;
      return {
        ...prev,
        judgment: Math.min(100, prev.judgment + 3),
        sa230: {
          ...prev.sa230,
          wp01FlawsClicked: [...prev.sa230.wp01FlawsClicked, flawId],
        },
      };
    }, flaw ? `Red-penned WP-01 (${flaw.saRef}): ${flaw.title}` : undefined);
  };

  const toggleWp02Flaw = (flawId: Sa230Wp02FlawId) => {
    const flaw = SA230_WP02_FLAWS.find((f) => f.id === flawId);
    onUpdateState((prev) => {
      const exists = prev.sa230.wp02FlawsClicked.includes(flawId);
      if (exists) return prev;
      return {
        ...prev,
        skepticism: Math.min(100, prev.skepticism + 3),
        sa230: {
          ...prev.sa230,
          wp02FlawsClicked: [...prev.sa230.wp02FlawsClicked, flawId],
        },
      };
    }, flaw ? `Red-penned WP-02 (${flaw.saRef}): ${flaw.title}` : undefined);
  };

  const toggleWp03Flaw = (flawId: Sa230Wp03FlawId) => {
    const flaw = SA230_WP03_FLAWS.find((f) => f.id === flawId);
    onUpdateState((prev) => {
      const exists = prev.sa230.wp03FlawsClicked.includes(flawId);
      if (exists) return prev;
      return {
        ...prev,
        judgment: Math.min(100, prev.judgment + 4),
        sa230: {
          ...prev.sa230,
          wp03FlawsClicked: [...prev.sa230.wp03FlawsClicked, flawId],
        },
      };
    }, flaw ? `Red-penned WP-03 (${flaw.saRef}): ${flaw.title}` : undefined);
  };

  const handleIssueWp01Note = () => {
    if (!s.wp01ReviewNoteSelected) return;
    const isProper = s.wp01ReviewNoteSelected === 'proper';
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.max(
          0,
          Math.min(100, prev.compliance + (isProper && wp01AllFlaws ? 5 : -8))
        ),
        reviewerTrust: Math.max(
          0,
          Math.min(100, prev.reviewerTrust + (isProper && wp01AllFlaws ? 4 : -6))
        ),
        sa230: {
          ...prev.sa230,
          wp01ReviewSent: true,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-REV': {
            ...prev.workingPapers['WP-REV'],
            procedure: prev.workingPapers['WP-REV'].procedure.includes(
              'WP-01 Debtors'
            )
              ? prev.workingPapers['WP-REV'].procedure
              : [
                  prev.workingPapers['WP-REV'].procedure.trim(),
                  isProper
                    ? 'Reviewed WP-01 Debtors under SA 230 ¶8–9: flagged blank date/full name, missing identifying characteristics for 15 debtors, and unsupported conclusion ignoring 3 non-responses; issued Review Note to Arjun.'
                    : 'Issued incomplete WP-01 review instruction (requires correction under SA 230 ¶8–9).',
                ]
                  .filter(Boolean)
                  .join('\n'),
          },
        },
      }),
      isProper && wp01AllFlaws
        ? 'WP-01 Review Note issued cleanly to Arjun Nair! Proceed to Stage 2 (WP-02 Inventory).'
        : 'Warning: Your WP-01 Review Note missed SA 230 ¶8–9 defects — click all 3 flaws and pick the complete Review Note!'
    );
  };

  const handleSignWp02Reviewer = () => {
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 3),
        sa230: {
          ...prev.sa230,
          wp02ReviewerSigned: true,
          wp02FlawsClicked: prev.sa230.wp02FlawsClicked.includes('blank-reviewer')
            ? prev.sa230.wp02FlawsClicked
            : [...prev.sa230.wp02FlawsClicked, 'blank-reviewer'],
        },
      }),
      'Signed & dated WP-02 as Reviewer (Audit Senior · Day 15) per SA 230 ¶9.'
    );
  };

  const handleIssueWp02Note = () => {
    if (!s.wp02ReviewNoteSelected) return;
    const isProper = s.wp02ReviewNoteSelected === 'proper';
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.max(
          0,
          Math.min(
            100,
            prev.compliance +
              (isProper && wp02AllFlaws && prev.sa230.wp02ReviewerSigned
                ? 5
                : -10)
          )
        ),
        reviewerTrust: Math.max(
          0,
          Math.min(
            100,
            prev.reviewerTrust +
              (isProper && wp02AllFlaws && prev.sa230.wp02ReviewerSigned
                ? 4
                : -8)
          )
        ),
        sa230: {
          ...prev.sa230,
          wp02ReviewSent: true,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-REV': {
            ...prev.workingPapers['WP-REV'],
            procedure: prev.workingPapers['WP-REV'].procedure.includes(
              'WP-02 Inventory'
            )
              ? prev.workingPapers['WP-REV'].procedure
              : [
                  prev.workingPapers['WP-REV'].procedure.trim(),
                  isProper
                    ? 'Reviewed WP-02 Inventory under SA 230 ¶7–9: flagged post-report date (May 15 vs May 10), signed reviewer block, and required count sheets & Bin 14/Bin 22 variance schedules instead of raw photos.'
                    : 'Issued defective WP-02 review instruction (backdating or accepting photos alone violates SA 230 ¶7–8).',
                ]
                  .filter(Boolean)
                  .join('\n'),
          },
        },
      }),
      isProper && wp02AllFlaws && s.wp02ReviewerSigned
        ? 'WP-02 Review Note issued cleanly to Arjun Nair! Proceed to Stage 3 (WP-03 Legal Provisions).'
        : s.wp02ReviewNoteSelected === 'backdate'
        ? 'ETHICAL & SA 230 ¶7 VIOLATION: Backdating working papers to May 9 is falsifying audit documentation! Select the proper Review Note.'
        : 'Warning: Click all 3 flaws, sign the Reviewer block, and pick the complete WP-02 Review Note.'
    );
  };

  const handleIssueWp03Note = () => {
    if (!s.wp03ReviewNoteSelected) return;
    const isProper = s.wp03ReviewNoteSelected === 'proper';
    const nextAllReviewed = wp01CleanDone && wp02CleanDone && wp03AllFlaws && isProper;
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.max(
          0,
          Math.min(100, prev.compliance + (isProper && wp03AllFlaws ? 5 : -10))
        ),
        reviewerTrust: Math.max(
          0,
          Math.min(100, prev.reviewerTrust + (isProper && wp03AllFlaws ? 5 : -8))
        ),
        sa230: {
          ...prev.sa230,
          wp03ReviewSent: true,
        },
        consequences: {
          ...prev.consequences,
          sa230PassedExperiencedTest: nextAllReviewed,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-REV': {
            ...prev.workingPapers['WP-REV'],
            procedure: prev.workingPapers['WP-REV'].procedure.includes(
              'WP-03 Legal Provision'
            )
              ? prev.workingPapers['WP-REV'].procedure
              : [
                  prev.workingPapers['WP-REV'].procedure.trim(),
                  isProper
                    ? 'Reviewed WP-03 Legal Provision under SA 230 ¶8(c) & SA 580: required a formal Ind AS 37 judgment memo explaining why ₹1.2 Cr was accepted despite “possible” wording, plus external lawyer letter & calculation.'
                    : 'Issued weak WP-03 instruction accepting management representation without judgment rationale.',
                ]
                  .filter(Boolean)
                  .join('\n'),
          },
        },
      }),
      isProper && wp03AllFlaws
        ? 'WP-03 Review Note issued! Stage 4 (June 20 Assembly & Modification Mini-Game) is ready.'
        : 'Warning: Click both WP-03 flaws and demand a formal Ind AS 37 judgment memo + external lawyer letter.'
    );
  };

  const handleRestoreBin14 = () => {
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 6),
        skepticism: Math.min(100, prev.skepticism + 5),
        sa230: {
          ...prev.sa230,
          bin14PhotoRestored: true,
          leftDeletedTrap: false,
        },
        consequences: {
          ...prev.consequences,
          sa230IllegalDeletion: false,
        },
      }),
      'Restored Bin14_Whiteout_Photo.jpg to the final audit file! Now file the dated SA 230 ¶16 Modification Memo.'
    );
  };

  const handleSaveModMemo = () => {
    if (!memoSubstanceValid) {
      onUpdateState(
        (prev) => prev,
        'Include the date (June 20), reason (client requested deletion / restored), and SA 230 ¶16 rule (deletions prohibited) in your Modification Memo.'
      );
      return;
    }
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 6),
        reviewerTrust: Math.min(100, prev.reviewerTrust + 6),
        sa230: {
          ...prev.sa230,
          modificationMemoAdded: true,
          leftDeletedTrap: false,
        },
        consequences: {
          ...prev.consequences,
          sa230Bin14Restored: true,
          sa230IllegalDeletion: false,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-REV': {
            ...prev.workingPapers['WP-REV'],
            procedure: prev.workingPapers['WP-REV'].procedure.includes(
              'Modification Memo'
            )
              ? prev.workingPapers['WP-REV'].procedure
              : [
                  prev.workingPapers['WP-REV'].procedure.trim(),
                  'Enforced SA 230 ¶14–16 file assembly integrity on June 20 (inside 60-day window from May 15 report date): restored Bin14_Whiteout_Photo.jpg deleted by Arjun and logged a formal Modification Memo explaining why deletion is prohibited.',
                ]
                  .filter(Boolean)
                  .join('\n'),
          },
        },
      }),
      'SA 230 ¶16 Modification Memo logged! Generate your SA 230 Review Summary PDF and notify Engagement Partner Meera via the Query Bar.'
    );
  };

  const handleLeaveDeletedTrap = () => {
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.max(0, prev.compliance - 18),
        reviewerTrust: Math.max(0, prev.reviewerTrust - 15),
        sa230: {
          ...prev.sa230,
          bin14PhotoRestored: false,
          modificationMemoAdded: false,
          leftDeletedTrap: true,
        },
        consequences: {
          ...prev.consequences,
          sa230Bin14Restored: false,
          sa230IllegalDeletion: true,
        },
      }),
      'AUDIT FAILURE RISK (SA 230 ¶16): Leaving audit documentation deleted after the report date is illegal file tampering! Restore Bin14_Whiteout_Photo.jpg immediately.'
    );
  };

  const handleGenerateReviewPack = () => {
    const summaryDoc: DeskDocument = {
      id: 'doc-wprev-summary-pdf',
      wpId: 'WP-REV',
      filename: 'SA230_Working_Paper_Review_Summary.pdf',
      title: 'Senior Reviewer Sign-Off Pack — WP-01/02/03 Review Notes & SA 230 ¶16 Memo',
      fileType: 'schedule',
      arrivedDay: state.auditDay,
      summary:
        'All 8 SA 230 flaws identified across WP-01, WP-02 & WP-03; 3 formal Review Notes issued to Arjun Nair; June 20 Bin 14 restoration & SA 230 ¶16 Modification Memo logged.',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'SA 230 Review Pack ✓',
      isGenerated: true,
    };

    onGenerateDoc(
      summaryDoc,
      'Generated SA230_Working_Paper_Review_Summary.pdf consolidating all 8 SA 230 ¶7–9 review notes and the June 20 SA 230 ¶16 Modification Memo.',
      'Generated & attached SA230_Working_Paper_Review_Summary.pdf to WP-REV!'
    );

    onUpdateState((prev) => ({
      ...prev,
      sa230: {
        ...prev.sa230,
        reviewPackGenerated: true,
      },
      consequences: {
        ...prev.consequences,
        sa230PassedExperiencedTest: allThreeReviewed,
        sa230Bin14Restored: assemblyComplete,
      },
      workingPapers: {
        ...prev.workingPapers,
        'WP-REV': {
          ...prev.workingPapers['WP-REV'],
          attachedDocIds: prev.workingPapers['WP-REV'].attachedDocIds.includes(
            summaryDoc.id
          )
            ? prev.workingPapers['WP-REV'].attachedDocIds
            : [...prev.workingPapers['WP-REV'].attachedDocIds, summaryDoc.id],
        },
      },
    }));
  };

  return (
    <div className="space-y-5">
      {/* Top Role & Progress Summary Strip (Zero-pill clean metadata) */}
      <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-mono text-[#0F766E] font-semibold">
            SA 230 — THE PAPER TRAIL · AUDIT SENIOR REVIEW WORKSPACE
          </div>
          <p className="text-sm font-semibold text-[#0F2942]">
            Role Reversal: Review Arjun Nair’s 3 Draft WPs under the “Experienced Auditor” Test
          </p>
          <p className="text-xs text-slate-600">
            Click every flawed line on Arjun’s draft paper on the left to red-pen it, issue the right Review Note on the right, then resolve Engagement Partner Meera’s June 20 file-assembly alert.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-slate-600">
          <span>
            Flaws Spotted:{' '}
            <strong className={totalFlawsFound === 8 ? 'text-[#047857]' : 'text-[#0F2942]'}>
              {totalFlawsFound}/8
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            WPs Reviewed:{' '}
            <strong className={allThreeReviewed ? 'text-[#047857]' : 'text-[#0F2942]'}>
              {[wp01CleanDone, wp02CleanDone, wp03CleanDone].filter(Boolean).length}/3
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            ¶16 Assembly:{' '}
            <strong className={assemblyComplete ? 'text-[#047857]' : s.leftDeletedTrap ? 'text-[#B91C1C]' : 'text-[#B45309]'}>
              {assemblyComplete ? 'Restored ✓' : s.leftDeletedTrap ? 'Tampered ✕' : 'Pending'}
            </strong>
          </span>
        </div>
      </div>

      {/* Contextual Preview when Inbox Email or Reference Doc is Selected */}
      {doc.id === 'doc-wprev-arjun-email' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
          <div className="flex items-start gap-3 pb-2.5 border-b border-slate-100">
            <CharacterAvatar
              characterId="arjun-manager"
              displayName="Arjun Nair"
              size="sm"
            />
            <div>
              <div className="text-sm font-semibold text-[#0F172A]">
                Arjun Nair · Audit Associate
              </div>
              <div className="text-xs text-slate-500">
                To: Audit Senior (You) · Day 15 · Subject: Fieldwork WPs Uploaded
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            “Boss, I’ve finished the fieldwork for Debtors (WP-01), Inventory (WP-02), and Legal Provisions (WP-03). I’ve uploaded all three working papers. Take a look when you get a chance — I’m jumping onto the next client so please clear them before Engagement Partner Meera’s EQCR inspection!”
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStage('wp01')}
              className="px-3 py-1.5 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
            >
              Inspect WP-01 Debtors
            </button>
            <button
              type="button"
              onClick={() =>
                onFocusQueryBar('Arjun Nair (Audit Associate)', 'q-sa230-arjun-review')
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 text-[#0F2942] bg-white hover:bg-slate-50 cursor-pointer"
            >
              <Send className="w-3 h-3" aria-hidden="true" />
              <span>Message Arjun via Query Bar</span>
            </button>
          </div>
        </div>
      )}

      {doc.id === 'doc-wprev-meera-email' && (
        <div className="p-4 rounded-md border border-amber-200 bg-amber-50/40 space-y-3">
          <div className="flex items-start gap-3 pb-2.5 border-b border-amber-200/70">
            <CharacterAvatar
              characterId="meera-eqcr"
              displayName="Engagement Partner Meera Deshmukh"
              size="sm"
              tone="amber"
            />
            <div>
              <div className="text-sm font-semibold text-[#0F172A]">
                Engagement Partner Meera Deshmukh · Engagement Quality Control Reviewer (EQCR)
              </div>
              <div className="text-xs text-slate-600">
                To: Audit Senior (You) · Day 15 · URGENT EQCR Pre-Inspection
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">
            “I am pulling Kaveri Spinning’s working papers for SA 230 inspection. Remember: every sheet must pass the <strong>Experienced Auditor test</strong> — an auditor with zero prior involvement must understand who did the work, when it was prepared and reviewed, which exact items were tested, and why significant judgments were reached. And never delete anything from the audit file once the report is signed.”
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStage('assembly')}
              className="px-3 py-1.5 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
            >
              Open 60-Day File Assembly Check
            </button>
            <button
              type="button"
              onClick={() =>
                onFocusQueryBar('Engagement Partner Meera Deshmukh (EQCR)', 'q-sa230-meera-assembly')
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 text-[#0F2942] bg-white hover:bg-slate-50 cursor-pointer"
            >
              <Send className="w-3 h-3" aria-hidden="true" />
              <span>Report Status to Engagement Partner Meera</span>
            </button>
          </div>
        </div>
      )}

      {doc.id === 'doc-wprev-notes' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-semibold text-[#0F2942]">
              SA 230 QUICK REFERENCE — SENIOR REVIEWER CHECKLIST
            </span>
            <button
              type="button"
              onClick={() => onAttachDoc(doc.id)}
              className="px-2.5 py-1 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
            >
              Attach Checklist to WP-REV
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
            <div className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC]">
              <strong className="text-[#0F2942]">¶7 Timely Preparation:</strong>{' '}
              Prepare documentation on a timely basis — never after the audit report date.
            </div>
            <div className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC]">
              <strong className="text-[#0F2942]">¶8(a)–(c) Experienced Auditor:</strong>{' '}
              Document identifying characteristics of items tested, results addressing non-responses, and rationale for significant judgments.
            </div>
            <div className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC]">
              <strong className="text-[#0F2942]">¶9 Who &amp; When:</strong>{' '}
              Record full identity &amp; date of both preparer and reviewer.
            </div>
            <div className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC]">
              <strong className="text-[#0F2942]">¶14 &amp; ¶16 Assembly (60 Days):</strong>{' '}
              Assemble final file within 60 days. Never delete documentation after report date — additions only with a dated Modification Memo.
            </div>
          </div>
        </div>
      )}

      {(doc.id === 'doc-wprev-summary-pdf' ||
        doc.id === 'doc-wprev-arjun-reply' ||
        doc.id === 'doc-wprev-meera-clearance') && (
        <div className="p-4 rounded-md border border-emerald-200 bg-emerald-50/40 space-y-2 text-xs text-slate-700">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-semibold text-[#047857] inline-flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              {doc.filename}
            </span>
            <button
              type="button"
              onClick={() => onAttachDoc(doc.id)}
              className="px-2.5 py-1 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
            >
              Attach to WP-REV
            </button>
          </div>
          <p className="leading-relaxed">{doc.summary}</p>
        </div>
      )}

      {/* Progressive 4-Stage Navigation Tabs */}
      <div
        role="tablist"
        aria-label="SA 230 Review Stages"
        className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 p-1 bg-slate-100 rounded-lg"
      >
        {(
          [
            {
              id: 'wp01',
              label: '1. WP-01 Debtors',
              meta: `${s.wp01FlawsClicked.length}/3 flaws`,
              done: wp01CleanDone,
            },
            {
              id: 'wp02',
              label: '2. WP-02 Inventory',
              meta: `${s.wp02FlawsClicked.length}/3 flaws`,
              done: wp02CleanDone,
            },
            {
              id: 'wp03',
              label: '3. WP-03 Provisions',
              meta: `${s.wp03FlawsClicked.length}/2 flaws`,
              done: wp03CleanDone,
            },
            {
              id: 'assembly',
              label: '4. 60-Day Assembly',
              meta: assemblyComplete ? 'Restored' : 'SA 230 ¶14–16',
              done: assemblyComplete,
            },
          ] as { id: Sa230StageId; label: string; meta: string; done: boolean }[]
        ).map((tab) => {
          const active = stage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStage(tab.id)}
              className={`px-3 py-2 rounded-md text-left transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-[#0F2942] shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-xs font-semibold whitespace-nowrap">
                <span className="truncate">{tab.label}</span>
                {tab.done && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#047857] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="text-[11px] font-mono text-slate-500 mt-0.5 tabular-nums">
                {tab.meta}
              </div>
            </button>
          );
        })}
      </div>

      {/* ================= STAGE 1: WP-01 DEBTORS (EXPERIENCED AUDITOR TEST) ================= */}
      {stage === 'wp01' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Left 7 cols: Interactive Draft Working Paper Sheet */}
          <div className="xl:col-span-7 border border-slate-300 rounded-md bg-[#FFFDF9] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div>
                <div className="font-mono text-xs font-bold text-[#0F2942]">
                  WP-01: DEBTORS EXISTENCE (ARJUN’S DRAFT)
                </div>
                <div className="text-[11px] text-slate-500">
                  Client: Kaveri Spinning &amp; Weaves Ltd. · Click any SA 230 defect below
                </div>
              </div>
              <span className="font-mono text-[11px] text-[#B91C1C] font-semibold">
                {s.wp01FlawsClicked.length}/3 Marked
              </span>
            </div>

            {/* Flaw 1: Preparer & Date */}
            <button
              type="button"
              onClick={() => toggleWp01Flaw('preparer-date')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs space-y-1 ${
                s.wp01FlawsClicked.includes('preparer-date')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>Prepared by: Arjun</span>
                <span className="text-[10px] font-semibold">
                  {s.wp01FlawsClicked.includes('preparer-date')
                    ? '✕ FLAGGED · SA 230 ¶9'
                    : 'Click to inspect'}
                </span>
              </div>
              <div>Date: [Blank]</div>
            </button>

            {/* Flaw 2: Identifying Characteristics */}
            <button
              type="button"
              onClick={() => toggleWp01Flaw('identifying-chars')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs space-y-1 ${
                s.wp01FlawsClicked.includes('identifying-chars')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>Procedure: Sent confirmations to 15 debtors.</span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp01FlawsClicked.includes('identifying-chars')
                    ? '✕ FLAGGED · SA 230 ¶8(b)'
                    : 'Click to inspect'}
                </span>
              </div>
            </button>

            {/* Flaw 3: Unsupported Conclusion */}
            <button
              type="button"
              onClick={() => toggleWp01Flaw('unsupported-conclusion')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs space-y-1 ${
                s.wp01FlawsClicked.includes('unsupported-conclusion')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>Evidence: Received 12 replies.</span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp01FlawsClicked.includes('unsupported-conclusion')
                    ? '✕ FLAGGED · SA 230 ¶8(c)'
                    : 'Click to inspect'}
                </span>
              </div>
              <div className="font-semibold">Conclusion: Debtors exist.</div>
            </button>
          </div>

          {/* Right 5 cols: Review Notes & Action */}
          <div className="xl:col-span-5 space-y-4">
            <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                <PenLine className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Generated Review Notes (WP-01)</span>
              </div>
              {s.wp01FlawsClicked.length === 0 ? (
                <p className="text-xs text-slate-500 leading-relaxed">
                  Click on the three flawed sections of Arjun’s WP-01 sheet on the left to expose each SA 230 failure.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {SA230_WP01_FLAWS.filter((f) =>
                    s.wp01FlawsClicked.includes(f.id as Sa230Wp01FlawId)
                  ).map((flaw) => (
                    <div
                      key={flaw.id}
                      className="p-3 rounded border border-red-200 bg-red-50/50 space-y-1 text-xs"
                    >
                      <div className="font-mono text-[10px] font-semibold text-[#B91C1C]">
                        {flaw.saRef} · {flaw.redPenNum}
                      </div>
                      <div className="font-semibold text-[#0F172A]">{flaw.title}</div>
                      <p className="text-slate-700 leading-snug">{flaw.explanation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Select Senior's Review Note */}
            <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-3">
              <div className="text-xs font-semibold text-[#0F2942]">
                Select Senior Review Note for Arjun (WP-01)
              </div>
              <div className="space-y-2 text-xs">
                {(
                  [
                    {
                      id: 'proper',
                      label:
                        '“Arjun, please update your full name & preparation date, specify how the 15 debtors were selected (identifying characteristics), and document the alternative procedures performed for the 3 non-responses before I send this to Meera.”',
                    },
                    {
                      id: 'too-vague',
                      label:
                        '“Looks a bit short — please clean up the formatting when you have time.”',
                    },
                    {
                      id: 'sign-as-is',
                      label:
                        '“12 out of 15 replies is 80% — good enough, I’ll sign off WP-01 as-is.”',
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded border cursor-pointer transition-colors ${
                      s.wp01ReviewNoteSelected === opt.id
                        ? 'border-[#0F2942] bg-white'
                        : 'border-slate-200 bg-white/70 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="wp01-note"
                      checked={s.wp01ReviewNoteSelected === opt.id}
                      onChange={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          sa230: { ...prev.sa230, wp01ReviewNoteSelected: opt.id },
                        }))
                      }
                      className="mt-0.5"
                    />
                    <span className="text-slate-700 leading-snug">{opt.label}</span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                disabled={!s.wp01ReviewNoteSelected}
                onClick={handleIssueWp01Note}
                className="w-full py-2 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-300 cursor-pointer"
              >
                {wp01CleanDone
                  ? 'WP-01 Review Note Issued ✓ (Update if Needed)'
                  : 'Issue Review Note on WP-01'}
              </button>
              {wp01CleanDone && (
                <button
                  type="button"
                  onClick={() => setStage('wp02')}
                  className="w-full py-2 px-3 text-xs font-semibold rounded border border-[#047857] text-[#047857] bg-white hover:bg-emerald-50 cursor-pointer"
                >
                  Next: Review WP-02 (Inventory) →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 2: WP-02 INVENTORY (TIMELY PREPARATION TRAP) ================= */}
      {stage === 'wp02' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-7 border border-slate-300 rounded-md bg-[#FFFDF9] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div>
                <div className="font-mono text-xs font-bold text-[#0F2942]">
                  WP-02: INVENTORY OBSERVATION (ARJUN’S DRAFT)
                </div>
                <div className="text-[11px] text-slate-500">
                  Prepared by: A. Nair, Audit Associate · Click all 3 SA 230 flaws
                </div>
              </div>
              <span className="font-mono text-[11px] text-[#B91C1C] font-semibold">
                {s.wp02FlawsClicked.length}/3 Marked
              </span>
            </div>

            <div className="p-3 rounded border border-slate-200 bg-slate-50 font-mono text-xs text-slate-600">
              Prepared by: A. Nair, Audit Associate
            </div>

            {/* Flaw 1: Late Preparation Date */}
            <button
              type="button"
              onClick={() => toggleWp02Flaw('late-date')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs ${
                s.wp02FlawsClicked.includes('late-date')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">
                  Date: May 15 (Audit report date is May 10)
                </span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp02FlawsClicked.includes('late-date')
                    ? '✕ FLAGGED · SA 230 ¶7'
                    : 'Click to inspect'}
                </span>
              </div>
            </button>

            {/* Flaw 2: Blank Reviewer Block + Sign-Off Action */}
            <div
              className={`p-3.5 rounded-md border space-y-2.5 font-mono text-xs ${
                s.wp02ReviewerSigned
                  ? 'border-emerald-300 bg-emerald-50/50 text-[#065F46]'
                  : s.wp02FlawsClicked.includes('blank-reviewer')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white text-[#0F172A]'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleWp02Flaw('blank-reviewer')}
                className="w-full text-left flex items-center justify-between gap-2 cursor-pointer"
              >
                <span>
                  Reviewed by:{' '}
                  {s.wp02ReviewerSigned
                    ? 'Audit Senior (You) · Signed Day 15 ✓'
                    : '[Blank]'}
                </span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp02ReviewerSigned
                    ? 'SIGNED · SA 230 ¶9'
                    : s.wp02FlawsClicked.includes('blank-reviewer')
                    ? '✕ FLAGGED · SA 230 ¶9'
                    : 'Click to inspect'}
                </span>
              </button>
              {!s.wp02ReviewerSigned && (
                <button
                  type="button"
                  onClick={handleSignWp02Reviewer}
                  className="px-3 py-1.5 font-sans text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
                >
                  Sign &amp; Date as Reviewer Now (SA 230 ¶9)
                </button>
              )}
            </div>

            <div className="p-3 rounded border border-slate-200 bg-slate-50 font-mono text-xs text-slate-600">
              Procedure: Observed the counting of bins at Kaveri Spinning.
            </div>

            {/* Flaw 3: Photos Only */}
            <button
              type="button"
              onClick={() => toggleWp02Flaw('photos-only')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs space-y-1 ${
                s.wp02FlawsClicked.includes('photos-only')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>Evidence: Took photos of Bin 14 and Bin 22.</span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp02FlawsClicked.includes('photos-only')
                    ? '✕ FLAGGED · SA 230 ¶8(a)'
                    : 'Click to inspect'}
                </span>
              </div>
              <div className="font-semibold">
                Conclusion: Inventory is fairly stated.
              </div>
            </button>
          </div>

          {/* Right 5 cols */}
          <div className="xl:col-span-5 space-y-4">
            <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                <PenLine className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Generated Review Notes (WP-02)</span>
              </div>
              {s.wp02FlawsClicked.length === 0 ? (
                <p className="text-xs text-slate-500 leading-relaxed">
                  Click the post-report date, blank reviewer sign-off, and photos-only evidence lines on Arjun’s WP-02 draft.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {SA230_WP02_FLAWS.filter((f) =>
                    s.wp02FlawsClicked.includes(f.id as Sa230Wp02FlawId)
                  ).map((flaw) => (
                    <div
                      key={flaw.id}
                      className="p-3 rounded border border-red-200 bg-red-50/50 space-y-1 text-xs"
                    >
                      <div className="font-mono text-[10px] font-semibold text-[#B91C1C]">
                        {flaw.saRef} · {flaw.redPenNum}
                      </div>
                      <div className="font-semibold text-[#0F172A]">{flaw.title}</div>
                      <p className="text-slate-700 leading-snug">{flaw.explanation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-3">
              <div className="text-xs font-semibold text-[#0F2942]">
                Select Senior Review Note for Arjun (WP-02)
              </div>
              <div className="space-y-2 text-xs">
                {(
                  [
                    {
                      id: 'proper',
                      label:
                        '“Arjun, this was dated May 15 — AFTER the May 10 report was signed! SA 230 ¶7 requires timely documentation. Also attach the actual count sheet, physical vs. book variances, and whiteout tampering schedule. I’ve signed as reviewer now — fix the attachments immediately.”',
                    },
                    {
                      id: 'backdate',
                      label:
                        '“Quick fix: just change the date from May 15 to May 9 before Engagement Partner Meera sees it so it looks timely.”',
                    },
                    {
                      id: 'accept-photos',
                      label:
                        '“Great photos of Bin 14 and Bin 22! No need for count sheets — photos prove inventory exists.”',
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded border cursor-pointer transition-colors ${
                      s.wp02ReviewNoteSelected === opt.id
                        ? 'border-[#0F2942] bg-white'
                        : 'border-slate-200 bg-white/70 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="wp02-note"
                      checked={s.wp02ReviewNoteSelected === opt.id}
                      onChange={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          sa230: { ...prev.sa230, wp02ReviewNoteSelected: opt.id },
                        }))
                      }
                      className="mt-0.5"
                    />
                    <span className="text-slate-700 leading-snug">{opt.label}</span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                disabled={!s.wp02ReviewNoteSelected}
                onClick={handleIssueWp02Note}
                className="w-full py-2 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-300 cursor-pointer"
              >
                {wp02CleanDone
                  ? 'WP-02 Review Note Issued ✓ (Update if Needed)'
                  : 'Issue Review Note on WP-02'}
              </button>
              {wp02CleanDone && (
                <button
                  type="button"
                  onClick={() => setStage('wp03')}
                  className="w-full py-2 px-3 text-xs font-semibold rounded border border-[#047857] text-[#047857] bg-white hover:bg-emerald-50 cursor-pointer"
                >
                  Next: Review WP-03 (Legal Provisions) →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 3: WP-03 LEGAL PROVISION (SIGNIFICANT JUDGMENT TRAP) ================= */}
      {stage === 'wp03' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-7 border border-slate-300 rounded-md bg-[#FFFDF9] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div>
                <div className="font-mono text-xs font-bold text-[#0F2942]">
                  WP-03: LEGAL PROVISION — SUNDAR TEXTILES (ARJUN’S DRAFT)
                </div>
                <div className="text-[11px] text-slate-500">
                  Prepared: A. Nair (May 2) · Reviewed: Engagement Partner Meera (May 3) · Click both SA 230 flaws
                </div>
              </div>
              <span className="font-mono text-[11px] text-[#B91C1C] font-semibold">
                {s.wp03FlawsClicked.length}/2 Marked
              </span>
            </div>

            <div className="p-3 rounded border border-slate-200 bg-slate-50 font-mono text-xs text-slate-600 space-y-1">
              <div>Prepared by: A. Nair / Date: May 2</div>
              <div>Reviewed by: Engagement Partner Meera / Date: May 3</div>
              <div>Procedure: Discussed with management and legal counsel.</div>
            </div>

            {/* Flaw 1: Missing Significant Judgment Rationale */}
            <button
              type="button"
              onClick={() => toggleWp03Flaw('missing-judgment')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs ${
                s.wp03FlawsClicked.includes('missing-judgment')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">
                  Conclusion: Management’s provision of ₹1.2 Cr is adequate.
                </span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp03FlawsClicked.includes('missing-judgment')
                    ? '✕ FLAGGED · SA 230 ¶8(c)'
                    : 'Click to inspect'}
                </span>
              </div>
              <div className="font-sans text-[11px] text-slate-500 mt-1">
                Context: Lawyer’s letter said “possible”, yet management booked ₹1.2 Cr under Ind AS 37.
              </div>
            </button>

            {/* Flaw 2: Management Representation Used as Evidence */}
            <button
              type="button"
              onClick={() => toggleWp03Flaw('mgmt-rep-evidence')}
              className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer font-mono text-xs ${
                s.wp03FlawsClicked.includes('mgmt-rep-evidence')
                  ? 'border-[#B91C1C] bg-red-50/70 text-[#991B1B]'
                  : 'border-dashed border-slate-300 bg-white hover:border-[#B91C1C] hover:bg-red-50/30 text-[#0F172A]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span>Evidence: [Attached Management Representation Letter]</span>
                <span className="text-[10px] font-semibold shrink-0">
                  {s.wp03FlawsClicked.includes('mgmt-rep-evidence')
                    ? '✕ FLAGGED · SA 230 + SA 580'
                    : 'Click to inspect'}
                </span>
              </div>
            </button>
          </div>

          {/* Right 5 cols */}
          <div className="xl:col-span-5 space-y-4">
            <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                <PenLine className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Generated Review Notes (WP-03)</span>
              </div>
              {s.wp03FlawsClicked.length === 0 ? (
                <p className="text-xs text-slate-500 leading-relaxed">
                  Click the unsupported judgment conclusion and Management Representation evidence line on WP-03.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {SA230_WP03_FLAWS.filter((f) =>
                    s.wp03FlawsClicked.includes(f.id as Sa230Wp03FlawId)
                  ).map((flaw) => (
                    <div
                      key={flaw.id}
                      className="p-3 rounded border border-red-200 bg-red-50/50 space-y-1 text-xs"
                    >
                      <div className="font-mono text-[10px] font-semibold text-[#B91C1C]">
                        {flaw.saRef} · {flaw.redPenNum}
                      </div>
                      <div className="font-semibold text-[#0F172A]">{flaw.title}</div>
                      <p className="text-slate-700 leading-snug">{flaw.explanation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-3">
              <div className="text-xs font-semibold text-[#0F2942]">
                Select Senior Review Note for Arjun (WP-03)
              </div>
              <div className="space-y-2 text-xs">
                {(
                  [
                    {
                      id: 'proper',
                      label:
                        '“We need a formal judgment memo documenting our Ind AS 37 rationale: why did we accept ₹1.2 Cr when the lawyer initially said ‘possible’? Attach the external lawyer’s updated confirmation letter and management’s calculation — a Management Representation is never a substitute for audit evidence.”',
                    },
                    {
                      id: 'accept-mgmt-rep',
                      label:
                        '“Since Engagement Partner Meera already dated the top block and management gave a representation letter, no further memo is required.”',
                    },
                    {
                      id: 'skip-memo',
                      label:
                        '“Just note ‘discussed orally with counsel’ — verbal discussions don’t need written rationale.”',
                    },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded border cursor-pointer transition-colors ${
                      s.wp03ReviewNoteSelected === opt.id
                        ? 'border-[#0F2942] bg-white'
                        : 'border-slate-200 bg-white/70 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="wp03-note"
                      checked={s.wp03ReviewNoteSelected === opt.id}
                      onChange={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          sa230: { ...prev.sa230, wp03ReviewNoteSelected: opt.id },
                        }))
                      }
                      className="mt-0.5"
                    />
                    <span className="text-slate-700 leading-snug">{opt.label}</span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                disabled={!s.wp03ReviewNoteSelected}
                onClick={handleIssueWp03Note}
                className="w-full py-2 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-300 cursor-pointer"
              >
                {wp03CleanDone
                  ? 'WP-03 Review Note Issued ✓ (Update if Needed)'
                  : 'Issue Review Note on WP-03'}
              </button>
              {wp03CleanDone && (
                <button
                  type="button"
                  onClick={() => setStage('assembly')}
                  className="w-full py-2 px-3 text-xs font-semibold rounded border border-[#047857] text-[#047857] bg-white hover:bg-emerald-50 cursor-pointer"
                >
                  Next: 60-Day Assembly &amp; Modification Mini-Game →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 4: 60-DAY ASSEMBLY & MODIFICATION MINI-GAME (SA 230 ¶14–16) ================= */}
      {stage === 'assembly' && (
        <div className="space-y-4">
          {/* Urgent June 20 Email from Engagement Partner Meera */}
          <div className="p-4 rounded-md border border-red-200 bg-red-50/50 space-y-2.5">
            <div className="flex items-start gap-3">
              <CharacterAvatar
                characterId="meera-eqcr"
                displayName="Engagement Partner Meera Deshmukh"
                size="sm"
                tone="crimson"
              />
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#991B1B]">
                    URGENT EMAIL FROM ENGAGEMENT PARTNER MEERA (EQCR) · JUNE 20
                  </span>
                  <span className="font-mono text-[11px] text-[#991B1B] tabular-nums">
                    Report Signed: May 15 · 60-Day Window Closes: July 14 (24 days left)
                  </span>
                </div>
                <p className="text-sm text-[#0F172A] leading-relaxed">
                  “The audit report was signed on May 15. It is now June 20 and our 60-day file assembly window (SA 230 ¶14) is closing. I noticed Arjun <strong>deleted the Bin 14 whiteout photo</strong> because the client complained. Did you authorize this?!”
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Left 6 cols: Final Audit File Assembly Drawer */}
            <div className="xl:col-span-6 border border-slate-200 rounded-md bg-white p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-mono font-semibold text-[#0F2942]">
                  FINAL AUDIT FILE BINDER (SA 230 ¶14 ASSEMBLY)
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  Window: 60 Days
                </span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  {
                    name: 'WP01_Debtors_Revised_With_Alt_Procedures.pdf',
                    status: 'Intact · Verified',
                  },
                  {
                    name: 'WP02_Inventory_Count_Variances_Signed.pdf',
                    status: 'Intact · Verified',
                  },
                  {
                    name: 'WP03_IndAS37_Judgment_Memo_&_Lawyer_Letter.pdf',
                    status: 'Intact · Verified',
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-2"
                  >
                    <span className="font-mono text-slate-700 truncate">
                      {item.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#047857] font-semibold whitespace-nowrap">
                      ✓ {item.status}
                    </span>
                  </div>
                ))}

                {/* Deleted / Restored Bin 14 Photo Row */}
                <div
                  className={`p-3 rounded border space-y-2 ${
                    s.bin14PhotoRestored
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : 'border-red-300 bg-red-50/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#0F172A] flex items-center gap-1.5">
                      {s.bin14PhotoRestored ? (
                        <CheckCircle2
                          className="w-4 h-4 text-[#047857] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Trash2
                          className="w-4 h-4 text-[#B91C1C] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={
                          s.bin14PhotoRestored ? '' : 'line-through text-[#991B1B]'
                        }
                      >
                        Bin14_Whiteout_Photo.jpg
                      </span>
                    </span>
                    <span
                      className={`font-mono text-[10px] font-semibold ${
                        s.bin14PhotoRestored ? 'text-[#047857]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {s.bin14PhotoRestored
                        ? 'RESTORED · JUNE 20'
                        : 'DELETED BY ARJUN (JUNE 19)'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {s.bin14PhotoRestored
                      ? 'Original whiteout photo restored to the permanent audit file. SA 230 ¶16 permits additions only — never deletion after the audit report date.'
                      : 'Log entry: “Deleted on June 19 by A. Nair after client controller complained about whiteout evidence.” SA 230 ¶16 strictly prohibits deleting documentation after the report date!'}
                  </p>

                  {!s.bin14PhotoRestored && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleRestoreBin14}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
                      >
                        <ArchiveRestore className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Restore Deleted Photo (SA 230 ¶16)</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleLeaveDeletedTrap}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-red-300 text-[#991B1B] bg-white hover:bg-red-50 cursor-pointer"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Leave Deleted (Appease Client)</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {s.leftDeletedTrap && (
                <div className="p-3 rounded border border-red-300 bg-red-50 text-xs text-[#991B1B] flex items-start gap-2">
                  <AlertTriangle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>AUDIT FAILURE TRIGGERED (SA 230 ¶16):</strong> Deleting audit evidence after the report date is illegal file modification. Restore <code>Bin14_Whiteout_Photo.jpg</code> and log a Modification Memo now!
                  </span>
                </div>
              )}
            </div>

            {/* Right 6 cols: SA 230 ¶16 Modification Memo Composer */}
            <div className="xl:col-span-6 border border-slate-200 rounded-md bg-[#F8FAFC] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-semibold text-[#0F2942] inline-flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
                  <span>SA 230 ¶16 Modification Memo (Additions Only)</span>
                </div>
                <button
                  type="button"
                  disabled={!s.bin14PhotoRestored}
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa230: {
                        ...prev.sa230,
                        modificationMemoText: STANDARD_MOD_MEMO,
                      },
                    }))
                  }
                  className="text-[11px] font-semibold text-[#0F766E] hover:underline disabled:text-slate-400 cursor-pointer"
                >
                  Insert Standard ¶16 Memo
                </button>
              </div>

              <textarea
                rows={5}
                disabled={!s.bin14PhotoRestored}
                value={s.modificationMemoText}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa230: {
                      ...prev.sa230,
                      modificationMemoText: e.target.value,
                    },
                  }))
                }
                placeholder={
                  s.bin14PhotoRestored
                    ? 'Added on June 20: Original Bin 14 photo restored. Client requested deletion, but SA 230 ¶16 prohibits deletion of documentation after the report date...'
                    : 'Restore Bin14_Whiteout_Photo.jpg on the left first to unlock the SA 230 ¶16 Modification Memo...'
                }
                className="w-full p-2.5 text-xs bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0F2942] disabled:bg-slate-100"
              />

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono">
                <span className={memoHasDate ? 'text-[#047857] font-semibold' : 'text-slate-400'}>
                  {memoHasDate ? '✓' : '○'} Date (June 20)
                </span>
                <span className={memoHasReason ? 'text-[#047857] font-semibold' : 'text-slate-400'}>
                  {memoHasReason ? '✓' : '○'} Client Request / Restored
                </span>
                <span className={memoHasSa230Rule ? 'text-[#047857] font-semibold' : 'text-slate-400'}>
                  {memoHasSa230Rule ? '✓' : '○'} SA 230 ¶16 No-Deletion Rule
                </span>
              </div>

              <button
                type="button"
                disabled={!s.bin14PhotoRestored || !memoSubstanceValid}
                onClick={handleSaveModMemo}
                className="w-full py-2 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-300 cursor-pointer"
              >
                {s.modificationMemoAdded
                  ? 'Modification Memo Filed & Assembly Locked ✓'
                  : 'File Modification Memo & Lock Assembly'}
              </button>
            </div>
          </div>

          {/* Final Pack Generation & Team Query Actions */}
          <div className="p-4 rounded-md border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs">
              <div className="font-semibold text-[#0F2942] flex items-center gap-1.5">
                <FileWarning className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>Finalize WP-REV Evidence &amp; Communicate via Query Bar</span>
              </div>
              <p className="text-slate-600">
                Dispatch your Review Notes to Arjun, confirm restoration with Engagement Partner Meera (EQCR), and attach the Review Summary PDF before submitting WP-REV.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar('Arjun Nair (Audit Associate)', 'q-sa230-arjun-review')
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-white text-[#0F2942] hover:bg-slate-50 cursor-pointer"
              >
                <Send className="w-3 h-3" aria-hidden="true" />
                <span>Query Arjun {s.arjunQueried ? '✓' : ''}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar('Engagement Partner Meera Deshmukh (EQCR)', 'q-sa230-meera-assembly')
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 bg-white text-[#0F2942] hover:bg-slate-50 cursor-pointer"
              >
                <Send className="w-3 h-3" aria-hidden="true" />
                <span>Notify Engagement Partner Meera {s.meeraNotified ? '✓' : ''}</span>
              </button>
              <button
                type="button"
                disabled={!allThreeReviewed || !assemblyComplete}
                onClick={handleGenerateReviewPack}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] disabled:bg-slate-300 cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {s.reviewPackGenerated
                    ? 'Review Summary Attached ✓'
                    : 'Generate & Attach Review Summary PDF'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
