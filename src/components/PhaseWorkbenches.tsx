import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  FileCheck2,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  SA220_ROLES,
  SA220_STAFF,
  SA520_TRENDS,
  SA530_VOUCHERS,
  SA701_KAM_CANDIDATES,
} from '../data/engagementData';
import { DeskDocument, DeskGameState, QueryRecipient } from '../types/desk';

interface PhaseWorkbenchesProps {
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
  onFocusQueryBar: (presetRecipient?: QueryRecipient) => void;
}

export function PhaseWorkbenches({
  state,
  doc,
  onUpdateState,
  onGenerateDoc,
  onFocusQueryBar,
}: PhaseWorkbenchesProps) {

  // ==================== WP-00C: SA 220 TEAM PUZZLE ====================
  if (doc.wpId === 'WP-00C') {
    const s = state.sa220;
    const allCorrect = SA220_ROLES.every(
      (r) => s.assignments[r.id] === r.correctStaffId
    );
    return (
      <div className="space-y-4 text-xs">
        <div className="flex items-center gap-2 font-mono font-semibold text-[#0F2942]">
          <Users className="w-4 h-4" aria-hidden="true" />
          SA 220 TEAM ASSIGNMENT PUZZLE — MATCH COMPETENCE TO CLIENT RISK
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SA220_ROLES.map((role) => {
            const chosen = s.assignments[role.id] ?? '';
            const isRight = chosen === role.correctStaffId;
            const isTraineeTrap = chosen === 'staff-kabir';
            return (
              <div
                key={role.id}
                className={`p-3 rounded-md border space-y-2 ${
                  isTraineeTrap
                    ? 'border-red-300 bg-red-50/60'
                    : isRight
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="font-semibold text-[#0F172A]">{role.label}</div>
                <div className="text-[11px] text-slate-500">{role.riskNote}</div>
                <select
                  value={chosen}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa220: {
                        ...prev.sa220,
                        assignments: {
                          ...prev.sa220.assignments,
                          [role.id]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs"
                >
                  <option value="">Assign staff member...</option>
                  {SA220_STAFF.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} — {st.specialty} ({st.level})
                    </option>
                  ))}
                </select>
                {isTraineeTrap && (
                  <p className="text-[11px] text-[#B91C1C]">
                    SA 220 Warning: A 1st-year trainee cannot lead high-risk audit areas!
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!allCorrect}
          onClick={() => {
            onUpdateState((prev) => ({
              ...prev,
              sa220: { ...prev.sa220, scheduleGenerated: true },
            }));
            onGenerateDoc(
              {
                id: 'doc-wp00c-team-schedule',
                wpId: 'WP-00C',
                filename: 'Team_Assignment_Schedule_SA220.pdf',
                title: 'SA 220 Engagement Team Competence Matrix',
                fileType: 'schedule',
                arrivedDay: state.auditDay,
                summary:
                  'Arjun (Inventory), Priya (RPT), Rohan (IT), Engagement Partner Meera (EQCR) verified.',
                unread: true,
                attachmentRule: 'valid',
                evidenceTag: 'SA 220 Team ✓',
                isGenerated: true,
              },
              'Matched audit team specialists (Arjun, Priya, Rohan, Engagement Partner Meera) to Kaveri Spinning risk areas per SA 220.',
              'Team_Assignment_Schedule_SA220.pdf generated · Attach it to WP-00C.'
            );
          }}
          className={`px-4 py-2 font-semibold rounded ${
            allCorrect
              ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {s.scheduleGenerated
            ? '✓ Team_Assignment_Schedule_SA220.pdf Generated'
            : 'Lock Assignments & Generate SA 220 Schedule'}
        </button>
      </div>
    );
  }

  // (WP-P1, WP-P3, WP-P4 are handled by Phase2PlanningWorkbench.tsx)

  // ==================== WP-E3: SA 530 SAMPLING SIMULATOR ====================
  if (doc.wpId === 'WP-E3') {
    const s = state.sa530;
    const missingCount = SA530_VOUCHERS.filter(
      (v) => s.inspectedVouchers.includes(v.id) && !v.grnPresent
    ).length;
    const projectedLakhs = Math.round((missingCount / 50) * 2400); // 3/50 = 6% of ₹2,400L = ₹144L

    return (
      <div className="space-y-4 text-xs">
        <div className="font-mono font-semibold text-[#0F2942]">
          SA 530 AUDIT SAMPLING SIMULATOR — 2,400 PURCHASE VOUCHERS (₹24 CR)
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded border border-slate-200 bg-[#F8FAFC]">
          <div>
            <label className="block font-semibold mb-1">
              Sample Size (Population 2,400):{' '}
              <span className="font-mono text-[#0F2942]">{s.sampleSize}</span>
            </label>
            <input
              type="range"
              min={10}
              max={200}
              step={10}
              value={s.sampleSize}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa530: { ...prev.sa530, sampleSize: Number(e.target.value) },
                }))
              }
              className="w-full"
            />
          </div>
          <div>
            <div className="font-semibold mb-1">Selection Method</div>
            <div className="flex gap-1.5">
              {(['Random', 'Systematic', 'Haphazard'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() =>
                    onUpdateState((prev) => ({
                      ...prev,
                      sa530: { ...prev.sa530, selectionMethod: m },
                    }))
                  }
                  className={`px-2.5 py-1 rounded border cursor-pointer ${
                    s.selectionMethod === m
                      ? 'border-[#0F2942] bg-[#0F2942] text-white font-semibold'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500">
                <th className="py-2 px-2.5">Voucher</th>
                <th className="py-2 px-2.5">Vendor</th>
                <th className="py-2 px-2.5 text-right">Amount</th>
                <th className="py-2 px-2.5 text-right">GRN Inspection</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {SA530_VOUCHERS.map((v) => {
                const inspected = s.inspectedVouchers.includes(v.id);
                return (
                  <tr key={v.id}>
                    <td className="py-2 px-2.5 font-semibold text-[#0F2942]">{v.ref}</td>
                    <td className="py-2 px-2.5 font-sans text-[#0F172A]">{v.vendor}</td>
                    <td className="py-2 px-2.5 text-right">{v.amount}</td>
                    <td className="py-2 px-2.5 text-right">
                      {!inspected ? (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateState((prev) => ({
                              ...prev,
                              sa530: {
                                ...prev.sa530,
                                inspectedVouchers: [...prev.sa530.inspectedVouchers, v.id],
                              },
                            }))
                          }
                          className="px-2 py-0.5 rounded border border-[#0F2942] text-[#0F2942] hover:bg-[#0F2942] hover:text-white cursor-pointer"
                        >
                          Inspect GRN
                        </button>
                      ) : v.grnPresent ? (
                        <span className="text-[#047857] font-semibold">✓ GRN Matched</span>
                      ) : (
                        <span className="text-[#B91C1C] font-semibold">✗ MISSING GRN</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-3 rounded border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono">
            Deviations: <strong>{missingCount}/50 ({missingCount * 2}%)</strong> ·
            Projected Misstatement: <strong className="text-[#B91C1C]">₹{projectedLakhs}L</strong> vs SA 320 Materiality (<strong>₹{state.consequences.sa320MaterialityLakhs}L</strong>)
          </div>
          <button
            type="button"
            disabled={s.inspectedVouchers.length < 5 || !s.selectionMethod}
            onClick={() => {
              onUpdateState((prev) => ({
                ...prev,
                sa530: { ...prev.sa530, projectedLakhs, projectionSaved: true },
              }));
              onGenerateDoc(
                {
                  id: 'doc-wpe3-sampling-sched',
                  wpId: 'WP-E3',
                  filename: 'Sampling_Projection_Schedule_SA530.pdf',
                  title: `SA 530 Sampling Projection (Projected ₹${projectedLakhs}L > Materiality)`,
                  fileType: 'schedule',
                  arrivedDay: state.auditDay,
                  summary: `Sample ${s.sampleSize} (${s.selectionMethod}), 3 missing GRNs (6%), projected ₹${projectedLakhs}L.`,
                  unread: true,
                  attachmentRule: 'valid',
                  evidenceTag: 'SA 530 Projected ✓',
                  isGenerated: true,
                },
                `Tested purchase sample (${s.sampleSize}, ${s.selectionMethod}), detected 3 missing GRNs (6%), projected ₹${projectedLakhs}L > ₹${state.consequences.sa320MaterialityLakhs}L materiality.`,
                'Sampling_Projection_Schedule_SA530.pdf generated · Attach to WP-E3.'
              );
            }}
            className="px-3.5 py-1.5 font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
          >
            Project Misstatement & Save Schedule
          </button>
        </div>
      </div>
    );
  }

  // ==================== WP-E6: SA 520 ANALYTICAL PROCEDURES ====================
  if (doc.wpId === 'WP-E6') {
    const s = state.sa520;
    const toggle = (id: string) =>
      onUpdateState((prev) => {
        const exists = prev.sa520.flaggedAnomalies.includes(id);
        return {
          ...prev,
          sa520: {
            ...prev.sa520,
            flaggedAnomalies: exists
              ? prev.sa520.flaggedAnomalies.filter((x) => x !== id)
              : [...prev.sa520.flaggedAnomalies, id],
          },
        };
      });

    return (
      <div className="space-y-4 text-xs">
        <div className="font-mono font-semibold text-[#0F2942]">
          SA 520 SUBSTANTIVE ANALYTICAL PROCEDURES — FLAG UNEXPLAINED ANOMALIES
        </div>
        {!state.consequences.sa315MissedRevenueRisk ? (
          <div className="p-3 rounded border border-emerald-200 bg-emerald-50/60 text-[#065F46]">
            <strong>SA 315 Revenue Cut-off Procedure Active:</strong> Because you
            flagged the revenue recognition policy change in WP-P1, your
            cut-off test caught a <strong>₹15 lakh premature sales error</strong>{' '}
            before year-end!
          </div>
        ) : (
          <div className="p-3 rounded border border-red-300 bg-red-50/60 text-[#991B1B]">
            <strong>SA 315 Consequence Alert:</strong> You missed the revenue
            policy change risk in WP-P1 — no targeted cut-off test was scheduled,
            risking an uncaught ₹15L error in WP-C1!
          </div>
        )}
        <div className="space-y-2">
          {SA520_TRENDS.map((tr) => {
            const flagged = s.flaggedAnomalies.includes(tr.id);
            return (
              <button
                key={tr.id}
                type="button"
                onClick={() => toggle(tr.id)}
                className={`w-full text-left p-3 rounded border cursor-pointer ${
                  flagged
                    ? 'border-[#B45309] bg-amber-50/60'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex justify-between font-semibold text-[#0F172A]">
                  <span>{tr.metric}</span>
                  <span className="font-mono text-[11px] text-[#B45309]">
                    {flagged ? '⚑ Flagged for Substantive Check' : 'Click to Flag'}
                  </span>
                </div>
                <p className="text-slate-600 mt-0.5">{tr.detail}</p>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            onUpdateState((prev) => ({
              ...prev,
              sa520: { ...prev.sa520, explanationChecked: true, scheduleSaved: true },
            }));
            onGenerateDoc(
              {
                id: 'doc-wpe6-analytics-sched',
                wpId: 'WP-E6',
                filename: 'Analytical_Procedures_Schedule_SA520.pdf',
                title: 'SA 520 Substantive Analytical Review Schedule',
                fileType: 'schedule',
                arrivedDay: state.auditDay,
                summary: 'Corroborated receivables & gross margin spikes; lease rent verified.',
                unread: true,
                attachmentRule: 'valid',
                evidenceTag: 'SA 520 Analytics ✓',
                isGenerated: true,
              },
              'Performed SA 520 analytical procedures, flagged receivables (+80%) and gross margin (+8.4%) anomalies, and corroborated with substantive testing.',
              'Analytical_Procedures_Schedule_SA520.pdf generated · Attach to WP-E6.'
            );
          }}
          className="px-4 py-2 font-semibold rounded bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer"
        >
          Corroborate Flagged Anomalies & Generate Schedule
        </button>
      </div>
    );
  }

  // ==================== WP-R3: SA 706 EOM & SA 701 KAMs ====================
  if (doc.wpId === 'WP-R3') {
    const s = state.sa706;
    const toggleKam = (id: string) =>
      onUpdateState((prev) => {
        const exists = prev.sa706.selectedKams.includes(id);
        return {
          ...prev,
          sa706: {
            ...prev.sa706,
            selectedKams: exists
              ? prev.sa706.selectedKams.filter((x) => x !== id)
              : [...prev.sa706.selectedKams, id],
          },
        };
      });

    return (
      <div className="space-y-4 text-xs">
        <div className="p-3.5 rounded border border-slate-200 bg-[#F8FAFC] space-y-2.5">
          <div className="font-mono font-semibold text-[#0F2942]">
            SA 706 · EMPHASIS OF MATTER VS OTHER MATTER (GOING CONCERN NOTE 24)
          </div>
          {state.consequences.sa570ShortfallQuantified ? (
            <div className="p-2.5 rounded border border-emerald-200 bg-emerald-50/70 text-[#065F46]">
              <strong>SA 570 Quantification Carried Forward:</strong> Your EOM
              paragraph clearly quantifies the <strong>₹19.7 crore cash shortfall</strong>{' '}
              (₹4.7 Cr impaired Sri Balaji inflows + ₹15 Cr recallable Deccan Commercial Bank loan)
              and triple covenant breach!
            </div>
          ) : state.consequences.sa570MaterialUncertainty ? (
            <div className="p-2.5 rounded border border-amber-300 bg-amber-50/70 text-[#92400E]">
              <strong>SA 570 EOM Warning:</strong> You did not quantify the ₹19.7
              Cr cash shortfall in WP-E5 — Meera may flag a vague EOM paragraph!
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa706: { ...prev.sa706, paragraphType: 'eom' },
                }))
              }
              className={`px-3 py-1.5 rounded border font-semibold cursor-pointer ${
                s.paragraphType === 'eom'
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              Emphasis of Matter Paragraph (Disclosed in FS)
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa706: { ...prev.sa706, paragraphType: 'other-matter' },
                }))
              }
              className={`px-3 py-1.5 rounded border cursor-pointer ${
                s.paragraphType === 'other-matter'
                  ? 'border-red-500 bg-red-600 text-white font-semibold'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              Other Matter Paragraph
            </button>
          </div>
          <div className="space-y-1.5 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={s.referencesFsNote}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa706: { ...prev.sa706, referencesFsNote: e.target.checked },
                  }))
                }
              />
              <span>Explicitly reference Note 24 (Going Concern & April 20 Subsequent Event) in the Financial Statements.</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={s.statesNotModified}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    sa706: { ...prev.sa706, statesNotModified: e.target.checked },
                  }))
                }
              />
              <span>State clearly that “Our opinion is not modified in respect of this matter.” (SA 706 ¶9).</span>
            </label>
          </div>
        </div>

        <div className="p-3.5 rounded border border-slate-200 bg-white space-y-2.5">
          <div className="font-mono font-semibold text-[#0F2942]">
            SA 701 · KEY AUDIT MATTERS SELECTOR (LISTED ENTITY — SELECT SIGNIFICANT RISKS ONLY)
          </div>
          <div className="space-y-1.5">
            {SA701_KAM_CANDIDATES.map((k) => {
              const active = s.selectedKams.includes(k.id);
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => toggleKam(k.id)}
                  className={`w-full text-left px-3 py-2 rounded border flex justify-between cursor-pointer ${
                    active
                      ? 'border-[#0F2942] bg-[#0F2942]/5 font-semibold text-[#0F2942]'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span>{active ? '✓ ' : '+ '}{k.label}</span>
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={s.kamDescriptionsDone}
              onChange={(e) =>
                onUpdateState((prev) => ({
                  ...prev,
                  sa706: { ...prev.sa706, kamDescriptionsDone: e.target.checked },
                }))
              }
            />
            <span>Confirm each selected KAM states: (1) Why it is a KAM, (2) How we addressed it, and (3) Key audit observations.</span>
          </label>
        </div>
      </div>
    );
  }

  // Fallback for generated schedule previews
  if (doc.fileType === 'schedule') {
    return (
      <div className="p-4 rounded-md border border-emerald-200 bg-emerald-50/50 space-y-2 text-xs">
        <div className="flex items-center gap-2 font-mono font-semibold text-[#047857]">
          <FileCheck2 className="w-4 h-4" aria-hidden="true" />
          VERIFIED AUDIT SCHEDULE · {doc.evidenceTag ?? doc.wpId}
        </div>
        <p className="text-sm text-[#0F172A]">{doc.title}</p>
        <p className="text-slate-600">{doc.summary}</p>
        <p className="text-slate-500">
          Drag this file from the Inbox (or click “Attach to WP” above) into <strong>Evidence Obtained</strong>.
        </p>
      </div>
    );
  }

  return null;
}
