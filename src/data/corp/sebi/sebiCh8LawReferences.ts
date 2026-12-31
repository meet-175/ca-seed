import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH8_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'dl-ref-init-gov',
    moduleId: 'delist-m1-init-gov',
    citation: 'SEBI Delisting Reg. 8–12 (IPA, Peer-Reviewed CS DD & 2:1 Public Vote)',
    actOrRules: 'SEBI (Delisting of Equity Shares) Reg. 2021, Co. Act Sec. 110, PIT Reg. 3 & LODR Reg. 30',
    title: 'Initial Public Announcement, 2-Year CS Due Diligence & 2:1 Public Postal Ballot',
    summary:
      'Under **SEBI (Delisting of Equity Shares) Regulations, 2021 (Reg. 8–12)**: **(1) Initial Public Announcement (`IPA`, Reg. 8)**: acquirer/promoter announces intention on **same day** via Manager to the Offer to stock exchanges & target (`triggering LODR Reg. 30 immediate disclosure`!). **(2) Due Diligence (`Reg. 10`)**: Board appoints a **Peer-Reviewed Company Secretary (`PCS`)** within **21 days** of IPA to examine **2 years** of share dealings by acquirer, promoter group & related entities (checking SEBI Act, SCRA, fraudulent/unfair trade practices & UPSI!). **(3) Board Approval (`Reg. 10(4)`)**: within **21 days** of IPA, Board certifies compliance (`incl. that delisting is in shareholders’ interest`). **(4) Special Resolution via Postal Ballot (`Reg. 11`)**: **e-voting / postal ballot u/s Co. Act Sec. 110**, **ONLY** valid if **votes cast by PUBLIC shareholders IN FAVOUR ≥ `2×` votes cast by PUBLIC shareholders AGAINST** (`Reg. 11(4)` — **promoter votes excluded!**). **(5) In-Principle Approval (`Reg. 12`)**: apply to stock exchanges within **15 working days** of passing SR! **Cross-links:** **Co. Act Sec. 110** (postal ballot), **SEBI PIT Reg. 3** (UPSI legitimate-purpose SDD during DD), **LODR Reg. 30** (same-day disclosure).',
    effectiveFrom: '10 Jun 2021',
    sourceVerification:
      'Verified against SEBI Delisting Reg. 8–12 (2021), Co. Act Sec. 110, PIT Reg. 3 & LODR Reg. 30.',
    status: 'VERIFIED',
  },
  {
    id: 'dl-ref-pricing-rbb',
    moduleId: 'delist-m2-pricing-rbb',
    citation: 'SEBI Delisting Reg. 20–22 & 22A (RBB, Fixed-Price, 90% Gate & Counter-Offer)',
    actOrRules: 'SEBI (Delisting) Reg. 2021 (2024 Amendment) & SEBI (SAST) Reg. 8',
    title: 'SAST Reg. 8 Floor Price, RBB vs Fixed-Price (+15%), 90% Success & Counter-Offer',
    summary:
      'Under **Reg. 20–22 & 22A**: **(1) Floor Price (`Reg. 20(2)`)**: determined per **SEBI (SAST) Reg. 8** parameters (*60-trading-day VWAP for frequently traded shares, negotiated/highest price in prior 26 wks, valuation report for infrequently traded shares, adjusted fair value*). **(2) Reverse Book Building (`RBB`, Reg. 20–21)**: public shareholders bid at/above floor; **Discovered Price** = price at which shareholding tendered takes acquirer **+ tendered shares to `≥90%`** of total issued shares (`excluding cust./non-voting depository receipts, shares held by trust for ESOP, etc.`). **(3) Fixed-Price Delisting Route (2024 Amendment ``)**: available for **frequently traded shares** — acquirer offers a **fixed price ≥ `15%` premium over the Floor Price** (`no RBB discovery!`), subject to same **90% threshold**! **(4) Counter-Offer (`Reg. 22(4)` / `22A` ``)**: if **Discovered Price** is **rejected** by acquirer (`within 2 working days`), acquirer may make **one Counter-Offer** — **not less than book value** (`post-2024: if public shareholding tendered ≥50% of public shares & combined shareholding reaches ≥75%, counter-offer floor linked to VWAP of bids reaching 50% milestone!`). **Cross-links:** **SAST Reg. 8** floor price computation.',
    effectiveFrom: '25 Sep 2024',
    sourceVerification:
      'Confirm exact SEBI (Delisting of Equity Shares) (Amendment) Regulations, 2024 thresholds for Fixed-Price Delisting (15% premium over floor price for frequently traded shares) and revised Reg. 22A Counter-Offer (≥75% combined & ≥50% public tendered).',
    status: 'VERIFY',
  },
  {
    id: 'dl-ref-idc-exit',
    moduleId: 'delist-m3-idc-exit',
    citation: 'SEBI Delisting Reg. 24–28 & 40 (Escrow, 5-WD Pay, 1-Yr Exit & Cool-Off)',
    actOrRules: 'SEBI (Delisting) Reg. 2021, Co. Act Sec. 236 & Sec. 56',
    title: '100% Escrow Funding, 5-WD Payment, 1-Year Minority Exit & 3/5-Yr Re-Listing Bar',
    summary:
      'Under **Reg. 14, 24–28 & 40**: **(1) Escrow Account (`Reg. 14`)**: open **25%** before Detailed Public Announcement (`DPA`), top up to **`90%` before bidding opens**, and **`100%` immediately on acceptance of Discovered/Fixed Price** (strictly earmarked!). **(2) Payment (`Reg. 24`)**: pay accepting public shareholders **within `5 working days`** of closure / price acceptance; return unaccepted shares! **(3) 1-Year Post-Delisting Exit Window (`Reg. 26`)**: **remaining non-tendering minority shareholders** have the **RIGHT to tender their shares to the acquirer at the SAME final Exit Price** for **`1 FULL YEAR`** from date of delisting (**funded via bank guarantee / escrow!**). **(4) Re-Listing Cooling-Off (`Reg. 40`)**: **voluntarily delisted equity** **CANNOT apply for re-listing for `3 YEARS`** (**`5 YEARS`** for **compulsorily delisted** companies; **exceptions**: NCLT/IBC resolution plan, BIFR-type revival!). **Cross-links:** **Co. Act Sec. 236** (unlisted minority squeeze-out at 90% holding, fair valuer pricing — *distinct from SEBI voluntary 1-yr put right!*), **Co. Act Sec. 56** (share transfer/transmission execution & demat compliance).',
    effectiveFrom: '10 Jun 2021',
    sourceVerification:
      'Verified against SEBI Delisting Reg. 14, 24–28 & 40 (2021), Co. Act Sec. 236 & Sec. 56.',
    status: 'VERIFIED',
  },
  {
    id: 'dl-ref-compulsory',
    moduleId: 'delist-m4-compulsory',
    citation: 'SEBI Delisting Reg. 32–34 & SCRA Sec. 21A (Panel, Fair Value & 10-Yr Bar)',
    actOrRules: 'SEBI (Delisting) Reg. 2021, SCRA Sec. 21A & SEBI (ICDR) Reg. 5',
    title: 'Compulsory Delisting Grounds, Valuer Exit Price, 15-Day SAT Appeal & 10-Yr Bar',
    summary:
      'Under **Reg. 32–34 & SCRA Sec. 21A**: **(1) Grounds (`Reg. 32` + SCRR Rule 21)**: Stock Exchange Delisting Panel (headed by **retired Judge / nominee + SEBI/exchange reps + independent rep**) may compulsorily delist for **persistent non-compliance, trading suspension > `6 MONTHS`**, losses eroding net worth + no trading, or promoter conviction/disqualification — after **reasonable opportunity to be heard + public notice!** **(2) Fair Value Exit Price (`Reg. 33`)**: **Independent Valuer** (*from exchange empanelled panel*) determines **fair value** of equity shares; **promoters MUST acquire public shares at that fair value**! **(3) Consequences (`Reg. 34`)**: **(a)** **Promoters, Whole-Time Directors (`WTDs`) & group companies** are **BARRED from accessing securities markets OR seeking re-listing for `10 YEARS`!** **(b)** Promoter **shares FROZEN** until public exit paid! **(c)** **5-year re-listing bar** on the company (`Reg. 40(1)(b)`!). **(4) Appeal (`SCRA Sec. 21A(2)`)**: aggrieved company/investor may appeal to **SAT within `15 DAYS`** of the exchange delisting order (extendable up to **1 month** on sufficient cause!). **Cross-links:** **SCRA Sec. 21A** (15-day SAT appeal), **SEBI ICDR Reg. 5** (promoter debarment blocks IPO/FPO/rights!).',
    effectiveFrom: '10 Jun 2021',
    sourceVerification:
      'Verified against SEBI Delisting Reg. 32–34 & 40, SCRA Sec. 21A, SCRR Rule 21 & SEBI ICDR Reg. 5.',
    status: 'VERIFIED',
  },
  {
    id: 'dl-ref-special-delist',
    moduleId: 'delist-m5-special-delist',
    citation: 'SEBI Delisting Reg. 3(2), 35–37 (Small Co., Sec. 232 Subsidiary & IBC Sec. 31)',
    actOrRules: 'SEBI (Delisting) Reg. 2021, Co. Act Sec. 232, IBC Sec. 31 & LODR Reg. 37',
    title: 'Simplified Small-Co. Delisting, Parent-Sub Merger & Automatic IBC Exemption',
    summary:
      'Special pathways under **SEBI Delisting Reg. 2021**: **(1) Small Companies (`Reg. 35`)**: **simplified delisting WITHOUT RBB** if: **(a)** paid-up capital **≤ `₹10 Crore` AND net worth ≤ `₹25 Crore`** (as on latest audited FY), **(b)** **infrequently traded** (shares not traded ≥10% in prior 12m), **(c)** **not suspended** for non-compliance in last 3 yrs, **(d)** **90% public shareholders give `positive written consent`**, & **(e)** **Merchant Banker + exchange** pricing! **(2) Delisting of Listed Subsidiary (`Reg. 37`)**: via **Co. Act Sec. 232 Scheme of Arrangement** with **listed holding company** (`same line of business`, **2:1 public vote of subsidiary + both companies listed ≥3 yrs + no adverse exchange observation u/r LODR Reg. 37!**) — **NO RBB required**; shareholders receive **holding company shares**! **(3) IBC Sec. 31 Resolution Plan (`Reg. 3(2)`)**: **COMPLETE EXEMPTION** from Delisting Regulations (Chapters II–VI) when delisting is approved **under NCLT-approved Resolution Plan u/s IBC Sec. 31**, **PROVIDED** it sets out exit procedure & **public shareholders receive at least `liquidation value` (NOT less than promoter exit!)**, and **re-listing 3/5-yr bar waived**! **Cross-links:** **Co. Act Sec. 232**, **IBC Sec. 31**, **SEBI LODR Reg. 37**.',
    effectiveFrom: '10 Jun 2021',
    sourceVerification:
      'Verified against SEBI Delisting Reg. 3(2), 35 & 37 (2021), Co. Act Sec. 232, IBC Sec. 31 & LODR Reg. 37.',
    status: 'VERIFIED',
  },
];
