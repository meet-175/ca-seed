import type { PublicLawReference } from './types';

export const PUBLIC_CA_INTER_EXTRAS_LAW_REFERENCES: PublicLawReference[] = [
  {
    id: 'pub-sec26-31-32',
    moduleId: 'pc-1b.1',
    citation: 'Sec. 23, 26, 31 & 32',
    actOrRules: 'Companies Act, 2013 / PAS Rules, 2014',
    title: 'Prospectus Filing, Shelf Prospectus (PAS-2) & Red Herring Prospectus',
    summary:
      'Signed prospectus delivered to ROC on or before publication; issue within 90 days. Shelf Prospectus valid 1 year with Form PAS-2 1 month prior to subsequent offers. RHP omits price/quantum and is filed ≥3 days before opening.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies (Amendment) Act, 2019 (filing vs registration u/s 26(4)).',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec25-34-35',
    moduleId: 'pc-1b.2',
    citation: 'Sec. 25, 34, 35 & 447',
    actOrRules: 'Companies Act, 2013',
    title: 'Deemed Prospectus (OFS) & Criminal / Civil Prospectus Liability',
    summary:
      'Allotment to issue house offered to public within 6 months (or unpaid consideration) is presumed a deemed prospectus. Sec. 34 triggers Sec. 447 fraud liability; Sec. 35 creates civil compensation liability with defined director defences.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 25(2)–(4), Sec. 34 proviso, Sec. 35(2)–(3).',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec39-40',
    moduleId: 'pc-1b.3',
    citation: 'Sec. 39 & 40 · Rules 11–13 PAS',
    actOrRules: 'Companies Act, 2013 / PAS Rules, 2014',
    title: 'Minimum Subscription (90%), Listing Permission & Separate Bank Account',
    summary:
      'Min subscription (90%) within 30d else refund in 15d (15% p.a. interest). Prior stock exchange listing permission required (void if refused). Application monies ring-fenced in separate scheduled bank a/c. PAS-3 due 30d. Underwriting max 5% shares / 2.5% debentures.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 39(1)–(5), Sec. 40(1)–(6), Rules 11–13 PAS Rules.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-rule9a-pas6',
    moduleId: 'pc-1b.4',
    citation: 'Sec. 29 · Rules 9A & 9B PAS',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules (2025 Amend.)',
    title: 'Mandatory Demat — Unlisted Public (Rule 9A) vs Private (Rule 9B)',
    summary:
      'Rule 9A: unlisted public cos (excl. Nidhi, Govt co, WOS) must secure ISIN, demat pre-issue/transfer, and file half-yearly PAS-6 within 60 days. Rule 9B (eff. 12 Feb 2025): non-small private cos deadline extended to 30 Jun 2025 + 18-month rolling window from FY close.',
    effectiveFrom: '2025-02-12',
    sourceVerification: 'MCA Notification G.S.R. 131(E) dt. 12 Feb 2025 (Rule 9B extension).',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec77-79',
    moduleId: 'pc-3.5',
    citation: 'Sec. 77–79 · Rules 3 & 6 Charges',
    actOrRules: 'Companies Act, 2013 / Registration of Charges Rules, 2014',
    title: 'Creation & Modification of Charges (CHG-1 / CHG-9)',
    summary:
      'Post-2019 window: 30d normal + 30d additional fee + 60d ad valorem fee (max 120d total, NOT 300d). CHG-1 for non-debenture charges, CHG-9 for debentures. Unregistered charge void against liquidator and other creditors u/s 77(3).',
    effectiveFrom: '2018-11-02',
    sourceVerification: 'Companies (Amendment) Act, 2019 amending Sec. 77(1) provisos.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec82-87',
    moduleId: 'pc-3.6',
    citation: 'Sec. 82–87 · CHG-4 & CHG-8',
    actOrRules: 'Companies Act, 2013 / Registration of Charges Rules, 2014',
    title: 'Satisfaction of Charge (CHG-4) & RD Condonation (CHG-8)',
    summary:
      'File satisfaction in CHG-4 within 30d (extendable up to 300d with additional fees u/s 82(1) proviso). Beyond 300d or omission/misstatement on satisfaction/modification, apply to Regional Director u/s 87 in Form CHG-8.',
    effectiveFrom: '2018-11-02',
    sourceVerification: 'Sec. 82(1) proviso (300d satisfaction) & Sec. 87 (RD power).',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec139-1-6-8',
    moduleId: 'pc-5.7',
    citation: 'Sec. 139(1), (6) & (8)',
    actOrRules: 'Companies Act, 2013 / Audit & Auditors Rules, 2014',
    title: 'First Auditor, Subsequent Term & Casual Vacancy',
    summary:
      'First auditor (non-Govt): Board 30d, else members in EGM 90d (holds till 1st AGM). Subsequent auditor: 5-yr term, ADT-1 in 15d. Casual vacancy (non-Govt): Board 30d; if caused by resignation, GM approval needed within 3 months of Board recommendation.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 139(6)–(8) non-Govt vs Govt (C&AG 60d/30d/30d) timelines.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec140-141',
    moduleId: 'pc-5.8',
    citation: 'Sec. 140 & 141(3) · ADT-2 / ADT-3',
    actOrRules: 'Companies Act, 2013 / Audit & Auditors Rules, 2014',
    title: 'Removal, Resignation (ADT-3), Disqualifications & 20-Co Ceiling',
    summary:
      'Removal u/s 140(1): BR → ADT-2 to RD within 30d → RD approval → SR within 60d of order. Resignation u/s 140(2): ADT-3 within 30d. Sec. 141(3)(g): 20-company ceiling per partner excl. OPC, dormant, small, and pvt cos with PU <₹100 Cr.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 140(1)–(3) & Sec. 141(3)(a)–(i) disqualifications.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec144-148',
    moduleId: 'pc-5.9',
    citation: 'Sec. 144 & 148 · CRA-2 / CRA-4',
    actOrRules: 'Companies Act, 2013 / Cost Records & Audit Rules, 2014',
    title: 'Prohibited Non-Audit Services & Mandatory Cost Audit',
    summary:
      'Sec. 144 bars 8 non-audit services incl. internal audit, actuarial, investment advisory/banking, bookkeeping & management services. Sec. 148 Cost Audit: CRA-2 earlier of 30d from BM or 180d from FY start; CRA-3 report within 180d; CRA-4 XBRL within 30d of CRA-3.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 144(a)–(i) & Rule 6 Cost Records and Audit Rules, 2014.',
    status: 'VERIFIED',
  },
];
