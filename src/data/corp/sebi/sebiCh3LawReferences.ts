import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH3_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'lodr-ref-board-reg17',
    moduleId: 'lodr-m1-board-reg17',
    citation: 'SEBI LODR Reg. 17 & 17A (Board Architecture, 75-Yr NED Rule & Directorship Caps)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 149, 152, 165 & 174',
    title: 'Listed Board Composition, Independent Woman Director, 3-Month Vacancy & 7-Listed Cap',
    summary:
      'Under **Reg. 17(1)**, a listed entity board must have an optimum mix of executive and non-executive directors with **≥50% NEDs** and at least **1 woman director** (**Top-1000** by market cap: **≥1 Independent Woman Director**). Independent Directors (IDs): **≥1/3rd** if Chair is Non-Executive (non-promoter), OR **≥1/2** if Chair is Executive **OR** a promoter / related to promoter/management! **Top-2000** entities need **≥6 directors** (`Reg. 17(1)(c)`). **75-Year Rule (`Reg. 17(1A)`)**: appointing or continuing a **Non-Executive Director aged ≥75 years** requires a **prior Special Resolution (SR)** with explanatory statement! **Quorum (`Reg. 17(2A)`)** for Top-2000 entities: **higher of 1/3rd of total strength OR 3 directors, including ≥1 ID** (stricter than Co. Act Sec. 174 which has no ID mandate!). **Vacancy (`Reg. 17(1E)` / `Reg. 25(6)`)**: fill **within 3 months** from date of vacancy. **Directorship Caps (`Reg. 17A`)**: max **7 listed entities** (equity); max **3** listed entities as ID if serving as **WTD/MD** in any listed entity (compare Co. Act Sec. 165: 20 total / 10 public). **Cross-links:** Co. Act Sec. 149 (1/3rd IDs), Sec. 152 (rotation — IDs excluded), Sec. 165 & Sec. 174.',
    effectiveFrom: '01 Dec 2015',
    sourceVerification:
      'Verified against SEBI LODR Reg. 17, 17(1A), 17(1E), 17(2A), 17A & Co. Act Sec. 149/152/165/174.',
    status: 'VERIFIED',
  },
  {
    id: 'lodr-ref-committees',
    moduleId: 'lodr-m2-committees',
    citation: 'SEBI LODR Reg. 18–21 (Audit, NRC, SRC & Risk Management Committees)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 177–178 & SA 260 / CARO 2020',
    title: 'Four Statutory Board Committees, Composition Ratios, Quorum & Meeting Gaps',
    summary:
      '**Audit Committee (`Reg. 18`)**: min **3 directors**, **≥2/3rd IDs** (compare Co. Act Sec. 177: mere majority!), all financially literate + ≥1 accounting/FM expert, **ID Chair**, **≥4 meetings/year**, max **120-day gap**, quorum = **higher of 2 members OR 1/3rd, with ≥2 IDs**! **NRC (`Reg. 19`)**: min **3 directors**, **ALL NEDs**, **≥2/3rd IDs** (compare Co. Act Sec. 178: ≥1/2 IDs!), **ID Chair** (listed co Chair may be member, NOT Chair!), **≥1 meeting/year**, quorum = higher of 2 or 1/3rd incl. ≥1 ID. **SRC (`Reg. 20`)**: min **3 directors**, **≥1 ID** (Top-1000 SR-shareholder norms: ≥2/3rd IDs if SR equity issued), **NED Chair**, **≥1 meeting/year**. **RMC (`Reg. 21`)**: mandatory for **Top-1000** by market cap (+ HVDLEs); min **3 members** with majority Board members incl. **≥1 ID** (≥2/3rd IDs if SR shares), **≥2 meetings/year**, max **210-day gap**! **Cross-links:** Co. Act Sec. 177–178 vs LODR stricter overlay; **SA 260** (TCWG communication) & **CARO 2020** fraud/internal audit reporting. Confirm latest SEBI LODR amendment on RMC meeting-gap calculation & applicability threshold (Top-1000 market cap / 3-year average).',
    effectiveFrom: '05 May 2021',
    sourceVerification:
      'Confirm latest SEBI (LODR) amendments on Reg. 21 RMC 210-day gap and Top-1000 applicability methodology.',
    status: 'VERIFY',
  },
  {
    id: 'lodr-ref-rpt-reg23',
    moduleId: 'lodr-m3-rpt-reg23',
    citation: 'SEBI LODR Reg. 2(1)(zb), 2(1)(zc) & 23 (Material RPT, Omnibus & Abstention)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 188, AOC-2 e-Form, Ind AS 24 & SA 550',
    title: 'Wider 10% Related Party Definition, Materiality Ceiling, ID-Only AC Vote & All-RP Abstention',
    summary:
      'Under **Reg. 2(1)(zb)**, a **Related Party** includes Co. Act Sec. 2(76) + Ind AS 24 + **ANY person/entity in Promoter/Promoter Group** + **ANY person/entity holding ≥10% equity** directly/beneficially! **Material RPT (`Reg. 23(1)` & Schedule XII, eff. 18 Dec 2025 — replacing the repealed flat ₹1,000 Cr cap)**: annual consolidated turnover **≤₹20,000 Cr → 10%**; **>₹20,000 Cr to ₹40,000 Cr → ₹2,000 Cr + 5%** of excess over ₹20,000 Cr; **>₹40,000 Cr → ₹3,000 Cr + 2.5%** of excess over ₹40,000 Cr, **capped at ₹5,000 Cr** (brand/royalty payments: **5%** of consolidated turnover!). **Prior Audit Committee Approval (`Reg. 23(2)`)**: **ONLY Independent Directors** on the Audit Committee can approve! **Subsidiary RPT trigger (`Reg. 23(2)(c)`)**: RPT where subsidiary is party (listed co is NOT) still needs listed-co AC approval if exceeding **10% of subsidiary’s standalone turnover**! **Omnibus approval**: valid max **1 year** (threshold **≤₹1 Cr** per transaction where need unforeseen; quarterly AC review!). **Prior Shareholder Approval (`Reg. 23(4)`)** for Material RPTs: **NO Related Party may vote to approve**, **even if NOT a party to that specific transaction** (stricter than Co. Act Sec. 188!). **Half-yearly disclosure (`Reg. 23(9)`)**: file **on the date of publication of standalone/consolidated financial results**! **Cross-links:** Co. Act Sec. 188 + **AOC-2 e-form (eff. 14 Jul 2025)**, **Ind AS 24**, & **SA 550**.',
    effectiveFrom: '18 Dec 2025',
    sourceVerification:
      'Verified against SEBI LODR Reg. 2(1)(zb), 23(1)–(9), Fifth Amendment Sch. XII (eff. 18 Dec 2025), Co. Act Sec. 188, AOC-2 e-form (14 Jul 2025), Ind AS 24 & SA 550.',
    status: 'VERIFIED',
  },
  {
    id: 'lodr-ref-subsidiary-24',
    moduleId: 'lodr-m4-subsidiary-24',
    citation: 'SEBI LODR Reg. 16(1)(c), 24 & 24A (Material Subsidiary & Secretarial Audit)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 129(3)/AOC-1, Sec. 180(1)(a) & Sec. 204 MR-3',
    title: '10% vs. 20% Material Subsidiary Thresholds, Asset-Disposal SR & 60-Day ASCR',
    summary:
      '**Material Subsidiary (`Reg. 16(1)(c)`)**: subsidiary whose **income OR net worth exceeds 10%** of consolidated income/net worth in immediately preceding FY! **20% Board Seat Rule (`Reg. 24(1)`)**: **≥1 Independent Director** of the listed entity must sit on the board of every **unlisted material subsidiary** (whether incorporated in India OR abroad!) whose **income OR net worth exceeds 20%** of consolidated! **Special Resolution Protection (`Reg. 24(5)–(6)`)**: listed entity **cannot dispose of shares** in a material subsidiary reducing its holding to **≤50%** (or cease control) — AND **cannot sell/dispose/lease >20% of assets** of a material subsidiary on aggregate basis during a FY — **without prior SR**, unless under an approved Court/Tribunal scheme or resolution plan! **Reg. 24A Secretarial Audit**: **listed entity AND its material unlisted Indian subsidiaries** must annex **Secretarial Audit Report (`MR-3`)** by a **Practising Company Secretary** (5-yr/2×5-yr firm rotation limits apply under amended Reg. 24A) — plus **Annual Secretarial Compliance Report (ASCR)** filed with stock exchanges **within 60 days** from FY end! **Cross-links:** Co. Act Sec. 129(3) **AOC-1 e-form (eff. 14 Jul 2025)**, Sec. 180(1)(a) & Sec. 204 `MR-3`.',
    effectiveFrom: '01 Apr 2025',
    sourceVerification:
      'Verified against SEBI LODR Reg. 16(1)(c), 24, 24A, Co. Act Sec. 129(3) AOC-1 e-form (14 Jul 2025), Sec. 180(1)(a) & Sec. 204.',
    status: 'VERIFIED',
  },
  {
    id: 'lodr-ref-events-reg30',
    moduleId: 'lodr-m5-events-reg30',
    citation: 'SEBI LODR Reg. 30 & Schedule III (Material Events, Timelines & Rumour Verification)',
    actOrRules: 'SEBI (LODR) Reg. 2015, SEBI PIT Reg. 2(1)(n) & Co. Act Sec. 168',
    title: 'Para A vs. Para B Quantitative Thresholds, 30m/12h/24h Clock & Top-100/250 Rumours',
    summary:
      'Under **Reg. 30 & Schedule III**: **Part A Para A** events are **deemed material** — **NO materiality test** applies (M&A, Board outcomes, ID resignations with detailed reasons + confirmation, ratings, fraud/default of promoter/KMP, etc.)! **Part A Para B** events are disclosed ONLY if meeting **quantitative materiality threshold (`Reg. 30(4)(i)(c)`)**: **LOWER of** (i) **2% of consolidated turnover**, (ii) **2% of consolidated net worth** (except negative), OR (iii) **5% of average absolute value of profit/loss after tax** of last **3 FYs**! **Strict Filing Clocks (`Reg. 30(6)`)**: **30 minutes** from conclusion of Board Meeting (financials/dividends/buyback/bonus/fundraise); **12 hours** for events **emanating from within** the listed entity; **24 hours** for events **NOT emanating from within**! **Rumour Verification (`Reg. 30(11)`)**: **Top-100** (from 1 Jun 2024) and **Top-250** (from 1 Dec 2024) listed entities must **confirm, deny, or clarify** reported **mainstream media market rumours** causing material price movement **within 24 hours**! **Cross-links:** **SEBI PIT Reg. 2(1)(n)** (UPSI crystallises early; structured digital database!) & **Co. Act Sec. 168** (`DIR-11`/`DIR-12` + detailed ID resignation letter within 7 days). Confirm latest SEBI circular updates on Top-100/Top-250 rumour verification price-movement framework & affected-party unaffected-price formula.',
    effectiveFrom: '14 Jul 2023',
    sourceVerification:
      'Confirm latest SEBI circulars refining Reg. 30(4) quantitative threshold formula and Reg. 30(11) Top-100/Top-250 rumour verification.',
    status: 'VERIFY',
  },
  {
    id: 'lodr-ref-results-reg33',
    moduleId: 'lodr-m6-results-reg33',
    citation: 'SEBI LODR Reg. 27, 29, 31 & 33 (Financial Results, CG Report & Shareholding Pattern)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 129/137 AOC-4, SRE 2410, SA 705 & PIT',
    title: 'Prior Intimation, 45d/60d Results Deadlines, 21d Reg. 27/31 Filings & Audit Qualifications',
    summary:
      '**Prior Board Intimation (`Reg. 29`)**: **≥5 days** in advance (excl. meeting date & intimation date) for **financial results**; **≥2 working days** in advance for **buyback, voluntary delisting, fundraise, bonus, dividend/split** (post-2024 unified 2-wd window)! **Quarterly Results (`Reg. 33(3)(a)`)**: submit **within 45 days** of quarter-end with **Limited Review Report (`SRE 2410`)** by peer-reviewed auditor! **Annual Audited Results (`Reg. 33(3)(d)`)**: submit **within 60 days** of FY-end with **Audit Report** — **NO separate Q4 limited review**, PLUS **Statement on Impact of Audit Qualifications** (if modified opinion under **SA 705**)! **Reg. 27(2) Corporate Governance Report**: **within 21 days** from quarter-end. **Reg. 31 Shareholding Pattern**: **within 21 days** from quarter-end (+ **1 day prior** to listing / within **10 days** of >2% capital change). **Cross-links:** **Co. Act Sec. 129/137** (`AOC-4` XBRL within 30d of AGM), **SRE 2410 / SA 705**, & **SEBI PIT** (mandatory **Trading Window closure** from **end of every quarter until 48 hours after declaration of financial results**!).',
    effectiveFrom: '01 Dec 2015',
    sourceVerification:
      'Verified against SEBI LODR Reg. 27, 29, 31, 33, Co. Act Sec. 129/137, SRE 2410, SA 705 & PIT Sch. B.',
    status: 'VERIFIED',
  },
  {
    id: 'lodr-ref-schemes-reg37',
    moduleId: 'lodr-m7-schemes-reg37',
    citation: 'SEBI LODR Reg. 37, 38, 42 & 44 (Schemes, MPS, Record Date & E-Voting)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 108, Sec. 230–232 & SCRR Rule 19A',
    title: 'Pre-NCLT Exchange Observation Letter, 7-WD Record Date, 48-Hr Voting & AGM Webcast',
    summary:
      'Under **Reg. 37(1)–(2)**, **NO listed entity** may file a **Scheme of Arrangement (`Co. Act Sec. 230–232`)** with **NCLT** without **first filing the draft scheme** with Stock Exchanges and obtaining an **Observation Letter / No-Objection Letter** (valid **6 months** for filing with NCLT; exemption ONLY for **wholly-owned subsidiary mergers** — still disclose to exchanges!). **Reg. 38** mandates continuous compliance with **SCRR Rule 19A 25% MPS** (and bars schemes diluting public float below 25% without cure!). **Reg. 42 Record Date**: give **≥7 working days** advance notice (excl. intimation & record date) to stock exchanges for dividend, bonus, rights, split, buyback, or scheme (minimum **30 days gap** between two record dates where applicable!). **Reg. 44(3) Voting Results**: disclose **remote e-voting + poll results** in prescribed format **within 2 working days / 48 hours** of conclusion of GM! **Reg. 44(6)**: **Top-100 listed entities** must provide **one-way live webcast** of AGM proceedings (+ AGM within **5 months** of FY end u/s **Reg. 44(5)**!). **Cross-links:** **Co. Act Sec. 108** (e-voting Rules 2014), **Sec. 230–232**, & **SCRR Rule 19A**.',
    effectiveFrom: '01 Dec 2015',
    sourceVerification:
      'Verified against SEBI LODR Reg. 37, 38, 42, 44, Co. Act Sec. 108/230–232 & SCRR Rule 19A.',
    status: 'VERIFIED',
  },
  {
    id: 'lodr-ref-debt-brsr',
    moduleId: 'lodr-m8-debt-brsr',
    citation: 'SEBI LODR Reg. 34, 46 & Ch. V Reg. 50–62 (BRSR Core, Website & HVDLE)',
    actOrRules: 'SEBI (LODR) Reg. 2015, Co. Act Sec. 71/134 & SAE 3000 ESG Assurance',
    title: 'Annual Report, BRSR / BRSR Core Assurance, Reg. 46 Website & High-Value Debt Norms',
    summary:
      '**Reg. 34 Annual Report**: submit copy to stock exchanges **no later than day of dispatch to shareholders**; for **Top-1000 listed entities**, include **Business Responsibility & Sustainability Report (`BRSR`)** — and **BRSR Core** requires **reasonable assurance** (phased: Top-150 FY24, Top-250 FY25, Top-500 FY26, **Top-1000 FY27**!) under **SAE 3000** / ICAI Sustainability Assurance standards! **Reg. 46 Website**: maintain **functional website** with dedicated investor section (details of business, committees, RPT policy, financials, shareholding pattern, AGM notices, credit ratings, audio/video recordings of analyst calls **within 24 hrs** / transcripts in **5 working days**!). **Chapter V (`Reg. 50–62`)**: governs **Non-Convertible Securities (Debt-Listed)**; **High-Value Debt Listed Entities (`HVDLE`)** (listed NCDs outstanding **≥₹500 Cr** — SEBI raised/proposed **₹1,000 Cr** threshold ``!) must comply with **Ch. IV corporate governance (`Reg. 15–27`) on a “comply or explain” / mandatory basis**, **Reg. 50** prior intimation (2 working days), **Reg. 52** quarterly results (45d/60d), **Reg. 54** **Asset Cover** (100% or higher per debenture trust deed), & **Reg. 57** payment-status certificate (**within 1 working day** of due date!). **Cross-links:** **Co. Act Sec. 71** (Debentures, DRR/DRF & Debenture Trustee), **Sec. 134** (Board’s Report + **POSH/Maternity Rule 8(5) eff. 14 Jul 2025**), & **SAE 3000**. Confirm exact SEBI HVDLE threshold notification (₹500 Cr vs ₹1,000 Cr) and BRSR Core Top-1000 FY 2026-27 phased assurance timeline.',
    effectiveFrom: '14 Jul 2023',
    sourceVerification:
      'Confirm latest SEBI notification on HVDLE ₹500 Cr vs ₹1,000 Cr threshold and BRSR Core FY 2026-27 assurance glide path.',
    status: 'VERIFY',
  },
];
