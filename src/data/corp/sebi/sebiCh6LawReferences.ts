import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH6_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'pit-ref-insider-upsi',
    moduleId: 'pit-m1-insider-upsi',
    citation: 'SEBI PIT Reg. 2(1)(d), (f), (g) & (n) (Insider, Connected Person & UPSI)',
    actOrRules: 'SEBI (PIT) Reg. 2015, Co. Act Sec. 2(77) & SEBI (LODR) Reg. 30',
    title: '6-Month Look-Back, Deemed Connected Persons, Immediate Relative & UPSI',
    summary:
      'Under **Reg. 2(1)(g)**, an **“Insider”** is either a **(i) Connected Person** OR **(ii) any person in possession of or having access to UPSI** (regardless of relationship!). **Reg. 2(1)(d)(i)** covers anyone associated with the company **during the 6 months prior to the concerned act** (frequent communication, contractual/fiduciary relationship, director/officer/employee). **Reg. 2(1)(d)(ii)** lists **Deemed Connected Persons** (rebuttable presumption!): **immediate relatives**, holding/associate/subsidiary companies, intermediaries/bankers/auditors/legal advisors, and **Investment/Mutual Fund employees**. **Immediate Relative (`Reg. 2(1)(f)`)**: **spouse** (always!), plus **parent, sibling, or child** who is **EITHER financially dependent OR consults such person in trading decisions** — sharply narrower than **Co. Act Sec. 2(77)** (*relative* list without financial-dependence filter!). **UPSI (`Reg. 2(1)(n)`)**: non-public information likely to materially affect share price — financial results, dividends, capital-structure changes, M&A/demergers, KMP changes (cross-linked to **LODR Reg. 30**, though not all LODR disclosures are UPSI and vice versa!). **Landmark *Abhijit Rajan* (SC 2022)**: profit motive & distressed context matter when testing if information is price-sensitive; ***Balram Garg* (SC 2022)**: mere family relationship cannot presume communication of UPSI without cogent evidence!',
    effectiveFrom: '15 May 2015',
    sourceVerification:
      'Verified against SEBI PIT Reg. 2(1)(d), (f), (g), (n), Co. Act Sec. 2(77), LODR Reg. 30, Abhijit Rajan (SC 2022) & Balram Garg (SC 2022).',
    status: 'VERIFIED',
  },
  {
    id: 'pit-ref-comm-sdd',
    moduleId: 'pit-m2-comm-sdd',
    citation: 'SEBI PIT Reg. 3 (Legitimate Purpose, M&A Due Diligence & SDD)',
    actOrRules: 'SEBI (PIT) Reg. 2015, IBC Sec. 29, Co. Act Sec. 230 & SA 200/230',
    title: 'Reg. 3(2A)–(2B) Legitimate Purpose, 8-Year Internal SDD & Reg. 3(3) M&A Gate',
    summary:
      'Under **Reg. 3(1)–(2)**, **NO insider** shall communicate, provide, or allow access to **UPSI** — and **NO person** shall procure UPSI — **except** for **legitimate purposes, performance of duties, or discharge of legal obligations** (e.g., statutory audit u/s **SA 200/230**, lenders, legal counsel, **IBC Sec. 29 Information Memorandum** sharing with prospective resolution applicants under NDA!). Persons receiving UPSI for legitimate purpose become **“insiders”** and must receive **confidentiality/NDA notice (`Reg. 3(2B)`)**. **Structured Digital Database (`SDD`, `Reg. 3(5)–(6)`)**: Board MUST maintain an **internal, tamper-proof electronic database** (with **audit trail & time-stamping** — **CANNOT be outsourced!**) recording **(a) WHO shared**, **(b) WITH WHOM shared**, **(c) PAN / identifier**, and **(d) nature & timestamp** — preserved for **at least 8 years** (longer if SEBI investigation pending!). **M&A Due Diligence (`Reg. 3(3)`)**: sharing UPSI for **open-offer transaction (`SAST ≥25%/control`)** requires Board opinion of best interest; for **non-open-offer transaction (`e.g., Sec. 230 scheme`)**, target must execute **confidentiality/standstill agreement** AND **publicly disclose UPSI ≥2 trading days BEFORE executing the agreement**!',
    effectiveFrom: '01 Apr 2019',
    sourceVerification:
      'Verified against SEBI PIT Reg. 3(1)–(6), IBC Sec. 29, Co. Act Sec. 230 & SA 200/230.',
    status: 'VERIFIED',
  },
  {
    id: 'pit-ref-trading-defences',
    moduleId: 'pit-m3-trading-defences',
    citation: 'SEBI PIT Reg. 4 (Presumption of UPSI Trading & Narrow Statutory Defences)',
    actOrRules: 'SEBI (PIT) Reg. 2015, Co. Act Sec. 62(1)(b) & SEBI Act Sec. 15G',
    title: 'Reg. 4(1) Provisos: Off-Market Inter-Se, Block Deal, ESOP & Chinese Wall',
    summary:
      'Under **Reg. 4(1)**, **NO insider** shall trade in listed securities **when in possession of UPSI** — creating a **rebuttable presumption** that the trade was motivated by UPSI (**burden on the insider**!). Narrow **exhaustive provisos**: **(i) Off-market inter-se transfer** between insiders **possessing the SAME UPSI** (reported to company in **2 wd**, company notifies exchanges in **2 td**!); **(ii) Block Deal window** between parties possessing the **same UPSI**; **(iii) Statutory/regulatory obligation** (bona fide); **(iv) Exercise of ESOPs (`Co. Act Sec. 62(1)(b)`)** where **exercise price was pre-determined** prior to UPSI (**Note**: *exercise* is exempt, **subsequent SALE** while holding UPSI is NOT exempt!); **(v) Non-individual entities — “Chinese Wall”** (**separate individuals** took decision with **NO UPSI access** & adequate safeguards); **(vi) Trades pursuant to approved Reg. 5 Trading Plan**. **Penalty (`SEBI Act Sec. 15G`)**: **₹10 Lakh minimum**, up to **`₹25 Crore` OR `3×` profits made**, **whichever is HIGHER!**',
    effectiveFrom: '15 May 2015',
    sourceVerification:
      'Verified against SEBI PIT Reg. 4(1)–(2), Co. Act Sec. 62(1)(b) & SEBI Act Sec. 15G.',
    status: 'VERIFIED',
  },
  {
    id: 'pit-ref-trading-plan',
    moduleId: 'pit-m4-trading-plan',
    citation: 'SEBI PIT Reg. 5 (Pre-Scheduled Perpetual-Insider Trading Plans)',
    actOrRules: 'SEBI (PIT) Reg. 2015 & SEBI (LODR) Reg. 30',
    title: 'Cool-Off Period, Price Limits, Irrevocability & Stock Exchange Filing',
    summary:
      'Designed for **perpetually in-possession insiders** (promoters, CEOs, CFOs) to achieve safe liquidity under **Reg. 5**: insider submits a **Trading Plan** to the **Compliance Officer (`CO`)** for approval and **immediate stock-exchange public disclosure (`within 2 trading days` of approval!)**. Core mechanics: **(a) Cool-off period** before commencement of trading (historically 6 months — **reduced to `120 calendar days`** by recent SEBI Trading Plan flexibility amendments!); **(b) No overlapping plans**; **(c) Irrevocability** — once approved, insider **must execute** (narrow exception for **permanent incapacity, bankruptcy, operation of law, or price moving outside ±20% band!**); **(d) Price limit flexibility**: insider may specify **upper buy / lower sell price limit within `±20%` of closing price** on submission date; **(e) Contra-trade exemption** for trades executed strictly under an approved Trading Plan! **Cross-links:** **LODR Reg. 30** exchange transparency & promoter liquidity planning. Confirm exact SEBI (PIT) Second Amendment Reg. 2024 notification dates & final cool-off/price-limit wording for Dec 2026 exam cycle.',
    effectiveFrom: '25 Sep 2024',
    sourceVerification:
      'Confirm SEBI (PIT) (Second Amendment) Regulations, 2024 cool-off (120 days), ±20% price-limit band & 2-td exchange filing rules.',
    status: 'VERIFY',
  },
  {
    id: 'pit-ref-code-window',
    moduleId: 'pit-m5-code-window',
    citation: 'SEBI PIT Reg. 8–9 & Schedule B (Trading Window, Pre-Clearance & Contra-Trade)',
    actOrRules: 'SEBI (PIT) Reg. 2015, LODR Reg. 33 & Co. Act Sec. 125 (IEPF vs IPEF)',
    title: 'Quarter-End to 48h Post-Results Closure, 6-Month Contra-Trade & SEBI IPEF',
    summary:
      '**Reg. 8 (`Code of Fair Disclosure`)**: prompt uniform public dissemination of UPSI (**Chief Investor Relations Officer / CIRO**). **Reg. 9 & Schedule B (`Code of Conduct`)**: **(1) Mandatory Trading Window Closure (`cl. 4`)**: closed from **end of EVERY quarter (`30 Jun / 30 Sep / 31 Dec / 31 Mar`) until `48 hours` AFTER declaration of financial results (`LODR Reg. 33`)**! (Exceptions: ESOP exercise, off-market same-UPSI, Reg. 5 Trading Plan, block deal, rights/bonus/buyback!). **(2) Pre-Clearance (`cl. 6`)**: Designated Persons (`DPs`) & immediate relatives need **CO pre-clearance** when trade exceeds **Board-specified threshold** (plus declaration of **no UPSI**). **(3) Contra-Trade (`cl. 10`)**: DPs **cannot execute opposite trade (`buy→sell` or `sell→buy`) within `6 months`!** CO may grant waiver for **documented emergency** (*recorded in writing*). Any **profit from contra-trade violation** is **disgorged to `SEBI IPEF` (Investor Protection and Education Fund)** — **NOT** **Companies Act Sec. 125 `IEPF` (MCA Investor Education and Protection Fund for unclaimed dividends!)**!',
    effectiveFrom: '01 Apr 2019',
    sourceVerification:
      'Verified against SEBI PIT Reg. 8–9, Schedule B cl. 4/6/10, LODR Reg. 33 & Co. Act Sec. 125.',
    status: 'VERIFIED',
  },
  {
    id: 'pit-ref-disclosures-informant',
    moduleId: 'pit-m6-disclosures-informant',
    citation: 'SEBI PIT Reg. 7, Reg. 9A & Ch. IIIA (Form B/C, AC Review & Informant Reward)',
    actOrRules: 'SEBI (PIT) Reg. 2015, Co. Act Sec. 177(9), SAST Reg. 29 & Sec. 15A(b)/15G',
    title: '7-Day Form B, ₹10L/2-TD Form C, Annual AC Review & ₹10 Cr Informant Reward',
    summary:
      '**Reg. 7(1)(b) (`Form B` Initial Disclosure)**: every newly appointed **KMP / Director / Promoter** must disclose holding **within `7 days`** of appointment! **Reg. 7(2) (`Form C` Continual Disclosure)**: Promoters, Designated Persons & Directors trading **aggregate value `> ₹10 Lakh` in a calendar quarter** (single or multiple trades!) must disclose to **company within `2 trading days`**; company forwards to **stock exchanges within `2 trading days` of receipt**! (Separate from **SAST Reg. 29**: `≥5% / ±2%` within **`2 working days`**!). **Reg. 9A(4)**: **Audit Committee** MUST **review PIT compliance & SDD adequacy at least ONCE in a financial year** (verify internal controls effective!). **Chapter IIIA (`Informant Reward`)**: whistleblower submitting **original credible insider-trading info (`VInfo Form`)** to SEBI’s **Office of Informant Protection (`OIP`)** may receive reward of **`10%` of monetary sanction collected, capped at `₹10 Crore`!** **Cross-links:** **Co. Act Sec. 177(9) Vigil Mechanism** (separate internal whistleblower channel!) & **SEBI Sec. 15A(b) (`₹1L/day` max `₹1 Cr`) / Sec. 15G (`₹25 Cr / 3× profit`)**. Confirm latest Ch. IIIA Informant Reward ceiling (`₹10 Cr`) and SDD automated Form C relaxation circulars.',
    effectiveFrom: '26 Dec 2019',
    sourceVerification:
      'Confirm latest SEBI PIT Ch. IIIA Informant Reward cap (₹10 Cr) & System-Driven Disclosure (SDD) Form C filing rules.',
    status: 'VERIFY',
  },
];
