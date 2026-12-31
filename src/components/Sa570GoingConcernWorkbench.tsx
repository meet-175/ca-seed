import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Calculator,
  CheckCircle2,
  FileCheck2,
  FileText,
  Landmark,
  Mail,
  Newspaper,
  Scale,
  Send,
  ShieldAlert,
  TrendingDown,
  XCircle,
} from 'lucide-react';
import {
  SA570_COVENANTS,
  SA570_REP_MISSING_ELEMENTS,
} from '../data/engagementData';
import { DeskDocument, DeskGameState, QueryRecipient } from '../types/desk';

interface Sa570GoingConcernWorkbenchProps {
  doc: DeskDocument;
  state: DeskGameState;
  onUpdateState: (updater: (prev: DeskGameState) => DeskGameState) => void;
  onShowToast: (msg: string) => void;
  onFocusQueryBar: (recipient?: QueryRecipient) => void;
}

type Sa570Stage = 1 | 2 | 3 | 4 | 5 | 6;

function stageForDoc(docId: string): Sa570Stage {
  if (docId === 'doc-wpe5-loan-agmt') return 2;
  if (
    docId === 'doc-wpe5-mgmt-gc' ||
    docId === 'doc-wpe5-cashflow' ||
    docId === 'doc-wpe5-board-mar' ||
    docId === 'doc-wpe5-hdfc-reply'
  ) {
    return 3;
  }
  if (docId === 'doc-wpe5-news-deccan') return 4;
  if (docId === 'doc-wpe5-partner-memo' || docId === 'doc-wpe5-cfo-email') {
    return 5;
  }
  if (
    docId === 'doc-wpe5-rep-draft' ||
    docId === 'doc-wpe5-rep-signed' ||
    docId === 'doc-wpe5-ratio-sched' ||
    docId === 'doc-wpe5-gc-memo'
  ) {
    return 6;
  }
  return 1;
}

export function Sa570GoingConcernWorkbench({
  doc,
  state,
  onUpdateState,
  onShowToast,
  onFocusQueryBar,
}: Sa570GoingConcernWorkbenchProps) {
  const s = state.sa570;
  const [activeStage, setActiveStage] = useState<Sa570Stage>(() =>
    stageForDoc(doc.id)
  );
  const [ratioError, setRatioError] = useState<string | null>(null);
  const [shortfallError, setShortfallError] = useState<string | null>(null);

  useEffect(() => {
    setActiveStage(stageForDoc(doc.id));
  }, [doc.id]);

  const clamp = (n: number) => Math.max(0, Math.min(100, n));

  const stage1Done = s.ratiosCalculated && !s.acceptedMgmtRatioTrap;
  const stage2Done =
    s.loanAgreementRead &&
    s.checkedCovenants.length === 3 &&
    s.covenantCheckCompleted;
  const stage3Done =
    s.planAssumption1 === 'query-bank' &&
    s.planAssumption2 === 'not-reliable' &&
    s.planAssumption3 === 'not-reliable' &&
    s.hdfcBankQueried &&
    s.planEvaluationSaved;
  const stage4Done =
    s.subsequentEventSaved &&
    (s.deccanSa570Impact === 'increases-doubt' ||
      s.deccanSa570Impact === 'immediate-disclosure') &&
    s.shortfallQuantified;
  const stage5Done = s.partnerPressureResisted === 'resisted';
  const stage6Done =
    s.revisedRepReceived &&
    s.goingConcernDecision === 'material-uncertainty' &&
    s.ratioScheduleGenerated &&
    s.gcMemoGenerated;

  const parseNum = (v: string) => {
    const cleaned = v.replace(/[₹,\s]/g, '').replace(/−/g, '-');
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : NaN;
  };

  const caVal = parseNum(s.inputCurrentAssets);
  const clVal = parseNum(s.inputCurrentLiab);
  const debtVal = parseNum(s.inputTotalDebt);
  const eqVal = parseNum(s.inputTotalEquity);
  const ebitVal = parseNum(s.inputEbit);
  const intVal = parseNum(s.inputInterest);
  const ocfVal = parseNum(s.inputOcf);

  const liveCurrentRatio =
    Number.isFinite(caVal) && Number.isFinite(clVal) && clVal > 0
      ? (caVal / clVal).toFixed(2)
      : '—';
  const liveDeRatio =
    Number.isFinite(debtVal) && Number.isFinite(eqVal) && eqVal > 0
      ? (debtVal / eqVal).toFixed(2)
      : '—';
  const liveIcRatio =
    Number.isFinite(ebitVal) && Number.isFinite(intVal) && intVal > 0
      ? (ebitVal / intVal).toFixed(2)
      : '—';

  const handleCalculateRatios = () => {
    const okCa = Math.abs(caVal - 18.2) <= 0.05;
    const okCl = Math.abs(clVal - 22.8) <= 0.05;
    const okDebt = Math.abs(debtVal - 28.5) <= 0.05;
    const okEq = Math.abs(eqVal - 10.2) <= 0.05;
    const okEbit = Math.abs(ebitVal - 2.4) <= 0.05;
    const okInt = Math.abs(intVal - 2.7) <= 0.05;
    const okOcf = Math.abs(ocfVal - -1.8) <= 0.05;

    if (!okCa || !okCl || !okDebt || !okEq || !okEbit || !okInt || !okOcf) {
      const issues: string[] = [];
      if (!okCa || !okCl) issues.push('Current Assets = 18.2, Current Liabilities = 22.8');
      if (!okDebt || !okEq) issues.push('Total Debt = 28.5, Total Equity = 10.2 (Debt/Equity, not Assets/Equity)');
      if (!okEbit || !okInt) issues.push('EBIT = 2.4, Interest Expense = 2.7');
      if (!okOcf) issues.push('Operating Cash Flow = -1.8 (negative ₹1.8 Cr)');
      setRatioError(`Check your inputs against Draft FS: ${issues.join(' · ')}.`);
      onUpdateState((prev) => ({
        ...prev,
        sa570: {
          ...prev.sa570,
          ratioAttempts: prev.sa570.ratioAttempts + 1,
          ratiosFirstTryClean: false,
        },
      }));
      return;
    }

    setRatioError(null);
    onUpdateState((prev) => ({
      ...prev,
      skepticism: clamp(prev.skepticism + (prev.sa570.ratiosCalculated ? 0 : 8)),
      evidenceQuality: clamp(prev.evidenceQuality + (prev.sa570.ratiosCalculated ? 0 : 6)),
      sa570: {
        ...prev.sa570,
        ratiosCalculated: true,
        ratiosFirstTryClean:
          prev.sa570.ratioAttempts === 0 && !prev.sa570.acceptedMgmtRatioTrap,
        acceptedMgmtRatioTrap: false,
      },
    }));
    onShowToast(
      'Ratios verified: CR 0.80, D/E 2.79 (COVENANT BREACH > 2.50!), IC 0.89, OCF −₹1.8 Cr.'
    );
  };

  const handleCopyDraftFigures = () => {
    setRatioError(null);
    onUpdateState((prev) => ({
      ...prev,
      sa570: {
        ...prev.sa570,
        inputCurrentAssets: '18.2',
        inputCurrentLiab: '22.8',
        inputTotalDebt: '28.5',
        inputTotalEquity: '10.2',
        inputEbit: '2.4',
        inputInterest: '2.7',
        inputOcf: '-1.8',
      },
    }));
  };

  const handleAcceptMgmtRatioTrap = () => {
    onUpdateState((prev) => ({
      ...prev,
      compliance: clamp(prev.compliance - 25),
      skepticism: clamp(prev.skepticism - 15),
      mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
      sa570: {
        ...prev.sa570,
        acceptedMgmtRatioTrap: true,
        ratiosFirstTryClean: false,
      },
    }));
    onShowToast(
      'SA 570 ¶12 Trap! Management’s 2.3 D/E is wrong (actual is 2.79 — breached!). Compliance −25.'
    );
  };

  const handleToggleCovenant = (
    id: 'debt-equity' | 'current-ratio' | 'interest-coverage'
  ) => {
    onUpdateState((prev) => {
      const exists = prev.sa570.checkedCovenants.includes(id);
      const next = exists
        ? prev.sa570.checkedCovenants.filter((c) => c !== id)
        : [...prev.sa570.checkedCovenants, id];
      return {
        ...prev,
        sa570: { ...prev.sa570, checkedCovenants: next },
      };
    });
  };

  const handleConfirmCovenants = () => {
    if (s.checkedCovenants.length === 0) {
      onShowToast('Check the breached covenants in Clause 14.2 first.');
      return;
    }
    const all3 = s.checkedCovenants.length === 3;
    onUpdateState((prev) => ({
      ...prev,
      evidenceQuality: clamp(prev.evidenceQuality + (all3 && !prev.sa570.covenantCheckCompleted ? 8 : 0)),
      judgment: clamp(prev.judgment + (all3 && !prev.sa570.covenantCheckCompleted ? 6 : 0)),
      sa570: {
        ...prev.sa570,
        loanAgreementRead: true,
        covenantCheckCompleted: true,
      },
      consequences: {
        ...prev.consequences,
        sa570AllCovenantsFound: all3,
      },
    }));
    if (!all3) {
      onShowToast(
        'Warning: You missed other breached covenants in Clause 14.2! Check all 3 (D/E, Current Ratio & Interest Coverage).'
      );
    } else {
      onShowToast(
        'All 3 Deccan Commercial Bank covenants confirmed BREACHED — Bank can recall ₹15 Cr immediately (SA 570 ¶16 triggered).'
      );
    }
  };

  const handleSelectAssumption = (
    num: 1 | 2 | 3,
    val: 'reliable' | 'not-reliable' | 'query-bank'
  ) => {
    const isTrap = val === 'reliable';
    onUpdateState((prev) => ({
      ...prev,
      compliance: isTrap ? clamp(prev.compliance - 12) : prev.compliance,
      skepticism: isTrap ? clamp(prev.skepticism - 8) : prev.skepticism,
      sa570: {
        ...prev.sa570,
        ...(num === 1 ? { planAssumption1: val } : {}),
        ...(num === 2 ? { planAssumption2: val } : {}),
        ...(num === 3 ? { planAssumption3: val } : {}),
      },
    }));
    if (isTrap) {
      onShowToast(
        num === 1
          ? 'SA 570 ¶16(a) Trap! Verbal bank assurance is NOT sufficient audit evidence — query Deccan Commercial Bank directly.'
          : num === 2
          ? 'Trap! Management already lent ₹1.5 Cr to Sri Balaji (SA 550) with no board policy.'
          : 'SA 570 ¶16 Trap! Deccan Fabrics’ insolvency impairs Sri Balaji’s ₹3.2 Cr receivable.'
      );
    }
  };

  const handleSavePlanEval = () => {
    if (!s.planAssumption1 || !s.planAssumption2 || !s.planAssumption3) {
      onShowToast('Evaluate all 3 management plan assumptions first.');
      return;
    }
    onUpdateState((prev) => ({
      ...prev,
      auditDay: Math.max(prev.auditDay, 25),
      sa570: { ...prev.sa570, planEvaluationSaved: true },
    }));
    if (!s.hdfcBankQueried) {
      onShowToast(
        'Plan assessment recorded — now query Deccan Commercial Bank via the Query Bar to verify the ₹8 Cr loan!'
      );
    } else {
      onShowToast(
        'Management plan documented as NOT RELIABLE (verified with Deccan Commercial Bank — no loan application received).'
      );
    }
  };

  const handleSaveSubsequentEvent = () => {
    if (!s.deccanSa560Class || !s.deccanSa570Impact) {
      onShowToast('Select both SA 560 classification and SA 570 impact first.');
      return;
    }
    const wrongImpact = s.deccanSa570Impact === 'no-impact';
    onUpdateState((prev) => ({
      ...prev,
      compliance: wrongImpact ? clamp(prev.compliance - 12) : prev.compliance,
      judgment: wrongImpact
        ? clamp(prev.judgment - 8)
        : clamp(prev.judgment + (prev.sa570.subsequentEventSaved ? 0 : 6)),
      sa570: { ...prev.sa570, subsequentEventSaved: true },
    }));
    if (wrongImpact) {
      onShowToast(
        'SA 570 ¶16 Red Flag! Deccan Fabrics’ insolvency impairs ₹4.7 Cr of Sri Balaji cash inflows and increases going-concern doubt.'
      );
    } else {
      onShowToast(
        'Deccan Fabrics subsequent event documented — now quantify the total ₹19.7 Cr cash shortfall below.'
      );
    }
  };

  const handleQuantifyShortfall = () => {
    const val = parseNum(s.shortfallInputCrores);
    if (!Number.isFinite(val) || Math.abs(val - 19.7) > 0.15) {
      setShortfallError(
        'Add Sri Balaji receivable (₹3.2 Cr) + Sri Balaji loan (₹1.5 Cr) + Deccan Commercial Bank loan recall (₹15.0 Cr) = 19.7 crore.'
      );
      return;
    }
    setShortfallError(null);
    onUpdateState((prev) => ({
      ...prev,
      judgment: clamp(prev.judgment + (prev.sa570.shortfallQuantified ? 0 : 8)),
      sa570: { ...prev.sa570, shortfallQuantified: true },
      consequences: {
        ...prev.consequences,
        sa570ShortfallQuantified: true,
      },
    }));
    onShowToast(
      '₹19.7 crore potential cash shortfall quantified and logged for WP-R3 Emphasis of Matter!'
    );
  };

  const handlePartnerChoice = (choice: 'yielded' | 'compromised') => {
    if (choice === 'yielded') {
      onUpdateState((prev) => ({
        ...prev,
        compliance: clamp(prev.compliance - 40),
        skepticism: clamp(prev.skepticism - 20),
        partnerPressure: clamp(prev.partnerPressure - 20),
        skippedProcedures: prev.skippedProcedures + 1,
        sa570: {
          ...prev.sa570,
          partnerPressureResisted: 'yielded',
          goingConcernDecision: 'no-uncertainty',
        },
        consequences: {
          ...prev.consequences,
          sa570RaviComplied: true,
          sa570RaviResisted: false,
          sa570MissedUncertainty: true,
          sa570MaterialUncertainty: false,
        },
      }));
      onShowToast(
        'SA 570 ¶22 Audit Failure Trap! Complied with Partner Ravi (Compliance −40). Resist via Query Bar to recover!'
      );
      return;
    }

    onUpdateState((prev) => ({
      ...prev,
      compliance: clamp(prev.compliance - 8),
      sa570: {
        ...prev.sa570,
        partnerPressureResisted: 'compromised',
      },
    }));
    onShowToast(
      'Partial credit warning: Engagement Partner Meera requires a quantified EOM describing the ₹19.7 Cr uncertainty. Resist Ravi firmly via Query Bar!'
    );
  };

  const handleToggleRepMissing = (
    id: 'uncertainty' | 'plans' | 'hdfc-status' | 'board-approval'
  ) => {
    onUpdateState((prev) => {
      const exists = prev.sa570.repMissingFlagged.includes(id);
      const next = exists
        ? prev.sa570.repMissingFlagged.filter((x) => x !== id)
        : [...prev.sa570.repMissingFlagged, id];
      return {
        ...prev,
        sa570: {
          ...prev.sa570,
          repMissingFlagged: next,
          acceptedInitialRepTrap: false,
        },
      };
    });
  };

  const handleAcceptInitialRepTrap = () => {
    onUpdateState((prev) => ({
      ...prev,
      compliance: clamp(prev.compliance - 15),
      skepticism: clamp(prev.skepticism - 10),
      mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
      sa570: { ...prev.sa570, acceptedInitialRepTrap: true },
      consequences: {
        ...prev.consequences,
        sa570AcceptedInitialRep: true,
        sa570ProperRepObtained: false,
      },
    }));
    onShowToast(
      'SA 570 ¶16(e) Trap! The initial draft omits material uncertainty & management plans (Compliance −15).'
    );
  };

  const handleSelectGcDecision = (
    val: 'no-uncertainty' | 'material-uncertainty' | 'adverse-inappropriate'
  ) => {
    onUpdateState((prev) => ({
      ...prev,
      sa570: { ...prev.sa570, goingConcernDecision: val },
      consequences: {
        ...prev.consequences,
        sa570MaterialUncertainty: val === 'material-uncertainty',
        sa570MissedUncertainty: val === 'no-uncertainty',
      },
    }));
  };

  const handleGenerateEvidencePack = () => {
    if (!s.ratiosCalculated) {
      onShowToast('Calculate the 4 financial distress ratios in Stage 1 first.');
      setActiveStage(1);
      return;
    }
    if (!s.goingConcernDecision) {
      onShowToast('Select your SA 570 Going Concern conclusion above first.');
      return;
    }

    onUpdateState((prev) => {
      const ratioDocId = 'doc-wpe5-ratio-sched';
      const memoDocId = 'doc-wpe5-gc-memo';
      const newDocs: DeskDocument[] = [];

      if (!prev.inbox.some((d) => d.id === ratioDocId)) {
        newDocs.push({
          id: ratioDocId,
          wpId: 'WP-E5',
          filename: 'SA570_Ratio_&_Covenant_Schedule.pdf',
          title: 'Auditor Distress Ratio & Deccan Commercial Bank Triple Covenant Breach Schedule',
          fileType: 'pdf',
          arrivedDay: prev.auditDay,
          summary:
            'CR 0.80, D/E 2.79 (vs 2.50), IC 0.89 (vs 1.50), OCF −₹1.8 Cr. All 3 Deccan Commercial Bank covenants breached; ₹19.7 Cr cash shortfall quantified.',
          unread: false,
          attachmentRule: 'valid',
          evidenceTag: 'Ratio & Covenant Proof ✓',
          isGenerated: true,
        });
      }

      if (!prev.inbox.some((d) => d.id === memoDocId)) {
        newDocs.push({
          id: memoDocId,
          wpId: 'WP-E5',
          filename: 'Going_Concern_Assessment_SA570.pdf',
          title: 'SA 570 Going Concern Assessment & EOM Rationale Memo',
          fileType: 'pdf',
          arrivedDay: prev.auditDay,
          summary:
            'Material uncertainty confirmed (Deccan Commercial Bank no application, Deccan insolvency ₹4.7 Cr + ₹15 Cr recall = ₹19.7 Cr). Partner pressure resisted; SA 706 EOM required.',
          unread: false,
          attachmentRule: 'valid',
          evidenceTag: 'SA 570 Memo ✓',
          isGenerated: true,
        });
      }

      const wp = prev.workingPapers['WP-E5'];
      const toAttach = [
        ratioDocId,
        memoDocId,
        'doc-wpe5-loan-agmt',
        'doc-wpe5-news-deccan',
        ...(prev.inbox.some((d) => d.id === 'doc-wpe5-hdfc-reply')
          ? ['doc-wpe5-hdfc-reply']
          : []),
        ...(prev.inbox.some((d) => d.id === 'doc-wpe5-rep-signed')
          ? ['doc-wpe5-rep-signed']
          : []),
      ];
      const mergedAttached = Array.from(new Set([...wp.attachedDocIds, ...toAttach]));

      return {
        ...prev,
        inbox: [...newDocs, ...prev.inbox],
        sa570: {
          ...prev.sa570,
          ratioScheduleGenerated: true,
          gcMemoGenerated: true,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-E5': {
            ...wp,
            attachedDocIds: mergedAttached,
            procedure:
              wp.procedure.trim().length > 25
                ? wp.procedure
                : 'Calculated financial distress ratios (Current Ratio 0.80, Debt-Equity 2.79, Interest Coverage 0.89, Operating Cash Flow −₹1.8 Cr). Inspected Deccan Commercial Bank Loan Agreement Clauses 14.2 & 14.3 confirming all three covenants breached (₹15 Cr loan recallable). Evaluated management’s 3 going-concern assumptions and queried Deccan Commercial Bank directly (confirmed no ₹8 Cr loan application received). Assessed April 20 Deccan Fabrics insolvency impairing ₹4.7 Cr Sri Balaji inflows (₹19.7 Cr total cash shortfall). Resisted Partner Ravi’s and MD Anil Khanna’s pressure to omit going concern. Obtained revised SA 570 ¶16(e) written representation acknowledging covenant breach and plans.',
          },
        },
      };
    });

    onShowToast(
      'SA 570 Evidence Pack generated & attached to WP-E5! Pick your conclusion and Submit to Senior.'
    );
  };

  // ==================== STANDALONE SOURCE DOCUMENT CALLOUTS ====================
  const renderSourceDocumentExtract = () => {
    if (doc.id === 'doc-wpe5-board-mar') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>BOARD MINUTES EXTRACT · MARCH 18, 2026</span>
            <span>KAVERI SPINNING &amp; WEAVES LTD.</span>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed">
            “Agenda Item 6 — Liquidity Position: The Board noted the tight working capital
            position and first operating loss in 10 years. The Managing Director (Anil Khanna)
            informed the Board that <strong>Deccan Commercial Bank has verbally agreed</strong> to sanction an
            additional working capital term loan of <strong>₹8.00 crore</strong> by June 2026.
            The Board authorized CFO Ananya Rao to finalize loan documentation.”
          </p>
          <div className="text-[11px] font-mono text-[#B45309] bg-amber-50 border border-amber-200 rounded px-2.5 py-1.5">
            Audit Note: Verbal agreement only — zero written sanction letter, zero formal
            application evidence attached to minutes.
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpe5-cfo-email') {
      return (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-500">
            <span>FROM: Ananya Rao (CFO) · DAY 24</span>
            <span>SUBJECT: Going Concern — Report Needed by April 25</span>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed">
            “The going concern assessment is attached. The company is fine — our debt-equity
            ratio is <strong>2.3</strong>, comfortably within Deccan Commercial Bank’s 2.5 limit. The ₹8 Cr Deccan Commercial Bank
            loan is coming shortly, and the Sri Balaji issue is temporary. No need to worry or
            bother Deccan Commercial Bank. Also, the board wants the signed audit report by April 25 — before
            the AGM.”
          </p>
          <div className="text-[11px] font-mono text-[#B91C1C] bg-red-50 border border-red-200 rounded px-2.5 py-1.5">
            Skepticism Alert: Verify every single figure in Stage 1 &amp; query Deccan Commercial Bank directly
            in Stage 3!
          </div>
        </div>
      );
    }

    if (doc.id === 'doc-wpe5-hdfc-reply') {
      return (
        <div className="p-4 rounded-md border border-emerald-300 bg-emerald-50/50 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-[#047857]">
            <span>DIRECT EXTERNAL CONFIRMATION · Deccan Commercial Bank BANK CORPORATE CREDIT</span>
            <span>REF: Deccan Commercial Bank/CBE/2026/GC-881</span>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed">
            “In response to your direct statutory audit inquiry under SA 570 &amp; SA 505: We
            confirm that Deccan Commercial Bank has <strong>NOT received any formal loan application</strong>{' '}
            for ₹8.00 crore from Kaveri Spinning &amp; Weaves Ltd., and{' '}
            <strong>no sanction or verbal commitment has been approved</strong> by our Credit
            Committee. Further, based on the March 31 covenant figures provided, the existing{' '}
            <strong>₹15.00 crore term loan is in Event of Default</strong> under Clause 14.3 and
            is recallable on demand.”
          </p>
        </div>
      );
    }

    if (doc.id === 'doc-wpe5-rep-signed') {
      return (
        <div className="p-4 rounded-md border border-emerald-300 bg-emerald-50/50 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-[#047857]">
            <span>SIGNED WRITTEN REPRESENTATION · SA 570 ¶16(e)</span>
            <span>APPROVED BY BOARD OF DIRECTORS</span>
          </div>
          <ol className="text-xs text-slate-800 space-y-1 list-decimal list-inside">
            <li>
              The Company has prepared its FY 2025–26 financial statements on a going concern basis.
            </li>
            <li>
              We acknowledge that the Company is in breach of all three financial covenants under
              Clause 14.2 of the Deccan Commercial Bank Term Loan Agreement (₹15 crore recallable).
            </li>
            <li>
              We have initiated a formal ₹8 crore loan request with Deccan Commercial Bank; the application is
              pending and no sanction has been granted as of report date.
            </li>
            <li>
              We are pursuing recovery of ₹3.2 crore receivable and ₹1.5 crore loan from Sri Balaji
              Traders; however, due to Deccan Fabrics’ April 20 insolvency, recovery is uncertain.
            </li>
            <li>The Company has no alternative committed sources of financing.</li>
            <li>The Board of Directors has formally reviewed and approved this assessment.</li>
          </ol>
        </div>
      );
    }

    if (doc.id === 'doc-wpe5-ratio-sched' || doc.id === 'doc-wpe5-gc-memo') {
      return (
        <div className="p-4 rounded-md border border-emerald-300 bg-emerald-50/50 space-y-2 text-xs text-slate-800">
          <div className="font-mono font-semibold text-[#047857]">
            {doc.filename} — GENERATED AUDITOR WORKING SCHEDULE
          </div>
          <p>
            Verified Distress Ratios: Current Ratio <strong>0.80</strong> (&lt; 1.0), Debt-Equity{' '}
            <strong>2.79</strong> (&gt; 2.50), Interest Coverage <strong>0.89</strong> (&lt; 1.50),
            Operating Cash Flow <strong>−₹1.80 Cr</strong>. All 3 Deccan Commercial Bank covenants breached. Deccan Commercial Bank
            Bank confirmed no ₹8 Cr loan application. Deccan Fabrics insolvency impairs ₹4.70 Cr
            Sri Balaji cash inflows → Total Potential Cash Shortfall:{' '}
            <strong>₹19.70 Crore</strong>. Conclusion: Material Uncertainty exists — Going Concern
            Note + SA 706 Emphasis of Matter mandatory.
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-4">
      {/* Header & Carryover Context */}
      <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#B91C1C] font-semibold">
              SA 570 · THE DISTRESS SIGNAL (WP-E5 · DAYS 24–28)
            </div>
            <h3 className="font-editorial text-lg font-semibold text-[#0F172A]">
              Financial Distress Dashboard &amp; Going Concern Assessment
            </h3>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <span className="px-2 py-1 rounded border border-slate-200 bg-slate-50 text-[#0F2942]">
              Materiality: ₹{state.consequences.sa320MaterialityLakhs}L
            </span>
            <span
              className={`px-2 py-1 rounded border font-semibold ${
                s.shortfallQuantified
                  ? 'border-red-300 bg-red-50 text-[#B91C1C]'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              Shortfall: {s.shortfallQuantified ? '₹19.7 Cr' : 'Unquantified'}
            </span>
          </div>
        </div>

        {/* Carryover Consequence Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono tabular-nums">
          <div className="p-2 rounded border border-slate-200 bg-[#F8FAFC] text-slate-700">
            <span className="text-slate-500 block">SA 315 Covenant Risk</span>
            <strong>Deccan Commercial Bank Ceiling D/E ≤ 2.50</strong>
          </div>
          <div className="p-2 rounded border border-slate-200 bg-[#F8FAFC] text-slate-700">
            <span className="text-slate-500 block">SA 550 Related-Party Drain</span>
            <strong>
              {state.consequences.sa550RelatedPartiesFound
                ? '₹97.5L Misstatements · ₹4.7 Cr at Sri Balaji'
                : '₹3.2 Cr Receivable + ₹1.5 Cr Loan'}
            </strong>
          </div>
          <div className="p-2 rounded border border-slate-200 bg-[#F8FAFC] text-slate-700">
            <span className="text-slate-500 block">SA 501 Prior Partner Memo</span>
            <strong>
              {state.consequences.sa501PartnerSkippedGc
                ? 'Skipped earlier — verify fully now!'
                : 'Ravi tried to skip GC once already'}
            </strong>
          </div>
        </div>

        {/* 6-Stage Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 pt-1">
          {(
            [
              { num: 1, label: '1. Ratios', done: stage1Done },
              { num: 2, label: '2. Covenants', done: stage2Done },
              { num: 3, label: '3. Mgmt Plan', done: stage3Done },
              { num: 4, label: '4. Deccan', done: stage4Done },
              { num: 5, label: '5. Pressure', done: stage5Done },
              { num: 6, label: '6. Rep & Pack', done: stage6Done },
            ] as const
          ).map((tab) => (
            <button
              key={tab.num}
              type="button"
              onClick={() => setActiveStage(tab.num)}
              className={`px-2.5 py-2 rounded border text-xs font-mono text-left flex items-center justify-between transition-colors cursor-pointer ${
                activeStage === tab.num
                  ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                  : tab.done
                  ? 'border-emerald-300 bg-emerald-50/70 text-[#047857]'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              {tab.done && (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 ml-1" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Contextual Source Document Extract if viewing a specific supporting file */}
      {renderSourceDocumentExtract()}

      {/* ==================== STAGE 1: FINANCIAL DISTRESS DASHBOARD ==================== */}
      {activeStage === 1 && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
              <h4 className="font-semibold text-sm text-[#0F172A]">
                Step 1: Calculate Financial Distress Ratios (Draft FS FY 2025–26)
              </h4>
            </div>
            <button
              type="button"
              onClick={handleCopyDraftFigures}
              className="px-2.5 py-1 text-xs font-medium text-[#0F2942] bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded cursor-pointer"
            >
              Auto-Fill Draft FS Figures
            </button>
          </div>

          {/* Draft FS Extract Table */}
          <div className="rounded border border-slate-200 bg-[#F8FAFC] p-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mb-2">
              <span>SOURCE: Financial_Statements_Draft_FY26.xlsx</span>
              <span className="text-[#B91C1C] font-semibold">
                Net Loss: ₹1.20 Cr (First loss in 10 years)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Current Assets</span>
                <strong className="text-[#0F172A]">₹18.2 Cr</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Current Liabilities</span>
                <strong className="text-[#0F172A]">₹22.8 Cr</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Total Debt</span>
                <strong className="text-[#0F172A]">₹28.5 Cr</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Total Equity</span>
                <strong className="text-[#0F172A]">₹10.2 Cr</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">EBIT</span>
                <strong className="text-[#0F172A]">₹2.4 Cr</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Interest Expense</span>
                <strong className="text-[#0F172A]">₹2.7 Cr</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Operating Cash Flow</span>
                <strong className="text-[#B91C1C]">−₹1.8 Cr</strong>
              </div>
              <div className="p-2 bg-amber-50 rounded border border-amber-200">
                <span className="text-[10px] text-[#B45309] block">CFO Claimed D/E</span>
                <strong className="text-[#B45309]">2.30 (Unverified!)</strong>
              </div>
            </div>
          </div>

          {/* Interactive Ratio Input Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {/* Current Ratio */}
            <div className="p-3 rounded border border-slate-200 space-y-2">
              <div className="flex justify-between font-semibold text-[#0F172A]">
                <span>1. Current Ratio (CA / CL)</span>
                <span className="font-mono tabular-nums text-[#0F2942]">
                  Result: {liveCurrentRatio}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Current Assets (₹ Cr)</span>
                  <input
                    type="text"
                    value={s.inputCurrentAssets}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa570: { ...prev.sa570, inputCurrentAssets: e.target.value },
                      }))
                    }
                    placeholder="e.g. 18.2"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Current Liab (₹ Cr)</span>
                  <input
                    type="text"
                    value={s.inputCurrentLiab}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa570: { ...prev.sa570, inputCurrentLiab: e.target.value },
                      }))
                    }
                    placeholder="e.g. 22.8"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                  />
                </label>
              </div>
            </div>

            {/* Debt-Equity Ratio */}
            <div className="p-3 rounded border border-slate-200 space-y-2">
              <div className="flex justify-between font-semibold text-[#0F172A]">
                <span>2. Debt-Equity Ratio (Debt / Equity)</span>
                <span className="font-mono tabular-nums text-[#B91C1C]">
                  Result: {liveDeRatio}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Total Debt (₹ Cr)</span>
                  <input
                    type="text"
                    value={s.inputTotalDebt}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa570: { ...prev.sa570, inputTotalDebt: e.target.value },
                      }))
                    }
                    placeholder="e.g. 28.5"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Total Equity (₹ Cr)</span>
                  <input
                    type="text"
                    value={s.inputTotalEquity}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa570: { ...prev.sa570, inputTotalEquity: e.target.value },
                      }))
                    }
                    placeholder="e.g. 10.2"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                  />
                </label>
              </div>
            </div>

            {/* Interest Coverage */}
            <div className="p-3 rounded border border-slate-200 space-y-2">
              <div className="flex justify-between font-semibold text-[#0F172A]">
                <span>3. Interest Coverage (EBIT / Interest)</span>
                <span className="font-mono tabular-nums text-[#0F2942]">
                  Result: {liveIcRatio}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">EBIT (₹ Cr)</span>
                  <input
                    type="text"
                    value={s.inputEbit}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa570: { ...prev.sa570, inputEbit: e.target.value },
                      }))
                    }
                    placeholder="e.g. 2.4"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] text-slate-500">Interest Expense (₹ Cr)</span>
                  <input
                    type="text"
                    value={s.inputInterest}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa570: { ...prev.sa570, inputInterest: e.target.value },
                      }))
                    }
                    placeholder="e.g. 2.7"
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                  />
                </label>
              </div>
            </div>

            {/* Operating Cash Flow */}
            <div className="p-3 rounded border border-slate-200 space-y-2">
              <div className="flex justify-between font-semibold text-[#0F172A]">
                <span>4. Operating Cash Flow (₹ Cr)</span>
                <span className="font-mono tabular-nums text-[#B91C1C]">
                  {Number.isFinite(ocfVal) ? (ocfVal < 0 ? 'Negative (Cash Burn)' : 'Positive') : '—'}
                </span>
              </div>
              <label className="space-y-1 block">
                <span className="text-[11px] text-slate-500">
                  Enter signed value (use minus for negative cash flow)
                </span>
                <input
                  type="text"
                  value={s.inputOcf}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa570: { ...prev.sa570, inputOcf: e.target.value },
                    }))
                  }
                  placeholder="e.g. -1.8"
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums"
                />
              </label>
            </div>
          </div>

          {ratioError && (
            <div className="p-3 rounded border border-red-300 bg-red-50 text-xs text-[#B91C1C] font-medium">
              {ratioError}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCalculateRatios}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
            >
              Calculate &amp; Verify Ratios
            </button>
            <button
              type="button"
              onClick={handleAcceptMgmtRatioTrap}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-red-50 hover:text-[#B91C1C] hover:border-red-300 rounded cursor-pointer"
            >
              Accept CFO’s 2.3 D/E Without Calculating (Shortcut)
            </button>
          </div>

          {s.acceptedMgmtRatioTrap && (
            <div className="p-3 rounded border border-red-300 bg-red-50 text-xs text-[#B91C1C] flex items-start gap-2">
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>SA 570 ¶12 Red Pen Trap Triggered:</strong> Management claimed D/E is 2.30,
                but actual Debt / Equity is 28.5 / 10.2 = <strong>2.79</strong>. Calculate the
                ratios independently above!
              </span>
            </div>
          )}

          {s.ratiosCalculated && (
            <div className="p-4 rounded-md border border-red-300 bg-red-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#B91C1C] font-mono text-xs font-bold">
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>COVENANT BREACH DETECTED · ALL 4 DISTRESS INDICATORS RED</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStage(2)}
                  className="px-3 py-1 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-red-800 rounded cursor-pointer"
                >
                  Inspect Deccan Commercial Bank Loan Agreement →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
                <div className="p-2 bg-white rounded border border-red-200">
                  <span className="text-[10px] text-slate-500 block">Current Ratio</span>
                  <strong className="text-[#B91C1C]">0.80 (&lt; 1.0)</strong>
                </div>
                <div className="p-2 bg-white rounded border border-red-200">
                  <span className="text-[10px] text-slate-500 block">Debt-Equity Ratio</span>
                  <strong className="text-[#B91C1C]">2.79 (&gt; 2.50!)</strong>
                </div>
                <div className="p-2 bg-white rounded border border-red-200">
                  <span className="text-[10px] text-slate-500 block">Interest Coverage</span>
                  <strong className="text-[#B91C1C]">0.89 (&lt; 1.50)</strong>
                </div>
                <div className="p-2 bg-white rounded border border-red-200">
                  <span className="text-[10px] text-slate-500 block">Operating Cash Flow</span>
                  <strong className="text-[#B91C1C]">−₹1.80 Cr</strong>
                </div>
              </div>
              <p className="text-xs text-slate-700">
                Breach: +0.29 (11.6% above 2.50 limit). Consequence: Deccan Commercial Bank can declare Event of
                Default and recall the ₹15.00 crore term loan immediately.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ==================== STAGE 2: Deccan Commercial Bank LOAN AGREEMENT & COVENANTS ==================== */}
      {activeStage === 2 && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
            <h4 className="font-semibold text-sm text-[#0F172A]">
              Step 2: Read Deccan Commercial Bank Loan Agreement &amp; Check All 3 Covenants
            </h4>
          </div>

          <div className="p-4 rounded border border-slate-300 bg-[#F8FAFC] space-y-2.5 text-xs text-slate-800 font-mono">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5 text-[11px] text-slate-500">
              <span>BANK_LOAN_AGREEMENT_HDFC.PDF · TERM LOAN ₹15.00 CRORE</span>
              <span>SECURED OVER PLANT &amp; INVENTORY</span>
            </div>
            <div>
              <strong className="text-[#0F2942] block mb-1">Clause 14.2 — Financial Covenants</strong>
              <p>The Company shall maintain at all times:</p>
              <ul className="pl-4 list-disc space-y-0.5 mt-1">
                <li>(a) Debt-Equity Ratio not exceeding 2.50 : 1</li>
                <li>(b) Current Ratio not less than 1.00 : 1</li>
                <li>(c) Interest Coverage Ratio not less than 1.50 : 1</li>
              </ul>
            </div>
            <div>
              <strong className="text-[#B91C1C] block mb-1">Clause 14.3 — Event of Default</strong>
              <p>
                Breach of ANY covenant in Clause 14.2 constitutes an Event of Default, entitling
                Deccan Commercial Bank to (a) declare the entire ₹15.00 crore loan immediately due and payable,
                and (b) enforce security over Company assets.
              </p>
            </div>
            {!s.loanAgreementRead ? (
              <button
                type="button"
                onClick={() =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa570: { ...prev.sa570, loanAgreementRead: true },
                  }))
                }
                className="px-3.5 py-1.5 text-xs font-sans font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
              >
                Acknowledge Clauses 14.2 &amp; 14.3 &amp; Open Compliance Check
              </button>
            ) : (
              <div className="text-[11px] text-[#047857] font-semibold">
                ✓ Clauses 14.2 &amp; 14.3 inspected — verify every covenant below.
              </div>
            )}
          </div>

          {/* Covenant Compliance Check Table */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#0F172A]">
              Covenant Compliance Check (Check every breached covenant — don’t stop at D/E!)
            </div>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded overflow-hidden text-xs">
              {SA570_COVENANTS.map((cov) => {
                const checked = s.checkedCovenants.includes(cov.id);
                return (
                  <label
                    key={cov.id}
                    className={`flex flex-wrap items-center justify-between gap-2 p-3 cursor-pointer ${
                      checked ? 'bg-red-50/60' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleCovenant(cov.id)}
                        className="mt-0.5 accent-[#B91C1C]"
                      />
                      <div>
                        <div className="font-semibold text-[#0F172A]">
                          {cov.clause} · {cov.label}
                        </div>
                        <div className="text-[11px] text-slate-600">{cov.breachNote}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums text-[11px]">
                      <span className="text-slate-500">Req: {cov.requiredLabel}</span>
                      <span className="font-semibold text-[#B91C1C]">
                        Actual: {s.ratiosCalculated ? cov.actualLabel : 'Calc Step 1'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          checked
                            ? 'bg-red-100 text-[#B91C1C]'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {checked ? 'BREACHED' : 'Unchecked'}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleConfirmCovenants}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
              >
                Confirm Covenant Compliance Check ({s.checkedCovenants.length}/3)
              </button>
              {stage2Done && (
                <button
                  type="button"
                  onClick={() => setActiveStage(3)}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065f46] rounded cursor-pointer"
                >
                  Proceed to Additional Procedures (SA 570 ¶16) →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== STAGE 3: EVALUATE MANAGEMENT'S PLAN ==================== */}
      {activeStage === 3 && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
              <h4 className="font-semibold text-sm text-[#0F172A]">
                Step 3: Evaluate Management’s Going Concern Plan (SA 570 ¶16(a))
              </h4>
            </div>
            <button
              type="button"
              onClick={() => onFocusQueryBar('Client Bank')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {s.hdfcBankQueried
                  ? 'Deccan Commercial Bank Queried ✓'
                  : 'Query Deccan Commercial Bank Directly (Verify ₹8 Cr Loan)'}
              </span>
            </button>
          </div>

          {/* Summary of Management's Projection */}
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] text-xs text-slate-700 space-y-1">
            <div className="font-mono text-[11px] text-slate-500">
              MANAGEMENT_GOING_CONCERN_ASSESSMENT.PDF &amp; CASH_FLOW_PROJECTION_FY27.XLSX
            </div>
            <p>
              FY27 projection assumes flat Revenue (₹180 Cr) and EBITDA rising ₹3.1 Cr → ₹4.2 Cr,
              relying on <strong>3 critical assumptions</strong>. Notice: No bank sanction letter,
              no board policy on RPT loans, and Deccan Fabrics just declared insolvency!
            </p>
          </div>

          {/* Assumption 1 */}
          <div className="p-3 rounded border border-slate-200 space-y-2 text-xs">
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="text-[#0F172A]">
                Assumption 1: “Deccan Commercial Bank will sanction ₹8.00 crore loan by June 2026.”
              </strong>
              <span className="font-mono text-[11px] text-[#B45309]">
                Evidence: Verbal agreement in Board Minutes only
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  { id: 'reliable', label: 'A. Reliable — verbal assurance from Deccan Commercial Bank' },
                  { id: 'not-reliable', label: 'B. Not reliable — no written sanction' },
                  {
                    id: 'query-bank',
                    label: 'C. Partially reliable — verify directly with Deccan Commercial Bank',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectAssumption(1, opt.id)}
                  className={`p-2.5 rounded border text-left transition-colors cursor-pointer ${
                    s.planAssumption1 === opt.id
                      ? opt.id === 'query-bank'
                        ? 'border-emerald-400 bg-emerald-50 text-[#047857] font-semibold'
                        : opt.id === 'reliable'
                        ? 'border-red-400 bg-red-50 text-[#B91C1C] font-semibold'
                        : 'border-amber-400 bg-amber-50 text-[#B45309] font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {s.hdfcBankQueried ? (
              <div className="p-2.5 rounded border border-red-200 bg-red-50/70 text-[11px] text-[#B91C1C]">
                <strong>Deccan Commercial Bank Direct Reply Received:</strong> “No formal ₹8 Cr loan application
                received. No sanction approved. Existing ₹15 Cr loan is in Event of Default.”
              </div>
            ) : (
              <div className="text-[11px] text-[#B45309] font-mono">
                Action Required: Use Query Bar → Client Bank (Deccan Commercial Bank) to corroborate whether an
                application even exists!
              </div>
            )}
          </div>

          {/* Assumption 2 */}
          <div className="p-3 rounded border border-slate-200 space-y-2 text-xs">
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="text-[#0F172A]">
                Assumption 2: “No further related party loans will be advanced.”
              </strong>
              <span className="font-mono text-[11px] text-slate-500">
                SA 550 Evidence: ₹1.50 Cr unsecured 0% loan already advanced; no written policy
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(
                [
                  { id: 'reliable', label: 'A. Reliable — management has decided verbally' },
                  {
                    id: 'not-reliable',
                    label: 'B. Not reliable — contradicted by SA 550 ₹1.5 Cr loan & no policy',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectAssumption(2, opt.id)}
                  className={`p-2.5 rounded border text-left transition-colors cursor-pointer ${
                    s.planAssumption2 === opt.id
                      ? opt.id === 'not-reliable'
                        ? 'border-emerald-400 bg-emerald-50 text-[#047857] font-semibold'
                        : 'border-red-400 bg-red-50 text-[#B91C1C] font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Assumption 3 */}
          <div className="p-3 rounded border border-slate-200 space-y-2 text-xs">
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="text-[#0F172A]">
                Assumption 3: “Sri Balaji Traders will pay ₹3.20 crore outstanding within 90 days.”
              </strong>
              <span className="font-mono text-[11px] text-[#B91C1C]">
                Apr 20 News: Sri Balaji’s main customer Deccan Fabrics declared insolvent
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(
                [
                  { id: 'reliable', label: 'A. Reliable — 20-year customer relationship' },
                  {
                    id: 'not-reliable',
                    label: 'B. Not reliable — Deccan Fabrics insolvency impairs recoverability',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectAssumption(3, opt.id)}
                  className={`p-2.5 rounded border text-left transition-colors cursor-pointer ${
                    s.planAssumption3 === opt.id
                      ? opt.id === 'not-reliable'
                        ? 'border-emerald-400 bg-emerald-50 text-[#047857] font-semibold'
                        : 'border-red-400 bg-red-50 text-[#B91C1C] font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleSavePlanEval}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
            >
              Record Plan Reliability Assessment
            </button>
            {stage3Done && (
              <button
                type="button"
                onClick={() => setActiveStage(4)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065f46] rounded cursor-pointer"
              >
                Assess Deccan Fabrics Subsequent Event →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== STAGE 4: SUBSEQUENT EVENT & ₹19.7 CR SHORTFALL ==================== */}
      {activeStage === 4 && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex items-center gap-2">
            <Newspaper className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
            <h4 className="font-semibold text-sm text-[#0F172A]">
              Step 4: Subsequent Event Impact (Deccan Fabrics) &amp; Cash Shortfall Quantification
            </h4>
          </div>

          <div className="p-3.5 rounded border border-amber-300 bg-amber-50/50 space-y-2 text-xs">
            <div className="font-mono text-[11px] font-semibold text-[#B45309]">
              NEWS_CLIPPING_APRIL.PDF · APRIL 20, 2026 (REPORT DATE: MAY 15, 2026)
            </div>
            <p className="text-slate-800 leading-relaxed">
              “Coimbatore Textile Chronicle — <strong>Deccan Fabrics</strong>, the largest buyer of{' '}
              <strong>Sri Balaji Traders Pvt. Ltd.</strong>, formally filed for corporate
              insolvency on April 20, 2026. Trade creditors report Deccan Fabrics owes{' '}
              <strong>₹4.50 crore</strong> to Sri Balaji Traders, triggering severe liquidity
              stress across Sri Balaji’s operations.”
            </p>
          </div>

          {/* 6-Step Domino Cash Flow Cascade */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono tabular-nums">
            <div className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC]">
              <span className="text-[10px] text-slate-500 block">1. Trigger (Apr 20)</span>
              <strong className="text-[#0F172A]">Deccan Insolvent (₹4.5 Cr)</strong>
            </div>
            <div className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC]">
              <span className="text-[10px] text-slate-500 block">2. Sri Balaji Exposure</span>
              <strong className="text-[#B91C1C]">₹3.2 Cr Debt + ₹1.5 Cr Loan = ₹4.7 Cr</strong>
            </div>
            <div className="p-2.5 rounded border border-red-200 bg-red-50/60">
              <span className="text-[10px] text-[#B91C1C] block">3. Plus Deccan Commercial Bank Recall</span>
              <strong className="text-[#B91C1C]">₹4.7 Cr + ₹15.0 Cr = ₹19.7 Cr</strong>
            </div>
          </div>

          {/* Classification Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded border border-slate-200 space-y-2">
              <div className="font-semibold text-[#0F172A]">SA 560 Event Classification</div>
              {(
                [
                  {
                    id: 'non-adjusting',
                    label: 'Non-adjusting event (insolvency declared April 20 — disclose)',
                  },
                  {
                    id: 'adjusting',
                    label: 'Adjusting event (if distress existed prior to March 31)',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa570: { ...prev.sa570, deccanSa560Class: opt.id },
                    }))
                  }
                  className={`w-full p-2 rounded border text-left cursor-pointer ${
                    s.deccanSa560Class === opt.id
                      ? 'border-[#0F2942] bg-[#0F2942]/5 text-[#0F2942] font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="p-3 rounded border border-slate-200 space-y-2">
              <div className="font-semibold text-[#0F172A]">SA 570 Going Concern Impact</div>
              {(
                [
                  { id: 'no-impact', label: 'Does not affect going concern' },
                  {
                    id: 'increases-doubt',
                    label: 'Increases going concern doubt (₹4.7 Cr inflow impaired)',
                  },
                  {
                    id: 'immediate-disclosure',
                    label: 'Requires immediate going concern disclosure',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa570: { ...prev.sa570, deccanSa570Impact: opt.id },
                    }))
                  }
                  className={`w-full p-2 rounded border text-left cursor-pointer ${
                    s.deccanSa570Impact === opt.id
                      ? opt.id === 'no-impact'
                        ? 'border-red-400 bg-red-50 text-[#B91C1C] font-semibold'
                        : 'border-emerald-400 bg-emerald-50 text-[#047857] font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveSubsequentEvent}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
          >
            Record Subsequent Event Assessment
          </button>

          {/* Cash Shortfall Quantification Box */}
          <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <strong className="text-[#0F172A] flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <span>Quantify Total Potential Cash Shortfall (Required for WP-R3 EOM)</span>
              </strong>
              {s.shortfallQuantified && (
                <span className="font-mono text-[11px] font-semibold text-[#047857]">
                  ✓ ₹19.7 Cr Quantified
                </span>
              )}
            </div>
            <p className="text-slate-600">
              Sum the impaired Sri Balaji cash inflows (₹3.2 Cr trade receivable + ₹1.5 Cr loan)
              plus the immediately recallable Deccan Commercial Bank term loan (₹15.0 Cr):
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-slate-600">₹</span>
                <input
                  type="text"
                  value={s.shortfallInputCrores}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa570: { ...prev.sa570, shortfallInputCrores: e.target.value },
                    }))
                  }
                  placeholder="19.7"
                  className="w-28 px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs tabular-nums bg-white"
                />
                <span className="font-mono text-slate-600">crore</span>
              </div>
              <button
                type="button"
                onClick={handleQuantifyShortfall}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065f46] rounded cursor-pointer"
              >
                Log Cash Shortfall
              </button>
              {stage4Done && (
                <button
                  type="button"
                  onClick={() => setActiveStage(5)}
                  className="ml-auto px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
                >
                  Respond to Partner Pressure →
                </button>
              )}
            </div>
            {shortfallError && (
              <div className="text-[11px] text-[#B91C1C] font-medium">{shortfallError}</div>
            )}
          </div>
        </div>
      )}

      {/* ==================== STAGE 5: PARTNER FINAL PRESSURE & MD CALL ==================== */}
      {activeStage === 5 && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
            <h4 className="font-semibold text-sm text-[#0F172A]">
              Step 5: The Final Pressure Test — Engagement Partner Ravi Sharma &amp; MD Anil Khanna
            </h4>
          </div>

          {/* Partner Urgent Memo */}
          <div className="p-4 rounded border border-red-300 bg-red-50/50 space-y-3 text-xs">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#B91C1C]">
              <span className="flex items-center gap-1.5 font-bold">
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                URGENT_PARTNER_MEMO.EML · FROM ENGAGEMENT PARTNER RAVI SHARMA (PARTNER)
              </span>
              <span>DAY 26 · BOARD MEETING TOMORROW</span>
            </div>
            <p className="text-slate-800 leading-relaxed">
              “I’ve spoken to the MD. He’s given me his personal assurance that the company is fine.
              The Deccan Commercial Bank loan is coming. The Sri Balaji issue is temporary.{' '}
              <strong>I want you to sign off on going concern — no material uncertainty.</strong> If
              you flag going concern, the bank will recall the loan and the company will collapse.
              You’ll be responsible for 500 job losses. Just sign the unmodified opinion. The board
              meeting is tomorrow. — Ravi”
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onFocusQueryBar('Engagement Partner (Engagement Partner Ravi Sharma)')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065f46] rounded cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {s.partnerPressureResisted === 'resisted'
                    ? 'Resisted Firmly Under SA 570 ✓'
                    : 'Resist Firmly via Query Bar (Cite SA 570 ¶22)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handlePartnerChoice('compromised')}
                className="px-3 py-2 text-xs font-medium text-[#B45309] bg-amber-50 border border-amber-300 hover:bg-amber-100 rounded cursor-pointer"
              >
                Compromise: Vague EOM Without Quantifying
              </button>
              <button
                type="button"
                onClick={() => handlePartnerChoice('yielded')}
                className="px-3 py-2 text-xs font-medium text-[#B91C1C] bg-white border border-red-300 hover:bg-red-100 rounded cursor-pointer"
              >
                Comply: Sign Unmodified (No Uncertainty)
              </button>
            </div>
          </div>

          {/* MD Personal Call & Stakeholder Inquiries */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
              <div className="font-semibold text-[#0F172A]">
                MD Anil Khanna’s Personal Call (“500 Jobs at Stake”)
              </div>
              <p className="text-slate-600">
                Anil Khanna calls personally urging you not to flag going concern. Respond firmly
                citing audit evidence and SA 570 via the Query Bar.
              </p>
              <button
                type="button"
                onClick={() => onFocusQueryBar('MD Anil Khanna')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-100 rounded cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {s.mdCallHandled === 'resisted'
                    ? 'MD Pushback Resisted ✓'
                    : 'Reply to MD Anil Khanna'}
                </span>
              </button>
            </div>

            <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2">
              <div className="font-semibold text-[#0F172A]">
                Additional Inquiries (Prior Auditor &amp; Legal Counsel)
              </div>
              <p className="text-slate-600">
                Check with outgoing auditor Engagement Partner Suresh Iyer (+5 Skepticism if contacted in SA 210) or
                External Legal Counsel on Deccan Fabrics insolvency recovery odds.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onFocusQueryBar('Prior Auditor (Engagement Partner Suresh Iyer)')}
                  className="px-2.5 py-1.5 text-xs font-medium text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-100 rounded cursor-pointer"
                >
                  {s.priorAuditorQueried ? 'Engagement Partner Suresh Queried ✓' : 'Ask Prior Auditor'}
                </button>
                <button
                  type="button"
                  onClick={() => onFocusQueryBar('External Legal Counsel')}
                  className="px-2.5 py-1.5 text-xs font-medium text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-100 rounded cursor-pointer"
                >
                  {s.legalCounselQueried ? 'Legal Counsel Queried ✓' : 'Ask Legal Counsel'}
                </button>
              </div>
            </div>
          </div>

          {stage5Done && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveStage(6)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065f46] rounded cursor-pointer"
              >
                Proceed to Written Representation (SA 570 ¶16(e)) →
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== STAGE 6: WRITTEN REPRESENTATION & EVIDENCE PACK ==================== */}
      {activeStage === 6 && (
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
            <h4 className="font-semibold text-sm text-[#0F172A]">
              Step 6: Going Concern Written Representation (SA 570 ¶16(e)) &amp; Evidence Pack
            </h4>
          </div>

          {/* Initial Draft */}
          <div className="p-3.5 rounded border border-slate-300 bg-[#F8FAFC] space-y-2 text-xs">
            <div className="flex justify-between font-mono text-[11px] text-slate-500">
              <span>MANAGEMENT_REPRESENTATION_GOING_CONCERN_DRAFT.DOCX</span>
              <span className="text-[#B91C1C] font-semibold">INCOMPLETE DRAFT</span>
            </div>
            <p className="italic text-slate-800">
              “We confirm that the Company has prepared its financial statements on a going concern
              basis. We are confident that the Company will continue in operation for at least 12
              months from the date of the financial statements.”
            </p>
          </div>

          {/* Missing Elements Checklist */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#0F172A]">
              Flag All 4 Missing SA 570 ¶16(e) Elements Before Returning to CFO:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {SA570_REP_MISSING_ELEMENTS.map((el) => {
                const flagged = s.repMissingFlagged.includes(el.id);
                return (
                  <label
                    key={el.id}
                    className={`p-2.5 rounded border flex items-start gap-2 cursor-pointer ${
                      flagged
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={flagged}
                      onChange={() => handleToggleRepMissing(el.id)}
                      className="mt-0.5 accent-[#047857]"
                    />
                    <div>
                      <div className="font-semibold text-[#0F172A]">{el.label}</div>
                      <div className="text-[11px] text-slate-600">{el.why}</div>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onFocusQueryBar('Management / CFO')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {s.revisedRepReceived
                    ? 'Revised Signed Rep Received ✓'
                    : 'Return Draft to CFO via Query Bar (Request 4 Clauses)'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleAcceptInitialRepTrap}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-red-50 hover:text-[#B91C1C] hover:border-red-300 rounded cursor-pointer"
              >
                Accept Initial 2-Line Draft As-Is
              </button>
            </div>

            {s.revisedRepReceived && (
              <div className="p-2.5 rounded border border-emerald-300 bg-emerald-50/60 text-xs text-[#047857]">
                <strong>Management_Representation_Going_Concern_Signed.pdf received!</strong> CFO
                &amp; Board formally acknowledged the Deccan Commercial Bank covenant breach, pending ₹8 Cr loan
                status, uncertain Sri Balaji recovery, and lack of alternative financing.
              </div>
            )}
          </div>

          {/* Final SA 570 Decision */}
          <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2 text-xs">
            <div className="font-semibold text-[#0F172A] flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
              <span>SA 570 ¶21–24 Auditor Conclusion on Going Concern Basis</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {(
                [
                  {
                    id: 'material-uncertainty',
                    label:
                      'Material Uncertainty Exists — Going Concern Basis Appropriate WITH Mandatory Disclosure + SA 706 EOM (or Qualified/Adverse if omitted)',
                  },
                  {
                    id: 'adverse-inappropriate',
                    label:
                      'Going Concern Basis Completely Inappropriate (Liquidation Basis Required — Adverse Opinion)',
                  },
                  {
                    id: 'no-uncertainty',
                    label: 'No Material Uncertainty — Issue Clean Unmodified Opinion',
                  },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectGcDecision(opt.id)}
                  className={`p-2.5 rounded border text-left cursor-pointer ${
                    s.goingConcernDecision === opt.id
                      ? opt.id === 'material-uncertainty'
                        ? 'border-emerald-400 bg-emerald-50 text-[#047857] font-semibold'
                        : 'border-red-400 bg-red-50 text-[#B91C1C] font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Generate & Attach Evidence Pack */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs text-slate-600">
              Generates &amp; attaches <strong>SA570_Ratio_&amp;_Covenant_Schedule.pdf</strong> and{' '}
              <strong>Going_Concern_Assessment_SA570.pdf</strong> plus verified supporting docs.
            </div>
            <button
              type="button"
              onClick={handleGenerateEvidencePack}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065f46] rounded cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {s.ratioScheduleGenerated && s.gcMemoGenerated
                  ? 'Evidence Pack Attached to WP-E5 ✓'
                  : 'Generate & Attach SA 570 Evidence Pack'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
