import type { PublicLawReference } from './types';

export const PUBLIC_PC6_LAW_REFERENCES: PublicLawReference[] = [
  {
    id: 'pub-sec149-4-6',
    moduleId: 'pc-6.1',
    citation: 'Sec. 149(4)–(11) & Rule 4',
    actOrRules: 'Companies Act, 2013 / Directors Rules, 2014',
    title: 'Independent Directors — Composition, Eligibility & Tenure',
    summary:
      'Listed public cos: ≥1/3rd IDs. Unlisted public cos (Rule 4): ≥2 IDs if PU ≥₹10 Cr OR TO ≥₹100 Cr OR loans/debentures/deposits >₹50 Cr. Tenure: max 2×5 consecutive yrs (2nd via SR) + 3-yr cooling-off.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verify Rule 4 exemptions (JV, WOS, dormant) and Rule 6 ID data-bank compliance.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec149-woman',
    moduleId: 'pc-6.1',
    citation: 'Sec. 149(1) 2nd Proviso & Rule 3',
    actOrRules: 'Companies Act, 2013 / Directors Rules, 2014',
    title: 'Woman Director Mandate',
    summary:
      'Mandatory for every listed co. and every other public co. with PU ≥₹100 Cr OR TO ≥₹300 Cr. Intermittent vacancy filled at later of next BM or 3 months.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Rule 3, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec152-6',
    moduleId: 'pc-6.2',
    citation: 'Sec. 152(6)–(7) & Sec. 149(13)',
    actOrRules: 'Companies Act, 2013',
    title: 'Rotational Directors (2/3rd & 1/3rd Rule)',
    summary:
      'IDs excluded from total base. ≥2/3rd liable to retire by rotation (round UP); nearest to 1/3rd retire each AGM (FIFO longest in office; lots for same-day tie). Deemed reappointment u/s 152(7)(b) unless barred.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Explanation to Sec. 152(6) and five exceptions in Sec. 152(7)(b).',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec203',
    moduleId: 'pc-6.3',
    citation: 'Sec. 203 & Rule 8 / 8A KMP Rules',
    actOrRules: 'Companies Act, 2013 / KMP Rules, 2014',
    title: 'Whole-Time KMP (MD/CEO/WTD, CS & CFO)',
    summary:
      'Mandatory for every listed co. and unlisted public co. with PU ≥₹10 Cr. Subsidiary exception u/s 203(3). Vacancy filled by Board within 6 months u/s 203(4). File DIR-12 + MGT-14 (public co.) in 30d.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verify Sec. 203(5) post-2020 decriminalised monetary penalties.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec177',
    moduleId: 'pc-6.4',
    citation: 'Sec. 177 & Rule 6–7 MBP Rules',
    actOrRules: 'Companies Act, 2013 / MBP Rules, 2014',
    title: 'Audit Committee & Vigil Mechanism',
    summary:
      '≥3 directors, majority IDs, financially literate majority & Chair. Auditors/KMP have right to be heard, no vote u/s 177(7). Vigil Mechanism u/s 177(9) for listed, deposit-taking, and >₹50 Cr bank/PFI debt cos.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 177(2)–(9) & Rules 6–7 MBP Rules.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec178',
    moduleId: 'pc-6.4',
    citation: 'Sec. 178(1) & 178(5)',
    actOrRules: 'Companies Act, 2013',
    title: 'NRC & Stakeholders Relationship Committee',
    summary:
      'NRC: ≥3 NEDs, ≥50% IDs; Co. Chair cannot chair NRC. SRC: mandatory if >1,000 shareholders/debenture-holders/deposit-holders/other security holders at any time in FY; chaired by NED.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 178(1)–(5) & proviso.',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec180',
    moduleId: 'pc-6.5',
    citation: 'Sec. 180(1)(a) & (c)',
    actOrRules: 'Companies Act, 2013',
    title: 'Undertaking Disposal & Borrowing Limit (SR)',
    summary:
      'SR u/s 180(1)(a) for selling/disposing ≥20% net-worth or ≥20% total-income undertaking. SR u/s 180(1)(c) when borrowings exceed (PU + FR + SPA), excluding temporary loans (≤6m / on demand).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 180(1)(a) Explanation & Sec. 180(1)(c) (post-2017 SPA inclusion).',
    status: 'VERIFIED',
  },
  {
    id: 'pub-sec188',
    moduleId: 'pc-6.5',
    citation: 'Sec. 188, Rule 6A & e-Form AOC-2',
    actOrRules: 'Companies Act, 2013 / Accounts Amendment Rules, 2025',
    title: 'Related Party Transactions & Structured e-Form AOC-2',
    summary:
      'AC prior/omnibus approval (≤1 FY u/r 6A) applies even to ordinary-course arm’s-length RPTs. Non-exempt RPTs need Board/OR (related members barred from voting); 3m ratification u/s 188(3). Structured linked e-form AOC-2 eff. 14 Jul 2025.',
    effectiveFrom: '2025-07-14',
    sourceVerification:
      'Verify Rule 15 RPT turnover/net-worth limits and 14 Jul 2025 structured e-form AOC-2 notification.',
    status: 'VERIFY',
  },
];
