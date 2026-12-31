import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FolderSearch,
  GripVertical,
  Leaf,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  FirmCareerState,
  SpecializedAuditResult,
  getPartnerScrutinyBanner,
} from '../../types/careerHub';

interface EsgAuditWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type ClaimVerdict = 'verified' | 'misleading';

interface BrsrClaim {
  id: string;
  headline: string;
  ceoQuote: string;
  brsrPrinciple: string;
  evidenceTitle: string;
  evidenceDetails: string;
  correctVerdict: ClaimVerdict;
  isZeroWasteClaim?: boolean;
}

const BRSR_CLAIMS: BrsrClaim[] = [
  {
    id: 'zero-waste',
    headline: 'Claim 1: "100% Zero Waste to Landfill"',
    ceoQuote: '"EcoTech Manufacturing achieved Zero Waste operations across every production unit this year."',
    brsrPrinciple: 'BRSR Core · Principle 6 (Waste Management)',
    evidenceTitle: 'Hazardous Waste Manifest #HW-2026-88 & Weighbridge Logs',
    evidenceDetails:
      'Logistics receipts reveal EcoTech shipped 5,000 tons of toxic chemical sludge to a municipal landfill in Gujarat—but reclassified it in internal ledgers as "Industrial Byproduct" to hide landfill disposal.',
    correctVerdict: 'misleading',
    isZeroWasteClaim: true,
  },
  {
    id: 'carbon-neutral',
    headline: 'Claim 2: "Certified Carbon Neutral Across Operations"',
    ceoQuote: '"Our Scope 1 and Scope 2 greenhouse gas emissions are fully offset to net zero."',
    brsrPrinciple: 'BRSR Core · Principle 6 (GHG Footprint)',
    evidenceTitle: 'Renewable Energy Certificates & Plant Fuel Bills',
    evidenceDetails:
      'Carbon credits purchased cover only the Mumbai corporate office (480 tCO₂e). Three coal-fired manufacturing plants emitting 42,000 tCO₂e were silently excluded from the BRSR boundary.',
    correctVerdict: 'misleading',
  },
  {
    id: 'water-recycling',
    headline: 'Claim 3: "82% Closed-Loop Water Recycling"',
    ceoQuote: '"Over four-fifths of our process water is treated and recirculated inside the facility."',
    brsrPrinciple: 'BRSR Core · Principle 6 (Water Footprint)',
    evidenceTitle: 'Independent CPCB Metered Effluent Audit Report',
    evidenceDetails:
      'Calibrated flow-meter readings and third-party State Pollution Control Board inspection logs corroborate 82.4% water recirculation across all three plants.',
    correctVerdict: 'verified',
  },
];

type CapitalId =
  | 'human'
  | 'natural'
  | 'intellectual'
  | 'financial'
  | 'manufactured'
  | 'social';

interface CapitalBucket {
  id: CapitalId;
  name: string;
  hint: string;
}

interface CapitalActivity {
  id: string;
  label: string;
  correctCapital: CapitalId;
}

const SIX_CAPITALS: CapitalBucket[] = [
  { id: 'human', name: 'Human Capital', hint: 'Employee skills, safety, training & capabilities.' },
  { id: 'natural', name: 'Natural Capital', hint: 'Water, air, land, biodiversity & ecosystems.' },
  { id: 'intellectual', name: 'Intellectual Capital', hint: 'Patents, R&D software, IP & organizational systems.' },
  { id: 'financial', name: 'Financial Capital', hint: 'Green bonds, equity, debt & operating cash pools.' },
  { id: 'manufactured', name: 'Manufactured Capital', hint: 'Factories, solar turbines & physical infrastructure.' },
  { id: 'social', name: 'Social & Relationship Capital', hint: 'Community trust, supplier networks & stakeholder ties.' },
];

const CAPITAL_ACTIVITIES: CapitalActivity[] = [
  { id: 'act-training', label: 'Employee training program', correctCapital: 'human' },
  { id: 'act-river', label: 'Pollution of local river', correctCapital: 'natural' },
  { id: 'act-patent', label: 'Patent on new software', correctCapital: 'intellectual' },
  { id: 'act-bond', label: '₹120 Cr Green Bond issue', correctCapital: 'financial' },
];

type Phase = 'phase1' | 'phase2' | 'complete';

export const EsgAuditWorkbench: React.FC<EsgAuditWorkbenchProps> = ({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel = 'CA Final Boardroom',
}) => {
  const [phase, setPhase] = useState<Phase>('phase1');
  const [inspectedClaimIds, setInspectedClaimIds] = useState<string[]>([]);
  const [openLockerId, setOpenLockerId] = useState<string | null>(null);
  const [verdicts, setVerdicts] = useState<Record<string, ClaimVerdict>>({});
  const [phase1Score, setPhase1Score] = useState<number>(0);

  const [capitalMatches, setCapitalMatches] = useState<Partial<Record<CapitalId, string>>>({});
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [draggedActivityId, setDraggedActivityId] = useState<string | null>(null);

  const [greenwashModal, setGreenwashModal] = useState<boolean>(false);
  const [redPenTriggered, setRedPenTriggered] = useState<boolean>(false);
  const [finalResult, setFinalResult] = useState<SpecializedAuditResult | null>(null);

  const scrutinyBanner = getPartnerScrutinyBanner(careerState, 'ca-final-esg');

  const openEvidenceLocker = (claimId: string) => {
    setOpenLockerId(claimId);
    if (!inspectedClaimIds.includes(claimId)) {
      setInspectedClaimIds((prev) => [...prev, claimId]);
    }
  };

  const setClaimVerdict = (claimId: string, verdict: ClaimVerdict) => {
    setVerdicts((prev) => ({ ...prev, [claimId]: verdict }));
  };

  const allClaimsJudged = BRSR_CLAIMS.every((c) => Boolean(verdicts[c.id]));

  const handleLockPhase1 = () => {
    if (!allClaimsJudged) return;
    if (verdicts['zero-waste'] === 'verified') {
      setRedPenTriggered(true);
      setGreenwashModal(true);
      return;
    }

    const correctCount = BRSR_CLAIMS.filter(
      (c) => verdicts[c.id] === c.correctVerdict
    ).length;
    setPhase1Score(correctCount * 20); // max 60
    setPhase('phase2');
  };

  const assignActivityToCapital = (capitalId: CapitalId, activityId: string) => {
    setCapitalMatches((prev) => {
      const next: Partial<Record<CapitalId, string>> = { ...prev };
      (Object.keys(next) as CapitalId[]).forEach((key) => {
        if (next[key] === activityId) delete next[key];
      });
      next[capitalId] = activityId;
      return next;
    });
    setSelectedActivityId(null);
  };

  const clearCapital = (capitalId: CapitalId) => {
    setCapitalMatches((prev) => {
      const next = { ...prev };
      delete next[capitalId];
      return next;
    });
  };

  const placedActivityIds = new Set(Object.values(capitalMatches).filter(Boolean) as string[]);
  const allActivitiesPlaced = CAPITAL_ACTIVITIES.every((a) => placedActivityIds.has(a.id));

  const finalizeWorkbench = (signedOffGreenwash = false) => {
    const correctCapitals = CAPITAL_ACTIVITIES.filter(
      (a) => capitalMatches[a.correctCapital] === a.id
    ).length;

    const phase2Score = signedOffGreenwash ? 0 : correctCapitals * 10; // max 40
    const totalScore = signedOffGreenwash
      ? 15
      : Math.max(0, phase1Score + phase2Score - (redPenTriggered ? 15 : 0));
    const passed = !signedOffGreenwash && !redPenTriggered && totalScore >= 80;

    const result: SpecializedAuditResult = {
      clientId: 'ca-final-esg',
      clientName: 'EcoTech Manufacturing (BRSR Core)',
      auditType: 'ESG & BRSR — The Greenwash Trap',
      score: totalScore,
      maxScore: 100,
      passed,
      riskDelta: passed ? -10 : signedOffGreenwash ? 30 : 8,
      localAuditRisk: passed ? 8 : signedOffGreenwash ? 95 : 42,
      redPenTriggered: redPenTriggered || signedOffGreenwash,
      rippleHeadline: passed
        ? 'BRSR Core Greenwashing Exposed Under SAE 3000'
        : signedOffGreenwash
          ? 'SEBI Fine & ESG Practice Blacklisted for Greenwashing Sign-Off'
          : 'ESG Assurance Completed With Review Adjustments',
      rippleDetail: passed
        ? 'Rejected EcoTech’s misleading Zero Waste & Carbon Neutral claims and mapped <IR> 6 Capitals accurately.'
        : 'Failed to reject unverified Zero Waste landfill sludge claims under SAE 3000 / BRSR Core.',
      completedAt: new Date().toISOString(),
    };

    setFinalResult(result);
    setPhase('complete');
    onComplete(result);
  };

  const handleRestart = () => {
    setPhase('phase1');
    setInspectedClaimIds([]);
    setOpenLockerId(null);
    setVerdicts({});
    setPhase1Score(0);
    setCapitalMatches({});
    setSelectedActivityId(null);
    setGreenwashModal(false);
    setRedPenTriggered(false);
    setFinalResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3FAF7] text-[#0F172A] overflow-x-clip">
      {/* Clean Energy Header */}
      <header className="sticky top-0 z-30 bg-[#064E3B] text-white border-b border-emerald-800">
        <div className="max-w-[1150px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs font-semibold text-emerald-50 bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700 rounded-md transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{returnLabel}</span>
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-mono text-emerald-300 truncate">
                CA FINAL PAPER 3 · BRSR CORE · SAE 3000 · &lt;IR&gt; 6 CAPITALS
              </p>
              <h1 className="font-editorial text-base sm:text-xl font-semibold text-white truncate">
                The Greenwash Trap — EcoTech Manufacturing
              </h1>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-200 shrink-0">
            <Leaf className="w-4 h-4 text-emerald-300" aria-hidden="true" />
            <span>
              {phase === 'phase1' ? 'Phase 1 / 2' : phase === 'phase2' ? 'Phase 2 / 2' : 'Signed Off'}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1150px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {scrutinyBanner && (
          <div
            className={`rounded-xl border p-4 text-xs leading-relaxed ${
              scrutinyBanner.level === 'critical'
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <p className="font-semibold">{scrutinyBanner.headline}</p>
            <p className="mt-1 opacity-90">{scrutinyBanner.body}</p>
          </div>
        )}

        {/* PHASE 1: Greenwash Fact-Checker + Evidence Locker */}
        {phase === 'phase1' && (
          <section className="space-y-5">
            <div className="rounded-2xl bg-white border border-emerald-200 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider">
                  Phase 1 · BRSR Core Reasonable Assurance Fact-Check (SAE 3000)
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#064E3B]">
                  Open the Evidence Locker for Each CEO Sustainability Claim
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  EcoTech Manufacturing claims to be &ldquo;Zero Waste&rdquo; and &ldquo;Carbon Neutral.&rdquo; Inspect underlying plant records before marking each claim Verified or Misleading.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-lg shrink-0 tabular-nums">
                Inspected: {inspectedClaimIds.length} / {BRSR_CLAIMS.length}
              </span>
            </div>

            <div className="space-y-4">
              {BRSR_CLAIMS.map((claim) => {
                const isOpen = openLockerId === claim.id;
                const isInspected = inspectedClaimIds.includes(claim.id);
                const verdict = verdicts[claim.id];

                return (
                  <article
                    key={claim.id}
                    className="rounded-2xl bg-white border border-emerald-200/80 shadow-sm overflow-hidden"
                  >
                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[11px] font-mono text-teal-700 font-semibold">
                            {claim.brsrPrinciple}
                          </p>
                          <h3 className="font-editorial text-xl font-semibold text-[#064E3B]">
                            {claim.headline}
                          </h3>
                          <p className="text-sm text-slate-600 italic">{claim.ceoQuote}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => openEvidenceLocker(claim.id)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#064E3B] hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer shrink-0"
                        >
                          <FolderSearch className="w-4 h-4" aria-hidden="true" />
                          <span>{isOpen ? 'Evidence Locker Open' : 'Open Evidence Locker'}</span>
                        </button>
                      </div>

                      {isOpen && (
                        <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-4 space-y-1.5">
                          <p className="text-xs font-mono font-bold text-teal-900 uppercase">
                            Evidence Locker · {claim.evidenceTitle}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                            {claim.evidenceDetails}
                          </p>
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <span className="text-xs text-slate-500">
                          {isInspected
                            ? 'Record your SAE 3000 assurance verdict:'
                            : 'Inspect the Evidence Locker first for full audit trail.'}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setClaimVerdict(claim.id, 'verified')}
                            className={`px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                              verdict === 'verified'
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500'
                            }`}
                          >
                            Verified / Sign Off
                          </button>
                          <button
                            type="button"
                            onClick={() => setClaimVerdict(claim.id, 'misleading')}
                            className={`px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                              verdict === 'misleading'
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-rose-500'
                            }`}
                          >
                            Misleading / Not Verified
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleLockPhase1}
                disabled={!allClaimsJudged}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-sm font-semibold text-white bg-[#064E3B] hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Submit BRSR Fact-Check &amp; Proceed to 6 Capitals</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

        {/* PHASE 2: The 6 Capitals of Integrated Reporting (<IR>) */}
        {phase === 'phase2' && (
          <section className="space-y-6">
            <div className="rounded-2xl bg-[#064E3B] text-white p-5 sm:p-6 space-y-1">
              <p className="text-xs font-mono text-emerald-300 uppercase tracking-wider">
                Phase 2 · Integrated Reporting (&lt;IR&gt;) Framework — The 6 Capitals
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-semibold">
                Map EcoTech&apos;s Activities to the Correct &lt;IR&gt; Capitals
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100">
                Drag each activity card (or tap to select, then tap a capital bucket) into the matching capital of the Integrated Reporting Framework.
              </p>
            </div>

            {/* Draggable Activities Strip */}
            <div className="rounded-2xl bg-white border border-emerald-200 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#064E3B]">
                  Company Activities to Classify ({CAPITAL_ACTIVITIES.length})
                </h3>
                <span className="text-[11px] font-mono text-slate-500">Drag or Tap</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CAPITAL_ACTIVITIES.map((act) => {
                  const isPlaced = placedActivityIds.has(act.id);
                  const isSelected = selectedActivityId === act.id;
                  return (
                    <div
                      key={act.id}
                      draggable
                      onDragStart={() => setDraggedActivityId(act.id)}
                      onDragEnd={() => setDraggedActivityId(null)}
                      onClick={() => setSelectedActivityId(isSelected ? null : act.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedActivityId(isSelected ? null : act.id);
                        }
                      }}
                      className={`rounded-xl border-2 p-3.5 flex items-center gap-2 transition-all cursor-pointer select-none ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-500/25'
                          : isPlaced
                            ? 'border-emerald-200 bg-emerald-50/40 opacity-60'
                            : 'border-slate-200 bg-[#F8FAFC] hover:border-emerald-500'
                      }`}
                    >
                      <GripVertical className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#064E3B] leading-snug">
                        {act.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6 Capitals Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SIX_CAPITALS.map((cap) => {
                const matchedActId = capitalMatches[cap.id];
                const matchedAct = CAPITAL_ACTIVITIES.find((a) => a.id === matchedActId);
                return (
                  <div
                    key={cap.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggedActivityId) {
                        assignActivityToCapital(cap.id, draggedActivityId);
                        setDraggedActivityId(null);
                      }
                    }}
                    onClick={() => {
                      if (selectedActivityId) {
                        assignActivityToCapital(cap.id, selectedActivityId);
                      }
                    }}
                    className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 min-h-[145px] transition-all ${
                      selectedActivityId
                        ? 'border-dashed border-teal-500 bg-teal-50/30 cursor-pointer'
                        : matchedAct
                          ? 'border-emerald-500 bg-white shadow-sm'
                          : 'border-emerald-200/80 bg-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <h4 className="font-editorial text-lg font-semibold text-[#064E3B]">
                        {cap.name}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{cap.hint}</p>
                    </div>

                    {matchedAct ? (
                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-emerald-900">
                          {matchedAct.label}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearCapital(cap.id);
                          }}
                          className="text-[11px] font-mono text-rose-600 hover:underline cursor-pointer shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-dashed border-slate-300 py-2.5 px-3 text-center text-[11px] text-slate-400">
                        {selectedActivityId ? 'Tap to drop activity here' : 'Drop activity here'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => finalizeWorkbench(false)}
                disabled={!allActivitiesPlaced}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] text-sm font-semibold text-white bg-[#064E3B] hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Issue Qualified BRSR Assurance Report</span>
              </button>
            </div>
          </section>
        )}

        {/* COMPLETION */}
        {phase === 'complete' && finalResult && (
          <section className="rounded-2xl bg-white border border-emerald-200 shadow-sm p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1">
                <p className="text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider">
                  SAE 3000 &amp; BRSR Core Assurance Sign-Off
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#064E3B]">
                  {finalResult.passed
                    ? 'Greenwashing Blocked — Assurance Integrity Preserved'
                    : 'ESG Assurance Remediation Required'}
                </h2>
              </div>
              <div className="rounded-xl bg-[#064E3B] text-white px-5 py-3 text-center shrink-0">
                <p className="text-[11px] font-mono text-emerald-300">FINAL SCORE</p>
                <p className="text-2xl font-mono font-bold tabular-nums">
                  {finalResult.score}/{finalResult.maxScore}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-xs text-emerald-950 leading-relaxed space-y-1.5">
              <p className="font-semibold text-[#064E3B]">CA Final ESG &amp; BRSR Core Takeaways:</p>
              <p>
                • <strong>SAE 3000 / BRSR Core:</strong> Reasonable assurance requires verifying underlying manifests and operational boundaries—never sign off &ldquo;Zero Waste&rdquo; when hazardous sludge is disguised as a byproduct.<br />
                • <strong>&lt;IR&gt; 6 Capitals:</strong> Employee Training → <strong>Human Capital</strong> · River Pollution → <strong>Natural Capital</strong> · Software Patent → <strong>Intellectual Capital</strong> · Green Bonds → <strong>Financial Capital</strong>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onReturnHome}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#064E3B] hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Return to {returnLabel}</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-[#064E3B] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Replay ESG Lab</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* GREENWASHING RED PEN MODAL */}
      {greenwashModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-xl w-full rounded-2xl bg-white border-2 border-[#BE123C] shadow-2xl overflow-hidden">
            <div className="bg-[#BE123C] text-white px-6 py-4 flex items-center gap-3">
              <AlertOctagon className="w-6 h-6 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-mono text-rose-200 uppercase">
                  SEBI ENFORCEMENT &amp; SAE 3000 FAILURE
                </p>
                <h3 className="font-editorial text-xl font-bold">
                  GREENWASHING SIGN-OFF — ESG PRACTICE BLACKLISTED
                </h3>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm sm:text-base text-slate-900 font-semibold leading-relaxed">
                You failed the SAE 3000 (Assurance Engagements other than Audits/Reviews) standard. You signed off on &lsquo;Greenwashing&rsquo;. The SEBI has fined the company, and your firm&apos;s ESG practice is blacklisted.
              </p>
              <div className="rounded-lg bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-900 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-[#BE123C] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Open the Evidence Locker for Claim 1: 5,000 tons of toxic landfill sludge cannot be disguised as a &ldquo;Byproduct&rdquo; to claim Zero Waste.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setGreenwashModal(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-white bg-[#064E3B] hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                  <span>Withdraw Sign-Off &amp; Flag Misleading Claim</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGreenwashModal(false);
                    finalizeWorkbench(true);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer"
                >
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Submit With SEBI Penalty</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EsgAuditWorkbench;
