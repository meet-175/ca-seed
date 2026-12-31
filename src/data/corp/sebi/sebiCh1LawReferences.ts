import type { SecWiseLawReference } from '../secwise/types';

export const SEBI_CH1_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'sebi1-ref-powers',
    moduleId: 'sebi1-m1-powers',
    citation: 'SEBI Act Sec. 4, 11, 11A, 11AA & 11B (Board, CIS & Disgorgement)',
    actOrRules: 'SEBI Act 1992, Co. Act Sec. 24 & 73–76, BUDS Act 2019',
    title: 'SEBI Board Composition, Preventive/Remedial Orders, Deemed CIS (≥₹100 Cr) & Disgorgement',
    summary:
      'Sec. 4 vests management of SEBI in a Board of **9 members** (1 Chairman + 2 Central Govt officials from Finance & Law/Corporate Affairs + 1 RBI official + 5 other members, of whom at least 3 are Whole-Time Members). Sec. 11(1) mandates protecting investor interests and promoting/regulating securities markets. Sec. 11(4) authorizes interim/final preventive orders: suspending trading, restraining persons from accessing securities markets, impounding & retaining sale proceeds, and attaching bank accounts (with **JMFC/Metropolitan Magistrate approval within 90 days** for attachments > 90 days). Sec. 11AA defines a **Collective Investment Scheme (CIS)** using the 4 cumulative tests (pooling, profit/income expectation, no day-to-day control, managed on behalf of investors) and deems ANY unregistered pooling scheme of **₹100 Cr or more** to be a CIS (2014 Amendment — *Sahara* aftermath!). Sec. 11B (incl. Explanation) empowers directions AND **disgorgement** of wrongful gain/averted loss credited to IPEF. **Cross-links:** Co. Act Sec. 24 gives SEBI power over issue/transfer/non-payment of dividend of listed/to-be-listed cos; Co. Act Sec. 73–76 (public deposits) vs CIS vs **BUDS Act 2019**. Confirm latest SEBI CIS Regulation amendments & IPEF refund circulars.',
    effectiveFrom: '18 Jul 2013',
    sourceVerification:
      'Confirm latest SEBI (Collective Investment Schemes) Regulations and IPEF disgorgement refund circular updates.',
    status: 'VERIFY',
  },
  {
    id: 'sebi1-ref-investigation',
    moduleId: 'sebi1-m2-investigation',
    citation: 'SEBI Act Sec. 11C & 12 (Investigation, Search & Registration)',
    actOrRules: 'SEBI Act 1992, Co. Act Sec. 209/212 (SFIO), Intermediaries Reg. 2008',
    title: 'Investigating Authority Powers, Magistrate-Sanctioned Search & Intermediary Certificate Action',
    summary:
      'Sec. 11C empowers SEBI to appoint an Investigating Authority (IA) whenever it has reasonable grounds to believe transactions are detrimental to investors/market or intermediaries/associated persons violated the Act/Rules/Regulations. IA can summon persons, examine on oath, keep books in custody for **up to 6 months** (extendable to return copies). Under **Sec. 11C(8)**, **search & seizure** requires prior authorization from a **Magistrate / Special Court (JMFC or Judge of Designated Court in Mumbai)**. Refusal to furnish info/appear u/s 11C(6) attracts imprisonment up to **1 year / fine up to ₹1 Cr** (+ ₹5L/day continuing!). Sec. 12 mandates registration for Stock Brokers, Sub-brokers (omitted framework), Merchant Bankers, RTAs, CRAs, Debenture Trustees, Portfolio Managers, AIFs, etc. Suspension/cancellation u/s 12(3) follows enquiry under SEBI (Intermediaries) Regulations, 2008 (natural justice SCN required). **Cross-links:** Co. Act Sec. 209 (Registrar/Inspector search & seizure with Special Court order) & Sec. 212 (SFIO parallel criminal investigation).',
    effectiveFrom: '29 Oct 2002',
    sourceVerification:
      'Verified against SEBI Act Sec. 11C(1)–(10), Sec. 12(1)–(3), Co. Act Sec. 209/212 & Intermediaries Reg. 2008.',
    status: 'VERIFIED',
  },
  {
    id: 'sebi1-ref-adjudication',
    moduleId: 'sebi1-m3-adjudication',
    citation: 'SEBI Act Sec. 15A–15J (Adjudication Penalties & Mitigating Factors)',
    actOrRules: 'SEBI Act 1992, PIT Reg. 2015, PFUTP Reg. 2003, Co. Act Sec. 447/454',
    title: 'Exact Monetary Penalties & Sec. 15J Factors (*Adjudicating Officer v. Bhavesh Pabari*, SC 2019)',
    summary:
      'Chapter VI-A empowers an Adjudicating Officer (AO, rank not below Division Chief, Sec. 15-I) to levy monetary penalties: **Sec. 15A** (failure to furnish info/returns/books): **₹1 lakh/day up to ₹1 Cr**; **Sec. 15B/15C** (intermediary agreement/investor grievance): ₹1L/day up to ₹1 Cr; **Sec. 15G** (Insider Trading): **₹10 lakh to ₹25 Cr OR 3× profit made**, whichever is higher; **Sec. 15HA** (PFUTP / Fraudulent & Unfair Trade Practices): **₹5 lakh to ₹25 Cr OR 3× profit made**, whichever is higher; **Sec. 15HB** (residuary): **not less than ₹1 lakh up to ₹1 Cr**. Note **Sec. 15J** requires AO to consider: (a) **disproportionate gain/unfair advantage**, (b) **loss caused to investors**, and (c) **repetitive nature of default** (*Explanation*: power includes discretion, clarified post-*Roofit* / ***Bhavesh Pabari*, SC 2019** — Sec. 15J is illustrative, NOT exhaustive, and statutory minimum applies unless justified!). **Sec. 15-I(3)** lets SEBI Board call for & enhance AO orders within **3 months**! **Cross-links:** Co. Act Sec. 447 (fraud, criminal imprisonment 6m–10y + 1×–3× fine) & Sec. 454 (ROC adjudication, RD appeal).',
    effectiveFrom: '08 Sep 2014',
    sourceVerification:
      'Verified against SEBI Act Sec. 15A–15J, Finance Act 2018 (Sec. 15-I(3)), and Bhavesh Pabari (SC 2019).',
    status: 'VERIFIED',
  },
  {
    id: 'sebi1-ref-sat-appeals',
    moduleId: 'sebi1-m4-sat-appeals',
    citation: 'SEBI Act Sec. 15K–15Z (SAT, Supreme Court Appeal & Civil Court Bar)',
    actOrRules: 'SEBI Act 1992, Co. Act Sec. 421/423, IBC Sec. 61/62 & SCRA Sec. 23L',
    title: 'SAT 45-Day Appeal, Consent-Order Bar, 6-Month Disposal Target & SC 60-Day Law-Only Appeal',
    summary:
      'Sec. 15K establishes the **Securities Appellate Tribunal (SAT)** (Presiding Officer + Judicial & Technical Members; hears appeals against SEBI, IRDAI, PFRDA orders!). Under **Sec. 15T**, any aggrieved person may appeal to SAT within **45 DAYS** from receipt of copy of order (**condonable for sufficient cause — NO statutory outer cap** unlike IBC Sec. 61’s strict 30+15 = 45d cap!). **CRITICAL BAR:** `Sec. 15T(2)` — **NO appeal lies against a Consent/Settlement Order**! SAT endeavours to dispose of appeals within **6 months** (`Sec. 15T(5)`). Under **Sec. 15Z**, appeal from SAT to the **Supreme Court** lies ONLY on a **question of law** within **60 DAYS** (+ max **60 days** condonation = **120 days max**!). **Sec. 15Y** completely bars **Civil Court jurisdiction** & injunctions. **Direct exam comparison:** **Co. Act Sec. 421/423** = `45+45` (NCLAT) & `60+60` (SC); **IBC Sec. 61/62** = `30+15` (NCLAT, *Anil Kohli* zero extra!) & `45+15` (SC); **SEBI Sec. 15T/15Z** = `45` (no fixed cap, SAT) & `60+60` (SC). Note **SCRA Sec. 23L** routes stock-exchange appeals to SAT too.',
    effectiveFrom: '01 Apr 2017',
    sourceVerification:
      'Verified against SEBI Act Sec. 15K–15Z, Co. Act Sec. 421/423, IBC Sec. 61/62 & SCRA Sec. 23L.',
    status: 'VERIFIED',
  },
  {
    id: 'sebi1-ref-settlement',
    moduleId: 'sebi1-m5-settlement',
    citation: 'SEBI Act Sec. 15JB, 24 & 28A (Settlement, Prosecution & Recovery Officer)',
    actOrRules: 'SEBI Act 1992, Settlement Reg. 2018, Co. Act Sec. 441 & IT Act 2nd Sch.',
    title: 'Settlement Eligibility Exclusions, Sec. 24 Criminal Prosecution & Sec. 28A Recovery Powers',
    summary:
      'Under **Sec. 15JB**, a person facing pending/probable enforcement proceedings may apply for **Settlement (Consent Order)** under SEBI (Settlement Proceedings) Regulations, 2018 — **NO appeal lies u/s 15T(2)**! Key **exclusions** (`Reg. 5`): market-wide impact causing loss to large investors, affects market integrity, willful default/serious fraud/insider trading affecting market, repeat defaulters (same/similar default in prior 3 yrs, subject to Board discretion), or failure to comply with prior settlement/recovery orders. Under **Sec. 24(1)**, contravention of Act/Rules/Regulations/directions invites **imprisonment up to 10 YEARS OR fine up to ₹25 Cr, OR BOTH**! **Sec. 24(2)** (failure to pay penalty / comply with order): imprisonment **1 month to 10 years** + fine up to ₹25 Cr. **Sec. 24A** allows **compounding** of offences (not punishable with imprisonment *only*) before/after institution via SAT/Court. **Sec. 28A** empowers **Recovery Officer (RO)** (using **Income-tax Act Sec. 220–232 & Second/Third Schedules!**) to attach/sell movable & immovable property, **attach bank accounts & demat accounts**, arrest & detain defaulter, and appoint a Receiver! **Cross-links:** Co. Act Sec. 441 compounding (fine-only / fine-or-imprisonment). Check latest SEBI Settlement Reg. 2018 factor table amendments.',
    effectiveFrom: '01 Jan 2019',
    sourceVerification:
      'Confirm latest SEBI (Settlement Proceedings) Regulations, 2018 amendment circulars and compounding thresholds.',
    status: 'VERIFY',
  },
];
