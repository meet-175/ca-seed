import type { PublicLawReference } from './types';

export const PUBLIC_CH1CH2_LAW_REFERENCES: PublicLawReference[] = [
  {
    id: 'pub-sec2-71',
    moduleId: 'pc-1.1',
    citation: 'Sec. 2(71)',
    actOrRules: 'Companies Act, 2013',
    title: 'Definition of Public Company (Min. Paid-Up Capital Omitted)',
    summary:
      'Defines a public company as a company which is not a private company and has a minimum paid-up share capital as may be prescribed; the ₹5 lakh statutory minimum was omitted by the Companies (Amendment) Act, 2015.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'Sec 2(71) — public company definition; minimum paid-up capital removed by Companies (Amendment) Act, 2015 (verify 2015-05-29 commencement).',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec2-71-proviso',
    moduleId: 'pc-1.1',
    citation: 'Proviso to Sec. 2(71)',
    actOrRules: 'Companies Act, 2013',
    title: 'Deemed Public Company — Private Subsidiary of a Public Company',
    summary:
      'A company which is a subsidiary of a company, not being a private company, shall be deemed to be a public company for the purposes of this Act even where such subsidiary continues to be a private company in its articles.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'Proviso to Sec 2(71) — deemed public status for private subsidiary of a public company; verify article-retention wording and compliance scope.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec3-1-a',
    moduleId: 'pc-1.2',
    citation: 'Sec. 3(1)(a)',
    actOrRules: 'Companies Act, 2013',
    title: 'Minimum 7 Members for a Public Company',
    summary:
      'A public company may be formed for any lawful purpose by 7 or more persons subscribing their names to a memorandum; verify continuing-default liability interplay with Sec. 3A (6-month grace period).',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 3(1)(a) — minimum 7 members; confirm continuing-default treatment alongside Sec. 3A.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec149-1-a',
    moduleId: 'pc-1.3',
    citation: 'Sec. 149(1)(a)',
    actOrRules: 'Companies Act, 2013',
    title: 'Minimum 3 Directors for a Public Company',
    summary:
      'Every public company shall have a minimum of 3 directors (maximum 15, extendable by Special Resolution).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 149(1)(a) — minimum 3 directors for a public company.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec149-3',
    moduleId: 'pc-1.3',
    citation: 'Sec. 149(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Resident Director Requirement (182 Days)',
    summary:
      'Every company shall have at least one director who has stayed in India for a total period of not less than 182 days during the financial year (proportionate for newly incorporated companies).',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 149(3) — resident director 182-day stay rule; verify proportionate-stay proviso effective 2018-05-07.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec4-1-a',
    moduleId: 'pc-1.4',
    citation: 'Sec. 4(1)(a)',
    actOrRules: 'Companies Act, 2013',
    title: 'MOA Name Convention ("Limited" Suffix)',
    summary:
      'The memorandum of a public limited company must state its name with the last word "Limited" (as distinct from "Private Limited" for private companies).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 4(1)(a) — "Limited" suffix mandate and Rule 8A/8B name-reservation checks.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec2-68',
    moduleId: 'pc-1.5',
    citation: 'Sec. 2(68)',
    actOrRules: 'Companies Act, 2013',
    title: 'Private-Company Restrictions Not Applicable to Public Companies',
    summary:
      'The three defining restrictions in Sec. 2(68) — share-transfer restriction, 200-member limit, and prohibition on public invitation — must be removed for a public company’s AOA.',
    effectiveFrom: '2013-09-12',
    sourceVerification:
      'Sec 2(68) — private-company restrictions inapplicable to public companies; confirm Sec. 58(2) free transferability.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec10a',
    moduleId: 'pc-1.6',
    citation: 'Sec. 10A (Form INC-20A)',
    actOrRules: 'Companies Act, 2013',
    title: 'Commencement of Business Declaration (180 Days)',
    summary:
      'A company having share capital incorporated on or after 02-11-2018 cannot commence business or exercise borrowing powers unless Form INC-20A is filed within 180 days confirming receipt of subscription money. Penalty u/s 10A(2): ₹50,000 on company and ₹1,000/day on every officer in default capped at ₹1 lakh.',
    effectiveFrom: '2018-11-02',
    sourceVerification:
      'Sec 10A — INC-20A within 180 days; verify current penalty wording under Sec. 10A(2) post-2020 decriminalisation.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec96-1',
    moduleId: 'pc-1.7',
    citation: 'Sec. 96(1)',
    actOrRules: 'Companies Act, 2013',
    title: 'First AGM (9 Months) & Ongoing AGM Cycle (6 Months / 15-Month Gap)',
    summary:
      'First AGM must be held within 9 months from closing of the first financial year; subsequent AGMs within 6 months from FY close, with not more than 15 months between two AGMs.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 96(1) — 9-month first AGM, 6-month subsequent, 15-month max gap; verify exact escalation for 15-month breach vs Registrar 3-month extension.',
    status: 'VERIFY',
  },
  {
    id: 'pub-sec173-1',
    moduleId: 'pc-1.8',
    citation: 'Sec. 173(1)',
    actOrRules: 'Companies Act, 2013',
    title: 'First Board Meeting (30 Days), 4/Year & 120-Day Gap',
    summary:
      'First Board meeting must be held within 30 days of incorporation; thereafter at least 4 Board meetings every year with not more than 120 days between two consecutive meetings. Small-company relaxation u/s 173(5) does not apply to public companies.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 173(1) — first BM 30 days, 4/year, 120-day gap; confirm Sec. 173(3) 7-day notice and urgent-business independent-director proviso.',
    status: 'VERIFY',
  },
];

export const PUBLIC_CH1CH2_VERIFY_ITEMS = PUBLIC_CH1CH2_LAW_REFERENCES.filter(
  (r) => r.status === 'VERIFY'
);

export function getPublicLawRefById(id: string): PublicLawReference | undefined {
  return PUBLIC_CH1CH2_LAW_REFERENCES.find((r) => r.id === id);
}
