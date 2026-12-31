import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH4_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'icdr-ref-ipo-elig',
    moduleId: 'icdr-m1-ipo-elig',
    citation: 'SEBI ICDR Reg. 5–7 (IPO Disqualifications, Profit Route vs. 75% QIB Route)',
    actOrRules: 'SEBI (ICDR) Reg. 2018, Co. Act Sec. 23/26/32, SCRA Rule 19(2)(b) & IBC Sec. 29A',
    title: 'Reg. 5 Bars, Reg. 6(1) Three-Year Profit Route & Reg. 6(2) Book-Building Alternative',
    summary:
      'Under **Reg. 5(1)**, an issuer is **ineligible to make an IPO** if: (a) issuer/promoter/promoter group/director/selling shareholder is **debarred by SEBI**; (b) promoter/director is also promoter/director of another **debarred company**; (c) issuer/promoter/director is a **wilful defaulter or fraudulent borrower** (paralleling **IBC Sec. 29A**); (d) promoter/director is a **fugitive economic offender (FEO)**! Under **Reg. 5(2)**, **NO outstanding convertible securities** (exceptions: **ESOPs** to employees & **fully paid-up mandatorily convertible securities** converted prior to RHP filing!). **Reg. 6(1) Profit Route** (ALL 4 required in each of 3 preceding full FYs): (i) **Net Tangible Assets ≥ ₹3 Cr** (**≤50% in monetary assets** — unless firm commitment to deploy in project; **OFS exempt** from 50% monetary cap!), (ii) **Average Operating Profit ≥ ₹15 Cr** (restated consolidated), (iii) **Net Worth ≥ ₹1 Cr**, & (iv) **if name changed in last 1 yr → ≥50% revenue from new activity!** Failing ANY prong pushes issuer to **Reg. 6(2) QIB Route**: **book-building ONLY**, with **≥75% allotted to QIBs** (failing which refund full subscription!). **Cross-links:** **Co. Act Sec. 23, 26 & 32 (RHP)**, **SCRR Rule 19(2)(b)** public offer size, & **IBC Sec. 29A**.',
    effectiveFrom: '11 Sep 2018',
    sourceVerification:
      'Verified against SEBI ICDR Reg. 5–7, Co. Act Sec. 23/26/32, SCRR Rule 19(2)(b) & IBC Sec. 29A.',
    status: 'VERIFIED',
  },
  {
    id: 'icdr-ref-mpc-lockin',
    moduleId: 'icdr-m2-mpc-lockin',
    citation: 'SEBI ICDR Reg. 14–22 (20% MPC, Ineligible Shares, Lock-In & OFS Caps)',
    actOrRules: 'SEBI (ICDR) Reg. 2018, Co. Act Sec. 42/62/63 & SEBI SAST Reg. 2011',
    title: 'Minimum Promoter Contribution (20%), 18m vs. 3-Yr Lock-In & Reg. 6(2) OFS Limits',
    summary:
      'Under **Reg. 14**, promoters must contribute **≥20% of post-issue capital** (**Minimum Promoter Contribution / MPC**) — shortfall up to **10%** may be met by **AIFs, FVCIs, scheduled banks, PFIs, insurers & non-individual public shareholders** (holding ≥5%, NOT becoming promoters!). **Ineligible shares for MPC (`Reg. 15`)**: (a) shares acquired **in last 3 years** for **consideration other than cash** (revaluation of assets / intangible assets) OR **bonus issued out of revaluation reserves** (also barred by **Co. Act Sec. 63(1) proviso!**); (b) shares acquired **in last 1 year** at a price **lower than issue price** (unless promoter pays the **difference**!); (c) **pledged securities** (`Reg. 15(1)(e)`!). **Lock-In (`Reg. 16–17`)**: MPC = **18 months** from allotment (**3 YEARS** if **>50% of issue proceeds** are for **capital expenditure for a project**!); **excess promoter holding** = **6 months** (1 year if capex >50% ``); **entire pre-IPO capital of non-promoters** = **6 months** (exempt: **ESOPs, AIF Cat I/II & FVCI** held ≥6m!). **OFS Cap for Reg. 6(2) issuers (`Reg. 8A`)**: >20% pre-issue holder may offer **max 50%** of holding; <20% holder may offer **max 10%** of pre-issue capital! **Cross-links:** **Co. Act Sec. 42/62**, **Sec. 63(1)** & **SAST Promoter Group**.',
    effectiveFrom: '13 Aug 2021',
    sourceVerification:
      'Confirm latest SEBI (ICDR) lock-in amendments (18m/3y MPC, 6m/1y excess promoter holding, and pre-IPO non-promoter exemptions).',
    status: 'VERIFY',
  },
  {
    id: 'icdr-ref-pricing-allot',
    moduleId: 'icdr-m3-pricing-allot',
    citation: 'SEBI ICDR Reg. 25–53 (DRHP, 105%–120% Band, Allocation, Anchor & T+3)',
    actOrRules: 'SEBI (ICDR) Reg. 2018, Co. Act Sec. 39–40 & ASBA/UPI Framework',
    title: '21-Day DRHP Comment, 105%–120% Price Band, 50/15/35 vs 75/15/10 & T+3 Listing',
    summary:
      'Under **Reg. 26**, **DRHP** stays open for **public comments for ≥21 days** (on SEBI/exchange/BRLM websites); **Price Band (`Reg. 29`)**: **Cap Price ≤ 120% of Floor Price** AND **≥ 105% of Floor Price** (mandatory **minimum 5% spread** between floor & cap!). **Allocation Buckets (`Reg. 32`)**: **Reg. 6(1) Profit Route** → **QIB ≤50% / NII ≥15% / RII ≥35%**; **Reg. 6(2) QIB Route** → **QIB ≥75% / NII ≤15% / RII ≤10%**! **Anchor Investors (`Sch. XIII`)**: up to **60% of QIB portion** (min **₹10 Cr** bid in main-board IPO); Lock-In = **50% for 30 days** & **remaining 50% for 90 days** from allotment! **Minimum Subscription (`Reg. 45` & `Co. Act Sec. 39`)**: **≥90%** of fresh issue offer (**OFS exempt** from 90% test!); failing which **refund within 4 working days** (Co. Act Sec. 39: 15 days)! **Mandatory `T+3` Listing Timeline** (eff. 1 Dec 2023): shares **allotted & listed within 3 working days** from issue close (`T+0` close → `T+3` trading)! **Cross-links:** **Co. Act Sec. 39–40** (separate bank account & dual-listing void rule) & **ASBA/UPI** (100% blocked funds).',
    effectiveFrom: '01 Dec 2023',
    sourceVerification:
      'Confirm latest SEBI (ICDR) circulars on T+3 IPO listing, Anchor Investor 30/90-day lock-in split, and NII 1/3rd–2/3rd sub-reservation.',
    status: 'VERIFY',
  },
  {
    id: 'icdr-ref-rights',
    moduleId: 'icdr-m4-rights',
    citation: 'SEBI ICDR Reg. 60–100 (Rights Issue, Fast-Track, RE Trading & Renunciation)',
    actOrRules: 'SEBI (ICDR) Reg. 2018, Co. Act Sec. 62(1)(a) & SEBI SAST Reg. 10(4)',
    title: 'Fast-Track Rights Eligibility, 7–30 Day Offer Window & Demat RE Renunciation',
    summary:
      'Under **Reg. 99**, a **Fast-Track Rights Issue** (NO prior SEBI observation letter needed on Draft Letter of Offer!) requires ALL conditions: (a) shares **listed ≥3 years**; (b) **average market cap of PUBLIC shareholding ≥ ₹250 Cr**; (c) **≥95% equity** held in **demat**; (d) **zero pending SEBI show-cause notices / adjudication / settlement defaults** (3-yr clean compliance!); (e) **no audit qualifications** for last 3 FYs (or restated/quantified)! **Rights Issue Open Period (`Reg. 87` & `Co. Act Sec. 62(1)(a)` / Rule 12A)**: **min 7 days** (reduced from 15 days eff. 2021!) to **max 30 days**! **Rights Entitlements (REs)**: credited in **demat** with a **separate temporary ISIN**, **tradable on stock exchanges** during the **RE renunciation window** (closes ≥3 working days before issue close!). **Unsubscribed portion**: Board may allot to existing applicants / renounces (disclosed in LOF) or specific investors (post-2025 flexible allotment framework ``). **Cross-links:** **Co. Act Sec. 62(1)(a)** & **SEBI SAST Reg. 10(4)** (exempt from open offer if promoter subscribes to entitlement; unsubscribed step-up exempt only if promoter holds max cap/no control change!).',
    effectiveFrom: '18 Jun 2021',
    sourceVerification:
      'Verified against SEBI ICDR Reg. 60–100, Co. Act Sec. 62(1)(a) & SAST Reg. 10(4).',
    status: 'VERIFIED',
  },
  {
    id: 'icdr-ref-pref-issue',
    moduleId: 'icdr-m5-pref-issue',
    citation: 'SEBI ICDR Reg. 158–170 (Preferential Issue, 90/10 VWAP, Reg. 166A & Warrants)',
    actOrRules: 'SEBI (ICDR) Reg. 2018, Co. Act Sec. 42/62(1)(c)/247, FEMA NDI & SAST',
    title: 'Relevant Date (30 Days Pre-GM), Higher of 90/10-TD VWAP, Valuer Report & 25% Warrants',
    summary:
      'Under **Reg. 161**, **Relevant Date** = **30 days prior to the date of the General Meeting** (if 30th day falls on weekend/holiday → preceding working day!). **Floor Price (`Reg. 164`)** for **frequently traded shares**: **HIGHER of**: (a) **90 trading days’ VWAP** preceding Relevant Date, OR (b) **10 trading days’ VWAP** preceding Relevant Date! **Valuation Report (`Reg. 166A`)**: mandatory **Registered Valuer (`Co. Act Sec. 247`)** report if preferential allotment **results in >5% post-issue shareholding OR change in control**! **Allotment Deadline (`Reg. 170`)**: complete allotment **within 15 days** of passing **Special Resolution** (if regulatory/SEBI/NCLT approval pending → 15 days from approval!) — failing which fresh SR required! **Lock-In (`Reg. 167`)**: **Promoters** = **18 months** (≤20% post-issue) / **6 months** (>20%); **Non-Promoters** = **6 months**! **Convertible Warrants (`Reg. 162 & 169`)**: max tenure **18 months** from allotment; **≥25% paid upfront** on allotment (balance 75% on exercise) — **25% FORFEITED if warrant lapses unexercised!** **Cross-links:** **Co. Act Sec. 42 & 62(1)(c)**, **Sec. 247 Valuer**, **FEMA NDI pricing floor** (higher of FEMA DCF vs ICDR floor!), & **SAST 25% / 5% creeping trigger**!',
    effectiveFrom: '14 Jan 2022',
    sourceVerification:
      'Verified against SEBI ICDR Reg. 158–170, Co. Act Sec. 42/62(1)(c)/247, FEMA NDI Rules & SAST Reg. 3.',
    status: 'VERIFIED',
  },
  {
    id: 'icdr-ref-qip-sme',
    moduleId: 'icdr-m6-qip-sme',
    citation: 'SEBI ICDR Reg. 171–179 & Ch. IX (QIP, Listed Bonus & SME IPO Migration)',
    actOrRules: 'SEBI (ICDR) Reg. 2018, Co. Act Sec. 42/63 & LODR SME Exemptions',
    title: '365-Day QIP SR, 2-Week VWAP −5%, Bonus 15d/2m Clock & SME Platform Migration',
    summary:
      '**QIP (`Reg. 171–179`)**: **QIB-only** placement by equity-listed company; **Special Resolution valid for 365 days** (no fresh GM within 1 yr!); **Floor Price (`Reg. 176`)** = **2-week VWAP** prior to Relevant Date (**Board opening date**!), with **max 5% discount** permitted (if approved in SR!); **Allottees**: issue **≤₹250 Cr** → **min 2 allottees**; **>₹250 Cr** → **min 5 allottees** (**no single allottee >50%!**); **Lock-In (`Reg. 178`)**: **1 year** (exception: **may sell on recognised stock exchange!**)! **NO allotment to promoters/relatives!** **Bonus Issue (`Reg. 293–295` & `Co. Act Sec. 63`)**: implement **within 15 days** of Board approval (if **NO shareholder approval** required by AoA) OR **within 2 months** of Board approval (**if shareholder approval required!**); **free reserves / securities premium / CRR only** (NO revaluation reserves!). **SME Platform IPO (`Ch. IX, Reg. 227–281`)**: **post-issue paid-up capital ≤ ₹25 Cr**; **min 100% underwritten** (min 15% by Merchant Banker!), **3-year market making**; **migration to Main Board** needs **2-year SME listing** + **SR with public-shareholder votes IN FAVOUR ≥ 2× votes AGAINST**! **Cross-links:** **Co. Act Sec. 42** (**QIBs excluded from 200-person cap!**), **Sec. 63**, & **LODR SME exemptions** (half-yearly results instead of quarterly!).',
    effectiveFrom: '11 Sep 2018',
    sourceVerification:
      'Verified against SEBI ICDR Reg. 171–179, 227–295, Co. Act Sec. 42/63 & LODR Reg. 15(2) SME norms.',
    status: 'VERIFIED',
  },
];
