import React from 'react';
import { Briefcase, ShieldCheck, ArrowRight } from 'lucide-react';
import type { CorpRole } from '../../types/corp/companyLedger';

interface RoleSelectorProps {
  companyName: string;
  onSelectRole: (role: CorpRole) => void;
  onReturnHome?: () => void;
  returnLabel?: string;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({
  companyName,
  onSelectRole,
  onReturnHome,
  returnLabel,
}) => {
  return (
    <div className="min-h-screen bg-[#090F1D] text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {onReturnHome && (
          <button
            type="button"
            onClick={onReturnHome}
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            <span>&larr; {returnLabel ?? 'Back to Studio'}</span>
          </button>
        )}

        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-medium tracking-wider text-[#D4A448]">
            Corporate Affairs Command Centre · 3 Live Departments · 14 Assignments (28 Paths) · Difficulty 7/10
          </p>
          <h1
            className="mb-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Choose your starting role for {companyName}
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Both roles read and write the same persistent Company Ledger across every Corporate
            Affairs department and workbench. Progress is tracked independently per role (CM and
            BM), and you can switch freely between CM and BM at any time from the header or inside
            any module to review handoff notes from the opposite seat.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 items-stretch">
          {/* Compliance Manager Card */}
          <div className="flex flex-col rounded-xl border border-[#22314B] bg-[#0F1829] p-6 sm:p-7 transition-colors hover:border-[#D4A448]/60">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4A448]/15 text-[#D4A448]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Compliance Manager</h2>
                <p className="text-xs text-slate-400">Management Execution · Operational Engine</p>
              </div>
            </div>

            <p className="mb-5 text-sm italic text-[#E7C878]">
              &ldquo;Make it compliant on time.&rdquo;
            </p>

            <dl className="mb-7 space-y-3 border-t border-[#22314B] pt-5 text-sm">
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">Sees</dt>
                <dd className="text-slate-200">
                  Documents, deadlines, statutory filings, draft clauses, and register tasks
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">Does</dt>
                <dd className="text-slate-200">
                  Screens Rule 8A/8B names, fixes MOA/AOA defects, removes Sec. 164 disqualifications, files SPICe+ / INC-33 / INC-34 / DIR-12 / INC-20A
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">Fails when</dt>
                <dd className="text-slate-200">
                  Wrong section, missed deadline, trap form filed (INC-21), or defective draft
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onSelectRole('CM')}
              className="mt-auto inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4A448] px-5 py-2.5 text-sm font-semibold text-[#090F1D] transition-colors hover:bg-[#E2B864] whitespace-nowrap"
            >
              <span>Start as Compliance Manager</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Board Member Card */}
          <div className="flex flex-col rounded-xl border border-[#22314B] bg-[#0F1829] p-6 sm:p-7 transition-colors hover:border-[#38BDF8]/60">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#38BDF8]/15 text-[#38BDF8]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Board Member</h2>
                <p className="text-xs text-slate-400">First Director &amp; Chairperson · Governance Check</p>
              </div>
            </div>

            <p className="mb-5 text-sm italic text-[#7DD3FC]">
              &ldquo;Do we want to do this at all?&rdquo;
            </p>

            <dl className="mb-7 space-y-3 border-t border-[#22314B] pt-5 text-sm">
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">Sees</dt>
                <dd className="text-slate-200">
                  Board agendas, trademark watchlists, CM briefings, disqualification flags, and resolutions
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">Does</dt>
                <dd className="text-slate-200">
                  Questions management, approves/defers corporate name, ratifies MOA/AOA, screens minor subscribers, cures First BM notice
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-slate-400">Fails when</dt>
                <dd className="text-slate-200">
                  Blind approval, missing subtle defects, or weak governance justification
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onSelectRole('BM')}
              className="mt-auto inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#090F1D] transition-colors hover:bg-[#7DD3FC] whitespace-nowrap"
            >
              <span>Start as Board Member</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-400">
          Fictional entity: Aarav Technologies Private Limited, Gujarat, FY 2027-28 · Versioned
          client-side persistence · No external API or backend required · Doubtful or MCA V3 rules
          are flagged VERIFY.
        </p>
      </div>
    </div>
  );
};
