import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH5_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'sast-ref-triggers',
    moduleId: 'sast-m1-triggers',
    citation: 'SEBI SAST Reg. 3–4 (25% Initial, 5% Gross Creeping & Control Triggers)',
    actOrRules: 'SEBI (SAST) Reg. 2011, Co. Act Sec. 2(27), SCRA Rule 19A & ICDR',
    title: 'Initial 25% Trigger, Gross 5% Creeping Limit & Affirmative Veto Control Test',
    summary:
      'Under **Reg. 3(1)**, acquiring shares/voting rights entitling the acquirer (+ PACs) to **≥25% voting rights** triggers a **mandatory Open Offer (≥26%)**. Under **Reg. 3(2)**, an acquirer holding **≥25% but <75%** may acquire **up to 5% gross additional voting rights in ONE financial year** (**creeping acquisition**!) — **GROSS acquisitions are counted (`sales/disposals are NOT netted off!`)**! Any acquisition taking voting rights **beyond 75%** (`max permissible non-public shareholding` u/s **SCRA Rule 19A**) is **barred via market** (unless post-offer 12-month cure!). Under **Reg. 4**, acquiring **control** (even **with 0% shares!**) triggers a mandatory Open Offer — cross-linked verbatim to **Co. Act Sec. 2(27)** (*right to appoint majority of directors OR control management/policy decisions*). **Landmark *Subhkam Ventures* principle**: **purely protective negative/veto covenants** (blocking winding up, charter amendments, asset sales) do **NOT** constitute “control” — unlike **positive day-to-day operational control**! **Cross-links:** **SCRA Rule 19A** (75% ceiling), **Co. Act Sec. 2(27)** & **ICDR preferential allotment** (NO automatic SAST exemption!).',
    effectiveFrom: '22 Oct 2011',
    sourceVerification:
      'Verified against SEBI SAST Reg. 2(1)(e), 3(1)–(3), 4, Co. Act Sec. 2(27), SCRA Rule 19A & Subhkam Ventures principle.',
    status: 'VERIFIED',
  },
  {
    id: 'sast-ref-indirect-vol',
    moduleId: 'sast-m2-indirect-vol',
    citation: 'SEBI SAST Reg. 5–6 (Indirect Acquisition, 80% Deemed Direct & Voluntary Offer)',
    actOrRules: 'SEBI (SAST) Reg. 2011, FEMA NDI Rules & Co. Act Sec. 234',
    title: 'Three-Prong 80% Deemed Direct Test, 10% Interest & Voluntary Open Offer Rules',
    summary:
      'Under **Reg. 5(1)**, acquiring a **foreign/holding entity** that indirectly triggers Reg. 3/4 in an Indian listed target constitutes an **Indirect Acquisition**. Under **Reg. 5(2)**, it is a **Deemed Direct Acquisition** (same strict PA timing as direct!) if the Indian target accounts for **>80%** of **ANY ONE of 3 consolidated metrics**: (a) **proportionate Net Asset Value (NAV)**, (b) **proportionate Sales Turnover**, OR (c) **proportionate Market Capitalisation** (as % of total deal value)! For **non-deemed indirect acquisitions (`Reg. 8(3)`)**, offer price carries **10% p.a. simple interest** from date of primary-acquisition agreement to date of detailed public statement! **Voluntary Open Offer (`Reg. 6`)**: acquirer holding **≥25%** (but <75%) may voluntarily offer for **≥10% of total shares** — PROVIDED: (i) **zero acquisition** in preceding **52 weeks** (except bonus/rights/exempt), (ii) post-offer holding **≤75% MPS cap**, & (iii) **NO acquisition for 6 months post-offer** (except competing offer!). **Cross-links:** **Cross-border M&A (`Co. Act Sec. 234`)** & **FEMA NDI pricing floor**.',
    effectiveFrom: '22 Oct 2011',
    sourceVerification:
      'Verified against SEBI SAST Reg. 5(1)–(2), 6, 8(3), Co. Act Sec. 234 & FEMA NDI Rules.',
    status: 'VERIFIED',
  },
  {
    id: 'sast-ref-pricing-size',
    moduleId: 'sast-m3-pricing-size',
    citation: 'SEBI SAST Reg. 7–8 (26% Offer Size, 60-TD VWAP & Non-Compete Add-Back)',
    actOrRules: 'SEBI (SAST) Reg. 2011, Co. Act Sec. 247 & FEMA NDI Pricing',
    title: 'Minimum 26% Size, Frequently vs Infrequently Traded Pricing & Highest-Of Rule',
    summary:
      'Under **Reg. 7(1)**, mandatory Open Offer size = **≥26% of Total Shares** (**diluted voting capital** computed as of **10th working day from closure of tendering period** — includes ESOPs/convertibles due in that window!). **Frequently Traded (`Reg. 2(1)(j)`)**: traded turnover in **preceding 12 calendar months ≥ 10%** of total shares of that class! For **frequently traded shares (`Reg. 8(2)`)**, offer price MUST be **HIGHEST of**: (a) **Negotiated Price** (SPA), (b) **Volume-Weighted Avg Price (VWAP)** of acquisitions during **52 weeks** preceding PA, (c) **Highest price** paid during **26 weeks** preceding PA, AND (d) **60-trading-day VWAP** immediately preceding PA! **Infrequently traded (`<10%`)**: replace 60-TD VWAP with **valuation parameter** (book value, comparable trading multiples, DCF by **Merchant Banker / Registered Valuer u/s Co. Act Sec. 247**)! **Non-Compete Fee (`Reg. 8(7)`)**: any **separate non-compete / control premium** paid to sellers **MUST be added back** into offer price (no side-door premium to promoters!)! **Cross-links:** **Co. Act Sec. 247 Valuer** & **FEMA NDI pricing floor**.',
    effectiveFrom: '22 Oct 2011',
    sourceVerification:
      'Verified against SEBI SAST Reg. 2(1)(j), 7(1), 8(2), 8(7), Co. Act Sec. 247 & FEMA NDI Rules.',
    status: 'VERIFIED',
  },
  {
    id: 'sast-ref-process-escrow',
    moduleId: 'sast-m4-process-escrow',
    citation: 'SEBI SAST Reg. 13–22 & 26(6) (PA, DPS, DLOF, Escrow & IDC Advice)',
    actOrRules: 'SEBI (SAST) Reg. 2011, LODR Reg. 30 & Co. Act Sec. 149',
    title: 'Open-Offer Clock, 25%/10% Escrow Tiers, 15-WD Competing Offer & IDC Committee',
    summary:
      'Strict **SAST Execution Clock**: **(1) Public Announcement (`Reg. 13`)**: **same working day** of signing SPA / trigger; **(2) Escrow Account (`Reg. 17`)**: funded **≥2 working days prior to DPS** — **25% on first ₹500 Cr** + **10% on balance consideration >₹500 Cr** (**100%** cash deposit for **conditional offer** u/s Reg. 19!); **(3) Detailed Public Statement (`DPS`, `Reg. 13(4)`)**: **within 5 working days** of PA (in English/Hindi/regional dailies); **(4) Draft Letter of Offer (`DLOF`, `Reg. 16`)**: file with **SEBI within 5 working days of DPS**; **(5) Competing Offer (`Reg. 20`)**: open **within 15 working days from date of DPS** (same target, size ≥ rival + acquirer’s shares!); **(6) Target Independent Directors Committee (`IDC`, `Reg. 26(6)`)**: publish **written reasoned recommendation** **≥2 working days before tendering opens** (free from promoter influence — **Co. Act Sec. 149 fiduciary duty**!); **(7) Reg. 22**: **NO SPA share transfer** until offer completes (**except** if **100% cash escrow** deposited + **21 wd elapsed**!). **Cross-links:** **LODR Reg. 30** & **Co. Act Sec. 149**.',
    effectiveFrom: '22 Oct 2011',
    sourceVerification:
      'Verified against SEBI SAST Reg. 13–22, 26(6), LODR Reg. 30 & Co. Act Sec. 149.',
    status: 'VERIFIED',
  },
  {
    id: 'sast-ref-exemptions',
    moduleId: 'sast-m5-exemptions',
    citation: 'SEBI SAST Reg. 10–11 (Automatic vs. SEBI-Granted Exemptions)',
    actOrRules: 'SEBI (SAST) Reg. 2011, Co. Act Sec. 230–232, IBC Sec. 31 & ICDR',
    title: 'Inter-Se Promoter 3-Yr/25% Cap, NCLT 33% Continuity & IBC Sec. 31 Carve-Out',
    summary:
      'Under **Reg. 10(1)**, **automatic exemptions** (NO SEBI order needed, only **4 wd prior intimation + 4 wd post-report** u/s `Reg. 10(5)–(7)`!) apply strictly when conditions are met: **(a) Inter-se Promoter / Immediate Relative Transfers (`Reg. 10(1)(a)`)**: transferor & transferee named as **promoters ≥3 years**, AND acquisition price **≤125% (`25%` premium cap)** of 60-TD VWAP! **(b) NCLT Scheme of Arrangement (`Reg. 10(1)(d)(ii)–(iii)`)**: cash component **≤25%** AND **existing shareholders of target hold ≥33% voting rights** in combined entity! **(c) IBC Sec. 31 Resolution Plan (`Reg. 10(1)(da)`)**: acquisition pursuant to **NCLT-approved IBC Resolution Plan** is **EXEMPT from open offer** (even if 90% stake acquired — subject to **SCRR Rule 19A(5)** MPS glide path!)! **(d) Rights Issue (`Reg. 10(4)`)**: exempt for entitlement (+ conditional unsubscribed step-up!). **Reg. 11**: **SEBI discretionary exemption** (application + fee → **Takeover Panel** recommendation) for non-standard restructurings in public interest! **Cross-links:** **Co. Act Sec. 230–232**, **IBC Sec. 31** & **ICDR Rights**. Confirm latest SEBI Takeover Panel & IBC Sec. 31 delisting/exemption circular updates.',
    effectiveFrom: '14 Aug 2017',
    sourceVerification:
      'Confirm latest SEBI (SAST) Reg. 10(1)(da) & Reg. 11 exemption circulars affecting IBC Resolution Plans.',
    status: 'VERIFY',
  },
  {
    id: 'sast-ref-disclosures',
    moduleId: 'sast-m6-disclosures',
    citation: 'SEBI SAST Reg. 29–31 (Shareholding, Encumbrance / NDU & Annual Filing)',
    actOrRules: 'SEBI (SAST) Reg. 2011, Co. Act Sec. 89/90 BEN-2, PIT Form C & Sec. 15A(b)',
    title: '5%/±2% 2-WD Disclosures, 7-WD Encumbrance/NDU & Annual Unencumbered Cert.',
    summary:
      '**Reg. 29(1) Initial Trigger**: acquirer (+ PACs) hitting **≥5% voting rights** must disclose to **stock exchanges & target** **within 2 working days**! **Reg. 29(2) Change Trigger**: existing **≥5%** holder making **acquisition OR disposal changing holding by ≥2% (`±2%`)** (even if **dropping below 5%!**) must disclose **within 2 working days** (**System-Driven Disclosures** cover electronic trades, **off-market / physical / convertibles** still manually tracked!). **Reg. 31(1)–(2) Encumbrance**: promoters must disclose **creation, invocation, OR release** of **pledge, lien, OR Non-Disposal Undertaking (NDU)** (**broadened 2019!**) **within 7 working days**! **Reg. 31(3)**: detailed reasons if **promoter encumbrance > 50% of promoter holding OR > 20% of total share capital**! **Reg. 31(4) Annual Declaration**: promoters must declare **within 7 working days of FY end** that they **made NO undisclosed encumbrance** during the FY! **Cross-links:** **Co. Act Sec. 89/90 (`BEN-2` SBO)**, **SEBI PIT Form C** (`>₹10L` in calendar quarter, **2 trading days**!), & **SEBI Act Sec. 15A(b)** (`₹1L/day up to ₹1 Cr`!).',
    effectiveFrom: '29 Jul 2019',
    sourceVerification:
      'Verified against SEBI SAST Reg. 29–31, Co. Act Sec. 89/90, PIT Reg. 7(2) & SEBI Act Sec. 15A(b).',
    status: 'VERIFIED',
  },
];
