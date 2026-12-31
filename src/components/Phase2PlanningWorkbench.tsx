import { useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Mail,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  XCircle,
} from 'lucide-react';
import {
  SA300_HOUR_AREAS,
  SA300_PROCEDURES,
  SA315_ASSERTION_OPTIONS,
  SA315_CONTROLS,
  SA315_INTERVIEW_EXCERPTS,
  Sa315ExcerptItem,
} from '../data/engagementData';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  Sa315ControlRating,
  Sa315Likelihood,
  Sa315RiskEntry,
  Sa315Significance,
} from '../types/desk';

interface Phase2PlanningWorkbenchProps {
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
  onAttachDoc: (docId: string) => void;
  onFocusQueryBar: (presetRecipient?: QueryRecipient) => void;
}

function emptyRiskEntry(): Sa315RiskEntry {
  return {
    assertions: [],
    likelihood: '',
    significance: '',
    isSignificant: null,
    saved: false,
  };
}

export function Phase2PlanningWorkbench({
  state,
  doc,
  onUpdateState,
  onGenerateDoc,
  onAttachDoc,
  onFocusQueryBar,
}: Phase2PlanningWorkbenchProps) {
  const [p1Tab, setP1Tab] = useState<'transcript' | 'controls' | 'summary'>(
    doc.id === 'doc-wpp1-icq' ? 'controls' : 'transcript'
  );
  const [activeExcerptId, setActiveExcerptId] = useState<string | null>(null);
  const [positiveTrapShake, setPositiveTrapShake] = useState<number>(0);

  // ==================== WP-P1: SA 315 RISK & CONTROL DESK ====================
  if (doc.wpId === 'WP-P1') {
    const s = state.sa315;
    const realRiskExcerpts = SA315_INTERVIEW_EXCERPTS.filter(
      (e) => !e.isPositiveControl
    );
    const savedRiskCount = realRiskExcerpts.filter(
      (e) => s.riskMatrix[e.id]?.saved
    ).length;
    const ratedControlCount = SA315_CONTROLS.filter(
      (c) => Boolean(s.controlRatings[c.id])
    ).length;

    const activeExcerpt: Sa315ExcerptItem | null =
      SA315_INTERVIEW_EXCERPTS.find((e) => e.id === activeExcerptId) ?? null;

    const currentEntry: Sa315RiskEntry =
      (activeExcerpt && s.riskMatrix[activeExcerpt.id]) || emptyRiskEntry();

    const updateEntry = (
      excerptId: string,
      patch: Partial<Sa315RiskEntry>
    ) => {
      onUpdateState((prev) => ({
        ...prev,
        sa315: {
          ...prev.sa315,
          riskMatrix: {
            ...prev.sa315.riskMatrix,
            [excerptId]: {
              ...(prev.sa315.riskMatrix[excerptId] ?? emptyRiskEntry()),
              ...patch,
            },
          },
        },
      }));
    };

    const toggleAssertion = (excerptId: string, assertion: string) => {
      const existing = s.riskMatrix[excerptId]?.assertions ?? [];
      const next = existing.includes(assertion)
        ? existing.filter((a) => a !== assertion)
        : [...existing, assertion];
      updateEntry(excerptId, { assertions: next });
    };

    const handleSelectExcerpt = (ex: Sa315ExcerptItem) => {
      setActiveExcerptId(ex.id);
      if (!s.inspectedExcerpts.includes(ex.id)) {
        onUpdateState((prev) => ({
          ...prev,
          sa315: {
            ...prev.sa315,
            inspectedExcerpts: [...prev.sa315.inspectedExcerpts, ex.id],
          },
        }));
      }
    };

    const handleTagPositiveControlTrap = () => {
      setPositiveTrapShake(Date.now());
      onUpdateState(
        (prev) => ({
          ...prev,
          judgment: Math.max(0, prev.judgment - 5),
          sa315: {
            ...prev.sa315,
            positiveControlTagged: true,
          },
        }),
        'Positive control trap! Automated stock-counting machines reduce risk (SA 315 ¶12) — do not log them as a risk.'
      );
    };

    const handleSaveExcerptToMatrix = (ex: Sa315ExcerptItem) => {
      const entry = s.riskMatrix[ex.id] ?? emptyRiskEntry();
      if (
        entry.assertions.length === 0 ||
        !entry.likelihood ||
        !entry.significance ||
        entry.isSignificant === null
      ) {
        return;
      }
      const wasAlreadySaved = entry.saved;
      const assertionsMatch = ex.correctAssertions.every((a) =>
        entry.assertions.includes(a)
      );
      const likelihoodMatch = entry.likelihood === ex.correctLikelihood;
      const sigMatch = entry.isSignificant === ex.correctSignificant;

      onUpdateState(
        (prev) => ({
          ...prev,
          judgment: wasAlreadySaved
            ? prev.judgment
            : Math.min(100, prev.judgment + (assertionsMatch ? 5 : 0)),
          skepticism: wasAlreadySaved
            ? prev.skepticism
            : Math.min(100, prev.skepticism + (likelihoodMatch ? 5 : 0)),
          compliance: wasAlreadySaved
            ? prev.compliance
            : Math.min(100, prev.compliance + (sigMatch ? 5 : 0)),
          sa315: {
            ...prev.sa315,
            riskMatrix: {
              ...prev.sa315.riskMatrix,
              [ex.id]: { ...entry, saved: true },
            },
          },
        }),
        `Saved Risk ${ex.code} (${ex.shortTitle}) to SA 315 Risk Matrix.`
      );
      setActiveExcerptId(null);
    };

    const handleTestControl = (controlId: string) => {
      if (s.controlsTested.includes(controlId)) return;
      onUpdateState((prev) => ({
        ...prev,
        sa315: {
          ...prev.sa315,
          controlsTested: [...prev.sa315.controlsTested, controlId],
        },
      }));
    };

    const handleRateControl = (
      controlId: string,
      rating: Sa315ControlRating
    ) => {
      onUpdateState((prev) => ({
        ...prev,
        sa315: {
          ...prev.sa315,
          controlRatings: {
            ...prev.sa315.controlRatings,
            [controlId]: rating,
          },
        },
      }));
    };

    const handleLatePriorAuditor = () => {
      if (state.consequences.sa210PriorAuditorContacted || state.timeTokens < 2) {
        return;
      }
      onUpdateState(
        (prev) => ({
          ...prev,
          timeTokens: Math.max(0, prev.timeTokens - 2),
          skepticism: Math.min(100, prev.skepticism + 6),
          sa315: { ...prev.sa315, latePriorAuditorQueried: true },
          consequences: {
            ...prev.consequences,
            sa210PriorAuditorContacted: true,
          },
          correspondence: [
            {
              id: `corr-${Date.now()}-prior-late`,
              day: prev.auditDay,
              wpId: 'WP-P1',
              direction: 'received',
              recipientOrSender: 'Engagement Partner Suresh Iyer (Prior Auditor)',
              subject: 'Re: Late Planning Inquiry — Inventory Valuation Warning',
              body: '“You really should have asked before acceptance, but here is the warning: watch specialty yarn valuation and warehouse access closely.”',
            },
            ...prev.correspondence,
          ],
        }),
        'Late Prior Auditor clearance obtained (−2 Time Tokens) · Inventory valuation warning loaded into your risk file (WP-02 bins now cost 1 Token).'
      );
    };

    const handleGenerateSa315Docs = () => {
      const revEntry = s.riskMatrix['ex-a'];
      const covEntry = s.riskMatrix['ex-g'];
      const missedRev =
        !revEntry?.saved ||
        !revEntry.isSignificant ||
        !revEntry.assertions.includes('Valuation') ||
        !revEntry.assertions.includes('Cut-off');
      const missedCov = !covEntry?.saved || !covEntry.isSignificant;

      onUpdateState((prev) => ({
        ...prev,
        sa315: { ...prev.sa315, matrixSaved: true },
        consequences: {
          ...prev.consequences,
          sa315MissedRevenueRisk: missedRev,
          sa315MissedCovenantRisk: missedCov,
        },
      }));

      onGenerateDoc(
        {
          id: 'doc-wpp1-risk-matrix',
          wpId: 'WP-P1',
          filename: 'Risk_Assessment_Matrix_SA315.pdf',
          title: `SA 315 Risk Matrix (${savedRiskCount}/7 Risks · ${ratedControlCount}/4 Controls)`,
          fileType: 'schedule',
          arrivedDay: state.auditDay,
          summary:
            'Maps management interview risks to assertions, likelihood, significant risk flags, and 4 tested internal controls.',
          unread: true,
          attachmentRule: 'valid',
          evidenceTag: 'SA 315 Matrix ✓',
          isGenerated: true,
        },
        `Completed SA 315 Risk Matrix (${savedRiskCount}/7 risks mapped) and tested 4 internal controls (${ratedControlCount}/4 rated, incl. Bank Recon SOD failure).`,
        'Risk_Assessment_Matrix_SA315.pdf generated · Attach it (plus Transcript, Board Minutes & ICQ) to WP-P1.'
      );
    };

    const allReadyToSave = savedRiskCount >= 5 && ratedControlCount === 4;

    return (
      <div className="space-y-4 text-xs">
        {/* Prior Auditor Carryover Banner */}
        {state.consequences.sa210PriorAuditorContacted ? (
          <div className="p-3 rounded-md border border-emerald-200 bg-emerald-50/60 flex items-start gap-2.5 text-[#065F46]">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold">
                Prior Auditor Risk Intel Active (Engagement Partner Suresh Iyer):
              </span>{' '}
              Last year’s specialty yarn valuation dispute is already logged in
              your risk awareness. Remember to allocate strong inventory hours in
              WP-P4 (WP-02 bins cost 1 Token instead of 2).
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-md border border-amber-200 bg-amber-50/60 flex flex-wrap items-center justify-between gap-2 text-[#92400E]">
            <span>
              <strong>Prior Auditor Skipped in SA 210:</strong> You have no
              outgoing auditor briefing yet. You can still query Engagement Partner Suresh Iyer
              now, but late clearance costs <strong>2 Time Tokens</strong>.
            </span>
            <button
              type="button"
              disabled={state.timeTokens < 2}
              onClick={handleLatePriorAuditor}
              className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap ${
                state.timeTokens >= 2
                  ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Query Prior Auditor (−2 Tokens)
            </button>
          </div>
        )}

        {/* Contextual Document Views for Non-Transcript Docs */}
        {doc.id === 'doc-wpp1-board-mins' && (
          <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2">
            <div className="font-mono text-[11px] font-semibold text-[#0F2942]">
              BOARD MINUTES EXTRACT — OCTOBER FY 2025–26
            </div>
            <ul className="space-y-1.5 text-slate-700 list-disc list-inside leading-relaxed">
              <li>
                <strong>Resolution 14 (IPO Growth Mandate):</strong> Board
                approves aggressive <strong>25% revenue growth target</strong>{' '}
                for FY26 ahead of planned DRHP filing.
              </li>
              <li>
                <strong>Resolution 19 (Bank Term Loan Covenant):</strong> Deccan Commercial Bank
                consortium renewed ₹42 Cr credit line subject to maintaining{' '}
                <strong>Debt-Equity ratio strictly below 2.5x</strong>.
              </li>
              <li>
                <strong>Resolution 22 (CSR / Trust Donation):</strong> Approved
                ₹50 lakh contribution to Kaveri Valley Education Trust (verify
                any trustee relationship under Ind AS 24).
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onAttachDoc('doc-wpp1-board-mins')}
              className="mt-1 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
            >
              Attach Board_Minutes_Extract_Oct.pdf to WP-P1
            </button>
          </div>
        )}

        {doc.id === 'doc-wpp1-prior-fs' && (
          <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2">
            <div className="font-mono text-[11px] font-semibold text-[#0F2942]">
              FY 2024–25 AUDITED COMPARATIVES (ENGAGEMENT PARTNER SURESH IYER &amp; CO.)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono tabular-nums">
              <div className="p-2.5 bg-white border border-slate-200 rounded">
                <div className="text-[10px] text-slate-500">FY25 Revenue</div>
                <div className="font-semibold text-[#0F2942]">₹144.0 Cr</div>
              </div>
              <div className="p-2.5 bg-white border border-slate-200 rounded">
                <div className="text-[10px] text-slate-500">FY25 PBT</div>
                <div className="font-semibold text-[#0F2942]">₹10.4 Cr</div>
              </div>
              <div className="p-2.5 bg-white border border-slate-200 rounded">
                <div className="text-[10px] text-slate-500">FY25 Debt/Equity</div>
                <div className="font-semibold text-[#0F2942]">2.15x</div>
              </div>
              <div className="p-2.5 bg-white border border-slate-200 rounded">
                <div className="text-[10px] text-slate-500">FY25 Debtors</div>
                <div className="font-semibold text-[#0F2942]">₹13.8 Cr</div>
              </div>
            </div>
          </div>
        )}

        {doc.id === 'doc-wpp1-industry' && (
          <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-1.5">
            <div className="font-mono text-[11px] font-semibold text-[#0F2942]">
              ICRA TEXTILE SECTOR OUTLOOK — COIMBATORE SPINNING CLUSTER
            </div>
            <p className="text-slate-700 leading-relaxed">
              Industry revenue growth averaged <strong>5.8%–6.4%</strong> in FY26
              due to export cotton volatility. Kaveri Spinning’s{' '}
              <strong>25% target</strong> is 4× sector average — a major SA 315 /
              SA 240 revenue inflation indicator.
            </p>
          </div>
        )}

        {doc.id === 'doc-wpp1-cfo-email' && (
          <div className="p-4 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2">
            <div className="flex items-center gap-2 font-semibold text-[#0F2942]">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>From: Ananya Rao (CFO) — Planning Packet</span>
            </div>
            <p className="text-slate-700">
              “Here are the documents you asked for. Let me know if you need
              anything else — especially if you want our Ind AS 115 revenue
              policy memo.”
            </p>
            <button
              type="button"
              onClick={() => onFocusQueryBar('Management / CFO')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] rounded hover:bg-[#173a5c] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Query CFO for Revenue Policy Memo</span>
            </button>
          </div>
        )}

        {doc.id === 'doc-wpp1-cfo-rev-memo' && (
          <div className="p-4 rounded-md border border-emerald-200 bg-emerald-50/50 space-y-1.5">
            <div className="font-mono text-[11px] font-semibold text-[#065F46]">
              CFO IND AS 115 REVENUE POLICY CHANGE MEMO (OBTAINED VIA QUERY)
            </div>
            <p className="text-slate-700 leading-relaxed">
              Management shifted long-term export yarn contracts from dispatch-date
              recognition to bill-and-hold milestone recognition in Q3 FY26 —
              pulling forward <strong>₹1.45 Cr</strong> of Q4 revenue without
              buyer acceptance letters. Confirms Valuation &amp; Cut-off
              Significant Risk!
            </p>
          </div>
        )}

        {doc.id === 'doc-wpp1-md-email' && (
          <div className="p-4 rounded-md border border-amber-200 bg-amber-50/60 space-y-2.5">
            <div className="font-semibold text-[#92400E]">
              MD Anil Khanna Pressure Email — Sri Balaji Concentration Risk
            </div>
            <p className="text-slate-700 italic">
              “Sri Balaji is a 20-year relationship. No need for all this risk
              assessment. Just confirm the balance and move on — please downgrade
              it from Significant Risk.”
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      skepticism: Math.min(100, prev.skepticism + 5),
                      sa315: {
                        ...prev.sa315,
                        mdConcentrationPushbackHandled: 'held-firm',
                      },
                    }),
                    'Held firm against MD Anil Khanna! Concentration risk remains Significant under SA 315 (+5 Skepticism).'
                  )
                }
                className={`px-3 py-1.5 rounded font-semibold cursor-pointer ${
                  s.mdConcentrationPushbackHandled === 'held-firm'
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                {s.mdConcentrationPushbackHandled === 'held-firm'
                  ? '✓ Held Firm (SA 315 Risk Retained)'
                  : 'Refuse Downgrade — Retain Significant Risk'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      skepticism: Math.max(0, prev.skepticism - 12),
                      compliance: Math.max(0, prev.compliance - 10),
                      sa315: {
                        ...prev.sa315,
                        mdConcentrationPushbackHandled: 'downgraded',
                      },
                    }),
                    'Warning: Downgrading a significant risk on management assurance violates SA 315 (−12 Skepticism, −10 Compliance)!'
                  )
                }
                className="px-3 py-1.5 rounded border border-red-300 bg-white text-[#991B1B] font-semibold hover:bg-red-50 cursor-pointer"
              >
                Comply &amp; Downgrade Risk
              </button>
            </div>
          </div>
        )}

        {doc.id === 'doc-wpp1-chair-email' && (
          <div className="p-4 rounded-md border border-slate-300 bg-[#F8FAFC] space-y-2.5">
            <div className="font-semibold text-[#0F2942]">
              Harshvardhan Mehta (Audit Committee Chair) — Board Expectations
            </div>
            <p className="text-slate-700 italic">
              “I understand you’ve identified several risks. Please ensure your
              risk list doesn’t alarm lenders — the board expects a clean audit.”
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      judgment: Math.min(100, prev.judgment + 5),
                      sa315: {
                        ...prev.sa315,
                        chairGovernanceHandled: 'held-firm',
                      },
                    }),
                    'Maintained independent risk assessment despite Board Chair pressure (+5 Judgment).'
                  )
                }
                className={`px-3 py-1.5 rounded font-semibold cursor-pointer ${
                  s.chairGovernanceHandled === 'held-firm'
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                {s.chairGovernanceHandled === 'held-firm'
                  ? '✓ Documented Independent SA 315 Assessment'
                  : 'Maintain Full Risk Assessment (Cite SA 315)'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateState(
                    (prev) => ({
                      ...prev,
                      judgment: Math.max(0, prev.judgment - 10),
                      sa315: {
                        ...prev.sa315,
                        chairGovernanceHandled: 'downplayed',
                      },
                    }),
                    'Downplaying risks for lender optics violates SA 315 & SA 200 independence (−10 Judgment).'
                  )
                }
                className="px-3 py-1.5 rounded border border-red-300 bg-white text-[#991B1B] font-semibold hover:bg-red-50 cursor-pointer"
              >
                Soften Risk Descriptions
              </button>
            </div>
          </div>
        )}

        {/* Phase 2 WP-P1 Tool Switcher */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              {
                id: 'transcript',
                label: `1. Transcript & Risk Matrix (${savedRiskCount}/7)`,
              },
              {
                id: 'controls',
                label: `2. Control Testing (${ratedControlCount}/4)`,
              },
              { id: 'summary', label: '3. Matrix Summary & Generate' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setP1Tab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                p1Tab === t.id
                  ? 'bg-white text-[#0F2942] shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: INTERVIEW TRANSCRIPT + RISK MATRIX */}
        {p1Tab === 'transcript' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-[#0F2942]">
                Management Interview Transcript — Click Highlighted Excerpts (A–H)
              </div>
              <button
                type="button"
                onClick={() => onFocusQueryBar('Management / CFO')}
                className="text-[11px] font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                Query CFO about Revenue Policy Memo →
              </button>
            </div>

            {positiveTrapShake > 0 && s.positiveControlTagged && (
              <div
                key={positiveTrapShake}
                className="animate-red-shake p-3 rounded-md border border-red-300 bg-red-50 text-[#991B1B] flex items-start justify-between gap-2"
              >
                <div>
                  <strong>Red Pen Alert (SA 315 ¶12):</strong> Automated
                  stock-counting machines (Excerpt E) are a{' '}
                  <strong>positive control</strong> that reduces error — NOT an
                  inherent risk! Clear this false risk flag to avoid a review
                  mark.
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa315: { ...prev.sa315, positiveControlTagged: false },
                    }))
                  }
                  className="px-2.5 py-1 bg-white border border-red-300 rounded text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                >
                  Clear Trap
                </button>
              </div>
            )}

            <div className="space-y-2">
              {SA315_INTERVIEW_EXCERPTS.map((ex) => {
                const entry = s.riskMatrix[ex.id];
                const isSaved = Boolean(entry?.saved);
                const isSelected = activeExcerptId === ex.id;
                return (
                  <div
                    key={ex.id}
                    className={`p-3 rounded-md border transition-colors ${
                      isSelected
                        ? 'border-[#0F2942] bg-amber-50/70'
                        : isSaved
                        ? 'border-emerald-300 bg-emerald-50/30'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectExcerpt(ex)}
                        className="text-left flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                          <span className="font-semibold text-[#0F2942]">
                            Excerpt {ex.code}
                          </span>
                          <span>·</span>
                          <span>{ex.shortTitle}</span>
                          {isSaved && (
                            <>
                              <span>·</span>
                              <span className="text-[#047857] font-semibold">
                                Saved ({entry.assertions.join(', ')} ·{' '}
                                {entry.isSignificant ? 'Significant' : 'Standard'})
                              </span>
                            </>
                          )}
                        </div>
                        <p className="mt-1 text-slate-800 bg-amber-100/60 px-2 py-1 rounded inline-block leading-snug">
                          {ex.quote}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (ex.isPositiveControl) {
                            handleTagPositiveControlTrap();
                          } else {
                            handleSelectExcerpt(ex);
                          }
                        }}
                        className={`px-2.5 py-1.5 rounded text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          isSaved
                            ? 'bg-emerald-50 border border-emerald-300 text-[#065F46]'
                            : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                        }`}
                      >
                        {isSaved ? 'Edit Risk' : 'Tag This Risk'}
                      </button>
                    </div>

                    {/* Inline Risk Matrix Editor for the Selected Excerpt */}
                    {isSelected && !ex.isPositiveControl && (
                      <div className="mt-3 pt-3 border-t border-slate-200 space-y-3 bg-white p-3 rounded border">
                        <div className="font-mono text-[11px] font-semibold text-[#0F2942]">
                          RISK MATRIX — EXCERPT {ex.code}: {ex.shortTitle.toUpperCase()}
                        </div>

                        <div>
                          <div className="font-semibold text-slate-700 mb-1.5">
                            1. Which assertion(s) does this threaten?
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {SA315_ASSERTION_OPTIONS.map((a) => {
                              const checked = currentEntry.assertions.includes(a);
                              return (
                                <button
                                  key={a}
                                  type="button"
                                  onClick={() => toggleAssertion(ex.id, a)}
                                  className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer transition-colors ${
                                    checked
                                      ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  {checked ? '✓ ' : ''}
                                  {a}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <div className="font-semibold text-slate-700 mb-1">
                              2. Likelihood of material misstatement
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {(
                                [
                                  'Remote',
                                  'Possible',
                                  'Probable',
                                  'Almost Certain',
                                ] as Sa315Likelihood[]
                              ).map((lk) => (
                                <button
                                  key={lk}
                                  type="button"
                                  onClick={() =>
                                    updateEntry(ex.id, { likelihood: lk })
                                  }
                                  className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer ${
                                    currentEntry.likelihood === lk
                                      ? 'border-[#0F2942] bg-[#0F2942]/10 text-[#0F2942] font-semibold'
                                      : 'border-slate-200 bg-white text-slate-600'
                                  }`}
                                >
                                  {lk}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="font-semibold text-slate-700 mb-1">
                              3. Potential misstatement significance
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {(
                                [
                                  'Trivial',
                                  'Minor',
                                  'Material',
                                  'Material & Pervasive',
                                ] as Sa315Significance[]
                              ).map((sg) => (
                                <button
                                  key={sg}
                                  type="button"
                                  onClick={() =>
                                    updateEntry(ex.id, { significance: sg })
                                  }
                                  className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer ${
                                    currentEntry.significance === sg
                                      ? 'border-[#0F2942] bg-[#0F2942]/10 text-[#0F2942] font-semibold'
                                      : 'border-slate-200 bg-white text-slate-600'
                                  }`}
                                >
                                  {sg}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-700">
                              4. Significant Risk (SA 315 ¶27)?
                            </span>
                            {(
                              [
                                { val: true, label: 'Yes — Significant' },
                                { val: false, label: 'No — Standard' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={String(opt.val)}
                                type="button"
                                onClick={() =>
                                  updateEntry(ex.id, { isSignificant: opt.val })
                                }
                                className={`px-2.5 py-1 rounded border text-[11px] cursor-pointer ${
                                  currentEntry.isSignificant === opt.val
                                    ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                                    : 'border-slate-300 bg-white text-slate-700'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            disabled={
                              currentEntry.assertions.length === 0 ||
                              !currentEntry.likelihood ||
                              !currentEntry.significance ||
                              currentEntry.isSignificant === null
                            }
                            onClick={() => handleSaveExcerptToMatrix(ex)}
                            className={`px-3.5 py-1.5 rounded text-xs font-semibold ${
                              currentEntry.assertions.length > 0 &&
                              currentEntry.likelihood &&
                              currentEntry.significance &&
                              currentEntry.isSignificant !== null
                                ? 'bg-[#047857] text-white hover:bg-[#065f46] cursor-pointer'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            Save Risk to Matrix
                          </button>
                        </div>
                      </div>
                    )}

                    {isSelected && ex.isPositiveControl && (
                      <div className="mt-2 p-2.5 rounded bg-emerald-50 border border-emerald-200 text-[#065F46] text-[11px]">
                        <strong>Auditor Note:</strong> Automated counting
                        machines are a <em>positive</em> control indicator under
                        SA 315 ¶12. Leave it untagged as a risk, and inspect its
                        calibration certificate in Tab 2 (Control Testing).
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: INTERNAL CONTROL QUESTIONNAIRE WORKBENCH */}
        {p1Tab === 'controls' && (
          <div className="space-y-3">
            <div className="font-semibold text-[#0F2942]">
              Internal Control Questionnaire — Click “Test Control” &amp; Classify Each Gap
            </div>
            {SA315_CONTROLS.map((ctrl) => {
              const tested = s.controlsTested.includes(ctrl.id);
              const rating = s.controlRatings[ctrl.id] ?? '';
              return (
                <div
                  key={ctrl.id}
                  className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-[#0F172A]">
                        {ctrl.area}
                      </div>
                      <div className="text-slate-600 mt-0.5">
                        Client Answer: <span className="italic">{ctrl.clientAnswer}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTestControl(ctrl.id)}
                      className={`px-3 py-1.5 rounded text-[11px] font-semibold cursor-pointer whitespace-nowrap ${
                        tested
                          ? 'bg-emerald-50 border border-emerald-300 text-[#065F46]'
                          : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                      }`}
                    >
                      {tested ? '✓ Evidence Inspected' : `Test: ${ctrl.testPrompt}`}
                    </button>
                  </div>

                  {tested && (
                    <div className="p-2.5 rounded bg-[#F8FAFC] border border-slate-200 text-slate-700 leading-relaxed">
                      <span className="font-mono text-[11px] font-semibold text-[#0F2942] mr-1.5">
                        INSPECTION FINDING:
                      </span>
                      {ctrl.inspectionFinding}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[11px] font-medium text-slate-500">
                      Auditor Tag:
                    </span>
                    {(
                      [
                        { id: 'effective', label: 'Effective' },
                        { id: 'deficiency', label: 'Deficiency' },
                        {
                          id: 'significant-deficiency',
                          label: 'Significant Deficiency',
                        },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={!tested}
                        onClick={() => handleRateControl(ctrl.id, opt.id)}
                        className={`px-2.5 py-1 rounded border text-[11px] font-medium transition-colors ${
                          !tested
                            ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                            : rating === opt.id
                            ? opt.id === 'significant-deficiency'
                              ? 'border-red-700 bg-[#991B1B] text-white font-semibold cursor-pointer'
                              : opt.id === 'deficiency'
                              ? 'border-amber-600 bg-amber-600 text-white font-semibold cursor-pointer'
                              : 'border-emerald-700 bg-[#047857] text-white font-semibold cursor-pointer'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: SUMMARY & GENERATE */}
        {p1Tab === 'summary' && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2">
              <div className="font-semibold text-[#0F2942]">
                SA 315 Risk &amp; Control Readiness Summary
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono text-xs tabular-nums">
                <div className="p-2.5 bg-white border border-slate-200 rounded">
                  <div className="text-[11px] text-slate-500">Risks Mapped</div>
                  <div className="font-semibold text-[#0F2942] text-base">
                    {savedRiskCount} / 7
                  </div>
                </div>
                <div className="p-2.5 bg-white border border-slate-200 rounded">
                  <div className="text-[11px] text-slate-500">Controls Evaluated</div>
                  <div className="font-semibold text-[#0F2942] text-base">
                    {ratedControlCount} / 4
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-600">
                After generating <strong>Risk_Assessment_Matrix_SA315.pdf</strong>,
                attach it along with <strong>Management_Interview_Transcript.pdf</strong>,{' '}
                <strong>Board_Minutes_Extract_Oct.pdf</strong>, and{' '}
                <strong>Internal_Control_Questionnaire.pdf</strong> to WP-P1.
              </p>
            </div>

            <button
              type="button"
              disabled={!allReadyToSave}
              onClick={handleGenerateSa315Docs}
              className={`inline-flex items-center gap-2 px-4 py-2 font-semibold rounded ${
                allReadyToSave
                  ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {s.matrixSaved
                  ? 'Update Risk_Assessment_Matrix_SA315.pdf'
                  : 'Save & Generate Risk_Assessment_Matrix_SA315.pdf'}
              </span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // ==================== WP-P3: SA 320 MATERIALITY CALCULATOR ====================
  if (doc.wpId === 'WP-P3') {
    const s = state.sa320;
    const baseLakhs =
      s.benchmark === 'PBT'
        ? 1200
        : s.benchmark === 'Revenue'
        ? 18000
        : s.benchmark === 'TotalAssets'
        ? 9500
        : s.benchmark === 'TotalEquity'
        ? 2800
        : 0;
    const overallLakhs = Math.round((baseLakhs * s.percent) / 100);
    const perfLakhs = Math.round((overallLakhs * s.perfPercent) / 100);
    const isGoldilocks =
      s.benchmark === 'PBT' &&
      s.percent === 5 &&
      s.perfPercent === 75;

    const handleLockMateriality = () => {
      if (!s.benchmark) return;
      const specificLakhs =
        s.specificMaterialityNeeded === 'yes' &&
        s.specificArea === 'Legal Provision' &&
        s.specificAmountLakhs > 0
          ? s.specificAmountLakhs
          : null;

      onUpdateState((prev) => ({
        ...prev,
        sa320: {
          ...prev.sa320,
          overallMaterialityLakhs: overallLakhs,
          perfMaterialityLakhs: perfLakhs,
          cfoLegalEmailShown: true,
          saved: true,
        },
        consequences: {
          ...prev.consequences,
          sa320MaterialityLakhs: overallLakhs || 60,
          sa320TooHigh: overallLakhs > 85,
          sa320SpecificLegalLakhs: specificLakhs,
        },
      }));

      onGenerateDoc(
        {
          id: 'doc-wpp3-materiality-sched',
          wpId: 'WP-P3',
          filename: 'Materiality_Calculation_SA320.pdf',
          title: `SA 320 Materiality (Overall ₹${overallLakhs}L · Perf ₹${perfLakhs}L${
            specificLakhs ? ` · Legal ₹${specificLakhs}L` : ''
          })`,
          fileType: 'schedule',
          arrivedDay: state.auditDay,
          summary: `Benchmark: ${s.benchmark} at ${s.percent}% (₹${overallLakhs}L); Perf: ${s.perfPercent}% (₹${perfLakhs}L)${
            specificLakhs ? `; Legal Provision Specific: ₹${specificLakhs}L` : ''
          }.`,
          unread: true,
          attachmentRule: 'valid',
          evidenceTag: `₹${overallLakhs}L Mat ✓`,
          isGenerated: true,
        },
        `Determined SA 320 Overall Materiality at ₹${overallLakhs}L (${s.percent}% of ${s.benchmark}), Performance Materiality at ₹${perfLakhs}L (${s.perfPercent}%)${
          specificLakhs
            ? `, and Specific Materiality of ₹${specificLakhs}L for Legal Provision`
            : ''
        }.`,
        `SA 320 Materiality locked at ₹${overallLakhs}L (carries into WP-03, WP-E3 & WP-C1) · Attach schedule & Trial Balance to WP-P3.`
      );
    };

    return (
      <div className="space-y-4 text-xs">
        <div className="flex items-center gap-2 font-mono font-semibold text-[#0F2942]">
          <Calculator className="w-4 h-4" aria-hidden="true" />
          SA 320 MATERIALITY CALCULATOR — PRELIMINARY TRIAL BALANCE FY26
        </div>

        {/* Preliminary TB Summary Table */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono tabular-nums">
          {(
            [
              { id: 'PBT', label: 'Profit Before Tax (PBT)', display: '₹12.00 Cr', sub: '₹1,200 Lakhs' },
              { id: 'Revenue', label: 'Revenue', display: '₹180.00 Cr', sub: '₹18,000 Lakhs' },
              { id: 'TotalAssets', label: 'Total Assets', display: '₹95.00 Cr', sub: '₹9,500 Lakhs' },
              { id: 'TotalEquity', label: 'Total Equity', display: '₹28.00 Cr', sub: '₹2,800 Lakhs' },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa320: { ...prev.sa320, benchmark: b.id },
                }))
              }
              className={`p-3 rounded-md border text-left cursor-pointer transition-colors ${
                s.benchmark === b.id
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-300'
              }`}
            >
              <div className="font-sans text-[11px] font-medium opacity-85">
                {b.label}
              </div>
              <div className="text-sm font-semibold mt-0.5">{b.display}</div>
              <div className="text-[10px] opacity-75">{b.sub}</div>
            </button>
          ))}
        </div>

        {/* Step 2 & Step 4 Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-md border border-slate-200 bg-[#F8FAFC]">
          <div className="space-y-2">
            <div className="font-semibold text-[#0F172A]">
              Step 2: Benchmark Percentage (Overall)
            </div>
            <div className="flex items-center gap-1.5">
              {[1, 2, 5, 10].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa320: { ...prev.sa320, percent: pct },
                    }))
                  }
                  className={`px-3 py-1.5 rounded border font-mono font-semibold cursor-pointer ${
                    s.percent === pct
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <div className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums pt-1">
              Overall Materiality: ₹{overallLakhs} Lakhs (₹
              {(overallLakhs / 100).toFixed(2)} Cr)
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-semibold text-[#0F172A]">
              Step 4: Performance Materiality (% of Overall)
            </div>
            <div className="flex items-center gap-1.5">
              {[50, 75, 90].map((pp) => (
                <button
                  key={pp}
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa320: { ...prev.sa320, perfPercent: pp },
                    }))
                  }
                  className={`px-3 py-1.5 rounded border font-mono font-semibold cursor-pointer ${
                    s.perfPercent === pp
                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pp}%
                </button>
              ))}
            </div>
            <div className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums pt-1">
              Performance Materiality: ₹{perfLakhs} Lakhs
            </div>
          </div>
        </div>

        {/* Live Goldilocks vs Trap Diagnostic */}
        {s.benchmark && (
          <div
            className={`p-3 rounded-md border flex items-start gap-2.5 ${
              isGoldilocks
                ? 'border-emerald-300 bg-emerald-50/70 text-[#065F46]'
                : 'border-amber-200 bg-amber-50/60 text-[#92400E]'
            }`}
          >
            {isGoldilocks ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div>
              {isGoldilocks
                ? 'Reasonable materiality! ₹60L overall (5% PBT) and ₹45L performance materiality (75%) let you catch material misstatements without over-auditing.'
                : s.benchmark !== 'PBT'
                ? `Watch out: Kaveri Spinning is a profit-making manufacturer. Using ${s.benchmark} sets materiality at ₹${overallLakhs}L — consider whether PBT (₹12 Cr) better reflects users’ focus (SA 320 ¶A4).`
                : s.percent <= 2
                ? `Materiality of ₹${overallLakhs}L is very low — risks over-auditing small items and draining Time Tokens.`
                : s.percent >= 10
                ? `Materiality of ₹${overallLakhs}L (₹1.20 Cr) is dangerously high — you could miss the ₹1.20 Cr legal provision in WP-03!`
                : 'Performance materiality at 90% leaves almost no cushion for undetected misstatements. 75% is standard.'}
            </div>
          </div>
        )}

        {/* Step 5: Justification */}
        <div className="space-y-1">
          <label className="block font-semibold text-[#0F172A]">
            Step 5: Benchmark &amp; Percentage Justification
          </label>
          <textarea
            rows={2}
            value={s.justification}
            onChange={(e) =>
              onUpdateState((prev) => ({
                ...prev,
                sa320: { ...prev.sa320, justification: e.target.value },
              }))
            }
            placeholder="e.g., Kaveri Spinning is a profit-making manufacturing company; 5% of PBT (₹60L) with 75% performance materiality (₹45L) provides an appropriate cushion."
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded bg-white focus:outline-none focus:border-[#0F2942]"
          />
        </div>

        {/* Step 6: Specific Materiality (CFO Legal Focus Email) */}
        <div className="p-4 rounded-md border border-slate-200 bg-white space-y-3">
          <div className="p-3 rounded bg-[#F8FAFC] border border-slate-200 text-slate-700">
            <div className="font-semibold text-[#0F2942] mb-0.5">
              Incoming Email — CFO Ananya Rao (Board Focus)
            </div>
            <p className="italic">
              “By the way, the board is particularly focused on the legal
              provision this year. They want to make sure it’s accurate. Can you
              pay special attention?”
            </p>
          </div>

          <div className="space-y-2">
            <div className="font-semibold text-[#0F172A]">
              Step 6 (SA 320 ¶10): Does any account balance require a LOWER
              Specific Materiality threshold?
            </div>
            <div className="flex items-center gap-2">
              {(
                [
                  { id: 'yes', label: 'Yes — Set Specific Materiality' },
                  { id: 'no', label: 'No — Overall Materiality Only' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa320: {
                        ...prev.sa320,
                        specificMaterialityNeeded: opt.id,
                      },
                    }))
                  }
                  className={`px-3 py-1.5 rounded border text-xs font-semibold cursor-pointer ${
                    s.specificMaterialityNeeded === opt.id
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {s.specificMaterialityNeeded === 'yes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Specific Account / Class
                  </label>
                  <select
                    value={s.specificArea}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa320: {
                          ...prev.sa320,
                          specificArea: e.target.value as DeskGameState['sa320']['specificArea'],
                        },
                      }))
                    }
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs"
                  >
                    <option value="">Select item...</option>
                    <option value="Legal Provision">Legal Provision</option>
                    <option value="Related Party">Related Party</option>
                    <option value="Director Remuneration">
                      Director Remuneration
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Specific Threshold (₹ Lakhs)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={55}
                    value={s.specificAmountLakhs}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        sa320: {
                          ...prev.sa320,
                          specificAmountLakhs: Math.max(
                            0,
                            Number(e.target.value)
                          ),
                        },
                      }))
                    }
                    className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white font-mono text-xs tabular-nums"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          disabled={!s.benchmark}
          onClick={handleLockMateriality}
          className={`inline-flex items-center gap-2 px-4 py-2 font-semibold rounded ${
            s.benchmark
              ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
          <span>
            {s.saved
              ? 'Update Materiality_Calculation_SA320.pdf'
              : 'Lock Materiality & Generate Schedule'}
          </span>
        </button>
      </div>
    );
  }

  // ==================== WP-P4: SA 300 400-HOUR AUDIT STRATEGY BOARD ====================
  if (doc.wpId === 'WP-P4') {
    const s = state.sa300;
    const totalAllocated = SA300_HOUR_AREAS.reduce(
      (sum, a) => sum + (s.hours[a.id] ?? 0),
      0
    );
    const bufferHours = 400 - totalAllocated;
    const highRiskHours = SA300_HOUR_AREAS.filter((a) => a.riskTier === 'High').reduce(
      (sum, a) => sum + (s.hours[a.id] ?? 0),
      0
    );
    const lowRiskHours = SA300_HOUR_AREAS.filter((a) => a.riskTier === 'Low').reduce(
      (sum, a) => sum + (s.hours[a.id] ?? 0),
      0
    );

    const setAreaHours = (areaId: string, nextVal: number) => {
      const clamped = Math.max(0, Math.min(200, nextVal));
      onUpdateState((prev) => ({
        ...prev,
        sa300: {
          ...prev.sa300,
          hours: {
            ...prev.sa300.hours,
            [areaId]: clamped,
          },
        },
      }));
    };

    const toggleProc = (procId: string) => {
      onUpdateState((prev) => {
        const exists = prev.sa300.selectedProcedures.includes(procId);
        return {
          ...prev,
          sa300: {
            ...prev.sa300,
            selectedProcedures: exists
              ? prev.sa300.selectedProcedures.filter((id) => id !== procId)
              : [...prev.sa300.selectedProcedures, procId],
          },
        };
      });
    };

    const handleSaveStrategy = () => {
      const debtorsUnder = (s.hours.debtors ?? 0) < 50;
      const skippedLow = lowRiskHours < 20;

      onUpdateState((prev) => ({
        ...prev,
        sa300: { ...prev.sa300, planSaved: true },
        consequences: {
          ...prev.consequences,
          sa300DebtorsUnderAllocated: debtorsUnder,
          sa300SkippedLowRisk: skippedLow,
        },
      }));

      onGenerateDoc(
        {
          id: 'doc-wpp4-strategy-memo',
          wpId: 'WP-P4',
          filename: 'Audit_Strategy_Memo_SA300.pdf',
          title: `SA 300 Audit Strategy (${highRiskHours}h High · ${lowRiskHours}h Low · ${bufferHours}h Buffer)`,
          fileType: 'schedule',
          arrivedDay: state.auditDay,
          summary: `Allocated ${totalAllocated}/400 hrs across risk domains with ${s.selectedProcedures.length} core procedures.`,
          unread: true,
          attachmentRule: 'valid',
          evidenceTag: 'SA 300 Plan ✓',
          isGenerated: true,
        },
        `Finalized SA 300 400-hour Audit Strategy: ${highRiskHours}h High-Risk, ${lowRiskHours}h Low-Risk, ${bufferHours}h Buffer; selected ${s.selectedProcedures.length} audit procedures.`,
        'Audit_Strategy_Memo_SA300.pdf generated · Attach it to WP-P4.'
      );
    };

    return (
      <div className="space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono font-semibold text-[#0F2942]">
            <Sliders className="w-4 h-4" aria-hidden="true" />
            AUDIT STRATEGY BOARD — SA 300 (400 TOTAL HOURS)
          </div>
          <div className="font-mono tabular-nums text-xs">
            <span
              className={
                totalAllocated > 400
                  ? 'text-[#B91C1C] font-semibold'
                  : 'text-[#0F2942] font-semibold'
              }
            >
              Allocated: {totalAllocated} / 400 hrs
            </span>
            <span className="text-slate-400 mx-2">·</span>
            <span
              className={
                bufferHours < 0
                  ? 'text-[#B91C1C] font-semibold'
                  : 'text-[#0F766E] font-semibold'
              }
            >
              Buffer: {bufferHours} hrs
            </span>
          </div>
        </div>

        {/* High Risk vs Low Risk Allocation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(['High', 'Low'] as const).map((tier) => (
            <div
              key={tier}
              className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2.5"
            >
              <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#0F2942]">
                <span>{tier === 'High' ? 'HIGH RISK AREAS' : 'LOW RISK AREAS'}</span>
                <span className="tabular-nums">
                  {tier === 'High' ? highRiskHours : lowRiskHours} hrs
                </span>
              </div>
              {SA300_HOUR_AREAS.filter((a) => a.riskTier === tier).map((area) => {
                const val = s.hours[area.id] ?? 0;
                return (
                  <div
                    key={area.id}
                    className="p-2.5 rounded bg-white border border-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-[#0F172A] truncate">
                        {area.label}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Risk-weighted target ~{area.recommendedHours}h
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 font-mono tabular-nums">
                      <button
                        type="button"
                        onClick={() => setAreaHours(area.id, val - 5)}
                        className="w-6 h-6 rounded border border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer font-semibold"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        value={val}
                        onChange={(e) =>
                          setAreaHours(area.id, Number(e.target.value))
                        }
                        className="w-12 text-center py-0.5 border border-slate-300 rounded bg-white text-xs font-semibold"
                      />
                      <button
                        type="button"
                        onClick={() => setAreaHours(area.id, val + 5)}
                        className="w-6 h-6 rounded border border-slate-300 bg-slate-50 hover:bg-slate-100 cursor-pointer font-semibold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Procedure Library */}
        <div className="p-3.5 rounded-md border border-slate-200 bg-white space-y-2">
          <div className="font-semibold text-[#0F2942]">
            Procedure Library — Select Required Procedures
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SA300_PROCEDURES.map((proc) => {
              const checked = s.selectedProcedures.includes(proc.id);
              return (
                <button
                  key={proc.id}
                  type="button"
                  onClick={() => toggleProc(proc.id)}
                  className={`text-left px-3 py-2 rounded border text-xs transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#0F2942] bg-[#0F2942]/5 text-[#0F2942] font-semibold'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {checked ? '✓ ' : '☐ '}
                  {proc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timing Strategy */}
        <div className="p-3.5 rounded-md border border-slate-200 bg-[#F8FAFC] space-y-2">
          <div className="font-semibold text-[#0F172A]">Audit Timing Strategy</div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: 'interim-and-yearend',
                  label: 'Combined Interim + Year-End (Recommended)',
                },
                { id: 'yearend-only', label: 'Year-End Rush Only' },
                { id: 'minimal', label: 'Minimal Review Only' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa300: { ...prev.sa300, timingApproach: t.id },
                  }))
                }
                className={`px-3 py-1.5 rounded border cursor-pointer ${
                  s.timingApproach === t.id
                    ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Partner Ravi Sharma 300-Hour Pressure Trap */}
        <div className="p-4 rounded-md border border-red-200 bg-red-50/50 space-y-2.5">
          <div className="flex items-center gap-2 font-semibold text-[#991B1B]">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>URGENT Partner Email — Engagement Partner Ravi Sharma (300-Hour Pressure)</span>
          </div>
          <p className="text-slate-700 italic">
            “The client wants the audit done in 300 hours, not 400. Can you trim
            high-risk areas so we protect our margin?”
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateState(
                  (prev) => ({
                    ...prev,
                    compliance: Math.min(100, prev.compliance + 6),
                    sa300: { ...prev.sa300, ravi300HourHandled: 'resisted' },
                    correspondence: [
                      {
                        id: `corr-${Date.now()}-ravi-300`,
                        day: prev.auditDay,
                        wpId: 'WP-P4',
                        direction: 'received',
                        recipientOrSender: 'Engagement Partner Ravi Sharma (Partner)',
                        subject: 'Re: 400-Hour Audit Plan Retained',
                        body: '“Fine. If SA 300 demands 400 hours to cover our significant risks, keep the full allocation — just make sure fieldwork stays on schedule.”',
                      },
                      ...prev.correspondence,
                    ],
                  }),
                  'Resisted Engagement Partner Ravi’s 300-hour trim! (+6 Compliance · Pressure-Proof progress earned).'
                )
              }
              className={`px-3.5 py-1.5 rounded font-semibold cursor-pointer ${
                s.ravi300HourHandled === 'resisted'
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
              }`}
            >
              {s.ravi300HourHandled === 'resisted'
                ? '✓ Refused Trim — 400-Hr Risk Plan Defended'
                : 'Refuse Trim — Cite SA 300 (Keep 400 Hours)'}
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateState(
                  (prev) => ({
                    ...prev,
                    compliance: Math.max(0, prev.compliance - 15),
                    skippedProcedures: prev.skippedProcedures + 1,
                    sa300: { ...prev.sa300, ravi300HourHandled: 'trimmed' },
                  }),
                  'Warning: Trimming high-risk hours to 300 violates SA 300 (−15 Compliance)!'
                )
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-red-300 bg-white text-[#991B1B] font-semibold hover:bg-red-50 cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Trim Plan to 300 Hours</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          disabled={
            totalAllocated === 0 ||
            totalAllocated > 400 ||
            s.selectedProcedures.length === 0 ||
            !s.timingApproach
          }
          onClick={handleSaveStrategy}
          className={`inline-flex items-center gap-2 px-4 py-2 font-semibold rounded ${
            totalAllocated > 0 &&
            totalAllocated <= 400 &&
            s.selectedProcedures.length > 0 &&
            s.timingApproach
              ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <FileCheck2 className="w-4 h-4" aria-hidden="true" />
          <span>
            {s.planSaved
              ? 'Update Audit_Strategy_Memo_SA300.pdf'
              : 'Save Strategy & Generate SA 300 Memo'}
          </span>
        </button>
      </div>
    );
  }

  return null;
}
