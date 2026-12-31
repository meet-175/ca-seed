import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH1_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc1-ref-scope-1-4',
    moduleId: 'ibc1-m1-scope-default',
    citation: 'IBC, 2016 Sec. 1–4, Sec. 10A & FSP Rules 2019',
    actOrRules: 'Insolvency & Bankruptcy Code, 2016 & RBI FSP Rules, 2019',
    title: 'Entity Applicability, ₹1 Cr Default Threshold, FSP ≥₹500 Cr & Sec. 10A Permanent Bar',
    summary:
      'IBC applies to Companies, LLPs, bodies incorporated under Special Acts, Personal Guarantors to CDs, and notified Financial Service Providers (FSPs — NBFCs/HFCs with asset size ≥ ₹500 Cr where ONLY RBI/regulator may initiate CIRP under FSP Rules, 2019). Eff. 24 Mar 2020 (S.O. 1205(E)), min default threshold rose from ₹1 lakh to ₹1 crore (principal + contractual interest aggregated!). Sec. 10A permanently bars CIRP filings for ANY default arising on or after 25 Mar 2020 to 24 Mar 2021 (Ramesh Kymal v. Siemens Gamesa). Cross-links: Companies Act Ch XIX (repealed SICA/BIFR), Sec. 238 overriding clause. Confirm any subsequent IBBI/MCA notification adjusting FSP asset-size thresholds or Sec. 10A cross-references.',
    effectiveFrom: '24 Mar 2020',
    sourceVerification:
      'Confirm latest MCA/IBBI notifications on FSP asset-size thresholds & MSME pre-pack ₹10L threshold interplay.',
    status: 'VERIFY',
  },
  {
    id: 'ibc1-ref-fc-oc',
    moduleId: 'ibc1-m2-fc-vs-oc',
    citation: 'IBC Sec. 5(7)–(8), 5(20)–(21) & Pioneer Urban (2019)',
    actOrRules: 'Insolvency & Bankruptcy Code, 2016 & RERA, 2016',
    title: 'Financial Debt vs Operational Debt, Homebuyers (100/10%), CCDs, Guarantees & Advances',
    summary:
      'Financial debt (Sec. 5(8)) is disbursed against consideration for the time value of money (incl. loans, bonds/NCDs, finance leases, counter-indemnities/bank guarantees, and deemed FC homebuyer allotments under Sec. 5(8)(f) requiring 100 allottees OR 10% of project allottees, whichever is lower, jointly under Sec. 7 proviso — Pioneer Urban v. Union of India). Operational debt (Sec. 5(21)) covers goods, services (incl. employment), and govt dues (GST/tax). Grey zones: advance for goods (OC — Consolidated Construction Consortium), interest-free promoter loan (may qualify as FC — Orator Marketing), decree holders (do not alter underlying nature / check Dena Bank / Apex Merchant Bank line), CCDs (debt vs equity assessed by terms — IFCI v. Sutanu Sinha).',
    effectiveFrom: '06 Jun 2018',
    sourceVerification:
      'Verified against IBC Sec. 5(7)–(8), 5(20)–(21), Pioneer Urban (2019), Orator Marketing (2021) & IFCI v. Sutanu Sinha (2023).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc1-ref-rp-5-24',
    moduleId: 'ibc1-m3-related-party',
    citation: 'IBC Sec. 5(24), 5(24A), Sec. 21(2) & Phoenix ARC (2021)',
    actOrRules: 'Insolvency & Bankruptcy Code, 2016 & Companies Act Sec. 2(76)',
    title: 'Related Party Forensic Mapping, CoC Disqualification & Sham Assignment Trap',
    summary:
      'Sec. 5(24) defines related party to a Corporate Debtor broadly — covering directors/KMP & relatives, shadow/advisory directors on whose advice Board is accustomed to act, LLPs/firms where director/partner holds >20% or controls voting, holding/subsidiary/associate cos, and entities sharing directors/KMP. Sec. 5(24A) covers individuals. Under Sec. 21(2) proviso, a related-party FC has NO right of representation, participation, or voting in CoC (except regulated FSPs holding equity solely from prior debt conversion!). In Phoenix ARC v. Spade Financial Services (2021), SC barred collusive/sham assignments meant solely to shed related-party taint before CoC constitution.',
    effectiveFrom: '06 Jun 2018',
    sourceVerification:
      'Verified against IBC Sec. 5(24)/(24A), Sec. 21(2) proviso & Phoenix ARC v. Spade Financial Services (2021) SC.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc1-ref-aa-60-238',
    moduleId: 'ibc1-m4-aa-jurisdiction',
    citation: 'IBC Sec. 5(1), Sec. 60, Sec. 238, Sundaresh Bhatt & Indus Biotech',
    actOrRules: 'IBC, 2016, SARFAESI 2002, Customs/GST & Arbitration Act 1996',
    title: 'Adjudicating Authority (NCLT/DRT), Non-Obstante Override & Multi-Act Clashes',
    summary:
      'Sec. 5(1) designates NCLT (constituted u/s Sec. 408 Companies Act) as AA for Corporate Debtors (Sec. 60(1): territorial jurisdiction over registered office; Sec. 60(2): same NCLT hears Personal Guarantor CIRP when CD CIRP is pending!). Under Sec. 238, IBC overrides inconsistent laws — incl. SARFAESI enforcement during moratorium, Income-tax Sec. 178 attachments (PR CIT v. Monnet Ispat), and Customs/GST confiscation liens (CBIC v. Sundaresh Bhatt, 2022 — Customs may assess, NOT auction/recover!). In Indus Biotech v. Kotak India Venture (2021), pre-admission Sec. 7 petition has primacy over arbitration if default is proved.',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 60/238, Monnet Ispat (2018), Indus Biotech (2021) & Sundaresh Bhatt (2022) SC.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc1-ref-limit-238a',
    moduleId: 'ibc1-m5-limitation',
    citation: 'IBC Sec. 238A, Art. 137 & Bishal Jaiswal (2021)',
    actOrRules: 'IBC, 2016 (2018 Amend.), Limitation Act 1963 & SA 505',
    title: '3-Year Limitation From Date of Default, Sec. 18 Balance Sheet Ack. & Sec. 19 Part Payment',
    summary:
      'Sec. 238A (inserted eff. 06 Jun 2018) applies the Limitation Act, 1963 to NCLT/NCLAT/DRT/DRAT proceedings — governed by residuary Article 137 (3 years from Date of Default / right to apply accrues, NOT merely NPA date — though often coinciding, B.K. Educational Services). Under Asset Reconstruction Co. v. Bishal Jaiswal (2021) SC, entries in audited Balance Sheets (Companies Act Sec. 129/137) signed before expiry of limitation CAN constitute valid acknowledgement of debt u/s Sec. 18 Limitation Act (read contextually with auditor notes!). OTS proposals (Dena Bank) & part-payment u/s Sec. 19 also trigger fresh 3-year clocks. Confirm any latest NCLAT nuance on un-named debt aggregations in BS notes.',
    effectiveFrom: '06 Jun 2018',
    sourceVerification:
      'Confirm latest Supreme Court / NCLAT rulings on generic vs specific debt descriptions in Sec. 18 Balance Sheet notes.',
    status: 'VERIFY',
  },
];
