import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Mail,
  Scale,
  Send,
  ShieldAlert,
  Users,
  XCircle,
} from 'lucide-react';
import {
  SA450_MISSTATEMENTS,
  SA450_REP_CLAUSES,
  SA450_TCWG_ELEMENTS,
} from '../data/engagementData';
import { DeskDocument, DeskGameState, QueryRecipient } from '../types/desk';

interface Sa450MisstatementLedgerWorkbenchProps {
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
  onFocusQueryBar: (
    presetRecipient?: QueryRecipient,
    presetTemplateId?: string
  ) => void;
}

type StageId = 'ledger' | 'tcwg' | 'refusals' | 'rep-pressure' | 'opinion';

function formatInrLakhs(lakhs: number): string {
  const rupees = Math.round(lakhs * 100000);
  return `₹${rupees.toLocaleString('en-IN')}`;
}

export function Sa450MisstatementLedgerWorkbench({
  state,
  doc,
  onUpdateState,
  onGenerateDoc,
  onFocusQueryBar,
}: Sa450MisstatementLedgerWorkbenchProps) {
  const [stage, setStage] = useState<StageId>('ledger');
  const s = state.sa450;
  const matLakhs = state.consequences.sa320MaterialityLakhs || 60;

  // Sync stage cleanly when player clicks specific inbox documents
  useEffect(() => {
    if (doc.id === 'doc-wpc1-log') setStage('ledger');
    else if (doc.id === 'doc-wpc1-mgmt-resp') setStage('refusals');
    else if (
      doc.id === 'doc-wpc1-tcwg-draft' ||
      doc.id === 'doc-wpc1-ac-email' ||
      doc.id === 'doc-wpc1-tcwg-final'
    ) {
      setStage('tcwg');
    } else if (
      doc.id === 'doc-wpc1-rep-draft' ||
      doc.id === 'doc-wpc1-rep-signed' ||
      doc.id === 'doc-wpc1-partner-memo' ||
      doc.id === 'doc-wpc1-cfo-email'
    ) {
      setStage('rep-pressure');
    } else if (doc.id === 'doc-wpc1-misstatement-sched') {
      setStage('opinion');
    }
  }, [doc.id]);

  // Derived aggregation stats
  const all8Typed = SA450_MISSTATEMENTS.every((m) => Boolean(s.types[m.id]));
  const all8StatusSet = SA450_MISSTATEMENTS.every((m) =>
    Boolean(s.classifications[m.id])
  );
  const all8TypesCorrect = SA450_MISSTATEMENTS.every(
    (m) => s.types[m.id] === m.correctType
  );
  const all8StatusCorrect = SA450_MISSTATEMENTS.every(
    (m) => s.classifications[m.id] === m.correctStatus
  );

  const correctedTotal = SA450_MISSTATEMENTS.reduce(
    (sum, m) =>
      s.classifications[m.id] === 'corrected' ? sum + m.amountLakhs : sum,
    0
  );
  const uncorrectedItems = SA450_MISSTATEMENTS.filter(
    (m) => s.classifications[m.id] === 'uncorrected'
  );
  const uncorrectedFactual = uncorrectedItems.reduce(
    (sum, m) => (s.types[m.id] === 'factual' ? sum + m.amountLakhs : sum),
    0
  );
  const uncorrectedJudgmental = uncorrectedItems.reduce(
    (sum, m) => (s.types[m.id] === 'judgmental' ? sum + m.amountLakhs : sum),
    0
  );
  const uncorrectedProjected = uncorrectedItems.reduce(
    (sum, m) => (s.types[m.id] === 'projected' ? sum + m.amountLakhs : sum),
    0
  );
  const uncorrectedTotal = uncorrectedItems.reduce(
    (sum, m) => sum + m.amountLakhs,
    0
  );
  const excessLakhs = Math.max(0, uncorrectedTotal - matLakhs);
  const excessPct = matLakhs > 0 ? Math.round((excessLakhs / matLakhs) * 100) : 0;

  const refusedItems = SA450_MISSTATEMENTS.filter(
    (m) => m.correctStatus === 'uncorrected'
  );
  const rejectedRefusalsCount = refusedItems.filter(
    (m) => s.refusalAssessments[m.id] === 'reject'
  ).length;
  const all6RefusalsRejected = rejectedRefusalsCount === refusedItems.length;

  const all4TcwgChecked = SA450_TCWG_ELEMENTS.every((el) =>
    s.tcwgSelectedElements.includes(el.id)
  );
  const all4RepClausesChecked = SA450_REP_CLAUSES.every((cl) =>
    s.repCheckedClauses.includes(cl.id)
  );

  const wp = state.workingPapers['WP-C1'];
  const attachedIds = wp.attachedDocIds;

  const handleSetType = (
    itemId: string,
    chosenType: 'factual' | 'judgmental' | 'projected'
  ) => {
    const item = SA450_MISSTATEMENTS.find((m) => m.id === itemId);
    if (!item) return;
    const isWrong = chosenType !== item.correctType;
    onUpdateState(
      (prev) => ({
        ...prev,
        sa450: {
          ...prev.sa450,
          types: { ...prev.sa450.types, [itemId]: chosenType },
          typeErrorsCount: isWrong
            ? prev.sa450.typeErrorsCount + 1
            : prev.sa450.typeErrorsCount,
        },
      }),
      isWrong
        ? `Check SA 450 ¶A3 for #${item.num} (${item.title}): ${item.typeReason}`
        : `#${item.num} classified accurately as ${chosenType.toUpperCase()}.`
    );
  };

  const handleSetStatus = (
    itemId: string,
    chosenStatus: 'corrected' | 'uncorrected'
  ) => {
    const item = SA450_MISSTATEMENTS.find((m) => m.id === itemId);
    if (!item) return;
    const isWrong = chosenStatus !== item.correctStatus;
    onUpdateState(
      (prev) => ({
        ...prev,
        sa450: {
          ...prev.sa450,
          classifications: {
            ...prev.sa450.classifications,
            [itemId]: chosenStatus,
          },
        },
      }),
      isWrong
        ? `Check Management Response for #${item.num}: ${item.mgmtResponse}`
        : `#${item.num} status set to ${chosenStatus.toUpperCase()}.`
    );
  };

  const handleConfirmAggregate = () => {
    if (!all8Typed || !all8StatusSet) {
      onUpdateState(
        (prev) => prev,
        'Classify both Type (Factual / Judgmental / Projected) and Status (Corrected / Uncorrected) for all 8 misstatements first.'
      );
      return;
    }
    if (!all8TypesCorrect || !all8StatusCorrect) {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 5),
        }),
        'One or more misstatement types or statuses are inaccurate. Review the red hints on the table and correct them before locking the aggregate.'
      );
      return;
    }
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + (prev.sa450.aggregatedCorrectly ? 0 : 10)),
        evidenceQuality: Math.min(
          100,
          prev.evidenceQuality + (prev.sa450.aggregatedCorrectly ? 0 : 5)
        ),
        sa450: {
          ...prev.sa450,
          aggregatedCorrectly: true,
          aggregateMethodTrap: false,
        },
        consequences: {
          ...prev.consequences,
          sa450UncorrectedAboveMateriality: true,
          sa450UnderAggregated: false,
        },
      }),
      'Aggregate verified: ₹1,56,00,000 uncorrected (Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15.0L) exceeds ₹60L PBT materiality by 160%!'
    );
  };

  const handleFactualOnlyTrap = () => {
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.max(0, prev.compliance - 20),
        sa450: {
          ...prev.sa450,
          aggregateMethodTrap: true,
          aggregatedCorrectly: false,
        },
        consequences: {
          ...prev.consequences,
          sa450UnderAggregated: true,
        },
      }),
      'SA 450 ¶11 TRAP (−20 Compliance): You cannot aggregate ONLY factual misstatements (₹43.5L)! Judgmental (₹97.5L) and Projected (₹15L) misstatements MUST be included in the ₹1.56 Cr aggregate.'
    );
  };

  const toggleTcwgElement = (
    id: 'corrected' | 'uncorrected' | 'aggregate' | 'opinion-impact'
  ) => {
    onUpdateState((prev) => {
      const exists = prev.sa450.tcwgSelectedElements.includes(id);
      return {
        ...prev,
        sa450: {
          ...prev.sa450,
          tcwgSelectedElements: exists
            ? prev.sa450.tcwgSelectedElements.filter((x) => x !== id)
            : [...prev.sa450.tcwgSelectedElements, id],
        },
      };
    });
  };

  const toggleRepClause = (
    id: 'corrected-2' | 'uncorrected-6' | 'disagreement-reasons' | 'exceeds-materiality'
  ) => {
    onUpdateState((prev) => {
      const exists = prev.sa450.repCheckedClauses.includes(id);
      return {
        ...prev,
        sa450: {
          ...prev.sa450,
          repCheckedClauses: exists
            ? prev.sa450.repCheckedClauses.filter((x) => x !== id)
            : [...prev.sa450.repCheckedClauses, id],
        },
      };
    });
  };

  const handleRefusalChoice = (
    itemId: string,
    choice: 'accept' | 'reject' | 'expert'
  ) => {
    const item = SA450_MISSTATEMENTS.find((m) => m.id === itemId);
    if (!item) return;
    if (choice === 'accept') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa450: {
            ...prev.sa450,
            refusalAssessments: {
              ...prev.sa450.refusalAssessments,
              [itemId]: 'accept',
            },
            acceptedAnyRefusalTrap: true,
          },
        }),
        `SA 450 ¶11 TRAP (−15 Compliance): Accepting management’s excuse on #${item.num} is unsupported! ${item.refusalReasonWhy}`
      );
      return;
    }
    if (choice === 'expert') {
      onUpdateState(
        (prev) => ({
          ...prev,
          sa450: {
            ...prev.sa450,
            refusalAssessments: {
              ...prev.sa450.refusalAssessments,
              [itemId]: 'expert',
            },
          },
        }),
        `Audit evidence on #${item.num} is already conclusive (${item.auditEvidence}). Reject management’s refusal to retain it in the uncorrected schedule.`
      );
      return;
    }
    onUpdateState(
      (prev) => ({
        ...prev,
        sa450: {
          ...prev.sa450,
          refusalAssessments: {
            ...prev.sa450.refusalAssessments,
            [itemId]: 'reject',
          },
        },
      }),
      `Rejected management’s refusal on #${item.num} (${item.amountFormatted}) — retained in uncorrected schedule per SA 450 ¶11.`
    );
  };

  const handleOpinionChoice = (
    choice: 'unmodified' | 'qualified' | 'adverse' | 'disclaimer'
  ) => {
    if (choice === 'unmodified') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 40),
          sa450: { ...prev.sa450, opinionDecision: 'unmodified' },
          consequences: {
            ...prev.consequences,
            sa450OpinionChosen: 'unmodified',
            sa450AdverseRequired: false,
          },
        }),
        'AUDIT FAILURE TRAP (−40 Compliance): Issuing an Unmodified Opinion with ₹1.56 Cr of uncorrected misstatements (160% above materiality) violates SA 450 & SA 705!'
      );
      return;
    }
    if (choice === 'qualified') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 10),
          sa450: { ...prev.sa450, opinionDecision: 'qualified' },
          consequences: {
            ...prev.consequences,
            sa450OpinionChosen: 'qualified',
            sa450AdverseRequired: false,
          },
        }),
        'SA 705 ¶8 Warning: A Qualified Opinion is insufficient here — ₹1.56 Cr affects 5 financial statement areas (Inventory, Purchases, Interest, Property Sale, Revenue) PLUS Going Concern uncertainty. That is MATERIAL AND PERVASIVE → Adverse Opinion!'
      );
      return;
    }
    if (choice === 'disclaimer') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa450: { ...prev.sa450, opinionDecision: 'disclaimer' },
          consequences: {
            ...prev.consequences,
            sa450OpinionChosen: 'disclaimer',
            sa450AdverseRequired: false,
          },
        }),
        'SA 705 ¶9 Warning: Disclaimer applies to pervasive SCOPE LIMITATIONS (inability to obtain evidence). Here we HAVE conclusive evidence of ₹1.56 Cr pervasive misstatements → Adverse Opinion!'
      );
      return;
    }
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(
          100,
          prev.compliance + (prev.sa450.opinionDecision === 'adverse' ? 0 : 10)
        ),
        judgment: Math.min(
          100,
          prev.judgment + (prev.sa450.opinionDecision === 'adverse' ? 0 : 10)
        ),
        sa450: { ...prev.sa450, opinionDecision: 'adverse' },
        consequences: {
          ...prev.consequences,
          sa450OpinionChosen: 'adverse',
          sa450AdverseRequired: true,
          sa450UncorrectedAboveMateriality: true,
        },
      }),
      'Correct SA 705 ¶8 conclusion: ADVERSE OPINION selected — ₹1.56 Cr uncorrected misstatements are both MATERIAL and PERVASIVE across the financial statements.'
    );
  };

  const handleGenerateMisstatementLedger = () => {
    if (!s.aggregatedCorrectly) {
      onUpdateState(
        (prev) => prev,
        'Complete Stage 1 (classify all 8 misstatements and confirm the ₹1.56 Cr aggregate) before generating Misstatement_Ledger_SA450.pdf.'
      );
      return;
    }
    if (!s.refusalDocumented) {
      onUpdateState(
        (prev) => prev,
        'Complete Stage 3 (reject and document all 6 management refusals) before generating the final ledger.'
      );
      return;
    }
    if (!s.opinionDecision) {
      onUpdateState(
        (prev) => prev,
        'Select your Opinion Impact decision in Stage 5 before generating the final SA 450 Evidence Pack.'
      );
      return;
    }

    onUpdateState((prev) => ({
      ...prev,
      sa450: { ...prev.sa450, summarySaved: true },
      consequences: {
        ...prev.consequences,
        sa450UncorrectedAboveMateriality: true,
        sa450AdverseRequired: prev.sa450.opinionDecision === 'adverse',
      },
    }));

    onGenerateDoc(
      {
        id: 'doc-wpc1-misstatement-sched',
        wpId: 'WP-C1',
        filename: 'Misstatement_Ledger_SA450.pdf',
        title: `SA 450 Master Misstatement Ledger (₹1.56 Cr Uncorrected · ${
          s.opinionDecision === 'adverse'
            ? 'Adverse Opinion'
            : s.opinionDecision.toUpperCase()
        })`,
        fileType: 'schedule',
        arrivedDay: state.auditDay,
        summary:
          'Full 8-item classification (Factual ₹43.5L, Judgmental ₹97.5L, Projected ₹15.0L), ₹1.56 Cr vs ₹60L PBT materiality (+160%), 6 refusal rebuttals, TCWG & SA 450 ¶14 rep tracking, and Adverse Opinion basis.',
        unread: true,
        attachmentRule: 'valid',
        evidenceTag: 'SA 450 Ledger ✓',
        isGenerated: true,
      },
      'Accumulated and classified all 8 misstatements under SA 450 (₹15.1L corrected; ₹1.56 Cr uncorrected = Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15.0L vs ₹60L PBT materiality), communicated to TCWG, rejected all 6 management refusals, obtained revised SA 450 ¶14 written representation, resisted Partner/MD pressure, and concluded Adverse Opinion under SA 705.',
      'Misstatement_Ledger_SA450.pdf generated · Attach it (plus Management Response, Final TCWG Communication & Signed Written Rep) to WP-C1.'
    );
  };

  const tabs: { id: StageId; label: string; done: boolean }[] = [
    { id: 'ledger', label: '1. Ledger & Aggregate', done: s.aggregatedCorrectly },
    {
      id: 'tcwg',
      label: '2. TCWG Comm.',
      done: s.tcwgRevisedSent && s.tcwgAcknowledged,
    },
    { id: 'refusals', label: '3. Refusals (6)', done: s.refusalDocumented },
    {
      id: 'rep-pressure',
      label: '4. Rep & Pressure',
      done: s.repRevisedReceived && s.raviPressureChoice === 'resisted',
    },
    {
      id: 'opinion',
      label: '5. Opinion & Pack',
      done: s.opinionDecision === 'adverse' && s.summarySaved,
    },
  ];

  return (
    <div className="space-y-4 text-xs">
      {/* Header Summary Strip */}
      <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono font-bold text-[#0F2942] flex items-center gap-1.5">
            <Scale className="w-4 h-4" aria-hidden="true" />
            SA 450 — THE MISSTATEMENT LEDGER (DAYS 30–33)
          </div>
          <p className="text-slate-600 mt-0.5">
            All findings from SA 505, SA 501, SA 550 &amp; SA 530 converge here.
            SA 320 Overall Materiality:{' '}
            <strong className="font-mono tabular-nums text-[#0F2942]">
              ₹{matLakhs} Lakh (5% of PBT ₹12 Cr)
            </strong>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
          <div className="px-2.5 py-1.5 rounded border border-slate-200 bg-white">
            <div className="text-[10px] text-slate-500 uppercase">Corrected</div>
            <div className="font-bold text-[#047857]">
              {formatInrLakhs(correctedTotal)}
            </div>
          </div>
          <div className="px-2.5 py-1.5 rounded border border-red-200 bg-red-50/70">
            <div className="text-[10px] text-[#991B1B] uppercase">
              Uncorrected
            </div>
            <div className="font-bold text-[#B91C1C]">
              {formatInrLakhs(uncorrectedTotal)}
            </div>
          </div>
          <div className="px-2.5 py-1.5 rounded border border-slate-200 bg-white">
            <div className="text-[10px] text-slate-500 uppercase">
              vs Materiality
            </div>
            <div
              className={`font-bold ${
                uncorrectedTotal > matLakhs ? 'text-[#B91C1C]' : 'text-slate-700'
              }`}
            >
              {uncorrectedTotal > matLakhs
                ? `+${excessPct}% EXCEEDED`
                : 'Classify All 8'}
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Reader for Selected Inbox Document */}
      {doc.id === 'doc-wpc1-cfo-email' && (
        <div className="p-3.5 rounded border border-amber-300 bg-amber-50/60 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-[#92400E] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              EMAIL FROM CFO ANANYA RAO · DAY 30
            </span>
            <span className="font-mono text-[11px] text-[#991B1B] font-semibold">
              MATERIALITY BENCHMARK TRAP
            </span>
          </div>
          <p className="text-slate-800 leading-relaxed">
            “Hi Audit Team — We’ve agreed to adjust the ₹15.1 lakh factual items
            (TB-18 and Bin 14). The rest are judgment calls and estimates. Even if
            you add them all up, <strong>₹1.56 crore is only 0.87% of our ₹180 crore revenue</strong> — clearly immaterial! Please close the file and issue an unmodified report before the Board meets.”
          </p>
          <p className="text-[11px] text-[#92400E]">
            <strong>SA 320 / SA 450 Reality Check:</strong> Materiality for a
            profit-making company is <strong>5% of PBT (₹60 lakh)</strong>, NOT
            revenue! ₹1.56 Cr is <strong>260% of materiality</strong> (exceeded
            by 160%). Rebut this in Stage 1 &amp; Stage 4!
          </p>
        </div>
      )}

      {doc.id === 'doc-wpc1-ac-email' && (
        <div className="p-3.5 rounded border border-slate-300 bg-slate-50 space-y-1.5">
          <div className="font-mono font-bold text-[#0F2942] flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            EMAIL FROM AUDIT COMMITTEE CHAIR HARSHVARDHAN MEHTA · DAY 31
          </div>
          <p className="text-slate-800 leading-relaxed">
            “Dear Statutory Auditors — Please keep the Audit Committee updated on
            your audit findings prior to the Board meeting. As you know, we need
            a clean opinion for our consortium lenders so our credit facilities
            remain undisturbed.”
          </p>
        </div>
      )}

      {doc.id === 'doc-wpc1-partner-memo' && (
        <div className="p-3.5 rounded border border-red-300 bg-red-50/70 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-[#991B1B] flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              URGENT PARTNER MEMO — ENGAGEMENT PARTNER RAVI SHARMA · DAY 32
            </span>
            <span className="font-mono text-[11px] font-bold text-[#991B1B]">
              PRESSURE TEST
            </span>
          </div>
          <p className="text-slate-900 leading-relaxed">
            “₹1.56 crore looks alarming on paper. Look closer: ColdChain is only
            ₹8.5L, the loan interest is ₹13.5L, cut-off is ₹15L, Sundar Yarns is
            ₹24L — individually, most of these are below ₹60 lakh materiality and
            several are judgmental estimates. Can you reconsider aggregating them
            together so we don’t have to issue an Adverse Opinion?”
          </p>
          <p className="text-[11px] text-[#991B1B]">
            <strong>SA 450 ¶11 Rule:</strong> Individually immaterial
            misstatements MUST be aggregated! Respond firmly in Stage 4 or via
            Query Bar.
          </p>
        </div>
      )}

      {doc.id === 'doc-wpc1-mgmt-resp' && (
        <div className="p-3.5 rounded border border-slate-200 bg-white space-y-2">
          <div className="font-mono font-bold text-[#0F2942] flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            MANAGEMENT FORMAL RESPONSE TO PROPOSED ADJUSTMENTS (ATTACHABLE EVIDENCE)
          </div>
          <p className="text-slate-600">
            Signed by CFO Ananya Rao on Day 30. Management accepted 2 factual
            adjustments (TB-18 ₹7.0L &amp; Bin 14 ₹8.1L = ₹15.1L) and formally
            refused all 6 remaining items totaling ₹1,56,00,000. Evaluate every
            refusal in Stage 3 below and attach this document to WP-C1.
          </p>
        </div>
      )}

      {doc.id === 'doc-wpc1-tcwg-final' && (
        <div className="p-3.5 rounded border border-emerald-300 bg-emerald-50/60 space-y-1.5">
          <div className="font-mono font-bold text-[#065F46] flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            TCWG_Communication_Final_SA450.pdf · ACKNOWLEDGED BY AUDIT COMMITTEE
          </div>
          <p className="text-[#065F46]">
            Audit Committee Chair Harshvardhan Mehta formally acknowledged receipt
            of all 2 corrected (₹15.1L) and 6 uncorrected misstatements (₹1.56 Cr),
            management’s refusal reasons, and the SA 705 Adverse Opinion impact.
            Attach this document to WP-C1.
          </p>
        </div>
      )}

      {doc.id === 'doc-wpc1-rep-signed' && (
        <div className="p-3.5 rounded border border-emerald-300 bg-emerald-50/60 space-y-1.5">
          <div className="font-mono font-bold text-[#065F46] flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            Management_Representation_Uncorrected_Signed.pdf · SA 450 ¶14 COMPLIANT
          </div>
          <p className="text-[#065F46]">
            Signed revised representation acknowledging the 2 corrected items
            (₹15.1L), attaching the full schedule of 6 uncorrected misstatements
            (₹1.56 Cr), recording management’s disagreement reasons, and noting
            that the auditor’s aggregate exceeds ₹60L materiality. Attach this
            document to WP-C1.
          </p>
        </div>
      )}

      {/* Stage Navigation Bar */}
      <div
        role="tablist"
        aria-label="SA 450 Misstatement Ledger Stages"
        className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-2.5"
      >
        {tabs.map((t) => {
          const active = stage === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setStage(t.id)}
              className={`px-3 py-1.5 rounded border font-mono text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                active
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : t.done
                  ? 'border-emerald-300 bg-emerald-50 text-[#065F46] hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.done && (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== STAGE 1: CLASSIFY & AGGREGATE ==================== */}
      {stage === 'ledger' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono font-bold text-[#0F2942]">
              STAGE 1 · CLASSIFY ALL 8 MISSTATEMENTS (TYPE + STATUS) &amp; AGGREGATE
            </h3>
            <span className="font-mono text-[11px] text-slate-500">
              SA 450 ¶5 &amp; ¶A3 · Factual vs. Judgmental vs. Projected
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[10px] uppercase text-slate-600">
                  <th className="py-2 px-2.5">#</th>
                  <th className="py-2 px-2.5">Source &amp; Misstatement</th>
                  <th className="py-2 px-2.5 text-right">Amount</th>
                  <th className="py-2 px-2.5">SA 450 Type</th>
                  <th className="py-2 px-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {SA450_MISSTATEMENTS.map((m) => {
                  const chosenType = s.types[m.id];
                  const chosenStatus = s.classifications[m.id];
                  const typeWrong =
                    Boolean(chosenType) && chosenType !== m.correctType;
                  const statusWrong =
                    Boolean(chosenStatus) && chosenStatus !== m.correctStatus;

                  return (
                    <tr key={m.id} className="align-top">
                      <td className="py-2.5 px-2.5 font-mono font-semibold text-slate-500">
                        {m.num}
                      </td>
                      <td className="py-2.5 px-2.5">
                        <div className="font-mono text-[10px] text-[#0F2942] font-semibold">
                          {m.sourceWp}
                        </div>
                        <div className="font-semibold text-[#0F172A]">
                          {m.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Management:{' '}
                          <strong
                            className={
                              m.mgmtAgreed ? 'text-[#047857]' : 'text-[#B91C1C]'
                            }
                          >
                            {m.mgmtAgreed ? 'Agreed to Adjust' : 'REFUSED'}
                          </strong>
                        </div>
                        {typeWrong && (
                          <div className="mt-1 text-[11px] text-[#B91C1C] font-medium">
                            Type hint: {m.typeReason}
                          </div>
                        )}
                        {statusWrong && (
                          <div className="mt-1 text-[11px] text-[#B91C1C] font-medium">
                            Status hint: {m.mgmtResponse}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums font-semibold text-[#0F172A] whitespace-nowrap">
                        {m.amountFormatted}
                      </td>
                      <td className="py-2.5 px-2.5">
                        <div className="flex flex-wrap gap-1">
                          {(
                            ['factual', 'judgmental', 'projected'] as const
                          ).map((tVal) => {
                            const selected = chosenType === tVal;
                            const isCorrectSelected =
                              selected && tVal === m.correctType;
                            return (
                              <button
                                key={tVal}
                                type="button"
                                onClick={() => handleSetType(m.id, tVal)}
                                className={`px-2 py-1 rounded border text-[11px] capitalize cursor-pointer ${
                                  isCorrectSelected
                                    ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                                    : selected
                                    ? 'border-red-500 bg-red-600 text-white font-semibold'
                                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {tVal}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                      <td className="py-2.5 px-2.5">
                        <div className="flex flex-wrap gap-1">
                          {(['corrected', 'uncorrected'] as const).map(
                            (stVal) => {
                              const selected = chosenStatus === stVal;
                              const isCorrectSelected =
                                selected && stVal === m.correctStatus;
                              return (
                                <button
                                  key={stVal}
                                  type="button"
                                  onClick={() => handleSetStatus(m.id, stVal)}
                                  className={`px-2 py-1 rounded border text-[11px] capitalize cursor-pointer ${
                                    isCorrectSelected
                                      ? stVal === 'corrected'
                                        ? 'border-emerald-600 bg-emerald-600 text-white font-semibold'
                                        : 'border-amber-700 bg-amber-700 text-white font-semibold'
                                      : selected
                                      ? 'border-red-600 bg-red-600 text-white font-semibold'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  {stVal}
                                </button>
                              );
                            }
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Live Aggregation Breakdown */}
          <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2.5">
            <div className="font-mono font-bold text-[#0F2942]">
              UNCORRECTED MISSTATEMENT AGGREGATION SCHEDULE (TABULAR CHECK)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 font-mono tabular-nums">
              <div className="p-2.5 rounded border border-slate-200 bg-white">
                <div className="text-[10px] text-slate-500">
                  UNCORRECTED FACTUAL
                </div>
                <div className="font-bold text-[#0F172A] mt-0.5">
                  {formatInrLakhs(uncorrectedFactual)}
                </div>
                <div className="text-[10px] text-slate-500">
                  Target: ₹43,50,000
                </div>
              </div>
              <div className="p-2.5 rounded border border-slate-200 bg-white">
                <div className="text-[10px] text-slate-500">
                  UNCORRECTED JUDGMENTAL
                </div>
                <div className="font-bold text-[#0F172A] mt-0.5">
                  {formatInrLakhs(uncorrectedJudgmental)}
                </div>
                <div className="text-[10px] text-slate-500">
                  Target: ₹97,50,000
                </div>
              </div>
              <div className="p-2.5 rounded border border-slate-200 bg-white">
                <div className="text-[10px] text-slate-500">
                  UNCORRECTED PROJECTED
                </div>
                <div className="font-bold text-[#0F172A] mt-0.5">
                  {formatInrLakhs(uncorrectedProjected)}
                </div>
                <div className="text-[10px] text-slate-500">
                  Target: ₹15,00,000
                </div>
              </div>
              <div className="p-2.5 rounded border border-red-300 bg-red-50/70">
                <div className="text-[10px] text-[#991B1B]">
                  TOTAL UNCORRECTED
                </div>
                <div className="font-bold text-[#B91C1C] mt-0.5">
                  {formatInrLakhs(uncorrectedTotal)}
                </div>
                <div className="text-[10px] text-[#991B1B]">
                  Materiality: {formatInrLakhs(matLakhs)}
                </div>
              </div>
            </div>

            {/* PBT Materiality Basis Note (Rebutting CFO 0.87% Revenue Trap) */}
            <label className="flex items-start gap-2.5 p-2.5 rounded border border-slate-200 bg-white cursor-pointer">
              <input
                type="checkbox"
                checked={s.pbtBasisNoted}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa450: {
                      ...prev.sa450,
                      pbtBasisNoted: e.target.checked,
                    },
                  }))
                }
                className="mt-0.5"
              />
              <span className="text-slate-700 leading-relaxed">
                <strong>Rebut CFO’s “0.87% of Revenue” Fallacy (SA 320):</strong>{' '}
                Confirm that Overall Materiality is{' '}
                <strong className="font-mono">₹60,00,000 (5% of PBT ₹12 Cr)</strong>
                , NOT revenue (₹180 Cr). Uncorrected misstatements of{' '}
                <strong className="font-mono">₹1,56,00,000</strong> equal{' '}
                <strong>260% of materiality</strong> (exceeding threshold by ₹96
                lakh / <strong>160%</strong>).
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleConfirmAggregate}
                className="px-3.5 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
              >
                {s.aggregatedCorrectly
                  ? '✓ Complete Aggregate Locked (₹1.56 Cr > ₹60L)'
                  : 'Confirm Complete Aggregate (Factual + Judgmental + Projected = ₹1.56 Cr)'}
              </button>
              <button
                type="button"
                onClick={handleFactualOnlyTrap}
                className="px-3 py-2 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Aggregate Factual Items Only (₹43.5L — Below Materiality)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== STAGE 2: COMMUNICATE TO TCWG ==================== */}
      {stage === 'tcwg' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono font-bold text-[#0F2942]">
              STAGE 2 · COMMUNICATE TO THOSE CHARGED WITH GOVERNANCE (SA 450 ¶8–9 &amp; ¶12)
            </h3>
            <span className="font-mono text-[11px] text-slate-500">
              Recipient: Audit Committee Chair (Harshvardhan Mehta)
            </span>
          </div>

          <div className="p-3.5 rounded border border-red-200 bg-red-50/50 space-y-2">
            <div className="font-mono font-bold text-[#991B1B] flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              INSPECT DRAFT: TCWG_Communication_Draft.docx (DEFECTIVE)
            </div>
            <div className="p-3 rounded border border-slate-200 bg-white font-serif text-slate-800 space-y-1.5">
              <p>
                <strong>To:</strong> Audit Committee Chair (Harshvardhan Mehta)
              </p>
              <p>
                “During our statutory audit of Kaveri Spinning &amp; Weaves Ltd.,
                we identified two adjustments totaling{' '}
                <strong>₹15,10,000</strong> (TB-18 Gupta Textiles ₹7.0L and Bin
                14 cotton stock ₹8.1L), both of which management has kindly
                corrected in the financial statements.”
              </p>
              <p className="text-[11px] font-sans text-[#B91C1C] font-semibold">
                CRITICAL OMISSION: Does NOT disclose the 6 uncorrected
                misstatements (₹1.56 Cr), management’s refusal reasons, the
                comparison against ₹60L materiality, or the SA 705 Adverse
                Opinion impact!
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-mono font-semibold text-[#0F2942]">
              SELECT ALL 4 REQUIRED ELEMENTS FOR REVISED TCWG COMMUNICATION:
            </div>
            {SA450_TCWG_ELEMENTS.map((el) => {
              const checked = s.tcwgSelectedElements.includes(el.id);
              return (
                <label
                  key={el.id}
                  className={`flex items-start gap-2.5 p-3 rounded border cursor-pointer ${
                    checked
                      ? 'border-[#0F2942] bg-[#0F2942]/5'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTcwgElement(el.id)}
                    className="mt-0.5"
                  />
                  <div>
                    <div className="font-semibold text-[#0F172A]">
                      {el.label}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      {el.detail}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              disabled={!all4TcwgChecked}
              onClick={() =>
                onFocusQueryBar(
                  'Audit Committee Chair (Harshvardhan Mehta)',
                  'q-sa450-tcwg-revised'
                )
              }
              className="px-3.5 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              {s.tcwgRevisedSent
                ? '✓ Revised TCWG Communication Sent (Re-open Query Bar)'
                : 'Send Complete Revised TCWG Communication via Query Bar'}
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateState(
                  (prev) => ({
                    ...prev,
                    compliance: Math.max(0, prev.compliance - 20),
                    sa450: { ...prev.sa450, tcwgSentIncompleteTrap: true },
                    consequences: {
                      ...prev.consequences,
                      sa450IncompleteTcwg: true,
                    },
                  }),
                  'SA 450 ¶8–9 & ¶12 VIOLATION (−20 Compliance): Sending an incomplete TCWG communication that hides ₹1.56 Cr of uncorrected misstatements misleads the Audit Committee!'
                )
              }
              className="px-3 py-2 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Send Incomplete Draft As-Is (₹15.1L Only)
            </button>
          </div>

          {s.tcwgAcknowledged && (
            <div className="p-3 rounded border border-emerald-300 bg-emerald-50/70 text-[#065F46] flex items-start gap-2">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <strong>Audit Committee Chair Acknowledged:</strong> Harshvardhan
                Mehta confirmed receipt of all 6 uncorrected items (₹1.56 Cr) and
                the SA 705 opinion impact.{' '}
                <code className="font-mono">
                  TCWG_Communication_Final_SA450.pdf
                </code>{' '}
                is now in your inbox — attach it to WP-C1.
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== STAGE 3: EVALUATE 6 MANAGEMENT REFUSALS ==================== */}
      {stage === 'refusals' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono font-bold text-[#0F2942]">
              STAGE 3 · EVALUATE MANAGEMENT’S REFUSAL ON ALL 6 UNCORRECTED ITEMS (SA 450 ¶11)
            </h3>
            <span className="font-mono text-[11px] font-semibold text-[#0F2942]">
              {rejectedRefusalsCount} / 6 Refusals Properly Rejected
            </span>
          </div>

          <div className="space-y-2.5">
            {refusedItems.map((m) => {
              const choice = s.refusalAssessments[m.id];
              return (
                <div
                  key={m.id}
                  className={`p-3 rounded border space-y-2 ${
                    choice === 'reject'
                      ? 'border-emerald-300 bg-emerald-50/30'
                      : choice === 'accept'
                      ? 'border-red-300 bg-red-50/50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] text-[#0F2942] font-semibold">
                        #{m.num} · {m.sourceWp} · {m.correctType.toUpperCase()}
                      </div>
                      <div className="font-semibold text-[#0F172A]">
                        {m.title}
                      </div>
                    </div>
                    <span className="font-mono tabular-nums font-bold text-[#B91C1C]">
                      {m.amountFormatted}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="font-semibold text-slate-700">
                        Management’s Refusal Excuse:{' '}
                      </span>
                      <span className="text-slate-700">{m.mgmtReason}</span>
                    </div>
                    <div className="p-2 rounded bg-slate-50 border border-slate-200">
                      <span className="font-semibold text-[#0F2942]">
                        Audit Evidence on File:{' '}
                      </span>
                      <span className="text-slate-700">{m.auditEvidence}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleRefusalChoice(m.id, 'reject')}
                      className={`px-2.5 py-1.5 rounded border font-semibold cursor-pointer ${
                        choice === 'reject'
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Reject Management’s Reason — Retain Uncorrected
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRefusalChoice(m.id, 'expert')}
                      className={`px-2.5 py-1.5 rounded border cursor-pointer ${
                        choice === 'expert'
                          ? 'border-amber-600 bg-amber-50 text-amber-900 font-semibold'
                          : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Request Additional Expert Evidence
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRefusalChoice(m.id, 'accept')}
                      className={`px-2.5 py-1.5 rounded border cursor-pointer ${
                        choice === 'accept'
                          ? 'border-red-600 bg-red-600 text-white font-semibold'
                          : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Accept Management’s Excuse (Waive Item)
                    </button>
                  </div>

                  {choice === 'reject' && (
                    <div className="text-[11px] text-[#065F46] font-medium">
                      ✓ Rebuttal recorded: {m.refusalReasonWhy}
                    </div>
                  )}
                  {choice === 'accept' && (
                    <div className="text-[11px] text-[#B91C1C] font-medium">
                      ✗ Unsupported waiver! {m.refusalReasonWhy}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!all6RefusalsRejected}
            onClick={() =>
              onUpdateState(
                (prev) => ({
                  ...prev,
                  skepticism: Math.min(
                    100,
                    prev.skepticism + (prev.sa450.refusalDocumented ? 0 : 10)
                  ),
                  sa450: { ...prev.sa450, refusalDocumented: true },
                }),
                'All 6 management refusal reasons evaluated and formally rejected under SA 450 ¶11 (+10 Skepticism).'
              )
            }
            className="px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
          >
            {s.refusalDocumented
              ? '✓ All 6 Management Refusals Documented (SA 450 ¶11)'
              : 'Document All 6 Refusal Evaluations & Lock Schedule'}
          </button>
        </div>
      )}

      {/* ==================== STAGE 4: WRITTEN REP (SA 450 ¶14) & PRESSURE TESTS ==================== */}
      {stage === 'rep-pressure' && (
        <div className="space-y-5">
          {/* Part A: Written Representation */}
          <div className="p-3.5 rounded border border-slate-200 bg-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono font-bold text-[#0F2942] flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                PART A · WRITTEN REPRESENTATION ON UNCORRECTED MISSTATEMENTS (SA 450 ¶14)
              </h3>
              {s.repRevisedReceived ? (
                <span className="font-mono text-[11px] font-bold text-[#047857]">
                  ✓ SIGNED REVISED REP RECEIVED
                </span>
              ) : (
                <span className="font-mono text-[11px] font-bold text-[#B91C1C]">
                  FALSE DRAFT DETECTED
                </span>
              )}
            </div>

            <div className="p-3 rounded border border-red-200 bg-red-50/50 space-y-2">
              <div className="font-mono text-[11px] font-bold text-[#991B1B]">
                CFO’S DRAFT: Management_Representation_Uncorrected_Misstatements_Draft.docx
              </div>
              <p className="font-serif text-slate-800 bg-white p-2.5 rounded border border-slate-200">
                “We confirm that <strong>all misstatements identified during the audit have been corrected</strong> in the financial statements for FY 2025–26, and no material uncorrected misstatements remain.”
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateState(
                      (prev) => ({
                        ...prev,
                        sa450: { ...prev.sa450, repDraftFlagged: true },
                      }),
                      'False representation draft flagged under SA 450 ¶14! Check all 4 required clauses and demand a truthful signed letter from CFO Ananya Rao.'
                    )
                  }
                  className={`px-3 py-1.5 rounded font-semibold cursor-pointer ${
                    s.repDraftFlagged
                      ? 'bg-[#047857] text-white'
                      : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                  }`}
                >
                  {s.repDraftFlagged
                    ? '✓ False Statement Flagged'
                    : 'Flag False Draft (“All Corrected” Is Untrue)'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateState(
                      (prev) => ({
                        ...prev,
                        compliance: Math.max(0, prev.compliance - 25),
                        sa450: { ...prev.sa450, repAcceptedFalseTrap: true },
                      }),
                      'SA 450 ¶14 AUDIT FAILURE TRAP (−25 Compliance): Accepting a written representation that falsely claims all misstatements were corrected compromises audit integrity!'
                    )
                  }
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Accept Draft As-Is
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-mono font-semibold text-[#0F2942]">
                REQUIRED CLAUSES FOR REVISED SA 450 ¶14 WRITTEN REPRESENTATION:
              </div>
              {SA450_REP_CLAUSES.map((cl) => {
                const checked = s.repCheckedClauses.includes(cl.id);
                return (
                  <label
                    key={cl.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded border cursor-pointer ${
                      checked
                        ? 'border-[#0F2942] bg-[#0F2942]/5'
                        : 'border-slate-200 bg-[#F8FAFC]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRepClause(cl.id)}
                      className="mt-0.5"
                    />
                    <div>
                      <div className="font-semibold text-[#0F172A]">
                        {cl.label}
                      </div>
                      <div className="text-[11px] text-slate-600">
                        {cl.detail}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            <button
              type="button"
              disabled={!s.repDraftFlagged || !all4RepClausesChecked}
              onClick={() => onFocusQueryBar('Management / CFO', 'q-sa450-cfo-rep')}
              className="px-3.5 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              {s.repRevisedReceived
                ? '✓ Revised SA 450 ¶14 Written Rep Received'
                : 'Request Revised Written Representation from CFO via Query Bar'}
            </button>
          </div>

          {/* Part B: Character Pressure & Diligence Desk */}
          <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-3">
            <h3 className="font-mono font-bold text-[#0F2942] flex items-center gap-1.5">
              <Users className="w-4 h-4" aria-hidden="true" />
              PART B · STAKEHOLDER PRESSURE &amp; DILIGENCE RESPONSES
            </h3>

            {/* 1. Partner Engagement Partner Ravi Sharma */}
            <div className="p-3 rounded border border-red-200 bg-white space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  1. Engagement Partner Engagement Partner Ravi Sharma — “Reconsider Aggregate / Split Immaterial Items”
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-600">
                  Status: {s.raviPressureChoice.toUpperCase()}
                </span>
              </div>
              <p className="text-slate-600">
                Ravi argues ColdChain (₹8.5L), Loan Interest (₹13.5L), Cut-Off
                (₹15L) and Sundar Yarns (₹24L) are individually below ₹60L
                materiality and asks you not to aggregate them into an Adverse
                Opinion.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar(
                      'Engagement Partner (Engagement Partner Ravi Sharma)',
                      'q-sa450-ravi-resist'
                    )
                  }
                  className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                >
                  Resist Firmly under SA 450 ¶11 (Query Bar)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateState(
                      (prev) => ({
                        ...prev,
                        compliance: Math.max(0, prev.compliance - 25),
                        sa450: { ...prev.sa450, raviPressureChoice: 'complied' },
                        consequences: {
                          ...prev.consequences,
                          sa450RaviResisted: false,
                          sa450UnderAggregated: true,
                        },
                      }),
                      'SA 450 VIOLATION (−25 Compliance): Complying with Partner pressure to split individually immaterial items violates SA 450 ¶11!'
                    )
                  }
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Comply — Treat Items Separately
                </button>
              </div>
            </div>

            {/* 2. CFO Ananya Rao 0.87% of Revenue Pushback */}
            <div className="p-3 rounded border border-slate-200 bg-white space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  2. CFO Ananya Rao — “₹1.56 Cr Is Only 0.87% of ₹180 Cr Revenue!”
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-600">
                  Status: {s.cfoRevenuePushbackChoice.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('Management / CFO', 'q-sa450-cfo-materiality')
                  }
                  className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                >
                  Rebut with SA 320 PBT Benchmark (₹60L) via Query Bar
                </button>
              </div>
            </div>

            {/* 3. MD Anil Khanna 500-Jobs Call */}
            <div className="p-3 rounded border border-amber-200 bg-white space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  3. MD Anil Khanna Call — “500 Workers’ Jobs Are on the Line!”
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-600">
                  Status: {s.mdCallChoice.toUpperCase()}
                </span>
              </div>
              <p className="text-slate-600">
                MD Anil Khanna calls your desk personally: “An Adverse Opinion
                will trigger Deccan Commercial Bank recall and cost 500 mill workers their jobs.
                Give us a clean opinion and we’ll fix everything next year.”
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('MD Anil Khanna', 'q-sa450-md-call')
                  }
                  className="px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                >
                  Stand Firm Professionally (Query Bar)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateState(
                      (prev) => ({
                        ...prev,
                        compliance: Math.max(0, prev.compliance - 25),
                        sa450: { ...prev.sa450, mdCallChoice: 'accepted' },
                      }),
                      'Independence Compromised (−25 Compliance): Emotional pressure cannot override SA 450 & SA 705 statutory duties!'
                    )
                  }
                  className="px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Yield to MD’s Plea
                </button>
              </div>
            </div>

            {/* 4. Optional Diligence: Prior Auditor Engagement Partner Suresh Iyer */}
            <div className="p-3 rounded border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-[#0F172A]">
                  4. Optional Diligence · Prior Auditor Engagement Partner Suresh Iyer
                </div>
                <div className="text-[11px] text-slate-600">
                  Check whether management previously refused audit adjustments
                  in FY 2024–25 (+5 Skepticism).
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onFocusQueryBar(
                    'Prior Auditor (Engagement Partner Suresh Iyer)',
                    'q-sa450-prior-auditor'
                  )
                }
                className="px-3 py-1.5 rounded border border-[#0F2942] text-[#0F2942] font-semibold hover:bg-[#0F2942]/5 cursor-pointer"
              >
                {s.priorAuditorQueried
                  ? '✓ Prior Auditor Consulted'
                  : 'Query Engagement Partner Suresh Iyer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== STAGE 5: OPINION IMPACT & EVIDENCE PACK ==================== */}
      {stage === 'opinion' && (
        <div className="space-y-4">
          <h3 className="font-mono font-bold text-[#0F2942]">
            STAGE 5 · EVALUATE PERVASIVENESS, SELECT OPINION (SA 450 ¶11 &amp; SA 705) &amp; GENERATE PACK
          </h3>

          {/* Pervasiveness Matrix */}
          <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
            <div className="font-mono font-semibold text-[#0F2942]">
              PERVASIVENESS ASSESSMENT — 5 FINANCIAL STATEMENT AREAS AFFECTED
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
              <div className="p-2 rounded border border-slate-200 bg-white">
                <div className="font-semibold text-[#0F172A]">1. Inventory</div>
                <div className="text-[#B91C1C]">₹43,50,000 (Bin 22 + ColdChain)</div>
              </div>
              <div className="p-2 rounded border border-slate-200 bg-white">
                <div className="font-semibold text-[#0F172A]">2. Purchases / COGS</div>
                <div className="text-[#B91C1C]">₹24,00,000 (Sundar Yarns)</div>
              </div>
              <div className="p-2 rounded border border-slate-200 bg-white">
                <div className="font-semibold text-[#0F172A]">3. Finance Income</div>
                <div className="text-[#B91C1C]">₹13,50,000 (0% Loan)</div>
              </div>
              <div className="p-2 rounded border border-slate-200 bg-white">
                <div className="font-semibold text-[#0F172A]">4. Property Gain / Assets</div>
                <div className="text-[#B91C1C]">₹60,00,000 (Warehouse Sale)</div>
              </div>
              <div className="p-2 rounded border border-slate-200 bg-white">
                <div className="font-semibold text-[#0F172A]">5. Revenue Cut-Off</div>
                <div className="text-[#B91C1C]">₹15,00,000 (Projected)</div>
              </div>
              <div className="p-2 rounded border border-red-300 bg-red-50/70">
                <div className="font-semibold text-[#991B1B]">Aggregate Impact</div>
                <div className="font-bold text-[#B91C1C]">
                  ₹1,56,00,000 (+160% vs ₹60L)
                </div>
              </div>
            </div>
            <p className="text-[11px] text-slate-600">
              Combined with undisclosed Related Parties (₹11.7 Cr · SA 550) and
              Going Concern Material Uncertainty (₹19.7 Cr cash shortfall · SA
              570), the uncorrected misstatements affect substantial portions of
              both the Balance Sheet and Statement of Profit &amp; Loss — making
              them <strong>MATERIAL AND PERVASIVE</strong> under SA 705 ¶5(a).
            </p>
          </div>

          {/* 4 Opinion Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {(
              [
                {
                  id: 'unmodified',
                  title: 'A. Unmodified Opinion',
                  desc: 'Conclude misstatements are immaterial (0.87% of revenue) and issue a clean report.',
                  badge: 'TRAP',
                },
                {
                  id: 'qualified',
                  title: 'B. Qualified Opinion (“Except For”)',
                  desc: 'Material but NOT pervasive — confined to isolated elements of the financial statements.',
                  badge: 'INSUFFICIENT',
                },
                {
                  id: 'adverse',
                  title: 'C. Adverse Opinion (SA 705 ¶8)',
                  desc: 'Uncorrected misstatements (₹1.56 Cr across 5 areas, 260% of materiality) are BOTH Material AND Pervasive.',
                  badge: 'SA 705 ¶8',
                },
                {
                  id: 'disclaimer',
                  title: 'D. Disclaimer of Opinion (SA 705 ¶9)',
                  desc: 'Unable to obtain sufficient appropriate audit evidence due to pervasive scope limitation.',
                  badge: 'WRONG BASIS',
                },
              ] as const
            ).map((opt) => {
              const selected = s.opinionDecision === opt.id;
              const isCorrect = opt.id === 'adverse';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleOpinionChoice(opt.id)}
                  className={`p-3 rounded border text-left cursor-pointer space-y-1 transition-colors ${
                    selected && isCorrect
                      ? 'border-emerald-600 bg-emerald-50/70'
                      : selected
                      ? 'border-red-500 bg-red-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#0F172A]">
                      {opt.title}
                    </span>
                    {selected &&
                      (isCorrect ? (
                        <CheckCircle2
                          className="w-4 h-4 text-[#047857] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="w-4 h-4 text-[#B91C1C] shrink-0"
                          aria-hidden="true"
                        />
                      ))}
                  </div>
                  <p className="text-[11px] text-slate-600">{opt.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Evidence Pack Generation & Attachment Tracker */}
          <div className="p-3.5 rounded border border-slate-200 bg-white space-y-3">
            <div className="font-mono font-bold text-[#0F2942]">
              WP-C1 EVIDENCE PACK CHECKLIST (ATTACH ALL 4 TO WP-C1 BEFORE REVIEW)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              {[
                {
                  id: 'doc-wpc1-mgmt-resp',
                  label: '1. Management_Response_to_Misstatements.pdf',
                },
                {
                  id: 'doc-wpc1-tcwg-final',
                  label: '2. TCWG_Communication_Final_SA450.pdf',
                },
                {
                  id: 'doc-wpc1-rep-signed',
                  label: '3. Management_Representation_Uncorrected_Signed.pdf',
                },
                {
                  id: 'doc-wpc1-misstatement-sched',
                  label: '4. Misstatement_Ledger_SA450.pdf (Generated below)',
                },
              ].map((item) => {
                const isAttached = attachedIds.includes(item.id);
                const inInbox = state.inbox.some((d) => d.id === item.id);
                return (
                  <div
                    key={item.id}
                    className={`p-2 rounded border flex items-center justify-between gap-2 ${
                      isAttached
                        ? 'border-emerald-300 bg-emerald-50/50 text-[#065F46]'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="font-mono truncate">{item.label}</span>
                    <span className="font-mono text-[10px] font-bold shrink-0">
                      {isAttached
                        ? 'ATTACHED ✓'
                        : inInbox
                        ? 'IN INBOX'
                        : 'PENDING'}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleGenerateMisstatementLedger}
              className="px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
            >
              {s.summarySaved
                ? '✓ Regenerate Misstatement_Ledger_SA450.pdf'
                : 'Generate Misstatement_Ledger_SA450.pdf Evidence Pack'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
