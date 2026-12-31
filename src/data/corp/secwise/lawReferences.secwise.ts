import type { SecWiseLawReference } from './types';

export const SECWISE_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'sw-sec46',
    moduleId: 'sec-46',
    citation: 'Sec. 46(1)–(4) & Sec. 22',
    actOrRules: 'Companies Act, 2013',
    title: 'Share Certificate Delivery, Common Seal & False Issue Penalty',
    summary:
      'Deliver within 2 months of allotment or 1 month of receipt of transfer instrument (Sec. 56(4) cross-check). Sign by 2 directors or 1 director + CS; affix common seal if company has one. Sec. 46(4) penalty for non-compliant/duplicate issue: verify fine amounts post-2020 amendments.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 46(1)–(4) — verify delivery cross-reference with Sec. 56(4), common-seal amendment eff. 2015-05-29, and current penalty caps.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec47',
    moduleId: 'sec-47',
    citation: 'Sec. 47(2)',
    actOrRules: 'Companies Act, 2013',
    title: 'Voting Rights & Proportionate Weighting',
    summary:
      'Preference shareholders vote only on resolutions directly affecting preference rights, winding up, or repayment/reduction of equity or preference capital. Voting weight is proportionate to paid-up preference (or equity) share capital.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 47(2) — verify two-year unpaid dividend voting-right proviso and GSR 464(E) private-company exemption.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec48',
    moduleId: 'sec-47',
    citation: 'Sec. 48',
    actOrRules: 'Companies Act, 2013',
    title: 'Variation of Shareholders’ Rights — Separate Class Meeting',
    summary:
      'Where a resolution varies rights attached to a class of shares, obtain written consent of at least 3/4th of issued shares of that class or pass a Special Resolution at a separate class meeting.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 48 — verify 10% dissenting-holder NCLT objection window (21 days) and cross-class consent rule.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec61',
    moduleId: 'sec-61',
    citation: 'Sec. 61(1)–(2) & Sec. 64(1)',
    actOrRules: 'Companies Act, 2013 · Rule 15',
    title: 'Five Permitted Alterations of Share Capital & SH-7 Filing',
    summary:
      'Sec. 61(1) permits: (a) increase authorised capital, (b) consolidate & divide, (c) sub-divide, (d) convert fully paid-up shares into stock & reconvert, (e) cancel unissued shares. File notice in Form SH-7 within 30 days u/s 64(1) & Rule 15.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 61(1) 5 alterations, Sec 61(2) consolidation Tribunal-approval proviso, and Sec 64(1)/Rule 15 SH-7 filing.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec62b',
    moduleId: 'sec-62b',
    citation: 'Sec. 62(1)(b) · GSR 464(E)',
    actOrRules: 'Companies Act, 2013 · MCA Notification',
    title: 'ESOP — Private Company OR Exemption vs Public Company SR',
    summary:
      'Employee stock option grants normally require a Special Resolution (public companies); under GSR 464(E) dated 5 June 2015, a private company may pass an Ordinary Resolution at a general meeting.',
    effectiveFrom: '2015-06-05',
    sourceVerification:
      'Sec 62(1)(b) — verify GSR 464(E) private-company OR substitution and Rule 12(1)–(11) ESOP scheme disclosures.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec62c',
    moduleId: 'sec-62c',
    citation: 'Sec. 62(1)(c) · Rule 13',
    actOrRules: 'Companies Act, 2013 · Share Capital Rules',
    title: 'Preferential Allotment — SR & Registered Valuer Report',
    summary:
      'Preferential allotment requires a prior Special Resolution and a registered valuer’s valuation report determining price (for cash or other consideration), specifying price, allottees, and consideration.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 62(1)(c) & Rule 13 — verify interplay with Sec. 42 private placement (PAS-3 15 days vs 30 days) and Sec. 247 valuer.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec64',
    moduleId: 'sec-64',
    citation: 'Sec. 64(1)–(2) · Rule 15',
    actOrRules: 'Companies Act, 2013 · Share Capital Rules',
    title: 'Notice of Alteration of Share Capital (Form SH-7, 30 Days)',
    summary:
      'File notice in Form SH-7 with the Registrar within 30 days of altering share capital, increasing authorised capital, or redeeming redeemable preference shares, along with altered Memorandum. Late filing attracts additional fees and Sec. 64(2) penalties.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 64(1)–(2) & Rule 15 — verify current post-2020 daily penalty amounts and cap for SH-7 delay.',
    status: 'VERIFY',
  },
  {
    id: 'sw-sec72',
    moduleId: 'sec-72',
    citation: 'Sec. 72(1)–(2) · Form SH-13',
    actOrRules: 'Companies Act, 2013 · Rule 19',
    title: 'Power to Nominate Securities Holder (Form SH-13)',
    summary:
      'Every holder of securities may nominate a person in Form SH-13 at any time; upon death of the holder, all rights vest in the nominee. If the nominee predeceases the nominator, nomination is cancelled and a fresh nomination may be made.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 72(1)–(2) & Rule 19 — verify Form SH-13 (nomination) and SH-14 (cancellation/variation) procedures.',
    status: 'VERIFY',
  },
];

export const SECWISE_VERIFY_ITEMS = SECWISE_LAW_REFERENCES.filter(
  (r) => r.status === 'VERIFY'
);

export function getSecWiseLawRefById(id: string): SecWiseLawReference | undefined {
  return SECWISE_LAW_REFERENCES.find((r) => r.id === id);
}
