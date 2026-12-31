import React, { useState } from 'react';
import type { CompanyLedger } from '../../types/corp/companyLedger';
import { LAW_REFERENCES } from '../../data/corp/lawReferences';
import { LAW_REFERENCES_D2 } from '../../data/corp/lawReferences.d2';
import { LAW_REFERENCES_D3 } from '../../data/corp/lawReferences.d3';
import { LAW_REFERENCES_D4 } from '../../data/corp/lawReferences.d4';
import { formatDisplayDate } from './DeadlineEngine';
import type { LedgerDiffBatch } from './ledgerDiff';

type InspectorTab = 'overview' | 'changes' | 'directors' | 'filings' | 'registers' | 'meetings' | 'laws';

interface LedgerInspectorProps {
  ledger: CompanyLedger;
  recentDiffs?: LedgerDiffBatch[];
  onClose?: () => void;
}

const TABS: { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Identity & Constitution' },
  { id: 'changes', label: 'What Changed' },
  { id: 'directors', label: 'Directors & KMP' },
  { id: 'filings', label: 'Filings & Flags' },
  { id: 'registers', label: 'Registers' },
  { id: 'meetings', label: 'Meetings & Log' },
  { id: 'laws', label: 'Law References' },
];

export const LedgerInspector: React.FC<LedgerInspectorProps> = ({ ledger, recentDiffs = [], onClose }) => {
  const [tab, setTab] = useState<InspectorTab>('overview');

  return (
    <div className="rounded-xl border border-[#22314B] bg-[#0F1829] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#22314B] px-5 py-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Live Company Ledger</h2>
          <p className="text-xs text-slate-400">
            Schema v{ledger.schemaVersion} · Shared between Compliance Manager and Board Member
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] rounded-lg border border-[#22314B] px-3 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
          >
            Back to Dashboard
          </button>
        )}
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-[#22314B] bg-[#0B1322] px-4 py-2 no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[36px] rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              tab === t.id
                ? 'bg-[#D4A448]/15 text-[#E7C878]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6">
        {tab === 'changes' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#22314B] pb-3">
              <div>
                <h3 className="text-base font-semibold text-white">What Changed Because of You</h3>
                <p className="text-xs text-slate-400">
                  Explicit field-level ledger diffs captured automatically after every assignment completion or governance decision.
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400">{recentDiffs.length} recorded batch(es)</span>
            </div>

            {recentDiffs.length === 0 ? (
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-5 text-sm text-slate-400">
                No assignment diffs recorded in this ledger yet. Complete any assignment or meeting scenario to inspect exact before → after changes here.
              </div>
            ) : (
              <div className="space-y-4">
                {recentDiffs.map((batch) => (
                  <div key={batch.id} className="rounded-xl border border-[#22314B] bg-[#090F1D] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">{batch.headline}</p>
                        <p className="text-xs text-slate-400 font-mono">
                          Actor: {batch.actorRole}
                          {batch.assignmentId ? ` · Assignment: ${batch.assignmentId}` : ''} ·{' '}
                          {new Date(batch.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <span className="rounded border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[11px] text-[#7DD3FC]">
                        {batch.items.length} diff(s)
                      </span>
                    </div>
                    {batch.items.length > 0 && (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] text-left text-xs">
                          <thead>
                            <tr className="border-b border-[#22314B] text-slate-400">
                              <th className="py-1.5 pr-3 font-medium">Category</th>
                              <th className="py-1.5 pr-3 font-medium">Field / Record</th>
                              <th className="py-1.5 pr-3 font-medium">Before</th>
                              <th className="py-1.5 font-medium">After</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#1A263D]">
                            {batch.items.map((item, idx) => (
                              <tr key={`${batch.id}-${idx}`}>
                                <td className="py-2 pr-3 font-mono text-slate-400">{item.category}</td>
                                <td className="py-2 pr-3 text-slate-200">{item.label}</td>
                                <td className="py-2 pr-3 text-slate-400 line-through">{item.before}</td>
                                <td
                                  className={`py-2 font-medium ${
                                    item.impact === 'positive'
                                      ? 'text-emerald-400'
                                      : item.impact === 'negative'
                                        ? 'text-red-400'
                                        : 'text-[#E7C878]'
                                  }`}
                                >
                                  {item.after}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs text-slate-400">Company Name</p>
                <p className="mt-0.5 text-sm font-medium text-white">{ledger.identity.name}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">CIN</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-white">{ledger.identity.cin}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Status</p>
                <p
                  className={`mt-0.5 text-sm font-medium ${
                    ledger.identity.status === 'Active'
                      ? 'text-emerald-400'
                      : ledger.identity.status === 'pending_incorporation'
                        ? 'text-[#E7C878]'
                        : 'text-slate-300'
                  }`}
                >
                  {ledger.identity.status}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Incorporation Date</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                  {formatDisplayDate(ledger.identity.incorporationDate)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Authorized Capital</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                  ₹{ledger.constitution.authorizedCapital.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Paid-Up Capital</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                  ₹{ledger.constitution.paidUpCapital.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Free Reserves</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                  ₹{ledger.capital.reserves.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Securities Premium</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                  ₹{ledger.capital.premiumAccount.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">CRR / Revaluation Reserve</p>
                <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                  ₹{(ledger.capital.capitalRedemptionReserve ?? 0).toLocaleString('en-IN')} / ₹{(ledger.capital.revaluationReserve ?? 0).toLocaleString('en-IN')}
                </p>
              </div>
              {(ledger.capital.unsecuredPromoterLoan ?? 0) > 0 && (
                <div>
                  <p className="text-xs text-slate-400">Unsecured Promoter Loan</p>
                  <p className="mt-0.5 font-mono text-sm tabular-nums text-slate-200">
                    ₹{(ledger.capital.unsecuredPromoterLoan ?? 0).toLocaleString('en-IN')}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-[#22314B] pt-5">
              <h3 className="mb-3 text-sm font-semibold text-white">Constitution Snapshot</h3>
              <div className="grid gap-4 sm:grid-cols-2 text-sm">
                <div className="space-y-1.5 border-b border-[#1A263D] pb-4 sm:border-b-0 sm:pb-0">
                  <p className="text-xs text-slate-400">MOA (Form INC-33)</p>
                  <p className="text-slate-200">
                    Drafted: {ledger.constitution.moa.drafted ? 'Yes' : 'No'} · Board Approved:{' '}
                    {ledger.constitution.moa.approvedByBoard ? 'Yes' : 'Pending'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {ledger.constitution.moa.registeredOfficeClause}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-400">AOA (Form INC-34 · {ledger.constitution.aoa.tableAdopted})</p>
                  <p className="text-slate-200">
                    Drafted: {ledger.constitution.aoa.drafted ? 'Yes' : 'No'} · Sec. 2(68) Restrictions:{' '}
                    {ledger.constitution.aoa.privateCompanyRestrictions ? 'Present' : 'Pending'}
                  </p>
                  <p className="text-xs text-slate-400">
                    Board Approved: {ledger.constitution.aoa.approvedByBoard ? 'Yes' : 'Pending'}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#22314B] pt-5">
              <h3 className="mb-3 text-sm font-semibold text-white">Cap Table (Proposed / Subscribed)</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#22314B] text-xs text-slate-400">
                      <th className="py-2 pr-4 font-medium">Holder</th>
                      <th className="py-2 pr-4 font-medium">Class</th>
                      <th className="py-2 pr-4 text-right font-medium">Shares</th>
                      <th className="py-2 text-right font-medium">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A263D]">
                    {ledger.capital.capTable.map((row) => (
                      <tr key={row.holderName}>
                        <td className="py-2.5 pr-4 text-slate-200">{row.holderName}</td>
                        <td className="py-2.5 pr-4 text-slate-400">{row.shareClass}</td>
                        <td className="py-2.5 pr-4 text-right font-mono tabular-nums text-slate-200">
                          {row.sharesHeld.toLocaleString('en-IN')}
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-slate-200">
                          {row.amountPaid.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'directors' && (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#22314B] text-xs text-slate-400">
                    <th className="py-2 pr-4 font-medium">Name</th>
                    <th className="py-2 pr-4 font-medium">DIN</th>
                    <th className="py-2 pr-4 font-medium">Type</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 font-medium">Disclosures / Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A263D]">
                  {ledger.directors.map((d) => (
                    <tr key={d.id}>
                      <td className="py-3 pr-4 font-medium text-white">{d.name}</td>
                      <td className="py-3 pr-4 font-mono tabular-nums text-slate-300">{d.din}</td>
                      <td className="py-3 pr-4 text-slate-300">{d.appointmentType}</td>
                      <td
                        className={`py-3 pr-4 font-medium ${
                          d.status === 'Active'
                            ? 'text-emerald-400'
                            : d.status === 'Disqualified' || d.status === 'Removed'
                              ? 'text-red-400'
                              : 'text-[#E7C878]'
                        }`}
                      >
                        {d.status}
                      </td>
                      <td className="py-3 text-xs text-slate-400">
                        {d.disqualificationReason
                          ? d.disqualificationReason
                          : d.interestDisclosures.length > 0
                            ? d.interestDisclosures.map((i) => `${i.entityName} (${i.natureOfInterest})`).join('; ')
                            : 'No disclosures logged'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#22314B] pt-4">
              <h3 className="mb-2 text-sm font-semibold text-white">Key Managerial Personnel &amp; Auditor</h3>
              <p className="text-xs text-slate-400">
                Auditor: <span className="text-slate-200">{ledger.financials.auditor.name}</span> ({ledger.financials.auditor.appointmentStatus})
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-300">
                {ledger.kmp.map((k) => (
                  <li key={k.id}>
                    {k.role}: {k.name} · Status: {k.status}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === 'filings' && (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#22314B] text-xs text-slate-400">
                    <th className="py-2 pr-4 font-medium">Form</th>
                    <th className="py-2 pr-4 font-medium">Purpose</th>
                    <th className="py-2 pr-4 font-medium">Due Date</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 text-right font-medium">Penalty (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A263D]">
                  {ledger.filings.map((f) => (
                    <tr key={f.id}>
                      <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-white whitespace-nowrap">
                        {f.form}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-300">{f.purpose}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs tabular-nums text-slate-300 whitespace-nowrap">
                        {formatDisplayDate(f.dueDate)}
                      </td>
                      <td
                        className={`py-2.5 pr-4 text-xs font-medium capitalize ${
                          f.status === 'filed'
                            ? 'text-emerald-400'
                            : f.status === 'overdue' || f.status === 'rejected'
                              ? 'text-red-400'
                              : 'text-[#E7C878]'
                        }`}
                      >
                        {f.status}
                      </td>
                      <td className="py-2.5 text-right font-mono text-xs tabular-nums text-slate-300">
                        {f.penalty.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#22314B] pt-4">
              <h3 className="mb-3 text-sm font-semibold text-white">Compliance Flags</h3>
              {ledger.complianceFlags.length === 0 ? (
                <p className="text-sm text-slate-400">No compliance flags raised.</p>
              ) : (
                <div className="space-y-2.5">
                  {ledger.complianceFlags.map((fl) => (
                    <div
                      key={fl.id}
                      className="flex flex-wrap items-start justify-between gap-2 border-b border-[#1A263D] pb-2.5 text-sm last:border-b-0"
                    >
                      <div>
                        <p className={fl.resolved ? 'text-slate-400 line-through' : 'text-white font-medium'}>
                          {fl.title}
                        </p>
                        <p className="text-xs text-slate-400">{fl.detail}</p>
                      </div>
                      <span
                        className={`text-xs font-medium whitespace-nowrap ${
                          fl.resolved
                            ? 'text-emerald-400'
                            : fl.overdueDays > 0 || fl.severity === 'critical'
                              ? 'text-red-400'
                              : 'text-[#E7C878]'
                        }`}
                      >
                        {fl.resolved ? 'Resolved' : `${fl.severity.toUpperCase()}${fl.overdueDays > 0 ? ` · ${fl.overdueDays}d overdue` : ''}`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'registers' && (
          <div className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              {(
                [
                  ['Register of Members (MGT-1)', ledger.registers.members],
                  ['Register of Directors (Sec. 170)', ledger.registers.directors],
                  ['Register of Charges (CHG-7)', ledger.registers.charges],
                  ['Contracts / Arrangements (MBP-4)', ledger.registers.contracts],
                  ['Related Party Transactions', ledger.registers.rpts],
                ] as const
              ).map(([label, entries]) => (
                <div key={label} className="border-b border-[#1A263D] pb-4">
                  <h3 className="text-sm font-semibold text-white">{label}</h3>
                  {entries.length === 0 ? (
                    <p className="mt-1 text-xs text-slate-500">No entries recorded yet.</p>
                  ) : (
                    <ul className="mt-2 space-y-2 text-xs">
                      {entries.map((e) => (
                        <li key={e.id} className="text-slate-300">
                          <span className="font-medium text-white">{e.label}</span> ·{' '}
                          <span className="font-mono tabular-nums text-slate-400">{formatDisplayDate(e.date)}</span> ·{' '}
                          <span className={e.status === 'Current' ? 'text-emerald-400' : e.status === 'Flagged' ? 'text-red-400' : 'text-[#E7C878]'}>
                            {e.status}
                          </span>
                          <p className="mt-0.5 text-slate-400">{e.detail}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {((ledger.registers.chargeRecords?.length ?? 0) > 0 ||
              (ledger.capital.debentures?.length ?? 0) > 0 ||
              (ledger.registers.deposits?.length ?? 0) > 0) && (
              <div className="grid gap-5 border-t border-[#22314B] pt-5 sm:grid-cols-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">Structured Charge Records</h3>
                  {(ledger.registers.chargeRecords?.length ?? 0) === 0 ? (
                    <p className="mt-1 text-xs text-slate-500">None recorded.</p>
                  ) : (
                    <ul className="mt-2 space-y-2 text-xs">
                      {ledger.registers.chargeRecords?.map((c) => (
                        <li key={c.id} className="border-b border-[#1A263D] pb-2 text-slate-300 last:border-b-0">
                          <p className="font-medium text-white">{c.chargeHolder}</p>
                          <p className="font-mono tabular-nums text-slate-400">
                            ₹{c.amount.toLocaleString('en-IN')} · {c.status}
                          </p>
                          <p className="text-slate-400">
                            {c.type} · {[c.createdForm, c.modifiedForm, c.satisfiedForm].filter(Boolean).join(', ') || 'No form'}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">Debentures Issued</h3>
                  {(ledger.capital.debentures?.length ?? 0) === 0 ? (
                    <p className="mt-1 text-xs text-slate-500">None recorded.</p>
                  ) : (
                    <ul className="mt-2 space-y-2 text-xs">
                      {ledger.capital.debentures?.map((d) => (
                        <li key={d.id} className="border-b border-[#1A263D] pb-2 text-slate-300 last:border-b-0">
                          <p className="font-medium text-white">{d.series}</p>
                          <p className="font-mono tabular-nums text-slate-400">
                            ₹{d.amount.toLocaleString('en-IN')} @ {d.couponPct}% · {d.status}
                          </p>
                          <p className="text-slate-400">
                            DRR: ₹{d.drrAmount.toLocaleString('en-IN')} ({d.drrPct}%) · Trustee: {d.trustee}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">Member Deposits</h3>
                  {(ledger.registers.deposits?.length ?? 0) === 0 ? (
                    <p className="mt-1 text-xs text-slate-500">None recorded.</p>
                  ) : (
                    <ul className="mt-2 space-y-2 text-xs">
                      {ledger.registers.deposits?.map((dep) => (
                        <li key={dep.id} className="border-b border-[#1A263D] pb-2 text-slate-300 last:border-b-0">
                          <p className="font-medium text-white">{dep.depositor}</p>
                          <p className="font-mono tabular-nums text-slate-400">
                            ₹{dep.amount.toLocaleString('en-IN')} @ {dep.interestRatePct}% · {dep.status}
                          </p>
                          <p className="text-slate-400">
                            {dep.isMember ? 'Member' : 'Non-Member'} · Due {formatDisplayDate(dep.dueDate)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'meetings' && (
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-white">Meetings &amp; Resolutions</h3>
              {ledger.meetings.length === 0 ? (
                <p className="text-sm text-slate-400">No meetings recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {ledger.meetings.map((m) => (
                    <div key={m.id} className="border-b border-[#1A263D] pb-3 text-sm space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-medium text-white">{m.type}</span>
                        <span className="font-mono text-xs tabular-nums text-slate-400">
                          {formatDisplayDate(m.date)} · {m.status}
                          {m.rubricScore ? ` · ${m.rubricScore.total}/100` : ''}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">Agenda: {m.agenda.join(' · ')}</p>
                      {(m.noticeValid !== undefined || m.votingResult || m.withinWindow !== undefined || m.outsideRegisteredOffice !== undefined) && (
                        <p className="font-mono text-[11px] text-slate-300">
                          {m.noticeValid !== undefined
                            ? `Notice Valid: ${m.noticeValid ? 'Yes' : 'No'}`
                            : ''}
                          {m.noticeValid !== undefined && m.withinWindow !== undefined ? ' · ' : ''}
                          {m.withinWindow !== undefined
                            ? `Within Window: ${m.withinWindow ? 'Yes' : 'No'}`
                            : ''}
                          {m.outsideRegisteredOffice ? ' · Outside Reg. Office' : ''}
                          {(m.noticeValid !== undefined || m.withinWindow !== undefined || m.outsideRegisteredOffice) && m.votingResult ? ' · ' : ''}
                          {m.votingResult ? `Result: ${m.votingResult.toUpperCase()}` : ''}
                          {m.votingRecord ? ` (${m.votingRecord.modeUsed.replace(/_/g, ' ')})` : ''}
                        </p>
                      )}
                      {(m.ncltOrderRef || m.calledBy || m.requisitionDate) && (
                        <p className="font-mono text-[11px] text-purple-300">
                          {m.ncltOrderRef ? `Order Ref: ${m.ncltOrderRef}` : ''}
                          {m.ncltOrderRef && m.requisitionDate ? ' · ' : ''}
                          {m.requisitionDate ? `Requisition Date: ${formatDisplayDate(m.requisitionDate)}` : ''}
                          {(m.ncltOrderRef || m.requisitionDate) && m.calledBy ? ' · ' : ''}
                          {m.calledBy ? `Called by: ${m.calledBy}` : ''}
                        </p>
                      )}
                      {(m.noticeDays !== undefined ||
                        m.shortNoticeConsent !== undefined ||
                        m.explanatoryStatementComplete !== undefined) && (
                        <p className="font-mono text-[11px] text-amber-300">
                          {[
                            m.noticeDays !== undefined ? `Notice Days: ${m.noticeDays}` : null,
                            m.shortNoticeConsent !== undefined
                              ? `Short Notice Consent: ${m.shortNoticeConsent ? 'Yes' : 'No'}`
                              : null,
                            m.explanatoryStatementComplete !== undefined
                              ? `Explanatory Stmt: ${m.explanatoryStatementComplete ? 'Complete' : 'Incomplete'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.quorumRequired !== undefined ||
                        m.quorumActual !== undefined ||
                        m.chairmanName ||
                        m.adjournedDate) && (
                        <p className="font-mono text-[11px] text-indigo-300">
                          {[
                            m.quorumRequired !== undefined && m.quorumActual !== undefined
                              ? `Quorum: ${m.quorumActual}/${m.quorumRequired}`
                              : null,
                            m.chairmanName ? `Chairman: ${m.chairmanName}` : null,
                            m.adjournedDate
                              ? `Adjourned To: ${formatDisplayDate(m.adjournedDate)}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.proxiesFiled?.length || m.proxyVoteAllowed !== undefined) && (
                        <p className="font-mono text-[11px] text-rose-300">
                          {[
                            m.proxiesFiled?.length
                              ? `Proxies Filed: ${m.proxiesFiled.length} (${m.proxiesFiled.filter((p) => p.valid).length} valid / ${m.proxiesFiled.filter((p) => !p.valid).length} invalid)`
                              : null,
                            m.proxyVoteAllowed !== undefined
                              ? `Proxy Show-of-Hands Vote: ${m.proxyVoteAllowed ? 'Allowed' : 'Disallowed'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {m.votingRightsAdjusted !== undefined && (
                        <p className="font-mono text-[11px] text-teal-300">
                          Voting Rights Adjusted (Sec. 106): {m.votingRightsAdjusted ? 'Yes' : 'No'}
                        </p>
                      )}
                      {(m.votingMode || m.pollDemanded !== undefined || m.resultsDeclared !== undefined) && (
                        <p className="font-mono text-[11px] text-cyan-300">
                          {[
                            m.votingMode ? `Voting Mode: ${m.votingMode.replace(/_/g, ' ')}` : null,
                            m.pollDemanded !== undefined
                              ? `Poll Demanded: ${m.pollDemanded ? 'Yes' : 'No'}`
                              : null,
                            m.resultsDeclared !== undefined
                              ? `Results Declared: ${m.resultsDeclared ? 'Yes' : 'No'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {m.dissentNotes && (
                        <p className="text-xs text-amber-300/90">Objections / Dissent: {m.dissentNotes}</p>
                      )}
                      {m.resolutions.length > 0 && (
                        <p className="text-xs text-emerald-300">
                          Resolutions:{' '}
                          {m.resolutions
                            .map((r) => {
                              const meta = [
                                r.type === 'board' ? 'type: board' : null,
                                r.under179_3 ? 'u/s 179(3)' : null,
                                r.under180 !== undefined ? `u/s 180: ${r.under180 ? 'yes' : 'no (exempt)'}` : null,
                                r.declaredType ? `declared: ${r.declaredType}` : null,
                                r.votesFor !== undefined && r.votesAgainst !== undefined
                                  ? `${r.votesFor} For : ${r.votesAgainst} Against`
                                  : null,
                                r.valid !== undefined
                                  ? r.valid
                                    ? 'valid'
                                    : 'invalid'
                                  : null,
                              ]
                                .filter(Boolean)
                                .join(', ');
                              return `${r.title} (${r.status}${meta ? ` · ${meta}` : ''})`;
                            })
                            .join('; ')}
                        </p>
                      )}
                      {(m.minutesPreparedDays !== undefined || m.signedByChairman !== undefined) && (
                        <p className={`font-mono text-[11px] ${m.minutesPreparedDays !== undefined && m.minutesPreparedDays > 30 ? 'text-red-300' : 'text-orange-300'}`}>
                          {[
                            m.minutesPreparedDays !== undefined
                              ? `Minutes Prepared: ${m.minutesPreparedDays} days${m.minutesPreparedDays > 30 ? ' (DELAYED >30d)' : ''}`
                              : null,
                            m.signedByChairman !== undefined
                              ? `Signed by Chairman: ${m.signedByChairman ? 'Yes' : 'No'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.classId || m.variationApproved !== undefined) && (
                        <p className="font-mono text-[11px] text-pink-300">
                          {[
                            m.classId ? `Class: ${m.classId}` : null,
                            m.variationApproved !== undefined
                              ? `Variation Approved: ${m.variationApproved ? 'Yes' : 'No'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {m.corporateRepresentatives && m.corporateRepresentatives.length > 0 && (
                        <div className="space-y-0.5 rounded border border-cyan-500/20 bg-cyan-950/20 px-2 py-1.5 font-mono text-[11px] text-cyan-200">
                          {m.corporateRepresentatives.map((rep, idx) => (
                            <p key={`${m.id}-rep-${idx}`}>
                              {rep.name} · {rep.representedEntity} · {rep.authType} ({rep.authRef}) —{' '}
                              <span className={rep.verified ? 'text-emerald-300' : 'text-amber-300'}>
                                {rep.verified ? 'Verified' : 'Unverified / Rejected'}
                              </span>
                            </p>
                          ))}
                        </div>
                      )}
                      {(m.withinFirst30Days !== undefined ||
                        m.gapDays !== undefined ||
                        m.meetingsThisYear !== undefined) && (
                        <p
                          className={`font-mono text-[11px] ${
                            m.withinFirst30Days === false ||
                            (m.gapDays !== undefined && m.gapDays > 120 && (m.meetingsThisYear ?? 4) >= 4)
                              ? 'text-red-300'
                              : 'text-lime-300'
                          }`}
                        >
                          {[
                            m.withinFirst30Days !== undefined
                              ? `Within First 30d: ${m.withinFirst30Days ? 'Yes' : 'No (LATE)'}`
                              : null,
                            m.gapDays !== undefined ? `Gap: ${m.gapDays}d` : null,
                            m.meetingsThisYear !== undefined
                              ? `Meetings This Year: ${m.meetingsThisYear}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.shortNotice !== undefined ||
                        m.idPresent !== undefined ||
                        m.ratificationRequired !== undefined) && (
                        <p
                          className={`font-mono text-[11px] ${
                            m.ratificationRequired ? 'text-amber-300' : 'text-sky-300'
                          }`}
                        >
                          {[
                            m.noticeDays !== undefined ? `Notice: ${m.noticeDays}d` : null,
                            m.shortNotice !== undefined
                              ? `Short Notice: ${m.shortNotice ? 'Yes' : 'No'}`
                              : null,
                            m.idPresent !== undefined
                              ? `ID Present: ${m.idPresent ? 'Yes' : 'No'}`
                              : null,
                            m.ratificationRequired !== undefined
                              ? `Ratification Req.: ${m.ratificationRequired ? 'Yes' : 'No'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.interestedDirectorsCount !== undefined || m.adjournedDate) && (
                        <p className="font-mono text-[11px] text-rose-300">
                          {[
                            m.quorumRequired !== undefined
                              ? `Quorum: ${m.quorumActual ?? 0}/${m.quorumRequired} (${m.quorumMet ? 'Met' : 'No Quorum'})`
                              : null,
                            m.interestedDirectorsCount !== undefined
                              ? `Interested Directors: ${m.interestedDirectorsCount}`
                              : null,
                            m.adjournedDate ? `Adjourned To: ${m.adjournedDate}` : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.circulated !== undefined ||
                        m.oneThirdDemand !== undefined ||
                        m.valid !== undefined) && (
                        <p
                          className={`font-mono text-[11px] ${
                            m.valid === false ? 'text-red-300' : 'text-teal-300'
                          }`}
                        >
                          {[
                            m.circulated !== undefined
                              ? `Circulated: ${m.circulated ? 'Yes' : 'No'}`
                              : null,
                            m.oneThirdDemand !== undefined
                              ? `1/3 Demand: ${m.oneThirdDemand ? 'Yes' : 'No'}`
                              : null,
                            m.valid !== undefined
                              ? `Valid: ${m.valid ? 'Yes' : 'No (INVALID)'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.interestDisclosures?.length || m.recusals?.length) ? (
                        <p className="font-mono text-[11px] text-red-300">
                          {[
                            m.interestDisclosures?.length
                              ? `MBP-1 Disclosures: ${m.interestDisclosures.map((d) => d.directorName).join(', ')}`
                              : null,
                            m.recusals?.length
                              ? `Recusals: ${m.recusals.map((r) => `${r.directorName} (${r.recused ? 'recused' : 'participated'})`).join(', ')}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      ) : null}
                      {(m.thresholdMet !== undefined || m.rptApproved !== undefined || m.obligationAmount !== undefined) && (
                        <p className="font-mono text-[11px] text-cyan-300">
                          {[
                            m.thresholdMet !== undefined
                              ? `AC Threshold Met: ${m.thresholdMet ? 'Yes' : 'No (exempt)'}`
                              : null,
                            m.rptApproved !== undefined
                              ? `RPT Approved: ${m.rptApproved ? 'Yes' : 'No'}`
                              : null,
                            m.obligationAmount !== undefined
                              ? `CSR Obligation: ₹${m.obligationAmount} lakh`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.mode !== undefined || m.recordingDone !== undefined || m.registerMaintained !== undefined) && (
                        <p className={`font-mono text-[11px] ${m.recordingDone === false || m.registerMaintained === false ? 'text-red-300' : 'text-sky-300'}`}>
                          {[
                            m.mode ? `Mode: ${m.mode}` : null,
                            m.rollCall ? `Roll Call: ${m.rollCall.length}` : null,
                            m.recordingDone !== undefined ? `Recording: ${m.recordingDone ? 'Done' : 'MISSING'}` : null,
                            m.registerMaintained !== undefined ? `Register: ${m.registerMaintained ? 'Maintained' : 'MISSING'}` : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {(m.minutesCirculatedDate || m.minutesSignedDate || m.signedByChairperson !== undefined) && (
                        <p className="font-mono text-[11px] text-amber-300">
                          {[
                            m.minutesCirculatedDate ? `Circulated: ${m.minutesCirculatedDate}` : null,
                            m.minutesSignedDate ? `Signed: ${m.minutesSignedDate}` : null,
                            m.signedByChairperson !== undefined
                              ? `Chairperson Signed: ${m.signedByChairperson ? 'Yes' : 'No'}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {m.minutes && (
                        <p className="text-xs text-slate-400 line-clamp-2">Minutes: {m.minutes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#22314B] pt-4">
              <h3 className="mb-3 text-sm font-semibold text-white">Ledger Event Log</h3>
              <ul className="space-y-2 text-xs">
                {ledger.eventLog.slice(0, 12).map((evt) => (
                  <li key={evt.id} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1A263D] pb-2">
                    <div>
                      <span className="font-medium text-slate-200">{evt.action}</span>
                      <span className="text-slate-500"> · {evt.actorRole}</span>
                      <p className="text-slate-400">{evt.detail}</p>
                    </div>
                    <span className="font-mono tabular-nums text-slate-500 shrink-0">
                      {evt.timestamp.slice(0, 10)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === 'laws' && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#22314B] text-slate-400">
                  <th className="py-2 pr-4 font-medium">Citation</th>
                  <th className="py-2 pr-4 font-medium">Effective From</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 font-medium">Source Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A263D]">
                {[...LAW_REFERENCES, ...LAW_REFERENCES_D2, ...LAW_REFERENCES_D3, ...LAW_REFERENCES_D4].filter((r) => r.category !== 'decoy').map((ref) => (
                  <tr key={ref.id}>
                    <td className="py-2.5 pr-4">
                      <p className="font-medium text-slate-100">{ref.citation}</p>
                      <p className="text-slate-400">{ref.title}</p>
                    </td>
                    <td className="py-2.5 pr-4 font-mono tabular-nums text-slate-300 whitespace-nowrap">
                      {ref.effectiveFrom}
                    </td>
                    <td
                      className={`py-2.5 pr-4 font-mono font-semibold whitespace-nowrap ${
                        ref.status === 'VERIFIED' ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {ref.status}
                    </td>
                    <td className="py-2.5 text-slate-400">{ref.sourceVerification}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
