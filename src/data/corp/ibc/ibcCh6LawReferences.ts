import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH6_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc6-ref-sec33-trigger',
    moduleId: 'ibc6-m1-sec33-trigger',
    citation: 'IBC Sec. 33–34 & Sec. 12(3) (330-Day Cap)',
    actOrRules: 'IBC, 2016 & Co. Act Sec. 271',
    title: 'Liquidation Triggers, 120d CIRP Restoration & RP-Barred-as-Liquidator (Act No. 6 of 2026)',
    summary:
      'Under Sec. 33, NCLT passes a Liquidation Order if no plan is received, plan is rejected, CoC resolves ≥66% to liquidate, or approved plan is contravened. **IBC (Amendment) Act, 2026 (eff. 26 May 2026):** (1) **One-time 120-day CIRP restoration u/s 33(1A)** on ≥66% CoC vote; (2) **RP can NO LONGER become Liquidator of the same CD (Sec. 34(4))** — IBBI recommends a different IP; (3) **CoC replaces SCC** to supervise liquidation (Sec. 21(11)) and can replace the Liquidator by **≥66% vote (Sec. 34A)**. Contrast Co. Act Sec. 271 winding-up.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E), eff. 26 May 2026).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc6-ref-sec36-estate',
    moduleId: 'ibc6-m2-sec36-estate',
    citation: 'IBC Sec. 35–36, Sec. 36(4)(a)(iii) & Jet Airways / Moser Baer',
    actOrRules: 'IBC, 2016, EPF Act 1952, Payment of Gratuity Act, Co. Act Sec. 2(87) & Ind AS 116',
    title: 'Liquidation Estate Composition & Mandatory Exclusions (PF, Gratuity, Trust & Subsidiary Assets)',
    summary:
      'Under Sec. 36(3), the Liquidation Estate comprises ALL assets over which CD has ownership rights — tangible, intangible, IP, actionable claims, shares in subsidiaries, and assets subject to security interest (if relinquished). Under Sec. 36(4), strictly EXCLUDED from the estate are: (a) assets owned by a third party in CD’s possession (trust, bailment, Ind AS 116 operating/finance lease title held by lessor), (iii) ALL sums due to workmen/employees from Provident Fund, Pension Fund & Gratuity Fund (Jet Airways, NCLAT 2022 & Moser Baer, NCLT 2019 — outside waterfall!), (b) personal assets of shareholders/partners, (d) assets of ANY Indian or foreign subsidiary (separate legal entity, Co. Act Sec. 2(87) — though CD’s equity shares in the subsidiary ARE inside the estate!). Check latest SC/NCLAT guidance on PF damages/interest inclusion post-Jet Airways (2022).',
    effectiveFrom: '15 Dec 2016',
    sourceVerification:
      'Confirm latest Supreme Court ruling on EPFO interest/damages (Sec. 7Q/14B) treatment alongside PF/Gratuity exclusion u/s Sec. 36(4)(a)(iii).',
    status: 'VERIFY',
  },
  {
    id: 'ibc6-ref-sec52-secured',
    moduleId: 'ibc6-m3-sec52-secured',
    citation: 'IBC Sec. 52, SARFAESI Sec. 13(4) & Co. Act Sec. 77(3)',
    actOrRules: 'IBC, 2016, Liquidation Reg. 21A, SARFAESI Act 2002 & Co. Act Sec. 77(3)',
    title: 'Secured Creditor Option: Relinquish to Sec. 53(1)(b) vs Realise Outside Liquidation',
    summary:
      'Under Sec. 52(1)–(2) (**as tightened by IBC (Amendment) Act, 2026, eff. 26 May 2026**), a secured creditor may either relinquish security to the Liquidation Estate (Rank 2 u/s Sec. 53(1)(b) pari passu with 24m workmen) OR realise outside liquidation — informing the Liquidator within **14 DAYS** (tightened from 30 days, with **66% consent required for shared security**!). Realising outside requires paying proportionate CIRP/liquidation costs & workmen’s dues; surplus returns to Liquidator; unpaid shortfall drops to Rank 5. Under Co. Act Sec. 77(3), an unregistered charge is VOID against the Liquidator.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, eff. 26 May 2026) & Co. Act Sec. 77(3).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc6-ref-sec53-waterfall',
    moduleId: 'ibc6-m4-sec53-waterfall',
    citation: 'IBC Sec. 53 Waterfall & Co. Act Sec. 326–327 Contrast',
    actOrRules: 'IBC, 2016, Co. Act Sec. 326–327, Income-tax & GST Laws',
    title: '8-Tier Statutory Waterfall, Pari Passu Pro-Rata Math & Subordination',
    summary:
      'Under Sec. 53(1), liquidation sale proceeds are distributed strictly in 8 tiers (non-obstante overriding general laws): (a) CIRP costs + liquidation costs (100% first); (b) pari passu: 24 months’ workmen’s dues AND debts owed to secured creditors who relinquished security; (c) 12 months’ unpaid wages/dues to non-workmen employees; (d) financial debts owed to unsecured creditors; (e) pari passu: 2-year Central/State Govt dues AND unpaid balance of secured creditors who enforced security u/s 52; (f) remaining debts & dues (operational creditors); (g) preference shareholders; (h) equity shareholders/partners. Inter-se contracts disrupting equality within a class are disregarded (Sec. 53(2)), while Liquidator’s fee deducts proportionately (Sec. 53(3)). Unlike Co. Act Sec. 326–327, Govt/tax dues sit in Rank 5 below unsecured FCs, and PF/Gratuity funds sit completely outside Sec. 53 u/s Sec. 36(4).',
    effectiveFrom: '15 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 53 & Companies Act Sec. 326–327.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc6-ref-goingconcern-230',
    moduleId: 'ibc6-m5-goingconcern-230',
    citation: 'Liquidation Reg. 32/32A, Reg. 2B, Co. Act Sec. 230 & Arun Kumar Jagatramka (SC 2021)',
    actOrRules: 'IBC, 2016, IBBI Liquidation Reg. 2016, Co. Act Sec. 230 & CGST Notification 12/2017',
    title: 'Going-Concern Sale, Slump Sale & Sec. 230 Compromise During Liquidation',
    summary:
      'Under Reg. 32, Liquidator may sell assets: (a) standalone, (b) slump sale, (c) set of assets collectively, (d) parcels, (e) CD as a going concern (Reg. 32(e)), or (f) business(es) of CD as a going concern (Reg. 32(f)). Going-concern sales preserve enterprise value, contracts, licences, jobs, and attract GST exemption on transfer of going concern (Notification 12/2017-CT(R) Entry 2). Alternatively, under Reg. 2B read with Companies Act Sec. 230, a Compromise/Arrangement may be proposed during liquidation — MUST be completed within 90 DAYS of the Liquidation Commencement Date (excluding time excluded by NCLT)! Under Arun Kumar Jagatramka v. Jindal Steel (SC 2021), ANY person ineligible u/s IBC Sec. 29A CANNOT propose a Sec. 230 scheme in liquidation (preventing back-door promoter re-entry!). Check latest IBBI Liquidation Reg. 32A / Reg. 2B circular amendments.',
    effectiveFrom: '25 Jul 2019',
    sourceVerification:
      'Confirm latest IBBI Liquidation Regulations updates on going-concern sale timelines and Reg. 2B 90-day Sec. 230 window.',
    status: 'VERIFY',
  },
  {
    id: 'ibc6-ref-sec54-dissolution',
    moduleId: 'ibc6-m6-sec54-dissolution',
    citation: 'IBC Sec. 38–42, Sec. 54, Liquidation Reg. 31A (SCC) & Reg. 44',
    actOrRules: 'IBC, 2016, IBBI Liquidation Reg. 2016 & Co. Act Sec. 302 / Sec. 252',
    title: 'Claim Adjudication, 14-Day Sec. 42 Appeal, CoC Supervision & 180+90d Liquidation',
    summary:
      'Under Sec. 38–40, Liquidator collects/verifies claims within 30 days of LCD and communicates admission/rejection within 7 days. Sec. 42 appeal to NCLT: **14 DAYS**. **IBC (Amendment) Act, 2026 (eff. 26 May 2026):** (1) **CoC replaces SCC** to supervise liquidation (Sec. 21(11)) and may replace the Liquidator by **≥66% vote (Sec. 34A)**; (2) Liquidation timeline compressed to **180 days (+90 days max)** (replacing 1-year Reg. 44 target); (3) **Avoidance proceedings survive completion/dissolution** (reversing *Venus Recruiters*). Once assets are liquidated, NCLT orders dissolution u/s Sec. 54(2); file INC-28 within 7 days (Sec. 54(3)). Contrast Co. Act Sec. 302 & Sec. 252.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E), eff. 26 May 2026).',
    status: 'VERIFIED',
  },
];
