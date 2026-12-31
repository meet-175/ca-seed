import React from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, Clock, FileText } from 'lucide-react';
import type {
  CompanyLedger,
  ComplianceSummary,
  CorpAssignmentDefinition,
  CorpRole,
} from '../../types/corp/companyLedger';
import { formatDisplayDate } from './DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from './ScoringEngine';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';

interface CompanyDashboardProps {
  ledger: CompanyLedger;
  role: CorpRole;
  summary: ComplianceSummary;
  assignments: CorpAssignmentDefinition[];
  onStartAssignment: (assignment: CorpAssignmentDefinition) => void;
  onOpenLedger: () => void;
}

export const CompanyDashboard: React.FC<CompanyDashboardProps> = ({
  ledger,
  role,
  summary,
  assignments,
  onStartAssignment,
  onOpenLedger,
}) => {
  const isCM = role === 'CM';

  const completedForRole = assignments.filter((a) =>
    ledger.roleHistory.some((r) => r.assignmentId === a.id && r.role === role)
  ).length;

  return (
    <div className="space-y-8">
      {/* KPI strip (single elevation, clean hairline dividers) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 sm:p-5">
          <p className="text-xs text-slate-400">
            {isCM ? 'Pending Filings' : 'Board Progress'}
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
            {isCM
              ? summary.pendingFilings.length + summary.overdueFilings.length
              : `${completedForRole}/${assignments.length}`}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {isCM
              ? `${summary.filedFilings.length} filed on record`
              : 'Governance reviews logged'}
          </p>
        </div>

        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 sm:p-5">
          <p className="text-xs text-slate-400">Open Compliance Flags</p>
          <p
            className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${
              summary.criticalFlags.length > 0 ? 'text-red-400' : 'text-emerald-400'
            }`}
          >
            {summary.openFlags.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {summary.criticalFlags.length} critical / overdue
          </p>
        </div>

        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 sm:p-5">
          <p className="text-xs text-slate-400">Directors on Ledger</p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
            {summary.activeDirectorsCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {summary.disqualifiedDirectorsCount} removed / disqualified
          </p>
        </div>

        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 sm:p-5">
          <p className="text-xs text-slate-400">
            {isCM ? 'Penalty Exposure' : 'Upcoming Meetings'}
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
            {isCM
              ? `₹${summary.totalPenaltyExposure.toLocaleString('en-IN')}`
              : ledger.meetings.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {isCM
              ? `${summary.overdueFilings.length} overdue filing(s)`
              : `${ledger.meetings.filter((m) => m.status === 'Concluded').length} concluded`}
          </p>
        </div>
      </div>

      {/* Two-zone layout: assignments left (main), role briefing panel right */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-white">
                {assignments[0]?.department === 'Debentures, Deposits & Charges'
                  ? 'Department 3: Debentures, Deposits & Charges'
                  : assignments[0]?.department === 'Share Capital & Securities'
                    ? 'Department 2: Share Capital & Securities'
                    : 'Department 1: Incorporation'}
              </h2>
              <p className="text-xs text-slate-400">
                {assignments.length} assignments · Difficulty {CORP_DIFFICULTY_PROFILE.rating}/{CORP_DIFFICULTY_PROFILE.outOf} · {isCM ? 'Compliance Manager (Preparer)' : 'Board Member (Approver)'} · Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 and ≥ {PASS_RUBRIC_MIN}/20 per rubric
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#D4A448]">
              {completedForRole}/{assignments.length} complete
            </span>
          </div>

          <div className="divide-y divide-[#22314B] rounded-xl border border-[#22314B] bg-[#0F1829]">
            {assignments.map((assignment) => {
              const myRecord = ledger.roleHistory.find(
                (r) => r.assignmentId === assignment.id && r.role === role
              );
              const otherRole: CorpRole = role === 'CM' ? 'BM' : 'CM';
              const otherRecord = ledger.roleHistory.find(
                (r) => r.assignmentId === assignment.id && r.role === otherRole
              );
              const path = isCM ? assignment.cmPath : assignment.bmPath;

              return (
                <div
                  key={assignment.id}
                  className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      <span className="font-mono font-semibold text-[#D4A448]">
                        {assignment.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{assignment.estimatedMinutes} min</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {formatDisplayDate(assignment.eventDate)}
                      </span>
                      {myRecord && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-medium ${
                              myRecord.score.passed ? 'text-emerald-400' : 'text-red-400'
                            }`}
                          >
                            {myRecord.score.passed ? 'Passed' : 'Not Passed'} ({myRecord.score.total}/100)
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-base font-semibold text-white">
                      {assignment.title}
                    </h3>
                    <p className="text-sm text-slate-300">{path.instruction.subject}</p>

                    {otherRecord && (
                      <p className="text-xs text-[#7DD3FC]">
                        Cross-role handoff ({otherRole}): {otherRecord.crossRoleNote ?? otherRecord.summary}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartAssignment(assignment)}
                    className={`inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isCM
                        ? 'bg-[#D4A448] text-[#090F1D] hover:bg-[#E2B864]'
                        : 'bg-[#38BDF8] text-[#090F1D] hover:bg-[#7DD3FC]'
                    }`}
                  >
                    {myRecord ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replay {assignment.code}</span>
                      </>
                    ) : (
                      <>
                        <span>Open {assignment.code}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Role-Specific Side Briefing */}
        <aside className="space-y-5">
          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">
                {isCM ? 'ROC Filing Queue & Deadlines' : 'Board Agenda & Governance Risks'}
              </h3>
              <button
                type="button"
                onClick={onOpenLedger}
                className="text-xs font-medium text-[#D4A448] hover:underline whitespace-nowrap"
              >
                Inspect Ledger
              </button>
            </div>

            {isCM ? (
              <div className="space-y-3">
                {summary.upcomingDeadlines.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    All current incorporation deadlines are satisfied.
                  </p>
                ) : (
                  summary.upcomingDeadlines.slice(0, 5).map((dl) => (
                    <div key={dl.id} className="flex items-start justify-between gap-2 border-b border-[#1A263D] pb-2.5 text-xs last:border-b-0 last:pb-0">
                      <div className="min-w-0">
                        <p className="font-medium text-slate-200">{dl.label}</p>
                        <p className="font-mono tabular-nums text-slate-400">
                          Due {formatDisplayDate(dl.dueDate)}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 font-mono tabular-nums ${
                          dl.daysRemaining < 0
                            ? 'text-red-400'
                            : dl.daysRemaining <= 15
                              ? 'text-[#E7C878]'
                              : 'text-emerald-400'
                        }`}
                      >
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>{dl.daysRemaining}d</span>
                      </span>
                    </div>
                  ))
                )}

                <div className="border-t border-[#22314B] pt-3">
                  <p className="mb-1.5 text-xs font-medium text-slate-300">
                    Register Update Tasks
                  </p>
                  <p className="text-xs text-slate-400">
                    Members (MGT-1): {ledger.registers.members[0]?.status ?? 'Pending'} · Directors (Sec. 170):{' '}
                    {ledger.registers.directors[0]?.status ?? 'Pending'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div>
                  <p className="mb-1.5 font-medium text-slate-300">
                    Conflict-of-Interest Disclosures
                  </p>
                  {ledger.directors.flatMap((d) =>
                    d.interestDisclosures.map((int) => ({ director: d.name, ...int }))
                  ).length === 0 ? (
                    <p className="text-slate-400">No disclosures recorded.</p>
                  ) : (
                    <ul className="space-y-1.5 text-slate-300">
                      {ledger.directors.flatMap((d) =>
                        d.interestDisclosures.map((int) => (
                          <li key={int.id} className="border-b border-[#1A263D] pb-1.5 last:border-b-0">
                            <span className="font-medium text-white">{d.name}</span> — {int.entityName} ({int.natureOfInterest})
                          </li>
                        ))
                      )}
                    </ul>
                  )}
                </div>

                <div className="border-t border-[#22314B] pt-3">
                  <p className="mb-1.5 font-medium text-slate-300">
                    Active Risk &amp; CM Briefing Flags
                  </p>
                  {summary.openFlags.length === 0 ? (
                    <p className="text-emerald-400">No open governance flags.</p>
                  ) : (
                    <ul className="space-y-2">
                      {summary.openFlags.slice(0, 4).map((fl) => (
                        <li key={fl.id} className="flex items-start gap-2 text-slate-300">
                          <AlertTriangle
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              fl.severity === 'critical' || fl.overdueDays > 0
                                ? 'text-red-400'
                                : 'text-[#E7C878]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            <span className="font-medium text-white">{fl.title}</span> — {fl.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="border-t border-[#22314B] pt-3">
                  <p className="inline-flex items-center gap-1.5 text-slate-400">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Constitution Approved: MOA {ledger.constitution.moa.approvedByBoard ? 'Yes' : 'No'} · AOA{' '}
                      {ledger.constitution.aoa.approvedByBoard ? 'Yes' : 'No'}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
