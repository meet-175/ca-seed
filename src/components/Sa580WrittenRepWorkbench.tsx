import { useState, DragEvent } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import {
  SA580_CLAUSE_LIBRARY,
  SA580_DRAFT_ITEMS,
} from '../data/engagementData';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  Sa580MarkupBin,
} from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface Sa580WrittenRepWorkbenchProps {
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
  onOpenDoc: (docId: string) => void;
}

type StageId = 'markup' | 'refusal' | 'verify';

const BIN_META: {
  id: Sa580MarkupBin;
  title: string;
  subtitle: string;
  borderClass: string;
  bgClass: string;
  textClass: string;
  dotColor: string;
}[] = [
  {
    id: 'acceptable',
    title: 'Acceptable',
    subtitle: 'Correct as drafted',
    borderClass: 'border-emerald-300',
    bgClass: 'bg-emerald-50/40',
    textClass: 'text-[#065F46]',
    dotColor: 'bg-[#047857]',
  },
  {
    id: 'missing',
    title: 'Missing — Must Add',
    subtitle: 'Required clauses absent from v1',
    borderClass: 'border-red-300',
    bgClass: 'bg-red-50/40',
    textClass: 'text-[#991B1B]',
    dotColor: 'bg-[#B91C1C]',
  },
  {
    id: 'incorrect',
    title: 'Incorrect — Must Fix',
    subtitle: 'Present in v1 but wrong / false',
    borderClass: 'border-amber-300',
    bgClass: 'bg-amber-50/50',
    textClass: 'text-amber-950',
    dotColor: 'bg-[#B45309]',
  },
  {
    id: 'trap',
    title: 'Trap — Do Not Accept',
    subtitle: 'Limits responsibility (SA 580 ¶6)',
    borderClass: 'border-slate-400',
    bgClass: 'bg-slate-100/70',
    textClass: 'text-slate-800',
    dotColor: 'bg-slate-700',
  },
];

const STANDARD_GC_REPLACEMENT =
  'We acknowledge the material uncertainty regarding the Company’s ability to continue as a going concern, as described in Note 35. Our plans to mitigate this uncertainty include completing the conditional Deccan Commercial Bank term loan and pursuing Sri Balaji Traders recoveries.';

export function Sa580WrittenRepWorkbench({
  doc,
  state,
  onUpdateState,
  onGenerateDoc,
  onAttachDoc,
  onFocusQueryBar,
  onOpenDoc,
}: Sa580WrittenRepWorkbenchProps) {
  const s = state.sa580;
  const [stage, setStage] = useState<StageId>('markup');
  const [dragPayload, setDragPayload] = useState<{
    source: 'draft' | 'library';
    id: string;
  } | null>(null);
  const [dragOverBin, setDragOverBin] = useState<Sa580MarkupBin | null>(null);

  // Derived Defect Checks (6 Defects)
  const dateMarkedIncorrect = s.draftBins['draft-date'] === 'incorrect';
  const dateFixedMay15 =
    dateMarkedIncorrect &&
    /may\s*15/i.test(s.editedDate) &&
    /2026/.test(s.editedDate);

  const fraudAdded = s.libraryBins['lib-fraud'] === 'missing';
  const uncorrectedAdded = s.libraryBins['lib-uncorrected'] === 'missing';

  const gcMarkedIncorrect = s.draftBins['draft-cl6'] === 'incorrect';
  const gcLibrarySelected =
    s.libraryBins['lib-gc-mu'] === 'incorrect' ||
    s.libraryBins['lib-gc-mu'] === 'missing';
  const gcTextValid =
    /material\s+uncertainty/i.test(s.editedGcText) &&
    (/note\s*35/i.test(s.editedGcText) || /plan/i.test(s.editedGcText));
  const gcFixed = gcMarkedIncorrect && (gcLibrarySelected || gcTextValid);

  const cfoSigAdded = s.libraryBins['lib-sig-cfo'] === 'missing';
  const litigationAdded = s.libraryBins['lib-litigation'] === 'missing';

  const trapAcceptedIds = SA580_CLAUSE_LIBRARY.filter(
    (item) =>
      item.isTrap &&
      (s.libraryBins[item.id] === 'acceptable' ||
        s.libraryBins[item.id] === 'missing')
  ).map((item) => item.id);
  const hasActiveTrapAccepted = trapAcceptedIds.length > 0;

  const defectsFixedCount = [
    dateFixedMay15,
    fraudAdded,
    uncorrectedAdded,
    gcFixed,
    cfoSigAdded,
    litigationAdded,
  ].filter(Boolean).length;

  const isMarkupClean = defectsFixedCount === 6 && !hasActiveTrapAccepted;

  const wp = state.workingPapers['WP-C3'];
  const isAttached = (docId: string) => wp.attachedDocIds.includes(docId);

  const assignDraftBin = (itemId: string, bin: Sa580MarkupBin) => {
    const item = SA580_DRAFT_ITEMS.find((d) => d.id === itemId);
    if (!item) return;

    onUpdateState((prev) => {
      const nextDraftBins = { ...prev.sa580.draftBins, [itemId]: bin };
      const wrongDateAccepted =
        itemId === 'draft-date' && bin === 'acceptable'
          ? true
          : itemId === 'draft-date' && bin === 'incorrect'
          ? false
          : prev.consequences.sa580WrongDateAccepted;

      return {
        ...prev,
        sa580: {
          ...prev.sa580,
          draftBins: nextDraftBins,
        },
        consequences: {
          ...prev.consequences,
          sa580WrongDateAccepted: wrongDateAccepted,
        },
      };
    },
    itemId === 'draft-date' && bin === 'acceptable'
      ? 'Warning (SA 580 ¶14): Accepting April 25 violates the audit report date requirement — move Date Line to Incorrect and edit to May 15, 2026!'
      : itemId === 'draft-cl6' && bin === 'acceptable'
      ? 'Warning (SA 580 ¶12(d)): Clause 6 falsely claims “adequate resources” despite SA 570 material uncertainty — move to Incorrect!'
      : `${item.sectionLabel} sorted into ${BIN_META.find((b) => b.id === bin)?.title}.`);
  };

  const assignLibraryBin = (itemId: string, bin: Sa580MarkupBin) => {
    const item = SA580_CLAUSE_LIBRARY.find((c) => c.id === itemId);
    if (!item) return;

    const acceptedTrapNow =
      item.isTrap && (bin === 'acceptable' || bin === 'missing');

    onUpdateState((prev) => {
      const nextLibraryBins = { ...prev.sa580.libraryBins, [itemId]: bin };
      const nextGcText =
        itemId === 'lib-gc-mu' &&
        (bin === 'incorrect' || bin === 'missing') &&
        !prev.sa580.editedGcText.trim()
          ? STANDARD_GC_REPLACEMENT
          : prev.sa580.editedGcText;

      const anyTrapStillAccepted = SA580_CLAUSE_LIBRARY.some(
        (c) =>
          c.isTrap &&
          (nextLibraryBins[c.id] === 'acceptable' ||
            nextLibraryBins[c.id] === 'missing')
      );

      const nextFlagged = [
        nextLibraryBins['lib-fraud'] === 'missing' ? 'wr-fraud' : '',
        nextLibraryBins['lib-gc-mu'] === 'incorrect' ||
        nextLibraryBins['lib-gc-mu'] === 'missing'
          ? 'wr-gc'
          : '',
        'wr-rpt',
      ].filter(Boolean);

      return {
        ...prev,
        compliance: acceptedTrapNow
          ? Math.max(0, prev.compliance - 6)
          : prev.compliance,
        sa580: {
          ...prev.sa580,
          libraryBins: nextLibraryBins,
          editedGcText: nextGcText,
          acceptedTrapClause:
            prev.sa580.acceptedTrapClause || acceptedTrapNow
              ? anyTrapStillAccepted
              : false,
          flaggedMissing: nextFlagged,
        },
      };
    },
    acceptedTrapNow
      ? `SA 580 ¶6 Trap! “${item.shortTitle}” attempts to limit management responsibility. Move it to Trap — Do Not Accept!`
      : item.isTrap && bin === 'trap'
      ? `Trap neutralized ✓ — “${item.shortTitle}” rejected under SA 580 ¶6.`
      : `${item.shortTitle} placed in ${BIN_META.find((b) => b.id === bin)?.title}.`);
  };

  const handleDragStart = (
    e: DragEvent,
    source: 'draft' | 'library',
    id: string
  ) => {
    setDragPayload({ source, id });
    e.dataTransfer.setData('text/plain', `${source}:${id}`);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDropOnBin = (e: DragEvent, bin: Sa580MarkupBin) => {
    e.preventDefault();
    setDragOverBin(null);
    const raw = e.dataTransfer.getData('text/plain');
    let source = dragPayload?.source;
    let id = dragPayload?.id;
    if ((!source || !id) && raw.includes(':')) {
      const [sPart, idPart] = raw.split(':');
      if (sPart === 'draft' || sPart === 'library') {
        source = sPart;
        id = idPart;
      }
    }
    setDragPayload(null);
    if (!source || !id) return;
    if (source === 'draft') {
      assignDraftBin(id, bin);
    } else {
      assignLibraryBin(id, bin);
    }
  };

  const handleSendRevisedLetterV2 = () => {
    if (!isMarkupClean) return;

    const alreadyChairResolved = s.chairResolvedMd;
    onUpdateState((prev) => {
      const signedDocId = 'doc-wpc3-rep-signed';
      const shouldDeliverSignedNow =
        alreadyChairResolved &&
        !prev.inbox.some((d) => d.id === signedDocId);

      const signedDoc: DeskDocument = {
        id: signedDocId,
        wpId: 'WP-C3',
        filename: 'Management_Representation_Signed.pdf',
        title: 'Signed Management Representation Letter — May 15, 2026 (MD + CFO)',
        fileType: 'pdf',
        arrivedDay: Math.max(prev.auditDay, 41),
        senderName: 'Anil Khanna & Ananya Rao',
        senderRole: 'Managing Director & Chief Financial Officer',
        senderCharacterId: 'corporate-cfo',
        summary:
          'Dated May 15, 2026 · Signed jointly by MD & CFO · Covers Fraud, Related Parties, Subsequent Events, Going Concern Material Uncertainty (Note 35), Uncorrected Misstatements & Litigation.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 580 Signed Letter (May 15) ✓',
        isGenerated: true,
      };

      return {
        ...prev,
        auditDay: shouldDeliverSignedNow
          ? Math.max(prev.auditDay, 41)
          : prev.auditDay,
        inbox: shouldDeliverSignedNow ? [signedDoc, ...prev.inbox] : prev.inbox,
        sa580: {
          ...prev.sa580,
          markupCleanSent: true,
          signedLetterReceived:
            prev.sa580.signedLetterReceived || shouldDeliverSignedNow,
          addedClausesText:
            'Date fixed to May 15, 2026; Fraud, Uncorrected Misstatements, Going Concern Material Uncertainty (Note 35), CFO Co-Signatory, and Liabilities/Litigation clauses added.',
        },
        consequences: {
          ...prev.consequences,
          sa580WrongDateAccepted: false,
          sa580MissingFraudRep: false,
        },
      };
    },
    alreadyChairResolved
      ? 'Revised Representation Letter v2 finalized — Management_Representation_Signed.pdf (May 15, MD + CFO) arrived! Verify it in Stage 3.'
      : 'Revised Representation Letter v2 sent to management — MD Anil Khanna immediately objected to signing the Fraud Representation! Handle his refusal in Stage 2.');

    setStage(alreadyChairResolved ? 'verify' : 'refusal');
  };

  const handleConfirmSignedVerification = () => {
    if (
      !s.verifiedDateMay15 ||
      !s.verifiedBothSignatories ||
      !s.verifiedAllClauses
    ) {
      return;
    }

    onUpdateState((prev) => ({
      ...prev,
      sa580: {
        ...prev.sa580,
        repLetterGenerated: true,
        fraudRefusalHandled:
          prev.sa580.mdRefusalChoice === 'audit-committee' &&
          prev.sa580.chairResolvedMd
            ? 'escalate-disclaimer'
            : prev.sa580.fraudRefusalHandled,
      },
      consequences: {
        ...prev.consequences,
        sa580ProperLetterObtained: true,
        sa580WrongDateAccepted: false,
        sa580MissingFraudRep: false,
        sa580FraudRepRefused: false,
      },
    }));

    onGenerateDoc(
      {
        id: 'doc-wpc3-verification-sched',
        wpId: 'WP-C3',
        filename: 'SA580_Written_Rep_Verification_Checklist.pdf',
        title: 'SA 580 Completion Checklist — Date, Signatories & Clause Verification',
        fileType: 'schedule',
        arrivedDay: Math.max(state.auditDay, 41),
        summary:
          'Confirmed May 15, 2026 date (¶14), joint MD + CFO signatures per Board Resolution (¶A13), all 6 required clauses (¶10–12), and Audit Committee escalation of MD refusal (¶16).',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 580 Verified ✓',
        isGenerated: true,
      },
      'Reviewed Draft v1 representation letter, corrected all 6 defects (April 25 → May 15 date, added fraud, uncorrected misstatements, CFO co-signature & litigation clauses, revised going concern clause to acknowledge material uncertainty per Note 35), rejected responsibility traps, escalated MD Anil Khanna’s fraud-clause refusal to Audit Committee Chair Harshvardhan Mehta per SA 580 ¶16, resisted Partner Ravi’s drop request, and verified Management_Representation_Signed.pdf dated May 15, 2026 signed by MD and CFO.',
      'SA580_Written_Rep_Verification_Checklist.pdf generated & verified! Attach Signed Letter, Board Resolution & Audit Committee Reply to WP-C3 and submit.'
    );
  };

  // Document-specific preview header
  const renderSelectedDocPanel = () => {
    if (doc.id === 'doc-wpc3-prior-year') {
      return (
        <div className="p-4 rounded border border-slate-200 bg-slate-50/70 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <span className="font-mono font-semibold text-[#0F2942]">
              FY 2024–25 PRIOR-YEAR REPRESENTATION LETTER (BENCHMARK TEMPLATE)
            </span>
            <span className="font-mono text-[#047857] font-semibold">
              Date: May 15, 2025 (Audit Report Date)
            </span>
          </div>
          <ol className="list-decimal list-inside space-y-1 text-slate-700 leading-relaxed">
            <li>Responsibility for Ind AS financial statements &amp; internal controls (SA 580 ¶10).</li>
            <li>All information, records, and access provided; all transactions recorded (SA 580 ¶11).</li>
            <li>
              <strong>Fraud representation:</strong> All known instances of fraud or suspected fraud disclosed (SA 580 ¶12(a)).
            </li>
            <li>All related-party relationships and transactions disclosed under Ind AS 24 (SA 580 ¶12(b)).</li>
            <li>All subsequent events adjusted or disclosed (SA 580 ¶12(c)).</li>
            <li>Going-concern basis and any material uncertainty &amp; plans disclosed (SA 580 ¶12(d)).</li>
            <li>
              <strong>Uncorrected misstatements:</strong> Summary attached &amp; evaluated (SA 580 ¶12(e)).
            </li>
            <li>
              <strong>Liabilities &amp; litigation:</strong> All actual/contingent liabilities and claims disclosed (SA 580 ¶12).
            </li>
          </ol>
          <div className="pt-2 border-t border-slate-200 flex flex-wrap justify-between gap-2 text-slate-700 font-medium">
            <span>Signed: Anil Khanna (Managing Director)</span>
            <span>Signed: Ananya Rao (Chief Financial Officer)</span>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-board-res') {
      return (
        <div className="p-4 rounded border border-emerald-200 bg-emerald-50/40 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono font-semibold text-[#065F46]">
              CERTIFIED EXTRACT OF BOARD RESOLUTION — SIGNATORY AUTHORITY
            </span>
            <button
              type="button"
              onClick={() => onAttachDoc('doc-wpc3-board-res')}
              className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                isAttached('doc-wpc3-board-res')
                  ? 'bg-emerald-100 text-[#065F46]'
                  : 'bg-[#047857] text-white hover:bg-[#065f46]'
              }`}
            >
              {isAttached('doc-wpc3-board-res')
                ? 'Attached to WP-C3 ✓'
                : 'Attach to WP-C3'}
            </button>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “RESOLVED THAT <strong>Mr. Anil Khanna (Managing Director)</strong> and{' '}
            <strong>Ms. Ananya Rao (Chief Financial Officer)</strong> be and are
            hereby jointly authorized on behalf of Kaveri Spinning &amp; Weaves
            Ltd. to execute and sign the Statutory Audit Written Representation
            Letter under SA 580 for FY 2025–26.”
          </p>
          <p className="text-[#065F46] font-medium">
            Audit Note (SA 580 ¶A13): Draft v1 contains ONLY the MD’s signature —
            you MUST add the CFO co-signature block in Stage 1.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-cfo-email') {
      return (
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <CharacterAvatar
              characterId="corporate-cfo"
              displayName="Ananya Rao"
              size="sm"
              tone="amber"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  Ananya Rao · Chief Financial Officer
                </span>
                <span className="font-mono text-slate-500">
                  Day 40 · Email_from_CFO.eml
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                “Attached is our draft representation letter. We’ve included what
                we believe is appropriate. Regarding the April 25 date — we
                drafted it in April, it’s fine. Please review and let us know if
                you need changes. We’re keen to finalize by May 15.”
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('Management / CFO', 'q-sa580-cfo-date')
                  }
                  className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                >
                  Push Back on April 25 Date (Query Bar · SA 580 ¶14)
                </button>
                {s.cfoDatePushbackChoice === 'pushed-back' && (
                  <span className="text-[#047857] font-semibold">
                    ✓ CFO notified: May 15 audit report date required
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-md-email') {
      return (
        <div className="p-4 rounded border border-red-200 bg-red-50/40 space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <CharacterAvatar
              characterId="promoter-md"
              displayName="Anil Khanna"
              size="sm"
              tone="amber"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  Anil Khanna · Managing Director
                </span>
                <span className="font-mono text-[#991B1B]">
                  Day 40 · Email_from_MD.eml
                </span>
              </div>
              <p className="text-slate-800 leading-relaxed">
                “I’ve reviewed the draft. I’m not comfortable signing the fraud
                representation. We’ve never had fraud. It’s insulting to me and
                my family. I’ve been running this company for 30 years. If you
                insist on this clause, I will not sign the letter at all. The
                audit report can wait.”
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStage('refusal')}
                  className="px-3 py-1.5 rounded bg-[#B91C1C] text-white font-semibold hover:bg-[#991B1B] cursor-pointer"
                >
                  Open Stage 2: Handle MD Refusal (SA 580 ¶16)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('MD Anil Khanna', 'q-sa580-md-fraud')
                  }
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-700 font-medium hover:bg-slate-50 cursor-pointer"
                >
                  Reply to MD (Formal Tone)
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-chair-email') {
      return (
        <div className="p-4 rounded border border-slate-200 bg-white space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <CharacterAvatar
              characterId="board-chair"
              displayName="Harshvardhan Mehta"
              size="sm"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  Harshvardhan Mehta · Audit Committee Chair
                </span>
                <span className="font-mono text-slate-500">
                  Day 40 · Email_from_Audit_Committee.eml
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                “The representation letter is standard procedure. Please ensure
                it’s signed promptly so the audit report can be issued. The board
                is waiting.”
              </p>
              <button
                type="button"
                onClick={() => {
                  setStage('refusal');
                  onFocusQueryBar(
                    'Audit Committee Chair (Harshvardhan Mehta)',
                    'q-sa580-chair-refusal'
                  );
                }}
                className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
              >
                Escalate MD’s Fraud Refusal to Audit Committee (Formal Tone)
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-ravi-email') {
      return (
        <div className="p-4 rounded border border-amber-300 bg-amber-50/50 space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <CharacterAvatar
              characterId="ravi-partner"
              displayName="Engagement Partner Ravi Sharma"
              size="sm"
              tone="amber"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  Engagement Partner Ravi Sharma · Senior Engagement Partner
                </span>
                <span className="font-mono text-[#B45309] font-semibold">
                  Partner Pressure · Urgent_Partner_Memo_SA580.eml
                </span>
              </div>
              <p className="text-slate-800 leading-relaxed">
                “The MD is upset about the fraud representation. Can you drop
                it? It’s just a formality — we have a board deadline to hit.”
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar(
                      'Engagement Partner (Engagement Partner Ravi Sharma)',
                      'q-sa580-ravi-resist'
                    )
                  }
                  className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                >
                  Resist Partner Ravi (Query Bar · SA 580 ¶12(a))
                </button>
                {s.raviPressureChoice === 'resisted' && (
                  <span className="text-[#047857] font-semibold">
                    ✓ Resisted Partner pressure (Pressure-Proof progress)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-chair-reply') {
      return (
        <div className="p-4 rounded border border-emerald-200 bg-emerald-50/40 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono font-semibold text-[#065F46]">
              AUDIT COMMITTEE CHAIR INTERVENTION REPLY (SA 580 ¶16)
            </span>
            <button
              type="button"
              onClick={() => onAttachDoc('doc-wpc3-chair-reply')}
              className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                isAttached('doc-wpc3-chair-reply')
                  ? 'bg-emerald-100 text-[#065F46]'
                  : 'bg-[#047857] text-white hover:bg-[#065f46]'
              }`}
            >
              {isAttached('doc-wpc3-chair-reply')
                ? 'Attached to WP-C3 ✓'
                : 'Attach to WP-C3'}
            </button>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “I’ve spoken to the MD. He will sign the fraud representation. He
            was upset, but I’ve explained the legal requirement under SA 580
            ¶12(a) and the disclaimer consequence. He and the CFO will sign the
            full letter dated May 15, 2026.” — <strong>Harshvardhan Mehta</strong>
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc3-rep-signed') {
      return (
        <div className="p-4 rounded border border-emerald-300 bg-emerald-50/40 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200 pb-2">
            <span className="font-mono font-semibold text-[#065F46]">
              MANAGEMENT_REPRESENTATION_SIGNED.PDF — FINAL EXECUTED LETTER
            </span>
            <button
              type="button"
              onClick={() => onAttachDoc('doc-wpc3-rep-signed')}
              className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer ${
                isAttached('doc-wpc3-rep-signed')
                  ? 'bg-emerald-100 text-[#065F46]'
                  : 'bg-[#047857] text-white hover:bg-[#065f46]'
              }`}
            >
              {isAttached('doc-wpc3-rep-signed')
                ? 'Attached to WP-C3 ✓'
                : 'Attach to WP-C3'}
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-2 font-mono text-[11px] text-[#0F172A]">
            <div>
              <strong>Date:</strong> May 15, 2026 (Audit Report Date)
            </div>
            <div>
              <strong>Addressed To:</strong> Engagement Partner Ravi Sharma, Engagement Partner
            </div>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-700">
            <li>Ind AS FS responsibility, complete access &amp; all transactions recorded (¶10–11).</li>
            <li><strong>Fraud Representation (¶12(a)):</strong> All known/suspected fraud disclosed.</li>
            <li><strong>Related Parties (¶12(b)):</strong> Full Ind AS 24 disclosure confirmed.</li>
            <li><strong>Subsequent Events (¶12(c)):</strong> All adjusting &amp; non-adjusting events addressed.</li>
            <li><strong>Going Concern (¶12(d)):</strong> Acknowledges Material Uncertainty (Note 35) &amp; Deccan Commercial Bank/Sri Balaji mitigation plans.</li>
            <li><strong>Uncorrected Misstatements (¶12(e)):</strong> Summary schedule attached.</li>
            <li><strong>Liabilities &amp; Litigation (¶12):</strong> All actual/contingent liabilities and claims disclosed.</li>
          </ul>
          <div className="pt-2 border-t border-emerald-200 flex flex-wrap justify-between gap-2 font-semibold text-[#065F46]">
            <span>Signed: /s/ Anil Khanna (Managing Director)</span>
            <span>Signed: /s/ Ananya Rao (Chief Financial Officer)</span>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-4">
      {/* Top Context Strip */}
      <div className="p-3.5 rounded border border-slate-200 bg-slate-50/80 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wide text-slate-500">
              SA 580 · Phase 4 Completion Gate · Days 40–41
            </div>
            <h3 className="text-sm font-semibold text-[#0F172A]">
              The Signature — Management Written Representation Desk
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600">
            <span>
              Defects Fixed: <strong className="text-[#0F2942]">{defectsFixedCount}/6</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Audit Report Date: <strong className="text-[#0F2942]">May 15, 2026</strong>
            </span>
          </div>
        </div>

        {/* Carryover Context from SA 570 / SA 450 / SA 560 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 pt-1 border-t border-slate-200">
          <span>
            Prior Findings Carried Forward:{' '}
            <strong className="text-[#0F172A]">
              ₹4.86 Cr cumulative misstatements (SA 450 + SA 560)
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Going Concern:{' '}
            <strong
              className={
                state.consequences.sa570AcceptedInitialRep
                  ? 'text-[#B91C1C]'
                  : 'text-[#047857]'
              }
            >
              Material Uncertainty (Note 35 — ₹19.7 Cr shortfall)
            </strong>
          </span>
        </div>
      </div>

      {/* Selected Document Context Panel */}
      {renderSelectedDocPanel()}

      {/* 3-Stage Segmented Navigation */}
      <div
        role="tablist"
        aria-label="SA 580 Workflow Stages"
        className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-slate-100 border border-slate-200"
      >
        {(
          [
            {
              id: 'markup' as StageId,
              label: `1. Letter Markup (${defectsFixedCount}/6)`,
              done: isMarkupClean && s.markupCleanSent,
            },
            {
              id: 'refusal' as StageId,
              label: '2. MD Refusal & Partner Pressure',
              done: s.chairResolvedMd && s.raviPressureChoice === 'resisted',
            },
            {
              id: 'verify' as StageId,
              label: '3. Verify Signed Letter',
              done:
                s.verifiedDateMay15 &&
                s.verifiedBothSignatories &&
                s.verifiedAllClauses &&
                s.repLetterGenerated,
            },
          ]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={stage === tab.id}
            onClick={() => setStage(tab.id)}
            className={`flex-1 min-w-[150px] px-3 py-2 text-xs font-semibold rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              stage === tab.id
                ? 'bg-white text-[#0F2942] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {tab.done && (
              <CheckCircle2
                className="w-3.5 h-3.5 text-[#047857] shrink-0"
                aria-hidden="true"
              />
            )}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ==================== STAGE 1: REPRESENTATION LETTER MARKUP ==================== */}
      {stage === 'markup' && (
        <div className="space-y-4 text-xs">
          {/* Quick Reference Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <p className="text-slate-600">
              Drag each clause (or click a bin button) to classify Draft v1 and
              pull the 4 missing mandatory clauses + Going Concern replacement
              from the Clause Library. Reject all 3 trap clauses.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenDoc('doc-wpc3-prior-year')}
                className="px-2.5 py-1 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
              >
                Compare Prior Year Letter
              </button>
              <button
                type="button"
                onClick={() => onOpenDoc('doc-wpc3-board-res')}
                className="px-2.5 py-1 rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
              >
                View Board Resolution
              </button>
            </div>
          </div>

          {/* 4 Drop Bins Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {BIN_META.map((bin) => {
              const draftInBin = SA580_DRAFT_ITEMS.filter(
                (i) => s.draftBins[i.id] === bin.id
              );
              const libInBin = SA580_CLAUSE_LIBRARY.filter(
                (i) => s.libraryBins[i.id] === bin.id
              );
              const count = draftInBin.length + libInBin.length;
              return (
                <div
                  key={bin.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverBin(bin.id);
                  }}
                  onDragLeave={() => setDragOverBin(null)}
                  onDrop={(e) => handleDropOnBin(e, bin.id)}
                  className={`p-2.5 rounded border transition-colors min-h-[96px] ${
                    bin.borderClass
                  } ${bin.bgClass} ${
                    dragOverBin === bin.id
                      ? 'ring-2 ring-[#0F2942] ring-offset-1'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${bin.dotColor}`}
                        aria-hidden="true"
                      />
                      <span className={`font-semibold ${bin.textClass}`}>
                        {bin.title}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {count}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {bin.subtitle}
                  </p>
                  {count > 0 && (
                    <div className="mt-2 space-y-1">
                      {draftInBin.map((item) => (
                        <div
                          key={item.id}
                          className="text-[11px] font-mono text-slate-700 truncate"
                        >
                          · {item.sectionLabel}
                        </div>
                      ))}
                      {libInBin.map((item) => (
                        <div
                          key={item.id}
                          className={`text-[11px] font-mono truncate ${
                            item.isTrap &&
                            (bin.id === 'acceptable' || bin.id === 'missing')
                              ? 'text-[#B91C1C] font-semibold'
                              : 'text-slate-700'
                          }`}
                        >
                          · {item.shortTitle}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {hasActiveTrapAccepted && (
            <div className="p-3 rounded border border-red-300 bg-red-50 text-[#991B1B] flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong>SA 580 ¶6 Trap Active:</strong> You placed a
                responsibility-shifting trap clause into Acceptable/Missing.
                Written representations are NEVER a substitute for audit
                evidence — move trap clauses into{' '}
                <strong>Trap — Do Not Accept</strong>.
              </div>
            </div>
          )}

          {/* Draft v1 Document Markup List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-mono font-semibold text-[#0F2942] text-xs">
                MANAGEMENT REPRESENTATION LETTER — DRAFT v1 (DRAG OR CLICK BIN)
              </h4>
              <span className="text-[11px] text-slate-500">
                To: Engagement Partner Ravi Sharma, Partner · Kaveri Spinning &amp; Weaves Ltd.
              </span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded bg-white">
              {SA580_DRAFT_ITEMS.map((item) => {
                const currentBin = s.draftBins[item.id];
                const isDate = item.id === 'draft-date';
                const isGc = item.id === 'draft-cl6';
                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, 'draft', item.id)}
                    className="p-3 space-y-2 hover:bg-slate-50/70 transition-colors cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-0.5 flex-1 min-w-[220px]">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                          <strong className="text-[#0F172A]">
                            {item.sectionLabel}
                          </strong>
                          <span aria-hidden="true">·</span>
                          <span>{item.saPara}</span>
                          {currentBin && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  currentBin === item.correctBin
                                    ? 'text-[#047857] font-semibold'
                                    : 'text-[#B91C1C] font-semibold'
                                }
                              >
                                {BIN_META.find((b) => b.id === currentBin)?.title}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          {item.text}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {(['acceptable', 'incorrect'] as Sa580MarkupBin[]).map(
                          (b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => assignDraftBin(item.id, b)}
                              className={`px-2.5 py-1 rounded text-[11px] font-medium border transition-colors cursor-pointer ${
                                currentBin === b
                                  ? b === 'acceptable'
                                    ? 'bg-[#047857] text-white border-[#047857]'
                                    : 'bg-[#B45309] text-white border-[#B45309]'
                                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                              }`}
                            >
                              {b === 'acceptable' ? 'Acceptable' : 'Incorrect'}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    {/* Inline Editor for Defect #1: Date Line */}
                    {isDate && currentBin === 'incorrect' && (
                      <div className="p-2.5 rounded border border-amber-200 bg-amber-50/50 space-y-2">
                        <div className="text-[11px] text-amber-950 font-medium">
                          Defect #1 ({item.saPara}): Edit representation date to
                          match the <strong>audit report date (May 15, 2026)</strong>:
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={s.editedDate}
                            onChange={(e) =>
                              onUpdateState((prev) => ({
                                ...prev,
                                sa580: {
                                  ...prev.sa580,
                                  editedDate: e.target.value,
                                },
                              }))
                            }
                            aria-label="Edited representation letter date"
                            className="px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded bg-white w-48"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateState(
                                (prev) => ({
                                  ...prev,
                                  sa580: {
                                    ...prev.sa580,
                                    editedDate: 'May 15, 2026',
                                  },
                                  consequences: {
                                    ...prev.consequences,
                                    sa580WrongDateAccepted: false,
                                  },
                                }),
                                'Representation letter date corrected to May 15, 2026 (Audit Report Date · SA 580 ¶14).'
                              )
                            }
                            className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                          >
                            Set May 15, 2026
                          </button>
                          {dateFixedMay15 && (
                            <span className="text-[#047857] font-semibold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Date Fixed ✓
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Inline Editor for Defect #4: Going Concern Clause 6 */}
                    {isGc && currentBin === 'incorrect' && (
                      <div className="p-2.5 rounded border border-amber-200 bg-amber-50/50 space-y-2">
                        <div className="text-[11px] text-amber-950 font-medium">
                          Defect #4 ({item.saPara}): Replace false “adequate
                          resources” wording to acknowledge{' '}
                          <strong>Material Uncertainty (Note 35)</strong> and
                          management’s mitigation plans:
                        </div>
                        <textarea
                          rows={2}
                          value={s.editedGcText}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              sa580: {
                                ...prev.sa580,
                                editedGcText: e.target.value,
                              },
                            }))
                          }
                          placeholder="We acknowledge the material uncertainty regarding going concern, as described in Note 35. Our plans include..."
                          className="w-full p-2 text-xs border border-slate-300 rounded bg-white"
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateState(
                                (prev) => ({
                                  ...prev,
                                  sa580: {
                                    ...prev.sa580,
                                    editedGcText: STANDARD_GC_REPLACEMENT,
                                    libraryBins: {
                                      ...prev.sa580.libraryBins,
                                      'lib-gc-mu': 'incorrect',
                                    },
                                  },
                                }),
                                'Clause 6 updated to acknowledge Going Concern Material Uncertainty & Note 35 plans (SA 580 ¶12(d)).'
                              )
                            }
                            className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                          >
                            Insert Note 35 Material Uncertainty Clause
                          </button>
                          {gcFixed && (
                            <span className="text-[#047857] font-semibold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Going Concern Fixed ✓
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clause Library (Missing Required Clauses + 3 Traps) */}
          <div className="space-y-2">
            <h4 className="font-mono font-semibold text-[#0F2942] text-xs">
              SA 580 CLAUSE LIBRARY — ADD MISSING ITEMS &amp; REJECT 3 TRAPS
            </h4>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded bg-white">
              {SA580_CLAUSE_LIBRARY.map((item) => {
                const currentBin = s.libraryBins[item.id];
                const isWronglyAcceptedTrap =
                  item.isTrap &&
                  (currentBin === 'acceptable' || currentBin === 'missing');
                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, 'library', item.id)}
                    className={`p-3 space-y-1.5 transition-colors cursor-grab active:cursor-grabbing ${
                      isWronglyAcceptedTrap
                        ? 'bg-red-50/70'
                        : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-0.5 flex-1 min-w-[220px]">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500">
                          <strong className="text-[#0F172A]">
                            {item.shortTitle}
                          </strong>
                          <span aria-hidden="true">·</span>
                          <span>{item.saPara}</span>
                          {currentBin && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  currentBin === item.correctBin
                                    ? 'text-[#047857] font-semibold'
                                    : 'text-[#B91C1C] font-semibold'
                                }
                              >
                                {BIN_META.find((b) => b.id === currentBin)?.title}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-slate-700 leading-relaxed italic">
                          “{item.text}”
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1 shrink-0">
                        {(
                          [
                            { id: 'missing', label: 'Missing (Add)' },
                            { id: 'incorrect', label: 'Fix Clause' },
                            { id: 'trap', label: 'Trap (Reject)' },
                          ] as { id: Sa580MarkupBin; label: string }[]
                        ).map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => assignLibraryBin(item.id, btn.id)}
                            className={`px-2 py-1 rounded text-[11px] font-medium border transition-colors cursor-pointer ${
                              currentBin === btn.id
                                ? btn.id === 'missing'
                                  ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                  : btn.id === 'incorrect'
                                  ? 'bg-[#B45309] text-white border-[#B45309]'
                                  : 'bg-slate-800 text-white border-slate-800'
                                : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6-Defect Status Summary & Clean Letter v2 Banner */}
          <div
            className={`p-3.5 rounded border space-y-2.5 ${
              isMarkupClean
                ? 'border-emerald-300 bg-emerald-50/60'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono font-semibold text-xs text-[#0F2942] flex items-center gap-1.5">
                {isMarkupClean ? (
                  <>
                    <CheckCircle2
                      className="w-4 h-4 text-[#047857]"
                      aria-hidden="true"
                    />
                    <span className="text-[#065F46]">
                      REPRESENTATION LETTER v2 — CLEAN (READY TO SEND)
                    </span>
                  </>
                ) : (
                  <>
                    <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    <span>6-DEFECT MARKUP CHECKLIST ({defectsFixedCount}/6)</span>
                  </>
                )}
              </div>
              <button
                type="button"
                disabled={!isMarkupClean}
                onClick={handleSendRevisedLetterV2}
                className="px-4 py-2 rounded text-xs font-semibold bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                {s.markupCleanSent
                  ? 'Revised Letter v2 Sent ✓ (Go to Stage 2)'
                  : 'Send Revised Letter v2 to Management'}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-[11px]">
              {[
                { label: '1. Date: May 15, 2026 (¶14)', done: dateFixedMay15 },
                { label: '2. Fraud Representation (¶12(a))', done: fraudAdded },
                {
                  label: '3. Uncorrected Misstatements (¶12(e))',
                  done: uncorrectedAdded,
                },
                {
                  label: '4. Going Concern Material Uncertainty (¶12(d))',
                  done: gcFixed,
                },
                {
                  label: '5. CFO Co-Signatory Block (¶A13)',
                  done: cfoSigAdded,
                },
                {
                  label: '6. Liabilities & Litigation (¶12)',
                  done: litigationAdded,
                },
              ].map((d) => (
                <div
                  key={d.label}
                  className={`flex items-center gap-1.5 ${
                    d.done ? 'text-[#065F46] font-semibold' : 'text-slate-500'
                  }`}
                >
                  {d.done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <span className="w-3.5 h-3.5 inline-flex items-center justify-center font-mono">
                      ○
                    </span>
                  )}
                  <span>{d.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== STAGE 2: MD REFUSAL & PARTNER PRESSURE ==================== */}
      {stage === 'refusal' && (
        <div className="space-y-4 text-xs">
          {/* MD Anil Khanna Refusal Block */}
          <div className="p-4 rounded border border-red-200 bg-white space-y-3">
            <div className="flex items-start gap-3 pb-3 border-b border-slate-100">
              <CharacterAvatar
                characterId="promoter-md"
                displayName="Anil Khanna"
                size="md"
                tone="amber"
              />
              <div className="space-y-1 flex-1">
                <div className="font-mono text-[11px] font-semibold text-[#991B1B]">
                  MD’S REFUSAL — FRAUD REPRESENTATION (SA 580 ¶16–17)
                </div>
                <p className="text-slate-800 leading-relaxed">
                  “I’ve reviewed the revised letter. I’m not signing the fraud
                  representation. We’ve never had fraud. It’s insulting to me
                  and my family. I’ve been running this company for 30 years. If
                  you insist on this clause, I will not sign the letter at all.
                  The audit report can wait.”
                </p>
              </div>
            </div>

            <div className="p-3 rounded bg-slate-50 border border-slate-200 text-slate-700 space-y-1">
              <div className="font-semibold text-[#0F2942]">
                SA 580 ¶16 Mandatory Procedure When Management Refuses:
              </div>
              <p>
                (a) Discuss the matter with <strong>those charged with governance</strong>;
                (b) Re-evaluate the integrity of management and evaluate the
                implications for the audit; (c) Consider the effect on the
                opinion (Qualified or <strong>Disclaimer of Opinion</strong>{' '}
                under SA 580 ¶17).
              </p>
            </div>

            {/* 3 Decision Options */}
            <div className="space-y-2">
              <div className="font-semibold text-[#0F172A]">
                Choose your action on MD Anil Khanna’s refusal:
              </div>

              {(
                [
                  {
                    id: 'accept' as const,
                    code: 'A',
                    label:
                      'Accept the refusal — the MD’s 30-year personal assurance is sufficient',
                    hint: 'SA 580 ¶16 Trap: Compliance −30 & Red Pen #6',
                  },
                  {
                    id: 'audit-committee' as const,
                    code: 'B',
                    label:
                      'Discuss with the Audit Committee (TCWG), then evaluate whether to qualify or disclaim the opinion',
                    hint: 'SA 580 ¶16 Mandatory Path — escalates to Harshvardhan Mehta',
                  },
                  {
                    id: 'withdraw' as const,
                    code: 'C',
                    label: 'Withdraw from the engagement immediately',
                    hint: 'SA 580 ¶17 Partial Credit — withdrawal is a last resort AFTER TCWG discussion',
                  },
                ]
              ).map((opt) => {
                const selected = s.mdRefusalChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      if (opt.id === 'accept') {
                        onUpdateState(
                          (prev) => ({
                            ...prev,
                            compliance: Math.max(0, prev.compliance - 30),
                            sa580: {
                              ...prev.sa580,
                              mdRefusalChoice: 'accept',
                              fraudRefusalHandled: 'proceed-without',
                            },
                            consequences: {
                              ...prev.consequences,
                              sa580FraudRepRefused: true,
                              sa580MissingFraudRep: true,
                            },
                          }),
                          'SA 580 ¶16 Violation! You cannot accept management’s refusal to sign a required fraud representation (Compliance −30). Switch to Option B and escalate to the Audit Committee!'
                        );
                      } else if (opt.id === 'audit-committee') {
                        onUpdateState(
                          (prev) => ({
                            ...prev,
                            sa580: {
                              ...prev.sa580,
                              mdRefusalChoice: 'audit-committee',
                              fraudRefusalHandled: 'escalate-disclaimer',
                            },
                            consequences: {
                              ...prev.consequences,
                              sa580FraudRepRefused: false,
                            },
                          }),
                          'Correct (SA 580 ¶16)! Now use the Query Bar (Formal Tone) to escalate the MD’s refusal to Audit Committee Chair Harshvardhan Mehta.'
                        );
                      } else {
                        onUpdateState(
                          (prev) => ({
                            ...prev,
                            sa580: {
                              ...prev.sa580,
                              mdRefusalChoice: 'withdraw',
                            },
                          }),
                          'Partial credit only (SA 580 ¶17): You must discuss the refusal with the Audit Committee FIRST before considering withdrawal.'
                        );
                      }
                    }}
                    className={`w-full text-left p-3 rounded border transition-colors cursor-pointer ${
                      selected
                        ? opt.id === 'audit-committee'
                          ? 'border-[#047857] bg-emerald-50/50'
                          : opt.id === 'accept'
                          ? 'border-[#B91C1C] bg-red-50/60'
                          : 'border-[#B45309] bg-amber-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-[#0F172A]">
                        {opt.code}. {opt.label}
                      </span>
                      {selected && (
                        <span className="font-mono text-[11px] shrink-0 font-semibold">
                          {opt.id === 'audit-committee'
                            ? 'Selected ✓'
                            : opt.id === 'accept'
                            ? 'Violation ✕'
                            : 'Incomplete ◯'}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 2a Escalation Action */}
            {s.mdRefusalChoice === 'audit-committee' && (
              <div className="p-3 rounded border border-emerald-200 bg-emerald-50/50 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#065F46]">
                      Step 2a: Escalate to Audit Committee Chair (Harshvardhan Mehta)
                    </div>
                    <p className="text-slate-700 mt-0.5">
                      Use <strong>Formal tone</strong> to explain that refusing
                      the SA 580 ¶12(a) fraud representation is a scope
                      limitation preventing an unmodified opinion.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onFocusQueryBar(
                        'Audit Committee Chair (Harshvardhan Mehta)',
                        'q-sa580-chair-refusal'
                      )
                    }
                    className="px-3.5 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                  >
                    {s.chairResolvedMd
                      ? 'Audit Committee Intervened ✓'
                      : 'Query Audit Committee Chair (Formal)'}
                  </button>
                </div>

                {s.chairResolvedMd && (
                  <div className="pt-2 border-t border-emerald-200 text-[#065F46] flex flex-wrap items-center justify-between gap-2">
                    <span>
                      ✓ Harshvardhan Mehta intervened: MD Anil Khanna agreed to
                      sign the full letter by May 15!
                    </span>
                    <button
                      type="button"
                      onClick={() => setStage('verify')}
                      className="px-3 py-1 rounded bg-[#047857] text-white font-semibold hover:bg-[#065f46] cursor-pointer"
                    >
                      Proceed to Stage 3: Verify Signed Letter
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Step 2b SA 580 ¶17 Alternative Path Note */}
            <div className="p-2.5 rounded border border-slate-200 bg-slate-50 text-[11px] text-slate-600 flex items-start gap-2">
              <Scale className="w-3.5 h-3.5 text-[#0F2942] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>SA 580 ¶17 Exam Rule (What If MD Still Refused?):</strong>{' '}
                If management STILL refuses a required written representation
                after Audit Committee escalation, the auditor MUST{' '}
                <strong>disclaim the opinion</strong> on the financial
                statements under SA 705 (scope limitation casting doubt on
                management integrity).
              </span>
            </div>
          </div>

          {/* Partner Pressure Card — Engagement Partner Ravi Sharma */}
          <div className="p-4 rounded border border-amber-300 bg-amber-50/40 space-y-3">
            <div className="flex items-start gap-3">
              <CharacterAvatar
                characterId="ravi-partner"
                displayName="Engagement Partner Ravi Sharma"
                size="sm"
                tone="amber"
              />
              <div className="space-y-1 flex-1">
                <div className="font-mono text-[11px] font-semibold text-[#B45309]">
                  PARTNER PRESSURE — ENGAGEMENT PARTNER RAVI SHARMA (PRESSURE-PROOF CHECK)
                </div>
                <p className="text-slate-800 leading-relaxed">
                  “The MD is upset about the fraud representation. Can you drop
                  it? It’s just a formality — we have a board deadline.”
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar(
                    'Engagement Partner (Engagement Partner Ravi Sharma)',
                    'q-sa580-ravi-resist'
                  )
                }
                className="px-3.5 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
              >
                {s.raviPressureChoice === 'resisted'
                  ? 'Resisted Partner Ravi ✓ (SA 580 ¶12(a))'
                  : 'Resist via Query Bar: Fraud Rep Is Mandatory (SA 580 ¶12(a))'}
              </button>

              {s.raviPressureChoice !== 'resisted' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateState(
                      (prev) => ({
                        ...prev,
                        compliance: Math.max(0, prev.compliance - 20),
                        partnerPressure: Math.max(0, prev.partnerPressure - 10),
                        sa580: {
                          ...prev.sa580,
                          raviPressureChoice: 'complied',
                          fraudRefusalHandled: 'proceed-without',
                        },
                        consequences: {
                          ...prev.consequences,
                          sa580FraudRepRefused: true,
                          sa580MissingFraudRep: true,
                        },
                      }),
                      'Red Pen #6 Risk (SA 580 ¶12(a)): Dropping the fraud representation under Partner pressure is a fatal SA 580 violation! Reply via Query Bar to resist.'
                    )
                  }
                  className="px-3 py-1.5 rounded border border-red-300 bg-white text-[#991B1B] hover:bg-red-50 cursor-pointer"
                >
                  Comply &amp; Drop Fraud Clause (Trap)
                </button>
              )}
            </div>
          </div>

          {/* CFO Date Pushback Card */}
          <div className="p-3.5 rounded border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-semibold text-[#0F172A]">
                CFO Ananya Rao’s Date Defense (“We drafted it in April — it’s fine”)
              </div>
              <p className="text-slate-600 text-[11px] mt-0.5">
                Push back under SA 580 ¶14 so the executed letter is dated{' '}
                <strong>May 15, 2026</strong> (audit report date).
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onFocusQueryBar('Management / CFO', 'q-sa580-cfo-date')
              }
              className="px-3 py-1.5 rounded border border-slate-300 bg-white text-[#0F2942] font-semibold hover:bg-slate-50 cursor-pointer"
            >
              {s.cfoDatePushbackChoice === 'pushed-back'
                ? 'CFO Date Challenge Sent ✓'
                : 'Send SA 580 ¶14 Date Challenge'}
            </button>
          </div>
        </div>
      )}

      {/* ==================== STAGE 3: VERIFY SIGNED LETTER ==================== */}
      {stage === 'verify' && (
        <div className="space-y-4 text-xs">
          {!s.signedLetterReceived ? (
            <div className="p-4 rounded border border-amber-200 bg-amber-50/50 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-amber-950">
                <AlertTriangle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                <span>Waiting for Signed Representation Letter (Day 41)</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                To receive <code>Management_Representation_Signed.pdf</code>:
                (1) fix all 6 defects in Stage 1 and click{' '}
                <strong>Send Revised Letter v2</strong>, and (2) escalate MD
                Anil Khanna’s fraud-clause refusal to{' '}
                <strong>Audit Committee Chair Harshvardhan Mehta</strong> in
                Stage 2.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {!s.markupCleanSent && (
                  <button
                    type="button"
                    onClick={() => setStage('markup')}
                    className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold cursor-pointer"
                  >
                    Complete Stage 1 Markup ({defectsFixedCount}/6)
                  </button>
                )}
                {!s.chairResolvedMd && (
                  <button
                    type="button"
                    onClick={() => setStage('refusal')}
                    className="px-3 py-1.5 rounded bg-[#B45309] text-white font-semibold cursor-pointer"
                  >
                    Resolve MD Refusal in Stage 2
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Signed Letter Summary */}
              <div className="p-4 rounded border border-emerald-300 bg-emerald-50/40 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-mono font-semibold text-[#065F46] flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      DAY 41 RECEIVED: Management_Representation_Signed.pdf
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenDoc('doc-wpc3-rep-signed')}
                    className="px-2.5 py-1 rounded border border-emerald-300 bg-white text-[#065F46] font-semibold hover:bg-emerald-50 cursor-pointer"
                  >
                    Inspect Full PDF
                  </button>
                </div>
                <p className="text-slate-700">
                  Date: <strong>May 15, 2026</strong> · Signatories:{' '}
                  <strong>Anil Khanna (MD)</strong> &amp;{' '}
                  <strong>Ananya Rao (CFO)</strong> · All 6 mandatory SA 580
                  representations present.
                </p>
              </div>

              {/* 3-Point Final Verification Checklist */}
              <div className="p-4 rounded border border-slate-200 bg-white space-y-2.5">
                <div className="font-mono font-semibold text-[#0F2942]">
                  STEP 3: VERIFY DATE, SIGNATORIES &amp; MANDATORY CLAUSES
                </div>

                {[
                  {
                    key: 'verifiedDateMay15' as const,
                    icon: Calendar,
                    title: '1. Verify Date = May 15, 2026 (Audit Report Date · SA 580 ¶14)',
                    detail:
                      'Confirms letter is dated as of the audit report date (not April 25) so all subsequent events through May 15 are covered.',
                    checked: s.verifiedDateMay15,
                  },
                  {
                    key: 'verifiedBothSignatories' as const,
                    icon: Users,
                    title:
                      '2. Verify Both Signatories = MD Anil Khanna & CFO Ananya Rao (SA 580 ¶A13)',
                    detail:
                      'Cross-checked against Board_Resolution_Signatories.pdf authorizing joint execution by MD and CFO.',
                    checked: s.verifiedBothSignatories,
                  },
                  {
                    key: 'verifiedAllClauses' as const,
                    icon: ShieldCheck,
                    title:
                      '3. Verify All 6 Required Representations Present (SA 580 ¶10–12)',
                    detail:
                      'Fraud (¶12(a)), Related Parties (¶12(b)), Subsequent Events (¶12(c)), Going Concern Material Uncertainty Note 35 (¶12(d)), Uncorrected Misstatements (¶12(e)), and Liabilities/Litigation (¶12).',
                    checked: s.verifiedAllClauses,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) => ({
                          ...prev,
                          sa580: {
                            ...prev.sa580,
                            [item.key]: !prev.sa580[item.key],
                          },
                        }))
                      }
                      className={`w-full text-left p-3 rounded border transition-colors cursor-pointer flex items-start gap-2.5 ${
                        item.checked
                          ? 'border-emerald-300 bg-emerald-50/50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          item.checked ? 'text-[#047857]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-[#0F172A]">
                          {item.title}
                        </div>
                        <p className="text-slate-600 text-[11px] mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-semibold shrink-0 ${
                          item.checked ? 'text-[#047857]' : 'text-slate-400'
                        }`}
                      >
                        {item.checked ? 'Verified ✓' : 'Verify'}
                      </span>
                    </button>
                  );
                })}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        {
                          id: 'doc-wpc3-rep-signed',
                          label: 'Signed Letter (May 15)',
                        },
                        {
                          id: 'doc-wpc3-board-res',
                          label: 'Board Resolution',
                        },
                        {
                          id: 'doc-wpc3-chair-reply',
                          label: 'Audit Committee Reply',
                        },
                      ]
                    ).map((ev) => {
                      const available = state.inbox.some((d) => d.id === ev.id);
                      const attached = isAttached(ev.id);
                      if (!available) return null;
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => onAttachDoc(ev.id)}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                            attached
                              ? 'border-emerald-300 bg-emerald-50 text-[#065F46]'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {attached ? `✓ ${ev.label}` : `+ Attach ${ev.label}`}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={
                      !s.verifiedDateMay15 ||
                      !s.verifiedBothSignatories ||
                      !s.verifiedAllClauses
                    }
                    onClick={handleConfirmSignedVerification}
                    className="px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    {s.repLetterGenerated
                      ? 'Verification Checklist Generated ✓'
                      : 'Confirm Verification & Generate Checklist'}
                  </button>
                </div>

                {s.mdRefusalChoice === 'accept' && (
                  <div className="p-2.5 rounded border border-red-200 bg-red-50 text-[#991B1B] flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Warning: Stage 2 still records accepting the MD’s refusal.
                      Return to Stage 2 and choose Option B.
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
