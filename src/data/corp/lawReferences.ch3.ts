import type { LawReference } from '../../types/corp/companyLedger';

/**
 * Chapter III — Prospectus & Allotment of Securities (PA1 & PA2) legal references.
 *
 * Distinct `ch3-` IDs prevent collision with `lawReferences.d2.ts`.
 * Every Section 42 and Rule 14 entry carries `effectiveFrom` and explicit
 * `status: 'VERIFIED' | 'VERIFY'`. The five items flagged for pre-lock confirmation
 * are intentionally kept at `status: 'VERIFY'`.
 */
export const LAW_REFERENCES_CH3: LawReference[] = [
  // ==========================================================
  // SECTION 23 — PUBLIC OFFER & PRIVATE PLACEMENT
  // ==========================================================
  {
    id: 'ch3-sec-23-1',
    citation: 'Section 23(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III)',
    title: 'Modes of Issue of Securities by a Public Company',
    summary:
      'A public company may issue securities to the public through prospectus (Sec. 23(1)(a)), through private placement under Part II of Chapter III (Sec. 23(1)(b)), or through rights or bonus issue (Sec. 23(1)(c)). Listed or to-be-listed issues also comply with SEBI Act and ICDR regulations.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'Sec. 23(1) bare text, Companies Act, 2013 (notified 12 Sep 2013). Cross-reference SEBI ICDR for listed companies.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-23-2',
    citation: 'Section 23(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III)',
    title: 'Permitted Issue Routes for a Private Company',
    summary:
      'A private company may issue securities ONLY by way of rights issue or bonus issue (Sec. 23(2)(a)), or through private placement complying with Part II of Chapter III (Sec. 23(2)(b)). Read with Sec. 2(68)(iii), a private company is strictly prohibited from inviting the public to subscribe for any securities.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'Sec. 23(2) read with Sec. 2(68)(iii) bare text, Companies Act, 2013. Public offer requires conversion to public company under Sec. 14.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-14-convert',
    citation: 'Section 14, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter II)',
    title: 'Alteration of Articles — Conversion from Private to Public Company',
    summary:
      'A private company seeking to make a public offer must first convert into a public company by altering its Articles (deleting Sec. 2(68) restrictions) via Special Resolution under Sec. 14 and complying with incorporation/conversion filings before issuing a prospectus.',
    deadlineNote: 'MGT-14 within 30 days of Special Resolution',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 14(1)–(2) bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'constitution',
  },

  // ==========================================================
  // SECTION 39 & RULE 12 — ALLOTMENT RETURN (GENERAL / DECOY IN PA1)
  // ==========================================================
  {
    id: 'ch3-sec-39-4',
    citation: 'Section 39(4), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Return of Allotment — General / Public Allotment (30 Days)',
    summary:
      'Whenever a company having share capital makes an allotment of securities, it must file a return of allotment (Form PAS-3) with the Registrar. For non-private-placement allotments, Rule 12(1) prescribes 30 days. Private placement carries a stricter 15-day PAS-3 deadline under Sec. 42(8).',
    deadlineNote: '30 days (general allotment) · 15 days for private placement under Sec. 42(8)',
    formCode: 'PAS-3',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 39(4) bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-12-pas',
    citation: 'Rule 12, Companies (Prospectus & Allotment of Securities) Rules, 2014',
    actOrRules: 'PAS Rules, 2014',
    title: 'Return of Allotment in Form PAS-3 (Non-Private-Placement Window)',
    summary:
      'Prescribes filing Form PAS-3 within 30 days of allotment along with the list of allottees stating name, address, occupation, and securities allotted. Note: Rule 12 is a close-neighbour distractor against private placement PAS-3 (15 days under Sec. 42(8) / Rule 14(6)).',
    deadlineNote: '30 days from allotment (general / rights / bonus)',
    formCode: 'PAS-3',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Rule 12, Companies (Prospectus & Allotment of Securities) Rules, 2014.',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTION 42 — PRIVATE PLACEMENT (POST-2017 AMENDMENT)
  // ==========================================================
  {
    id: 'ch3-sec-42-1-2',
    citation: 'Section 42(1)–(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: 'Private Placement — Select Identified Persons & 200-Person FY Cap',
    summary:
      'An offer or invitation under Sec. 42 may be made only to a select group of persons identified by the Board, not exceeding 200 persons in the aggregate in a financial year (excluding QIBs and employees offered securities under an ESOP scheme pursuant to Sec. 62(1)(b)). No public advertisement or media/marketing distribution is permitted (Sec. 42(7)).',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'Sec. 42(1)–(2) & (7) bare text as substituted by Companies (Amendment) Act, 2017 (notified 7 Aug 2018).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-42-3',
    citation: 'Section 42(3) & (4), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: 'Application Money, Separate Scheduled Bank Account & No Fresh Offer Gate',
    summary:
      'Issue of private placement offer-cum-application letter follows Board identification. Monies received on application must be paid by cheque, demand draft, or other banking channel (not cash) and kept in a separate bank account in a scheduled bank — usable solely for adjustment against allotment or repayment if unable to allot. Under Sec. 42(5)/Rule 14(2), no fresh offer may be made unless allotments under an earlier offer are completed or withdrawn.',
    deadlineNote: 'Separate bank account locked until allotment & PAS-3 filing',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFY: Confirm exact sub-section wording of Sec. 42(3)/(4)/(6) regarding separate bank account restriction and prohibition on utilisation prior to PAS-3 filing against current bare Act text.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-42-6',
    citation: 'Section 42(6), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: '60-Day Allotment Deadline, 15-Day Refund & 12% p.a. Interest',
    summary:
      'Securities must be allotted within 60 days from the date of receipt of application money. If the company fails to allot within 60 days, it must repay the application money within 15 days from the expiry of that 60-day period. Failure to repay within those 15 days attracts simple interest at 12% per annum from the expiry of the 60th day.',
    deadlineNote: '60 days to allot → 15 days to refund → 12% p.a. interest thereafter',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'Sec. 42(6) bare text as substituted by Companies (Amendment) Act, 2017 (notified 7 Aug 2018).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-42-8',
    citation: 'Section 42(8), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: 'Return of Allotment (PAS-3) Within 15 Days & Fund-Use Bar',
    summary:
      'A company making any allotment under Sec. 42 must file a return of allotment (Form PAS-3) with the Registrar within 15 days from the date of allotment. Utilisation of monies raised through private placement is prohibited until the return of allotment is filed with the Registrar (Sec. 42(4) proviso).',
    deadlineNote: 'PAS-3 within 15 days of allotment',
    formCode: 'PAS-3',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'Sec. 42(8) bare text post-2017 Amendment (notified 7 Aug 2018). Tightened from 30 days to 15 days.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-42-9',
    citation: 'Section 42(9), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: 'Default Penalty for Delayed PAS-3 Filing',
    summary:
      'If a company defaults in filing the return of allotment within the 15-day period under Sec. 42(8), the company, its promoters, and directors are liable to a penalty of ₹1,000 per day of default, subject to a maximum of ₹25 lakh.',
    deadlineNote: '₹1,000/day capped at ₹25 lakh',
    effectiveFrom: '2018-08-07',
    sourceVerification: 'Sec. 42(9) bare text post-2017 Amendment.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-42-10',
    citation: 'Section 42(10), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: 'Contravention Penalty & Deemed Public Offer Risk',
    summary:
      'Subject to Sec. 42(11), if a company makes an offer or accepts monies in contravention of Sec. 42, the company, its promoters, and directors face monetary penalty up to the amount raised or ₹2 crore (whichever is lower), and the company must refund all monies with 12% p.a. interest within 30 days of the penalty order. Exceeding 200 persons can also trigger deemed public offer treatment under Sec. 42(11).',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFY: Confirm current Sec. 42(10) penalty amount and any post-2020 decriminalisation/adjudication amendments against latest bare Act text before locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // RULE 14, PAS RULES, 2014 (POST-2018 SECOND AMENDMENT)
  // ==========================================================
  {
    id: 'ch3-rule-14-1',
    citation: 'Rule 14(1), PAS Rules, 2014',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014 (2018 Amendment)',
    title: 'Prior Special Resolution & Explanatory Statement Disclosures',
    summary:
      'Requires prior approval of shareholders by a Special Resolution for each offer or invitation (filed in Form MGT-14 within 30 days u/s 117), with an explanatory statement disclosing particulars of the offer, price/justification, registered valuer details, basis of pricing, and allotment timeframe.',
    deadlineNote: 'MGT-14 within 30 days of SR; issue PAS-4 only after filing SR',
    formCode: 'MGT-14',
    effectiveFrom: '2018-08-07',
    sourceVerification: 'Rule 14(1) PAS Rules, 2014 (2018 Second Amendment, G.S.R. 752(E)).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-14-2',
    citation: 'Rule 14(2), PAS Rules, 2014',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014 (2018 Amendment)',
    title: '200-Person Aggregate FY Limit & Statutory Exclusions',
    summary:
      'The 200-person cap per financial year is reckoned separately for each kind of security (equity shares, preference shares, debentures) and excludes QIBs and employees under an ESOP scheme pursuant to Sec. 62(1)(b).',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFY: Confirm exact current Rule 14(2) wording for the 200-person cap, per-kind calculation, and full exclusion list (QIB, ESOP, any NBFC/HFC exceptions) against latest PAS Rules.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-14-2-iv',
    citation: 'Rule 14(2)(iv) / Sec. 62(1)(c), PAS & SCD Rules',
    actOrRules: 'PAS Rules, 2014 read with SCD Rules, 2014 (Rule 13)',
    title: 'Preferential Offer Overlap — SR & Registered Valuer Report',
    summary:
      'Where a private placement of shares also constitutes a preferential allotment under Sec. 62(1)(c) and Rule 13 of SCD Rules, a Special Resolution and registered valuer report are required unless an exemption applies.',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFY: Confirm Rule 14(2)(iv) exact interaction with Sec. 62(1)(c) and Rule 13 SCD Rules on whether SR + valuation report are mandatory across every preferential offer variant.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-14-4-pas4',
    citation: 'Rule 14(3)–(4), PAS Rules, 2014 — Form PAS-4',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014 (2018 Amendment)',
    title: 'Offer-cum-Application Letter (PAS-4) — Serially Numbered & Addressed',
    summary:
      'The private placement offer-cum-application letter in Form PAS-4 must be serially numbered and addressed specifically to the person to whom the offer is made, sent in writing or electronic mode within 30 days of recording the name. No other person may apply.',
    deadlineNote: 'Dispatch PAS-4 within 30 days of Board recording identified names',
    formCode: 'PAS-4',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFY: Confirm current Rule 14 sub-rule numbering (14(3)/14(4)/14(5)/14(6)/14(8)) and PAS-4/PAS-5 attachment requirements on MCA V3 portal.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-14-5-pas5',
    citation: 'Rule 14(4)–(5), PAS Rules, 2014 — Form PAS-5',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014 (2018 Amendment)',
    title: 'Complete Record of Private Placement Offers (Form PAS-5)',
    summary:
      'The company must maintain a complete record of private placement offers in Form PAS-5 containing details of every identified offeree, serial number of PAS-4 issued, and dispatch records.',
    formCode: 'PAS-5',
    effectiveFrom: '2018-08-07',
    sourceVerification: 'Rule 14(4) PAS Rules, 2014 (record retained by company; not filed as standalone form on V3 unless required as attachment).',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // SUPPORTING / CLOSE-NEIGHBOUR DECOYS
  // ==========================================================
  {
    id: 'ch3-form-mgt14',
    citation: 'Section 117(3)(a) & Form MGT-14',
    actOrRules: 'Companies Act, 2013 & Management & Administration Rules, 2014',
    title: 'Filing Special Resolution with ROC Within 30 Days',
    summary:
      'Every Special Resolution (including Sec. 42 private placement approval) must be filed with the Registrar in Form MGT-14 within 30 days of passing; under Rule 14(8), PAS-4 is issued only after MGT-14 filing.',
    deadlineNote: '30 days from date of Special Resolution',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 117(3)(a) read with Rule 24, Management & Administration Rules, 2014.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-decoy-sec-62-1a',
    citation: 'Section 62(1)(a), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Rights Issue to Existing Equity Shareholders',
    summary:
      'Proportional further issue exclusively to existing equity shareholders with right of renunciation — distinct from private placement to select outside investors under Sec. 42.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting rights issue vs private placement.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'ch3-decoy-sec-63',
    citation: 'Section 63, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Issue of Bonus Shares (Capitalisation of Reserves)',
    summary:
      'Issues fully paid shares to existing members free of cash consideration from free reserves, securities premium, or CRR — does not raise fresh cash capital.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting bonus issue vs cash fund-raising.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'ch3-decoy-sec-68',
    citation: 'Section 68, Companies Act, 2013 (Form SH-11)',
    actOrRules: 'Companies Act, 2013',
    title: 'Buy-Back of Securities',
    summary:
      'Repurchase of a company’s own shares out of permitted sources — opposite of issuing fresh securities.',
    formCode: 'SH-11',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting buy-back vs allotment.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'ch3-decoy-pas6',
    citation: 'Rule 9A — Form PAS-6',
    actOrRules: 'PAS Rules, 2014 (2019 Third Amendment)',
    title: 'Half-Yearly Demat Share Capital Audit Report',
    summary:
      'Applies to unlisted public companies issuing securities in demat form — NOT applicable to Aarav Technologies Private Limited.',
    formCode: 'PAS-6',
    effectiveFrom: '2019-09-30',
    sourceVerification: 'Close-neighbour decoy for private company filing selection.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'ch3-decoy-sebi-icdr',
    citation: 'SEBI (ICDR) Regulations, 2018',
    actOrRules: 'SEBI Regulations, 2018',
    title: 'Issue of Capital & Disclosure Requirements (Listed Entities)',
    summary:
      'Overlay governing public issues, preferential issues, and QIPs by listed or to-be-listed public companies — NOT applicable to unlisted private companies like Aarav.',
    effectiveFrom: '2018-09-11',
    sourceVerification: 'Close-neighbour decoy/overlay contrasting listed vs unlisted entities.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'ch3-decoy-sec-71',
    citation: 'Section 71, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Debentures, Debenture Trustee & DRR',
    summary:
      'Governs debt debentures and trustee/DRR compliance — distinct from equity private placement offer procedure (though a private placement of debentures also complies with Sec. 42).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 71 vs Sec. 42.',
    status: 'VERIFIED',
    category: 'decoy',
  },

  // ==========================================================
  // SECTION 26 — CONTENTS & FILING OF PROSPECTUS (CH3.3)
  // ==========================================================
  {
    id: 'ch3-sec-26-1',
    citation: 'Section 26(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I) & SEBI (ICDR) Regulations, 2018',
    title: 'Mandatory Contents & Statutory Disclosures in Prospectus',
    summary:
      'Every prospectus issued by or on behalf of a public company must be dated, signed, and state such information and set out such reports on financial information as specified by SEBI in consultation with the Central Government (including issuer details, risk factors, capital structure, objects, offer terms, minimum subscription, management, financial information, litigation, material contracts, auditor’s report, expert consents, and listing permission statement). For listed companies, bare Sec. 26 is NOT exhaustive — current Schedule VI of SEBI (ICDR) Regulations governs.',
    effectiveFrom: '2018-05-07',
    sourceVerification:
      'VERIFY: Bare Sec. 26(1) defers detailed disclosures to SEBI regulations; verify mandatory contents against current Schedule VI of SEBI (ICDR) Regulations, 2018 for listed issuers.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-26-2',
    citation: 'Section 26(2)–(4), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (amended by Companies (Amendment) Act, 2019)',
    title: 'Filing of Dated & Signed Prospectus with ROC Before Circulation',
    summary:
      'No prospectus shall be issued unless, on or before the date of its publication, a copy signed by every person named as a director or proposed director (or duly authorised attorney) has been filed with the Registrar for filing/record. The Companies (Amendment) Act, 2019 replaced "registration" with "filing". A prospectus ceases to be valid if not issued within 90 days of filing with the Registrar.',
    deadlineNote: 'File with ROC ON OR BEFORE circulation/publication · Issue within 90 days of filing',
    effectiveFrom: '2019-08-15',
    sourceVerification:
      'VERIFIED: Sec. 26(4) / Sec. 26(2) workflow requires signed & dated prospectus filed with ROC BEFORE circulation/publication (amended 2019 from "registered" to "filed").',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-26-3',
    citation: 'Section 26(3) (read with Sec. 27), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Variation of Terms of Contract / Objects in Prospectus',
    summary:
      'A company shall not vary the terms of a contract referred to in the prospectus or objects for which the prospectus was issued except with approval/authority of the company in general meeting by way of Special Resolution (with exit offer for dissenting shareholders where applicable under Sec. 27).',
    deadlineNote: 'Special Resolution required (MGT-14 within 30 days); exit offer rules apply for unutilised funds',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec. 26(3) / Sec. 27 bare text, Companies Act, 2013 — confirm exact sub-section mapping if referencing pre-amendment vs post-2017 bare Act numbering.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-26-5',
    citation: 'Section 26(5), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Expert Consent Statement & Withdrawal Before Circulation',
    summary:
      'A prospectus shall not include a statement purporting to be made by an expert (e.g., statutory auditor, registered valuer, engineer, advocate) unless the expert is not engaged/interested in the formation/promotion/management of the company, has given written consent to the issue of the prospectus, and has NOT withdrawn such consent before delivery of a copy to the Registrar for filing. The prospectus must contain a statement that the expert has given and has not withdrawn consent; if withdrawn before circulation, the prospectus MUST be corrected and re-filed.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 26(5) bare text, Companies Act, 2013. Statement of consent + non-withdrawal is mandatory prior to filing/circulation.',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTIONS 25 & 28 — DEEMED PROSPECTUS & OFFER FOR SALE (CH3.4)
  // ==========================================================
  {
    id: 'ch3-sec-25-1',
    citation: 'Section 25(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Document Containing Offer of Securities for Sale — Deemed Prospectus',
    summary:
      'Where a company allots or agrees to allot securities with a view to all or any of them being offered for sale to the public, ANY document by which the offer for sale to the public is made is deemed to be a prospectus issued by the company. All enactments and rules as to prospectus contents, filing, and misstatement liability (Sec. 26 & Sec. 34–36) apply identically.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 25(1) bare text, Companies Act, 2013 (includes the 6-month / consideration-unpaid rebuttable presumptions under Sec. 25(2)).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-25-2-3',
    citation: 'Section 25(2)–(3), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Presumptions & Additional Statement of Details (with Sec. 26)',
    summary:
      'Presumes offer-for-sale intent if offered to the public within 6 months of allotment OR before full consideration is received by the company. The deemed prospectus must state (in addition to Sec. 26 disclosures) the net amount of consideration received/to be received by the company and the time and place at which the underlying allotment contract may be inspected. Signatures are required by the company directors / two directors or partners of the issuing house.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact sub-rule / sub-section mapping between Sec. 25(2) (presumptions) and Sec. 25(3) (additional statement of details) against current bare Act text.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-28',
    citation: 'Section 28, Companies Act, 2013 (Rule 8, PAS Rules)',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Offer of Sale of Shares by Certain Members (Deemed Prospectus)',
    summary:
      'Where certain members (e.g., promoters) of a company propose, in consultation with the Board of Directors, to offer part or whole of their shareholding to the public, any document inviting the public to buy those shares is deemed to be a prospectus issued by the company. Sec. 26 contents, filing before circulation, and Sec. 34–36 civil/criminal liability apply, and selling members must reimburse company expenses (Sec. 28(3)).',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 28(1)–(3) bare text, Companies Act, 2013 read with Rule 8 PAS Rules, 2014.',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTIONS 29, 30 & 33 — DEMAT, ADVERTISEMENT & ABRIDGED (CH3.5)
  // ==========================================================
  {
    id: 'ch3-sec-29',
    citation: 'Section 29, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (amended by Companies (Amendment) Act, 2019)',
    title: 'Public Offer of Securities in Dematerialised Form Only',
    summary:
      'Every company making a public offer (and such other class of public companies as prescribed, e.g., unlisted public companies under Rule 9A PAS Rules) shall issue the securities ONLY in dematerialised form by complying with the Depositories Act, 1996. Physical share certificates may NOT be offered as an option in a public offer.',
    effectiveFrom: '2019-08-15',
    sourceVerification:
      'VERIFIED: Sec. 29(1) bare text post-2019 Amendment (word "public" removed from "unlisted public" clause; compulsory demat for public offers under Depositories Act, 1996).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-30',
    citation: 'Section 30(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I) & SEBI ICDR Ads Code',
    title: 'Advertisement of Prospectus — Prescribed Contents & Non-Substitution',
    summary:
      'Where an advertisement of any prospectus of a company is published in any manner, it is mandatory to specify therein the contents of its memorandum as regards the objects, the liability of members, the amount of share capital, the names of the signatories to the memorandum and the number of shares subscribed for by them, and its capital structure. An advertisement CANNOT substitute for filing and circulating the actual prospectus.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact prescribed advertisement form and any additional SEBI (ICDR) public-issue advertisement disclosures before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-33',
    citation: 'Section 33(1), Companies Act, 2013 (Form 2A / Abridged Prospectus)',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Issue of Application Forms Accompanied by Abridged Prospectus',
    summary:
      'No form of application for the purchase of any securities of a company shall be issued unless accompanied by an abridged prospectus containing salient features as specified by SEBI (bearing matching printed number/reference to the filed prospectus). Narrow exceptions apply only for bona fide underwriting invitations or securities not offered to the public. On request, a full copy of the prospectus must be furnished before closing of subscription.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 33(1)–(3) bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTION 31 & RULE 15 — SHELF PROSPECTUS (CH3.6)
  // ==========================================================
  {
    id: 'ch3-sec-31',
    citation: 'Section 31, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Shelf Prospectus — One-Year Validity & Information Memorandum',
    summary:
      'Any class or classes of companies prescribed by SEBI may file a shelf prospectus with the Registrar at the stage of the first offer of securities. It remains valid for a period NOT exceeding one year commencing from the date of opening of the first offer of securities under that prospectus. No further prospectus is required for second or subsequent offers during that validity period, PROVIDED an information memorandum containing all material facts (new charges created, changes in financial position between the first/previous offer and succeeding offer, and other prescribed changes) is filed with the Registrar prior to the issue of the second or subsequent offer.',
    deadlineNote: 'Valid ≤ 1 year from opening of first offer · File Information Memorandum prior to each subsequent offer',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Sec. 31(1)–(3) bare text, Companies Act, 2013 — one-year maximum validity from opening date of first offer.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-15-im',
    citation: 'Rule 15 / Form PAS-2, PAS Rules, 2014 (Verify Sub-Rule)',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014',
    title: 'Information Memorandum Filing Prior to Subsequent Offer',
    summary:
      'Prescribes the filing of the Information Memorandum (detailing new charges, material changes in financial position, and prescribed updates since the previous offer) with the Registrar within the prescribed window prior to making a second or subsequent offer under a shelf prospectus. Also note that investors who applied prior to intimation of material changes must be given an intimation and refund option.',
    deadlineNote: 'File prior to subsequent offer (within prescribed pre-offer window — verify Form PAS-2 & rule numbering)',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFY: Confirm current sub-rule numbering (Rule 15 reference vs. Rule 10 / Form PAS-2 in amended PAS Rules, 2014) and exact pre-offer filing window before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sebi-icdr-shelf',
    citation: 'SEBI (ICDR) & NCS Regulations — Shelf Overlay',
    actOrRules: 'SEBI Regulations (Listed Issuers Only)',
    title: 'SEBI Overlay for Shelf Prospectus Eligibility & Tranche Filing',
    summary:
      'For listed entities (and eligible issuers of non-convertible debt/securities), SEBI prescribes the class of companies entitled to file a shelf prospectus under Sec. 31 and additional tranche prospectus / exchange disclosure obligations beyond the bare Companies Act layer.',
    effectiveFrom: '2018-09-11',
    sourceVerification:
      'SEBI overlay applies only to listed / to-be-listed issuers and SEBI-prescribed classes; cross-check current SEBI (ICDR)/(NCS) regulations for tranche filing.',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTION 32 — RED HERRING PROSPECTUS (CH3.7)
  // ==========================================================
  {
    id: 'ch3-sec-32-1',
    citation: 'Section 32(1) & Explanation, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Red Herring Prospectus — Definition & Same Obligations',
    summary:
      'A red herring prospectus (RHP) means a prospectus which does not include complete particulars of the quantum or price of the securities included therein. Under Sec. 32(3), it carries the same obligations as are applicable to a prospectus — including liability for misstatements — and must be followed by a final prospectus stating total capital raised, closing price, and other omitted details.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 32(1), (3) & Explanation bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-32-2',
    citation: 'Section 32(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Filing RHP With ROC At Least 3 Days Prior to Opening',
    summary:
      'A company proposing to make an offer of securities may issue a red herring prospectus prior to the issue of a prospectus. It MUST be filed with the Registrar at least three days prior to the opening of the subscription list and the offer.',
    deadlineNote: 'File with ROC ≥ 3 days prior to opening of subscription list / offer',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 32(2) bare text, Companies Act, 2013 — minimum 3-day pre-opening filing with ROC.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-32-5',
    citation: 'Section 32(3)–(5), Companies Act, 2013 (Verify Sub-Section)',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Highlighting Variations Between RHP and Final Prospectus',
    summary:
      'Any variation between the red herring prospectus and a prospectus MUST be highlighted as variations in the final prospectus. Upon closing of the offer, the prospectus stating total capital raised (debt or share capital), closing price, and any other omitted details must be filed with the Registrar and SEBI.',
    deadlineNote: 'Highlight all variations & file final prospectus with ROC and SEBI upon closing',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact sub-section/sub-rule mapping (Sec. 32(3) second sentence vs. Sec. 32(4)/(5) formatting rules under PAS Rules/SEBI ICDR) for variation highlighting.',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTION 27 & RULE 7 — VARIATION OF OBJECTS (CH3.8)
  // ==========================================================
  {
    id: 'ch3-sec-27-1',
    citation: 'Section 27(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Variation in Terms of Contract or Objects in Prospectus — Special Resolution',
    summary:
      'A company shall not, at any time, vary the terms of a contract referred to in the prospectus or objects for which the prospectus was issued, except subject to the approval of, or except subject to an authority given by, the company in general meeting by way of a Special Resolution. Dissenting shareholders must be given an exit offer by promoters/controlling shareholders (Sec. 27(2)).',
    deadlineNote: 'MGT-14 within 30 days of Special Resolution',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Sec. 27(1) bare text, Companies Act, 2013 (exit offer for dissenting shareholders in Sec. 27(2) / SEBI regulations).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-27-2-postal',
    citation: 'Section 27(1) Proviso & Rule 7, PAS Rules — Postal Ballot',
    actOrRules: 'Companies Act, 2013 & Sec. 110 Postal Ballot',
    title: 'Mandatory Special Resolution Passed Through Postal Ballot',
    summary:
      'The Special Resolution for varying the terms of a contract or objects of unutilised prospectus proceeds MUST be passed through postal ballot (Sec. 27(1) proviso / Sec. 110), accompanied by the prescribed notice particulars and newspaper publication. A Board resolution alone is ultra vires and void for changing prospectus objects.',
    deadlineNote: '30-day postal ballot window · File MGT-14 within 30 days of SR',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Sec. 27(1) first proviso read with Sec. 110 & Rule 7 PAS Rules, 2014 — Special Resolution by postal ballot required.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-7-pas',
    citation: 'Rule 7, Companies (Prospectus & Allotment of Securities) Rules, 2014',
    actOrRules: 'PAS Rules, 2014',
    title: 'Notice Particulars, Form PAS-1 Newspaper Publication & Website Display',
    summary:
      'Prescribes that the postal ballot notice for variation of objects must contain detailed particulars (original object, total money raised & utilised/unutilised, proposed new object, justification, estimated financial impact/risk factors, completion schedule, and shareholder approval details). The notice details must also be published in at least one English and one vernacular newspaper circulating in the city/district/state where the registered office is situated (Form PAS-1) and placed on the company’s website, if any.',
    deadlineNote: 'Publish in 1 English + 1 vernacular newspaper (registered office state) & on website',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFY: Confirm exact wording of Rule 7(1)–(4) PAS Rules, 2014 (exact newspaper circulation locality wording — district vs. state — and complete list of prescribed particulars / Form PAS-1) before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTIONS 34, 35 & 36 — LIABILITY FOR MISSTATEMENT (CH3.9)
  // ==========================================================
  {
    id: 'ch3-sec-34-1',
    citation: 'Section 34(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Criminal Liability for Misstatements in Prospectus',
    summary:
      'Where a prospectus includes any statement which is untrue or misleading in form or context, or omits any matter likely to mislead, every person who authorises the issue of such prospectus (including the company, directors, proposed directors, promoters, and authorising officers) is liable under Sec. 447 (fraud).',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 34 bare text (opening liability clause covering persons authorising the issue, company, directors, promoters), Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-34-2',
    citation: 'Section 34 Proviso (Defences), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Statutory Defences to Criminal Liability Under Sec. 34',
    summary:
      'No liability attaches under Sec. 34 if a person proves that (a) the statement or omission was immaterial, or (b) he had reasonable grounds to believe, and did up to the time of issue of the prospectus believe, that the statement was true or the inclusion/omission was necessary. Related Sec. 35(2) defences include withdrawal of consent before issue or issue without knowledge/consent with reasonable public notice.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 34 proviso statutory defences bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-35-1',
    citation: 'Section 35(1)–(3), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Civil Liability for Misstatements — Compensation to Subscribers',
    summary:
      'Where a person has subscribed for securities acting on any misleading statement or omission in a prospectus and has sustained loss or damage as a consequence, the company and every person who is a director, proposed director, promoter, expert, or authorising person is liable to pay compensation to every person who has sustained such loss or damage. Extent of reliance and causation matter. Statutory defences apply under Sec. 35(2) (consent withdrawn before issue, issue without knowledge/consent, reasonable belief on expert statement).',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact Sec. 35(1)/(2) compensation quantification principles and Sec. 35(3) unlimited personal liability threshold (intent to defraud) against current bare Act text.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-36',
    citation: 'Section 36, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Punishment for Fraudulently Inducing Persons to Invest Money',
    summary:
      'Any person who, either knowingly or recklessly, makes any statement, promise, or forecast which is false, deceptive, or misleading, or deliberately conceals any material facts, to induce another person to enter into an agreement for acquiring/subscribing/disposing of securities is liable for action under Sec. 447 (fraud). Applies broadly even outside a formal prospectus.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact current Sec. 36 & Sec. 447 penalty slabs (imprisonment/fine thresholds post-2017/2020 amendments) against latest bare Act text before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTION 39 & RULE 11 — ALLOTMENT GATE (CH3.10)
  // ==========================================================
  {
    id: 'ch3-sec-39-1',
    citation: 'Section 39(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Minimum Subscription Requirement Before Allotment',
    summary:
      'No allotment of any securities of a company offered to the public for subscription shall be made unless the amount stated in the prospectus as the minimum amount has been subscribed and the sums payable on application for the amount so stated have been paid to and received by the company by cheque or other instrument.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Sec. 39(1) bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-39-2',
    citation: 'Section 39(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Minimum Application Money — Not Less Than 5% of Nominal Amount',
    summary:
      'The amount payable on application on every security shall not be less than five per cent (5%) of the nominal amount of the security, or such other percentage or amount as may be specified by SEBI by making regulations in this behalf.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Sec. 39(2) bare text, Companies Act, 2013 (≥ 5% of nominal amount; SEBI may prescribe higher percentage, e.g., 25% for public issues).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-39-3',
    citation: 'Section 39(3), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Refund of Application Money on Failure of Minimum Subscription',
    summary:
      'If the stated minimum amount has not been subscribed and the sum payable on application is not received within 30 days from the date of issue of the prospectus (or such period specified by SEBI), the amount received must be returned within such time and manner as prescribed (Rule 11, PAS Rules — 15 days from closure of issue; interest for delay).',
    deadlineNote: '30-day subscription window → 15-day refund window (Rule 11 — verify exact interest wording)',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFY: Confirm exact Sec. 39(3) cross-reference with Rule 11 refund trigger (15 days from closure) and interest rate wording (15% p.a. in bare Rule 11 vs. scenario benchmark 12% p.a.) before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-11-pas',
    citation: 'Rule 11, Companies (Prospectus & Allotment of Securities) Rules, 2014',
    actOrRules: 'PAS Rules, 2014',
    title: 'Refund of Application Money & Interest for Delay',
    summary:
      'Prescribes that if minimum subscription is not received, application money must be repaid within 15 days from the closure of the issue; if not repaid within that period, the directors who are officers in default are jointly and severally liable to repay the money with interest.',
    deadlineNote: 'Refund within 15 days of issue closure · verify statutory interest rate wording',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFY: Exact wording of Rule 11(1)–(2) PAS Rules, 2014 regarding "from the closure of the issue", joint & several director liability, and statutory interest rate (15% p.a. bare Rule 11 vs. 12% p.a. Sec. 42(6) private placement) before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // SECTION 40 — LISTING PERMISSION & SEPARATE BANK ACCOUNT (CH3.11)
  // ==========================================================
  {
    id: 'ch3-sec-40-1',
    citation: 'Section 40(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Mandatory Application for Listing Permission Before Public Offer',
    summary:
      'Every company making a public offer shall, before making such offer, make an application to one or more recognised stock exchange or exchanges and obtain permission for the securities to be dealt with in such stock exchange or exchanges. Where a prospectus states that an application has been made, it must also state the name or names of the stock exchange(s) in which the securities shall be dealt with (Sec. 40(2)).',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFIED: Sec. 40(1) bare text, Companies Act, 2013 — prior application to one or more recognised stock exchanges and disclosure in the prospectus before public offer.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-40-2',
    citation: 'Section 40(2) (read with Sec. 40(1) & 40(5)), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Consequence of Refusal / Absence of Listing Permission',
    summary:
      'If listing permission is refused or not granted by the named recognised stock exchange(s), allotment of securities under the public offer cannot lawfully be made/completed and any application money received must be refunded within the prescribed time with applicable interest. The prospectus must disclose every stock exchange applied to so subscribers are protected.',
    deadlineNote: 'No allotment if listing refused · Refund application money with interest',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact bare-text wording of Sec. 40(2) and Sec. 40(5) (exchange naming rule, exact refund window & interest rate on listing refusal, and current penalty slabs) before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-sec-40-3',
    citation: 'Section 40(3), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (Chapter III, Part I)',
    title: 'Separate Bank Account & Restriction on Utilisation of Application Money',
    summary:
      'All monies received on application from the public for subscription to the securities shall be kept in a separate bank account in a scheduled bank and shall NOT be utilised for any purpose other than (a) adjustment against allotment of securities where the securities have been permitted to be dealt with in the stock exchange(s) specified in the prospectus, or (b) repayment of monies within the time specified by SEBI where the company is for any other reason unable to allot securities.',
    deadlineNote: 'Separate scheduled bank account · Zero working-capital use before allotment + PAS-3',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'VERIFY: Confirm exact bare-text wording of Sec. 40(3) (scheduled bank account, permitted uses (a) and (b), and interaction with PAS-3 filing / SEBI ASBA rules) before final locking.',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // RULE 9A & FORM PAS-6 — DEMAT BRIDGE (CH3.12)
  // ==========================================================
  {
    id: 'ch3-rule-9a-small-co',
    citation: 'Rule 9A & Sec. 2(85) Small Company Threshold (Rule 9A/9B, PAS Rules)',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014',
    title: 'Demat Applicability & Small-Company Exemption Threshold',
    summary:
      'Rule 9A mandates dematerialisation of securities for every unlisted public company regardless of size (subject only to narrow exemptions such as Nidhi, Government company, and wholly-owned subsidiary). Under Rule 9B, non-small private companies had an extended initial compliance deadline of 30 Jun 2025, with an 18-month rolling rule from the end of the financial year in which a private company ceases to be a "small company" under Sec. 2(85) — paid-up share capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr (eff. 1 Dec 2025).',
    effectiveFrom: '2025-12-01',
    sourceVerification:
      'Updated per Sec. 2(85) small-company thresholds (paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr, eff. 1 Dec 2025) and Rule 9B private-company demat deadline (30 Jun 2025 + 18-month rolling rule from FY-end of ceasing to be small).',
    status: 'VERIFY',
    category: 'share_capital',
  },
  {
    id: 'ch3-rule-9a-pas6',
    citation: 'Rule 9A(8) — Form PAS-6, PAS Rules, 2014',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014',
    title: 'Half-Yearly Reconciliation of Share Capital Audit Report (Form PAS-6)',
    summary:
      'Every covered company must submit Form PAS-6 (Reconciliation of Share Capital Audit Report, certified by a practicing Company Secretary or Chartered Accountant) to the Registrar within 60 days from the conclusion of each half-year (i.e., by 29 November for Apr–Sep and 30 May for Oct–Mar).',
    deadlineNote: 'Within 60 days from the end of each half-year (e.g., 30 Sep → 29 Nov; 31 Mar → 30 May)',
    formCode: 'PAS-6',
    effectiveFrom: '2019-09-30',
    sourceVerification:
      'VERIFIED: Rule 9A(8) PAS Rules, 2014 (inserted by 2019 Third Amendment, G.S.R. 376(E)) — Form PAS-6 due within 60 days of conclusion of each half-year.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
];

export function getLawReferenceCh3ById(id: string): LawReference | undefined {
  return LAW_REFERENCES_CH3.find((r) => r.id === id);
}
