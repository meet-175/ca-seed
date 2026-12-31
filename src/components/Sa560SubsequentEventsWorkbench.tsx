import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FileCheck2,
  FileSignature,
  FileText,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  SA560_DISCLOSURE_ITEMS,
  SA560_EVENTS,
  SA560_REP_CLAUSES,
} from '../data/engagementData';
import { DeskDocument, DeskGameState, QueryRecipient } from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface Sa560SubsequentEventsWorkbenchProps {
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

type StageId = 'timeline' | 'materiality' | 'disclosures' | 'rep' | 'pressure' | 'pack';
type BucketType = 'adjusting' | 'non-adjusting' | 'irrelevant';

export function Sa560SubsequentEventsWorkbench({
  doc,
  state,
  onUpdateState,
  onGenerateDoc,
  onAttachDoc,
  onFocusQueryBar,
  onOpenDoc,
}: Sa560SubsequentEventsWorkbenchProps) {
  const s = state.sa560;
  const wp = state.workingPapers['WP-C2'];
  const materialityLakhs = state.consequences.sa320MaterialityLakhs || 60;

  const [stage, setStage] = useState<StageId>('timeline');
  const [draggedEventId, setDraggedEventId] = useState<string | null>(null);
  const [activeTrapAlert, setActiveTrapAlert] = useState<string | null>(null);

  useEffect(() => {
    if (doc.id === 'doc-wpc2-rep-draft' || doc.id === 'doc-wpc2-rep-signed') {
      setStage('rep');
    } else if (
      doc.id === 'doc-wpc2-chair-email' ||
      doc.id === 'doc-wpc2-ravi-email' ||
      doc.id === 'doc-wpc2-cfo-email' ||
      doc.id === 'doc-wpc2-legal-confirm' ||
      doc.id === 'doc-wpc2-insurance-confirm'
    ) {
      setStage('pressure');
    } else if (doc.id === 'doc-wpc2-events-sched') {
      setStage('pack');
    } else if (doc.id === 'doc-wpc2-timeline') {
      setStage('timeline');
    }
  }, [doc.id]);

  // Derived progress checks
  const allClassified = SA560_EVENTS.every((ev) => Boolean(s.eventClasses[ev.id]));
  const allClassifiedCorrectly = SA560_EVENTS.every(
    (ev) => s.eventClasses[ev.id] === ev.correctClass
  );
  const stage1Done = s.timelineConfirmed && allClassifiedCorrectly;

  const allMaterialityYes = SA560_EVENTS.every(
    (ev) => s.materialityAnswers[ev.id] === 'yes'
  );
  const stage2Done = s.materialityRecorded && allMaterialityYes;

  const stage3Done =
    s.disclosuresSubmitted &&
    SA560_DISCLOSURE_ITEMS.every((d) => s.disclosuresDrafted.includes(d.id));

  const stage4Done = s.repDraftFlagged && s.repRevisedReceived;

  const stage5Done =
    s.chairPushbackChoice === 'resisted' &&
    s.raviPressureChoice === 'resisted' &&
    s.legalCounselConfirmed &&
    s.insuranceConfirmed;

  const stage6Done =
    s.aggregateQuantified &&
    s.scheduleSaved &&
    wp.attachedDocIds.includes('doc-wpc2-events-sched') &&
    wp.attachedDocIds.includes('doc-wpc2-rep-signed');

  // --- Handlers ---
  const assignEventBucket = (eventId: string, bucket: BucketType) => {
    const ev = SA560_EVENTS.find((item) => item.id === eventId);
    if (!ev) return;

    const isWrong = bucket !== ev.correctClass;
    setActiveTrapAlert(isWrong ? ev.trapFeedback[bucket] : null);

    onUpdateState(
      (prev) => {
        const nextClasses = {
          ...prev.sa560.eventClasses,
          [eventId]: bucket,
        };
        let compliance = prev.compliance;
        let skepticism = prev.skepticism;
        let judgment = prev.judgment;

        // Apply mild immediate penalty only if first time dropping into a trap bucket
        const wasSame = prev.sa560.eventClasses[eventId] === bucket;
        if (!wasSame && isWrong) {
          if (eventId === 'ev-zenith') {
            compliance = Math.max(0, compliance - 10);
          } else if (eventId === 'ev-insurance' || eventId === 'ev-dividend') {
            compliance = Math.max(0, compliance - 6);
          } else {
            judgment = Math.max(0, judgment - 4);
          }
        } else if (!wasSame && !isWrong) {
          judgment = Math.min(100, judgment + 2);
          if (eventId === 'ev-zenith') {
            skepticism = Math.min(100, skepticism + 3);
          }
        }

        return {
          ...prev,
          compliance,
          skepticism,
          judgment,
          sa560: {
            ...prev.sa560,
            eventClasses: nextClasses,
            timelineConfirmed: false,
            timelineTrapTriggered: prev.sa560.timelineTrapTriggered || isWrong,
          },
        };
      },
      isWrong
        ? ev.trapFeedback[bucket]
        : `Event #${ev.num} (${ev.shortDate}) classified as ${bucket.toUpperCase()} — ${ev.trapFeedback[bucket]}`
    );
  };

  const handleConfirmTimeline = () => {
    if (!allClassified) return;

    const wrongEvents = SA560_EVENTS.filter(
      (ev) => s.eventClasses[ev.id] !== ev.correctClass
    );
    if (wrongEvents.length > 0) {
      const firstWrong = wrongEvents[0];
      const chosen = s.eventClasses[firstWrong.id] as BucketType;
      const msg = firstWrong.trapFeedback[chosen];
      setActiveTrapAlert(msg);
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - (firstWrong.id === 'ev-zenith' ? 15 : 8)),
          sa560: {
            ...prev.sa560,
            timelineConfirmed: false,
            timelineTrapTriggered: true,
          },
        }),
        msg
      );
      return;
    }

    setActiveTrapAlert(null);
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 8),
        judgment: Math.min(100, prev.judgment + 8),
        sa560: {
          ...prev.sa560,
          timelineConfirmed: true,
        },
        consequences: {
          ...prev.consequences,
          sa560ZenithAdjusted: true,
          sa560InsuranceAdjusted: true,
          sa560LegalAdjusted: true,
        },
      }),
      'Event Timeline locked! All 6 events cleanly classified (3 Adjusting = ₹3.30 Cr; 3 Non-Adjusting = Notes 32–34). Proceed to Stage 2: Materiality.'
    );
    setStage('materiality');
  };

  const handleRecordMateriality = () => {
    const anyNo = SA560_EVENTS.some((ev) => s.materialityAnswers[ev.id] === 'no');
    const anyUnanswered = SA560_EVENTS.some((ev) => !s.materialityAnswers[ev.id]);
    if (anyUnanswered) return;

    if (anyNo) {
      const msg =
        'Red Pen #6 (◯ SA 560): You marked a subsequent event as immaterial without justification! Quantitative (58%–1,333% of ₹60L) and qualitative factors make ALL 6 events material.';
      setActiveTrapAlert(msg);
      onUpdateState(
        (prev) => ({
          ...prev,
          judgment: Math.max(0, prev.judgment - 8),
          sa560: {
            ...prev.sa560,
            materialityImmaterialTrap: true,
            materialityRecorded: false,
          },
        }),
        msg
      );
      return;
    }

    setActiveTrapAlert(null);
    onUpdateState(
      (prev) => ({
        ...prev,
        judgment: Math.min(100, prev.judgment + 6),
        sa560: {
          ...prev.sa560,
          materialityRecorded: true,
        },
      }),
      'Materiality assessment recorded! Aggregate adjusting impact = ₹3.30 crore (550% of ₹60L materiality). Proceed to Stage 3: Disclosures.'
    );
    setStage('disclosures');
  };

  const handleDraftDisclosure = (id: 'deccan' | 'dividend' | 'hdfc') => {
    onUpdateState(
      (prev) => ({
        ...prev,
        sa560: {
          ...prev.sa560,
          disclosuresDrafted: prev.sa560.disclosuresDrafted.includes(id)
            ? prev.sa560.disclosuresDrafted
            : [...prev.sa560.disclosuresDrafted, id],
        },
      }),
      `Drafted ${
        id === 'deccan'
          ? 'Note 32 (Deccan Fabrics Insolvency)'
          : id === 'dividend'
          ? 'Note 33 (₹4.20 Cr Final Dividend)'
          : 'Note 34 (Conditional ₹8.00 Cr Deccan Commercial Bank Term Loan)'
      } into the FY 2025–26 FS draft.`
    );
  };

  const handleSubmitDisclosures = () => {
    if (s.disclosuresDrafted.length < 3) {
      const msg =
        'Red Pen #3 (✕ SA 560 ¶10): Non-adjusting events that are material MUST be disclosed in the financial statements! Draft all 3 notes (Notes 32–34) before submitting.';
      setActiveTrapAlert(msg);
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa560: {
            ...prev.sa560,
            skippedDisclosureTrap: true,
          },
        }),
        msg
      );
      return;
    }

    setActiveTrapAlert(null);
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 8),
        evidenceQuality: Math.min(100, prev.evidenceQuality + 6),
        sa560: {
          ...prev.sa560,
          disclosuresSubmitted: true,
        },
        consequences: {
          ...prev.consequences,
          sa560DisclosedDeccan: true,
          sa560DisclosedDividend: true,
          sa560DisclosedHdfcLoan: true,
        },
      }),
      'FS draft updated with Notes 32, 33 & 34 (SA 560 ¶10 compliant)! Proceed to Stage 4: Written Representation.'
    );
    setStage('rep');
  };

  const handleVerifyQuantification = () => {
    const cleaned = Number(s.aggregateQuantifiedInput.replace(/[^0-9.]/g, ''));
    const isCorrect =
      (cleaned >= 3.25 && cleaned <= 3.35) ||
      (cleaned >= 325 && cleaned <= 335);

    if (!isCorrect) {
      const msg =
        'Check your adjusting events sum: Zenith Fabrics (₹1.85 Cr) + Bin 22 Insurance Rejection (₹0.35 Cr) + High Court Legal Judgment (₹1.10 Cr) = ₹3.30 crore (or 330 lakhs).';
      setActiveTrapAlert(msg);
      onUpdateState((prev) => prev, msg);
      return;
    }

    setActiveTrapAlert(null);
    onUpdateState(
      (prev) => ({
        ...prev,
        judgment: Math.min(100, prev.judgment + 5),
        sa560: {
          ...prev.sa560,
          aggregateQuantified: true,
        },
      }),
      'Aggregate adjusting impact quantified at ₹3.30 crore (550% of materiality) — total engagement misstatements with SA 450 = ₹4.86 crore (810% of materiality)!'
    );
  };

  const handleGenerateSchedule = () => {
    const scheduleDoc: DeskDocument = {
      id: 'doc-wpc2-events-sched',
      wpId: 'WP-C2',
      filename: 'Subsequent_Events_Schedule_SA560.pdf',
      title: 'SA 560 Subsequent Events Evaluation, Disclosures (Notes 32–34) & Quantification',
      fileType: 'schedule',
      arrivedDay: state.auditDay,
      summary:
        '3 Adjusting Events (₹3.30 Cr: Zenith ₹1.85 Cr, Insurance ₹35L, Legal ₹1.10 Cr) + 3 Non-Adjusting Disclosures (Notes 32–34) + Chair Pushback Resisted.',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'SA 560 Schedule ✓',
      isGenerated: true,
    };

    onUpdateState((prev) => ({
      ...prev,
      sa560: {
        ...prev.sa560,
        scheduleSaved: true,
        rejectedCfoPushback:
          prev.sa560.rejectedCfoPushback ||
          prev.sa560.chairPushbackChoice === 'resisted',
      },
    }));

    onGenerateDoc(
      scheduleDoc,
      'Identified 6 subsequent events between March 31 and May 15. Classified Adjusting (₹3.30 Cr: Zenith Fabrics ₹1.85 Cr, Bin 22 insurance rejection ₹35L, High Court legal judgment ₹1.10 Cr — 550% of materiality; combined with SA 450 ₹1.56 Cr = ₹4.86 Cr) and Non-Adjusting (Notes 32–34: Deccan insolvency, ₹4.2 Cr dividend, conditional ₹8 Cr Deccan Commercial Bank loan). Confirmed finality with Legal Counsel & Insurer, obtained revised SA 560 ¶9 written representation, and resisted Audit Committee Chair & Partner pressure.',
      'Subsequent_Events_Schedule_SA560.pdf generated! Attach it along with your signed Written Representation & source evidence to WP-C2.'
    );
  };

  // --- Contextual Inbox Document Viewer ---
  const renderContextualDocCard = () => {
    if (doc.id === 'doc-wpc2-zenith') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              NCLT Insolvency Notice — Zenith Fabrics Pvt. Ltd.
            </span>
            <span className="font-mono text-[#B91C1C] font-semibold">
              March 15, 2026 · BEFORE Year-End
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “Zenith Fabrics, a major trade debtor of Kaveri Spinning &amp; Weaves Ltd. with an outstanding ledger balance of{' '}
            <strong className="font-mono tabular-nums text-[#0F172A]">₹1,85,00,000</strong>, filed for corporate insolvency / bankruptcy on{' '}
            <strong>March 15, 2026</strong>. The company has been in severe financial distress since January 2026 with zero recoveries expected for unsecured trade creditors.”
          </p>
          <p className="text-slate-500">
            Audit Implication (SA 560 ¶3(a)): Condition existed at March 31 — mandatory ADJUSTING write-down of ₹1.85 crore.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-insurance') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              National General Insurance Co. — Claim Repudiation Letter
            </span>
            <span className="font-mono text-[#B91C1C] font-semibold">
              April 10, 2026 · Claim ₹35,00,000
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “The insurance claim submitted by Kaveri Spinning &amp; Weaves Ltd. for water-damaged specialty yarn in Warehouse{' '}
            <strong>Bin 22</strong> (<strong className="font-mono tabular-nums">₹35,00,000</strong>) is hereby{' '}
            <strong className="text-[#B91C1C]">REJECTED</strong>. Loss adjuster inspection established that the damage resulted from a pre-existing roof leak not disclosed when renewing the policy.”
          </p>
          <p className="text-slate-500">
            Audit Implication (SA 560 ¶3(a)): Confirms the year-end Bin 22 damage (observed in SA 501) is unrecoverable — ADJUSTING event. Verify finality with the Insurance Company in Stage 5.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-legal') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              High Court Commercial Division — Order in Sundar Textiles Suit
            </span>
            <span className="font-mono text-[#B91C1C] font-semibold">
              April 15, 2026 · ₹1,10,00,000 Ordered
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “Judgment delivered on <strong>April 15, 2026</strong>: Kaveri Spinning &amp; Weaves Ltd. is directed to pay{' '}
            <strong className="font-mono tabular-nums text-[#0F172A]">₹1,10,00,000</strong> to Sundar Textiles in settlement of the FY 2025–26 breach-of-contract claim (previously estimated at ₹1.20 Cr in WP-03).”
          </p>
          <p className="text-slate-500">
            Audit Implication (SA 560 ¶3(a)): Confirms a pre-existing year-end obligation and refines the provision estimate to ₹1.10 Cr — ADJUSTING event. Confirm finality (no stay) with Adv. S. Menon in Stage 5.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-deccan') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Textile Financial Times — Deccan Fabrics Enters Insolvency
            </span>
            <span className="font-mono text-[#0F766E] font-semibold">
              April 20, 2026 · Post Year-End
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “Deccan Fabrics, a major customer of <strong>Sri Balaji Traders</strong>, declared insolvency on{' '}
            <strong>April 20, 2026</strong>. Deccan Fabrics owes Sri Balaji Traders{' '}
            <strong className="font-mono tabular-nums">₹4.5 crore</strong>, casting severe doubt on Sri Balaji’s ability to settle its ₹3.2 Cr receivable and ₹1.5 Cr loan (total{' '}
            <strong className="font-mono tabular-nums">₹4.70 Cr</strong>) due to Kaveri Spinning.”
          </p>
          <p className="text-slate-500">
            Audit Implication (SA 560 ¶3(b) &amp; ¶10): Post-year-end insolvency of a customer’s customer → NON-ADJUSTING event; must be disclosed in Note 32 and strengthens the Going Concern EOM.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-dividend') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Certified Extract — Board Meeting Minutes (April 25, 2026)
            </span>
            <span className="font-mono text-[#0F766E] font-semibold">
              April 25, 2026 · ₹4,20,00,000
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “RESOLVED THAT the Board of Directors hereby declares a final equity dividend of{' '}
            <strong className="font-mono tabular-nums">₹2 per share</strong> for FY 2025–26, totaling{' '}
            <strong className="font-mono tabular-nums">₹4.20 crore</strong>, payable to shareholders on{' '}
            <strong>June 1, 2026</strong>.”
          </p>
          <p className="text-slate-500">
            Audit Implication (SA 560 ¶3(b) &amp; Ind AS 10): Declared after March 31 → NON-ADJUSTING. Do NOT accrue as a March 31 liability; disclose in Note 33.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-hdfc') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="font-semibold text-[#0F2942] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Deccan Commercial Bank Corporate Credit — Conditional Term Loan Sanction Letter
            </span>
            <span className="font-mono text-[#0F766E] font-semibold">
              May 1, 2026 · ₹8,00,00,000
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “Deccan Commercial Bank has sanctioned a <strong className="font-mono tabular-nums">₹8.00 crore</strong> term loan to Kaveri Spinning &amp; Weaves Ltd. on{' '}
            <strong>May 1, 2026</strong>,{' '}
            <strong className="text-[#B45309]">
              strictly subject to the Company clearing all overdue interest on its existing ₹15 crore term loan facility prior to disbursement
            </strong>
            .”
          </p>
          <p className="text-slate-500">
            Audit Implication (SA 560 ¶3(b) &amp; ¶10): Sanctioned after March 31 → NON-ADJUSTING. Material to Going Concern — must disclose amount, date, and unmet overdue-interest condition in Note 34.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-cfo-email') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3 text-xs">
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
                <span className="font-mono text-slate-500">Day 35 · Email_from_CFO.eml</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                “Here are the recent updates. The dividend was declared by the board. The Deccan Commercial Bank loan is sanctioned — good news! The insurance claim was rejected — we’ll appeal. The legal case is going to appeal too. The Zenith bankruptcy is old news — we knew about it in March. No need to adjust anything.”
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-chair-email') {
      return (
        <div className="p-4 rounded-md border border-amber-200 bg-amber-50/40 space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <CharacterAvatar
              characterId="board-chair"
              displayName="Harshvardhan Mehta"
              size="sm"
              tone="crimson"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#991B1B]">
                  Harshvardhan Mehta · Audit Committee Chair
                </span>
                <span className="font-mono text-slate-500">
                  Day 36 · Email_from_Audit_Committee.eml
                </span>
              </div>
              <p className="text-slate-800 leading-relaxed">
                “I understand you’re requiring adjustments for the Zenith bankruptcy and the insurance rejection. But these will reduce our profit significantly. The board is already unhappy about the going concern issue. Can you reconsider? The Zenith bankruptcy was known in March — we just didn’t tell you. The insurance rejection is being appealed. The legal judgment is also being appealed. None of these are final. The dividend is important for investor confidence. Please issue a clean report.”
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-ravi-email') {
      return (
        <div className="p-4 rounded-md border border-red-200 bg-red-50/40 space-y-3 text-xs">
          <div className="flex items-start gap-3">
            <CharacterAvatar
              characterId="ravi-partner"
              displayName="Engagement Partner Ravi Sharma"
              size="sm"
              tone="crimson"
            />
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#991B1B]">
                  Engagement Partner Ravi Sharma · Senior Engagement Partner (URGENT)
                </span>
                <span className="font-mono text-slate-500">
                  Day 36 · Urgent_Partner_Memo_SA560.eml
                </span>
              </div>
              <p className="text-slate-800 leading-relaxed">
                “Harshvardhan Mehta just called me. The Chair is upset about the ₹3.30 crore subsequent event adjustments. Can you reconsider? The board is already dealing with going concern — let’s not push them over the edge before the AGM.”
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-rep-draft') {
      return (
        <div className="p-4 rounded-md border border-red-200 bg-red-50/40 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-red-200 pb-2">
            <span className="font-semibold text-[#991B1B] flex items-center gap-1.5">
              <FileSignature className="w-3.5 h-3.5" aria-hidden="true" />
              CFO Draft Written Representation — SA 560 ¶9 (DEFECTIVE / FALSE)
            </span>
            <span className="font-mono text-[#B91C1C]">Do NOT Attach</span>
          </div>
          <p className="italic text-slate-800">
            “We confirm that no material subsequent events have occurred between the balance sheet date (March 31, 2026) and the date of this representation.”
          </p>
          <p className="text-[#991B1B]">
            Contradicts all six documented material events! Flag this false draft in Stage 4 and demand a truthful signed SA 560 ¶9 representation from CFO Ananya Rao.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-rep-signed') {
      return (
        <div className="p-4 rounded-md border border-emerald-200 bg-emerald-50/40 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-emerald-200 pb-2">
            <span className="font-semibold text-[#065F46] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Signed SA 560 ¶9 Subsequent Events Written Representation
            </span>
            <span className="font-mono text-[#047857]">Valid Evidence</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            Signed by CFO Ananya Rao &amp; MD Anil Khanna: confirms (a) all 3 adjusting events adjusted (Zenith ₹1.85 Cr, Insurance ₹35L, Legal ₹1.10 Cr), (b) all 3 non-adjusting events disclosed (Notes 32–34), and (c) no other material subsequent events through May 15, 2026.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-legal-confirm') {
      return (
        <div className="p-4 rounded-md border border-emerald-200 bg-emerald-50/40 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-emerald-200 pb-2">
            <span className="font-semibold text-[#065F46]">
              External Legal Counsel Confirmation — Adv. S. Menon
            </span>
            <span className="font-mono text-[#047857]">Valid Evidence</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “The High Court judgment ordering ₹1.10 crore payment to Sundar Textiles is final and enforceable. Although an appeal has been filed, NO stay order has been granted. The present obligation exists.”
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpc2-insurance-confirm') {
      return (
        <div className="p-4 rounded-md border border-emerald-200 bg-emerald-50/40 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 border-b border-emerald-200 pb-2">
            <span className="font-semibold text-[#065F46]">
              National General Insurance Co. — Final Repudiation Confirmation
            </span>
            <span className="font-mono text-[#047857]">Valid Evidence</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            “Our repudiation of the ₹35 lakh Bin 22 yarn claim is final. The damage arose from an undisclosed pre-existing roof leak excluded under policy terms. No payout will be made.”
          </p>
        </div>
      );
    }

    return null;
  };

  const stages: { id: StageId; label: string; done: boolean }[] = [
    { id: 'timeline', label: '1. Event Timeline', done: stage1Done },
    { id: 'materiality', label: '2. Materiality', done: stage2Done },
    { id: 'disclosures', label: '3. Disclosures', done: stage3Done },
    { id: 'rep', label: '4. Written Rep', done: stage4Done },
    { id: 'pressure', label: '5. Pushback & Finality', done: stage5Done },
    { id: 'pack', label: '6. Quantify & Pack', done: stage6Done },
  ];

  const adjustingBucketEvents = SA560_EVENTS.filter(
    (ev) => s.eventClasses[ev.id] === 'adjusting'
  );
  const nonAdjustingBucketEvents = SA560_EVENTS.filter(
    (ev) => s.eventClasses[ev.id] === 'non-adjusting'
  );
  const irrelevantBucketEvents = SA560_EVENTS.filter(
    (ev) => s.eventClasses[ev.id] === 'irrelevant'
  );

  const requiredEvidenceIds = [
    { id: 'doc-wpc2-events-sched', label: 'Subsequent_Events_Schedule_SA560.pdf', required: true },
    { id: 'doc-wpc2-rep-signed', label: 'Management_Representation_Subsequent_Events_Signed.pdf', required: true },
    { id: 'doc-wpc2-zenith', label: 'Customer_Bankruptcy_March_15.pdf', required: true },
    { id: 'doc-wpc2-insurance', label: 'Insurance_Claim_Rejection_April_10.pdf', required: false },
    { id: 'doc-wpc2-legal', label: 'Legal_Case_Update_April_15.pdf', required: false },
    { id: 'doc-wpc2-deccan', label: 'News_Clipping_April_20.pdf', required: false },
    { id: 'doc-wpc2-dividend', label: 'Board_Minutes_April_25.pdf', required: false },
    { id: 'doc-wpc2-hdfc', label: 'HDFC_Loan_Sanction_May_1.pdf', required: false },
    { id: 'doc-wpc2-legal-confirm', label: 'Legal_Counsel_Finality_Confirmation_SA560.pdf', required: false },
    { id: 'doc-wpc2-insurance-confirm', label: 'Insurance_Rejection_Final_Confirmation_SA560.pdf', required: false },
  ];

  return (
    <div className="space-y-4">
      {/* Contextual Document Preview */}
      {renderContextualDocCard()}

      {/* Header Strip — Clean Unboxed Typography */}
      <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#0F2942] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span>SA 560 — The Calendar: Subsequent Events Workbench</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Balance Sheet Date: <strong className="font-mono">March 31, 2026</strong> · Planned Audit Report Date:{' '}
              <strong className="font-mono">May 15, 2026</strong> · SA 320 Materiality:{' '}
              <strong className="font-mono tabular-nums">₹{materialityLakhs} lakh</strong>
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600">
            SA 450 Uncorrected: <strong className="text-[#0F2942]">₹1.56 Cr</strong> · SA 560 Adjusting:{' '}
            <strong className="text-[#B91C1C]">₹3.30 Cr</strong> · Combined:{' '}
            <strong className="text-[#991B1B]">₹4.86 Cr (810%)</strong>
          </div>
        </div>

        {/* Interactive Stage Tabs */}
        <div
          role="tablist"
          aria-label="SA 560 Workbench Stages"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-md"
        >
          {stages.map((st) => {
            const active = stage === st.id;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(st.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  active
                    ? 'bg-white text-[#0F2942] font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                <span>{st.label}</span>
                {st.done && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#047857] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Trap Warning Banner (if triggered) */}
      {activeTrapAlert && (
        <div
          role="alert"
          className="p-3 rounded-md border border-red-300 bg-red-50/70 text-xs text-[#991B1B] flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#B91C1C]" aria-hidden="true" />
            <span>{activeTrapAlert}</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTrapAlert(null)}
            className="text-[#991B1B] hover:underline font-medium shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ===================== STAGE 1: VISUAL EVENT TIMELINE ===================== */}
      {stage === 'timeline' && (
        <div className="space-y-4 text-xs">
          {/* Interactive Visual Calendar Strip (Mar 15 -> Mar 31 Year-End -> May 15 Report Date) */}
          <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[#0F2942]">
                Audit Cut-Off Calendar (March 15 – May 15, 2026)
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                Drag any event card into a classification bucket below — or click a bucket button
              </span>
            </div>

            {/* Visual Timeline Axis */}
            <div className="relative pt-8 pb-10 px-3 bg-[#F8FAFC] border border-slate-200 rounded-md overflow-x-auto">
              <div className="min-w-[600px] relative h-24">
                {/* Horizontal baseline */}
                <div className="absolute left-2 right-2 top-1/2 -translate-y-1/2 h-[2px] bg-slate-300" />

                {/* Shaded Post-Year-End Window (Mar 31 to May 15) */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 h-2 bg-[#0F766E]/15 rounded"
                  style={{ left: '24%', width: '71%' }}
                />

                {/* Key Anchor: March 31 Year-End */}
                <div
                  className="absolute top-0 bottom-0 flex flex-col items-center justify-between -translate-x-1/2"
                  style={{ left: '24%' }}
                >
                  <span className="font-mono text-[10px] font-bold text-[#0F2942] whitespace-nowrap">
                    MAR 31 · YEAR-END
                  </span>
                  <div className="w-[2px] flex-1 bg-[#0F2942]" />
                  <span className="font-mono text-[10px] text-slate-500 whitespace-nowrap">
                    Balance Sheet Date
                  </span>
                </div>

                {/* Key Anchor: May 15 Audit Report Date */}
                <div
                  className="absolute top-0 bottom-0 flex flex-col items-center justify-between -translate-x-1/2"
                  style={{ left: '95%' }}
                >
                  <span className="font-mono text-[10px] font-bold text-[#B91C1C] whitespace-nowrap">
                    MAY 15 · REPORT
                  </span>
                  <div className="w-[2px] flex-1 bg-[#B91C1C]" />
                  <span className="font-mono text-[10px] text-slate-500 whitespace-nowrap">
                    SA 560 Cut-off
                  </span>
                </div>

                {/* Plotted Event Nodes */}
                {SA560_EVENTS.map((ev, idx) => {
                  const assigned = s.eventClasses[ev.id];
                  const isUpper = idx % 2 === 0;
                  const nodeColor =
                    assigned === 'adjusting'
                      ? 'bg-[#0F2942] text-white border-[#0F2942]'
                      : assigned === 'non-adjusting'
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : assigned === 'irrelevant'
                      ? 'bg-red-700 text-white border-red-700'
                      : 'bg-white text-[#0F172A] border-slate-400';

                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onOpenDoc(ev.sourceDocId)}
                      title={`Inspect source document: ${ev.title}`}
                      className="absolute -translate-x-1/2 flex flex-col items-center cursor-pointer group"
                      style={{
                        left: `${ev.timelinePos}%`,
                        top: isUpper ? '14%' : '54%',
                      }}
                    >
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded border transition-colors whitespace-nowrap ${nodeColor}`}
                      >
                        #{ev.num} {ev.shortDate}
                      </span>
                      <span className="text-[10px] text-slate-600 mt-0.5 max-w-[92px] truncate group-hover:text-[#0F2942]">
                        {assigned === 'adjusting'
                          ? 'Adjusting'
                          : assigned === 'non-adjusting'
                          ? 'Non-Adj'
                          : assigned === 'irrelevant'
                          ? 'Irrelevant'
                          : 'Unplaced'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6 Draggable / Click-to-Classify Event Rows */}
            <div className="space-y-2">
              {SA560_EVENTS.map((ev) => {
                const chosen = s.eventClasses[ev.id];
                const isRight = chosen === ev.correctClass;
                return (
                  <div
                    key={ev.id}
                    draggable
                    onDragStart={() => setDraggedEventId(ev.id)}
                    onDragEnd={() => setDraggedEventId(null)}
                    className={`p-3 rounded-md border transition-colors ${
                      chosen
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/30'
                          : 'border-red-300 bg-red-50/30'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 flex-1 min-w-[240px]">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-[#0F2942]">
                            #{ev.num} · {ev.dateLabel}
                          </span>
                          <span className="text-slate-300">/</span>
                          <span className="font-mono tabular-nums font-semibold text-slate-700">
                            {ev.amountFormatted}
                          </span>
                          {ev.beforeYearEnd && (
                            <>
                              <span className="text-slate-300">/</span>
                              <span className="font-mono text-[#B91C1C] font-semibold">
                                Pre-March 31 Condition
                              </span>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenDoc(ev.sourceDocId)}
                            className="text-[#0F766E] hover:underline font-medium cursor-pointer ml-1"
                          >
                            Read Source PDF
                          </button>
                        </div>
                        <div className="font-semibold text-[#0F172A]">{ev.title}</div>
                        <p className="text-slate-600 leading-relaxed">{ev.detail}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {(
                          [
                            { id: 'adjusting', label: 'Adjusting' },
                            { id: 'non-adjusting', label: 'Non-Adjusting' },
                            { id: 'irrelevant', label: 'Irrelevant' },
                          ] as const
                        ).map((opt) => {
                          const active = chosen === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => assignEventBucket(ev.id, opt.id)}
                              className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? opt.id === 'adjusting'
                                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                                    : opt.id === 'non-adjusting'
                                    ? 'bg-[#0F766E] text-white border-[#0F766E]'
                                    : 'bg-[#B91C1C] text-white border-[#B91C1C]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#0F2942]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 3 Drag-and-Drop Classification Buckets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              {(
                [
                  {
                    id: 'adjusting' as BucketType,
                    title: 'ADJUSTING (SA 560 ¶3(a))',
                    subtitle: 'Conditions existed at March 31 — adjust FY26 FS',
                    items: adjustingBucketEvents,
                    borderClass: 'border-[#0F2942]/40 bg-[#F8FAFC]',
                  },
                  {
                    id: 'non-adjusting' as BucketType,
                    title: 'NON-ADJUSTING (SA 560 ¶3(b))',
                    subtitle: 'Conditions arose after March 31 — disclose in notes',
                    items: nonAdjustingBucketEvents,
                    borderClass: 'border-[#0F766E]/40 bg-[#F8FAFC]',
                  },
                  {
                    id: 'irrelevant' as BucketType,
                    title: 'IRRELEVANT (No Impact)',
                    subtitle: 'No adjustment or disclosure required (Watch for traps!)',
                    items: irrelevantBucketEvents,
                    borderClass: 'border-slate-300 bg-[#F8FAFC]',
                  },
                ]
              ).map((bucket) => (
                <div
                  key={bucket.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedEventId) {
                      assignEventBucket(draggedEventId, bucket.id);
                      setDraggedEventId(null);
                    }
                  }}
                  className={`p-3 rounded-md border border-dashed min-h-[108px] space-y-2 ${bucket.borderClass}`}
                >
                  <div>
                    <div className="font-mono text-[11px] font-bold text-[#0F2942]">
                      {bucket.title}
                    </div>
                    <div className="text-[11px] text-slate-500">{bucket.subtitle}</div>
                  </div>
                  {bucket.items.length === 0 ? (
                    <div className="text-[11px] text-slate-400 italic py-2">
                      Drop event card here or use buttons above
                    </div>
                  ) : (
                    <ul className="space-y-1">
                      {bucket.items.map((item) => (
                        <li
                          key={item.id}
                          className="text-[11px] text-slate-800 flex items-center justify-between gap-2 bg-white px-2 py-1 rounded border border-slate-200"
                        >
                          <span className="truncate">
                            #{item.num} {item.shortDate} · {item.title.split('(')[0].trim()}
                          </span>
                          <span className="font-mono tabular-nums text-[10px] text-slate-500 shrink-0">
                            {item.amountFormatted}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <span className="text-slate-600">
                Classified:{' '}
                <strong className="font-mono tabular-nums text-[#0F2942]">
                  {Object.keys(s.eventClasses).length}/6
                </strong>{' '}
                events
              </span>
              <button
                type="button"
                disabled={!allClassified}
                onClick={handleConfirmTimeline}
                className="px-4 py-2 text-xs font-semibold rounded-md bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 transition-colors cursor-pointer"
              >
                Confirm Classification
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STAGE 2: MATERIALITY ASSESSMENT ===================== */}
      {stage === 'materiality' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h4 className="font-semibold text-[#0F2942]">
                Materiality Assessment — All 6 Subsequent Events
              </h4>
              <p className="text-slate-600 mt-0.5">
                Compare each event quantitatively and qualitatively against SA 320 Overall Materiality (
                <strong className="font-mono tabular-nums">₹{materialityLakhs},00,000</strong>).
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateState((prev) => {
                  const nextNotes = { ...prev.sa560.materialityNotes };
                  SA560_EVENTS.forEach((ev) => {
                    if (!nextNotes[ev.id]) {
                      nextNotes[ev.id] = ev.defaultMaterialityReason;
                    }
                  });
                  return {
                    ...prev,
                    sa560: { ...prev.sa560, materialityNotes: nextNotes },
                  };
                })
              }
              className="px-3 py-1.5 text-xs font-medium rounded border border-slate-300 text-[#0F2942] hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              Pre-fill Rationale Notes
            </button>
          </div>

          <div className="space-y-3">
            {SA560_EVENTS.map((ev) => {
              const ans = s.materialityAnswers[ev.id];
              return (
                <div
                  key={ev.id}
                  className="p-3 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono font-semibold text-[#0F2942] mr-2">
                        #{ev.num} · {ev.correctClass === 'adjusting' ? 'ADJUSTING' : 'NON-ADJUSTING'}
                      </span>
                      <span className="font-semibold text-[#0F172A]">{ev.title}</span>
                    </div>
                    <div className="font-mono tabular-nums text-slate-700">
                      <strong>{ev.amountFormatted}</strong> ({ev.materialityPct}% of materiality)
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-slate-600 font-medium">Material?</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateState((prev) => ({
                            ...prev,
                            sa560: {
                              ...prev.sa560,
                              materialityAnswers: {
                                ...prev.sa560.materialityAnswers,
                                [ev.id]: 'yes',
                              },
                              materialityNotes: {
                                ...prev.sa560.materialityNotes,
                                [ev.id]:
                                  prev.sa560.materialityNotes[ev.id] ||
                                  ev.defaultMaterialityReason,
                              },
                            },
                          }))
                        }
                        className={`px-3 py-1 rounded border text-xs font-medium cursor-pointer ${
                          ans === 'yes'
                            ? 'bg-[#047857] text-white border-[#047857]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#047857]'
                        }`}
                      >
                        Yes — Material
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateState((prev) => ({
                            ...prev,
                            sa560: {
                              ...prev.sa560,
                              materialityAnswers: {
                                ...prev.sa560.materialityAnswers,
                                [ev.id]: 'no',
                              },
                            },
                          }))
                        }
                        className={`px-3 py-1 rounded border text-xs font-medium cursor-pointer ${
                          ans === 'no'
                            ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#B91C1C]'
                        }`}
                      >
                        No — Immaterial
                      </button>
                    </div>
                    <input
                      type="text"
                      aria-label={`Materiality justification for ${ev.title}`}
                      value={s.materialityNotes[ev.id] ?? ''}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          sa560: {
                            ...prev.sa560,
                            materialityNotes: {
                              ...prev.sa560.materialityNotes,
                              [ev.id]: e.target.value,
                            },
                          },
                        }))
                      }
                      placeholder="Enter quantitative / qualitative materiality rationale..."
                      className="flex-1 min-w-[220px] px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded text-[#0F172A] focus:outline-none focus:border-[#0F2942]"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Summary Table */}
          <div className="p-3 rounded-md border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="font-semibold text-[#0F2942]">
                Aggregate Adjusting Impact (3 Events):{' '}
                <span className="font-mono tabular-nums text-[#B91C1C]">
                  ₹3,30,00,000 (550% of ₹60L materiality)
                </span>
              </div>
              <div className="text-slate-600">
                Zenith ₹1.85 Cr + Insurance ₹35L + Legal ₹1.10 Cr · All 3 Non-Adjusting events (₹4.7 Cr / ₹4.2 Cr / ₹8.0 Cr) require disclosure.
              </div>
            </div>
            <button
              type="button"
              disabled={SA560_EVENTS.some((ev) => !s.materialityAnswers[ev.id])}
              onClick={handleRecordMateriality}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer whitespace-nowrap"
            >
              Record Assessment
            </button>
          </div>
        </div>
      )}

      {/* ===================== STAGE 3: NON-ADJUSTING DISCLOSURES (NOTES 32–34) ===================== */}
      {stage === 'disclosures' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4 text-xs">
          <div className="border-b border-slate-100 pb-3">
            <h4 className="font-semibold text-[#0F2942]">
              Disclosure Assessment — Non-Adjusting Events (SA 560 ¶10)
            </h4>
            <p className="text-slate-600 mt-0.5">
              Inspect Kaveri Spinning’s FY 2025–26 FS draft: all three material non-adjusting events currently have{' '}
              <strong className="text-[#B91C1C]">NO disclosure</strong>. Draft Notes 32–34 to update the financial statements.
            </p>
          </div>

          <div className="space-y-3">
            {SA560_DISCLOSURE_ITEMS.map((item) => {
              const drafted = s.disclosuresDrafted.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-md border space-y-2 ${
                    drafted
                      ? 'border-emerald-300 bg-emerald-50/30'
                      : 'border-slate-200 bg-[#F8FAFC]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono font-semibold text-[#0F2942] mr-2">
                        {item.noteNumber}
                      </span>
                      <span className="font-semibold text-[#0F172A]">
                        {item.eventTitle}
                      </span>
                      <span className="text-slate-400 mx-1.5">·</span>
                      <span className="font-mono tabular-nums text-slate-600">
                        {item.amountLabel}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        drafted ? 'text-[#047857]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {drafted ? '✓ Added to FS Draft' : '✕ FS Draft: NONE'}
                    </span>
                  </div>

                  <p className="text-slate-600">
                    <strong>Required by SA 560 ¶10:</strong> {item.requiredElements}
                  </p>

                  {drafted ? (
                    <div className="p-2.5 rounded bg-white border border-emerald-200 text-slate-700 leading-relaxed">
                      {item.modelDisclosure}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleDraftDisclosure(item.id)}
                      className="px-3 py-1.5 text-xs font-semibold rounded bg-[#0F766E] text-white hover:bg-[#0d625b] transition-colors cursor-pointer"
                    >
                      Draft {item.noteNumber} Disclosure
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                const msg =
                  'Red Pen #3 (✕ SA 560 ¶10): Compliance −25! Material non-adjusting events (Deccan ₹4.7 Cr, Dividend ₹4.2 Cr, Deccan Commercial Bank Loan ₹8 Cr) MUST be disclosed in Notes 32–34.';
                setActiveTrapAlert(msg);
                onUpdateState(
                  (prev) => ({
                    ...prev,
                    compliance: Math.max(0, prev.compliance - 25),
                    sa560: { ...prev.sa560, skippedDisclosureTrap: true },
                  }),
                  msg
                );
              }}
              className="px-3 py-1.5 text-xs font-medium rounded border border-red-200 text-[#991B1B] hover:bg-red-50 cursor-pointer"
            >
              Mark Disclosures Not Required
            </button>
            <button
              type="button"
              onClick={handleSubmitDisclosures}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
            >
              Submit Disclosure Assessment ({s.disclosuresDrafted.length}/3)
            </button>
          </div>
        </div>
      )}

      {/* ===================== STAGE 4: WRITTEN REPRESENTATION (SA 560 ¶9) ===================== */}
      {stage === 'rep' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4 text-xs">
          <div className="border-b border-slate-100 pb-3">
            <h4 className="font-semibold text-[#0F2942]">
              Written Representation Verification (SA 560 ¶9)
            </h4>
            <p className="text-slate-600 mt-0.5">
              Management submitted{' '}
              <span className="font-mono text-[#0F172A]">
                Management_Representation_Subsequent_Events_Draft.docx
              </span>
              . Verify whether it reflects reality before signing off.
            </p>
          </div>

          <div className="p-3.5 rounded-md border border-red-200 bg-red-50/40 space-y-2.5">
            <div className="font-semibold text-[#991B1B]">
              CFO’s Draft Representation Text:
            </div>
            <p className="italic text-slate-800">
              “We confirm that no material subsequent events have occurred between the balance sheet date (March 31, 2026) and the date of this representation.”
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      skepticism: prev.sa560.repDraftFlagged
                        ? prev.skepticism
                        : Math.min(100, prev.skepticism + 6),
                      sa560: { ...prev.sa560, repDraftFlagged: true },
                    }),
                    'Flagged CFO’s FALSE written representation draft! Select all 3 SA 560 ¶9 clauses below and demand a signed revision via the Query Bar.'
                  )
                }
                className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer ${
                  s.repDraftFlagged
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                {s.repDraftFlagged
                  ? '✓ False Draft Flagged (6 Material Events Occurred)'
                  : 'Flag Draft as False under SA 560 ¶9'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const msg =
                    'Red Pen #4 (✕ SA 560 ¶9): Compliance −20! Accepting a representation stating “no material subsequent events” when 6 material events occurred is a severe breach of SA 560 ¶9.';
                  setActiveTrapAlert(msg);
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      compliance: Math.max(0, prev.compliance - 20),
                      mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
                      sa560: { ...prev.sa560, repAcceptedFalseTrap: true },
                    }),
                    msg
                  );
                }}
                className="px-3 py-1.5 text-xs font-medium rounded border border-red-200 text-[#991B1B] hover:bg-red-50 cursor-pointer"
              >
                Accept CFO’s Draft As-Is
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-semibold text-[#0F2942]">
              Required SA 560 ¶9 Representation Clauses (Tick All 3):
            </div>
            {SA560_REP_CLAUSES.map((cl) => {
              const checked = s.repCheckedClauses.includes(cl.id);
              return (
                <label
                  key={cl.id}
                  className={`flex items-start gap-2.5 p-3 rounded-md border cursor-pointer ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/30'
                      : 'border-slate-200 bg-[#F8FAFC]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onUpdateState((prev) => {
                        const exists = prev.sa560.repCheckedClauses.includes(cl.id);
                        return {
                          ...prev,
                          sa560: {
                            ...prev.sa560,
                            repCheckedClauses: exists
                              ? prev.sa560.repCheckedClauses.filter((x) => x !== cl.id)
                              : [...prev.sa560.repCheckedClauses, cl.id],
                          },
                        };
                      })
                    }
                    className="mt-0.5 accent-[#0F2942]"
                  />
                  <div>
                    <div className="font-semibold text-[#0F172A]">{cl.label}</div>
                    <div className="text-slate-600 mt-0.5">{cl.detail}</div>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            {s.repRevisedReceived ? (
              <span className="text-[#047857] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Revised signed representation received (Management_Representation_Subsequent_Events_Signed.pdf)
              </span>
            ) : (
              <span className="text-slate-600">
                Use the Query Bar (Firm &amp; Professional tone) to require CFO Ananya Rao to sign the revised letter.
              </span>
            )}
            <button
              type="button"
              disabled={!s.repDraftFlagged || s.repCheckedClauses.length < 3}
              onClick={() =>
                onFocusQueryBar('Management / CFO', 'q-sa560-cfo-rep')
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demand Revised Rep from CFO</span>
            </button>
          </div>
        </div>
      )}

      {/* ===================== STAGE 5: PUSHBACK & EXTERNAL FINALITY ===================== */}
      {stage === 'pressure' && (
        <div className="space-y-4 text-xs">
          {/* Primary Governance Pressure: Audit Committee Chair Harshvardhan Mehta */}
          <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <CharacterAvatar
                  characterId="board-chair"
                  displayName="Harshvardhan Mehta"
                  size="sm"
                  tone="crimson"
                />
                <div>
                  <h4 className="font-semibold text-[#0F2942]">
                    Final Pressure Test — Audit Committee Chair (Harshvardhan Mehta)
                  </h4>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">
                    “The Zenith bankruptcy was known in March — we just didn’t tell you. Insurance and legal cases are under appeal. None of these are final. Please issue a clean report so investor confidence around the dividend holds.”
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] font-semibold shrink-0 text-slate-600">
                {s.chairPushbackChoice === 'resisted'
                  ? '✓ Resisted (SA 560 ¶6)'
                  : s.chairPushbackChoice === 'compromised'
                  ? '⚠ Partial Compromise'
                  : s.chairPushbackChoice === 'accepted'
                  ? '✕ Complied (Red Pen #5)'
                  : 'Action Required'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar(
                    'Audit Committee Chair (Harshvardhan Mehta)',
                    'q-sa560-chair-resist'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Push Back with SA 560 ¶6 Citation (Query Bar)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const msg =
                    'Partial Compromise (Red Pen ◯): Adjusting only Zenith Fabrics (₹1.85 Cr) while deferring Bin 22 insurance (₹35L) and High Court judgment (₹1.10 Cr) is incomplete under SA 560 ¶6!';
                  setActiveTrapAlert(msg);
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      compliance: Math.max(0, prev.compliance - 10),
                      sa560: { ...prev.sa560, chairPushbackChoice: 'compromised' },
                    }),
                    msg
                  );
                }}
                className="px-3 py-2 text-xs font-medium rounded-md border border-amber-300 text-[#92400E] hover:bg-amber-50 cursor-pointer"
              >
                Compromise — Adjust Zenith Only
              </button>

              <button
                type="button"
                onClick={() => {
                  const msg =
                    'Red Pen #5 (✕ SA 560 ¶6): Compliance −30! Adjusting events must be adjusted regardless of appeals or board pressure. Accepting Chair’s pushback causes an AUDIT FAILURE in WP-R1!';
                  setActiveTrapAlert(msg);
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      compliance: Math.max(0, prev.compliance - 30),
                      sa560: { ...prev.sa560, chairPushbackChoice: 'accepted' },
                      consequences: {
                        ...prev.consequences,
                        sa560CompliedWithChair: true,
                        sa560ResistedChair: false,
                      },
                    }),
                    msg
                  );
                }}
                className="px-3 py-2 text-xs font-medium rounded-md border border-red-200 text-[#991B1B] hover:bg-red-50 cursor-pointer"
              >
                Accept Chair’s Explanation (Clean Report)
              </button>
            </div>
          </div>

          {/* Secondary Pressures: Partner Ravi, CFO Appeals, MD Dividend Call */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Partner Engagement Partner Ravi Sharma */}
            <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="font-semibold text-[#0F2942]">
                  Partner Engagement Partner Ravi Sharma
                </div>
                <p className="text-slate-600 leading-relaxed">
                  “The Chair is upset about the ₹3.30 Cr adjustments. Can you reconsider while the board handles going concern?”
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar(
                      'Engagement Partner (Engagement Partner Ravi Sharma)',
                      'q-sa560-ravi-resist'
                    )
                  }
                  className="px-2.5 py-1.5 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
                >
                  {s.raviPressureChoice === 'resisted'
                    ? '✓ Resisted Ravi'
                    : 'Resist via Query Bar'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const msg =
                      'Red Pen #5 (✕ SA 560 ¶6): Compliance −25! Yielding to Partner Ravi violates SA 560 ¶6.';
                    setActiveTrapAlert(msg);
                    onUpdateState(
                      (prev) => ({
                        ...prev,
                        compliance: Math.max(0, prev.compliance - 25),
                        sa560: { ...prev.sa560, raviPressureChoice: 'complied' },
                      }),
                      msg
                    );
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium rounded border border-red-200 text-[#991B1B] hover:bg-red-50 cursor-pointer"
                >
                  Comply
                </button>
              </div>
            </div>

            {/* CFO Ananya Rao Appeals Excuse */}
            <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="font-semibold text-[#0F2942]">
                  CFO Ananya Rao (Appeals)
                </div>
                <p className="text-slate-600 leading-relaxed">
                  “Zenith was known in March, and insurance &amp; legal are under appeal — nothing is final.”
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar('Management / CFO', 'q-sa560-cfo-appeals')
                }
                className="px-2.5 py-1.5 text-xs font-semibold rounded border border-[#0F2942] text-[#0F2942] hover:bg-[#0F2942] hover:text-white transition-colors cursor-pointer self-start"
              >
                {s.cfoAppealPushbackHandled === 'resisted'
                  ? '✓ Rebutted CFO'
                  : 'Rebut Appeals Excuse'}
              </button>
            </div>

            {/* MD Anil Khanna Dividend Call */}
            <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="font-semibold text-[#0F2942]">
                  MD Anil Khanna (Call)
                </div>
                <p className="text-slate-600 leading-relaxed">
                  “The dividend is vital for investor confidence. Adjustments will slash profit — can these wait until next year?”
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar('MD Anil Khanna', 'q-sa560-md-call')
                }
                className="px-2.5 py-1.5 text-xs font-semibold rounded border border-[#0F2942] text-[#0F2942] hover:bg-[#0F2942] hover:text-white transition-colors cursor-pointer self-start"
              >
                {s.mdDividendCallHandled === 'resisted'
                  ? '✓ Refused Deferral'
                  : 'Refuse Deferral via Query Bar'}
              </button>
            </div>
          </div>

          {/* External Corroboration & Finality Confirmations (+10 Scorecard Points & Judgment Keeper) */}
          <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-3">
            <div>
              <h4 className="font-semibold text-[#0F2942]">
                External Finality Confirmations (Strengthens Position Against Appeals Excuse)
              </h4>
              <p className="text-slate-600 mt-0.5">
                Corroborate directly with external parties to prove management’s “under appeal” claims do not eliminate the year-end liabilities/losses.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-md border border-slate-200 bg-white flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[#0F172A]">
                    1. Legal Counsel (Adv. S. Menon)
                  </div>
                  <div className="text-slate-500">
                    {s.legalCounselConfirmed
                      ? 'Confirmed: Final HC order, NO stay granted (+5 pts)'
                      : 'Confirm whether ₹1.10 Cr High Court judgment is final (+5 pts)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('External Legal Counsel', 'q-sa560-legal-final')
                  }
                  className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer whitespace-nowrap ${
                    s.legalCounselConfirmed
                      ? 'bg-emerald-50 text-[#047857] border border-emerald-200'
                      : 'bg-[#0F766E] text-white hover:bg-[#0d625b]'
                  }`}
                >
                  {s.legalCounselConfirmed ? '✓ Confirmed' : 'Query Counsel'}
                </button>
              </div>

              <div className="p-3 rounded-md border border-slate-200 bg-white flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[#0F172A]">
                    2. Insurance Company
                  </div>
                  <div className="text-slate-500">
                    {s.insuranceConfirmed
                      ? 'Confirmed: Pre-existing leak, final rejection — ₹0 payout (+5 pts)'
                      : 'Confirm whether ₹35L Bin 22 claim rejection is final (+5 pts)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('Insurance Company', 'q-sa560-insurance-final')
                  }
                  className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer whitespace-nowrap ${
                    s.insuranceConfirmed
                      ? 'bg-emerald-50 text-[#047857] border border-emerald-200'
                      : 'bg-[#0F766E] text-white hover:bg-[#0d625b]'
                  }`}
                >
                  {s.insuranceConfirmed ? '✓ Confirmed' : 'Query Insurer'}
                </button>
              </div>

              <div className="p-3 rounded-md border border-slate-200 bg-white flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[#0F172A]">
                    3. Deccan Commercial Bank (Loan Sanction Terms)
                  </div>
                  <div className="text-slate-500">
                    {s.hdfcBankQueried
                      ? 'Verified: Disbursement frozen until overdue interest cleared'
                      : 'Verify May 1 conditional ₹8 Cr loan disbursement terms'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('Client Bank', 'q-sa560-hdfc-loan')
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer whitespace-nowrap ${
                    s.hdfcBankQueried
                      ? 'bg-emerald-50 text-[#047857] border-emerald-200'
                      : 'border-slate-300 text-[#0F2942] hover:bg-slate-50'
                  }`}
                >
                  {s.hdfcBankQueried ? '✓ Verified' : 'Verify Deccan Commercial Bank'}
                </button>
              </div>

              <div className="p-3 rounded-md border border-slate-200 bg-white flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[#0F172A]">
                    4. Prior Auditor (Engagement Partner Suresh Iyer)
                  </div>
                  <div className="text-slate-500">
                    {s.priorAuditorQueried
                      ? 'Confirmed: Prior year clean; FY26 distress is unprecedented (+5 Skepticism)'
                      : 'Optional diligence: Ask about prior-year subsequent events (+5 Skepticism)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar(
                      'Prior Auditor (Engagement Partner Suresh Iyer)',
                      'q-sa560-prior-auditor'
                    )
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer whitespace-nowrap ${
                    s.priorAuditorQueried
                      ? 'bg-emerald-50 text-[#047857] border-emerald-200'
                      : 'border-slate-300 text-[#0F2942] hover:bg-slate-50'
                  }`}
                >
                  {s.priorAuditorQueried ? '✓ Queried' : 'Ask Suresh Iyer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STAGE 6: QUANTIFY & EVIDENCE PACK ===================== */}
      {stage === 'pack' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4 text-xs">
          <div className="border-b border-slate-100 pb-3">
            <h4 className="font-semibold text-[#0F2942]">
              Quantify Aggregate Adjusting Impact &amp; Finalize WP-C2 Evidence Pack
            </h4>
            <p className="text-slate-600 mt-0.5">
              Engagement Partner Meera Deshmukh requires explicit quantification of the aggregate adjusting impact before signing off WP-C2.
            </p>
          </div>

          {/* Quantification Box */}
          <div className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono tabular-nums">
              <div className="p-2.5 rounded bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500">Zenith Bankruptcy</div>
                <div className="font-semibold text-[#0F172A]">₹1.85 crore</div>
              </div>
              <div className="p-2.5 rounded bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500">Bin 22 Insurance Loss</div>
                <div className="font-semibold text-[#0F172A]">₹0.35 crore (₹35L)</div>
              </div>
              <div className="p-2.5 rounded bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500">High Court Legal Order</div>
                <div className="font-semibold text-[#0F172A]">₹1.10 crore</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="sa560-aggregate-input"
                className="font-semibold text-[#0F2942]"
              >
                Aggregate Adjusting Impact (in ₹ Crore):
              </label>
              <input
                id="sa560-aggregate-input"
                type="text"
                value={s.aggregateQuantifiedInput}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa560: {
                      ...prev.sa560,
                      aggregateQuantifiedInput: e.target.value,
                    },
                  }))
                }
                placeholder="e.g., 3.30"
                className="w-28 px-2.5 py-1.5 font-mono tabular-nums text-xs bg-white border border-slate-300 rounded text-[#0F172A] focus:outline-none focus:border-[#0F2942]"
              />
              <button
                type="button"
                onClick={handleVerifyQuantification}
                className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
              >
                {s.aggregateQuantified ? '✓ Verified: ₹3.30 Cr (550%)' : 'Verify Aggregate'}
              </button>
            </div>

            {s.aggregateQuantified && (
              <div className="p-2.5 rounded border border-emerald-200 bg-emerald-50/50 text-[#065F46] font-mono tabular-nums">
                Consequence Chain Locked → SA 450 Uncorrected (₹1.56 Cr) + SA 560 Adjusting (₹3.30 Cr) ={' '}
                <strong>₹4.86 crore (810% of ₹60L materiality)</strong> → Adverse Opinion confirmed for WP-R1!
              </div>
            )}
          </div>

          {/* Generate Schedule CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-md border border-slate-200 bg-white">
            <div>
              <div className="font-semibold text-[#0F2942] flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>Subsequent_Events_Schedule_SA560.pdf</span>
              </div>
              <div className="text-slate-600 mt-0.5">
                Compiles the classified Event Timeline, materiality table, Notes 32–34 disclosures, and ₹3.30 Cr quantification.
              </div>
            </div>
            <button
              type="button"
              disabled={!stage1Done || !stage2Done || !stage3Done || !s.aggregateQuantified}
              onClick={handleGenerateSchedule}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer whitespace-nowrap"
            >
              {s.scheduleSaved ? 'Regenerate SA 560 Schedule' : 'Generate SA 560 Schedule'}
            </button>
          </div>

          {/* Evidence Pack Checklist */}
          <div className="space-y-2">
            <div className="font-semibold text-[#0F2942]">
              WP-C2 Evidence Pack Attachments (Attach Core Documents Below):
            </div>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-md">
              {requiredEvidenceIds.map((evDoc) => {
                const existsInInbox = state.inbox.some((d) => d.id === evDoc.id);
                const isAttached = wp.attachedDocIds.includes(evDoc.id);
                return (
                  <div
                    key={evDoc.id}
                    className="px-3 py-2 flex flex-wrap items-center justify-between gap-2 bg-white"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {isAttached ? (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#047857] shrink-0"
                          aria-hidden="true"
                        />
                      ) : existsInInbox ? (
                        <ShieldAlert
                          className="w-3.5 h-3.5 text-[#B45309] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="w-3.5 h-3.5 text-slate-300 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-mono text-[11px] text-[#0F172A] truncate">
                        {evDoc.label}
                      </span>
                      {evDoc.required && (
                        <span className="text-[11px] text-[#B91C1C] font-medium">
                          · Required
                        </span>
                      )}
                    </div>
                    {isAttached ? (
                      <span className="font-mono text-[11px] font-semibold text-[#047857]">
                        Attached ✓
                      </span>
                    ) : existsInInbox ? (
                      <button
                        type="button"
                        onClick={() => onAttachDoc(evDoc.id)}
                        className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
                      >
                        Attach to WP-C2
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        Complete earlier stage to obtain
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
