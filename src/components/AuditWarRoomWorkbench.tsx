import { useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  Landmark,
  Mail,
  MessageSquare,
  Send,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  UserCheck,
  Warehouse,
  XCircle,
} from 'lucide-react';
import {
  WAR_ROOM_RAMESH_QUESTIONS,
  WAR_ROOM_SURESH_QUESTIONS,
} from '../data/engagementData';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  WarRoomRameshQId,
  WarRoomSureshQId,
} from '../types/desk';
import { CharacterAvatar } from './CharacterAvatar';

interface AuditWarRoomWorkbenchProps {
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

type WarRoomTab = 'kanban' | 'interviews' | 'documentation';

function appendProc(existing: string, line: string): string {
  const clean = existing.trim();
  if (clean.includes(line)) return existing;
  return clean ? `${clean}\n• ${line}` : `• ${line}`;
}

export function AuditWarRoomWorkbench({
  doc,
  state,
  onUpdateState,
  onGenerateDoc,
  onAttachDoc,
  onFocusQueryBar,
}: AuditWarRoomWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WarRoomTab>('kanban');
  const [activeInterviewee, setActiveInterviewee] = useState<'ramesh' | 'suresh'>(
    'ramesh'
  );

  const w = state.warRoom;
  const wp = state.workingPapers['WP-WAR'];
  const tokens = state.timeTokens;

  // Multi-tasking discount: if you ran >= 2 other actions after dispatching confirmations,
  // replies arrived while you worked, cutting processing cost from 3 Tokens to 2 Tokens.
  const turnsSinceConfirm =
    w.confirmationsSentAtTurn !== null
      ? w.turnNumber - w.confirmationsSentAtTurn
      : 0;
  const multiTaskDiscountActive =
    w.confirmationsSent && !w.confirmationsProcessed && turnsSinceConfirm >= 2;
  const processConfirmCost = multiTaskDiscountActive ? 2 : 3;

  const canAfford = (cost: number) => tokens >= cost;

  // --- TRACK A: TASK 1 — SEND DEBTOR CONFIRMATIONS (2 Tokens) ---
  const handleSendConfirmations = () => {
    if (w.confirmationsSent || !canAfford(2)) return;
    const isEarly = w.turnNumber <= 2;
    onUpdateState(
      (prev) => {
        const nextTurn = prev.warRoom.turnNumber + 1;
        return {
          ...prev,
          timeTokens: prev.timeTokens - 2,
          evidenceQuality: Math.min(100, prev.evidenceQuality + 6),
          warRoom: {
            ...prev.warRoom,
            turnNumber: nextTurn,
            confirmationsSent: true,
            confirmationsSentAtTurn: nextTurn,
            confirmationsSentEarly: isEarly,
          },
          workingPapers: {
            ...prev.workingPapers,
            'WP-WAR': {
              ...prev.workingPapers['WP-WAR'],
              procedure: appendProc(
                prev.workingPapers['WP-WAR'].procedure,
                `SA 505: Dispatched positive debtor confirmations (Sri Balaji ₹2.41 Cr & top balances) on Turn ${nextTurn}${isEarly ? ' (early dispatch)' : ''}.`
              ),
            },
          },
        };
      },
      isEarly
        ? 'Confirmations dispatched early (−2 Tokens)! Multi-task 2 other tasks while replies are in transit to save 1 Token when processing them.'
        : 'Debtor confirmations dispatched (−2 Tokens). Multi-task interviews or bank queries while awaiting replies.'
    );
  };

  // --- TRACK A: TASK 2 — PROCESS CONFIRMATION REPLIES (3 Tokens, or 2 if multi-tasked) ---
  const handleProcessConfirmations = () => {
    if (!w.confirmationsSent || w.confirmationsProcessed || !canAfford(processConfirmCost))
      return;
    const confDoc: DeskDocument = {
      id: 'doc-wpwar-confirmations-pdf',
      wpId: 'WP-WAR',
      filename: 'WarRoom_Debtor_Confirmations_SA505.pdf',
      title: 'SA 505 Debtor Confirmation Replies Summary (₹2.41 Cr Verified)',
      fileType: 'schedule',
      arrivedDay: 12,
      summary:
        'Processed positive confirmation replies covering ₹2.41 Cr top receivables & follow-up log; corroborates debtors existence without relying on management assurances.',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'SA 505 Confirmations ✓',
      isGenerated: true,
    };

    onUpdateState((prev) => ({
      ...prev,
      timeTokens: prev.timeTokens - processConfirmCost,
      evidenceQuality: Math.min(100, prev.evidenceQuality + 8),
      warRoom: {
        ...prev.warRoom,
        turnNumber: prev.warRoom.turnNumber + 1,
        confirmationsProcessed: true,
      },
    }));

    onGenerateDoc(
      confDoc,
      `SA 505: Processed debtor confirmation replies (−${processConfirmCost} Tokens); confirmed ₹2.41 Cr debtor balance trail.`,
      `Confirmation replies processed (−${processConfirmCost} Tokens${multiTaskDiscountActive ? ' · Multi-tasking discount applied!' : ''}) & attached to WP-WAR!`
    );
  };

  // --- TRACK A: TASK 2b — INTERVIEW SURESH (AP CLERK) (1 Token) ---
  const handleOpenSureshInterview = () => {
    setActiveInterviewee('suresh');
    setActiveTab('interviews');
    if (w.sureshInterviewStarted) return;
    if (!canAfford(1)) return;
    onUpdateState(
      (prev) => ({
        ...prev,
        timeTokens: prev.timeTokens - 1,
        warRoom: {
          ...prev.warRoom,
          turnNumber: prev.warRoom.turnNumber + 1,
          sureshInterviewStarted: true,
        },
      }),
      'Started live SA 315 interview with Suresh (AP Clerk) (−1 Token). Ask targeted control & fraud questions!'
    );
  };

  const handleAskSuresh = (qId: WarRoomSureshQId) => {
    if (!w.sureshInterviewStarted || w.sureshQuestionsAsked.includes(qId)) return;
    const spec = WAR_ROOM_SURESH_QUESTIONS.find((q) => q.id === qId);
    if (!spec) return;

    onUpdateState(
      (prev) => ({
        ...prev,
        skepticism: spec.isRelevant
          ? Math.min(100, prev.skepticism + 6)
          : Math.max(0, prev.skepticism - 8),
        clientMood: spec.isRelevant
          ? prev.clientMood
          : Math.max(0, prev.clientMood - 6),
        consequences: {
          ...prev.consequences,
          warRoomSodFound:
            prev.consequences.warRoomSodFound || qId === 'cfo-invoices',
        },
        warRoom: {
          ...prev.warRoom,
          sureshQuestionsAsked: [...prev.warRoom.sureshQuestionsAsked, qId],
          sureshSodFound:
            prev.warRoom.sureshSodFound || qId === 'cfo-invoices',
          sureshFraudRiskFound:
            prev.warRoom.sureshFraudRiskFound || qId === 'sri-balaji',
          relevantQuestionsCount:
            prev.warRoom.relevantQuestionsCount + (spec.isRelevant ? 1 : 0),
          irrelevantQuestionsCount:
            prev.warRoom.irrelevantQuestionsCount + (spec.isRelevant ? 0 : 1),
        },
      }),
      spec.unlockNote
    );
  };

  const handleSaveSureshNotes = () => {
    if (!w.sureshInterviewStarted || w.sureshQuestionsAsked.length === 0) return;
    const notesDoc: DeskDocument = {
      id: 'doc-wpwar-suresh-notes',
      wpId: 'WP-WAR',
      filename: 'WarRoom_AP_Interview_Notes_SA315.pdf',
      title: 'SA 315 / SA 230 Interview Notes — Suresh (Accounts Payable Clerk)',
      fileType: 'schedule',
      arrivedDay: 12,
      summary: `Documented AP inquiry with Suresh: ${
        w.sureshSodFound
          ? 'Uncovered 3 high-value payments (₹64L) approved by CFO bypassing MD (SOD weakness).'
          : 'SOD override not queried.'
      } ${
        w.sureshFraudRiskFound
          ? 'Flagged MD fast-tracking Sri Balaji Traders invoices without GRNs.'
          : ''
      }`,
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'AP Interview Notes (SA 230) ✓',
      isGenerated: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      warRoom: { ...prev.warRoom, sureshNotesSaved: true },
    }));
    onGenerateDoc(
      notesDoc,
      'SA 315 / SA 230: Documented and attached live AP Clerk (Suresh) interview notes exposing CFO payment-approval SOD bypass and Sri Balaji fast-tracking.',
      'Saved & attached WarRoom_AP_Interview_Notes_SA315.pdf to WP-WAR!'
    );
  };

  // --- TRACK B: TASK 3 — INTERVIEW RAMESH (STOREKEEPER) (2 Tokens) ---
  const handleOpenRameshInterview = () => {
    setActiveInterviewee('ramesh');
    setActiveTab('interviews');
    if (w.rameshInterviewStarted) return;
    if (!canAfford(2)) return;
    onUpdateState(
      (prev) => ({
        ...prev,
        timeTokens: prev.timeTokens - 2,
        warRoom: {
          ...prev.warRoom,
          turnNumber: prev.warRoom.turnNumber + 1,
          rameshInterviewStarted: true,
        },
      }),
      'Started live SA 315 / SA 500 interview with Ramesh (Storekeeper) (−2 Tokens). Choose up to 3 questions!'
    );
  };

  const handleAskRamesh = (qId: WarRoomRameshQId) => {
    if (
      !w.rameshInterviewStarted ||
      w.rameshQuestionsAsked.includes(qId) ||
      w.rameshQuestionsAsked.length >= 3
    )
      return;
    const spec = WAR_ROOM_RAMESH_QUESTIONS.find((q) => q.id === qId);
    if (!spec) return;

    onUpdateState(
      (prev) => ({
        ...prev,
        compliance:
          qId === 'bin14-whiteout'
            ? Math.min(100, prev.compliance + 10)
            : prev.compliance,
        skepticism: spec.isRelevant
          ? Math.min(100, prev.skepticism + 5)
          : Math.max(0, prev.skepticism - 8),
        clientMood: spec.isRelevant
          ? prev.clientMood
          : Math.max(0, prev.clientMood - 6),
        consequences: {
          ...prev.consequences,
          warRoomWhiteoutCaught:
            prev.consequences.warRoomWhiteoutCaught || qId === 'bin14-whiteout',
        },
        warRoom: {
          ...prev.warRoom,
          rameshQuestionsAsked: [...prev.warRoom.rameshQuestionsAsked, qId],
          rameshWhiteoutFound:
            prev.warRoom.rameshWhiteoutFound || qId === 'bin14-whiteout',
          rameshKeysChecked:
            prev.warRoom.rameshKeysChecked || qId === 'warehouse-keys',
          rameshMachineChecked:
            prev.warRoom.rameshMachineChecked || qId === 'auto-machine',
          relevantQuestionsCount:
            prev.warRoom.relevantQuestionsCount + (spec.isRelevant ? 1 : 0),
          irrelevantQuestionsCount:
            prev.warRoom.irrelevantQuestionsCount + (spec.isRelevant ? 0 : 1),
        },
      }),
      spec.unlockNote
    );
  };

  const handleSaveRameshNotes = () => {
    if (!w.rameshInterviewStarted || w.rameshQuestionsAsked.length === 0) return;
    const notesDoc: DeskDocument = {
      id: 'doc-wpwar-ramesh-notes',
      wpId: 'WP-WAR',
      filename: 'WarRoom_Warehouse_Interview_Notes_SA500.pdf',
      title: 'SA 500 / SA 230 Interview Notes — Ramesh (Storekeeper)',
      fileType: 'schedule',
      arrivedDay: 12,
      summary: `Documented Warehouse inquiry with Ramesh: ${
        w.rameshWhiteoutFound
          ? 'CAUGHT Bin 14 whiteout tampering (1,240 → 1,420 units; ₹8.10L overstatement evidence trail unlocked).'
          : 'Did NOT query Bin 14 whiteout!'
      } ${w.rameshKeysChecked ? 'Unlogged spare-key custody risk noted.' : ''} ${
        w.rameshMachineChecked ? 'Manual paper overrides bypass barcode counter.' : ''
      }`,
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'Warehouse Interview Notes (SA 230) ✓',
      isGenerated: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      warRoom: { ...prev.warRoom, rameshNotesSaved: true },
    }));
    onGenerateDoc(
      notesDoc,
      'SA 500 / SA 230: Documented and attached Storekeeper Ramesh interview notes capturing Bin 14 whiteout admission (₹8.10L overstatement) and warehouse key controls.',
      'Saved & attached WarRoom_Warehouse_Interview_Notes_SA500.pdf to WP-WAR!'
    );
  };

  // --- TRACK B: TASK 4 — REQUEST COUNT SHEET (1 Token) ---
  const handleRequestCountSheet = () => {
    if (w.countSheetRequested || !canAfford(1)) return;
    const sheetDoc: DeskDocument = {
      id: 'doc-wpwar-count-sheet',
      wpId: 'WP-WAR',
      filename: 'WarRoom_Bin14_Count_Sheet.pdf',
      title: 'Raw Physical Count Sheet Extract — Bin 14 Whiteout Evidence',
      fileType: 'schedule',
      arrivedDay: 12,
      summary:
        'Original warehouse sheet shows whiteout correction fluid over Bin 14 quantity (1,240 overwritten to 1,420 units — ₹8.10L inventory overstatement).',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'Bin 14 Count Sheet ✓',
      isGenerated: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      timeTokens: prev.timeTokens - 1,
      evidenceQuality: Math.min(100, prev.evidenceQuality + 5),
      warRoom: {
        ...prev.warRoom,
        turnNumber: prev.warRoom.turnNumber + 1,
        countSheetRequested: true,
      },
    }));
    onGenerateDoc(
      sheetDoc,
      'SA 500: Obtained raw warehouse physical count sheet corroborating Bin 14 whiteout alteration (1,240 → 1,420 units).',
      'Count sheet obtained (−1 Token) & attached! Corroborates Bin 14 whiteout tampering.'
    );
  };

  // --- TRACK B: TASK 4b STEP 2 — WAIT FOR CFO BANK REPLY (2 Tokens) ---
  const handleWaitBankReply = () => {
    if (!w.bankQuerySent || w.bankStatementReceived || !canAfford(2)) return;
    const bankDoc: DeskDocument = {
      id: 'doc-wpwar-hdfc-statement',
      wpId: 'WP-WAR',
      filename: 'WarRoom_HDFC_Bank_Statement_Mar26.pdf',
      title: 'Deccan Commercial Bank March 2026 Statement — ₹50,00,000 Pledged Deposit Evidence',
      fileType: 'schedule',
      arrivedDay: 12,
      summary:
        'Certified March 2026 Deccan Commercial Bank statement received from CFO Ananya Rao. Confirms closing balance and exposes ₹50,00,000 pledged as Bank Guarantee margin money (mandatory disclosure).',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'Deccan Commercial Bank March 2026 Bank Stmt ✓',
      isGenerated: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      timeTokens: prev.timeTokens - 2,
      evidenceQuality: Math.min(100, prev.evidenceQuality + 10),
      compliance: Math.min(100, prev.compliance + 8),
      consequences: {
        ...prev.consequences,
        warRoomBankObtained: true,
        sa505BankPledgeFound: true,
      },
      warRoom: {
        ...prev.warRoom,
        turnNumber: prev.warRoom.turnNumber + 1,
        bankStatementReceived: true,
        prioritizedBankOverIt: !prev.warRoom.itStartedBeforeBank,
      },
    }));
    onGenerateDoc(
      bankDoc,
      'SA 500: Collected Deccan Commercial Bank March 2026 Bank Statement from CFO (−2 Tokens); verified ₹50,00,000 pledged deposit restriction.',
      'Deccan Commercial Bank Statement arrived (−2 Tokens)! Exposed the ₹50L pledged deposit & attached to WP-WAR.'
    );
  };

  // --- TRACK C: TASK 5 — INTERVIEW IT MANAGER (1 Token · Low Risk) ---
  const handleInterviewItManager = () => {
    if (w.itInterviewDone || !canAfford(1)) return;
    onUpdateState(
      (prev) => ({
        ...prev,
        timeTokens: prev.timeTokens - 1,
        warRoom: {
          ...prev.warRoom,
          turnNumber: prev.warRoom.turnNumber + 1,
          itInterviewDone: true,
          itStartedBeforeBank:
            prev.warRoom.itStartedBeforeBank || !prev.warRoom.bankQuerySent,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-WAR': {
            ...prev.workingPapers['WP-WAR'],
            procedure: appendProc(
              prev.workingPapers['WP-WAR'].procedure,
              'SA 315 (Low Risk): Interviewed IT Manager Vikram Joshi — noted minor 90-day ERP password rotation delay.'
            ),
          },
        },
      }),
      'Interviewed IT Manager Vikram Joshi (−1 Token). Minor password rotation lag noted — remember IT is Low Risk compared to Bank & Inventory!'
    );
  };

  // --- TRACK C: TASK 6 — REQUEST IT ACCESS LOGS (1 Token · Low Risk) ---
  const handleRequestItLogs = () => {
    if (w.itAccessLogsRequested || !canAfford(1)) return;
    const itDoc: DeskDocument = {
      id: 'doc-wpwar-it-logs',
      wpId: 'WP-WAR',
      filename: 'WarRoom_IT_Access_Logs.pdf',
      title: 'IT General Controls — ERP User Access Logs (Minor Finding)',
      fileType: 'schedule',
      arrivedDay: 12,
      summary:
        'Low-risk ITGC log shows 2 dormant viewer logins not revoked within 30 days. Minor control observation; does not affect financial statement balances.',
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'IT Access Logs (Low Risk)',
      isGenerated: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      timeTokens: prev.timeTokens - 1,
      warRoom: {
        ...prev.warRoom,
        turnNumber: prev.warRoom.turnNumber + 1,
        itAccessLogsRequested: true,
        itStartedBeforeBank:
          prev.warRoom.itStartedBeforeBank || !prev.warRoom.bankQuerySent,
      },
    }));
    onGenerateDoc(
      itDoc,
      'SA 315 (Low Risk): Obtained ERP IT access logs (−1 Token); noted minor dormant-user finding.',
      'IT Access Logs collected (−1 Token). Minor finding only — watch your remaining Time Tokens for High-Risk Bank & Inventory!'
    );
  };

  // --- GENERATE SA 230 AUDIT FILE PACK ---
  const handleGenerateAuditPack = () => {
    const packDoc: DeskDocument = {
      id: 'doc-wpwar-pack-pdf',
      wpId: 'WP-WAR',
      filename: 'WarRoom_Day12_Audit_File_SA230.pdf',
      title: 'Day 12 War Room Multi-Track Audit Summary & Triage Memo (SA 230)',
      fileType: 'schedule',
      arrivedDay: 12,
      summary: `SA 230 War Room File — Whiteout: ${w.rameshWhiteoutFound ? 'Caught (₹8.1L)' : 'MISSED'} · Bank Stmt: ${w.bankStatementReceived ? 'Obtained (₹50L Pledge)' : 'MISSING'} · Confirmations: ${w.confirmationsSent ? (w.confirmationsProcessed ? 'Sent & Processed' : 'Dispatched') : 'NOT SENT'} · AP SOD: ${w.sureshSodFound ? 'Found (3 CFO overrides)' : 'Not tested'}.`,
      unread: false,
      attachmentRule: 'valid',
      evidenceTag: 'Day 12 War Room Pack ✓',
      isGenerated: true,
    };
    onUpdateState((prev) => ({
      ...prev,
      warRoom: { ...prev.warRoom, auditFilePackGenerated: true },
    }));
    onGenerateDoc(
      packDoc,
      'SA 230: Compiled and attached Day 12 War Room Multi-Track Evidence Summary covering risk triage, staff interview notes, bank query trail, and confirmation log.',
      'Compiled & attached WarRoom_Day12_Audit_File_SA230.pdf to WP-WAR!'
    );
  };

  // --- END DAY & SUBMIT FILE (WAR ROOM EVALUATION) ---
  const handleEndDayVerdict = () => {
    const passedHighRisk =
      w.rameshWhiteoutFound && w.bankStatementReceived && w.confirmationsSent;
    const itTrapTriggered =
      (w.itInterviewDone || w.itAccessLogsRequested) &&
      (!w.bankStatementReceived || !w.rameshWhiteoutFound);

    const verdictMsg = passedHighRisk
      ? '“I reviewed your file. You prioritized the bank statements, external confirmations, and the inventory interview. You caught the whiteout on Bin 14 and the segregation of duties issue in AP. You managed your time well. The file is fit for the Partner’s review. Excellent work.”'
      : itTrapTriggered
      ? '“You spent your scarce Time Tokens on IT access logs while missing critical high-risk evidence? There is no Deccan Commercial Bank bank statement or Bin 14 whiteout trail. This is a massive scope limitation. I cannot sign this file — Ravi Sharma would have to issue a Disclaimer of Opinion.”'
      : '“Your Day 12 War Room file is missing critical high-risk audit evidence (Bin 14 whiteout inquiry, Deccan Commercial Bank bank statements, or early debtor confirmations). Under SA 315 & SA 500, you must prioritize significant risks first — fix any remaining gaps or attach your SA 230 evidence before final submission.”';

    onUpdateState(
      (prev) => ({
        ...prev,
        reviewerTrust: passedHighRisk
          ? Math.min(100, prev.reviewerTrust + 20)
          : Math.max(0, prev.reviewerTrust - 15),
        compliance: passedHighRisk
          ? Math.min(100, prev.compliance + 5)
          : Math.max(0, prev.compliance - (w.rameshWhiteoutFound ? 10 : 20)),
        consequences: {
          ...prev.consequences,
          warRoomScopeLimitation: !w.bankStatementReceived,
        },
        warRoom: {
          ...prev.warRoom,
          dayEnded: true,
          prioritizedBankOverIt:
            prev.warRoom.bankStatementReceived && !prev.warRoom.itStartedBeforeBank,
          verdictStatus: passedHighRisk ? 'passed' : 'failed',
          verdictMessage: verdictMsg,
        },
      }),
      passedHighRisk
        ? 'Engagement Partner Meera cleared your Day 12 War Room triage! Attach any remaining SA 230 docs and submit WP-WAR below.'
        : 'Engagement Partner Meera flagged critical high-risk omissions in your War Room file! Review the Consequence Matrix below.'
    );
    setActiveTab('documentation');
  };

  // Collected SA 230 docs available for attachment
  const generatedWarRoomDocs = state.inbox.filter(
    (d) => d.wpId === 'WP-WAR' && d.attachmentRule === 'valid'
  );

  return (
    <div className="space-y-4">
      {/* Contextual Preview when clicking Partner Call or Risk Brief in Inbox */}
      {doc.id === 'doc-wpwar-ravi-call' && (
        <div className="p-4 rounded-lg border border-amber-200 bg-amber-50/60 flex items-start gap-3">
          <CharacterAvatar
            characterId="ravi-partner"
            displayName="Engagement Partner Ravi Sharma"
            size="sm"
            tone="amber"
          />
          <div className="text-xs text-slate-800 space-y-1">
            <div className="font-semibold text-[#0F2942]">
              Urgent Call · Engagement Partner Ravi Sharma (Senior Engagement Partner) · Day 12
            </div>
            <p className="leading-relaxed">
              “Arjun is out on emergency leave today, so you are the Audit Senior alone in the war room. I need the draft audit file on my desk by tomorrow morning. You have <strong>10 Time Tokens</strong> — prioritize the high-risk evidence. Get it done. Now.”
            </p>
          </div>
        </div>
      )}

      {doc.id === 'doc-wpwar-risk-brief' && (
        <div className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] space-y-2 text-xs">
          <div className="font-semibold text-[#0F2942] flex items-center justify-between gap-2">
            <span>SA 315 Risk Triage Reference — Kaveri Spinning (Day 12)</span>
            <span className="font-mono text-slate-500">Materiality: ₹60L</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
            <div className="p-2.5 rounded border border-red-200 bg-white space-y-0.5">
              <div className="font-semibold text-[#991B1B]">High Risk (Do First)</div>
              <p className="text-slate-600">
                Inventory Bin 14 Whiteout (₹8.1L) &amp; Deccan Commercial Bank Statements (₹50L undisclosed pledge).
              </p>
            </div>
            <div className="p-2.5 rounded border border-amber-200 bg-white space-y-0.5">
              <div className="font-semibold text-[#B45309]">Medium Risk (Parallel)</div>
              <p className="text-slate-600">
                Debtor Confirmations (₹2.41 Cr — dispatch early!) &amp; AP Invoice Approval SOD (Suresh).
              </p>
            </div>
            <div className="p-2.5 rounded border border-slate-200 bg-white space-y-0.5">
              <div className="font-semibold text-slate-700">Low Risk (Defer if Tight)</div>
              <p className="text-slate-600">
                IT Manager interview &amp; ERP Access Logs — minor control observations only.
              </p>
            </div>
          </div>
        </div>
      )}

      {doc.id === 'doc-wpwar-staff-dir' && (
        <div className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <div className="font-semibold text-[#0F2942]">Ramesh · Storekeeper (Warehouse)</div>
            <p className="text-slate-600">10-year veteran; manages Bin 14 &amp; Bin 22 count sheets. Nervous when questioned on manual edits.</p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-[#0F2942]">Suresh · Accounts Payable Clerk</div>
            <p className="text-slate-600">Overworked finance clerk processing MD &amp; CFO-approved supplier vouchers, including Sri Balaji Traders.</p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-[#0F2942]">Ananya Rao · CFO (via Query Bar)</div>
            <p className="text-slate-600">Holds certified March 2026 Deccan Commercial Bank Statements. Requires 1 Token to message + 2 Tokens to wait for reply.</p>
          </div>
          <div className="space-y-1">
            <div className="font-semibold text-[#0F2942]">Vikram Joshi · IT Manager</div>
            <p className="text-slate-600">Maintains ERP password policies &amp; dormant viewer access logs (Low Risk track).</p>
          </div>
        </div>
      )}

      {/* Main War Room Command Header */}
      <div className="rounded-lg border border-slate-200 bg-[#0F2942] text-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono text-slate-300">
              Level 3 Multi-Tasking Simulation · SA 315 · SA 500 · SA 505 · SA 230
            </div>
            <h2 className="font-editorial text-xl font-semibold tracking-tight">
              The Audit War Room — Day 12
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono tabular-nums">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span className="text-slate-300">Time Tokens:</span>
              <span
                className={`font-bold text-sm ${
                  tokens <= 2 ? 'text-red-300' : 'text-amber-300'
                }`}
              >
                {tokens} / 10
              </span>
            </div>
            <span className="text-slate-500">|</span>
            <div>
              <span className="text-slate-300">Compliance:</span>{' '}
              <span className="font-semibold text-white">{state.compliance}%</span>
            </div>
            <span className="text-slate-500">|</span>
            <div>
              <span className="text-slate-300">Meera Trust:</span>{' '}
              <span className="font-semibold text-white">{state.reviewerTrust}</span>
            </div>
            <span className="text-slate-500">|</span>
            <div>
              <span className="text-slate-300">Action Turn:</span>{' '}
              <span className="font-semibold text-emerald-300">{w.turnNumber}</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed">
          Arjun is on leave. Partner Engagement Partner Ravi Sharma needs the draft file by tomorrow morning. You cannot complete every track with <strong>10 Time Tokens</strong> — prioritize high-risk evidence, dispatch confirmations early, multi-task while waiting, and attach your SA 230 documentation.
        </p>

        {/* Segmented Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="inline-flex items-center gap-1 p-1 rounded-md bg-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('kanban')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'kanban'
                  ? 'bg-white text-[#0F2942]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              3-Track Kanban Board
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('interviews')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'interviews'
                  ? 'bg-white text-[#0F2942]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Live Interviews ({(w.rameshInterviewStarted ? 1 : 0) + (w.sureshInterviewStarted ? 1 : 0)}/2)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('documentation')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'documentation'
                  ? 'bg-white text-[#0F2942]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              SA 230 Evidence &amp; End Day
            </button>
          </div>

          <button
            type="button"
            onClick={handleEndDayVerdict}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>End Day &amp; Evaluate File</span>
          </button>
        </div>
      </div>

      {/* ==================== TAB 1: 3-TRACK KANBAN BOARD ==================== */}
      {activeTab === 'kanban' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {/* TRACK A: DEBTORS & AP (SA 505 / SA 315) */}
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 flex flex-col gap-3">
            <div className="pb-2 border-b border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-[#0F2942]">
                    Track A: Debtors &amp; AP
                  </div>
                  <div className="text-[11px] font-mono text-slate-500">
                    SA 505 · SA 315 · Medium-High Risk
                  </div>
                </div>
              </div>
            </div>

            {/* Task 1: Send Confirmations */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 1 · Send Confirmations
                </span>
                <span className="font-mono text-[11px] text-[#0F2942] font-semibold tabular-nums">
                  2 Tokens
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Dispatch positive SA 505 confirmations to Sri Balaji Traders (₹2.41 Cr) and top debtors. Send early so replies arrive while you run interviews.
              </p>
              {w.confirmationsSent ? (
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#047857] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Sent on Turn {w.confirmationsSentAtTurn}
                    {w.confirmationsSentEarly ? ' (Early Dispatch Bonus ✓)' : ''}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford(2)}
                  onClick={handleSendConfirmations}
                  className="w-full py-1.5 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer"
                >
                  {canAfford(2)
                    ? 'Send Confirmations (−2 Tokens)'
                    : 'Not Enough Tokens (Need 2)'}
                </button>
              )}
            </div>

            {/* Task 2: Wait for Replies / Process Confirmations */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 2 · Process Replies
                </span>
                <span className="font-mono text-[11px] text-[#0F2942] font-semibold tabular-nums">
                  {processConfirmCost} Tokens
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Verify returned confirmations for ₹2.41 Cr debtors.
                {w.confirmationsSent && !w.confirmationsProcessed && (
                  <span className="block mt-1 font-medium text-[#0F2942]">
                    {multiTaskDiscountActive
                      ? 'Multi-tasking bonus active: Replies arrived while you worked — cost reduced from 3 → 2 Tokens!'
                      : `Wait tip: Complete ${Math.max(0, 2 - turnsSinceConfirm)} more task(s) on other tracks while replies transit to drop cost from 3 → 2 Tokens.`}
                  </span>
                )}
              </p>
              {w.confirmationsProcessed ? (
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#047857] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>₹2.41 Cr Confirmed · PDF Attached</span>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!w.confirmationsSent || !canAfford(processConfirmCost)}
                  onClick={handleProcessConfirmations}
                  className="w-full py-1.5 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer"
                >
                  {!w.confirmationsSent
                    ? 'Complete Task 1 First'
                    : canAfford(processConfirmCost)
                    ? `Process Replies (−${processConfirmCost} Tokens)`
                    : `Not Enough Tokens (Need ${processConfirmCost})`}
                </button>
              )}
            </div>

            {/* Task 2b: Interview Suresh (AP Clerk) */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2 mt-auto">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 2b · Interview Suresh (AP)
                </span>
                <span className="font-mono text-[11px] text-[#0F2942] font-semibold tabular-nums">
                  {w.sureshInterviewStarted ? 'Open' : '1 Token'}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Live SA 315 dialogue with the overworked AP Clerk processing MD/CFO vendor approvals.
              </p>
              {w.sureshSodFound && (
                <div className="text-[11px] font-mono text-[#047857] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>SOD Control Weakness Discovered</span>
                </div>
              )}
              <button
                type="button"
                disabled={!w.sureshInterviewStarted && !canAfford(1)}
                onClick={handleOpenSureshInterview}
                className="w-full py-1.5 px-3 text-xs font-semibold rounded border border-[#0F2942] text-[#0F2942] bg-white hover:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400 transition-colors cursor-pointer"
              >
                {w.sureshInterviewStarted
                  ? `Resume Suresh Dialogue (${w.sureshQuestionsAsked.length}/3 asked)`
                  : canAfford(1)
                  ? 'Start Live Interview (−1 Token)'
                  : 'Not Enough Tokens (Need 1)'}
              </button>
            </div>
          </div>

          {/* TRACK B: INVENTORY & BANK (SA 315 / SA 500 — HIGH RISK) */}
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 flex flex-col gap-3">
            <div className="pb-2 border-b border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Warehouse className="w-4 h-4 text-[#B91C1C]" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-[#0F2942]">
                    Track B: Inventory &amp; Bank
                  </div>
                  <div className="text-[11px] font-mono text-[#B91C1C] font-semibold">
                    SA 315 / SA 500 · High Risk Priority
                  </div>
                </div>
              </div>
            </div>

            {/* Task 3: Interview Ramesh (Storekeeper) */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 3 · Interview Ramesh
                </span>
                <span className="font-mono text-[11px] text-[#0F2942] font-semibold tabular-nums">
                  {w.rameshInterviewStarted ? 'Open' : '2 Tokens'}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Live SA 315/500 interview with Storekeeper Ramesh (“The Nervous Employee”). Choose up to 3 questions to probe Bin 14 &amp; key controls.
              </p>
              {w.rameshWhiteoutFound && (
                <div className="text-[11px] font-mono text-[#047857] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Bin 14 Whiteout Caught (₹8.1L)</span>
                </div>
              )}
              <button
                type="button"
                disabled={!w.rameshInterviewStarted && !canAfford(2)}
                onClick={handleOpenRameshInterview}
                className="w-full py-1.5 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer"
              >
                {w.rameshInterviewStarted
                  ? `Resume Ramesh Dialogue (${w.rameshQuestionsAsked.length}/3 asked)`
                  : canAfford(2)
                  ? 'Start Live Interview (−2 Tokens)'
                  : 'Not Enough Tokens (Need 2)'}
              </button>
            </div>

            {/* Task 4: Request Count Sheet */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 4 · Request Count Sheet
                </span>
                <span className="font-mono text-[11px] text-[#0F2942] font-semibold tabular-nums">
                  1 Token
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Pull the physical Bin 14 count sheet extract to corroborate manual corrections.
              </p>
              {w.countSheetRequested ? (
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#047857] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Bin 14 Sheet Obtained · Attached</span>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford(1)}
                  onClick={handleRequestCountSheet}
                  className="w-full py-1.5 px-3 text-xs font-semibold rounded border border-slate-300 text-[#0F2942] bg-white hover:bg-slate-50 disabled:text-slate-400 transition-colors cursor-pointer"
                >
                  {canAfford(1)
                    ? 'Request Count Sheet (−1 Token)'
                    : 'Not Enough Tokens (Need 1)'}
                </button>
              )}
            </div>

            {/* Task 4b: Deccan Commercial Bank Statements (Query CFO + Wait for Reply) */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2 mt-auto">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A] flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-[#0F2942]" aria-hidden="true" />
                  <span>Task 4b · Deccan Commercial Bank Stmt</span>
                </span>
                <span className="font-mono text-[11px] text-[#B91C1C] font-semibold tabular-nums">
                  1 + 2 Tokens
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Message CFO Ananya Rao via the <strong>Query Bar</strong> (1 Token) for March 2026 Deccan Commercial Bank Statements, then wait for reply (2 Tokens). Missing this triggers an SA 705 Scope Limitation!
              </p>

              {w.bankStatementReceived ? (
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#047857] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Deccan Commercial Bank Statement Obtained · ₹50L Pledge Found</span>
                </div>
              ) : !w.bankQuerySent ? (
                <button
                  type="button"
                  disabled={!canAfford(1)}
                  onClick={() =>
                    onFocusQueryBar('Management / CFO', 'q-warroom-cfo-bank')
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 transition-colors cursor-pointer"
                >
                  <Send className="w-3 h-3" aria-hidden="true" />
                  <span>
                    {canAfford(1)
                      ? 'Step 1: Message CFO in Query Bar (−1 Token)'
                      : 'Not Enough Tokens (Need 1)'}
                  </span>
                </button>
              ) : (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-[#B45309] font-semibold">
                    CFO Query Sent (Turn {w.bankQuerySentAtTurn}) — Awaiting Statement
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford(2)}
                    onClick={handleWaitBankReply}
                    className="w-full py-1.5 px-3 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] disabled:bg-red-100 disabled:text-[#991B1B] transition-colors cursor-pointer"
                  >
                    {canAfford(2)
                      ? 'Step 2: Wait for CFO Bank Reply (−2 Tokens)'
                      : 'Out of Tokens — Scope Limitation Risk!'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* TRACK C: IT CONTROLS (SA 315 — LOW RISK DISTRACTOR) */}
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 flex flex-col gap-3">
            <div className="pb-2 border-b border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-600" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-[#0F2942]">
                    Track C: IT Controls
                  </div>
                  <div className="text-[11px] font-mono text-slate-500">
                    SA 315 · Low Risk Track
                  </div>
                </div>
              </div>
            </div>

            {/* Task 5: Interview IT Manager */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 5 · Interview IT Manager
                </span>
                <span className="font-mono text-[11px] text-slate-600 font-semibold tabular-nums">
                  1 Token
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Meet Vikram Joshi to inquire about ERP password rotation and user administration.
              </p>
              {w.itInterviewDone ? (
                <div className="text-[11px] text-slate-700 bg-slate-50 border border-slate-200 rounded p-2">
                  <strong>Minor Note:</strong> 90-day password rotation delayed by 2 weeks. Low financial misstatement impact.
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford(1)}
                  onClick={handleInterviewItManager}
                  className="w-full py-1.5 px-3 text-xs font-semibold rounded border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 disabled:text-slate-400 transition-colors cursor-pointer"
                >
                  {canAfford(1)
                    ? 'Interview IT Manager (−1 Token)'
                    : 'Not Enough Tokens'}
                </button>
              )}
            </div>

            {/* Task 6: Request IT Access Logs */}
            <div className="p-3 rounded-md bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F172A]">
                  Task 6 · Request Access Logs
                </span>
                <span className="font-mono text-[11px] text-slate-600 font-semibold tabular-nums">
                  1 Token
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Pull dormant ERP user access logs. Optional minor control observation — watch your token budget!
              </p>
              {w.itAccessLogsRequested ? (
                <div className="text-[11px] text-slate-700 bg-slate-50 border border-slate-200 rounded p-2">
                  <strong>Minor Finding:</strong> 2 read-only logins dormant &gt;30 days. No penalty if skipped.
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!canAfford(1)}
                  onClick={handleRequestItLogs}
                  className="w-full py-1.5 px-3 text-xs font-semibold rounded border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 disabled:text-slate-400 transition-colors cursor-pointer"
                >
                  {canAfford(1)
                    ? 'Request Access Logs (−1 Token)'
                    : 'Not Enough Tokens'}
                </button>
              )}
            </div>

            {/* Strategist Reminder Card */}
            <div className="p-3 rounded-md bg-white border border-slate-200 mt-auto space-y-1.5 text-[11px] text-slate-600">
              <div className="font-semibold text-[#0F2942] flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#0F2942]" aria-hidden="true" />
                <span>SA 315 Risk Triage Rule</span>
              </div>
              <p className="leading-relaxed">
                You cannot finish all 13 tokens of work with 10 Time Tokens. Prioritize <strong>High-Risk Inventory &amp; Bank</strong> and <strong>Early Confirmations</strong> over low-risk IT logs.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: LIVE DIALOGUE INTERVIEWS ==================== */}
      {activeTab === 'interviews' && (
        <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#0F2942]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Live SA 315 / SA 500 Staff Interviews
              </h3>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-md bg-slate-100">
              <button
                type="button"
                onClick={() => setActiveInterviewee('ramesh')}
                className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer whitespace-nowrap ${
                  activeInterviewee === 'ramesh'
                    ? 'bg-white text-[#0F2942] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Ramesh · Storekeeper ({w.rameshQuestionsAsked.length}/3)
              </button>
              <button
                type="button"
                onClick={() => setActiveInterviewee('suresh')}
                className={`px-3 py-1 text-xs font-semibold rounded cursor-pointer whitespace-nowrap ${
                  activeInterviewee === 'suresh'
                    ? 'bg-white text-[#0F2942] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Suresh · AP Clerk ({w.sureshQuestionsAsked.length}/3)
              </button>
            </div>
          </div>

          {/* RAMESH DIALOGUE */}
          {activeInterviewee === 'ramesh' && (
            <div className="space-y-4">
              {!w.rameshInterviewStarted ? (
                <div className="p-5 rounded-md border border-slate-200 bg-[#F8FAFC] text-center space-y-3">
                  <p className="text-xs text-slate-600">
                    Start Track B · Task 3 to bring <strong>Ramesh (Storekeeper — “The Nervous Employee”)</strong> into the interview room.
                  </p>
                  <button
                    type="button"
                    disabled={!canAfford(2)}
                    onClick={handleOpenRameshInterview}
                    className="px-4 py-2 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
                  >
                    {canAfford(2)
                      ? 'Begin Ramesh Interview (−2 Tokens)'
                      : 'Not Enough Tokens (Need 2)'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] flex items-start gap-3">
                    <CharacterAvatar
                      characterId="promoter-md"
                      displayName="Ramesh"
                      size="sm"
                      tone="amber"
                    />
                    <div className="space-y-1 text-xs">
                      <div className="font-semibold text-[#0F2942]">
                        Ramesh · Warehouse Storekeeper (“The Nervous Employee”)
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        “Hello sir. I’ve been managing the warehouse for 10 years. Everything is fine. Here is the stock register.”
                      </p>
                    </div>
                  </div>

                  {/* Question choices (choose up to 3 of 4) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0F172A]">
                        Select Your Questions (Choose up to 3 · {w.rameshQuestionsAsked.length}/3 used)
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        Irrelevant questions drop Skepticism &amp; Mood
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {WAR_ROOM_RAMESH_QUESTIONS.map((q) => {
                        const asked = w.rameshQuestionsAsked.includes(
                          q.id as WarRoomRameshQId
                        );
                        const maxed = w.rameshQuestionsAsked.length >= 3 && !asked;
                        return (
                          <div
                            key={q.id}
                            className={`rounded-md border p-3 space-y-2 ${
                              asked
                                ? q.isRelevant
                                  ? 'border-emerald-300 bg-emerald-50/40'
                                  : 'border-red-300 bg-red-50/40'
                                : 'border-slate-200 bg-white'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#0F172A]">
                                {q.label}
                              </span>
                              {!asked ? (
                                <button
                                  type="button"
                                  disabled={maxed}
                                  onClick={() =>
                                    handleAskRamesh(q.id as WarRoomRameshQId)
                                  }
                                  className="px-3 py-1 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer whitespace-nowrap"
                                >
                                  {maxed ? '3/3 Limit Reached' : 'Ask Question'}
                                </button>
                              ) : (
                                <span
                                  className={`text-[11px] font-mono font-semibold ${
                                    q.isRelevant
                                      ? 'text-[#047857]'
                                      : 'text-[#B91C1C]'
                                  }`}
                                >
                                  {q.saTag}
                                </span>
                              )}
                            </div>
                            {asked && (
                              <div className="text-xs text-slate-700 space-y-1 pt-1 border-t border-slate-200/70">
                                <p className="leading-relaxed">{q.responseText}</p>
                                {q.findingTag && (
                                  <div className="font-mono text-[11px] font-semibold text-[#047857]">
                                    ✓ {q.findingTag}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Save SA 230 Interview Notes */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                    <span className="text-xs text-slate-600">
                      SA 230 Requirement: Document and attach Ramesh’s interview notes to WP-WAR.
                    </span>
                    <button
                      type="button"
                      disabled={w.rameshQuestionsAsked.length === 0}
                      onClick={handleSaveRameshNotes}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {w.rameshNotesSaved
                          ? 'Update & Re-Attach Ramesh Notes (SA 230)'
                          : 'Save & Attach Ramesh Interview Notes (SA 230)'}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* SURESH DIALOGUE */}
          {activeInterviewee === 'suresh' && (
            <div className="space-y-4">
              {!w.sureshInterviewStarted ? (
                <div className="p-5 rounded-md border border-slate-200 bg-[#F8FAFC] text-center space-y-3">
                  <p className="text-xs text-slate-600">
                    Start Track A · Task 2b to interview <strong>Suresh (Accounts Payable Clerk — “The Overworked Employee”)</strong>.
                  </p>
                  <button
                    type="button"
                    disabled={!canAfford(1)}
                    onClick={handleOpenSureshInterview}
                    className="px-4 py-2 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
                  >
                    {canAfford(1)
                      ? 'Begin Suresh Interview (−1 Token)'
                      : 'Not Enough Tokens (Need 1)'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] flex items-start gap-3">
                    <CharacterAvatar
                      characterId="arjun-manager"
                      displayName="Suresh"
                      size="sm"
                      tone="default"
                    />
                    <div className="space-y-1 text-xs">
                      <div className="font-semibold text-[#0F2942]">
                        Suresh · Accounts Payable Clerk (“The Overworked Employee”)
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        “Sir, I’m drowning in invoices. I just process what the MD approves.”
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0F172A]">
                        Select Your AP Control &amp; Fraud Questions
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        Avoid irrelevant small talk
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {WAR_ROOM_SURESH_QUESTIONS.map((q) => {
                        const asked = w.sureshQuestionsAsked.includes(
                          q.id as WarRoomSureshQId
                        );
                        return (
                          <div
                            key={q.id}
                            className={`rounded-md border p-3 space-y-2 ${
                              asked
                                ? q.isRelevant
                                  ? 'border-emerald-300 bg-emerald-50/40'
                                  : 'border-red-300 bg-red-50/40'
                                : 'border-slate-200 bg-white'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#0F172A]">
                                {q.label}
                              </span>
                              {!asked ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAskSuresh(q.id as WarRoomSureshQId)
                                  }
                                  className="px-3 py-1 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                                >
                                  Ask Question
                                </button>
                              ) : (
                                <span
                                  className={`text-[11px] font-mono font-semibold ${
                                    q.isRelevant
                                      ? 'text-[#047857]'
                                      : 'text-[#B91C1C]'
                                  }`}
                                >
                                  {q.saTag}
                                </span>
                              )}
                            </div>
                            {asked && (
                              <div className="text-xs text-slate-700 space-y-1 pt-1 border-t border-slate-200/70">
                                <p className="leading-relaxed">{q.responseText}</p>
                                {q.findingTag && (
                                  <div className="font-mono text-[11px] font-semibold text-[#047857]">
                                    ✓ {q.findingTag}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Save SA 230 Interview Notes */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                    <span className="text-xs text-slate-600">
                      SA 230 Requirement: Document and attach Suresh’s AP interview notes to WP-WAR.
                    </span>
                    <button
                      type="button"
                      disabled={w.sureshQuestionsAsked.length === 0}
                      onClick={handleSaveSureshNotes}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer whitespace-nowrap"
                    >
                      <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {w.sureshNotesSaved
                          ? 'Update & Re-Attach Suresh Notes (SA 230)'
                          : 'Save & Attach Suresh Interview Notes (SA 230)'}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 3: SA 230 DOCUMENTATION & CONSEQUENCE MATRIX ==================== */}
      {activeTab === 'documentation' && (
        <div className="space-y-4">
          {/* Engagement Partner Meera Verdict Banner (after clicking End Day) */}
          {w.dayEnded && (
            <div
              className={`p-4 rounded-lg border flex items-start gap-3 ${
                w.verdictStatus === 'passed'
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : 'border-red-300 bg-red-50/60'
              }`}
            >
              <CharacterAvatar
                characterId="meera-eqcr"
                displayName="Engagement Partner Meera Deshmukh"
                size="sm"
                tone={w.verdictStatus === 'passed' ? 'emerald' : 'crimson'}
              />
              <div className="space-y-1 text-xs">
                <div
                  className={`font-semibold flex items-center gap-1.5 ${
                    w.verdictStatus === 'passed'
                      ? 'text-[#065F46]'
                      : 'text-[#991B1B]'
                  }`}
                >
                  {w.verdictStatus === 'passed' ? (
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    Engagement Partner Meera Deshmukh · Day 12 War Room Quality Verdict
                  </span>
                </div>
                <p className="text-slate-800 leading-relaxed">{w.verdictMessage}</p>
              </div>
            </div>
          )}

          {/* Live Consequence Matrix */}
          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[#0F2942]">
                Day 12 Risk &amp; Consequence Matrix (SA 315 · SA 500 · SA 505)
              </h3>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                Tokens Remaining: {tokens}/10
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-50/70 text-[11px] text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3 font-medium">Priority &amp; Stream</th>
                    <th className="py-2 px-3 font-medium">Current Outcome</th>
                    <th className="py-2 px-3 font-medium">Audit Consequence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-[#991B1B]">
                      High Risk · Inventory Whiteout
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {w.rameshWhiteoutFound ? (
                        <span className="text-[#047857] font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Caught (₹8.1L)
                        </span>
                      ) : (
                        <span className="text-[#B91C1C] font-semibold inline-flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Missed
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {w.rameshWhiteoutFound
                        ? 'Bin 14 overstatement evidence trail secured (+10 Compliance).'
                        : 'Missing whiteout leads to wrong inventory conclusion (−20 Compliance & Audit Failure risk).'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-[#991B1B]">
                      High Risk · Deccan Commercial Bank Statement
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {w.bankStatementReceived ? (
                        <span className="text-[#047857] font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Obtained (₹50L Pledge)
                        </span>
                      ) : w.bankQuerySent ? (
                        <span className="text-[#B45309] font-semibold inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          Awaiting Reply
                        </span>
                      ) : (
                        <span className="text-[#B91C1C] font-semibold inline-flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Not Requested
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {w.bankStatementReceived
                        ? 'Verified ₹50L pledged margin deposit.'
                        : 'No bank statement triggers SA 705 Scope Limitation & Red Pen.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-[#B45309]">
                      Medium Risk · Debtor Confirmations
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {w.confirmationsProcessed ? (
                        <span className="text-[#047857] font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Confirmed ₹2.41 Cr
                        </span>
                      ) : w.confirmationsSent ? (
                        <span className="text-[#B45309] font-semibold inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          Dispatched (In Transit)
                        </span>
                      ) : (
                        <span className="text-[#B91C1C] font-semibold inline-flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Not Sent
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {w.confirmationsSent
                        ? w.confirmationsSentEarly
                          ? 'Dispatched early per SA 505!'
                          : 'Dispatched late — send confirmations early on future engagements.'
                        : 'Reliance on management without external confirmation triggers Red Pen.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-[#B45309]">
                      Medium Risk · AP SOD Controls
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {w.sureshSodFound ? (
                        <span className="text-[#047857] font-semibold inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          SOD Override Found
                        </span>
                      ) : (
                        <span className="text-slate-500 font-semibold">Pending</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      {w.sureshSodFound
                        ? '3 CFO-approved payments bypassing MD documented (+15 pts).'
                        : 'Interview Suresh (Track A, Task 2b) about CFO-approved invoices.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-600">
                      Low Risk · IT Access Logs
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-600">
                      {w.itAccessLogsRequested
                        ? 'Noted (Minor)'
                        : 'Deferred (No Penalty)'}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      Minor control finding only — never sacrifice High-Risk Bank or Inventory for IT logs.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SA 230 Working Paper Evidence Attachment Tray */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-semibold text-[#0F2942]">
                  SA 230 Working Paper Documentation Checklist
                </h3>
                <p className="text-[11px] text-slate-500">
                  Attach your interview notes, bank statement, and Day 12 War Room Pack to WP-WAR before submitting to Engagement Partner Meera.
                </p>
              </div>
              <button
                type="button"
                onClick={handleGenerateAuditPack}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
              >
                <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {w.auditFilePackGenerated
                    ? 'Regenerate & Attach Day 12 Pack (SA 230)'
                    : 'Generate & Attach Day 12 Pack (SA 230)'}
                </span>
              </button>
            </div>

            {generatedWarRoomDocs.length === 0 ? (
              <div className="p-3 rounded border border-amber-200 bg-amber-50/50 text-xs text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>
                  No War Room evidence documents generated yet. Run interviews, collect bank statements, and save your SA 230 notes!
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {generatedWarRoomDocs.map((item) => {
                  const isAttached = wp.attachedDocIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="p-2.5 rounded border border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] font-semibold text-[#0F172A] truncate">
                          {item.filename}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {item.evidenceTag ?? item.title}
                        </div>
                      </div>
                      {isAttached ? (
                        <span className="text-[11px] font-mono font-semibold text-[#047857] shrink-0">
                          Attached ✓
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAttachDoc(item.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold rounded bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer shrink-0"
                        >
                          Attach
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
