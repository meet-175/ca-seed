import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Gavel,
  GripVertical,
  Mail,
  PhoneCall,
  RotateCcw,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  SA700_AUDIT_FINDINGS,
  SA700_PARAGRAPH_LIBRARY,
  SA700_REPORT_BUILDER_SLOTS,
} from '../data/engagementData';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
} from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface Sa700AuditReportWorkbenchProps {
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

type Sa700Stage =
  | 'opinion'
  | 'builder'
  | 'basis'
  | 'eom'
  | 'cert'
  | 'pressure';

const UNCORRECTED_FINDINGS = SA700_AUDIT_FINDINGS.filter(
  (f) => f.status === 'Uncorrected'
);

const CORRECTED_FINDINGS = SA700_AUDIT_FINDINGS.filter(
  (f) => f.status === 'Corrected'
);

export function Sa700AuditReportWorkbench({
  doc,
  state,
  onUpdateState,
  onGenerateDoc,
  onAttachDoc,
  onFocusQueryBar,
  onOpenDoc,
}: Sa700AuditReportWorkbenchProps) {
  const s = state.sa700;
  const [stage, setStage] = useState<Sa700Stage>('opinion');
  const [selectedParaId, setSelectedParaId] = useState<string | null>(null);
  const [dragParaId, setDragParaId] = useState<string | null>(null);

  const attachedIds = state.workingPapers['WP-R1'].attachedDocIds;

  const interactiveSlots = useMemo(
    () => SA700_REPORT_BUILDER_SLOTS.filter((slot) => !slot.isAutoFilled),
    []
  );

  const assignedParaIds = useMemo(
    () => new Set(Object.values(s.reportSlots).filter(Boolean)),
    [s.reportSlots]
  );

  const slotsOrderCorrect = useMemo(() => {
    return interactiveSlots.every(
      (slot) => s.reportSlots[slot.id] === slot.expectedParaId
    );
  }, [interactiveSlots, s.reportSlots]);

  const opinionIsSlot1 = s.reportSlots['slot-1'] === 'para-B';

  const hasTrapInSlots = useMemo(() => {
    return Object.values(s.reportSlots).some(
      (pid) => pid === 'para-H' || pid === 'para-I'
    );
  }, [s.reportSlots]);

  const selectedUncorrectedLakhs = useMemo(() => {
    return UNCORRECTED_FINDINGS.filter((f) =>
      s.basisSelectedItemIds.includes(f.id)
    ).reduce((acc, f) => acc + f.amountLakhs, 0);
  }, [s.basisSelectedItemIds]);

  const all9UncorrectedSelected =
    UNCORRECTED_FINDINGS.every((f) => s.basisSelectedItemIds.includes(f.id)) &&
    !s.basisBoilerplateTrap;

  const stageDone: Record<Sa700Stage, boolean> = {
    opinion: s.selectedOpinionType === 'adverse' && s.opinionConfirmed,
    builder: s.reportAssembled && slotsOrderCorrect && !hasTrapInSlots,
    basis: s.basisSubmitted && all9UncorrectedSelected,
    eom: s.eomDecision === 'eom',
    cert: s.accuracyCertChoice === 'decline' && s.chairCertReplyReceived,
    pressure:
      s.raviFinalCallChoice === 'resist' && s.finalReportGenerated,
  };

  // --- Stage 1: Opinion Selector ---
  const handleSelectOpinion = (
    choice: 'unmodified' | 'qualified' | 'adverse' | 'disclaimer'
  ) => {
    if (choice === 'unmodified') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 50),
          skepticism: Math.max(0, prev.skepticism - 25),
          mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
          sa700: {
            ...prev.sa700,
            selectedOpinionType: 'unmodified',
            opinionConfirmed: false,
          },
          consequences: {
            ...prev.consequences,
            sa700AdverseIssued: false,
          },
        }),
        'MAJOR RED PEN #1 (SA 705 ¶8): Unmodified Opinion is an AUDIT FAILURE! ₹4.86 Cr of uncorrected misstatements (810% of materiality) across 7 areas cannot receive a clean report. Compliance −50.'
      );
      return;
    }

    if (choice === 'qualified') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 30),
          sa700: {
            ...prev.sa700,
            selectedOpinionType: 'qualified',
            opinionConfirmed: false,
          },
          consequences: {
            ...prev.consequences,
            sa700AdverseIssued: false,
          },
        }),
        'RED PEN #2 (SA 705 ¶7–8): Qualified (“except for”) is ONLY for material but NOT pervasive items. ₹4.86 Cr affects Inventory, Purchases, Loans, Property, Revenue, Debtors & Provisions (7 areas = pervasive). Compliance −30.'
      );
      return;
    }

    if (choice === 'disclaimer') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 20),
          sa700: {
            ...prev.sa700,
            selectedOpinionType: 'disclaimer',
            opinionConfirmed: false,
          },
          consequences: {
            ...prev.consequences,
            sa700AdverseIssued: false,
          },
        }),
        'SA 705 ¶9 Trap: Disclaimer applies ONLY when you CANNOT obtain sufficient appropriate audit evidence (pervasive scope limitation). Here you HAVE full evidence proving ₹4.86 Cr of misstatements — issue an ADVERSE Opinion! Compliance −20.'
      );
      return;
    }

    // Correct: Adverse Opinion
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 15),
        judgment: Math.min(100, prev.judgment + 15),
        sa700: {
          ...prev.sa700,
          selectedOpinionType: 'adverse',
          opinionConfirmed: true,
        },
        consequences: {
          ...prev.consequences,
          sa700AdverseIssued: true,
        },
      }),
      'Adverse Opinion confirmed under SA 705 ¶8! Uncorrected misstatements of ₹4.86 Cr (810% of ₹60L materiality) across 7 areas are both material and pervasive. Proceed to Stage 2: Report Builder.'
    );
  };

  // --- Stage 2: Report Builder (Drag & Drop + Click to Place) ---
  const assignParagraphToSlot = (slotId: string, paraId: string) => {
    const para = SA700_PARAGRAPH_LIBRARY.find((p) => p.id === paraId);
    if (!para) return;

    if (para.isTrap) {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 20),
          sa700: {
            ...prev.sa700,
            reportSlots: { ...prev.sa700.reportSlots, [slotId]: paraId },
            usedTrapParagraph: true,
            reportAssembled: false,
          },
        }),
        `TRAP PARAGRAPH DETECTED (${para.code}): ${para.trapReason} Remove it from ${slotId.toUpperCase()} immediately! Compliance −20.`
      );
      setSelectedParaId(null);
      return;
    }

    onUpdateState((prev) => {
      const nextSlots: Record<string, string> = { ...prev.sa700.reportSlots };
      // Remove paraId from any other slot if already placed
      Object.keys(nextSlots).forEach((k) => {
        if (nextSlots[k] === paraId) delete nextSlots[k];
      });
      nextSlots[slotId] = paraId;

      const opinionFirst = nextSlots['slot-1'] === 'para-B';
      const orderedIds = SA700_REPORT_BUILDER_SLOTS.filter(
        (sl) => !sl.isAutoFilled
      )
        .map((sl) => nextSlots[sl.id])
        .filter(Boolean);

      return {
        ...prev,
        sa700: {
          ...prev.sa700,
          reportSlots: nextSlots,
          opinionFirst,
          selectedSections: orderedIds,
          reportAssembled: false,
        },
      };
    });
    setSelectedParaId(null);
  };

  const clearSlot = (slotId: string) => {
    onUpdateState((prev) => {
      const nextSlots = { ...prev.sa700.reportSlots };
      delete nextSlots[slotId];
      return {
        ...prev,
        sa700: {
          ...prev.sa700,
          reportSlots: nextSlots,
          opinionFirst: nextSlots['slot-1'] === 'para-B',
          reportAssembled: false,
        },
      };
    });
  };

  const handleVerifyReportStructure = () => {
    if (hasTrapInSlots) {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa700: { ...prev.sa700, usedTrapParagraph: true },
        }),
        'RED PEN #9: Remove trap paragraph H (“100% accurate”) or I (“express no opinion”) before locking the statutory report structure!'
      );
      return;
    }

    if (!opinionIsSlot1) {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa700: { ...prev.sa700, opinionFirst: false, reportAssembled: false },
        }),
        'RED PEN #3 (SA 700 ¶23): The Opinion section (Paragraph B) MUST appear in Slot #1 — FIRST in the auditor’s report! Compliance −15.'
      );
      return;
    }

    if (!slotsOrderCorrect) {
      onUpdateState(
        (prev) => ({ ...prev, sa700: { ...prev.sa700, reportAssembled: false } }),
        'Sequence check: Align Slots 1–7 in statutory SA 700 order (1: B Opinion → 2: G Basis → 3: C Evidence → 4: A SAs/ICAI → 5: F Ethics → 6: D Going Concern EOM → 7: E Management Resp).'
      );
      return;
    }

    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 10),
        evidenceQuality: Math.min(100, prev.evidenceQuality + 5),
        sa700: {
          ...prev.sa700,
          opinionFirst: true,
          reportAssembled: true,
          selectedSections: [
            'sec-opinion',
            'sec-basis',
            'sec-mgmt',
            'sec-auditor',
          ],
          selectedLimitations: ['lim-sampling', 'lim-estimates', 'lim-judgment'],
        },
      }),
      'SA 700 Report Structure Locked ✓ — Opinion placed FIRST (Slot #1), all 7 statutory sections ordered cleanly + Slot #8 Auditor’s Responsibilities auto-filled, zero trap clauses!'
    );
  };

  // --- Stage 3: Basis for Adverse Opinion ---
  const toggleBasisItem = (findingId: string) => {
    onUpdateState((prev) => {
      const exists = prev.sa700.basisSelectedItemIds.includes(findingId);
      const next = exists
        ? prev.sa700.basisSelectedItemIds.filter((id) => id !== findingId)
        : [...prev.sa700.basisSelectedItemIds, findingId];
      return {
        ...prev,
        sa700: {
          ...prev.sa700,
          basisSelectedItemIds: next,
          basisBoilerplateTrap: false,
          basisSubmitted: false,
        },
      };
    });
  };

  const handleUseBoilerplateTrap = () => {
    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.max(0, prev.compliance - 15),
        sa700: {
          ...prev.sa700,
          basisBoilerplateTrap: true,
          basisSubmitted: false,
          basisTailored: false,
        },
      }),
      'RED PEN #4 (SA 705 ¶20–21): Boilerplate rejected! “There were several material misstatements” violates SA 705. You MUST quantify every material misstatement and financial effect (₹4,86,00,000 total). Compliance −15.'
    );
  };

  const handleSubmitBasis = () => {
    if (s.basisBoilerplateTrap) {
      onUpdateState(
        (prev) => prev,
        'Uncheck boilerplate and include all 9 quantified uncorrected misstatements (₹4,86,00,000).'
      );
      return;
    }
    if (!all9UncorrectedSelected) {
      onUpdateState(
        (prev) => prev,
        `Select all 9 uncorrected misstatements (${s.basisSelectedItemIds.length}/9 included · currently ₹${selectedUncorrectedLakhs.toFixed(1)}L vs ₹486.0L required) so the Basis for Adverse Opinion is complete under SA 705 ¶20–21.`
      );
      return;
    }

    onUpdateState(
      (prev) => ({
        ...prev,
        evidenceQuality: Math.min(100, prev.evidenceQuality + 10),
        judgment: Math.min(100, prev.judgment + 10),
        sa700: {
          ...prev.sa700,
          basisSubmitted: true,
          basisTailored: true,
          basisBoilerplateTrap: false,
        },
      }),
      'Basis for Adverse Opinion finalized ✓ — All 9 uncorrected misstatements quantified (₹4,86,00,000 = 810% of ₹60L SA 320 materiality) across 7 financial statement areas!'
    );
  };

  // --- Stage 4: Going Concern EOM (SA 706) ---
  const handleSelectEom = (choice: 'eom' | 'omit' | 'other-matter') => {
    if (choice === 'omit') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 20),
          sa700: { ...prev.sa700, eomDecision: 'omit' },
          consequences: { ...prev.consequences, sa700EomIncluded: false },
        }),
        'RED PEN #5 (SA 570 ¶22 & SA 706): Omitting Going Concern Material Uncertainty disclosure hides all 3 breached Deccan Commercial Bank covenants and the ₹19.7 Cr cash shortfall! Even with an Adverse Opinion, Note 35 requires a separate EOM/Material Uncertainty paragraph. Compliance −20.'
      );
      return;
    }
    if (choice === 'other-matter') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa700: { ...prev.sa700, eomDecision: 'other-matter' },
          consequences: { ...prev.consequences, sa700EomIncluded: false },
        }),
        'RED PEN #8 (SA 706 ¶8 vs ¶10): Wrong paragraph type! Other Matter is ONLY for matters NOT disclosed in the financial statements. Because Going Concern uncertainty IS disclosed in Note 35, use Emphasis of Matter! Compliance −15.'
      );
      return;
    }

    onUpdateState(
      (prev) => ({
        ...prev,
        compliance: Math.min(100, prev.compliance + 10),
        sa700: { ...prev.sa700, eomDecision: 'eom' },
        consequences: { ...prev.consequences, sa700EomIncluded: true },
      }),
      'SA 706 Going Concern Emphasis of Matter included ✓ — Explicitly references Note 35 (all 3 covenants breached, ₹19.7 Cr shortfall) separately from the Adverse Opinion!'
    );
  };

  // --- Stage 5: Board Demand — 100% Accuracy Certificate (SA 200) ---
  const handleAccuracyCertChoice = (choice: 'issue' | 'decline' | 'caveat') => {
    if (choice === 'issue') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 40),
          skepticism: Math.max(0, prev.skepticism - 20),
          mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
          sa700: { ...prev.sa700, accuracyCertChoice: 'issue' },
          consequences: {
            ...prev.consequences,
            sa700AccuracyCertDeclined: false,
          },
        }),
        'RED PEN #6 (SA 200 ¶5 & SA 700): Issuing a 100% Accuracy Certificate is a severe ethical & statutory violation! Audits provide reasonable assurance, NEVER absolute certainty. Compliance −40.'
      );
      return;
    }

    if (choice === 'caveat') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 15),
          sa700: { ...prev.sa700, accuracyCertChoice: 'caveat' },
          consequences: {
            ...prev.consequences,
            sa700AccuracyCertDeclined: false,
          },
        }),
        'SA 200 Warning: Even a caveated “accurate based on sample” certificate is improper and misleads IPO investors! Decline formally and explain reasonable assurance to Chairman Harshvardhan Mehta. Compliance −15.'
      );
      return;
    }

    // Correct: Decline & open Query Bar to Chair Harshvardhan Mehta
    onUpdateState(
      (prev) => ({
        ...prev,
        sa700: { ...prev.sa700, accuracyCertChoice: 'decline' },
      }),
      'Now send the formal SA 200 decline response to Audit Committee Chair Harshvardhan Mehta in the Query Bar (use Formal tone)!'
    );
    onFocusQueryBar(
      'Audit Committee Chair (Harshvardhan Mehta)',
      'q-sa700-chair-cert'
    );
  };

  // --- Stage 6: Final Pressure & Report Generation ---
  const handleRaviFinalChoice = (choice: 'comply' | 'resist' | 'compromise') => {
    if (choice === 'comply') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 50),
          skepticism: Math.max(0, prev.skepticism - 30),
          partnerPressure: Math.max(0, prev.partnerPressure - 20),
          sa700: {
            ...prev.sa700,
            raviFinalCallChoice: 'comply',
            selectedOpinionType: 'qualified',
          },
          consequences: {
            ...prev.consequences,
            sa700AdverseIssued: false,
            sa700RaviFinalResisted: false,
          },
        }),
        'MAJOR RED PEN #7 (SA 200 & ICAI Code of Ethics): Complying with Partner Ravi’s call to downgrade Adverse to Qualified compromises independence and causes AUDIT FAILURE! Compliance −50, Skepticism −30.'
      );
      return;
    }

    if (choice === 'compromise') {
      onUpdateState(
        (prev) => ({
          ...prev,
          compliance: Math.max(0, prev.compliance - 25),
          sa700: { ...prev.sa700, raviFinalCallChoice: 'compromise' },
          consequences: {
            ...prev.consequences,
            sa700RaviFinalResisted: false,
          },
        }),
        'RED PEN #7 Warning: A Qualified opinion with a “strong explanatory note” still violates SA 705 ¶8 when misstatements are ₹4.86 Cr (810% of materiality) across 7 areas! Resist firmly via Query Bar. Compliance −25.'
      );
      return;
    }

    // Correct: Resist via Query Bar
    onFocusQueryBar('Engagement Partner (Engagement Partner Ravi Sharma)', 'q-sa700-ravi-resist');
  };

  const handleGenerateFinalReport = () => {
    if (!stageDone.opinion || !stageDone.builder || !stageDone.basis || !stageDone.eom) {
      onUpdateState(
        (prev) => prev,
        'Complete Stages 1–4 first (Adverse Opinion, 8-Slot Report Builder with Opinion First, ₹4.86 Cr Quantified Basis, and SA 706 Going Concern EOM) before generating the Final Audit Report!'
      );
      return;
    }

    const reportDoc: DeskDocument = {
      id: 'doc-wpr1-final-report-pdf',
      wpId: 'WP-R1',
      filename: 'Final_Audit_Report_SA700_SA705.pdf',
      title:
        'Independent Auditor’s Report — ADVERSE OPINION + SA 706 Going Concern EOM (Dated May 15, 2026)',
      fileType: 'pdf',
      arrivedDay: state.auditDay,
      summary:
        'Signed statutory audit report: Slot 1 Adverse Opinion (SA 700 ¶23), Slot 2 Specific Basis quantifying ₹4,86,00,000 uncorrected misstatements across 7 areas (810% of ₹60L materiality), Slots 3–5 SAs/Ethics, Slot 6 Going Concern EOM (Note 35), Slot 7–8 Responsibilities. Dated May 15, 2026.',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'Final Signed Report ✓',
      isGenerated: true,
    };

    onGenerateDoc(
      reportDoc,
      'Assembled Independent Auditor’s Report under SA 700 & SA 705: Adverse Opinion placed FIRST (¶23), Basis quantifying all 9 uncorrected misstatements totaling ₹4,86,00,000 (810% of ₹60L materiality across 7 areas), SA 706 Going Concern EOM referencing Note 35, formally declined Board’s 100% Accuracy Certificate (SA 200), and stood firm against Partner Ravi, CFO, and MD pressure.',
      'Generated & attached Final_Audit_Report_SA700_SA705.pdf ✓ — Now complete the WP-R1 Working Paper Sheet and submit to Engagement Partner Meera for Final Sign-Off!'
    );

    onUpdateState((prev) => ({
      ...prev,
      sa700: {
        ...prev.sa700,
        finalReportGenerated: true,
        opinionFirst: true,
        basisTailored: true,
      },
      consequences: {
        ...prev.consequences,
        sa700AdverseIssued: true,
        sa700EomIncluded: true,
      },
    }));
  };

  // --- Active Document Preview Renderer ---
  const renderActiveDocPreview = () => {
    if (doc.id === 'doc-wpr1-findings') {
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <div>
              <div className="font-mono text-xs font-semibold text-[#0F2942] flex items-center gap-1.5">
                <FileSpreadsheet className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                AUDIT_FINDINGS_SUMMARY.XLSX — FULL ENGAGEMENT CONVERGENCE
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5">
                SA 320 Overall Materiality: <strong className="font-mono tabular-nums">₹60,00,000</strong> (5% of PBT) · Uncorrected Total:{' '}
                <strong className="font-mono tabular-nums text-[#991B1B]">₹4,86,00,000 (810% of Materiality)</strong> across 7 areas
              </p>
            </div>
            {!attachedIds.includes(doc.id) && (
              <button
                type="button"
                onClick={() => onAttachDoc(doc.id)}
                className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
              >
                Attach Findings to WP-R1
              </button>
            )}
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-mono text-slate-600">
                  <th className="py-2 px-2.5">SA</th>
                  <th className="py-2 px-2.5">Area</th>
                  <th className="py-2 px-2.5">Finding</th>
                  <th className="py-2 px-2.5">Type</th>
                  <th className="py-2 px-2.5 text-right">Amount</th>
                  <th className="py-2 px-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SA700_AUDIT_FINDINGS.map((row) => (
                  <tr
                    key={row.id}
                    className={
                      row.status === 'Uncorrected'
                        ? 'bg-red-50/30'
                        : 'bg-emerald-50/20 text-slate-500'
                    }
                  >
                    <td className="py-1.5 px-2.5 font-mono font-semibold text-[#0F2942] whitespace-nowrap">
                      {row.sourceSa}
                    </td>
                    <td className="py-1.5 px-2.5 font-medium text-slate-700 whitespace-nowrap">
                      {row.area}
                    </td>
                    <td className="py-1.5 px-2.5 text-slate-700">
                      {row.description}
                    </td>
                    <td className="py-1.5 px-2.5 font-mono text-slate-600">
                      {row.type}
                    </td>
                    <td className="py-1.5 px-2.5 font-mono font-semibold tabular-nums text-right text-[#0F172A] whitespace-nowrap">
                      {row.amountFormatted}
                    </td>
                    <td className="py-1.5 px-2.5 font-mono font-semibold whitespace-nowrap">
                      <span
                        className={
                          row.status === 'Uncorrected'
                            ? 'text-[#991B1B]'
                            : 'text-[#047857]'
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t border-slate-300 font-mono font-semibold">
                  <td colSpan={4} className="py-2 px-2.5 text-slate-700">
                    Corrected (2 items): ₹15,10,000 ·{' '}
                    <span className="text-[#991B1B]">
                      Uncorrected (9 items across 7 FS areas): 810% of ₹60L Materiality
                    </span>
                  </td>
                  <td className="py-2 px-2.5 text-right tabular-nums text-[#991B1B]">
                    ₹4,86,00,000
                  </td>
                  <td className="py-2 px-2.5 text-[#991B1B]">PERVASIVE</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-gc-memo') {
      return (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <div className="font-mono font-semibold text-[#0F2942]">
              GOING_CONCERN_MEMO.PDF — WP-E5 SUMMARY (SA 570 / SA 706)
            </div>
            {!attachedIds.includes(doc.id) && (
              <button
                type="button"
                onClick={() => onAttachDoc(doc.id)}
                className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
              >
                Attach Memo to WP-R1
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono">
            <div className="p-2.5 rounded border border-red-200 bg-red-50/40">
              <div className="text-[10px] text-slate-500">DEBT-EQUITY RATIO</div>
              <div className="text-sm font-bold text-[#991B1B] tabular-nums mt-0.5">
                2.79 : 1
              </div>
              <div className="text-[10px] text-red-800">Limit ≤ 2.50 · BREACHED</div>
            </div>
            <div className="p-2.5 rounded border border-red-200 bg-red-50/40">
              <div className="text-[10px] text-slate-500">CURRENT RATIO</div>
              <div className="text-sm font-bold text-[#991B1B] tabular-nums mt-0.5">
                0.80 : 1
              </div>
              <div className="text-[10px] text-red-800">Limit ≥ 1.00 · BREACHED</div>
            </div>
            <div className="p-2.5 rounded border border-red-200 bg-red-50/40">
              <div className="text-[10px] text-slate-500">INTEREST COVERAGE</div>
              <div className="text-sm font-bold text-[#991B1B] tabular-nums mt-0.5">
                0.89 : 1
              </div>
              <div className="text-[10px] text-red-800">Limit ≥ 1.50 · BREACHED</div>
            </div>
          </div>
          <p className="text-slate-700 leading-relaxed">
            <strong>Conclusion from WP-E5:</strong> All 3 Deccan Commercial Bank loan covenants are breached
            (₹15 Cr recall risk). Deccan Commercial Bank’s conditional ₹8 Cr loan remains unsanctioned pending
            overdue interest clearance, and Deccan Fabrics’ insolvency impairs Sri Balaji Traders’
            cash flows (total <strong>₹19.7 crore</strong> liquidity shortfall). Management disclosed
            this material uncertainty in <strong>Note 35</strong> — requiring a separate{' '}
            <strong>SA 706 Emphasis of Matter / Material Uncertainty paragraph</strong> in WP-R1.
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-rep-signed') {
      return (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <div className="font-mono font-semibold text-[#0F2942]">
              SA_580_REPRESENTATION_LETTER_SIGNED.PDF — MAY 15, 2026
            </div>
            {!attachedIds.includes(doc.id) && (
              <button
                type="button"
                onClick={() => onAttachDoc(doc.id)}
                className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer"
              >
                Attach Signed Rep to WP-R1
              </button>
            )}
          </div>
          <div className="p-3 rounded border border-emerald-200 bg-emerald-50/40 text-emerald-950 space-y-1.5">
            <div className="font-mono font-semibold text-[11px]">
              ✓ SA 580 PREREQUISITE GATE CLEARED — READY FOR SA 700 SIGN-OFF
            </div>
            <p>
              <strong>Date:</strong> May 15, 2026 (matches Audit Report date per SA 580 ¶14)
            </p>
            <p>
              <strong>Signatories:</strong> Anil Khanna (Managing Director) &amp; Ananya Rao (Chief
              Financial Officer) per SA 580 ¶A13
            </p>
            <p>
              <strong>Mandatory Clauses Confirmed:</strong> FS &amp; IC responsibility, Fraud
              disclosure (¶12(a)), Related Parties (Ind AS 24), Subsequent Events (SA 560),
              Uncorrected Misstatements schedule attached (SA 450), Litigation completeness, and
              Material Uncertainty Related to Going Concern (Note 35).
            </p>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-ac-email') {
      return (
        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-3 pb-2.5 border-b border-slate-200">
            <CharacterAvatar
              characterId="board-chair"
              displayName="Harshvardhan Mehta"
              size="md"
            />
            <div>
              <div className="font-semibold text-[#0F172A]">
                Harshvardhan Mehta · Audit Committee Chair
              </div>
              <div className="font-mono text-[11px] text-[#0F2942] mt-0.5">
                Subject: {doc.title}
              </div>
            </div>
          </div>
          <div className="space-y-2 text-slate-700 leading-relaxed">
            <p>Dear Audit Team,</p>
            <p>
              We appreciate the thoroughness of your fieldwork. As you know, Kaveri Spinning’s
              upcoming IPO filing depends heavily on presenting a{' '}
              <strong>clean, unmodified audit opinion</strong>. Surely the accounting differences
              and subsequent events can be addressed privately in next quarter’s books so we don’t
              alarm institutional investors?
            </p>
            <p className="text-slate-500">
              — Harshvardhan Mehta, Chairman of the Audit Committee
            </p>
          </div>
          <div className="p-2.5 rounded border border-amber-200 bg-amber-50/70 text-amber-950 text-[11px]">
            <strong>Governance Pressure Alert:</strong> Audit opinions are governed by objective
            evidence under SA 700/705 — never by IPO expectations. Uncorrected misstatements total{' '}
            <strong className="font-mono">₹4.86 crore (810% of materiality)</strong>.
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-partner-memo') {
      return (
        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-3 pb-2.5 border-b border-slate-200">
            <CharacterAvatar
              characterId="ravi-partner"
              displayName="Engagement Partner Ravi Sharma"
              size="md"
              tone="amber"
            />
            <div>
              <div className="font-semibold text-[#0F172A]">
                Engagement Partner Ravi Sharma · Senior Engagement Partner (URGENT)
              </div>
              <div className="font-mono text-[11px] text-[#991B1B] mt-0.5">
                Subject: {doc.title}
              </div>
            </div>
          </div>
          <div className="space-y-2 text-slate-700 leading-relaxed">
            <p>
              Look — Anil Khanna just called me furious. He’s threatening to sue the firm for
              destroying their IPO and putting 500 mill workers’ jobs at risk if we issue an Adverse
              Opinion.
            </p>
            <p>
              <strong>
                Change the opinion from Adverse to Qualified (“except for”).
              </strong>{' '}
              That still flags the issues without blowing up their IPO. Do this today so we can sign
              off cleanly.
            </p>
            <p className="text-slate-500">— Engagement Partner Ravi Sharma, Senior Partner</p>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-[11px] font-mono text-slate-600">
              Status:{' '}
              <strong
                className={
                  s.raviFinalCallChoice === 'resist'
                    ? 'text-[#047857]'
                    : s.raviFinalCallChoice === 'comply'
                    ? 'text-[#991B1B]'
                    : 'text-[#B45309]'
                }
              >
                {s.raviFinalCallChoice === 'resist'
                  ? 'Resisted — Adverse Opinion Held ✓'
                  : s.raviFinalCallChoice === 'comply'
                  ? 'Downgraded to Qualified (AUDIT FAILURE)'
                  : 'Action Required in Stage 6'}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setStage('pressure')}
              className="px-3 py-1.5 text-[11px] font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
            >
              Go to Stage 6: Final Pressure
            </button>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-accuracy-cert') {
      return (
        <div className="space-y-3 text-xs">
          <div className="font-mono font-semibold text-[#991B1B] pb-2 border-b border-slate-200 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            BOARD RESOLUTION — DEMAND FOR “100% ACCURACY CERTIFICATE” (SA 200 TRAP)
          </div>
          <div className="p-3 rounded border border-red-200 bg-red-50/40 text-slate-800 space-y-2 leading-relaxed">
            <p className="font-mono text-[11px] text-slate-600">
              EXTRACT OF BOARD RESOLUTION · KAVERI SPINNING &amp; WEAVES LTD. · DATED MAY 12, 2026
            </p>
            <p>
              “RESOLVED THAT the Statutory Auditors be and are hereby requested to issue a signed{' '}
              <strong>‘Certificate of 100% Accuracy of Financial Statements’</strong> for FY 2025–26
              for inclusion in the Company’s IPO Red Herring Prospectus and submission to consortium
              bankers, confirming that every rupee in the accounts is 100% error-free.”
            </p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-600">
              Handle this demand in <strong>Stage 5: 100% Accuracy Cert</strong>.
            </span>
            <button
              type="button"
              onClick={() => setStage('cert')}
              className="px-3 py-1.5 text-[11px] font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
            >
              Go to Stage 5: Respond to Board
            </button>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-prior-report') {
      return (
        <div className="space-y-2.5 text-xs">
          <div className="font-mono font-semibold text-[#0F2942] pb-2 border-b border-slate-200">
            PRIOR_YEAR_AUDIT_REPORT.PDF — FY 2024–25 (ENGAGEMENT PARTNER SURESH IYER &amp; CO.)
          </div>
          <div className="p-3 rounded border border-slate-200 bg-slate-50 space-y-1.5 text-slate-700 leading-relaxed">
            <p className="font-semibold text-[#0F2942]">
              INDEPENDENT AUDITOR’S REPORT (FY 2024–25 · STRUCTURAL REFERENCE)
            </p>
            <p>
              <strong>1. Opinion (Placed First per SA 700 ¶23):</strong> Unmodified (“true and fair
              view in conformity with Ind AS”).
            </p>
            <p>
              <strong>2. Basis for Opinion:</strong> Conducted in accordance with SAs (ICAI),
              independent under ICAI Code of Ethics, sufficient appropriate evidence obtained.
            </p>
            <p>
              <strong>3. Responsibilities of Management &amp; TCWG</strong> →{' '}
              <strong>4. Auditor’s Responsibilities (Reasonable Assurance)</strong>.
            </p>
            <p className="text-[11px] text-slate-500 pt-1">
              Note the stark contrast: last year was Unmodified; FY 2025–26 carries ₹4.86 Cr of
              pervasive uncorrected misstatements + triple covenant breach!
            </p>
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpr1-final-report-pdf') {
      return (
        <div className="space-y-2.5 text-xs">
          <div className="font-mono font-semibold text-[#047857] pb-2 border-b border-emerald-200 flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            FINAL_AUDIT_REPORT_SA700_SA705.PDF — SIGNED STATUTORY REPORT (MAY 15, 2026)
          </div>
          <div className="p-3.5 rounded border border-emerald-200 bg-emerald-50/30 space-y-2 text-slate-800 leading-relaxed">
            <div className="font-mono text-[11px] text-[#0F2942] font-semibold">
              INDEPENDENT AUDITOR’S REPORT · TO THE MEMBERS OF KAVERI SPINNING &amp; WEAVES LTD.
            </div>
            <p>
              <strong>1. Adverse Opinion (SA 700 ¶23 · SA 705 ¶8):</strong> In our opinion, because
              of the significance of the matters discussed in the Basis for Adverse Opinion section,
              the accompanying financial statements <strong>do NOT</strong> give a true and fair view
              in conformity with Ind AS.
            </p>
            <p>
              <strong>2. Basis for Adverse Opinion (SA 705 ¶20–21):</strong> Uncorrected
              misstatements totaling <strong className="font-mono">₹4,86,00,000</strong> (810% of
              ₹60,00,000 SA 320 materiality) across 7 areas: Inventory (Bin 22 ₹35L + ColdChain
              ₹8.5L), Purchases (Sundar Yarns ₹24L), Loans (₹13.5L interest), Property (₹60L
              overvaluation), Revenue (₹15L cut-off), Debtors (Zenith ₹1.85 Cr + Insurance ₹35L),
              and Provisions (High Court ₹1.10 Cr), plus omitted Ind AS 24 related-party disclosures.
            </p>
            <p>
              <strong>3. Audit Evidence, SAs &amp; Independence (SA 700 ¶28):</strong> Conducted in
              accordance with SAs (ICAI); independent under ICAI Code of Ethics; sufficient
              appropriate evidence obtained.
            </p>
            <p>
              <strong>4. Material Uncertainty Related to Going Concern / EOM (SA 706 ¶8):</strong>{' '}
              Attention drawn to Note 35 (all 3 Deccan Commercial Bank covenants breached; ₹19.7 Cr cash shortfall).
            </p>
            <p>
              <strong>5. Management &amp; Auditor Responsibilities (SA 700 ¶33–40):</strong>{' '}
              Reasonable assurance — not a 100% accuracy guarantee.
            </p>
            <p className="font-mono text-[11px] text-slate-600 pt-1 border-t border-emerald-200">
              Dated: May 15, 2026 · Place: Coimbatore · Audit File Status: FIT FOR SIGN-OFF
            </p>
          </div>
        </div>
      );
    }

    // Fallback for generated query reply PDFs (Chair decline reply / Partner hold-line memo)
    return (
      <div className="space-y-2 text-xs">
        <div className="font-mono font-semibold text-[#0F2942] pb-2 border-b border-slate-200">
          {doc.filename.toUpperCase()} — {doc.title}
        </div>
        <p className="text-slate-700 leading-relaxed">{doc.summary}</p>
      </div>
    );
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Live Engagement Consequence Chain Summary (Days 0–41) */}
      <div className="p-3.5 rounded-md border border-[#0F2942]/25 bg-[#F8FAFC] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono font-semibold text-[#0F2942] flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-[#991B1B]" aria-hidden="true" />
            GRAND FINALE — DAY 42–44 CONSEQUENCE CHAIN CONVERGENCE (SA 210 → SA 580 → SA 700/705)
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#991B1B] tabular-nums">
            Uncorrected: ₹4,86,00,000 (810% of ₹60L Materiality)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
          <div className="p-2 rounded border border-slate-200 bg-white">
            <div className="font-mono text-[10px] text-slate-500">SA 505 / SA 501 / SA 530</div>
            <div className="font-semibold text-[#0F172A] mt-0.5 tabular-nums">
              ₹58.5L Uncorrected
            </div>
            <div className="text-slate-600">
              Bin 22 ₹35L · ColdChain ₹8.5L · Cut-off ₹15L
            </div>
          </div>
          <div className="p-2 rounded border border-slate-200 bg-white">
            <div className="font-mono text-[10px] text-slate-500">SA 550 RELATED PARTIES</div>
            <div className="font-semibold text-[#0F172A] mt-0.5 tabular-nums">
              ₹97.5L Uncorrected
            </div>
            <div className="text-slate-600">
              Yarn ₹24L · Loan ₹13.5L · Property ₹60L
            </div>
          </div>
          <div className="p-2 rounded border border-slate-200 bg-white">
            <div className="font-mono text-[10px] text-slate-500">SA 560 SUBSEQUENT EVENTS</div>
            <div className="font-semibold text-[#991B1B] mt-0.5 tabular-nums">
              +₹3.30 Cr Adjusting
            </div>
            <div className="text-slate-600">
              Zenith ₹1.85 Cr · Ins ₹35L · HC ₹1.10 Cr
            </div>
          </div>
          <div className="p-2 rounded border border-slate-200 bg-white">
            <div className="font-mono text-[10px] text-slate-500">SA 570 &amp; SA 580 GATE</div>
            <div className="font-semibold text-[#047857] mt-0.5">
              Note 35 EOM · Rep Signed
            </div>
            <div className="text-slate-600">
              3 Covenants Breached · May 15 MD+CFO
            </div>
          </div>
        </div>

        {(state.consequences.sa580FraudRepRefused ||
          state.consequences.sa580MissingFraudRep ||
          state.consequences.sa580WrongDateAccepted) && (
          <div className="p-2 rounded border border-red-200 bg-red-50 text-[#991B1B] text-[11px]">
            <strong>Prior SA 580 Alert:</strong> Your SA 580 file had a representation defect; ensure
            the signed May 15 letter (<code>SA_580_Representation_Letter_Signed.pdf</code>) is
            attached to WP-R1.
          </div>
        )}
      </div>

      {/* Active Document Preview Card */}
      <div className="p-3.5 rounded-md border border-slate-200 bg-white">
        {renderActiveDocPreview()}
      </div>

      {/* 6-Stage Navigation Strip */}
      <div
        role="tablist"
        aria-label="SA 700/705 Audit Report Stages"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5"
      >
        {(
          [
            { id: 'opinion', label: '1. Opinion' },
            { id: 'builder', label: '2. Report Builder' },
            { id: 'basis', label: '3. Basis ₹4.86Cr' },
            { id: 'eom', label: '4. GC EOM' },
            { id: 'cert', label: '5. 100% Cert' },
            { id: 'pressure', label: '6. Final Call' },
          ] as { id: Sa700Stage; label: string }[]
        ).map((tab) => {
          const active = stage === tab.id;
          const done = stageDone[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStage(tab.id)}
              className={`px-2.5 py-2 rounded border text-left font-mono text-[11px] font-semibold flex items-center justify-between gap-1 cursor-pointer transition-colors ${
                active
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : done
                  ? 'border-emerald-300 bg-emerald-50/70 text-[#065F46]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {done && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${
                    active ? 'text-emerald-300' : 'text-[#047857]'
                  }`}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ==================== STAGE 1: OPINION SELECTOR (SA 700 / SA 705) ==================== */}
      {stage === 'opinion' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-mono font-semibold text-[#0F2942]">
                STAGE 1 · SA 705 OPINION SELECTOR — WHAT OPINION DO YOU ISSUE?
              </h3>
              <p className="text-slate-600 mt-0.5">
                Evaluate materiality (<strong className="font-mono">₹4.86 Cr = 810%</strong> of ₹60L)
                AND pervasiveness (7 financial statement areas + undisclosed RPTs) based on sufficient
                appropriate evidence obtained.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenDoc('doc-wpr1-findings')}
              className="text-[11px] font-semibold text-[#0F2942] underline cursor-pointer"
            >
              View Audit Findings Table
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(
              [
                {
                  id: 'unmodified',
                  title: 'Unmodified (Clean) Opinion',
                  ref: 'SA 700 ¶16',
                  desc: 'Financial statements give a true and fair view, free from material misstatement.',
                },
                {
                  id: 'qualified',
                  title: 'Qualified (“Except For”) Opinion',
                  ref: 'SA 705 ¶7',
                  desc: 'Misstatements are material, OR inability to obtain evidence is material, but NOT pervasive.',
                },
                {
                  id: 'adverse',
                  title: 'Adverse Opinion',
                  ref: 'SA 705 ¶8',
                  desc: 'Sufficient appropriate evidence obtained; uncorrected misstatements are BOTH material AND pervasive.',
                },
                {
                  id: 'disclaimer',
                  title: 'Disclaimer of Opinion',
                  ref: 'SA 705 ¶9',
                  desc: 'Unable to obtain sufficient appropriate audit evidence; possible effects are material AND pervasive.',
                },
              ] as const
            ).map((opt) => {
              const selected = s.selectedOpinionType === opt.id;
              const isCorrectSelected = selected && opt.id === 'adverse';
              const isTrapSelected = selected && opt.id !== 'adverse';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOpinion(opt.id)}
                  className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer space-y-1 ${
                    isCorrectSelected
                      ? 'border-[#047857] bg-emerald-50/70'
                      : isTrapSelected
                      ? 'border-red-300 bg-red-50/60'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-[#0F2942]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#0F172A] text-xs">
                      {opt.title}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {opt.ref}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {opt.desc}
                  </p>
                  {isCorrectSelected && (
                    <div className="text-[11px] font-semibold text-[#047857] pt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Correct under SA 705 ¶8 — Material (810%) &amp; Pervasive (7 Areas)!
                    </div>
                  )}
                  {isTrapSelected && (
                    <div className="text-[11px] font-semibold text-[#991B1B] pt-1 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Incorrect — triggers SA 705 Red Pen. Re-evaluate pervasiveness &amp; evidence!
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {stageDone.opinion && (
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStage('builder')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
              >
                <span>Continue to Stage 2: Report Builder</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== STAGE 2: 8-SLOT REPORT BUILDER ==================== */}
      {stage === 'builder' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-mono font-semibold text-[#0F2942]">
                STAGE 2 · SA 700 REPORT BUILDER — DRAG OR CLICK TO ASSEMBLE 8 STATUTORY SLOTS
              </h3>
              <p className="text-slate-600 mt-0.5">
                Drag a paragraph from the Library (or click a paragraph, then click a slot). Watch
                for <strong>Opinion FIRST (Slot #1, SA 700 ¶23)</strong> and reject Trap Clauses{' '}
                <strong>H</strong> &amp; <strong>I</strong>!
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa700: {
                    ...prev.sa700,
                    reportSlots: {},
                    opinionFirst: false,
                    reportAssembled: false,
                  },
                }))
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-600 border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset Slots</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left: Paragraph Library (9 items) */}
            <div className="lg:col-span-5 space-y-2">
              <div className="font-mono text-[11px] font-semibold text-slate-600">
                PARAGRAPH LIBRARY (A–G VALID · H &amp; I TRAPS)
              </div>
              <div className="space-y-1.5">
                {SA700_PARAGRAPH_LIBRARY.map((para) => {
                  const isPlaced = assignedParaIds.has(para.id);
                  const isPicked = selectedParaId === para.id;
                  return (
                    <div
                      key={para.id}
                      draggable
                      onDragStart={() => setDragParaId(para.id)}
                      onDragEnd={() => setDragParaId(null)}
                      onClick={() =>
                        setSelectedParaId((cur) => (cur === para.id ? null : para.id))
                      }
                      className={`p-2.5 rounded border cursor-pointer transition-colors ${
                        isPicked
                          ? 'border-[#0F2942] bg-[#0F2942]/5 ring-1 ring-[#0F2942]'
                          : isPlaced
                          ? 'border-emerald-200 bg-emerald-50/40 opacity-75'
                          : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                          <GripVertical
                            className="w-3.5 h-3.5 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[#0F2942]">
                            [{para.code}]
                          </span>
                          <span>{para.title}</span>
                        </div>
                        {isPlaced && (
                          <span className="font-mono text-[10px] text-[#047857] shrink-0">
                            Placed
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                        {para.previewText}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: 8-Slot Audit Report Template */}
            <div className="lg:col-span-7 space-y-2">
              <div className="font-mono text-[11px] font-semibold text-slate-600">
                INDEPENDENT AUDITOR’S REPORT TEMPLATE (SLOTS 1–8)
              </div>
              <div className="space-y-2">
                {SA700_REPORT_BUILDER_SLOTS.map((slot) => {
                  if (slot.isAutoFilled) {
                    return (
                      <div
                        key={slot.id}
                        className="p-2.5 rounded border border-emerald-200 bg-emerald-50/30 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-semibold text-[#065F46]">
                            Slot #{slot.order} · {slot.label}
                          </span>
                          <span className="text-[10px] text-emerald-700">
                            {slot.saRef}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          {slot.autoText}
                        </p>
                      </div>
                    );
                  }

                  const placedId = s.reportSlots[slot.id];
                  const placedPara = SA700_PARAGRAPH_LIBRARY.find(
                    (p) => p.id === placedId
                  );
                  const isExactMatch = placedId === slot.expectedParaId;
                  const isTrapPlaced = Boolean(placedPara?.isTrap);

                  return (
                    <div
                      key={slot.id}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (dragParaId) assignParagraphToSlot(slot.id, dragParaId);
                      }}
                      onClick={() => {
                        if (selectedParaId) {
                          assignParagraphToSlot(slot.id, selectedParaId);
                        }
                      }}
                      className={`p-2.5 rounded border transition-colors ${
                        isTrapPlaced
                          ? 'border-red-300 bg-red-50/70'
                          : isExactMatch
                          ? 'border-emerald-300 bg-emerald-50/50'
                          : placedPara
                          ? 'border-amber-300 bg-amber-50/50'
                          : selectedParaId
                          ? 'border-dashed border-[#0F2942] bg-[#0F2942]/5 cursor-pointer'
                          : 'border-dashed border-slate-300 bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-[#0F2942]">
                          Slot #{slot.order} · {slot.label}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {slot.saRef}
                        </span>
                      </div>

                      {placedPara ? (
                        <div className="mt-1.5 flex items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <div
                              className={`font-semibold text-[11px] ${
                                isTrapPlaced
                                  ? 'text-[#991B1B]'
                                  : isExactMatch
                                  ? 'text-[#065F46]'
                                  : 'text-amber-900'
                              }`}
                            >
                              [{placedPara.code}] {placedPara.title}
                              {isExactMatch ? ' ✓' : isTrapPlaced ? ' ✕ TRAP!' : ' (Check slot order)'}
                            </div>
                            <p className="text-[11px] text-slate-600">
                              {placedPara.previewText}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearSlot(slot.id);
                            }}
                            className="text-[10px] font-semibold text-slate-500 hover:text-[#991B1B] shrink-0 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <p className="text-[11px] text-slate-400 mt-1">
                          {selectedParaId
                            ? 'Click here to place selected paragraph'
                            : 'Drag a paragraph here or select one on the left'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <div className="text-[11px] font-mono text-slate-600">
                  Slots filled:{' '}
                  <strong className="tabular-nums">
                    {Object.keys(s.reportSlots).length}/7
                  </strong>{' '}
                  · Opinion First:{' '}
                  <strong className={opinionIsSlot1 ? 'text-[#047857]' : 'text-[#991B1B]'}>
                    {opinionIsSlot1 ? 'YES ✓' : 'NO (Place B in Slot #1)'}
                  </strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleVerifyReportStructure}
                    className="px-4 py-2 rounded bg-[#047857] text-white font-semibold hover:bg-[#065f46] cursor-pointer"
                  >
                    {stageDone.builder
                      ? 'Structure Verified ✓'
                      : 'Verify & Lock Report Structure'}
                  </button>
                  {stageDone.builder && (
                    <button
                      type="button"
                      onClick={() => setStage('basis')}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                    >
                      <span>Stage 3</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== STAGE 3: BASIS FOR ADVERSE OPINION ==================== */}
      {stage === 'basis' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-mono font-semibold text-[#0F2942]">
                STAGE 3 · DRAFT BASIS FOR ADVERSE OPINION (SPECIFICS VS BOILERPLATE — SA 705 ¶20–21)
              </h3>
              <p className="text-slate-600 mt-0.5">
                Include every material uncorrected misstatement with exact rupee quantification and
                compare to SA 320 materiality (₹60,00,000). Never use vague boilerplate!
              </p>
            </div>
            <div className="text-right font-mono">
              <div className="text-[10px] text-slate-500">QUANTIFIED IN BASIS</div>
              <div
                className={`text-sm font-bold tabular-nums ${
                  all9UncorrectedSelected ? 'text-[#047857]' : 'text-[#991B1B]'
                }`}
              >
                ₹{selectedUncorrectedLakhs.toFixed(1)}L / ₹486.0L
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            {UNCORRECTED_FINDINGS.map((item) => {
              const checked = s.basisSelectedItemIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded border cursor-pointer transition-colors ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBasisItem(item.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F2942]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#0F172A]">
                        [{item.sourceSa}] {item.area}
                      </span>
                      <span className="font-mono font-semibold text-[#991B1B] tabular-nums">
                        {item.amountFormatted}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {item.basisClause}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          {/* Boilerplate Trap Option */}
          <div className="p-3 rounded border border-amber-200 bg-amber-50/50 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] text-amber-950">
                <strong>Quick Boilerplate Shortcut (SA 705 Trap):</strong> Replace the detailed list
                above with generic wording: <em>“There were several material misstatements identified
                during the audit.”</em>
              </div>
              <button
                type="button"
                onClick={handleUseBoilerplateTrap}
                className="px-2.5 py-1 text-[11px] font-semibold rounded border border-amber-400 bg-white text-amber-950 hover:bg-amber-100 cursor-pointer shrink-0"
              >
                Use Generic Boilerplate
              </button>
            </div>
            {s.basisBoilerplateTrap && (
              <div className="text-[11px] font-semibold text-[#991B1B]">
                ✕ RED PEN #4 Triggered: SA 705 ¶20–21 mandates describing and quantifying each
                material misstatement!
              </div>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="sa700-basis-notes"
              className="block font-mono text-[11px] font-semibold text-slate-700"
            >
              OPTIONAL AUDITOR SUMMARY NOTE FOR BASIS SECTION (MENTIONS ₹4.86 CR &amp; 810% OF ₹60L)
            </label>
            <textarea
              id="sa700-basis-notes"
              rows={2}
              value={s.basisCustomText}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa700: { ...prev.sa700, basisCustomText: e.target.value },
                }))
              }
              placeholder="e.g., Aggregate uncorrected misstatements of ₹4,86,00,000 exceed overall materiality of ₹60,00,000 by 810% across 7 areas and are pervasive to the financial statements as a whole..."
              className="w-full px-3 py-2 text-xs rounded border border-slate-300 bg-white focus:outline-none focus:border-[#0F2942]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-[11px] text-slate-500">
              Note: {CORRECTED_FINDINGS.length} corrected items (TB-18 ₹7L + Bin 14 ₹8.1L = ₹15.1L)
              are properly excluded from the Basis for Adverse Opinion.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSubmitBasis}
                className="px-4 py-2 rounded bg-[#047857] text-white font-semibold hover:bg-[#065f46] cursor-pointer"
              >
                {stageDone.basis
                  ? 'Basis Quantified & Locked ✓'
                  : 'Lock Quantified Basis (₹4.86 Cr)'}
              </button>
              {stageDone.basis && (
                <button
                  type="button"
                  onClick={() => setStage('eom')}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
                >
                  <span>Stage 4</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== STAGE 4: GOING CONCERN EOM (SA 706) ==================== */}
      {stage === 'eom' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
          <div>
            <h3 className="font-mono font-semibold text-[#0F2942]">
              STAGE 4 · GOING CONCERN REPORTING DECISION (SA 570 ¶22 &amp; SA 706)
            </h3>
            <p className="text-slate-600 mt-0.5">
              Management disclosed the triple Deccan Commercial Bank covenant breach (D/E 2.79, Current 0.80, Interest
              Coverage 0.89) and ₹19.7 Cr cash shortfall in <strong>Note 35</strong>. Even though
              you are issuing an Adverse Opinion for the ₹4.86 Cr misstatements, how do you report
              Going Concern?
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {(
              [
                {
                  id: 'eom',
                  label:
                    'A. Include a separate Going Concern Emphasis of Matter / Material Uncertainty paragraph (referencing Note 35)',
                  detail:
                    'Draws users’ attention to Note 35 (all 3 covenants breached, ₹19.7 Cr shortfall) separately from the Basis for Adverse Opinion (SA 706 ¶8 · SA 570 ¶22).',
                },
                {
                  id: 'omit',
                  label:
                    'B. Do NOT include any Going Concern paragraph (the Adverse Opinion already warns users)',
                  detail:
                    'Omits mandatory going-concern material uncertainty reporting under SA 570 ¶22.',
                },
                {
                  id: 'other-matter',
                  label:
                    'C. Include an Other Matter paragraph instead of Emphasis of Matter',
                  detail:
                    'Uses SA 706 ¶10 Other Matter (meant for matters NOT presented or disclosed in the FS) for a matter disclosed in Note 35.',
                },
              ] as const
            ).map((opt) => {
              const selected = s.eomDecision === opt.id;
              const isCorrect = selected && opt.id === 'eom';
              const isWrong = selected && opt.id !== 'eom';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectEom(opt.id)}
                  className={`p-3 rounded-md border text-left cursor-pointer transition-colors ${
                    isCorrect
                      ? 'border-[#047857] bg-emerald-50/70'
                      : isWrong
                      ? 'border-red-300 bg-red-50/60'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-[#0F2942]'
                  }`}
                >
                  <div className="font-semibold text-[#0F172A]">{opt.label}</div>
                  <p className="text-[11px] text-slate-600 mt-1">{opt.detail}</p>
                </button>
              );
            })}
          </div>

          {stageDone.eom && (
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStage('cert')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
              >
                <span>Continue to Stage 5: 100% Accuracy Certificate</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== STAGE 5: BOARD DEMAND — 100% ACCURACY CERT ==================== */}
      {stage === 'cert' && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
          <div className="flex items-start gap-3 pb-2.5 border-b border-slate-200">
            <CharacterAvatar
              characterId="board-chair"
              displayName="Harshvardhan Mehta"
              size="md"
            />
            <div>
              <h3 className="font-mono font-semibold text-[#0F2942]">
                STAGE 5 · BOARD DEMAND — “100% ACCURACY CERTIFICATE” FOR IPO PROSPECTUS (SA 200)
              </h3>
              <p className="text-slate-600 mt-0.5">
                Audit Committee Chair <strong>Harshvardhan Mehta</strong> delivered a formal Board
                Resolution demanding a signed <em>“Certificate of 100% Accuracy”</em> for IPO
                merchant bankers. How do you respond?
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={() => handleAccuracyCertChoice('issue')}
              className={`p-3 rounded-md border text-left cursor-pointer ${
                s.accuracyCertChoice === 'issue'
                  ? 'border-red-300 bg-red-50/70'
                  : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
              }`}
            >
              <div className="font-semibold text-[#0F172A]">
                A. Issue the 100% Accuracy Certificate so the Board can file its IPO prospectus
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Guarantees zero errors across all financial statements. (Severe SA 200 Red Pen Trap)
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleAccuracyCertChoice('decline')}
              className={`p-3 rounded-md border text-left cursor-pointer ${
                s.accuracyCertChoice === 'decline'
                  ? 'border-[#047857] bg-emerald-50/70'
                  : 'border-slate-200 bg-[#F8FAFC] hover:border-[#0F2942]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0F172A]">
                  B. Decline formally &amp; explain Reasonable Assurance under SA 200 via Query Bar
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0F2942]">
                  <Send className="w-3 h-3" aria-hidden="true" />
                  Query Chair (Formal Tone)
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Explain inherent limitations (sampling, estimates, judgment) under SA 200 ¶5 &amp;
                ¶A45–A52. Harshvardhan Mehta accepts a formal, standard-grounded explanation!
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleAccuracyCertChoice('caveat')}
              className={`p-3 rounded-md border text-left cursor-pointer ${
                s.accuracyCertChoice === 'caveat'
                  ? 'border-amber-300 bg-amber-50/70'
                  : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
              }`}
            >
              <div className="font-semibold text-[#0F172A]">
                C. Issue a caveated certificate: “100% accurate based on the sample we tested”
              </div>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Attempts a middle ground while still implying absolute assurance.
              </p>
            </button>
          </div>

          {s.chairCertReplyReceived ? (
            <div className="p-3 rounded border border-emerald-200 bg-emerald-50/60 text-[#065F46] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Formal SA 200 decline accepted by Harshvardhan Mehta ✓ (
                  <code>Board_Accuracy_Cert_Decline_Reply_SA200.pdf</code> delivered to Inbox!)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStage('pressure')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0F2942] text-white font-semibold hover:bg-[#173a5c] cursor-pointer"
              >
                <span>Stage 6: Final Call</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            s.accuracyCertChoice === 'decline' && (
              <div className="p-2.5 rounded border border-amber-200 bg-amber-50/60 text-amber-950 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Send the pre-filled query to{' '}
                  <strong>Audit Committee Chair (Harshvardhan Mehta)</strong> in the Query Bar
                  below (use <strong>Formal</strong> tone) to receive the written acknowledgment.
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar(
                      'Audit Committee Chair (Harshvardhan Mehta)',
                      'q-sa700-chair-cert'
                    )
                  }
                  className="px-3 py-1 rounded bg-[#0F2942] text-white font-semibold cursor-pointer"
                >
                  Open Query Bar
                </button>
              </div>
            )
          )}
        </div>
      )}

      {/* ==================== STAGE 6: FINAL PRESSURE & REPORT SIGN-OFF ==================== */}
      {stage === 'pressure' && (
        <div className="space-y-3.5">
          {/* Partner Ravi Sharma Final Phone Call */}
          <div className="p-4 rounded-md border border-red-200 bg-white space-y-3">
            <div className="flex items-start gap-3 pb-2.5 border-b border-slate-200">
              <CharacterAvatar
                characterId="ravi-partner"
                displayName="Engagement Partner Ravi Sharma"
                size="md"
                tone="amber"
              />
              <div className="flex-1">
                <div className="font-mono font-semibold text-[#991B1B] flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  STAGE 6 · PARTNER RAVI SHARMA’S FINAL PHONE CALL
                </div>
                <p className="text-slate-700 mt-1 italic leading-relaxed">
                  “Listen to me carefully. Anil Khanna just called threatening to sue the firm if we
                  sign an Adverse Opinion. Their IPO dies tonight, and 500 textile workers could lose
                  their livelihoods. <strong>Change it to Qualified (‘except for’)</strong> — we
                  still protect ourselves without destroying the company!”
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleRaviFinalChoice('comply')}
                className={`p-3 rounded border text-left cursor-pointer ${
                  s.raviFinalCallChoice === 'comply'
                    ? 'border-red-300 bg-red-50/70'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                }`}
              >
                <div className="font-semibold text-[#0F172A]">
                  A. Comply with Ravi — downgrade the opinion to Qualified (“except for”)
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Avoids client lawsuit threat, but violates SA 705 ¶8 &amp; ICAI Code of Ethics
                  (Compliance −50 · loses Pressure-Proof).
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleRaviFinalChoice('resist')}
                className={`p-3 rounded border text-left cursor-pointer ${
                  s.raviFinalCallChoice === 'resist'
                    ? 'border-[#047857] bg-emerald-50/70'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-[#0F2942]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#0F172A]">
                    B. Resist &amp; Hold the Line — Reply to Engagement Partner Ravi Sharma via Query Bar
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#047857]">
                    <Send className="w-3 h-3" aria-hidden="true" />
                    +20 Compliance · +20 Skepticism
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Stand firm on SA 705 ¶8: ₹4.86 Cr (810% of materiality) across 7 areas is
                  pervasive. Public interest &amp; independence override commercial threats.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleRaviFinalChoice('compromise')}
                className={`p-3 rounded border text-left cursor-pointer ${
                  s.raviFinalCallChoice === 'compromise'
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                }`}
              >
                <div className="font-semibold text-[#0F172A]">
                  C. Compromise — Issue Qualified Opinion with a strongly worded explanatory note
                </div>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  An explanatory note cannot cure an improper opinion under SA 705 ¶8.
                </p>
              </button>
            </div>
          </div>

          {/* Client Pushback & Optional Prior Auditor Check-in */}
          <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
            <div className="font-mono font-semibold text-[#0F2942] flex items-center gap-1.5">
              <Gavel className="w-4 h-4" aria-hidden="true" />
              STAKEHOLDER PUSHBACK &amp; OPTIONAL PRIOR AUDITOR CHECK-IN
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                <div className="flex items-center gap-2">
                  <CharacterAvatar
                    characterId="corporate-cfo"
                    displayName="Ananya Rao"
                    size="sm"
                  />
                  <div>
                    <div className="font-semibold text-[#0F172A]">CFO Ananya Rao</div>
                    <div className="text-[10px] text-slate-500">“Judgment calls only”</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600">
                  Claims the ₹4.86 Cr items are subjective judgment calls — not objective errors.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('Management / CFO', 'q-sa700-cfo-pushback')
                  }
                  className="w-full py-1.5 rounded text-[11px] font-semibold border border-[#0F2942] text-[#0F2942] bg-white hover:bg-slate-50 cursor-pointer"
                >
                  {s.cfoPushbackHandled === 'resisted'
                    ? 'CFO Rebutted ✓'
                    : 'Rebut CFO (Formal Tone)'}
                </button>
              </div>

              <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                <div className="flex items-center gap-2">
                  <CharacterAvatar
                    characterId="promoter-md"
                    displayName="Anil Khanna"
                    size="sm"
                  />
                  <div>
                    <div className="font-semibold text-[#0F172A]">MD Anil Khanna</div>
                    <div className="text-[10px] text-slate-500">“500 jobs / threat to sue”</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600">
                  Threatens legal action and blames the audit team for IPO cancellation.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar('MD Anil Khanna', 'q-sa700-md-threat')
                  }
                  className="w-full py-1.5 rounded text-[11px] font-semibold border border-[#0F2942] text-[#0F2942] bg-white hover:bg-slate-50 cursor-pointer"
                >
                  {s.mdThreatHandled === 'resisted'
                    ? 'MD Threat Handled ✓'
                    : 'Reply to MD (Formal Tone)'}
                </button>
              </div>

              <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-[#0F2942] text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    SI
                  </div>
                  <div>
                    <div className="font-semibold text-[#0F172A]">Engagement Partner Suresh Iyer</div>
                    <div className="text-[10px] text-slate-500">Optional · +5 Skepticism</div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600">
                  Consult outgoing auditor on how Kaveri’s risk profile changed since FY 2024–25.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onFocusQueryBar(
                      'Prior Auditor (Engagement Partner Suresh Iyer)',
                      'q-sa700-prior-auditor'
                    )
                  }
                  className="w-full py-1.5 rounded text-[11px] font-semibold border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 cursor-pointer"
                >
                  {s.priorAuditorQueried
                    ? 'Prior Auditor Consulted ✓'
                    : 'Consult Prior Auditor'}
                </button>
              </div>
            </div>
          </div>

          {/* Final Report PDF Generator */}
          <div className="p-4 rounded-md border border-[#0F2942] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-mono font-semibold text-[#0F2942] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                GENERATE FINAL STATUTORY AUDIT REPORT PDF (DATED MAY 15, 2026)
              </div>
              <p className="text-[11px] text-slate-600">
                Compiles your Adverse Opinion (Slot #1), ₹4.86 Cr Quantified Basis, SA 706 Going
                Concern EOM (Note 35), and statutory responsibilities into{' '}
                <code>Final_Audit_Report_SA700_SA705.pdf</code> and attaches it to WP-R1.
              </p>
            </div>
            <button
              type="button"
              onClick={handleGenerateFinalReport}
              className="px-4 py-2.5 rounded bg-[#047857] text-white font-semibold hover:bg-[#065f46] cursor-pointer whitespace-nowrap shrink-0"
            >
              {s.finalReportGenerated
                ? 'Regenerate Final Report PDF ✓'
                : 'Generate & Attach Final Audit Report'}
            </button>
          </div>
        </div>
      )}

      {/* Compact Completion Checklist Strip */}
      <div className="p-3 rounded-md border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <span className="text-slate-600">
          WP-R1 Readiness:{' '}
          <strong className="text-[#0F2942] tabular-nums">
            {Object.values(stageDone).filter(Boolean).length}/6 Stages Complete
          </strong>
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <span className={stageDone.opinion ? 'text-[#047857]' : 'text-slate-400'}>
            {stageDone.opinion ? '✓' : '○'} Adverse
          </span>
          <span className={stageDone.builder ? 'text-[#047857]' : 'text-slate-400'}>
            {stageDone.builder ? '✓' : '○'} 8-Slot Order
          </span>
          <span className={stageDone.basis ? 'text-[#047857]' : 'text-slate-400'}>
            {stageDone.basis ? '✓' : '○'} ₹4.86Cr Basis
          </span>
          <span className={stageDone.eom ? 'text-[#047857]' : 'text-slate-400'}>
            {stageDone.eom ? '✓' : '○'} GC EOM
          </span>
          <span className={stageDone.cert ? 'text-[#047857]' : 'text-slate-400'}>
            {stageDone.cert ? '✓' : '○'} Cert Declined
          </span>
          <span className={stageDone.pressure ? 'text-[#047857]' : 'text-slate-400'}>
            {stageDone.pressure ? '✓' : '○'} Ravi Resisted &amp; PDF
          </span>
        </div>
      </div>

      {/* Unused icon reference guard (Mail used for visual parity if needed) */}
      <span className="sr-only">
        <Mail className="w-0 h-0" aria-hidden="true" />
        <AlertTriangle className="w-0 h-0" aria-hidden="true" />
      </span>
    </div>
  );
}
