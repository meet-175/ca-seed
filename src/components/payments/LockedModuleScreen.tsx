import React from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { FREE_FLAGSHIP_MODULES, MONTHLY_PRICE_INR, PaidModuleId, formatInr } from '../../lib/plans';

interface LockedModuleScreenProps {
  moduleId: PaidModuleId;
  onUnlock: () => void;
  onBackToStudio: () => void;
}

const MODULE_META: Record<
  PaidModuleId,
  { title: string; subtitle: string; details: string[] }
> = {
  audit: {
    title: 'Full Audit & Ethics Track',
    subtitle: '129 Live CA Inter & CA Final Interactive Labs',
    details: [
      'Free flagship included: The Audit Desk — Full 21-WP Statutory Engagement',
      'Unlock CA Final Command Center, SA 330 Control Room & Clause Checkers',
      'Unlock C01–C40 & F01–F40 seeded evidence labs and 120+ SA labs',
    ],
  },
  law: {
    title: 'Full Corporate Affairs Track',
    subtitle: 'Depts 1–6 · Public Co · LLP & Foreign Co · MCA Filing Desk',
    details: [
      'Free flagship included: Dept 5 — The Shadow Meeting Room (~735 min)',
      'Unlock Depts 1–4 & 6 dual-role assignments & restructuring',
      'Unlock Public Co Track, LLP Act, Foreign Co, CA Final Hub & MCA Desk',
    ],
  },
  fm: {
    title: 'Full FM Investor’s Desk',
    subtitle: 'All 9 Executive Tabs · Events, Firm & LPs, Career & Post-Mortem',
    details: [
      'Free flagship included: Core Analyst Desk (Pipeline, Analysis, Actions, Portfolio & Deliverables)',
      'Unlock Events & Info Desk (restatements, channel checks)',
      'Unlock Firm & LPs, Career & Switch (L1–L8), and Ethics & Post-Mortem',
    ],
  },
};

export const LockedModuleScreen: React.FC<LockedModuleScreenProps> = ({
  moduleId,
  onUnlock,
  onBackToStudio,
}) => {
  const meta = MODULE_META[moduleId];
  const freeInfo = FREE_FLAGSHIP_MODULES[moduleId];

  return (
    <div className="audit-lab-root min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-amber-700" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold text-amber-800">
              PRO MEMBERSHIP · {formatInr(MONTHLY_PRICE_INR)}/MONTH
            </p>
            <h1 className="font-editorial text-2xl font-semibold text-[#0F2942] leading-tight">
              {meta.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">{meta.subtitle}</p>
          </div>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
          {meta.details.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <ShieldCheck
                className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-slate-500">
          Your free module (<strong className="text-[#0F2942]">{freeInfo.shortLabel}</strong>)
          stays unlocked at no cost. Subscribe to the Pro Monthly Pass ({formatInr(MONTHLY_PRICE_INR)}/month)
          to unlock all 3 complete tracks across Audit, Corporate Affairs, and FM Desk.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onBackToStudio}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Studio</span>
          </button>

          <button
            type="button"
            onClick={onUnlock}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Subscribe · {formatInr(MONTHLY_PRICE_INR)}/mo</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LockedModuleScreen;
