import type { LawReference } from '../../types/corp/companyLedger';

/**
 * Department 3 (Debentures, Deposits and Charges) legal reference catalog.
 *
 * Updated per verified bare Act verdicts:
 * - Sec. 77(1): 30 + 30 + 60 days post-2019 (30d normal + 30d additional fee + 60d ad valorem fee = 120d max); pre-2019 charges 300d.
 * - Sec. 78: 14 days is the Registrar's notice period to the company.
 * - CHG mapping: CHG-1 (creation/modification non-debenture), CHG-9 (debentures),
 *   CHG-4 (satisfaction), CHG-5 (ROC certificate of satisfaction), CHG-7 (register), CHG-8 (condonation).
 * - Sec. 180(1)(c): GSR 464(E) (5 June 2015, amended 13 June 2017) exempts private companies completely — Board Resolution alone suffices; kept as decoy for Aarav Pvt. Ltd. and applies when Aarav converts to public.
 * - Sec. 71(1): SR ONLY for convertible debentures; NCD private placement SR comes from Sec. 42(2).
 * - Rule 18 DRR: 10% for unlisted/private companies (post-Aug 2019); listed/NBFC/HFC exempt.
 * - Sec. 73(1): Members only; 100% cap (PUC + FR + SP) for relaxed private-co route.
 * - Sec. 73(2)(c) DRRA: 20% effective 15.08.2018.
 * - Sec. 73(2)(d)/(h) deposit insurance: Omitted w.e.f. 15.08.2018 (kept as decoy only).
 * - CHG-9 moved from decoy to active charge reference for Assignment 3.3.
 */
export const LAW_REFERENCES_D3: LawReference[] = [
  // ==========================================================
  // CHARGES (Assignments 3.1, 3.2 & 3.3)
  // ==========================================================
  {
    id: 'd3-sec-77-1',
    citation: 'Section 77(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Registration of Charge (30 + 30 + 60 Days Post-2019; Pre-2019: 300d)',
    summary:
      'Duty to register particulars of every charge created within 30 days of creation in Form CHG-1 (or CHG-9 for debentures). Pre-2019 charges had an extended 300-day window; post-2019 charges follow the 30 + 30 + 60 days structure (30 days normal + 30 days with additional fees + further 60 days with ad valorem fee = 120 days total max).',
    deadlineNote: '30 + 30 + 60 days (post-2019: 120d max) · Pre-2019: 300 days',
    formCode: 'CHG-1',
    effectiveFrom: '2019-08-15',
    sourceVerification:
      'VERIFIED: Post-2019 Sec. 77(1) CHG-1 window is 30 + 30 + 60 days (30d normal + 30d additional fee + 60d ad valorem fee = 120d max); pre-2019 charges: 300 days.',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-sec-77-3',
    citation: 'Section 77(3), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Effect of Non-Registration of Charge',
    summary:
      'No charge created by a company shall be taken into account by the liquidator or any other creditor unless it is duly registered under Sec. 77(1) and a certificate of registration is issued.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Charge void against liquidator and creditors.',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-rule-3-chg',
    citation: 'Rule 3, Companies (Registration of Charges) Rules, 2014',
    actOrRules: 'Companies (Registration of Charges) Rules, 2014',
    title: 'Filing Particulars of Charge & Charge-Holder E-Filing Right',
    summary:
      'Prescribes electronic filing of charge creation or modification in Form CHG-1 (non-debentures) or Form CHG-9 (debentures). If the company fails to register within 30 days, the charge-holder may apply to register the charge (read with Sec. 78).',
    formCode: 'CHG-1',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Charge-holder may file if company fails.',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-sec-78',
    citation: 'Section 78, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Application by Charge-Holder (14-Day Registrar Notice to Company)',
    summary:
      'Where a company fails to register a charge within 30 days, the person in whose favour the charge is created may apply to the Registrar for registration. The 14 days is the Registrar’s notice period to the company to show cause — NOT a filing deadline for the charge-holder.',
    deadlineNote: '14 days = Registrar’s notice period to company (not charge-holder deadline)',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (reframed): 14 days is the Registrar’s notice period to the company, not a charge-holder deadline.',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-sec-80-82',
    citation: 'Section 80 & Section 82 (read with Sec. 85), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Deemed Notice, Satisfaction (30 Days) & Register of Charges (CHG-7)',
    summary:
      'Sec. 80: deemed notice of charge from date of registration. Sec. 82: intimation of satisfaction/full repayment in Form CHG-4 within 30 days (with 300-day additional-fee window). Sec. 85: CHG-7 is the company’s internal register of charges.',
    deadlineNote: '30 days from satisfaction via Form CHG-4',
    formCode: 'CHG-4',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Sec. 80 deemed notice; Sec. 82 satisfaction 30 days; CHG-7 = company’s internal register of charges.',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-form-chg1-4-5',
    citation: 'Forms CHG-1, CHG-4, CHG-5, CHG-7, CHG-8 & CHG-9 — Registration of Charges Rules, 2014',
    actOrRules: 'Companies (Registration of Charges) Rules, 2014',
    title: 'MCA Charge Form Mapping (Creation, Modification, Satisfaction & Certificates)',
    summary:
      'Correct statutory mapping: CHG-1 = creation OR modification of charge (non-debentures); CHG-9 = creation OR modification of charge (debentures); CHG-4 = intimation of satisfaction of charge; CHG-5 = ROC’s certificate of registration of satisfaction (issued by Registrar, NOT filed by company); CHG-7 = company’s internal register of charges; CHG-8 = application for condonation of delay.',
    deadlineNote: '30 days: CHG-1 (create/modify non-debenture), CHG-9 (debentures), CHG-4 (satisfaction)',
    formCode: 'CHG-1',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (Fixed): CHG-1 create/modify; CHG-9 debentures; CHG-4 satisfaction; CHG-5 ROC certificate; CHG-7 internal register; CHG-8 condonation.',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-decoy-chg-9',
    citation: 'Form CHG-9 — Charge Securing Debentures',
    actOrRules: 'Companies (Registration of Charges) Rules, 2014',
    title: 'Creation or Modification of Charge for Debentures (Not Bank Term Loan)',
    summary:
      'Form CHG-9 is the mandatory form for creation OR modification of a charge securing debentures (within 30 days). Do NOT file CHG-1 for debenture charges, and do NOT file CHG-9 for bank term loans.',
    deadlineNote: '30 days from creation or modification of debenture charge',
    formCode: 'CHG-9',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Correct form for debenture charges (moved from decoy pool to active for 3.3).',
    status: 'VERIFIED',
    category: 'charges',
  },
  {
    id: 'd3-sec-180-1c',
    citation: 'Section 180(1)(c), Companies Act, 2013 (GSR 464(E) Pvt. Co. Exemption)',
    actOrRules: 'Companies Act, 2013',
    title: 'Borrowing Ceiling — Private Company Completely Exempt (GSR 464(E))',
    summary:
      'For a PUBLIC company (including when Aarav converts to public), the Board requires a Special Resolution specifying the total amount (Sec. 180(2)) to borrow monies exceeding paid-up share capital + free reserves + securities premium (excluding temporary loans). Under MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017, subject to no filing default u/s 92/137), Section 180 DOES NOT apply to a private company — it is a decoy for Aarav Pvt. Ltd., and a Board Resolution alone suffices regardless of amount (no SR or MGT-14 required).',
    deadlineNote: 'Private company (Aarav Pvt. Ltd.): No SR / No MGT-14 — Board Resolution alone suffices. Public company (or post-conversion): MGT-14 within 30 days of SR.',
    formCode: 'MGT-14',
    effectiveFrom: '2017-06-13',
    sourceVerification:
      'VERIFIED: GSR 464(E) (5 June 2015, as amended by GSR 583(E), 13 June 2017) exempts private companies from Sec. 180 entirely.',
    status: 'VERIFIED',
    category: 'charges',
  },

  // ==========================================================
  // DEBENTURES (Assignment 3.3)
  // ==========================================================
  {
    id: 'd3-sec-71-1',
    citation: 'Section 71(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Issue of Debentures (SR Under Sec. 71(1) Proviso ONLY for Convertible)',
    summary:
      'Company may issue debentures; the Special Resolution requirement under Sec. 71(1) proviso applies ONLY to debentures convertible into shares wholly or partly. For non-convertible debentures (NCDs), Sec. 71(1) does NOT require SR — in a private placement of NCDs, the SR comes from Section 42(2) ("securities" includes debentures under Sec. 2(81)).',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (Fixed): Sec. 71(1) SR applies ONLY to convertible debentures; private placement NCD SR comes from Sec. 42(2).',
    status: 'VERIFIED',
    category: 'debentures',
  },
  {
    id: 'd3-sec-71-5',
    citation: 'Section 71(5), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Appointment of Debenture Trustee (Public Offer / >500 Members)',
    summary:
      'Mandatory to appoint one or more debenture trustees before issuing a prospectus or making an offer/invitation to the public or to more than 500 members. Optional (best practice if secured) for a small private placement (≤500).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Mandatory for public offer or >500 members; optional for small private placement.',
    status: 'VERIFIED',
    category: 'debentures',
  },
  {
    id: 'd3-rule-18-scd',
    citation: 'Rule 18, Companies (Share Capital & Debentures) Rules, 2014',
    actOrRules: 'Companies (Share Capital & Debentures) Rules, 2014',
    title: 'Debenture Redemption Reserve (DRR — 10% for Unlisted/Private Companies)',
    summary:
      'Post the August 2019 amendment (G.S.R. 574(E)), unlisted companies (including private companies) must create DRR equal to 10% of the value of outstanding debentures out of profits available for dividend. (25% was the pre-2019 position.) Listed companies, NBFCs, and HFCs are exempt from DRR.',
    deadlineNote: '10% of outstanding debentures for unlisted/private cos (25% pre-2019)',
    effectiveFrom: '2019-08-16',
    sourceVerification:
      'VERIFIED (Fixed): 10% for unlisted/private companies post-August 2019; listed/NBFC/HFC exempt.',
    status: 'VERIFIED',
    category: 'debentures',
  },
  {
    id: 'd3-sec-71-10',
    citation: 'Section 71(10), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'No Default in Debenture Redemption / Interest Payment',
    summary:
      'Where a company fails to redeem debentures on maturity or pay interest when due, the Tribunal (NCLT) may direct redemption/payment forthwith on application by any debenture-holder.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Tribunal may direct redemption on debenture-holder application.',
    status: 'VERIFIED',
    category: 'debentures',
  },

  // ==========================================================
  // DEPOSITS (Assignments 3.4 & 3.5)
  // ==========================================================
  {
    id: 'd3-sec-73-1',
    citation: 'Section 73(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Prohibition on Public Deposits (Private Co. — Members Only, 100% Cap)',
    summary:
      'No company may invite, accept, or renew deposits from the public except under Chapter V. A private company may accept deposits ONLY from its members — under the relaxed private-company route, capped at 100% of paid-up share capital + free reserves + securities premium (Aarav: ₹2.85 Cr; NOT "no cap"). Accepting from non-members such as suppliers is prohibited.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (Fixed): Members only; 100% cap (paid-up + free reserves + securities premium) for the relaxed route — not "no cap".',
    status: 'VERIFIED',
    category: 'deposits',
  },
  {
    id: 'd3-sec-73-2b',
    citation: 'Section 73(2)(a)–(b), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Ordinary Resolution & Circular for Member Deposits',
    summary:
      'Requires passing a resolution in general meeting (Ordinary Resolution) and issuing a circular to members showing financial position, credit rating, total depositors, and repayment status.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Resolution in general meeting + circular with financial position.',
    status: 'VERIFIED',
    category: 'deposits',
  },
  {
    id: 'd3-sec-73-2c',
    citation: 'Section 73(2)(c), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Deposit Repayment Reserve Account (DRRA — 20%)',
    summary:
      'Requires depositing not less than 20% of the amount of deposits maturing during the following financial year into a separate scheduled-bank account (DRRA) on or before 30 April each year (increased from 15% to 20% by the Companies (Amendment) Act, 2017, effective 15 August 2018).',
    deadlineNote: '20% of maturing deposits on or before 30 April (effective 15.08.2018)',
    effectiveFrom: '2018-08-15',
    sourceVerification: 'VERIFIED (Fixed): 20%, effective 15.08.2018 — not 15%.',
    status: 'VERIFIED',
    category: 'deposits',
  },
  {
    id: 'd3-rule-2-dep',
    citation: 'Rule 2(1)(c), Companies (Acceptance of Deposits) Rules, 2014',
    actOrRules: 'Companies (Acceptance of Deposits) Rules, 2014',
    title: 'Definition of "Deposit" & Permitted Exclusions',
    summary:
      'Defines "deposit" broadly to cover any receipt of money by way of deposit, loan, or in any other form — with narrow exclusions (e.g., bank loans, certain director loans, advance for goods within 365 days). Lending from a non-member supplier outside trade advance is caught as a prohibited deposit.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Definition + exclusions.',
    status: 'VERIFIED',
    category: 'deposits',
  },
  {
    id: 'd3-rule-5-dpt3',
    citation: 'Rule 5 & Rule 16, Companies (Acceptance of Deposits) Rules, 2014 (Form DPT-3)',
    actOrRules: 'Companies (Acceptance of Deposits) Rules, 2014',
    title: 'Annual Return of Deposits (Form DPT-3 — 30 June)',
    summary:
      'Every company (other than Government companies) must file annual Return of Deposits / exempted receipts in Form DPT-3 on or before 30 June each year, with information audited as on 31 March.',
    deadlineNote: '30 June following end of FY (info as on 31 March)',
    formCode: 'DPT-3',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Due 30 June, information as on 31 March.',
    status: 'VERIFIED',
    category: 'deposits',
  },
  {
    id: 'd3-sec-74',
    citation: 'Section 74, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Repayment of Deposits & NCLT Extension (Sec. 74(2))',
    summary:
      'Governs repayment of deposits with interest on or before due date; Sec. 74(2) empowers the NCLT (Tribunal) to grant extension of time for repayment on sufficient grounds.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Sec. 74(2) allows NCLT extension.',
    status: 'VERIFIED',
    category: 'deposits',
  },
  {
    id: 'd3-sec-76a',
    citation: 'Section 76A, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Companies Amendment Act, 2015 / 2017)',
    title: 'Punishment for Contravention of Sec. 73 / Sec. 76',
    summary:
      'Company penalty: minimum ₹1 Cr or twice the amount of deposit (whichever is lower), extendable up to ₹10 Cr, plus repayment with interest. Officer in default: imprisonment up to 7 years, OR fine ₹25L to ₹2 Cr, OR both.',
    effectiveFrom: '2018-08-15',
    sourceVerification:
      'VERIFIED: Company ₹1 Cr or 2× deposit (lower) up to ₹10 Cr; Officer: up to 7 yrs, ₹25L–₹2 Cr, or both.',
    status: 'VERIFIED',
    category: 'deposits',
  },

  // ==========================================================
  // CLOSE-NEIGHBOUR DECOYS (7/10 Law Discrimination)
  // ==========================================================
  {
    id: 'd3-sec-73-2h',
    citation: 'Section 73(2)(d) / (h) — Deposit Insurance [OMITTED]',
    actOrRules: 'Companies Act, 2013',
    title: 'OMITTED Deposit Insurance Requirement (Distractor Only)',
    summary:
      'Deposit insurance was OMITTED by the Companies (Amendment) Act, 2017 effective 15 August 2018. Do NOT select as an active compliance requirement for member deposits.',
    effectiveFrom: '2018-08-15',
    sourceVerification: 'VERIFIED (Omitted w.e.f. 15.08.2018): Decoy only — removed from required answers.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-sec-79',
    citation: 'Section 79, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Sec. 77 Applicable to Acquisition of Charged Property',
    summary: 'Applies when acquiring a property already subject to a charge, or modifying terms/extent of existing charge — distinct from initial charge creation (Sec. 77(1)).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 77 vs Sec. 79.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-sec-180-1a',
    citation: 'Section 180(1)(a), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Sale, Lease or Disposal of Undertaking',
    summary: 'Requires SR for selling/leasing whole or substantially whole undertaking — distinct from borrowing ceiling under Sec. 180(1)(c).',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 180(1)(a) vs 180(1)(c).',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-sec-185',
    citation: 'Section 185, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Loans to Directors',
    summary: 'Restricts loans/guarantees to directors — NOT bank term loans taken BY the company or borrowing ceilings.',
    effectiveFrom: '2018-05-07',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 185 vs Sec. 180(1)(c) / Sec. 77.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-chg-2-3',
    citation: 'Forms CHG-2, CHG-3 & CHG-5 — ROC Certificates (Not Company Filings)',
    actOrRules: 'Companies (Registration of Charges) Rules, 2014',
    title: 'Certificates Issued BY the Registrar (Not Company Filings)',
    summary: 'CHG-2 = ROC certificate of registration of charge; CHG-3 = ROC certificate of modification; CHG-5 = ROC certificate of registration of satisfaction — NONE of these are filed by the company.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting company filings (CHG-1/CHG-4/CHG-9) vs ROC certificates.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-sec-55',
    citation: 'Section 55, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Redemption of Preference Shares (CRR)',
    summary: 'Applies to preference share capital redemption — NOT debenture redemption (Sec. 71 / DRR) or deposits (Sec. 73).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting preference shares vs debentures.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-sec-69',
    citation: 'Section 69, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Capital Redemption Reserve on Share Buy-Back',
    summary: 'Applies to equity share buy-back CRR — NOT Debenture Redemption Reserve (DRR, Rule 18) or Deposit Repayment Reserve Account (DRRA, Sec. 73).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting CRR vs DRR vs DRRA.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd3-decoy-sec-42',
    citation: 'Section 42, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Private Placement of Securities (PAS-4 / PAS-3)',
    summary: 'Applies alongside Sec. 71 for private placement of debentures, NOT bank loan charges or member deposits.',
    effectiveFrom: '2018-08-07',
    sourceVerification: 'Cross-department decoy contrasting securities placement vs loans/deposits.',
    status: 'VERIFIED',
    category: 'decoy',
  },
];

export function getLawReferenceD3ById(id: string): LawReference | undefined {
  return LAW_REFERENCES_D3.find((r) => r.id === id);
}
