import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH7_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'bb-ref-limits-sources',
    moduleId: 'bb-m1-limits-sources',
    citation: 'SEBI Buy-Back Reg. 4 & Co. Act Sec. 68–69 (Limits, Sources & 2:1 D/E)',
    actOrRules: 'SEBI (Buy-Back of Securities) Reg. 2018, Co. Act Sec. 68–70 & Income-tax Act',
    title: '10% Board vs 25% SR Caps, Lower of Standalone/Consol, 2:1 Debt-Equity & Tax',
    summary:
      'Under **Sec. 68(2) & Buy-Back Reg. 4**: buy-back must be authorised by **Articles**, funded **ONLY** out of **(i) Free Reserves, (ii) Securities Premium, or (iii) proceeds of earlier issue of *different* kind of shares** (**NEVER borrowings!**), and **all shares MUST be fully paid-up**. **Maximum size**: **≤10%** of (`Paid-up Equity Capital + Free Reserves`, incl. Securities Premium) via **Board Resolution**, OR **≤25%** via **Special Resolution (SR)** (*max 25% of paid-up equity share capital in any ONE FY!*). Under **SEBI Reg. 4(i)**, limits are tested on **BOTH standalone AND consolidated audited financials — whichever is LOWER applies!** **Post-buyback Debt-Equity Ratio (`Reg. 4(ii)` / `Sec. 68(2)(d)`)**: secured + unsecured debts **MUST NOT exceed `2×` post-buyback `(PUC + Free Reserves)`** (test BOTH standalone & consolidated!). **1-year cooling-off (`Sec. 68(2)` proviso)**: no fresh buy-back offer within **1 year** of completion of preceding offer. **Cross-links:** **Co. Act Sec. 69** (CRR transfer of nominal value), **Finance Act 2024** (*buy-back proceeds taxed as **deemed dividend** in shareholders’ hands u/s Sec. 2(22)(f) eff. 1 Oct 2024 — cost of acquisition becomes capital loss!*). Confirm Finance Act 2024 / 2025 Income-tax Sec. 2(22)(f) TDS & cost-loss mechanics for Dec 2026 exams.',
    effectiveFrom: '11 Sep 2018',
    sourceVerification:
      'Confirm latest Finance Act 2024/2025 buy-back deemed-dividend taxation (Sec. 2(22)(f) / Sec. 194 TDS) effective 1 Oct 2024.',
    status: 'VERIFY',
  },
  {
    id: 'bb-ref-tender-offer',
    moduleId: 'bb-m2-tender-offer',
    citation: 'SEBI Buy-Back Reg. 6–11 (Tender Offer, 15% Small-Holder & Escrow)',
    actOrRules: 'SEBI (Buy-Back) Reg. 2018, Co. Act SH-8/9/11, LODR Reg. 42 & SAST 10(3)',
    title: 'Record Date, 15% ≤₹2L Reservation, 25%/10% Escrow (₹100 Cr Slab) & 7-WD Burn',
    summary:
      'Under **Reg. 6–11 (`Tender Offer Route`)**: **(1) Record Date (`LODR Reg. 42`)**: determines eligible shareholders & **Small Shareholders** (*holding shares of market value **`≤ ₹2 Lakh`** on Record Date*!). **(2) 15% Reservation (`Reg. 6`)**: **15% of buy-back size** (*OR actual entitlement of small shareholders, whichever is **HIGHER**!*) reserved for Small Shareholders! **(3) Escrow (`Reg. 9(xi)`)**: **`25%` of consideration up to `₹100 Crore` + `10%` on balance `> ₹100 Crore`** (**NOTE**: ₹100 Cr slab vs SAST’s ₹500 Cr slab!). **(4) Letter of Offer (`LoF`)**: dispatched within **2 wd of Record Date** (post-2023 streamlined direct-dispatch without SEBI draft review!); tendering window open **5 working days**! **(5) Extinguishment (`Reg. 11`)**: destroy/extinguish within **7 working days** of completion! **Cross-links:** **Co. Act `SH-8`** (LoF), **`SH-9`** (Declaration of Solvency, **verified by ≥2 directors incl. MD**, valid 1 yr!), **`SH-11`** (return in 30d), & **SAST Reg. 10(3)** (*passive promoter voting % jump exempt if promoter didn’t vote FOR / reduces within 90 days!*).',
    effectiveFrom: '09 Mar 2023',
    sourceVerification:
      'Verified against SEBI Buy-Back Reg. 6–11 (2023 Amendments), Co. Act Rules 17 (SH-8/9/11), LODR Reg. 42 & SAST Reg. 10(3).',
    status: 'VERIFIED',
  },
  {
    id: 'bb-ref-open-market',
    moduleId: 'bb-m3-open-market',
    citation: 'SEBI Buy-Back Reg. 16–22 (Open Market Phase-Out & Book-Building)',
    actOrRules: 'SEBI (Buy-Back) Reg. 2018 (2023 Amendment), PIT Reg. 4 & SCRA Rule 19A',
    title: '75% Utilisation, Zero Promoter Entry, 1 Apr 2025 Sunset & MPS Floor',
    summary:
      'Under **Reg. 16–21 (`Open Market via Stock Exchanges`)**: **(1) Promoters / persons in control are STRICTLY BARRED** from participating! **(2) Minimum Utilisation**: **≥75%** of earmarked maximum amount must be utilised (*raised from 50% by 2023 amendment; 40% minimum in first half of window!*). **(3) Phased Sunset (`Reg. 4(iv)` — 2023 Amendment)**: maximum cap for Open Market via stock exchanges stepped down — **15%** (FY24) → **10%** (FY25) → **`0%` / phased out from `1 April 2025`!** (**Book-Building route** & **Tender Offer** remain available!). **Cross-links:** **SEBI (PIT) Reg. 4 & Sch. B** (insiders/company cannot run open-market buy-back while possessing UPSI / inside blackout traps!), & **SCRA Rule 19A** (buy-back MUST NOT drop public shareholding below **`25% MPS`**!). Confirm SEBI (Buy-Back of Securities) Amendment Regulations, 2023 effective sunset of Stock Exchange Open Market route on 1 Apr 2025.',
    effectiveFrom: '01 Apr 2025',
    sourceVerification:
      'Confirm exact SEBI (Buy-Back) (Amendment) Reg. 2023 sunset mechanics for Open Market through stock exchanges w.e.f. 1 Apr 2025.',
    status: 'VERIFY',
  },
  {
    id: 'bb-ref-prohibitions',
    moduleId: 'bb-m4-prohibitions',
    citation: 'SEBI Buy-Back Reg. 4 & 24 + Co. Act Sec. 70 (Bans, Defaults & Lock-Out)',
    actOrRules: 'SEBI (Buy-Back) Reg. 2018, Co. Act Sec. 63, 70 & SEBI (ICDR) Reg. 2018',
    title: '6-Mo Further-Issue Ban, 3-Yr Default Cure, No Subsidiary Buy-Back & No Exit',
    summary:
      'Under **Co. Act Sec. 70(1)**: company **SHALL NOT buy back** (a) **through any subsidiary company** (incl. own subsidiary!), (b) **through any investment company / group of investment companies**, OR (c) if **default is subsisting** in repayment of **deposits, interest, redemption of debentures/preference shares, dividend, or term loan** to bank/FI — **UNLESS** default is **remedied AND `3 YEARS` have elapsed** since ceasing to subsist! Also barred if **non-compliant with Sec. 92 (Annual Return), Sec. 123 (Dividend), Sec. 127 (Dividend default), or Sec. 129 (Financial Statements)**! Under **Reg. 24(i)(b) & Sec. 68(8)**: **NO further issue of SAME KIND of shares/securities within `6 MONTHS`** of buy-back completion (**exceptions**: **Bonus issue `Sec. 63`**, ESOPs, sweat equity, conversion of pre-existing warrants/debt!). Under **Reg. 24(i)(d)**: **NO withdrawal of Public Announcement (`PA`)** once made! **Cross-links:** **Co. Act Sec. 63** (Bonus exception), **Sec. 70** & **SEBI ICDR further-issue bar**.',
    effectiveFrom: '11 Sep 2018',
    sourceVerification:
      'Verified against SEBI Buy-Back Reg. 4 & 24, Co. Act Sec. 63, 68(8) & 70, and ICDR Reg.',
    status: 'VERIFIED',
  },
  {
    id: 'bb-ref-post-compliance',
    moduleId: 'bb-m5-post-compliance',
    citation: 'SEBI Buy-Back Reg. 11, 24 & Co. Act Sec. 69 / SH-11 (Extinguishment & CRR)',
    actOrRules: 'SEBI (Buy-Back) Reg. 2018, Co. Act Sec. 69, 129 (Sch. III) & Depositories',
    title: '7-Working-Day Extinguishment, CA/CS Cert., Sec. 69 CRR & 30-Day SH-11',
    summary:
      'Post-completion statutory cascade: **(1) Physical Destruction / Demat Extinguishment (`Reg. 11` / `Sec. 68(7)`)**: bought-back shares **MUST be extinguished within `7 working days` of completion** (*through **NSDL/CDSL** for demat shares!*). **(2) Extinguishment Certificate (`Reg. 11(iii)`)**: jointly verified by **Merchant Banker, Statutory Auditor / Practising CA/CS, and two Directors** (incl. MD) — submitted to **SEBI & stock exchanges**! **(3) Capital Redemption Reserve (`CRR`, `Co. Act Sec. 69`)**: where buy-back is out of **Free Reserves or Securities Premium**, **transfer sum equal to `NOMINAL / FACE VALUE`** of bought-back shares (*NOT total buy-back outflow!*) to **CRR**! (**Permitted CRR use**: **ONLY paying up unissued shares as fully paid `BONUS` shares!**). **(4) Return of Buy-Back (`Form SH-11`, `Sec. 68(10)`)**: file with **ROC (MCA V3) & SEBI within `30 DAYS` of completion**, enclosing **`SH-15` compliance certificate**! **(5) Register (`Form SH-10`)** + **Schedule III equity disclosures (`Co. Act Sec. 129`)**.',
    effectiveFrom: '11 Sep 2018',
    sourceVerification:
      'Verified against SEBI Buy-Back Reg. 11 & 24, Co. Act Sec. 68(7), 68(10), 69, 129 (Sch. III) & Rules 17 (SH-10/11/15).',
    status: 'VERIFIED',
  },
];
