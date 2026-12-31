import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock, Layers, ShieldCheck } from 'lucide-react';
import { loadSecWiseState } from './secwise/SecWiseStore';

export type CaFinalTrackId = 'companies' | 'ibc' | 'sebi';
export type CrossActTag = 'IBC' | 'SEBI' | 'Tax' | 'FEMA' | 'Audit';

export interface CaFinalHubCallbacks {
  onOpenCaFinalCh11?: () => void;
  onOpenCaFinalCh12?: () => void;
  onOpenCaFinalCh13?: () => void;
  onOpenCaFinalCh14?: () => void;
  onOpenCaFinalCh15?: () => void;
  onOpenCaFinalCh16?: () => void;
  onOpenCaFinalCh17?: () => void;
  onOpenCaFinalCh18?: () => void;
  onOpenCaFinalCh19?: () => void;
  onOpenCaFinalCh20?: () => void;
  onOpenCaFinalCh21?: () => void;
  onOpenCaFinalCh23?: () => void;
  onOpenCaFinalCh24?: () => void;
  onOpenCaFinalCh25?: () => void;
  onOpenCaFinalCh26?: () => void;
  onOpenCaFinalCh27?: () => void;
  onOpenCaFinalCh28?: () => void;
  onOpenCaFinalCh29?: () => void;
  onOpenIbcCh1?: () => void;
  onOpenIbcCh2?: () => void;
  onOpenIbcCh3?: () => void;
  onOpenIbcCh4?: () => void;
  onOpenIbcCh5?: () => void;
  onOpenIbcCh6?: () => void;
  onOpenIbcCh7?: () => void;
  onOpenIbcCh8?: () => void;
  onOpenSebiCh1?: () => void;
  onOpenSebiCh2?: () => void;
  onOpenSebiCh3?: () => void;
  onOpenSebiCh4?: () => void;
  onOpenSebiCh5?: () => void;
  onOpenSebiCh6?: () => void;
  onOpenSebiCh7?: () => void;
  onOpenSebiCh8?: () => void;
}

export interface CaFinalHubPackMeta {
  id: string;
  track: CaFinalTrackId;
  callbackKey: keyof CaFinalHubCallbacks;
  testId: string;
  storageKey: string;
  moduleCount: number;
  kicker: string;
  title: string;
  description: string;
  buttonLabel: string;
  crossActTags: CrossActTag[];
  borderClass: string;
  accentLeftClass: string;
  kickerClass: string;
  buttonClass: string;
}

export const CROSS_ACT_FILTERS: Array<'All' | CrossActTag> = [
  'All',
  'IBC',
  'SEBI',
  'Tax',
  'FEMA',
  'Audit',
];

export const CA_FINAL_HUB_PACKS: CaFinalHubPackMeta[] = [
  // ==================== COMPANIES ACT CH XI–XXIX (18 PACKS · 102 MODULES) ====================
  {
    id: 'ch11',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh11',
    testId: 'open-ca-final-ch11',
    storageKey: 'deepcase:ch11:v1',
    moduleCount: 8,
    kicker: 'CA Final Paper 4 · Chapter XI · 8 × 2-Hour Dual-Role Simulations',
    title: 'Directors (Sec. 149–172) — 6-Stage Deep Case Lab',
    description:
      '8 distinct companies & mechanics covering board composition, independent directors, rotation & SSD, DIN/KYC crises, Sec. 160–161 appointments, overboarding (Sec. 165 / LODR 17A), disqualification cascades, and fiduciary exits — cross-linked with SEBI LODR, IBC, FEMA & CARO 2020.',
    buttonLabel: 'Open Chapter XI Lab (8 Modules)',
    crossActTags: ['SEBI', 'IBC', 'FEMA', 'Audit'],
    borderClass: 'border-indigo-400/50',
    accentLeftClass: 'border-l-indigo-400',
    kickerClass: 'text-[#E7C878]',
    buttonClass: 'bg-[#D4A448] text-[#090F1D] hover:bg-[#E7C878]',
  },
  {
    id: 'ch12',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh12',
    testId: 'open-ca-final-ch12',
    storageKey: 'deepcase:ch12:v1',
    moduleCount: 8,
    kicker: 'CA Final Paper 4 · Chapter XII · 8 × 2-Hour Dual-Role Simulations',
    title: 'Board Meetings & Powers (Sec. 173–195) — 6-Stage Deep Case Lab',
    description:
      '8 distinct companies & mechanics covering hybrid VC/SS-1 boardrooms, committees & e-ADT-4 fraud escalation, Sec. 180 borrowing/undertaking caps, contributions, Sec. 184–185 loans, Sec. 186 treasury & layering, structured e-Form AOC-2 RPTs, and hidden non-cash/OPC contracts.',
    buttonLabel: 'Open Chapter XII Lab (8 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-sky-400/50',
    accentLeftClass: 'border-l-sky-400',
    kickerClass: 'text-[#7DD3FC]',
    buttonClass: 'bg-[#38BDF8] text-[#082F49] hover:bg-[#7DD3FC]',
  },
  {
    id: 'ch13',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh13',
    testId: 'open-ca-final-ch13',
    storageKey: 'deepcase:ch13:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · Chapter XIII · 6 × 2-Hour Dual-Role Simulations',
    title: 'Managerial Personnel & Remuneration (Sec. 196–205 & Sch. V) — 6-Stage Deep Case Lab',
    description:
      '6 distinct companies & mechanics covering MD/WTD appointment gates & Form MR-1, Sec. 197 profit waterfalls, forensic Sec. 198 net profit reconciliations, Schedule V effective capital slabs, Sec. 199/202 clawbacks & exit pay caps, and KMP vacancies with MR-3/LODR Reg. 24A secretarial audits.',
    buttonLabel: 'Open Chapter XIII Lab (6 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-emerald-400/50',
    accentLeftClass: 'border-l-emerald-400',
    kickerClass: 'text-emerald-300',
    buttonClass: 'bg-emerald-400 text-[#022C22] hover:bg-emerald-300',
  },
  {
    id: 'ch14',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh14',
    testId: 'open-ca-final-ch14',
    storageKey: 'deepcase:ch14:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XIV · 5 × 2-Hour Dual-Role Simulations',
    title: 'Inspection, Inquiry & Investigation (Sec. 206–229) — 6-Stage Deep Case Lab',
    description:
      '5 distinct companies & mechanics covering ROC Sec. 206–208 show-cause replies, Sec. 209 dawn-raid seizure & 180-day returns, CG/NCLT Sec. 210–213 probes, SFIO Sec. 212 arrest/bail & PMLA triggers, and Sec. 218–229 whistleblower shields & asset freezes.',
    buttonLabel: 'Open Chapter XIV Lab (5 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-rose-400/50',
    accentLeftClass: 'border-l-rose-400',
    kickerClass: 'text-rose-300',
    buttonClass: 'bg-rose-400 text-[#4C0519] hover:bg-rose-300',
  },
  {
    id: 'ch15',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh15',
    testId: 'open-ca-final-ch15',
    storageKey: 'deepcase:ch15:v1',
    moduleCount: 7,
    kicker: 'CA Final Paper 4 · Chapter XV · 7 × 2-Hour Dual-Role Simulations',
    title: 'Mergers, Arrangements & Amalgamations (Sec. 230–240) — 6-Stage Deep Case Lab',
    description:
      '7 distinct companies & mechanics covering Sec. 230 voting matrices, Sec. 232 swaps & treasury-share bans, Sec. 233 fast-track mergers (₹10/₹100 Cr Dec 2025), Sec. 234 cross-border RBI/FEMA deals, Sec. 235–236 squeeze-outs, Sec. 237–240 forced mergers, and IBC/SAST capstones.',
    buttonLabel: 'Open Chapter XV Lab (7 Modules)',
    crossActTags: ['IBC', 'SEBI', 'Tax', 'FEMA'],
    borderClass: 'border-violet-400/50',
    accentLeftClass: 'border-l-violet-400',
    kickerClass: 'text-violet-300',
    buttonClass: 'bg-violet-400 text-[#2E1065] hover:bg-violet-300',
  },
  {
    id: 'ch16',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh16',
    testId: 'open-ca-final-ch16',
    storageKey: 'deepcase:ch16:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XVI · 5 × 2-Hour Dual-Role Simulations',
    title: 'Oppression & Mismanagement (Sec. 241–246) — 6-Stage Deep Case Lab',
    description:
      '5 distinct companies & mechanics covering Tata–Mistry commercial wisdom vs Sec. 241, Equity+Preference Sec. 244 math & waivers, Sec. 242–243 buyouts & 5-yr bars, Sec. 245 Rule 84 class actions & banking exclusion, and Sec. 246 50:50 JV deadlock buyouts.',
    buttonLabel: 'Open Chapter XVI Lab (5 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-teal-400/50',
    accentLeftClass: 'border-l-teal-400',
    kickerClass: 'text-teal-300',
    buttonClass: 'bg-teal-400 text-[#042F2E] hover:bg-teal-300',
  },
  {
    id: 'ch17',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh17',
    testId: 'open-ca-final-ch17',
    storageKey: 'deepcase:ch17:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XVII · 5 × 2-Hour Dual-Role Simulations',
    title: 'Registered Valuers & Valuation Rules (Sec. 247) — 6-Stage Deep Case Lab',
    description:
      '5 distinct companies & mechanics covering cross-act RV/FEMA/ICDR/Rule 11UA triggers, 3-year pre/post cooling-off & RVO status, forensic DCF/Ind AS 113 & SA 620 audits, IBC CIRP 47-day dual-valuer & Sec. 45 avoidance, and Sec. 247(3)–(4) fraud, refund & class-action liability.',
    buttonLabel: 'Open Chapter XVII Lab (5 Modules)',
    crossActTags: ['IBC', 'SEBI', 'Tax', 'FEMA', 'Audit'],
    borderClass: 'border-amber-400/50',
    accentLeftClass: 'border-l-amber-400',
    kickerClass: 'text-amber-300',
    buttonClass: 'bg-amber-400 text-[#1C1917] hover:bg-amber-300',
  },
  {
    id: 'ch18',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh18',
    testId: 'open-ca-final-ch18',
    storageKey: 'deepcase:ch18:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XVIII · 5 × 2-Hour Dual-Role Simulations',
    title: 'Strike-Off & Revival (Sec. 248–252) — 6-Stage Deep Case Lab',
    description:
      '5 distinct companies & mechanics covering STK-1/Sec. 10A/12(9) & Dormant pivot, C-PACE STK-2 packs (STK-8 ≤30d & Sec. 8 exclusion), Sec. 249 3-month & IBC bars, Sec. 250/179/164(2) post-dissolution liability, and 3-yr vs 20-yr NCLT Sec. 252 revival petitions.',
    buttonLabel: 'Open Chapter XVIII Lab (5 Modules)',
    crossActTags: ['IBC', 'Tax'],
    borderClass: 'border-rose-400/50',
    accentLeftClass: 'border-l-rose-400',
    kickerClass: 'text-rose-300',
    buttonClass: 'bg-rose-400 text-[#1F0B10] hover:bg-rose-300',
  },
  {
    id: 'ch19',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh19',
    testId: 'open-ca-final-ch19',
    storageKey: 'deepcase:ch19:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XIX Bridge · 5 × 2-Hour Dual-Role Simulations',
    title: 'Legacy Repeal & IBC Distress Triage (Sec. 253–269 Omitted)',
    description:
      '5 distinct companies & mechanics covering omitted Sec. 253 traps & Sec. 434 transfers, 4-track routing (RBI ICA, Sec. 230 CDR, Sec. 10 CIRP & MSME PPIRP), SA 570/CARO 3(xix)/Sec. 66(2) going-concern crises, Sec. 43/45 insider clawbacks, and IBC Sec. 31 Clean Slate, ICDR Reg. 158 & IT Sec. 79(2)(c).',
    buttonLabel: 'Open Chapter XIX Lab (5 Modules)',
    crossActTags: ['IBC', 'SEBI', 'Tax', 'Audit'],
    borderClass: 'border-violet-400/50',
    accentLeftClass: 'border-l-violet-400',
    kickerClass: 'text-violet-300',
    buttonClass: 'bg-violet-400 text-[#1E1035] hover:bg-violet-300',
  },
  {
    id: 'ch20',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh20',
    testId: 'open-ca-final-ch20',
    storageKey: 'deepcase:ch20:v1',
    moduleCount: 7,
    kicker: 'CA Final Paper 4 · Chapter XX · 7 × 2-Hour Dual-Role Simulations',
    title: 'Winding Up, Waterfall & Dissolution (Sec. 270–365)',
    description:
      '7 distinct companies & mechanics covering post-IBC Sec. 271–273 petition gates & ROC sanction, 30-day SoA / WUC / Sec. 279 stay / 60-day report, List A/B contributories & 12-seat Advisory Committee, Sec. 326–327 payouts vs IBC Sec. 53, Sec. 328–334 clawbacks & disclaimers, Sec. 336–342 misfeasance, and Sec. 361 summary winding up, CLDUA & Sec. 356 voiding.',
    buttonLabel: 'Open Chapter XX Lab (7 Modules)',
    crossActTags: ['IBC', 'Tax'],
    borderClass: 'border-amber-400/50',
    accentLeftClass: 'border-l-amber-400',
    kickerClass: 'text-amber-300',
    buttonClass: 'bg-amber-400 text-[#1E1404] hover:bg-amber-300',
  },
  {
    id: 'ch21',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh21',
    testId: 'open-ca-final-ch21',
    storageKey: 'deepcase:ch21:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXI · 5 × 2-Hour Dual-Role Simulations',
    title: 'Part I Conversion & Producer Companies (Sec. 366–378ZU)',
    description:
      '5 distinct entities & mechanics covering LLP-to-Co URC-1/URC-2 & IT Sec. 47(xiii) vesting, Producer Co formation (no 200 cap & Sec. 446B relief), 1-member-1-vote & 90-day first AGM governance, patronage bonus / CA internal audit / 6m–7y loans & Rule 9B 5-yr demat, and Inter-State Co-op conversion, 2/3rd mergers & Sec. 378ZT strike-off.',
    buttonLabel: 'Open Chapter XXI Lab (5 Modules)',
    crossActTags: ['Tax', 'Audit'],
    borderClass: 'border-emerald-400/50',
    accentLeftClass: 'border-l-emerald-400',
    kickerClass: 'text-emerald-300',
    buttonClass: 'bg-emerald-400 text-[#052316] hover:bg-emerald-300',
  },
  {
    id: 'ch23',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh23',
    testId: 'open-ca-final-ch23',
    storageKey: 'deepcase:ch23:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXIII · 5 × 2-Hour Dual-Role Simulations',
    title: 'Government Companies & PSU Governance (Sec. 394–395)',
    description:
      '5 distinct PSU entities & mechanics covering Sec. 2(45) combined CG+SG holdings / DVR voting power / disinvestment exit, CAG 60→30→60 & 180d auditor clocks + 60d supplementary/test audit, Sec. 394 Parliamentary placement (3m post-AGM), Sec. 395 State-only liquidation placement & Sec. 129 defence relief, and MCA 5 Jun 2015 Sec. 462 exemptions vs SEBI LODR Reg. 17 ID vacancy fines.',
    buttonLabel: 'Open Chapter XXIII Lab (5 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-cyan-400/50',
    accentLeftClass: 'border-l-cyan-400',
    kickerClass: 'text-cyan-300',
    buttonClass: 'bg-cyan-400 text-[#06202A] hover:bg-cyan-300',
  },
  {
    id: 'ch24',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh24',
    testId: 'open-ca-final-ch24',
    storageKey: 'deepcase:ch24:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXIV · 5 × 2-Hour Dual-Role Simulations',
    title: 'Registration Offices, Fees & MCA21 V3 (Sec. 396–404)',
    description:
      '5 distinct entities & mechanics covering MCA21 V3 DSC / STP vs Non-STP / Rule 10 (15d, max 2), Sec. 397/399 certified-copy evidence & Sec. 80 deemed charge notice, Sec. 403 ₹100/day uncapped & 2×–12× slabs (+ Sec. 454 non-waiver), Rule 8(12) pre-certification & Sec. 448/449/CA Cl 7 traps, and CRC / C-PACE / CPC / RD / ROC jurisdiction routing.',
    buttonLabel: 'Open Chapter XXIV Lab (5 Modules)',
    crossActTags: ['Audit'],
    borderClass: 'border-rose-400/50',
    accentLeftClass: 'border-l-rose-400',
    kickerClass: 'text-rose-300',
    buttonClass: 'bg-rose-400 text-[#2B0710] hover:bg-rose-300',
  },
  {
    id: 'ch25',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh25',
    testId: 'open-ca-final-ch25',
    storageKey: 'deepcase:ch25:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXV · 5 × 2-Hour Dual-Role Simulations',
    title: 'Statistics & MSME Reporting (Sec. 405)',
    description:
      '5 distinct entities & mechanics covering MSME Form 1 (45d written / 15d unwritten, Micro & Small only, 31 Oct / 30 Apr), MSMED Sec. 16/22/23 & IT Sec. 43B(h), Schedule III 4-row trade payables ageing & SA 500/505 reconciliation, Sec. 405(1)–(5) Gazette orders & Foreign Co coverage, ROC e-Adjudication Sec. 405(4) + Sec. 446B 50% Small Co cap, and ERP vendor controls with CGST Sec. 16(2) 180d ITC reversal.',
    buttonLabel: 'Open Chapter XXV Lab (5 Modules)',
    crossActTags: ['Tax', 'Audit'],
    borderClass: 'border-teal-400/50',
    accentLeftClass: 'border-l-teal-400',
    kickerClass: 'text-teal-300',
    buttonClass: 'bg-teal-400 text-[#042420] hover:bg-teal-300',
  },
  {
    id: 'ch26',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh26',
    testId: 'open-ca-final-ch26',
    storageKey: 'deepcase:ch26:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXVI · 5 × 2-Hour Dual-Role Simulations',
    title: 'Nidhis & Mutual Benefit Rules (Sec. 406)',
    description:
      '5 distinct entities & mechanics covering Public “Nidhi Limited” setup (₹10L equity-only, prior NDH-4 gate, RBI Sec. 45-IA), Year-1 milestones (200 members, ₹20L NOF, 1:20 ratio, 10% Rule 14 TD, NDH-1/NDH-2), Rule 6 prohibitions & Rule 15 secured lending (vs Sec. 447/RBI/SEBI CIS), Rule 10/16/18 branches/7.5% interest spread/25% dividend cap & Rule 9A(11) demat exemption, and NDH-3/Rule 22 auditor cert/NDH-4 rejection defence.',
    buttonLabel: 'Open Chapter XXVI Lab (5 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-amber-400/50',
    accentLeftClass: 'border-l-amber-400',
    kickerClass: 'text-amber-300',
    buttonClass: 'bg-amber-400 text-[#231903] hover:bg-amber-300',
  },
  {
    id: 'ch27',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh27',
    testId: 'open-ca-final-ch27',
    storageKey: 'deepcase:ch27:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXVII · 5 × 2-Hour Dual-Role Simulations',
    title: 'NCLT & NCLAT (Sec. 407–434)',
    description:
      '5 distinct entities & mechanics covering Bench constitution & Sec. 419(5) split-bench reference (plus IBC Sec. 60), Sec. 420(2) 2-year rectification vs appeal bar & Sec. 425 contempt powers, the cross-act appeal matrix (Co. Act 45+45 / 60+60 vs IBC 30+15 / 45+15 vs SEBI 15T/15Z) & consent-order bar, Sec. 430 civil-court ouster, Sec. 432 CA/CS/CMA appearance & Sec. 433/18 Limitation resets, and Sec. 424(3) decree execution, Sec. 434 HC transfers & Art. 226 writs.',
    buttonLabel: 'Open Chapter XXVII Lab (5 Modules)',
    crossActTags: ['IBC', 'SEBI'],
    borderClass: 'border-indigo-400/50',
    accentLeftClass: 'border-l-indigo-400',
    kickerClass: 'text-indigo-300',
    buttonClass: 'bg-indigo-400 text-[#11153A] hover:bg-indigo-300',
  },
  {
    id: 'ch28',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh28',
    testId: 'open-ca-final-ch28',
    storageKey: 'deepcase:ch28:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · Chapter XXVIII · 5 × 2-Hour Dual-Role Simulations',
    title: 'Special Courts, Compounding, Mediation & Lesser Penalties (Sec. 435–446B)',
    description:
      '5 distinct entities & mechanics covering two-tier Special Courts (Sessions/ASJ ≥2 yrs vs MM/JMFC <2 yrs) & summary trials (≤3 yrs / 1-yr cap), Sec. 439 non-cognizable rule, SFIO Sec. 212(6) & SEBI Sec. 24 standing, Sec. 441 compounding (RD ≤₹25L vs NCLT >₹25L, 3-yr & investigation bars, INC-28 7d & FEMA contrast), Sec. 442 Mediation Panel 3-month disposal & Sec. 446 fine allocation, and Sec. 446B 50% lesser penalties (₹2L co / ₹1L officer caps).',
    buttonLabel: 'Open Chapter XXVIII Lab (5 Modules)',
    crossActTags: ['SEBI', 'FEMA'],
    borderClass: 'border-emerald-400/50',
    accentLeftClass: 'border-l-emerald-400',
    kickerClass: 'text-emerald-300',
    buttonClass: 'bg-emerald-400 text-[#06241B] hover:bg-emerald-300',
  },
  {
    id: 'ch29',
    track: 'companies',
    callbackKey: 'onOpenCaFinalCh29',
    testId: 'open-ca-final-ch29',
    storageKey: 'deepcase:ch29:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · Chapter XXIX · 6 × 2-Hour Dual-Role Simulations',
    title: 'Miscellaneous: Fraud, Adjudication, Dormant, Exemptions & Illegal Association (Sec. 447–470)',
    description:
      '6 distinct entities & mechanics covering Sec. 447 fraud materiality split (min ₹10L/1% turnover, 3y public-interest floor, e-ADT-4), Sec. 448–453 false statements, legal-heirs withholding & 2× repeat fines, Sec. 454/454A MCA V3 e-Adjudication, 60d Form ADJ RD appeal & 2× repeat penalty, Sec. 455 dormant lifecycle (MSC-1 to MSC-4, 5-yr ceiling & Sec. 165 exclusion), Sec. 458–463 conditional exemptions (Sec. 92/137 check), CG-1 vs CHG-8 & HC relief, and Sec. 464–470 >50-partner illegal associations & LLP conversion.',
    buttonLabel: 'Open Chapter XXIX Lab (6 Modules)',
    crossActTags: ['Audit', 'Tax'],
    borderClass: 'border-cyan-400/50',
    accentLeftClass: 'border-l-cyan-400',
    kickerClass: 'text-cyan-300',
    buttonClass: 'bg-cyan-400 text-[#062229] hover:bg-cyan-300',
  },

  // ==================== IBC 2016 CH 1–8 (8 PACKS · 44 MODULES) ====================
  {
    id: 'ibc-ch1',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh1',
    testId: 'open-ibc-ch1',
    storageKey: 'deepcase:ibc-ch1:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 1 · 5 × 2-Hour Dual-Role Simulations',
    title: 'IBC Preliminaries, Debt Classification, Jurisdiction & Limitation (Sec. 1–5 & 238A)',
    description:
      '5 distinct entities & mechanics covering applicability (Companies, LLPs, PGs vs RBI FSP ≥₹500 Cr), ₹1 Cr threshold aggregation & Sec. 10A COVID bar, Financial vs Operational Debt (homebuyers 100/10%, advances, CCDs, leases & BGs), Sec. 5(24) related-party forensic mapping & Phoenix ARC sham assignments, Sec. 60/238 clashes (Sundaresh Bhatt, Monnet Ispat, Indus Biotech, DRT vs NCLT), and Sec. 238A Art. 137 / Bishal Jaiswal Balance Sheet resets.',
    buttonLabel: 'Open IBC Chapter 1 Lab (5 Modules)',
    crossActTags: ['IBC', 'Audit'],
    borderClass: 'border-rose-400/50',
    accentLeftClass: 'border-l-rose-400',
    kickerClass: 'text-rose-300',
    buttonClass: 'bg-rose-400 text-[#2A0810] hover:bg-rose-300',
  },
  {
    id: 'ibc-ch2',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh2',
    testId: 'open-ibc-ch2',
    storageKey: 'deepcase:ibc-ch2:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 2 · 6 × 2-Hour Dual-Role Simulations',
    title: 'IBC Initiation, Admission, Timelines, Withdrawal & Malicious Filing (Sec. 6–12A & 65)',
    description:
      '6 distinct entities & mechanics covering Sec. 7 FC admission (Form 1, NeSL Form D, Sec. 77 charge proof, 14d/7d cure, Innoventive vs Vidarbha/M. Suresh Kumar Reddy), Sec. 8–9 OC pre-existing dispute forensics (Form 3/4/5, 10d reply & Mobilox test), Sec. 10 voluntary initiation & Sec. 11(b) 12-month bar, Sec. 12 CIRP 180/270/330-day clock & Essar Steel exclusions, Sec. 12A 90% CoC withdrawal (Form FA & GLAS Trust Rule 11 bar), and Sec. 65 collusive filing prosecution with Sec. 447 & e-ADT-4.',
    buttonLabel: 'Open IBC Chapter 2 Lab (6 Modules)',
    crossActTags: ['IBC', 'Audit'],
    borderClass: 'border-orange-400/50',
    accentLeftClass: 'border-l-orange-400',
    kickerClass: 'text-orange-300',
    buttonClass: 'bg-orange-400 text-[#261104] hover:bg-orange-300',
  },
  {
    id: 'ibc-ch3',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh3',
    testId: 'open-ibc-ch3',
    storageKey: 'deepcase:ibc-ch3:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 3 · 5 × 2-Hour Dual-Role Simulations',
    title: 'IBC Moratorium, Essential Supplies, Claims, Control & Going Concern (Sec. 13–20)',
    description:
      '5 distinct entities & mechanics covering Sec. 14 moratorium vs exceptions (SARFAESI, landlord bar, V. Ramakrishnan guarantors, P. Mohanraj NI Act 138 split & Sec. 96 contrast), Sec. 14(2)/(2A) Reg. 32 essentials, critical inputs & Govt mining licenses, Sec. 13/15/18 Form A within 3 days, Forms B–F verification & amended Reg. 12(1) belated claims, Sec. 17–19 suspended Board, bank freeze & Sec. 19(2) cooperation orders, and Sec. 20 interim finance (66% proviso) & Sec. 18 subsidiary/Ind AS 116 exclusions.',
    buttonLabel: 'Open IBC Chapter 3 Lab (5 Modules)',
    crossActTags: ['IBC', 'Audit'],
    borderClass: 'border-fuchsia-400/50',
    accentLeftClass: 'border-l-fuchsia-400',
    kickerClass: 'text-fuchsia-300',
    buttonClass: 'bg-fuchsia-400 text-[#2B082A] hover:bg-fuchsia-300',
  },
  {
    id: 'ibc-ch4',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh4',
    testId: 'open-ibc-ch4',
    storageKey: 'deepcase:ibc-ch4:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 4 · 5 × 2-Hour Dual-Role Simulations',
    title: 'IBC Committee of Creditors, AR, RP Replacement, Meetings & Sec. 28 Veto (Sec. 21–28)',
    description:
      '5 distinct entities & mechanics covering Sec. 21 voting shares, Phoenix ARC related-party stripping & Reg. 16 OC-only CoC (18+1+1), Sec. 21(6A)/25A Authorised Representatives (>50% casting vote vs Sec. 12A individual tally & Debenture Trustee), Sec. 22/23/27 7-day 1st CoC, 66% RP replacement (Form AA, IBBI 10d) & Reg. 34B fee ethics, Sec. 24 5d/24h notice, 33% quorum, adjournment & 48h minutes, and Sec. 28 prior 66% veto across all 13 restricted actions.',
    buttonLabel: 'Open IBC Chapter 4 Lab (5 Modules)',
    crossActTags: ['IBC'],
    borderClass: 'border-lime-400/50',
    accentLeftClass: 'border-l-lime-400',
    kickerClass: 'text-lime-300',
    buttonClass: 'bg-lime-400 text-[#142603] hover:bg-lime-300',
  },
  {
    id: 'ibc-ch5',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh5',
    testId: 'open-ibc-ch5',
    storageKey: 'deepcase:ibc-ch5:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 5 · 6 × 2-Hour Dual-Role Simulations',
    title: 'IBC IM, Sec. 29A, Resolution Plans, Commercial Wisdom & Clean Slate (Sec. 29–32A)',
    description:
      '6 distinct entities & mechanics covering Sec. 29A(a)–(j) disqualification & ArcelorMittal veil-piercing, pure-play Financial Entity & Sec. 240A MSME exemptions (Hari Babu Thota), Sec. 29 IM, UPSI/SDD, Form G, Reg. 35 Fair Value & Swiss Challenge, Form H, Sec. 30(2) floors & prior CCI approval, 66% CoC commercial wisdom (K. Sashidhar, Essar Steel, Rainbow Papers) with Sec. 79/MAT, and Ghanashyam Mishra clean slate plus Sec. 32A immunity shield.',
    buttonLabel: 'Open IBC Chapter 5 Lab (6 Modules)',
    crossActTags: ['IBC', 'SEBI', 'Tax'],
    borderClass: 'border-sky-400/50',
    accentLeftClass: 'border-l-sky-400',
    kickerClass: 'text-sky-300',
    buttonClass: 'bg-sky-400 text-[#082032] hover:bg-sky-300',
  },
  {
    id: 'ibc-ch6',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh6',
    testId: 'open-ibc-ch6',
    storageKey: 'deepcase:ibc-ch6:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 6 · 6 × 2-Hour Dual-Role Simulations',
    title: 'IBC Liquidation, Estate, Sec. 52/53 Waterfall, Going Concern / Sec. 230 & Dissolution (Sec. 33–54)',
    description:
      '6 distinct entities & mechanics covering Sec. 33–34 triggers, 66% CoC liquidation & Sec. 33(5) stay, Sec. 35–36 Estate exclusions (PF/Gratuity u/s 36(4)(a)(iii), Ind AS 116 aircraft & subsidiary assets), Sec. 52 relinquish vs SARFAESI realise outside & Sec. 77(3) void charges, 8-tier Sec. 53 waterfall pari passu math, Reg. 32/32A going-concern sale & Sec. 230 schemes (Arun Kumar Jagatramka + 90d Reg. 2B), and Sec. 42 14-day appeals, SCC & Sec. 54 dissolution (INC-28 in 7d).',
    buttonLabel: 'Open IBC Chapter 6 Lab (6 Modules)',
    crossActTags: ['IBC', 'Tax'],
    borderClass: 'border-teal-400/50',
    accentLeftClass: 'border-l-teal-400',
    kickerClass: 'text-teal-300',
    buttonClass: 'bg-teal-400 text-[#042f2e] hover:bg-teal-300',
  },
  {
    id: 'ibc-ch7',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh7',
    testId: 'open-ibc-ch7',
    storageKey: 'deepcase:ibc-ch7:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 7 · 5 × 2-Hour Dual-Role Simulations',
    title: 'IBC PUFE Transactions & Fraudulent / Wrongful Trading (Sec. 43–51 & 66)',
    description:
      '5 distinct entities & mechanics covering Sec. 43–44 preferences (2-yr/1-yr look-back, ordinary course & Anuj Jain mortgage test), Sec. 45–49 undervalued & defrauding-creditor transfers (Sec. 47 standing & Sec. 49 no limit), Sec. 50–51 extortionate credit (uniform 2-yr window & RBI-FSP exclusion), Sec. 66(1)–(2) fraudulent vs wrongful trading (Gluckrich Capital, SA 240, e-Form ADT-4 eff. 14 Jul 2025 & Sec. 447), and Reg. 38(2)(d) post-plan PUFE survival & 70/30 split.',
    buttonLabel: 'Open IBC Chapter 7 Lab (5 Modules)',
    crossActTags: ['IBC', 'Audit'],
    borderClass: 'border-violet-400/50',
    accentLeftClass: 'border-l-violet-400',
    kickerClass: 'text-violet-300',
    buttonClass: 'bg-violet-400 text-[#1e1b4b] hover:bg-violet-300',
  },
  {
    id: 'ibc-ch8',
    track: 'ibc',
    callbackKey: 'onOpenIbcCh8',
    testId: 'open-ibc-ch8',
    storageKey: 'deepcase:ibc-ch8:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · IBC, 2016 Chapter 8 · 6 × 2-Hour Dual-Role Simulations',
    title: 'IBC Special Tracks: PPIRP, Fast-Track, Voluntary Liquidation, Appeals & Personal Guarantors (Sec. 54A–62 & 94–121)',
    description:
      '6 distinct entities & mechanics covering Sec. 54A–54F MSME PPIRP initiation (Udyam, ₹10L default, Form P4 ≥66% unrelated FC, DIP & 3-yr cool-off), Sec. 54G–54P Base Plan & Swiss Challenge (20% OC impairment, 90+30=120d cap & switch to CIRP), Sec. 55–58 Fast-Track CIRP (Dec 2025 Small Co ₹10 Cr/₹100 Cr, DPIIT Startup, 90+45=135d & Rule 9B), Sec. 59 Voluntary Liquidation (solvency, 4-wk SR, 2/3rd creditor nod, STK-2 contrast & 14d ROC filing), Sec. 61–62 appeals (NCLAT 30+15 / SC 45+15 vs Co. Act & SEBI), and Part III Sec. 94–121 Personal Guarantors (Dilip Jiwrajka, Sec. 96/99/100, 75% repayment plan & Lalit Kumar Jain).',
    buttonLabel: 'Open IBC Chapter 8 Lab (6 Modules)',
    crossActTags: ['IBC', 'SEBI'],
    borderClass: 'border-amber-400/50',
    accentLeftClass: 'border-l-amber-400',
    kickerClass: 'text-amber-300',
    buttonClass: 'bg-amber-400 text-[#451a03] hover:bg-amber-300',
  },

  // ==================== SEBI & SCRA CH 1–8 (8 PACKS · 46 MODULES) ====================
  {
    id: 'sebi-ch1',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh1',
    testId: 'open-sebi-ch1',
    storageKey: 'deepcase:sebi-ch1:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · SEBI Act, 1992 Chapter 1 · 5 × 2-Hour Dual-Role Simulations',
    title: 'SEBI Act, 1992: Board Powers, Investigation, Adjudication, SAT & Recovery (Sec. 4–28A)',
    description:
      '5 distinct entities & mechanics covering Sec. 4/11/11A/11AA/11B (9-member Board, deemed CIS ≥₹100 Cr, JMFC 90d bank freeze & IPEF disgorgement), Sec. 11C & 12 (oath summons, Magistrate search/seizure, 6m book cap & intermediary hearing), Sec. 15A–15J (15A/15G/15HA 3× profit penalty math, Bhavesh Pabari, 15-I(3) & 15JA CFI), Sec. 15K–15Z (SAT 45d, Consent Order bar, Civil Court bar & SC 60+60 law-only appeals), and Sec. 15JB/24/24A/28A (settlement exclusions, 10y/₹25 Cr prosecution & IT 2nd Schedule Recovery Officer bank/demat attachment).',
    buttonLabel: 'Open SEBI Act Chapter 1 Lab (5 Modules)',
    crossActTags: ['SEBI'],
    borderClass: 'border-emerald-400/50',
    accentLeftClass: 'border-l-emerald-400',
    kickerClass: 'text-emerald-300',
    buttonClass: 'bg-emerald-400 text-[#052e16] hover:bg-emerald-300',
  },
  {
    id: 'sebi-ch2',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh2',
    testId: 'open-sebi-ch2',
    storageKey: 'deepcase:sebi-ch2:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · SCRA, 1956 & SCRR, 1957 · 5 × 2-Hour Dual-Role Simulations',
    title: 'SCRA, 1956 & SCRR, 1957: Exchanges, MPS, Contracts, Delisting & Dividend Title',
    description:
      '5 distinct entities & mechanics covering Sec. 2(h)/4B/8A/11–12 (demutualisation ≥51% public, Clearing Corp, supersession & ZCZP), SCRR Rules 19(2)(b) & 19A (₹400 Cr IPO floor, 12m SAST cure, IBC Rule 19A(5) glide path & approved MPS methods), Sec. 13–18A & Oct 2013 Notification (T+1 spot delivery, SHA put options, Sec. 58(2) & FEMA pricing), Sec. 21–22F (Co. Act Sec. 40 dual-listing trap, 15-day SAT appeals, 10-wk deemed refusal & 10-yr delisting bar), and Sec. 23–27B (15-day dividend lodgement, Sec. 126 abeyance, Sec. 23A–23N & 23L).',
    buttonLabel: 'Open SCRA Chapter 2 Lab (5 Modules)',
    crossActTags: ['SEBI', 'IBC', 'FEMA'],
    borderClass: 'border-indigo-400/50',
    accentLeftClass: 'border-l-indigo-400',
    kickerClass: 'text-indigo-300',
    buttonClass: 'bg-indigo-400 text-[#1e1b4b] hover:bg-indigo-300',
  },
  {
    id: 'sebi-ch3',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh3',
    testId: 'open-sebi-ch3',
    storageKey: 'deepcase:sebi-ch3:v1',
    moduleCount: 8,
    kicker: 'CA Final Paper 4 · SEBI (LODR) Regulations, 2015 · 8 × 2-Hour Dual-Role Simulations',
    title: 'SEBI (LODR) Regulations, 2015: Board, Committees, RPTs, Events, Results & HVDLE',
    description:
      '8 distinct entities & mechanics covering Reg. 17 & 17A (Exec/Promoter Chair 1/2 IDs, Top-1000 Independent Woman Director, 75-yr NED SR rule, 3m vacancy & 7/3 listed caps), Reg. 18–21 (Audit 2/3rd IDs/120d, NRC all-NED 2/3rd, SRC, RMC 210d & SA 260/ADT-4), Reg. 23 (≥10% RP, min ₹1,000 Cr/10% TO, 5% royalty, ID-only AC & all-RP abstention), Reg. 16/24/24A (10% vs 20% global ID seat, parent SR & 60d ASCR), Reg. 30 & Sch. III (Para A vs B, 30m/12h/24h & Top-100/250 rumours), Reg. 27/29/31/33 (5d notice, 45d/60d, 21d, SA 705 & 48h PIT window), Reg. 37/38/42/44 (pre-NCLT NOC, 25% MPS, 7-wd Record Date, 48h voting & Top-100 webcast), and Reg. 34/46/50–62 (BRSR Core SAE 3000, website & HVDLE).',
    buttonLabel: 'Open LODR Chapter 3 Lab (8 Modules)',
    crossActTags: ['SEBI', 'Audit'],
    borderClass: 'border-cyan-400/50',
    accentLeftClass: 'border-l-cyan-400',
    kickerClass: 'text-cyan-300',
    buttonClass: 'bg-cyan-400 text-[#083344] hover:bg-cyan-300',
  },
  {
    id: 'sebi-ch4',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh4',
    testId: 'open-sebi-ch4',
    storageKey: 'deepcase:sebi-ch4:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · SEBI (ICDR) Regulations, 2018 · 6 × 2-Hour Dual-Role Simulations',
    title: 'SEBI (ICDR) Regulations, 2018: IPO, MPC, Pricing, Rights, Pref, QIP & SME',
    description:
      '6 distinct entities & mechanics covering Reg. 5–7 (wilful defaulter/FEO/OCD bars, Reg. 6(1) ₹3 Cr/₹15 Cr/₹1 Cr Profit Route vs Reg. 6(2) 75% QIB & Rule 19(2)(b) ₹400 Cr floor), Reg. 14–22 (20% MPC, ineligible shares, 18m vs 3-yr capex lock-in, 6m non-promoter & Reg. 8A OFS caps), Reg. 25–53 (21d DRHP, 105%–120% band, 60% Anchor 30/90d, 90% fresh subscription & T+3 listing), Reg. 60–100 (Fast-Track Rights, demat RE trading & SAST 10(4)), Reg. 158–170 (30d Relevant Date, max 90/10-TD VWAP, FEMA DCF, Reg. 166A Valuer, 15d allotment & 18m/25% forfeited warrants), and Reg. 171–179 + Ch. IX (QIP 365d SR/−5%/2–5 QIBs, Bonus 15d/2m & SME 2× public migration).',
    buttonLabel: 'Open ICDR Chapter 4 Lab (6 Modules)',
    crossActTags: ['SEBI', 'FEMA', 'Audit'],
    borderClass: 'border-pink-400/50',
    accentLeftClass: 'border-l-pink-400',
    kickerClass: 'text-pink-300',
    buttonClass: 'bg-pink-400 text-[#500724] hover:bg-pink-300',
  },
  {
    id: 'sebi-ch5',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh5',
    testId: 'open-sebi-ch5',
    storageKey: 'deepcase:sebi-ch5:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · SEBI (SAST) Regulations, 2011 · 6 × 2-Hour Dual-Role Simulations',
    title: 'SEBI (SAST) Regulations, 2011: Takeover Code, Open Offers & Disclosures',
    description:
      '6 distinct entities & mechanics covering Reg. 3–4 (25% initial, 5% gross creeping, 75% Rule 19A cap & Subhkam control test), Reg. 5–6 (80% 3-prong indirect deemed direct, 10% p.a. interest & voluntary offers), Reg. 7–8 (26% diluted size, 10% freq trading, 60-TD VWAP & non-compete add-back), Reg. 13–22 & 26(6) (same-day PA, 25%/10% escrow, 5+5 wd DPS/DLOF, 15 wd rival bar, Reg. 22 freeze & IDC advice), Reg. 10–11 (3-yr/125% inter-se, NCLT 25%/33%, IBC Sec. 31 Reg. 10(1)(da) & Reg. 11 Panel), and Reg. 29–31 (5%/±2% 2-wd filings, NDUs, 50%/20% encumbrance, 7-wd annual FY cert & BEN-2).',
    buttonLabel: 'Open SAST Chapter 5 Lab (6 Modules)',
    crossActTags: ['SEBI', 'IBC'],
    borderClass: 'border-purple-400/50',
    accentLeftClass: 'border-l-purple-400',
    kickerClass: 'text-purple-300',
    buttonClass: 'bg-purple-400 text-[#3b0764] hover:bg-purple-300',
  },
  {
    id: 'sebi-ch6',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh6',
    testId: 'open-sebi-ch6',
    storageKey: 'deepcase:sebi-ch6:v1',
    moduleCount: 6,
    kicker: 'CA Final Paper 4 · SEBI (PIT) Regulations, 2015 · 6 × 2-Hour Dual-Role Simulations',
    title: 'SEBI (PIT) Regulations, 2015: Insider Trading, SDD, Trading Plans & Informants',
    description:
      '6 distinct entities & mechanics covering Reg. 2 (6-month Connected Persons, Deemed Connected, Sec. 2(77) vs immediate relative & Balram Garg / Abhijit Rajan UPSI), Reg. 3 (legitimate purpose, IBC Sec. 29 IM, SA 200/230, internal tamper-proof 8-yr SDD & 2-td non-open-offer M&A DD), Reg. 4 (rebuttable presumption, off-market same-UPSI, ESOP exercise vs sale, Chinese Wall & Sec. 15G max ₹25 Cr / 3× profit), Reg. 5 (120d cool-off Trading Plans, ±20% price band, irrevocability & 2-td exchange filing), Reg. 8–9 & Sch. B (48h post-results window, pre-clearance, 6m contra-trade & SEBI IPEF vs MCA IEPF), and Reg. 7 / 9A / Ch. IIIA (7d Form B, ₹10L/2-td Form C, annual AC review, Sec. 177(9) vigil & ₹10 Cr informant reward).',
    buttonLabel: 'Open PIT Chapter 6 Lab (6 Modules)',
    crossActTags: ['SEBI', 'IBC', 'Audit'],
    borderClass: 'border-teal-400/50',
    accentLeftClass: 'border-l-teal-400',
    kickerClass: 'text-teal-300',
    buttonClass: 'bg-teal-400 text-[#042f2e] hover:bg-teal-300',
  },
  {
    id: 'sebi-ch7',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh7',
    testId: 'open-sebi-ch7',
    storageKey: 'deepcase:sebi-ch7:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · SEBI (Buy-Back of Securities) Regulations, 2018 · 5 × 2-Hour Dual-Role Simulations',
    title: 'SEBI (Buy-Back of Securities) Regulations, 2018: Limits, Tender Offers, Sunset & Extinguishment',
    description:
      '5 distinct entities & mechanics covering Reg. 4 & Sec. 68 (10% Board vs 25% SR, 2:1 debt-equity lower-of standalone/consolidated, free reserves & Finance Act 2024 deemed dividend tax), Reg. 6–11 (tender offer record date, 15% small-holder ≤₹2L reservation, escrow & 5-wd payout), Reg. 16–22 (open-market phase-out sunset, 75% utilisation & book-building), Reg. 4/24 & Sec. 70 (3-year default cure, subsidiary bar, 1-yr cool-off & 6-mo further-issue lock-out), and Reg. 11/24 & SH-11 (extinguishment, Sec. 69 CRR & SH-11/SH-15 audit).',
    buttonLabel: 'Open Buy-Back Chapter 7 Lab (5 Modules)',
    crossActTags: ['SEBI', 'Tax', 'Audit'],
    borderClass: 'border-amber-400/50',
    accentLeftClass: 'border-l-amber-400',
    kickerClass: 'text-amber-300',
    buttonClass: 'bg-amber-400 text-[#451a03] hover:bg-amber-300',
  },
  {
    id: 'sebi-ch8',
    track: 'sebi',
    callbackKey: 'onOpenSebiCh8',
    testId: 'open-sebi-ch8',
    storageKey: 'deepcase:sebi-ch8:v1',
    moduleCount: 5,
    kicker: 'CA Final Paper 4 · SEBI (Delisting of Equity Shares) Regulations, 2021 · 5 × 2-Hour Dual-Role Simulations',
    title: 'SEBI (Delisting) Regulations, 2021: 2:1 Vote, RBB, Fixed-Price, Compulsory & IBC',
    description:
      '5 distinct entities & mechanics covering Reg. 8–12 (same-day IPA, Peer-Reviewed CS 2-yr DD, PIT Reg. 3 SDD & 2:1 public Postal Ballot), Reg. 20–22 & 22A (SAST Reg. 8 Floor Price, RBB vs Fixed-Price +15%, 90% gate & Counter-Offer), Reg. 24–28 & 40 (100% escrow, 5-wd payout, 1-yr remaining exit, Sec. 236 contrast & 3/5-yr bar), Reg. 32–34 & SCRA Sec. 21A (Compulsory Panel, Valuer fair value, 10-yr promoter/WTD bar, ICDR Reg. 5 & 15-day SAT appeal), and Reg. 3(2)/35–37 (Small Co., Sec. 232 subsidiary merger & IBC Sec. 31 exemption).',
    buttonLabel: 'Open Delisting Chapter 8 Lab (5 Modules)',
    crossActTags: ['SEBI', 'IBC'],
    borderClass: 'border-rose-400/50',
    accentLeftClass: 'border-l-rose-400',
    kickerClass: 'text-rose-300',
    buttonClass: 'bg-rose-400 text-[#4c0519] hover:bg-rose-300',
  },
];

const TRACK_TABS: Array<{
  id: CaFinalTrackId;
  label: string;
  shortLabel: string;
  testId: string;
  packCount: number;
  moduleCount: number;
}> = [
  {
    id: 'companies',
    label: 'Companies Act Ch XI–XXIX',
    shortLabel: 'Companies Act',
    testId: 'ca-final-subtab-companies',
    packCount: 18,
    moduleCount: 102,
  },
  {
    id: 'ibc',
    label: 'IBC 2016',
    shortLabel: 'IBC 2016',
    testId: 'ca-final-subtab-ibc',
    packCount: 8,
    moduleCount: 44,
  },
  {
    id: 'sebi',
    label: 'SEBI & SCRA',
    shortLabel: 'SEBI & SCRA',
    testId: 'ca-final-subtab-sebi',
    packCount: 8,
    moduleCount: 46,
  },
];

function computePackProgress(storageKey: string, totalModules: number): {
  cmDone: number;
  bmDone: number;
  total: number;
} {
  const state = loadSecWiseState(storageKey);
  const entries = Object.values(state.modules);
  const cmDone = entries.filter((m) => Boolean(m.handoff?.cmCompleted || m.cm)).length;
  const bmDone = entries.filter((m) => Boolean(m.bm)).length;
  return {
    cmDone: Math.min(cmDone, totalModules),
    bmDone: Math.min(bmDone, totalModules),
    total: totalModules,
  };
}

export interface CaFinalHubSectionProps {
  callbacks: CaFinalHubCallbacks;
  defaultTrack?: CaFinalTrackId;
}

export const CaFinalHubSection: React.FC<CaFinalHubSectionProps> = ({
  callbacks,
  defaultTrack = 'companies',
}) => {
  const [activeTrack, setActiveTrack] = useState<CaFinalTrackId>(defaultTrack);
  const [selectedTag, setSelectedTag] = useState<'All' | CrossActTag>('All');
  const [storageVersion, setStorageVersion] = useState(0);

  useEffect(() => {
    const onStorage = () => setStorageVersion((v) => v + 1);
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onStorage);
    };
  }, []);

  const progressMap = useMemo(() => {
    const map: Record<string, { cmDone: number; bmDone: number; total: number }> = {};
    for (const pack of CA_FINAL_HUB_PACKS) {
      map[pack.id] = computePackProgress(pack.storageKey, pack.moduleCount);
    }
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageVersion]);

  const suiteTotals = useMemo(() => {
    let cm = 0;
    let bm = 0;
    let total = 0;
    for (const pack of CA_FINAL_HUB_PACKS) {
      const p = progressMap[pack.id];
      if (p) {
        cm += p.cmDone;
        bm += p.bmDone;
        total += p.total;
      }
    }
    return { cm, bm, total };
  }, [progressMap]);

  const trackPacks = useMemo(
    () => CA_FINAL_HUB_PACKS.filter((pack) => pack.track === activeTrack),
    [activeTrack],
  );

  const visiblePacks = useMemo(() => {
    if (selectedTag === 'All') return trackPacks;
    return trackPacks.filter((pack) => pack.crossActTags.includes(selectedTag));
  }, [trackPacks, selectedTag]);

  const trackTotals = useMemo(() => {
    let cm = 0;
    let bm = 0;
    let total = 0;
    for (const pack of trackPacks) {
      const p = progressMap[pack.id];
      if (p) {
        cm += p.cmDone;
        bm += p.bmDone;
        total += p.total;
      }
    }
    return { cm, bm, total };
  }, [trackPacks, progressMap]);

  return (
    <div className="space-y-5" data-testid="ca-final-tabbed-hub">
      {/* Unified Track Header & Sub-Tabs */}
      <section className="rounded-2xl border border-[#D4A448]/40 bg-[#0F1829] p-5 sm:p-6 shadow-md space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wide text-[#E7C878]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              CA Final Paper 4 · Unified Dual-Role Lab Suite
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
              34 Chapter Packs · 192 × 2-Hour Simulations
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Navigate Companies Act (Ch XI–XXIX), Insolvency &amp; Bankruptcy Code 2016, and SEBI &amp; SCRA regulations from one hub with live CM/BM role progress and cross-act filters.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#090F1D] px-3 py-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-[#E7C878]" aria-hidden="true" />
              ~2 hrs/module · ~{suiteTotals.total * 2} hrs total
            </span>
            <span
              data-testid="ca-final-suite-progress"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-3 py-1.5 text-emerald-200"
            >
              CM {suiteTotals.cm > 0 ? '✓' : '○'} {suiteTotals.cm}/{suiteTotals.total} | BM {suiteTotals.bm > 0 ? '✓' : '○'} {suiteTotals.bm}/{suiteTotals.total}
            </span>
          </div>
        </div>

        {/* 3 Track Sub-Tabs */}
        <div
          role="tablist"
          aria-label="CA Final Law Tracks"
          className="flex flex-wrap items-center gap-2 border-t border-slate-700/80 pt-4"
        >
          {TRACK_TABS.map((tab) => {
            const active = activeTrack === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={tab.testId}
                onClick={() => {
                  setActiveTrack(tab.id);
                }}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#D4A448] text-[#090F1D] shadow-sm'
                    : 'border border-slate-700 bg-[#090F1D] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-xs ${
                    active ? 'text-[#090F1D]/80' : 'text-slate-400'
                  }`}
                >
                  {tab.packCount} · ~{tab.moduleCount * 2}h
                </span>
              </button>
            );
          })}
        </div>

        {/* Cross-Act Filter Row + Active Track Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Filter by cross-act tag">
            <span className="mr-1 text-xs font-mono uppercase tracking-wide text-slate-400">
              Cross-Act:
            </span>
            {CROSS_ACT_FILTERS.map((tag) => {
              const active = selectedTag === tag;
              const matchCount =
                tag === 'All'
                  ? trackPacks.length
                  : trackPacks.filter((p) => p.crossActTags.includes(tag)).length;
              return (
                <button
                  key={tag}
                  type="button"
                  data-testid={`ca-final-filter-${tag.toLowerCase()}`}
                  aria-pressed={active}
                  onClick={() => setSelectedTag(tag)}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-sky-400 text-[#082032]'
                      : 'border border-slate-700 bg-[#090F1D]/80 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  <span>{tag}</span>
                  <span
                    className={`font-mono text-xs ${
                      active ? 'text-[#082032]/80' : 'text-slate-400'
                    }`}
                  >
                    {matchCount}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs font-mono text-slate-300">
            Track: CM {trackTotals.cm > 0 ? '✓' : '○'} {trackTotals.cm}/{trackTotals.total} | BM {trackTotals.bm > 0 ? '✓' : '○'} {trackTotals.bm}/{trackTotals.total}
          </p>
        </div>
      </section>

      {/* Pack Cards */}
      {visiblePacks.length === 0 ? (
        <div
          data-testid="ca-final-empty-filter"
          className="rounded-2xl border border-slate-700 bg-[#0F1829] p-8 text-center space-y-3"
        >
          <p className="text-sm text-slate-300">
            No chapters in this track are tagged with <span className="font-semibold text-white">{selectedTag}</span>.
          </p>
          <button
            type="button"
            onClick={() => setSelectedTag('All')}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
          >
            Reset Cross-Act Filter
          </button>
        </div>
      ) : (
        <div className="space-y-5" data-testid={`ca-final-track-panel-${activeTrack}`}>
          {visiblePacks.map((pack) => {
            const onOpen = callbacks[pack.callbackKey];
            const progress = progressMap[pack.id] ?? {
              cmDone: 0,
              bmDone: 0,
              total: pack.moduleCount,
            };
            const estimatedHours = pack.moduleCount * 2;
            if (!onOpen) return null;

            return (
              <section
                key={pack.id}
                data-testid={`ca-final-card-${pack.id}`}
                className={`rounded-2xl border ${pack.borderClass} bg-[#0F1829] p-5 sm:p-6 shadow-md border-l-4 ${pack.accentLeftClass} space-y-4`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <p className={`text-xs font-mono font-semibold uppercase tracking-wide ${pack.kickerClass}`}>
                      {pack.kicker}
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                      {pack.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {pack.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-testid={pack.testId}
                    onClick={onOpen}
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${pack.buttonClass}`}
                  >
                    <span>{pack.buttonLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Progress, Estimated Time & Cross-Act Tags */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/70 pt-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span
                      data-testid={`progress-${pack.id}`}
                      className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 ${
                        progress.cmDone > 0 || progress.bmDone > 0
                          ? 'border-emerald-500/50 bg-emerald-950/60 text-emerald-200'
                          : 'border-slate-700 bg-[#090F1D] text-slate-300'
                      }`}
                    >
                      CM {progress.cmDone > 0 ? '✓' : '○'} {progress.cmDone}/{progress.total} | BM {progress.bmDone > 0 ? '✓' : '○'} {progress.bmDone}/{progress.total}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#090F1D] px-2.5 py-1 text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-[#E7C878]" aria-hidden="true" />
                      ~2 hrs/module · {estimatedHours} hrs
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {pack.crossActTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedTag(tag)}
                        className={`rounded-md border px-2 py-0.5 text-xs font-mono transition-colors cursor-pointer ${
                          selectedTag === tag
                            ? 'border-sky-400 bg-sky-400/20 text-sky-200'
                            : 'border-slate-700 bg-[#090F1D] text-slate-300 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CaFinalHubSection;
