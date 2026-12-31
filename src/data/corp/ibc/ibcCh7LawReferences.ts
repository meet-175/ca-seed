import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH7_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc7-ref-sec43-pref',
    moduleId: 'ibc7-m1-sec43-pref',
    citation: 'IBC Sec. 43–44 & Anuj Jain (Jaypee Infratech, SC 2020)',
    actOrRules: 'IBC, 2016, Co. Act Sec. 328 / 185–186 & SA 550',
    title: 'Preferential Transactions, Look-Back Periods & Third-Party Mortgage Test',
    summary:
      'Under Sec. 43(2), a CD gives a preference if (a) transfer of property/interest benefits a creditor, surety, or guarantor for an antecedent financial/operational debt or liability, AND (b) puts such person in a beneficial position than Sec. 53 distribution in liquidation. Look-back window (Sec. 43(4)): 2 YEARS preceding ICD for related parties; 1 YEAR preceding ICD for unrelated parties. Exceptions (Sec. 43(3)): (a) transfer made in the ORDINARY COURSE of business/financial affairs of BOTH CD and transferee; (b) transfer creating security interest securing NEW value (registered within 30 days). Under Anuj Jain v. Axis Bank (Jaypee Infratech, SC 2020), mortgaging CD’s land to secure a parent/holding company’s debt was held a preferential transaction u/s Sec. 43 (NOT ordinary course!) and did NOT make the parent’s lenders "financial creditors" of CD. Contrast Co. Act Sec. 328 (6-month fraudulent-preference window).',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 43–44, Anuj Jain (SC 2020) and Companies Act Sec. 328.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc7-ref-sec45-underval',
    moduleId: 'ibc7-m2-sec45-underval',
    citation: 'IBC Sec. 45–49, Co. Act Sec. 247 / 329 & TOPA Sec. 53',
    actOrRules: 'IBC, 2016, Co. Act Sec. 247 & 329, Transfer of Property Act Sec. 53',
    title: 'Undervalued Transactions, Creditor Standing (Sec. 47) & Sec. 49 No-Limit Clawback',
    summary:
      'Under Sec. 45(2), a transaction is undervalued if CD makes a GIFT or enters a transaction for consideration SIGNIFICANTLY LESS than the value of consideration provided by CD (and NOT in the ordinary course of business). Look-back (Sec. 46): 2 YEARS (related party) / 1 YEAR (unrelated party) preceding ICD. Under Sec. 47, if RP/Liquidator fails to report an undervalued transaction, ANY creditor, member, or partner may apply directly to NCLT! CRITICAL: Under Sec. 49 (transactions defrauding creditors), if an undervalued transfer was made deliberately to keep assets beyond reach of claimants or adversely affect their interests, NO LOOK-BACK TIME LIMIT applies! Cross-links to Co. Act Sec. 247 (Registered Valuer benchmark), Sec. 329 (1-yr voluntary transfers void), and Transfer of Property Act Sec. 53 (fraudulent transfer).',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 45–49, Co. Act Sec. 247 / 329 & TOPA Sec. 53.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc7-ref-sec50-extort',
    moduleId: 'ibc7-m3-sec50-extort',
    citation: 'IBC Sec. 50–51 & CIRP Reg. 5 (Extortionate Credit)',
    actOrRules: 'IBC, 2016, RBI Fair Practices Code & Usurious Loans Principles',
    title: 'Extortionate Credit Transactions, Regulated-Lender Carve-Out & NCLT Modification',
    summary:
      'Under Sec. 50(1)–(2) read with CIRP Reg. 5, an extortionate credit transaction involves debt received by CD within 2 YEARS preceding ICD (same 2-year look-back regardless of related-party status!) requiring EXORBITANT payments OR otherwise unconscionable terms under contract principles. Crucial exception (Sec. 50(2) Explanation): ANY debt extended by a person providing financial services compliant with applicable law (e.g., RBI-regulated bank/NBFC adhering to Fair Practices Code) is NOT extortionate! Remedy u/s Sec. 51: NCLT may restore position, set aside whole/part of debt, modify transaction terms, require repayment of amounts received, or relinquish security interest.',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 50–51 & CIRP Reg. 5.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc7-ref-sec66-fraud',
    moduleId: 'ibc7-m4-sec66-fraud',
    citation: 'IBC Sec. 66(1)–(2), Gluckrich Capital (SC 2023) & Co. Act Sec. 339 / 447',
    actOrRules: 'IBC, 2016, Co. Act Sec. 339 & 447, Sec. 29A(g) & SA 240',
    title: 'Fraudulent Trading vs Wrongful Trading & Third-Party Recovery Limits',
    summary:
      'Sec. 66(1) (Fraudulent Trading): ANY person knowingly party to carrying on CD’s business with intent to defraud creditors or for fraudulent purpose — NO look-back period! NCLT may order personal contribution to CD’s assets. Sec. 66(2) (Wrongful Trading): Applies strictly to a DIRECTOR OR PARTNER who, before ICD, knew or ought to have known there was no reasonable prospect of avoiding CIRP AND did NOT exercise due diligence in minimising potential loss to creditors! Under Gluckrich Capital (SC 2023), Sec. 66 remedies are civil contribution orders against responsible insiders/parties — third-party innocent recipients face narrower boundaries (note: independent tort/civil recovery routes apply where appropriate). Cross-links: Co. Act Sec. 339 (winding-up fraudulent trading), Sec. 447 (fraud penalty 1x–3x + 6m–10y jail), SA 240, and IBC Sec. 29A(g) disqualification! Check latest SC rulings post-Gluckrich Capital (2023) on third-party impleadment u/s Sec. 66.',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Confirm latest Supreme Court rulings refining Gluckrich Capital (2023) on third-party liability boundaries under IBC Sec. 66.',
    status: 'VERIFY',
  },
  {
    id: 'ibc7-ref-pufe-plan',
    moduleId: 'ibc7-m5-pufe-plan',
    citation: 'IBC Sec. 26, CIRP Reg. 35A, Reg. 38(2)(d) & Tata Steel BSL (Delhi HC 2023)',
    actOrRules: 'IBC, 2016, CIRP Reg. 35A / 38(2)(d) & FAIS (ICAI Forensic Audit Standards)',
    title: 'Post-Resolution Plan Survival of PUFE Applications & Proceeds Allocation',
    summary:
      'Under IBC Sec. 26, filing an avoidance/PUFE application does NOT affect or stall CIRP proceedings! Under CIRP Reg. 35A, RP forms opinion (T+75 days), makes determination (T+115 days), and files application with NCLT (T+130 days). Crucially, under Reg. 38(2)(d) (mandatory plan content inserted w.e.f. 14 Jun 2022!), EVERY Resolution Plan MUST explicitly state: (i) the manner in which pending PUFE/avoidance proceedings (Sec. 43/45/50/66) will be pursued AFTER plan approval, AND (ii) the manner in which proceeds (if any) will be distributed (e.g., to CoC/assenting FCs vs SRA — Tata Steel BSL / Venus Recruiters jurisprudence!). Cross-links: Sec. 30(2) compliance gate & ICAI FAIS Forensic Accounting and Investigation Standards. Confirm latest IBBI Reg. 35A timeline amendments & Venus Recruiters / Tata Steel BSL SC appeals.',
    effectiveFrom: '14 Jun 2022',
    sourceVerification:
      'Confirm latest Supreme Court disposition on post-plan PUFE continuation (Tata Steel BSL v. Venus Recruiters) and IBBI Reg. 35A amendments.',
    status: 'VERIFY',
  },
];
