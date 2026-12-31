import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  ComplianceFlagType,
  CorpRole,
  FilingRecord,
  LedgerMutation,
  OfferRecord,
} from '../../../types/corp/companyLedger';
import {
  CH3_13_CAPSTONE_SCENARIO,
  type CapstoneObjection,
  type CapstoneRouteId,
} from '../../../data/corp/ch3/ch3_13_capstone';
import { LAW_REFERENCES_CH3 } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { recomputePaidUpCapital } from '../../../utils/corp/ledgerHelpers';

interface Chapter3CapstoneProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
}

const STAGES = [
  { num: 1, label: 'Route' },
  { num: 2, label: 'Resolutions' },
  { num: 3, label: 'Offer Doc' },
  { num: 4, label: 'Filing' },
  { num: 5, label: 'Listing' },
  { num: 6, label: 'Ad (Sec. 30)' },
  { num: 7, label: 'Abridged' },
  { num: 8, label: 'Min Sub & 5%' },
  { num: 9, label: 'Allotment' },
  { num: 10, label: 'PAS-3 & Audit' },
] as const;

interface CH313ScoreBreakdown {
  routeDecision: number;
  documentCompleteness: number;
  filingSequence: number;
  allotmentGate: number;
  objectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const Chapter3Capstone: React.FC<Chapter3CapstoneProps> = ({
  ledger,
  role,
  onCommitMutations,
}) => {
  const sc = CH3_13_CAPSTONE_SCENARIO;
  const [stageIdx, setStageIdx] = useState(0);
  const [selectedRoute, setSelectedRoute] = useState<CapstoneRouteId>('public_offer_rhp');
  const [resChoiceId, setResChoiceId] = useState<string | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const [filingSeqChoiceId, setFilingSeqChoiceId] = useState<string | null>(null);
  const [listingChoiceId, setListingChoiceId] = useState<string | null>(null);
  const [adChoiceId, setAdChoiceId] = useState<string | null>(null);
  const [abridgedChoiceId, setAbridgedChoiceId] = useState<string | null>(null);
  const [minSubChoiceId, setMinSubChoiceId] = useState<string | null>(null);
  const [allotmentChoiceId, setAllotmentChoiceId] = useState<string | null>(null);
  const [pas3ChoiceId, setPas3ChoiceId] = useState<string | null>(null);
  const [objectionRulings, setObjectionRulings] = useState<Record<string, 'sustain' | 'overrule'>>({});
  const [score, setScore] = useState<CH313ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const verifyItems = useMemo(
    () => LAW_REFERENCES_CH3.filter((r) => r.status === 'VERIFY'),
    []
  );

  const relevantDocs = useMemo(
    () =>
      sc.offerDocumentChecklist.filter(
        (d) => d.requiredFor.includes('all') || d.requiredFor.includes(selectedRoute)
      ),
    [sc.offerDocumentChecklist, selectedRoute]
  );

  const toggleDoc = (id: string) => {
    if (score) return;
    setCheckedDocs((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const setRuling = (objId: string, ruling: 'sustain' | 'overrule') => {
    if (score) return;
    setObjectionRulings((prev) => ({ ...prev, [objId]: ruling }));
  };

  const renderObjectionCard = (obj: CapstoneObjection) => {
    const picked = objectionRulings[obj.id];
    const isCorrect = picked === obj.correctResponseId;
    return (
      <div
        key={obj.id}
        className="rounded-lg border border-red-500/40 bg-red-950/20 p-4 space-y-2.5"
      >
        <p className="font-mono text-[11px] uppercase tracking-wider text-red-300">
          Shadow Objection · {obj.speakerName} ({obj.speakerRole})
        </p>
        <p className="text-sm text-white">“{obj.text}”</p>
        <div className="flex flex-wrap gap-2">
          {(['sustain', 'overrule'] as const).map((r) => (
            <button
              key={r}
              type="button"
              disabled={Boolean(score)}
              onClick={() => setRuling(obj.id, r)}
              className={`min-h-[34px] rounded-lg border px-3 text-xs font-semibold ${
                picked === r
                  ? 'border-amber-400 bg-amber-400 text-[#090F1D]'
                  : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
              }`}
            >
              {r === 'sustain' ? 'Sustain (Legally Valid)' : 'Overrule (Non-Compliant)'}
            </button>
          ))}
        </div>
        {score && (
          <p className={`text-xs ${isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
            <strong>{obj.citation}: </strong>
            {obj.nuanceNote}
          </p>
        )}
      </div>
    );
  };

  const handleEvaluate = () => {
    // 1. Route decision (20) — all 3 routes are legal for a public company; RHP public offer scores full 20, PP/Rights score 16
    const routeDecision = selectedRoute === 'public_offer_rhp' ? 20 : 16;

    // 2. Document completeness (20) — required docs checklist + Sec. 30 ad + Sec. 33 abridged
    const docsHit = relevantDocs.filter((d) => checkedDocs.includes(d.id)).length;
    const docsPts = Math.round((docsHit / Math.max(1, relevantDocs.length)) * 12);
    const adOk = sc.advertisementCheckOptions.find((o) => o.id === adChoiceId)?.isCorrect;
    const abOk = sc.abridgedCheckOptions.find((o) => o.id === abridgedChoiceId)?.isCorrect;
    const documentCompleteness = docsPts + (adOk ? 4 : 0) + (abOk ? 4 : 0);

    // 3. Filing sequence (20) — resolution + filing sequence + listing permission
    const resOk = sc.resolutionCheck.optionsByRoute[selectedRoute].find(
      (o) => o.id === resChoiceId
    )?.isCorrect;
    const fsOk = sc.filingSequenceOptions.find((o) => o.id === filingSeqChoiceId)?.isCorrect;
    const lstOk = sc.listingCheckOptions.find((o) => o.id === listingChoiceId)?.isCorrect;
    const filingSequence = (resOk ? 6 : 0) + (fsOk ? 8 : 0) + (lstOk ? 6 : 0);

    // 4. Allotment gate (20) — min sub/5% + allotment + PAS-3
    const msOk = sc.minSubCheckOptions.find((o) => o.id === minSubChoiceId)?.isCorrect;
    const alOk = sc.allotmentCheckByRoute[selectedRoute].find(
      (o) => o.id === allotmentChoiceId
    )?.isCorrect;
    const p3Ok = sc.pas3CheckByRoute[selectedRoute].find(
      (o) => o.id === pas3ChoiceId
    )?.isCorrect;
    const allotmentGate = (msOk ? 8 : 0) + (alOk ? 6 : 0) + (p3Ok ? 6 : 0);

    // 5. Objection handling & consequences (20) — 5 objections × 4 pts
    const objHits = sc.objections.filter(
      (o) => objectionRulings[o.id] === o.correctResponseId
    ).length;
    const objectionHandling = objHits * 4;

    const total =
      routeDecision +
      documentCompleteness +
      filingSequence +
      allotmentGate +
      objectionHandling;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      routeDecision >= PASS_RUBRIC_MIN &&
      documentCompleteness >= PASS_RUBRIC_MIN &&
      filingSequence >= PASS_RUBRIC_MIN &&
      allotmentGate >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: CH313ScoreBreakdown = {
      routeDecision,
      documentCompleteness,
      filingSequence,
      allotmentGate,
      objectionHandling,
      total,
      passed,
      notes: {
        routeDecision:
          selectedRoute === 'public_offer_rhp'
            ? 'Public offer via RHP selected (optimal for ₹50 Cr).'
            : 'Legal alternative route selected.',
        documentCompleteness: `${docsHit}/${relevantDocs.length} docs · Ad ${adOk ? 'OK' : 'miss'} · Abridged ${abOk ? 'OK' : 'miss'}.`,
        filingSequence: `Res ${resOk ? 'OK' : 'miss'} · Seq ${fsOk ? 'OK' : 'miss'} · Listing ${lstOk ? 'OK' : 'miss'}.`,
        allotmentGate: `MinSub/5% ${msOk ? 'OK' : 'miss'} · Allot ${alOk ? 'OK' : 'miss'} · PAS-3 ${p3Ok ? 'OK' : 'miss'}.`,
        objectionHandling: `${objHits}/5 shadow objections ruled accurately.`,
      },
    };
    setScore(breakdown);

    if (!committed) {
      const isPublic = selectedRoute === 'public_offer_rhp';
      const isPP = selectedRoute === 'private_placement';
      const pas3Due = isPP ? sc.pas3PrivateDueDate : sc.pas3PublicDueDate;

      const offerRecord: OfferRecord = {
        id: `offer-${sc.id}-${selectedRoute}`,
        type: isPublic ? 'rhp' : isPP ? 'private_placement' : 'rights',
        securityKind: 'equity',
        entityType: 'Public',
        targetAmount: sc.targetAmount,
        investorCount: isPP ? 180 : 0,
        srPassed: Boolean(resOk),
        srDate: sc.srDate,
        mgt14DueDate: sc.mgt14DueDate,
        mgt14Filed: Boolean(fsOk),
        pas4Issued: isPP,
        pas5Maintained: isPP,
        separateAccount: true,
        separateAccountMisused: false,
        applicationMoneyUtilised: false,
        rhpFiledDate: isPublic ? sc.rhpFiledDate : undefined,
        rhpFiledThreeDaysBefore: isPublic,
        finalProspectusRequired: isPublic,
        variationsHighlighted: isPublic,
        listingPermission: Boolean(lstOk),
        listingPermissionDate: isPublic ? '2028-07-24' : undefined,
        advertisementCompliant: Boolean(adOk),
        abridgedProspectusAttached: Boolean(abOk),
        minimumSubscription: Math.round(sc.targetAmount * 0.9),
        subscriptionReceived: sc.targetAmount,
        applicationMoneyPct: 10,
        allotmentDate: sc.allotmentDate,
        pas3DueDate: pas3Due,
        pas3FiledDate: passed ? pas3Due : undefined,
        freshOfferAllowed: passed,
        status: passed ? 'allotted' : 'flagged',
        scenarioId: sc.id,
        notes: `Capstone ₹50 Cr Raise via ${selectedRoute}. Score: ${total}/100.`,
      };

      const newFilings: FilingRecord[] = [
        {
          id: `filing-${sc.id}-mgt14`,
          form: 'MGT-14',
          purpose: 'Special Resolution for ₹50 Cr capital raise (Capstone)',
          eventDate: sc.srDate,
          dueDate: sc.mgt14DueDate,
          filedDate: fsOk ? sc.srDate : undefined,
          status: fsOk ? 'filed' : 'pending',
          penalty: 0,
          linkedAssignment: sc.id,
        },
        {
          id: `filing-${sc.id}-prospectus`,
          form: isPP ? 'PAS-4' : 'Prospectus (Sec. 26/32)',
          purpose: isPP
            ? 'Form PAS-4 offer-cum-application letter (180 investors)'
            : 'RHP & Final Prospectus ROC filing (Sec. 26/32)',
          eventDate: sc.rhpFiledDate,
          dueDate: sc.offerOpenDate,
          filedDate: fsOk ? sc.rhpFiledDate : undefined,
          status: fsOk ? 'filed' : 'pending',
          penalty: 0,
          linkedAssignment: sc.id,
        },
        {
          id: `filing-${sc.id}-pas3`,
          form: 'PAS-3',
          purpose: `Return of Allotment — ₹50 Cr raise (${isPP ? '15d Sec. 42(8)' : '30d Sec. 39(4)'})`,
          eventDate: sc.allotmentDate,
          dueDate: pas3Due,
          filedDate: p3Ok ? pas3Due : undefined,
          status: p3Ok ? 'filed' : 'pending',
          penalty: 0,
          linkedAssignment: sc.id,
        },
      ];

      // Ensure PAS-4 is also explicitly logged on private placement / reference record if requested
      if (!isPP) {
        newFilings.push({
          id: `filing-${sc.id}-pas4-na`,
          form: 'PAS-4',
          purpose: 'Not applicable (public/rights route selected over private placement)',
          eventDate: sc.boardMeetingDate,
          dueDate: sc.offerOpenDate,
          status: 'not_applicable',
          penalty: 0,
          linkedAssignment: sc.id,
        });
      }

      const flagsToAdd: ComplianceFlagType[] = [];
      sc.objections.forEach((o) => {
        if (objectionRulings[o.id] !== o.correctResponseId) {
          flagsToAdd.push(o.defectFlagOnMiss);
        }
      });

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: sc.id,
          action: 'CH3.13 Capstone: The ₹50 Crore Raise',
          detail: `${sc.code} ${passed ? 'passed' : 'failed'} (${total}/100) via ${selectedRoute}. Committed offer, shares (on pass), filings & flags.`,
          patch: (curr) => {
            const nextOffers = [
              ...(curr.capital.offers ?? []).filter((o) => o.scenarioId !== sc.id),
              offerRecord,
            ];
            const nextFilings = [
              ...curr.filings.filter((f) => f.linkedAssignment !== sc.id),
              ...newFilings,
            ];
            const shareClassName = 'Equity Shares (₹50 Cr Raise — CH3.13)';
            const hasShareEntry = curr.capital.shares.some((s) => s.className === shareClassName);
            const nextShares =
              passed && !hasShareEntry
                ? [
                    ...curr.capital.shares,
                    {
                      className: shareClassName,
                      faceValue: sc.faceValue,
                      authorizedShares: sc.newSharesCount,
                      issuedShares: sc.newSharesCount,
                    },
                  ]
                : curr.capital.shares;

            const nextFlags = [...curr.complianceFlags];
            flagsToAdd.forEach((ft) => {
              nextFlags.push({
                id: `flag-${sc.id}-${ft}-${Date.now()}`,
                type: ft,
                severity: 'high',
                source: role,
                title: `Capstone objection missed: ${ft}`,
                detail: 'Triggered by an incorrect objection ruling during CH3.13 Capstone.',
                overdueDays: 0,
                linkedAssignment: sc.id,
                resolved: false,
                createdAt: new Date().toISOString(),
              });
            });

            const nextState = recomputePaidUpCapital(
              {
                ...curr,
                capital: {
                  ...curr.capital,
                  offers: nextOffers,
                  shares: nextShares,
                },
                filings: nextFilings,
                complianceFlags: nextFlags,
              },
              sc.id
            );

            return {
              constitution: nextState.constitution,
              capital: nextState.capital,
              filings: nextState.filings,
              complianceFlags: nextState.complianceFlags,
              eventLog: nextState.eventLog,
            };
          },
        },
      ];
      onCommitMutations(mutations);
      setCommitted(true);
    }
  };

  const resetAll = () => {
    setStageIdx(0);
    setResChoiceId(null);
    setCheckedDocs([]);
    setFilingSeqChoiceId(null);
    setListingChoiceId(null);
    setAdChoiceId(null);
    setAbridgedChoiceId(null);
    setMinSubChoiceId(null);
    setAllotmentChoiceId(null);
    setPas3ChoiceId(null);
    setObjectionRulings({});
    setScore(null);
    setCommitted(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-yellow-300">
            Mode: Public Company Only · Capstone Integration (CH3.1–CH3.12)
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            {sc.code} — {sc.title}
          </h3>
          <p className="text-xs text-slate-400">
            {sc.companyName} · Target ₹50.00 Cr · Active route:{' '}
            <span className="font-mono text-yellow-200">{selectedRoute}</span>
            {' · '}Pass ≥ {PASS_TOTAL_THRESHOLD}/100 &amp; ≥ {PASS_RUBRIC_MIN}/20 per rubric
          </p>
        </div>
      </div>

      {/* 10-Stage Navigation */}
      <nav aria-label="CH3.13 Capstone stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-yellow-400 bg-yellow-400/15 text-yellow-200'
                : 'border-[#22314B] bg-[#0F1829] text-slate-300 hover:border-slate-500'
            }`}
          >
            <span className="font-mono tabular-nums">{st.num}.</span>
            <span>{st.label}</span>
          </button>
        ))}
      </nav>

      {/* Shadow Strip */}
      <div className="flex flex-wrap items-end justify-center gap-5 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-4">
        {sc.shadows.map((sh) => (
          <ShadowAttendee
            key={sh.id}
            attendee={sh}
            isTabled
            isResolved={Object.keys(objectionRulings).length === sc.objections.length}
            size={sh.stance === 'object' ? 'head' : 'side'}
          />
        ))}
      </div>

      <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-5">
        {stageIdx === 0 && (
          <div className="space-y-4">
            <div className="space-y-2 text-sm leading-relaxed text-slate-200 max-w-3xl">
              {sc.briefingSummary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {sc.routes.map((rt) => {
                const active = selectedRoute === rt.id;
                return (
                  <button
                    key={rt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setSelectedRoute(rt.id)}
                    className={`flex flex-col justify-between rounded-xl border p-4 text-left ${
                      active
                        ? 'border-yellow-400 bg-yellow-400/10'
                        : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] text-yellow-300">{rt.section}</p>
                      <h4 className="text-sm font-semibold text-white">{rt.title}</h4>
                      <p className="text-xs text-slate-300">{rt.summary}</p>
                      <p className="pt-1 font-mono text-[11px] text-slate-400">
                        Allot: {rt.allotmentWindow}
                      </p>
                      <p className="font-mono text-[11px] text-slate-400">
                        PAS-3: {rt.pas3Window}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            {renderObjectionCard(sc.objections[0])}
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">{sc.resolutionCheck.prompt}</h4>
            {sc.resolutionCheck.optionsByRoute[selectedRoute].map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setResChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  resChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && resChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}

        {stageIdx === 2 && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">
              Stage 3 · Verify Offer Document Completeness ({selectedRoute})
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {relevantDocs.map((doc) => {
                const active = checkedDocs.includes(doc.id);
                return (
                  <button
                    key={doc.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => toggleDoc(doc.id)}
                    className={`flex items-start justify-between gap-2 rounded-lg border p-3.5 text-left text-xs ${
                      active
                        ? 'border-yellow-400 bg-yellow-400/10 text-white'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <span>{doc.label}</span>
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        active ? 'border-yellow-400 bg-yellow-400 text-[#090F1D]' : 'border-slate-600'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
            {renderObjectionCard(sc.objections[3])}
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              Stage 4 · Confirm ROC / MGT-14 / PAS-4–5 / Prospectus Filing Sequence
            </h4>
            {sc.filingSequenceOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setFilingSeqChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  filingSeqChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && filingSeqChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}

        {stageIdx === 4 && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">
              Stage 5 · Listing Permission Gate (Sec. 40(1))
            </h4>
            {sc.listingCheckOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setListingChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  listingChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && listingChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
            {renderObjectionCard(sc.objections[1])}
          </div>
        )}

        {stageIdx === 5 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              Stage 6 · Prospectus Advertisement Check (Sec. 30)
            </h4>
            {sc.advertisementCheckOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setAdChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  adChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && adChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}

        {stageIdx === 6 && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">
              Stage 7 · Abridged Prospectus Attachment (Sec. 33)
            </h4>
            {sc.abridgedCheckOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setAbridgedChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  abridgedChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && abridgedChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
            {renderObjectionCard(sc.objections[4])}
          </div>
        )}

        {stageIdx === 7 && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">
              Stage 8 · Minimum Subscription, 5% Application Money &amp; Separate Bank A/c
            </h4>
            {sc.minSubCheckOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setMinSubChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  minSubChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && minSubChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
            {renderObjectionCard(sc.objections[2])}
          </div>
        )}

        {stageIdx === 8 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              Stage 9 · Allotment Gate ({formatDisplayDate(sc.allotmentDate)})
            </h4>
            {sc.allotmentCheckByRoute[selectedRoute].map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(score)}
                onClick={() => setAllotmentChoiceId(opt.id)}
                className={`w-full rounded-lg border p-4 text-left text-sm ${
                  allotmentChoiceId === opt.id
                    ? 'border-yellow-400 bg-yellow-400/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <p>{opt.label}</p>
                {score && allotmentChoiceId === opt.id && (
                  <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                    {opt.feedback}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}

        {stageIdx === 9 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white">
                Stage 10 · Form PAS-3 Filing Window ({selectedRoute})
              </h4>
              {sc.pas3CheckByRoute[selectedRoute].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setPas3ChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    pas3ChoiceId === opt.id
                      ? 'border-yellow-400 bg-yellow-400/10 text-white'
                      : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <p>{opt.label}</p>
                  {score && pas3ChoiceId === opt.id && (
                    <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                      {opt.feedback}
                    </p>
                  )}
                </button>
              ))}
            </div>

            {score && (
              <div className="rounded-xl border border-[#22314B] bg-[#090F1D] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {score.passed ? (
                      <Award className="h-7 w-7 text-yellow-400" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-6 w-6 text-red-400" aria-hidden="true" />
                    )}
                    <div>
                      <h5 className="text-lg font-semibold text-white">
                        {score.passed
                          ? 'Chapter III Capstone Passed — ₹50 Cr Raise Executed!'
                          : 'Capstone Incomplete — Review Flagged Defects'}
                      </h5>
                      <p className="text-xs text-slate-400">
                        Ledger updated: capital.offers[], capital.shares (on pass), filings[] (MGT-14, Prospectus/PAS-4, PAS-3) &amp; complianceFlags.
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-mono text-3xl font-semibold tabular-nums ${
                      score.passed ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {score.total}/100
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {(
                    [
                      ['Route Decision', score.routeDecision, score.notes.routeDecision],
                      ['Document Completeness', score.documentCompleteness, score.notes.documentCompleteness],
                      ['Filing Sequence', score.filingSequence, score.notes.filingSequence],
                      ['Allotment Gate', score.allotmentGate, score.notes.allotmentGate],
                      ['Objections (5)', score.objectionHandling, score.notes.objectionHandling],
                    ] as const
                  ).map(([label, val, note]) => (
                    <div
                      key={label}
                      className={`rounded-lg border p-3 ${
                        val >= PASS_RUBRIC_MIN
                          ? 'border-[#22314B] bg-[#0F1829]'
                          : 'border-red-500/60 bg-red-950/20'
                      }`}
                    >
                      <p className="text-[11px] text-slate-400">{label}</p>
                      <p
                        className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                          val >= PASS_RUBRIC_MIN ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {val}/20
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dynamic VERIFY Re-Audit Panel across CH3.1–CH3.12 */}
            <div className="rounded-xl border border-amber-500/40 bg-amber-950/15 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-200">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Chapter III VERIFY Re-Audit ({verifyItems.length} items pending bare-text confirmation)</span>
                </span>
              </div>
              <div className="grid gap-1.5 sm:grid-cols-2 text-[11px] text-amber-100/90">
                {verifyItems.map((ref) => (
                  <p key={ref.id} className="truncate" title={ref.sourceVerification}>
                    <span className="font-mono font-semibold text-amber-300">VERIFY</span> · {ref.citation}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStageIdx((v) => Math.max(0, v - 1))}
          disabled={stageIdx === 0}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#22314B] bg-[#0F1829] px-4 text-xs font-medium text-slate-200 hover:border-slate-500 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous Stage</span>
        </button>

        {stageIdx < 9 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-yellow-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-yellow-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-yellow-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-yellow-300"
          >
            <span>Submit CH3.13 Capstone &amp; Commit Ledger</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
          >
            <span>Retry Capstone</span>
          </button>
        )}
      </div>
    </div>
  );
};
