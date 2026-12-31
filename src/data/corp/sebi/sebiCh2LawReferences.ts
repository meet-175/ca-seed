import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH2_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'scra-ref-exchanges',
    moduleId: 'scra-m1-exchanges',
    citation: 'SCRA Sec. 2(h), 3–12 & 8A (Securities, Recognition, Demutualisation & Supersession)',
    actOrRules: 'SCRA 1956, Co. Act Sec. 2(81) & Depositories Act 1996',
    title: 'Definition of Securities, Stock Exchange Recognition, Corporatisation & Clearing Corp',
    summary:
      'SCRA **Sec. 2(h)** defines **"securities"** inclusively (shares, scrips, stocks, bonds, debentures, debenture stock, derivatives, units of CIS/mutual funds, govt securities, rights/interests, zero-coupon zero-principal instruments — cross-referenced verbatim by **Companies Act Sec. 2(81)**!). Under **Sec. 3–4**, stock exchanges apply to **Central Govt (powers delegated to SEBI)** for recognition; **Sec. 4A–4B** mandate **corporatisation & demutualisation** (separating ownership/management from trading rights, minimum **51% public shareholding** in stock exchanges!). Under **Sec. 5**, SEBI may **withdraw recognition** in public interest/trade interest after **notice & hearing** (saved contracts remain valid!). **Sec. 8A** establishes **Clearing Corporations** to transfer clearing/settlement duties with SEBI approval (min 51% by recognised exchange). **Sec. 11** empowers SEBI to **supersede the governing body** of a recognised stock exchange (after giving hearing!) for max period in order; **Sec. 12** allows **suspending business** of a stock exchange for **7 days at a time** (extendable). **Cross-links:** Co. Act Sec. 2(81) & Depositories Act, 1996 (demat fungibility & BO title).',
    effectiveFrom: '20 Feb 1957',
    sourceVerification:
      'Verified against SCRA Sec. 2(h), 3–12, 8A, Co. Act Sec. 2(81) & Depositories Act 1996.',
    status: 'VERIFIED',
  },
  {
    id: 'scra-ref-mps',
    moduleId: 'scra-m2-mps',
    citation: 'SCRR Rule 19(2)(b) & 19A (25% Minimum Public Shareholding & IPO Floors)',
    actOrRules: 'SCRR 1957, SEBI ICDR Reg. 2018, SAST Reg. 7(4) & IBC Sec. 31',
    title: 'Post-Issue Public Float Tiers, 3-Year / 12-Month MPS Cure & Approved Dilution Methods',
    summary:
      'Under **SCRR Rule 19(2)(b)**, IPO minimum public offer depends on **post-issue capital at offer price**: (i) **≤ ₹1,600 Cr** → **≥25%**; (ii) **> ₹1,600 Cr to ≤ ₹4,000 Cr** → **≥ ₹400 Cr**; (iii) **> ₹4,000 Cr to ≤ ₹1,00,000 Cr** → **≥10%**; (iv) **> ₹1,00,000 Cr** → **≥ ₹5,000 Cr + 5%** of excess over ₹1,00,000 Cr (must reach **10% in 2 yrs** & **25% in 5 yrs**!). For standard issuers listing below 25%, **Rule 19A(1)** mandates reaching **25% Minimum Public Shareholding (MPS)** within **3 YEARS** from listing. If public holding falls **below 25%** post-listing (e.g., takeover open offer), **Rule 19A(2)** gives **12 MONTHS** to restore 25%! **Post-IBC Resolution Plan (`Rule 19A(5)`)**: if public holding falls **below 10%**, must raise to **10% in 12 months** & **25% in 3 years** (min 5% float at all times!). **Approved SEBI MPS methods** (Master Circular): OFS, FPO, QIP, Rights/Bonus to **public shareholders ONLY** (promoters forego!), ESOP/sale up to 2%, etc. **Cross-links:** SEBI ICDR, SAST Reg. 7(4) (12m cure), & IBC Resolution Plan relaxation. Confirm latest SEBI Master Circular updates on SCRR Rule 19(2)(b) large-cap thresholds & MPS methods.',
    effectiveFrom: '18 Jun 2021',
    sourceVerification:
      'Confirm latest SEBI/SCRR notifications refining >₹1,00,000 Cr IPO float glide paths and approved MPS dilution methods.',
    status: 'VERIFY',
  },
  {
    id: 'scra-ref-contracts',
    moduleId: 'scra-m3-contracts',
    citation: 'SCRA Sec. 13–20 & SEBI Oct 2013 Notification (Spot Delivery, Derivatives & SHA Options)',
    actOrRules: 'SCRA 1956, Co. Act Sec. 58(2) & FEMA NDI Rules 2019',
    title: 'Valid Spot Delivery, Exchange Derivatives, Void Forwards & Permitted SHA Put/Call Options',
    summary:
      'Under **Sec. 13**, in notified areas contracts in securities are void unless made **between/through members of a recognised stock exchange** (except **Spot Delivery Contracts u/s Sec. 18(1)**!). **Spot Delivery Contract (`Sec. 2(i)`)**: actual delivery of securities + payment of price **on the same day OR next day (T+1)** (electronic transfer in demat counts!). **Sec. 18A** makes **Derivatives** legal & valid ONLY if **traded on a recognised stock exchange** & settled through its Clearing Corporation (OTC prohibited unless RBI-notified!). **Sec. 20** (omitted 1995 — historic trap!). **SEBI Notification (3 Oct 2013)** carved out **valid contracts in SHAs/JV agreements** for **pre-emption (ROFR/ROFO), tag-along, drag-along, & PUT/CALL OPTIONS** PROVIDED: (a) shares held **≥ 1 year** from date of agreement, (b) price paid per prevailing **market/fair value** (no *assured fixed return*!), & (c) settled by **actual delivery**! **Cross-links:** **Co. Act Sec. 58(2)** (securities of a **public company are freely transferable**; enforceable contract between shareholders!) & **FEMA NDI Rules** (non-resident put options strictly **no assured exit return** — DCF/fair-value cap!).',
    effectiveFrom: '03 Oct 2013',
    sourceVerification:
      'Verified against SCRA Sec. 2(i), 13–18A, SEBI Notification S.O. 184(E) (Oct 2013), Co. Act Sec. 58(2) & FEMA NDI Rules.',
    status: 'VERIFIED',
  },
  {
    id: 'scra-ref-listing-delist',
    moduleId: 'scra-m4-listing-delist',
    citation: 'SCRA Sec. 21, 21A, 22A & 22F (Listing Refusal, Delisting & 15-Day SAT Appeals)',
    actOrRules: 'SCRA 1956, Co. Act Sec. 40 & SEBI Delisting Reg. 2021',
    title: 'Mandatory Listing Permission, Compulsory Delisting & Strict 15-Day SAT Appeal Windows',
    summary:
      'Under **Sec. 21**, every entity whose securities are listed must comply with **listing conditions/LODR**! Under **Sec. 21A**, a recognised stock exchange may **compulsorily delist** securities on prescribed grounds (losses/net worth erosion, trading suspension >6m, promoter untraceability, non-compliance) — with **reasonable opportunity of hearing**! **CRITICAL 15-DAY APPEAL TRAP**: Under **Sec. 21A(2)** (delisting) AND **Sec. 22A** (stock exchange **refusal to list**), aggrieved party may appeal to **SAT within 15 DAYS** from receipt of order (extendable by **max 1 month / 30 days** for sufficient cause under proviso — contrast SEBI Act Sec. 15T **45 days** & SCRA Sec. 23L **45 days**!). Under **Sec. 22A**, if a company applies for listing & exchange refuses or **fails to dispose within 10 weeks**, **15-day appeal** lies to SAT! **Sec. 22F**: appeal from SAT to **Supreme Court** within **60 + 60 days** on **question of law**! **Cross-links:** **Co. Act Sec. 40(1)–(2)** (prospectus MUST name exchange(s); if **ANY named exchange refuses**, **entire allotment is VOID** — money refunded in 15 days!) & **SEBI (Delisting of Equity Shares) Reg. 2021** (10-yr exit offer obligation on promoters post-compulsory delisting!). Check latest SEBI Delisting Reg. 2021 fixed-price delisting amendments (2024–2025).',
    effectiveFrom: '25 Sep 2024',
    sourceVerification:
      'Confirm latest SEBI (Delisting of Equity Shares) Regulations, 2021 fixed-price/counter-offer circular refinements.',
    status: 'VERIFY',
  },
  {
    id: 'scra-ref-penalties-title',
    moduleId: 'scra-m5-penalties-title',
    citation: 'SCRA Sec. 23–23N & 27 (Penalties, Criminal Offences, Compounding & Dividend Title)',
    actOrRules: 'SCRA 1956, Co. Act Sec. 56 & Sec. 126 (Dividend in Abeyance)',
    title: '15-Day Dividend Lodgement Rule (Sec. 27), Sec. 23A–23H Penalties & Sec. 23M/23N',
    summary:
      'Under **Sec. 27(1)**, when shares are transferred **before record date**, the registered transferor can lawfully **receive & retain dividend** ONLY IF the transferee **FAILS to lodge** the transfer deed + share certificate with the company **within 15 DAYS** of dividend becoming due (extended if delay caused by post/death/company fault)! This meshes directly with **Co. Act Sec. 56** (60-day lodgement; company delivers cert in **1 month**) & **Co. Act Sec. 126** (**dividend kept in abeyance** pending disputed/incomplete transfer registration!). **SCRA Chapter VI Penalties**: **Sec. 23A** (failure to furnish info/books): **₹1L/day up to ₹1 Cr**; **Sec. 23B** (broker fails contract note): ₹1L–₹1 Cr; **Sec. 23C** (redress investor grievance): ₹1L/day up to ₹1 Cr; **Sec. 23E** (non-compliance with listing conditions / delisting): **₹5L to ₹25 Cr**; **Sec. 23G** (exchange fails returns): ₹5L–₹25 Cr; **Sec. 23H** (residuary): **up to ₹1 Cr**. **Sec. 23M** criminal contravention: **up to 10 years jail OR ₹25 Cr fine, OR BOTH**! **Sec. 23N** allows **compounding** via SAT/Court (same pattern as SEBI Sec. 24A). **Sec. 23L**: appeal to SAT within **45 days** against SEBI AO/exchange orders.',
    effectiveFrom: '12 Oct 2004',
    sourceVerification:
      'Verified against SCRA Sec. 23A–23N, Sec. 27, Co. Act Sec. 56 & Sec. 126.',
    status: 'VERIFIED',
  },
];
