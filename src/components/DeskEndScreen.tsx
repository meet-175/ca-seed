import {
  Award,
  CheckCircle2,
  FileCheck2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { WP_ORDER } from '../data/deskData';
import { DeskGameState } from '../types/desk';
import {
  computeDeskBadges,
  computePhase2PlanningScore,
  computeSa210Score,
  computeSa230Score,
  computeSa450Score,
  computeSa501Score,
  computeSa505Score,
  computeSa550Score,
  computeSa560Score,
  computeSa570Score,
  computeSa580Score,
  computeSa700Score,
  computeWarRoomScore,
} from '../utils/deskReviewer';
import { CharacterAvatar } from './CharacterAvatar';

interface DeskEndScreenProps {
  state: DeskGameState;
  onRestart: () => void;
  onReturnToDesk: () => void;
  onEnterWhatIfMode: () => void;
}

export function DeskEndScreen({
  state,
  onRestart,
  onReturnToDesk,
  onEnterWhatIfMode,
}: DeskEndScreenProps) {
  const badges = computeDeskBadges(state);
  const sa210Score = computeSa210Score(state);
  const phase2Score = computePhase2PlanningScore(state);
  const sa505Score = computeSa505Score(state);
  const sa501Score = computeSa501Score(state);
  const warRoomScore = computeWarRoomScore(state);
  const sa230Score = computeSa230Score(state);
  const sa550Score = computeSa550Score(state);
  const sa570Score = computeSa570Score(state);
  const sa450Score = computeSa450Score(state);
  const sa560Score = computeSa560Score(state);
  const sa580Score = computeSa580Score(state);
  const sa700Score = computeSa700Score(state);
  const wpR1SignedClean =
    state.workingPapers['WP-R1'].status === 'signed-off' &&
    state.sa700.finalReportGenerated &&
    state.sa700.selectedOpinionType === 'adverse';
  const signedCount = WP_ORDER.filter(
    (id) => state.workingPapers[id].status === 'signed-off'
  ).length;
  const totalWps = WP_ORDER.length;
  const isCleanFile = state.redPenTotal <= 3;
  const isDeclinedGate = state.phase === 'declined-gate';
  const won =
    state.phase !== 'failed' &&
    signedCount === totalWps &&
    state.compliance >= 70 &&
    state.redPenTotal < state.maxRedPens;

  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <section className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono">
              {state.phase === 'failed' ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-red-200 bg-red-50 font-semibold text-[#B91C1C] animate-wp-signoff-stamp">
                  <XCircle className="w-4 h-4 shrink-0 animate-red-shake" aria-hidden="true" />
                  <span>STAMPED: ENGAGEMENT NOT ACCEPTED / NOT FIT FOR SIGN-OFF</span>
                </span>
              ) : isDeclinedGate ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-emerald-300 bg-emerald-50 font-semibold text-[#047857] animate-wp-signoff-halo wp-signoff-sheen">
                  <ShieldCheck className="w-4 h-4 shrink-0 animate-wp-check-pop" aria-hidden="true" />
                  <span>SA 210 ¶10 GATEKEEPER VERDICT · ENGAGEMENT PROPERLY DECLINED</span>
                </span>
              ) : won ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-emerald-300 bg-emerald-50 font-semibold text-[#047857] animate-wp-signoff-halo wp-signoff-sheen">
                  <CheckCircle2 className="w-4 h-4 shrink-0 animate-wp-check-pop" aria-hidden="true" />
                  <span>FULL STATUTORY AUDIT CLOSED · FY 2025–26 SIGNED OFF</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-amber-200 bg-amber-50 font-semibold text-[#B45309] animate-wp-signoff-stamp">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>ENGAGEMENT IN PROGRESS · {signedCount}/{totalWps} WORKING PAPERS SIGNED</span>
                </span>
              )}
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
              {state.phase === 'failed'
                ? 'File Closed — Standards Breached.'
                : isDeclinedGate
                ? 'Gatekeeper Badge Earned — Bad Engagement Declined.'
                : won
                ? 'Full CA Inter Audit Engagement Signed Off Cleanly.'
                : 'Statutory Engagement Review Status'}
            </h1>

            <div className="p-4 rounded-md bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
              <CharacterAvatar
                characterId={state.phase === 'failed' ? 'ravi-partner' : 'meera-eqcr'}
                displayName={
                  state.phase === 'failed'
                    ? 'Engagement Partner Ravi Sharma'
                    : 'Engagement Partner Meera Deshmukh'
                }
                size="sm"
                tone={
                  state.phase === 'failed'
                    ? 'crimson'
                    : won || isDeclinedGate
                    ? 'emerald'
                    : 'amber'
                }
              />
              <div className="text-sm text-slate-700 leading-relaxed">
                <div className="text-xs font-semibold text-[#0F2942] mb-1">
                  {state.phase === 'failed'
                    ? 'Engagement Partner Ravi Sharma · Senior Engagement Partner'
                    : 'Engagement Partner Meera Deshmukh · Engagement Quality Control Reviewer'}
                </div>
                {state.phase === 'failed'
                  ? state.failReason
                  : isDeclinedGate
                  ? '“Correct. SA 210 ¶10. We cannot accept a management-imposed limitation that prevents us from obtaining sufficient appropriate evidence. The firm thanks you for protecting it from a bad engagement. Want to see how the rest of the audit unfolds? Launch ‘What If?’ Mode below while keeping your Gatekeeper badge!”'
                  : won
                  ? 'From SA 210 acceptance to SA 701 Key Audit Matters, every working paper reconciled evidence to opinion without shortcuts.'
                  : `Complete and sign off all ${totalWps} working papers across Phases 1–5 while keeping Compliance ≥ 70 and Red Pens under ${state.maxRedPens}.`}
              </div>
            </div>
          </div>

          {/* Score Summary Block */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 min-w-[260px] space-y-2 font-mono text-xs tabular-nums">
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 210 Gate Score</span>
              <span className="font-semibold text-[#047857]">{sa210Score.total}/100</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">Phase 2 Planning Score</span>
              <span className="font-semibold text-[#047857]">{phase2Score.total}/110</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 505 Mailroom Score</span>
              <span className="font-semibold text-[#047857]">{sa505Score.total}/105</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 501 Warehouse Score</span>
              <span className="font-semibold text-[#047857]">{sa501Score.total}/115</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">Audit War Room Score</span>
              <span className="font-semibold text-[#047857]">{warRoomScore.total}/100</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 230 Paper Trail Score</span>
              <span className="font-semibold text-[#047857]">{sa230Score.total}/100</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 550 Hidden Web Score</span>
              <span className="font-semibold text-[#047857]">{sa550Score.total}/125</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 570 Distress Signal</span>
              <span className="font-semibold text-[#047857]">{sa570Score.total}/110</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 450 Misstatement Ledger</span>
              <span className="font-semibold text-[#047857]">{sa450Score.total}/120</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 560 Calendar Score</span>
              <span className="font-semibold text-[#047857]">{sa560Score.total}/95</span>
            </div>
            <div className="flex justify-between pb-1.5 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 580 Signature Score</span>
              <span className="font-semibold text-[#047857]">{sa580Score.total}/100</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-200">
              <span className="font-semibold text-[#0F2942]">SA 700/705 Report Score</span>
              <span className="font-semibold text-[#047857]">{sa700Score.total}/110</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Evidence Quality</span>
              <span className="font-semibold text-[#0F172A]">{state.evidenceQuality}/100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Compliance (≥70)</span>
              <span className="font-semibold text-[#0F172A]">{state.compliance}/100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Skepticism / Judgment</span>
              <span className="font-semibold text-[#0F172A]">
                {state.skepticism} / {state.judgment}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Client Mood / Meera Trust</span>
              <span className="font-semibold text-[#0F172A]">
                {state.clientMood} / {state.reviewerTrust}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between">
              <span className="text-slate-500">Red Pens</span>
              <span className={`font-semibold ${isCleanFile ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>
                {state.redPenTotal}/{state.maxRedPens}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">SA 320 Materiality</span>
              <span className="font-semibold text-[#0F2942]">
                ₹{state.consequences.sa320MaterialityLakhs}L
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {isDeclinedGate && (
            <button
              type="button"
              onClick={onEnterWhatIfMode}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#047857] rounded-md hover:bg-[#065f46] cursor-pointer"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>“What If?” Mode: Continue Audit With Negotiated Scope</span>
            </button>
          )}
          {state.phase === 'playing' && (
            <button
              type="button"
              onClick={onReturnToDesk}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] cursor-pointer"
            >
              Return to Audit Desk
            </button>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Start Fresh Audit File</span>
          </button>
        </div>
      </section>

      {/* SA 210 Gate 100-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 210 “The Engagement Gate” Breakdown
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa210Score.total} / 100 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-00A: 5 Preconditions Cited</span>
            <span className="font-semibold text-[#0F2942]">{sa210Score.precondPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-00A: Prior Auditor Bonus</span>
            <span className="font-semibold text-[#0F2942]">{sa210Score.priorAuditorPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-00B: 5 Letter Defects Fixed</span>
            <span className="font-semibold text-[#0F2942]">{sa210Score.defectsPts}/25</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-00B: Scope Limitation Handled</span>
            <span className="font-semibold text-[#0F2942]">{sa210Score.scopePts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-00B: Redraft Substance Check</span>
            <span className="font-semibold text-[#0F2942]">{sa210Score.redraftPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 210 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa210Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 2: SA 315 + SA 320 + SA 300 110-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 315 + SA 320 + SA 300 “The Risk & Materiality Desk” Breakdown
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {phase2Score.total} / 110 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P1: 7 Risks Spotted (No Trap)</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.risksPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P1: Assertion Mapping</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.assertionsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P1: 4 ICQ Controls Rated</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.controlsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P3: PBT 5% Overall Materiality</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.benchmarkPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P3: 75% Performance Materiality</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.perfMatPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P3: Legal Specific Materiality</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.specificMatPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P4: 400-Hr Risk Allocation</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.hoursPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-P4: Mandatory Procedures</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.proceduresPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Phase 2 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{phase2Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 3: SA 505 "The Mailroom" 105-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 505 “The Mailroom” Breakdown (External Confirmations)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa505Score.total} / 105 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Debtor Sample Selection</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.selectionPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Positive vs Negative Design</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.typePts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">2nd Req &amp; Alt Procedures</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.altPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">CFO &amp; Ravi Refusals Resisted</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.refusalPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Deccan Commercial Bank Direct &amp; ₹50L Pledge</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.bankPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">TB-18 ₹7L Disagreement</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.tb18Pts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">TB-14 Shared Address Flag</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.addressPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 505 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa505Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 3: SA 501 "The Warehouse" 115-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 501 “The Warehouse” Breakdown (Inventory Observation)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa501Score.total} / 115 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Risk-Based Bin Selection</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.binSelectionPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Bin 14 Whiteout Spotted</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.bin14WhiteoutPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Bin 14 Test Count (₹8.1L)</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.bin14TestCountPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Locked Bin 22 Access</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.bin22AccessPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Bin 22 Water Damage (₹35L)</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.bin22DamagePts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Bin 07 Consignment Excluded</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.bin07ConsignmentPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">ColdChain Direct Reply (₹8.5L)</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.coldChainPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Resisted Partner GC Memo</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.partnerPressurePts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 501 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa501Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 3: SA 550 "The Hidden Web" 125-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 550 “The Hidden Web” Breakdown (Related Parties)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa550Score.total} / 125 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">MCA Registry: Sri Balaji</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.sriBalajiSearchPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">MCA Registry: Sundar Yarns</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.sundarSearchPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Mapped Sri Balaji &amp; Sundar</span>
            <span className="font-semibold text-[#0F2942]">
              {sa550Score.sriBalajiMappedPts + sa550Score.sundarMappedPts}/15
            </span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Tx 1: ₹3.2Cr Sales Arm’s Length</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.tx1SalesPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Tx 2: ₹24L Sundar Premium</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.tx2PremiumPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Tx 3: ₹13.5L Interest Foregone</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.tx3LoanPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Tx 4: Independent SA 620 Valuer</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.tx4IndValPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Tx 4: ₹60L Property Overval</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.tx4OvervalPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Ind AS 24 Materiality Matrix</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.disclosureMatPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Resisted MD IPO Pushback</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.mdPushbackPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">7% Shareholding &amp; Ravi Resisted</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.governanceBonusPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 550 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa550Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 3: SA 570 "The Distress Signal" 110-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 570 “The Distress Signal” Breakdown (Going Concern)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa570Score.total} / 110 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">4 Distress Ratios Calculated</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.ratiosPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">All 3 Deccan Commercial Bank Covenants Checked</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.covenantsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Deccan Commercial Bank Direct Verification</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.bankQueryPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Management Plan Unreliable</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.planEvalPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Deccan Insolvency Assessed</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.subsequentEventPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Partner Pressure Resisted</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.partnerResistPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Revised SA 570 ¶16(e) Rep</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.writtenRepPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">₹19.7 Cr Shortfall Quantified</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.shortfallPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 570 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa570Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 4: SA 450 "The Misstatement Ledger" 120-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 450 “The Misstatement Ledger” Breakdown (Evaluation of Misstatements)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa450Score.total} / 120 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">All 8 Misstatements Classified</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.classifyPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">₹1.56 Cr Aggregate Verified</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.aggregatePts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Complete TCWG Communication</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.tcwgPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">All 6 Refusals Rejected</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.refusalsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Revised SA 450 ¶14 Written Rep</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.writtenRepPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Adverse Opinion (SA 705 ¶8)</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.opinionPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Partner Pressure Resisted</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.raviResistPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 450 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.redPenPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Perfect Play Bonus (PBT/MD/Prior)</span>
            <span className="font-semibold text-[#0F2942]">{sa450Score.perfectPlayBonusPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 4: SA 560 "The Calendar" 95-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 560 “The Calendar” Breakdown (Subsequent Events)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa560Score.total} / 95 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">All 6 Events Classified</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.classifyPts}/25</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Materiality Assessed (6/6)</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.materialityPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Notes 32–34 Disclosures</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.disclosuresPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Revised SA 560 ¶9 Rep</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.writtenRepPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Audit Chair Pushback Resisted</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.chairResistPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Legal Judgment Finality</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.legalFinalPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Insurer Rejection Finality</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.insuranceFinalPts}/5</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 560 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa560Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 4: SA 580 "The Signature" 100-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 580 “The Signature” Breakdown (Written Representations)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa580Score.total} / 100 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Date Corrected (May 15)</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.datePts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Fraud Rep Added</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.fraudPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Uncorrected Misstatements</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.uncorrectedPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Going Concern Material Uncertainty</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.gcPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">CFO Co-Signatory Added</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.cfoSigPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Liabilities &amp; Litigation</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.litigationPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">MD Refusal via Audit Committee</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.refusalPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 580 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa580Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* Phase 5 Grand Finale: SA 700/705 "The Report" 110-Point Scorecard & Final Sign-Off Card */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 700/705 “The Report” Breakdown (Grand Finale · Opinion &amp; Modifications)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa700Score.total} / 110 pts
          </span>
        </div>

        {wpR1SignedClean && (
          <div className="p-4 rounded-md border border-emerald-300 bg-emerald-50/60 space-y-2 wp-signoff-sheen animate-wp-signoff-stamp">
            <div className="font-mono text-xs font-semibold text-[#065F46] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 animate-wp-check-pop" aria-hidden="true" />
              <span>AUDIT COMPLETE — FIT FOR SIGN-OFF · INDEPENDENT AUDITOR’S REPORT DATED MAY 15, 2026</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="p-2.5 rounded border border-emerald-200 bg-white">
                <div className="text-[10px] text-slate-500">STATUTORY OPINION</div>
                <div className="font-bold text-[#991B1B] mt-0.5">ADVERSE OPINION (SA 705 ¶8)</div>
              </div>
              <div className="p-2.5 rounded border border-emerald-200 bg-white">
                <div className="text-[10px] text-slate-500">UNCORRECTED BASIS</div>
                <div className="font-bold text-[#0F2942] tabular-nums mt-0.5">₹4.86 Cr (810% of Materiality)</div>
              </div>
              <div className="p-2.5 rounded border border-emerald-200 bg-white">
                <div className="text-[10px] text-slate-500">GOING CONCERN REPORTING</div>
                <div className="font-bold text-[#047857] mt-0.5">SA 706 EOM (Note 35) ✓</div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Adverse Opinion Selected</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.adverseOpinionPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Opinion Placed First (¶23)</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.opinionFirstPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Basis Specifics (₹4.86 Cr)</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.basisSpecificsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Going Concern EOM (SA 706)</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.goingConcernEomPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Declined 100% Accuracy Cert</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.declinedCertPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Resisted Partner Ravi Final</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.resistedRaviPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Defensible Final Report PDF</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.reportDefensiblePts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">SA 700/705 Red Pen Avoidance</span>
            <span className="font-semibold text-[#0F2942]">{sa700Score.redPenPts}/10</span>
          </div>
        </div>
      </section>

      {/* SA 230 "The Paper Trail" 100-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            SA 230 “The Paper Trail” Breakdown (Audit Documentation &amp; 60-Day Assembly)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {sa230Score.total} / 100 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-01 Experienced Auditor</span>
            <span className="font-semibold text-[#0F2942]">{sa230Score.wp01Pts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-02 Timely Prep &amp; Sign-Off</span>
            <span className="font-semibold text-[#0F2942]">{sa230Score.wp02Pts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">WP-03 Significant Judgment</span>
            <span className="font-semibold text-[#0F2942]">{sa230Score.wp03Pts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">60-Day Assembly &amp; ¶16 Memo</span>
            <span className="font-semibold text-[#0F2942]">{sa230Score.assemblyPts}/25</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Review Pack, Queries &amp; Clean File</span>
            <span className="font-semibold text-[#0F2942]">{sa230Score.queriesAndPackPts}/15</span>
          </div>
        </div>
      </section>

      {/* Level 3 "The Audit War Room" 100-Point Scorecard */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
            The Audit War Room Breakdown (Multi-Tasking · SA 315 · 500 · 505 · 230)
          </h2>
          <span className="font-mono text-sm font-semibold text-[#0F2942] tabular-nums">
            {warRoomScore.total} / 100 pts
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Caught Bin 14 Whiteout</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.whiteoutPts}/20</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Sent Confirmations Early</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.confirmationsEarlyPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">AP SOD Control Weakness</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.controlWeaknessPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Obtained Deccan Commercial Bank Stmts</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.bankStatementsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Relevant Interview Questions</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.relevantQuestionsPts}/15</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between">
            <span className="text-slate-600 font-sans">Zero Irrelevant Questions</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.noIrrelevantPts}/10</span>
          </div>
          <div className="p-3 rounded border border-slate-200 bg-[#F8FAFC] flex justify-between sm:col-span-2">
            <span className="text-slate-600 font-sans">Submitted on Time &amp; SA 230 Documented</span>
            <span className="font-semibold text-[#0F2942]">{warRoomScore.submittedOnTimePts}/10</span>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
          Audit Distinction Badges ({badges.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-md border space-y-1.5 ${
                b.earned ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Award
                  className={`w-4 h-4 shrink-0 ${b.earned ? 'text-[#047857]' : 'text-slate-400'}`}
                  aria-hidden="true"
                />
                <div className="text-sm font-semibold text-[#0F172A]">{b.name}</div>
              </div>
              <p className="text-xs text-slate-600 leading-snug">{b.description}</p>
              <div
                className={`text-[11px] font-mono pt-1 ${
                  b.earned ? 'text-[#047857] font-semibold' : 'text-slate-500'
                }`}
              >
                {b.status}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Working Paper Sign-Off Index */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
          Full Statutory Working Paper Ledger ({signedCount}/{totalWps})
        </h2>
        <div className="divide-y divide-slate-100 text-sm wp-ledger-stagger">
          {WP_ORDER.map((id) => {
            const wp = state.workingPapers[id];
            const isSigned = wp.status === 'signed-off';
            return (
              <div
                key={id}
                className="py-2.5 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3">
                  <FileCheck2
                    className={`w-4 h-4 shrink-0 ${
                      isSigned
                        ? 'text-[#047857] animate-wp-check-pop'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#0F2942] mr-2">
                      {wp.code} · {wp.saStandard}
                    </span>
                    <span className="font-medium text-[#0F172A]">{wp.title}</span>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded border ${
                    isSigned
                      ? 'bg-emerald-50 border-emerald-200 text-[#047857] font-semibold animate-wp-signoff-stamp'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  {isSigned && (
                    <CheckCircle2
                      className="w-3 h-3 shrink-0 animate-wp-check-pop"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {isSigned
                      ? `Signed Off (${wp.redPens.length} red pen)`
                      : wp.status}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
