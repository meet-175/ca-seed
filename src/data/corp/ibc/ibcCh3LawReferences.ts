import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH3_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc3-ref-sec14-scope',
    moduleId: 'ibc3-m1-sec14-scope',
    citation: 'IBC Sec. 14(1), 14(3)(b), SBI v. V. Ramakrishnan (2018) & P. Mohanraj (2021)',
    actOrRules: 'IBC, 2016, Co. Act Sec. 279 & NI Act Sec. 138',
    title: 'Moratorium Shield, Landlord/SARFAESI Bar, Guarantor Carve-Out & Sec. 138 NI Act',
    summary:
      'From Insolvency Commencement Date (ICD) until completion/withdrawal/liquidation order u/s Sec. 14(4), NCLT declares moratorium barring (a) institution/continuation of suits or execution, (b) transfer/encumbrance/disposal of CD assets, (c) SARFAESI foreclosure/recovery, and (d) landlord recovery of property occupied by/in possession of CD. Crucial exceptions u/s Sec. 14(3)(b): moratorium does NOT extend to a surety in a contract of guarantee (Personal/Corporate Guarantors — SBI v. V. Ramakrishnan, SC 2018). Under P. Mohanraj v. Shah Bros (SC 2021), Sec. 138 NI Act proceedings are stayed against the Corporate Debtor ("proceeding" u/s 14(1)(a)), while prosecution against natural-person signatories/directors continues. Writ jurisdiction (Art. 226/32) and purely criminal prosecutions are outside Sec. 14; contrast Companies Act Sec. 279 winding-up stay (leave of Tribunal) and IBC Part III Sec. 96 interim moratorium (debt-centric, applies automatically on PG filing).',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'IBC Sec. 14(3)(b) substituted by IBC (Second Amendment) Act, 2018 w.e.f. 06 Jun 2018.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc3-ref-essential-supplies',
    moduleId: 'ibc3-m2-essential-supplies',
    citation: 'IBC Sec. 14(2), 14(2A) & IBBI (CIRP) Reg. 32',
    actOrRules: 'IBC, 2016, CIRP Regulations 2016 & Electricity Act, 2003',
    title: 'Essential Supplies (Reg. 32), Critical Inputs & Non-Termination of Govt Licenses',
    summary:
      'Under Sec. 14(2) read with CIRP Reg. 32, supply of essential goods or services (electricity, water, telecommunication services, and IT services to the extent not a direct input to output produced/supplied) shall NOT be terminated, suspended, or interrupted during moratorium. Sec. 14(2A) (inserted w.e.f. 28 Dec 2019) protects critical goods/services that RP considers critical to protect and preserve CD value and run it as a going concern — PROVIDED current dues arising during moratorium are paid! Similarly, the Explanation to Sec. 14(1) bars suspension/termination of government licenses, permits, registrations, quotas, concessions, clearances, or similar rights solely on grounds of insolvency, provided no default occurs in paying current dues during moratorium. Unpaid pre-CIRP arrears form claim u/s Form B (NOT disconnection ground); current CIRP-period dues rank as Sec. 5(13) CIRP cost with Sec. 53(1)(a) super-priority.',
    effectiveFrom: '28 Dec 2019',
    sourceVerification:
      'Confirm latest IBBI/NCLT rulings distinguishing direct raw-material inputs vs essential Reg. 32 supplies and Govt mining/spectrum license dues.',
    status: 'VERIFY',
  },
  {
    id: 'ibc3-ref-sec15-claims',
    moduleId: 'ibc3-m3-sec15-claims',
    citation: 'IBC Sec. 13, 15, 18(1)(b) & CIRP Reg. 6, 7–9A, 12 & 13',
    actOrRules: 'IBC, 2016, CIRP Regulations 2016 & SA 505 / Co. Act Sec. 128',
    title: 'Public Announcement (Form A within 3 Days), Claim Forms & Belated Claim Window',
    summary:
      'Within 3 DAYS of IRP appointment, Form A Public Announcement must be published in one English and one regional-language newspaper (where CD registered office sits), on CD website, and on IBBI website (CIRP Reg. 6), inviting claims within 14 days from appointment. Claim forms: Form B (Operational Creditors), Form C (Financial Creditors), Form CA (Creditors in a Class — homebuyers), Form D (Workmen/Employees individual), Form E (Workmen/Employees Authorised Rep), Form F (Other Creditors). Under Reg. 12(1) (amended Sep 2023), belated claims may be submitted up to the date of issue of RFRP OR 90 days from ICD, whichever is LATER (previously rigid 90 days). RP must VERIFY claims (Reg. 13) within 7 days of last receipt date — RP exercises administrative/verification duty, NOT judicial adjudication (Swiss Ribbons, 2019), cross-checking Sec. 128 books & SA 505 confirmations. Check latest IBBI Reg. 12 / 13 amendments on CoC-referred belated claim condonation and verification timelines.',
    effectiveFrom: '18 Sep 2023',
    sourceVerification:
      'Confirm latest IBBI CIRP Reg. 12(1) / 13(1B) circular amendments on belated claims up to RFRP / 90 days (whichever later) & CoC recommendation workflow.',
    status: 'VERIFY',
  },
  {
    id: 'ibc3-ref-sec17-control',
    moduleId: 'ibc3-m4-sec17-control',
    citation: 'IBC Sec. 17, 18 & 19(2)–(3) & Co. Act Sec. 128 / 143 / 209',
    actOrRules: 'IBC, 2016 & Companies Act, 2013',
    title: 'Suspension of Board, Bank Signatory Freeze & Sec. 19(2) Cooperation Order',
    summary:
      'From IRP appointment u/s Sec. 17(1): management vests in IRP, Board of Directors/partners powers stand SUSPENDED (note: directors are suspended, NOT disqualified or removed — statutory filings & ROC presence remain relevant where directed), and officers/managers MUST report to IRP. Financial institutions maintaining CD accounts MUST act on IRP instructions (freeze erstwhile promoter signatories, add IRP as sole signatory). Under Sec. 19(1), personnel, promoters, auditors, and any other person associated with CD management MUST extend full cooperation. On non-cooperation (e.g., withholding Tally/ERP credentials, server keys, factory access), IRP files application u/s Sec. 19(2) seeking NCLT direction u/s Sec. 19(3) (police/magistrate assistance if needed), paralleling Sec. 128 books custody, Sec. 143 auditor duty, and Sec. 206/209 inspection/seizure powers.',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 17–19 and Companies Act, 2013 Sec. 128, 143 & 209.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc3-ref-sec20-goingconcern',
    moduleId: 'ibc3-m5-sec20-goingconcern',
    citation: 'IBC Sec. 20, Sec. 18 Explanation, Sec. 5(13) & Ind AS 116',
    actOrRules: 'IBC, 2016, Co. Act Sec. 2(87) & Ind AS 116 / Sec. 53',
    title: 'Going-Concern Duty, Interim Finance Super-Priority & Third-Party/Subsidiary Carve-Out',
    summary:
      'Under Sec. 20(1), IRP must make every endeavour to protect and preserve CD property value and manage operations as a going concern. Sec. 20(2) empowers IRP to appoint accountants/legal/other professionals, enter/amend/modify contracts pre-existing before ICD, and raise INTERIM FINANCE (note: NO secured asset security creation over already-encumbered asset without consent of creditors holding ≥66% value u/s Sec. 20(2)(c) proviso!). Interim finance and running expenses qualify as Insolvency Resolution Process Cost u/s Sec. 5(13) with first-rank super-priority in Sec. 53(1)(a). Crucially, Explanation to Sec. 18 excludes: (a) assets owned by a third party in CD possession under trust/contractual arrangement (e.g., Ind AS 116 leased telecom towers, job-work stock), and (b) assets of ANY Indian or foreign SUBSIDIARY of CD (Co. Act Sec. 2(87)) — RP cannot sell or take control of subsidiary property as CD asset!',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 20(2)(c), Sec. 18 Explanation & Co. Act Sec. 2(87).',
    status: 'VERIFIED',
  },
];
