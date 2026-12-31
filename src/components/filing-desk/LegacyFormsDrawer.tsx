import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  History,
} from 'lucide-react';

export interface LegacyFormReplacement {
  label: string;
  formId: string;
}

export interface LegacyFormTrapItem {
  id: string;
  legacyCode: string;
  legacyTitle: string;
  statusLabel: 'Superseded' | 'Omitted' | 'Upgraded (Jul 2025)';
  effectiveNote: string;
  examTrap: string;
  replacements: LegacyFormReplacement[];
}

export const LEGACY_FORMS_REFERENCE: LegacyFormTrapItem[] = [
  {
    id: 'legacy-inc-1',
    legacyCode: 'INC-1',
    legacyTitle: 'Application for Reservation of Name (New Company)',
    statusLabel: 'Superseded',
    effectiveNote: 'Replaced by RUN (2018) and then SPICe+ Part A (Feb 2020).',
    examTrap:
      'RUN is now only for change of name of an existing company. Fresh incorporation name reservation uses SPICe+ Part A (valid 20 days).',
    replacements: [{ label: 'SPICe+ Part A', formId: 'spice-part-a' }],
  },
  {
    id: 'legacy-inc-5',
    legacyCode: 'INC-5',
    legacyTitle: 'Intimation of OPC Exceeding Paid-Up Capital / Turnover Threshold',
    statusLabel: 'Omitted',
    effectiveNote: 'Omitted w.e.f. 1 April 2021 (Companies Incorporation Amendment Rules, 2021).',
    examTrap:
      'Mandatory conversion of OPC on crossing ₹50L capital or ₹2Cr turnover was completely abolished. OPCs may now convert voluntarily anytime via INC-6.',
    replacements: [
      { label: 'INC-6 (Voluntary Conversion)', formId: 'inc-6' },
      { label: 'INC-4 (Nominee Change)', formId: 'inc-4' },
    ],
  },
  {
    id: 'legacy-inc-32',
    legacyCode: 'INC-32',
    legacyTitle: 'Legacy PDF SPICe Incorporation Form',
    statusLabel: 'Superseded',
    effectiveNote: 'Replaced w.e.f. 23 February 2020 by web-based SPICe+ Part B.',
    examTrap:
      'SPICe+ (INC-32 web-form) integrates Part A name reservation, Part B incorporation, AGILE-PRO-S (GST/EPFO/ESIC/Bank), e-MOA (INC-33) & e-AOA (INC-34).',
    replacements: [{ label: 'SPICe+ Part B', formId: 'spice-part-b' }],
  },
  {
    id: 'legacy-mgt-9',
    legacyCode: 'MGT-9',
    legacyTitle: 'Extract of Annual Return Attached to Board Report',
    statusLabel: 'Omitted',
    effectiveNote: 'Omitted w.e.f. 5 March 2021 (Sec. 92(3) Companies Amendment Act, 2017).',
    examTrap:
      'Companies no longer attach MGT-9 to the Board Report. Instead, disclose the website URL of the Annual Return (MGT-7 / MGT-7A) in the Board Report.',
    replacements: [{ label: 'MGT-7 (Annual Return)', formId: 'mgt-7' }],
  },
  {
    id: 'legacy-fte',
    legacyCode: 'FTE',
    legacyTitle: 'Fast Track Exit Mode Strike-Off Application',
    statusLabel: 'Superseded',
    effectiveNote: 'Replaced w.e.f. 26 December 2016 upon notification of Sec. 248.',
    examTrap:
      'Voluntary strike-off under Sec. 248(2) strictly uses Form STK-2 (with ₹10,000 fee, STK-3 indemnity, STK-4 affidavit, and ≤30-day-old STK-8).',
    replacements: [{ label: 'STK-2 (Strike-Off)', formId: 'stk-2' }],
  },
  {
    id: 'legacy-cost-xbrl',
    legacyCode: 'Form 23C / 23D / I-XBRL / A-XBRL',
    legacyTitle: 'Legacy Cost Auditor Appointment & Compliance XBRL Forms',
    statusLabel: 'Superseded',
    effectiveNote: 'Replaced under Companies (Cost Records & Audit) Rules, 2014.',
    examTrap:
      'Form 23C is replaced by CRA-2 (cost auditor appointment within 30d/180d); I-XBRL/A-XBRL cost audit reporting is replaced by CRA-4 (and AOC-4 XBRL for Ind AS/threshold financials).',
    replacements: [
      { label: 'CRA-2 (Cost Auditor)', formId: 'cra-2' },
      { label: 'CRA-4 (Cost Audit Report)', formId: 'cra-4' },
      { label: 'AOC-4 XBRL', formId: 'aoc-4-xbrl' },
    ],
  },
  {
    id: 'legacy-jul-2025-upgrade',
    legacyCode: 'AOC-1 / AOC-2 / ADT-4 (PDF Attachments)',
    legacyTitle: 'July 2025 MCA V3 Structured e-Form Migration',
    statusLabel: 'Upgraded (Jul 2025)',
    effectiveNote: 'Upgraded w.e.f. 14 July 2025 on MCA V3 Portal.',
    examTrap:
      'AOC-1 (subsidiary/associate statement) and AOC-2 (RPT disclosure) migrated from PDF attachments to structured linked e-Forms with AOC-4; ADT-4 (Sec. 143(12) fraud report) upgraded to the V3 web e-Form.',
    replacements: [
      { label: 'Open AOC-1', formId: 'aoc-1' },
      { label: 'Open AOC-2', formId: 'aoc-2' },
      { label: 'Open ADT-4', formId: 'adt-4' },
    ],
  },
];

export interface LegacyFormsDrawerProps {
  onJumpToForm: (formId: string) => void;
  defaultOpen?: boolean;
}

export const LegacyFormsDrawer: React.FC<LegacyFormsDrawerProps> = ({
  onJumpToForm,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      aria-label="Superseded and Omitted Forms Reference"
      className="rounded-xl border border-amber-500/35 bg-slate-900/95 text-slate-100"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        data-testid="legacy-forms-drawer-toggle"
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-800/70 rounded-xl cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/15 text-amber-300">
            <History className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-white">
                Superseded &amp; Omitted Forms (2021–2026 Exam Traps)
              </span>
              <span className="rounded-md border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-200">
                7 Key Rules
              </span>
            </div>
            <p className="text-sm text-slate-300 truncate">
              Quick jump to active MCA V3 replacements for INC-1, INC-5, INC-32, MGT-9, FTE, 23C/23D &amp; Jul 2025 upgrades.
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-amber-200">
          <span className="hidden sm:inline">{open ? 'Hide' : 'Expand'}</span>
          {open ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {open && (
        <div
          data-testid="legacy-forms-drawer-panel"
          className="border-t border-slate-700/80 p-4 space-y-3"
        >
          <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              Never cite omitted or superseded forms in current CA Inter / Final answers. Click any replacement button below to jump directly into the active Form Builder.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {LEGACY_FORMS_REFERENCE.map((item) => {
              const badgeClass =
                item.statusLabel === 'Omitted'
                  ? 'border-red-400/40 bg-red-500/15 text-red-200'
                  : item.statusLabel === 'Upgraded (Jul 2025)'
                    ? 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                    : 'border-amber-400/40 bg-amber-500/15 text-amber-200';

              return (
                <article
                  key={item.id}
                  data-testid={`legacy-item-${item.id}`}
                  className="flex flex-col justify-between rounded-xl border border-slate-700 bg-slate-950/80 p-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-amber-200">
                        {item.legacyCode}
                      </span>
                      <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${badgeClass}`}>
                        {item.statusLabel}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-white leading-snug">
                      {item.legacyTitle}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.examTrap}
                    </p>
                    <p className="text-xs text-slate-400">{item.effectiveNote}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
                    {item.replacements.map((rep) => (
                      <button
                        key={`${item.id}-${rep.formId}`}
                        type="button"
                        onClick={() => onJumpToForm(rep.formId)}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-400/45 bg-sky-500/15 px-3 py-1.5 text-sm font-semibold text-sky-100 transition-colors hover:bg-sky-500/25 cursor-pointer"
                      >
                        <span>{rep.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default LegacyFormsDrawer;
