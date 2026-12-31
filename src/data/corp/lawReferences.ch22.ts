import type { VerificationStatus } from '../../types/corp/companyLedger';

export interface Ch22LawReference {
  id: string;
  tab: 'registration' | 'compliance';
  scenarioCode: 'FC1' | 'FC2' | 'FC3' | 'FC4' | 'FC5' | 'FC6';
  citation: string;
  actOrRules: string;
  title: string;
  summary: string;
  deadlineNote?: string;
  formCode?: string;
  effectiveFrom: string;
  sourceVerification: string;
  status: VerificationStatus;
  verifyNote?: string;
}

export const CH22_LAW_REFERENCES: Ch22LawReference[] = [
  {
    id: 'sec379-definition',
    tab: 'registration',
    scenarioCode: 'FC1',
    citation: 'Sec. 379(a) & (b) [Sec. 2(42)]',
    actOrRules: 'Companies Act, 2013',
    title: 'Definition of Foreign Company — Two Cumulative Conditions',
    summary:
      'A company or body corporate incorporated outside India qualifies as a foreign company when it satisfies both: (a) has a place of business in India (by itself or through an agent, physically or through electronic mode); and (b) conducts business activity in India in any other manner.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 379(a) & (b) — definition of foreign company; both conditions (place of business + business activity) required. Confirm cross-reference to Sec. 2(42) and Sec. 379(1)/(2).',
    status: 'VERIFY',
    verifyNote: 'Sec 379(a) & (b) — both place of business and business activity in India required.',
  },
  {
    id: 'rule2-50pct-indian',
    tab: 'registration',
    scenarioCode: 'FC1',
    citation: 'Rule 2, Companies (Registration of Foreign Companies) Rules, 2014',
    actOrRules: 'Companies (Registration of Foreign Companies) Rules, 2014',
    title: '50% Indian Shareholding Rule (Deemed Indian Compliance)',
    summary:
      'Where not less than 50% of the paid-up share capital (equity, preference, or both/hybrid) of a foreign company is held by one or more citizens of India, or bodies corporate incorporated in India, or both, Chapter XXII provisions apply as if it were an Indian company to the extent prescribed.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Rule 2, Companies (Registration of Foreign Companies) Rules, 2014 — 50% Indian shareholding rule; verify exact pairing with Sec. 379(2) proviso.',
    status: 'VERIFY',
    verifyNote: 'Rule 2 — 50% Indian shareholding rule (equity, preference, or hybrid).',
  },
  {
    id: 'sec380-1-fc1',
    tab: 'registration',
    scenarioCode: 'FC2',
    citation: 'Sec. 380(1) & Form FC-1',
    actOrRules: 'Companies Act, 2013 & Foreign Companies Rules, 2014',
    title: 'Documents to be Delivered on Establishment of Place of Business',
    summary:
      'Within 30 days of establishing a place of business in India, a foreign company must deliver Form FC-1 to the Registrar with: (a) certified charter/bylaws/statute; (b) principal/registered office address abroad; (c) India office address; (d) directors/secretary/principal officers; (e) resident Indian authorised notice recipients; (f) opening particulars; and (g) chief officer authorisation declaration.',
    deadlineNote: 'Within 30 days of establishing place of business in India (Form FC-1).',
    formCode: 'FC-1',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 380(1) — FC-1 within 30 days of establishment of place of business; verify document checklist (a)–(g) and English translation requirement.',
    status: 'VERIFY',
    verifyNote: 'Sec 380(1) — FC-1 within 30 days; document checklist (a)–(g).',
  },
  {
    id: 'sec381-accounts-places',
    tab: 'registration',
    scenarioCode: 'FC2',
    citation: 'Sec. 381',
    actOrRules: 'Companies Act, 2013',
    title: 'Accounts & List of Places of Business in India',
    summary:
      'Requires delivery of a list of places of business established in India and the latest audited balance sheet and profit and loss account (or prescribed documents), authenticated by directors, prepared in compliance with the Act as if incorporated in India.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 381 — list of places of business + audited accounts filing; verify sub-section numbering against Sec. 381(1)(a)/(b) and (3).',
    status: 'VERIFY',
    verifyNote: 'Sec 381 — list of places of business + audited accounts filing.',
  },
  {
    id: 'sec382-name-display',
    tab: 'registration',
    scenarioCode: 'FC2',
    citation: 'Sec. 382(1)–(2)',
    actOrRules: 'Companies Act, 2013',
    title: 'Display of Name & Country of Incorporation',
    summary:
      'A foreign company must conspicuously exhibit its name and country of incorporation in legible characters on the outside of every office or place of business in India, and state them on all letterheads, billheads, notices, and official publications.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 382 — name display at offices and on letterheads/publications; verify local-language and limited-liability notice rules.',
    status: 'VERIFY',
    verifyNote: 'Sec 382 — name and country display at offices and on official publications.',
  },
  {
    id: 'sec385-1-fc4',
    tab: 'registration',
    scenarioCode: 'FC3',
    citation: 'Sec. 384(2) & Rule 7 (Form FC-4)',
    actOrRules: 'Companies Act, 2013 & Foreign Companies Rules, 2014',
    title: 'Annual Return of Foreign Company (Form FC-4)',
    summary:
      'Every foreign company must file its annual return in Form FC-4 within 60 days from the close of the financial year containing particulars of its principal place of business, places of business in India, and other prescribed details. (Sec. 385 separately covers fee for registration of documents.)',
    deadlineNote: 'Within 60 days from close of financial year (Form FC-4).',
    formCode: 'FC-4',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verified: Sec. 384(2) + Rule 7, Companies (Registration of Foreign Companies) Rules, 2014 — FC-4 within 60 days from close of FY.',
    status: 'VERIFIED',
  },
  {
    id: 'sec386-1-fc3',
    tab: 'compliance',
    scenarioCode: 'FC4',
    citation: 'Sec. 381(1) & Rule 4 (Form FC-3)',
    actOrRules: 'Companies Act, 2013 & Foreign Companies Rules, 2014',
    title: 'Financial Statements of Foreign Company (Form FC-3)',
    summary:
      'Every foreign company must prepare and file financial statements in Form FC-3 within 6 months from the close of the financial year (extendable by RoC by up to 3 months) in accordance with Chapter IX provisions, subject to notified exemptions. (Sec. 386 is Interpretation.)',
    deadlineNote: 'Within 6 months from close of financial year, extendable by RoC up to 3 months (Form FC-3).',
    formCode: 'FC-3',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verified: Sec. 381(1) + Rule 4, Companies (Registration of Foreign Companies) Rules, 2014 — Form FC-3 within 6 months from close of FY.',
    status: 'VERIFIED',
  },
  {
    id: 'sec387-audit',
    tab: 'compliance',
    scenarioCode: 'FC4',
    citation: 'Rule 5, Foreign Companies Rules, 2014 (r/w Sec. 381 & Sec. 141)',
    actOrRules: 'Companies (Registration of Foreign Companies) Rules, 2014',
    title: 'Audit of Foreign Company Accounts',
    summary:
      'Indian business operation accounts of a foreign company must be audited by a practising Chartered Accountant or firm qualified for appointment as an auditor under Sec. 141, subject to applicable Chapter X provisions. (Sec. 387 separately covers dating of prospectus.)',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verified: Rule 5, Companies (Registration of Foreign Companies) Rules, 2014 read with Sec. 381 & Sec. 141.',
    status: 'VERIFIED',
  },
  {
    id: 'sec388-fs-display',
    tab: 'compliance',
    scenarioCode: 'FC4',
    citation: 'Sec. 382',
    actOrRules: 'Companies Act, 2013',
    title: 'Display of Name & Country of Incorporation at Offices',
    summary:
      'Every foreign company must conspicuously exhibit its name and country of incorporation at every office or place of business in India (in English and the local language of the locality) and state them on all letterheads, billheads, notices, and official publications. (Sec. 388 separately covers expert’s consent in prospectus.)',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verified: Sec. 382 — office display of name, country of incorporation, and limited liability notice.',
    status: 'VERIFIED',
  },
  {
    id: 'sec389-prospectus',
    tab: 'compliance',
    scenarioCode: 'FC4',
    citation: 'Sec. 389',
    actOrRules: 'Companies Act, 2013',
    title: 'Registration of Prospectus of Foreign Company',
    summary:
      'No prospectus offering securities of a foreign company may be issued, circulated, or distributed in India unless a certified copy approved by the chairperson and two other directors is delivered to the Registrar before issue.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 389 — prospectus registration before issue in India; verify director-approval & English-translation conditions.',
    status: 'VERIFY',
    verifyNote: 'Sec 389 — prospectus registration with Registrar prior to circulation in India.',
  },
  {
    id: 'sec391-application',
    tab: 'compliance',
    scenarioCode: 'FC5',
    citation: 'Sec. 391(1)–(2)',
    actOrRules: 'Companies Act, 2013',
    title: 'Application of the Act & Central Government Exemption Power',
    summary:
      'Under Sec. 391(1), the Central Government may by notification exempt any foreign company or class from provisions of the Act subject to conditions; under Sec. 391(2), the Act applies to foreign companies to the extent and in the manner provided in Chapter XXII.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 391 — CG exemption power and scope of application of the Act to foreign companies.',
    status: 'VERIFY',
    verifyNote: 'Sec 391 — CG exemption power; scope of application of the Act.',
  },
  {
    id: 'sec392-penalty',
    tab: 'compliance',
    scenarioCode: 'FC5',
    citation: 'Sec. 392',
    actOrRules: 'Companies Act, 2013',
    title: 'Punishment for Contravention of Chapter XXII',
    summary:
      'Any foreign company failing to comply with Chapter XXII provisions (or rules made thereunder) faces a fine of not less than ₹1,00,000 extendable to ₹3,00,000, plus up to ₹50,000 per day for continuing default. Every officer in default faces a fine of not less than ₹25,000 extendable to ₹5,00,000.',
    effectiveFrom: '2020-12-21',
    sourceVerification:
      'Verified: Sec. 392 (as amended by Companies (Amendment) Act, 2020) — company ₹1L–₹3L (+₹50k/day); officer in default ₹25k–₹5L.',
    status: 'VERIFIED',
  },
  {
    id: 'sec393-exemptions',
    tab: 'compliance',
    scenarioCode: 'FC6',
    citation: 'Sec. 393 & Sec. 393A',
    actOrRules: 'Companies Act, 2013',
    title: 'Central Government Power to Exempt / Modify Chapter XXII',
    summary:
      'The Central Government may by notification direct that any Chapter XXII provision shall not apply to any foreign company or class, or shall apply with specified exceptions, modifications, and adaptations (note Sec. 393A inserted by Companies (Amendment) Act, 2020).',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 393 — CG power to direct non-application/modification of Chapter XXII; verify cross-reference to Sec. 393A (effective 2021-01-22) and Sec. 393 validity of contracts.',
    status: 'VERIFY',
    verifyNote: 'Sec 393 — CG power to direct non-application/modification of Chapter XXII.',
  },
];

export const CH22_VERIFY_ITEMS = CH22_LAW_REFERENCES.filter((r) => r.status === 'VERIFY');

export function getCh22LawRefById(id: string): Ch22LawReference | undefined {
  return CH22_LAW_REFERENCES.find((r) => r.id === id);
}
