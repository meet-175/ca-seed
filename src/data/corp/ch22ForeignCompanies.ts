export const CH22_TEACHING_BANNER =
  'Teaching scenario — Aarav is an Indian company. Foreign company rules apply to a company incorporated outside India with a place of business in India. Continue for exam prep only.';

export interface Ch22DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface Ch22Decision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  options: Ch22DecisionOption[];
}

export interface Ch22Scenario {
  id: string;
  code: 'FC1' | 'FC2' | 'FC3' | 'FC4' | 'FC5' | 'FC6';
  tab: 'registration' | 'compliance';
  title: string;
  subtitle: string;
  briefing: string[];
  estimatedMinutes: number;
  lawRefIds: string[];
  mutationSummary: string;
  decisions: Ch22Decision[];
}

export const CH22_REGISTRATION_SCENARIOS: Ch22Scenario[] = [
  {
    id: 'ch22-fc1-definition',
    code: 'FC1',
    tab: 'registration',
    title: 'Definition & 50% Indian Shareholding Rule (Sec. 379)',
    subtitle: 'Place of business + business activity test & Rule 2 Indian shareholding threshold',
    briefing: [
      'Aarav’s group explores cross-border expansion with a Singapore holding entity and asks when Chapter XXII applies.',
      'Test both cumulative limbs of Sec. 379(a) & (b) and the 50% Indian shareholding rule under Rule 2, Companies (Registration of Foreign Companies) Rules, 2014.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec379-definition', 'rule2-50pct-indian'],
    mutationSummary: 'No ledger mutation (teaching scenario only).',
    decisions: [
      {
        id: 'fc1-d1',
        prompt: 'Which of these 4 entities qualifies as a "foreign company" under Sec. 379?',
        caseContext: 'Cross-border entity classification triage',
        requiredCitations: ['Sec. 379(a)', 'Sec. 379(b)'],
        hasVerify: true,
        verifyNote: 'Sec 379(a) & (b) — both place of business and business activity in India required.',
        options: [
          {
            id: 'a',
            label: 'Indian subsidiary wholly owned by a Singapore-based overseas parent co.',
            isCorrect: false,
            citation: 'Sec. 2(20) / Sec. 379',
            feedback: 'An entity incorporated in India is an Indian company, not a foreign company.',
          },
          {
            id: 'b',
            label: 'Singapore company with Indian agent branch conducting business in India u/s 379.',
            isCorrect: true,
            citation: 'Sec. 379(a) & (b)',
            feedback:
              'Correct. Sec. 379 requires both (a) a place of business in India (directly or via agent, physically or electronically) and (b) conducting business activity in India in any other manner.',
          },
          {
            id: 'c',
            label: 'Singapore company making occasional export sales without any Indian place or office.',
            isCorrect: false,
            citation: 'Sec. 379(a)',
            feedback: 'Without a place of business in India (physical or electronic), limb (a) fails.',
          },
          {
            id: 'd',
            label: 'Singapore company maintaining a liaison office in India with zero business activity there.',
            isCorrect: false,
            citation: 'Sec. 379(b)',
            feedback: 'Both conditions must be met; having a branch without business activity fails limb (b).',
          },
        ],
      },
      {
        id: 'fc1-d2',
        prompt: 'Under Rule 2 of the Companies (Registration of Foreign Companies) Rules, 2014 — when does the 50% Indian shareholding rule apply, and what is the effect?',
        caseContext: 'Paid-up share capital composition review',
        requiredCitations: ['Rule 2', 'Sec. 379'],
        hasVerify: true,
        verifyNote: 'Rule 2, Companies (Registration of Foreign Companies) Rules, 2014 — 50% Indian shareholding rule.',
        options: [
          {
            id: 'a',
            label: 'At 25%+ Indian equity holding, file only annual Form FC-4 with the ROC.',
            isCorrect: false,
            citation: 'Rule 2',
            feedback: 'The threshold is 50% or more, not 25%, and covers equity, preference, or hybrid capital.',
          },
          {
            id: 'b',
            label: 'At 75%+ Indian holding only, all Indian board rules apply without any statutory exception.',
            isCorrect: false,
            citation: 'Rule 2',
            feedback: 'The rule triggers at 50% or more, not 75%, to the extent prescribed.',
          },
          {
            id: 'c',
            label: 'Rule 2 has no shareholding test; foreign companies stay outside Chapter XXII rules.',
            isCorrect: false,
            citation: 'Rule 2',
            feedback: 'Incorrect. The 50% Indian shareholding rule brings foreign companies under prescribed Act provisions.',
          },
          {
            id: 'd',
            label: 'If >=50% paid-up capital held by Indians/Indian cos, Rule 2 treats as Indian co.',
            isCorrect: true,
            citation: 'Rule 2, Foreign Companies Rules, 2014',
            feedback:
              'Correct. If 50% or more of the paid-up share capital (equity, preference, or hybrid) is held by Indian citizens and/or Indian bodies corporate, Chapter XXII applies as if it were an Indian company, to the extent prescribed.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch22-fc2-registration',
    code: 'FC2',
    tab: 'registration',
    title: 'Registration, Documents & Name Display (Sec. 380–382)',
    subtitle: 'Form FC-1 30-day filing, places of business + accounts & name display rules',
    briefing: [
      'A Singapore parent opens its first branch office in Bengaluru and asks for its immediate MCA registration and office-signage checklist.',
      'Review Form FC-1 deadlines and enclosures (Sec. 380(1)), accounts/list of places (Sec. 381), and name/country display (Sec. 382).',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec380-1-fc1', 'sec381-accounts-places', 'sec382-name-display'],
    mutationSummary: 'No ledger mutation (teaching scenario only).',
    decisions: [
      {
        id: 'fc2-d1',
        prompt: 'Form FC-1 filing — what is the deadline and what documents must be delivered to the Registrar?',
        caseContext: 'Branch office establishment — initial registration',
        requiredCitations: ['Sec. 380(1)', 'Form FC-1'],
        hasVerify: true,
        verifyNote: 'Sec 380(1) — FC-1 within 30 days of establishment of place of business; document checklist (a)–(g).',
        options: [
          {
            id: 'a',
            label: 'File Form FC-1 in 30 days w/ charter, addresses, directors & notice agents u/s 380.',
            isCorrect: true,
            citation: 'Sec. 380(1)',
            feedback:
              'Correct. Within 30 days of establishing a place of business in India, Form FC-1 must deliver: (a) certified charter/bylaws/statute; (b) principal office address abroad; (c) India office address; (d) particulars of directors/secretary/principal officers; (e) resident Indian authorised notice recipients; (f) opening particulars; and (g) declaration authorising the chief officer in India to accept service of documents.',
          },
          {
            id: 'b',
            label: 'File Form FC-1 within 60 days with only the Indian branch lease deed.',
            isCorrect: false,
            citation: 'Sec. 380(1)',
            feedback: 'The statutory deadline is 30 days, not 60 days, and requires the full (a)–(g) document set.',
          },
          {
            id: 'c',
            label: 'Form FC-1 applies solely to foreign companies operating via third-party Indian agents.',
            isCorrect: false,
            citation: 'Sec. 380(1)',
            feedback: 'Form FC-1 applies to every foreign company establishing a place of business, directly or via agent.',
          },
          {
            id: 'd',
            label: 'Skip Form FC-1 filing completely whenever Indian residents hold 50%+ paid-up share capital.',
            isCorrect: false,
            citation: 'Sec. 380(1) / Rule 2',
            feedback: '50%+ Indian shareholding does not waive FC-1 registration; it expands compliance.',
          },
        ],
      },
      {
        id: 'fc2-d2',
        prompt: 'Sec. 381 — list of places of business + accounts — what must the foreign company deliver to the Registrar?',
        caseContext: 'Annual statutory document delivery review',
        requiredCitations: ['Sec. 381'],
        hasVerify: true,
        verifyNote: 'Sec 381 — list of places of business + audited accounts filing.',
        options: [
          {
            id: 'a',
            label: 'File only a plain list of Indian branch office addresses annually.',
            isCorrect: false,
            citation: 'Sec. 381',
            feedback: 'Audited balance sheet and P&L account must also be delivered, not just office addresses.',
          },
          {
            id: 'b',
            label: 'File only a directory of foreign board directors signed by the local branch head.',
            isCorrect: false,
            citation: 'Sec. 381',
            feedback: 'Sec. 381 requires places of business plus audited accounts authenticated by directors.',
          },
          {
            id: 'c',
            label: 'File places-of-business list + director-authenticated audited BS/P&L u/s 381.',
            isCorrect: true,
            citation: 'Sec. 381',
            feedback:
              'Correct. Under Sec. 381, the company must deliver a list of places of business established in India along with its latest audited balance sheet and profit and loss account (authenticated by directors) in compliance with the Act as if incorporated in India.',
          },
          {
            id: 'd',
            label: 'No ROC delivery applies if the foreign company conducts business via an Indian agent.',
            isCorrect: false,
            citation: 'Sec. 381',
            feedback: 'Operating through an Indian agent still triggers Sec. 381 filing obligations.',
          },
        ],
      },
      {
        id: 'fc2-d3',
        prompt: 'Sec. 382 — name display — what must be displayed and where?',
        caseContext: 'Office exterior signage & official stationery check',
        requiredCitations: ['Sec. 382(1)', 'Sec. 382(2)'],
        hasVerify: true,
        verifyNote: 'Sec 382 — name display at offices and on letterheads/publications.',
        options: [
          {
            id: 'a',
            label: 'No mandatory name or country signage applies inside India.',
            isCorrect: false,
            citation: 'Sec. 382',
            feedback: 'Sec. 382 strictly mandates legible exhibition of name and country of incorporation.',
          },
          {
            id: 'b',
            label: 'Show name and country on company letterheads only; office signboards stay optional.',
            isCorrect: false,
            citation: 'Sec. 382(1)',
            feedback: 'Both office exteriors AND all official publications/stationery must display them.',
          },
          {
            id: 'c',
            label: 'Show name and country outside the India head office only; branch offices are exempt.',
            isCorrect: false,
            citation: 'Sec. 382(2)',
            feedback: 'Every office or place of business in India must conspicuously exhibit the details.',
          },
          {
            id: 'd',
            label: 'Show name & country on every office exterior and all official papers u/s 382.',
            isCorrect: true,
            citation: 'Sec. 382(1)–(2)',
            feedback:
              'Correct. Sec. 382(1) requires conspicuous exhibition outside every Indian office/place of business and on all letterheads, billheads, notices, and official publications; Sec. 382(2) reinforces legible display at every place of business.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch22-fc3-fc4-return',
    code: 'FC3',
    tab: 'registration',
    title: 'Form FC-4 Annual Return (Sec. 384(2))',
    subtitle: '60-day FY-end deadline, contents & Sec. 392 default penalty',
    briefing: [
      'Financial year-end has just closed and the foreign branch asks when Form FC-4 is due and what happens if filing slips past the deadline.',
      'Check Sec. 384(2) read with Rule 7, Companies (Registration of Foreign Companies) Rules, 2014, plus continuing default penalties under Sec. 392.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec385-1-fc4', 'sec392-penalty'],
    mutationSummary: 'No ledger mutation (teaching scenario only).',
    decisions: [
      {
        id: 'fc3-d1',
        prompt: 'Form FC-4 — annual return filing deadline and content?',
        caseContext: 'Post-FY annual return calendar',
        requiredCitations: ['Sec. 384(2)', 'Rule 7', 'Form FC-4'],
        hasVerify: false,
        verifyNote: 'Sec. 384(2) read with Rule 7 — FC-4 within 60 days from close of FY. (Sec. 385 covers fee for registration of documents.)',
        options: [
          {
            id: 'a',
            label: 'File Form FC-4 within 60 days of FY close w/ place-of-business details u/s 384(2).',
            isCorrect: true,
            citation: 'Sec. 384(2) & Rule 7',
            feedback:
              'Correct. Under Sec. 384(2) read with Rule 7 of the Companies (Registration of Foreign Companies) Rules, 2014, Form FC-4 must be filed within 60 days from the close of the financial year containing particulars of principal and other Indian places of business. (Note: Sec. 385 relates to fee for registration of documents.)',
          },
          {
            id: 'b',
            label: 'File Form FC-4 within 30 days of FY close disclosing directors’ PANs.',
            isCorrect: false,
            citation: 'Sec. 384(2)',
            feedback: 'The prescribed timeline is 60 days from close of the financial year, not 30 days.',
          },
          {
            id: 'c',
            label: 'File Form FC-4 within 60 days of the parent entity’s AGM held outside India instead.',
            isCorrect: false,
            citation: 'Rule 7',
            feedback: 'Form FC-4 runs from the close of the financial year, not the foreign AGM date.',
          },
          {
            id: 'd',
            label: 'Foreign companies are exempt from filing any annual return once FC-1 is on record.',
            isCorrect: false,
            citation: 'Sec. 384(2)',
            feedback: 'FC-1 is initial registration; annual Form FC-4 is a separate recurring obligation.',
          },
        ],
      },
      {
        id: 'fc3-d2',
        prompt: 'Consequence of failure to file FC-4 — what is the penalty?',
        caseContext: 'Late filing penalty assessment',
        requiredCitations: ['Sec. 392', 'Sec. 384(2)'],
        hasVerify: false,
        verifyNote: 'Sec. 392 — Foreign Company fine ₹1,00,000–₹3,00,000 (+ up to ₹50,000/day continuing); officer in default ₹25,000–₹5,00,000.',
        options: [
          {
            id: 'a',
            label: 'Only a one-time ₹5,000 late fee applies with zero daily fine.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Sec. 392 imposes a much higher statutory fine plus per-day continuing default penalty.',
          },
          {
            id: 'b',
            label: 'No monetary penalty applies; only ROC reminder notices issue on delayed FC-4.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Non-compliance attracts strict statutory fines under Sec. 392.',
          },
          {
            id: 'c',
            label: 'Co.: ₹1L–₹3L (+₹50,000/day continuing); officer: ₹25,000–₹5L u/s 392.',
            isCorrect: true,
            citation: 'Sec. 392',
            feedback:
              'Correct. Under Sec. 392, a foreign company contravening Chapter XXII faces a fine of ₹1,00,000 to ₹3,00,000 (plus up to ₹50,000/day for continuing default); every officer in default faces a fine of ₹25,000 to ₹5,00,000.',
          },
          {
            id: 'd',
            label: 'Flat fine capped strictly at ₹1 lakh regardless of how long the delay continues.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'The upper band for the company extends to ₹3 lakh plus ₹50,000 per day for continuing defaults.',
          },
        ],
      },
    ],
  },
];

export const CH22_COMPLIANCE_SCENARIOS: Ch22Scenario[] = [
  {
    id: 'ch22-fc4-accounts-audit',
    code: 'FC4',
    tab: 'compliance',
    title: 'Accounts, Audit & Display (Sec. 381, Rule 5 & Sec. 382)',
    subtitle: 'Form FC-3 financial statements (6 months), Rule 5 Indian audit & Sec. 382 display',
    briefing: [
      'The branch CFO prepares year-end financial statements and asks which filing form applies, who can audit the Indian books, and how name/country details must be displayed.',
      'Check Sec. 381(1) & Rule 4 (Form FC-3 within 6 months of FY close), Rule 5 r/w Sec. 381 (Sec. 141 auditor qualification), and Sec. 382 (office & stationery display).',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec386-1-fc3', 'sec387-audit', 'sec388-fs-display', 'sec389-prospectus'],
    mutationSummary: 'No ledger mutation (teaching scenario only).',
    decisions: [
      {
        id: 'fc4-d1',
        prompt: 'Sec. 381(1) & Rule 4 — accounts of foreign company — what is the Form FC-3 filing deadline?',
        caseContext: 'Annual financial statements filing check',
        requiredCitations: ['Sec. 381(1)', 'Rule 4', 'Form FC-3'],
        hasVerify: false,
        verifyNote: 'Sec. 381(1) + Rule 4 — Form FC-3 within 6 months from close of FY (extendable by RoC up to 3 months). Sec. 386 is Interpretation.',
        options: [
          {
            id: 'a',
            label: 'File Form FC-3 in 60 days of FY close covering Indian bank cash receipts only.',
            isCorrect: false,
            citation: 'Sec. 381(1) & Rule 4',
            feedback: '60 days is for Form FC-4 (Annual Return). Form FC-3 (Financial Statements) is due within 6 months of FY close, covering full Chapter IX Indian accounts.',
          },
          {
            id: 'b',
            label: 'Prepare only a brief summary statement by the manager.',
            isCorrect: false,
            citation: 'Sec. 381(1)',
            feedback: 'Full Chapter IX financial statements must be prepared, not just a summary note.',
          },
          {
            id: 'c',
            label: 'File Form FC-3 within 6 months of FY close (RoC ext. ≤3m) u/s 381(1) & Rule 4.',
            isCorrect: true,
            citation: 'Sec. 381(1) & Rule 4',
            feedback:
              'Correct. Under Sec. 381(1) read with Rule 4 of the Companies (Registration of Foreign Companies) Rules, 2014, every foreign company must file Form FC-3 within 6 months from the close of the financial year (extendable by RoC up to 3 months). (Note: Sec. 386 is Interpretation.)',
          },
          {
            id: 'd',
            label: 'No Form FC-3 filing applies if the parent files accounts in its home country.',
            isCorrect: false,
            citation: 'Sec. 381(1)',
            feedback: 'Home-country filing does not waive Indian Form FC-3 filing requirements.',
          },
        ],
      },
      {
        id: 'fc4-d2',
        prompt: 'Rule 5 (r/w Sec. 381) — audit of accounts — who must audit the foreign company’s Indian accounts?',
        caseContext: 'Statutory auditor engagement check',
        requiredCitations: ['Rule 5', 'Sec. 381', 'Sec. 141'],
        hasVerify: false,
        verifyNote: 'Rule 5, Companies (Registration of Foreign Companies) Rules, 2014 r/w Sec. 381 — audit by a person qualified under Sec. 141. (Sec. 387 covers dating of prospectus.)',
        options: [
          {
            id: 'a',
            label: 'External audit is optional where turnover stays under ₹10 Cr.',
            isCorrect: false,
            citation: 'Rule 5 r/w Sec. 381',
            feedback: 'Audit of foreign company Indian business accounts is mandatory under Rule 5 read with Sec. 381.',
          },
          {
            id: 'b',
            label: 'Practising CA / firm qualified u/s 141 under Rule 5 r/w Sec. 381.',
            isCorrect: true,
            citation: 'Rule 5 r/w Sec. 381',
            feedback:
              'Correct. Under Rule 5 of the Companies (Registration of Foreign Companies) Rules, 2014 (read with Sec. 381), Indian business accounts must be audited by a practising CA or firm qualified under Sec. 141 and subject to applicable Chapter X provisions. (Note: Sec. 387 relates to dating of prospectus.)',
          },
          {
            id: 'c',
            label: 'Any individual holding a basic commerce degree may sign the Indian branch audit.',
            isCorrect: false,
            citation: 'Rule 5 / Sec. 141',
            feedback: 'Only a practising CA / firm qualified for appointment as auditor under Sec. 141 is eligible.',
          },
          {
            id: 'd',
            label: 'Solely the foreign home-country statutory auditor may sign the Indian accounts.',
            isCorrect: false,
            citation: 'Rule 5 r/w Sec. 381',
            feedback: 'The auditor must meet Sec. 141 Indian qualification rules, not merely foreign licensing.',
          },
        ],
      },
      {
        id: 'fc4-d3',
        prompt: 'Sec. 382 — office display & stationery — what must a foreign company conspicuously exhibit in India?',
        caseContext: 'Mandatory branch-office disclosure check',
        requiredCitations: ['Sec. 382'],
        hasVerify: false,
        verifyNote: 'Sec. 382 — display of name and country of incorporation at every Indian office/place of business and on all letterheads/official publications. (Sec. 388 covers expert consent in prospectus.)',
        options: [
          {
            id: 'a',
            label: 'Public display of company name and country of incorporation is not required.',
            isCorrect: false,
            citation: 'Sec. 382',
            feedback: 'Sec. 382 explicitly mandates conspicuous display of name and country of incorporation at every Indian office.',
          },
          {
            id: 'b',
            label: 'Display details strictly at the India head office; regional offices stay exempt.',
            isCorrect: false,
            citation: 'Sec. 382',
            feedback: 'Display is mandatory outside EVERY office or place of business in India.',
          },
          {
            id: 'c',
            label: 'Display only in a foreign language without English or the local State language.',
            isCorrect: false,
            citation: 'Sec. 382',
            feedback: 'Display must be in legible English characters AND in the local language of the locality where the office sits.',
          },
          {
            id: 'd',
            label: 'Name & country of incorporation at every office & letterhead (Eng + local) u/s 382.',
            isCorrect: true,
            citation: 'Sec. 382',
            feedback:
              'Correct. Under Sec. 382, every foreign company must conspicuously exhibit its name and country of incorporation outside every Indian office/place of business (in English and local language) and state them on all letterheads, billheads, notices, and official publications (plus limited liability status where applicable). (Note: Sec. 388 covers expert consent in prospectus.)',
          },
        ],
      },
    ],
  },
  {
    id: 'ch22-fc5-application-penalty',
    code: 'FC5',
    tab: 'compliance',
    title: 'Application of Act & Penalties (Sec. 391–392)',
    subtitle: 'Scope of Act application, CG exemption power & general contravention fines',
    briefing: [
      'A foreign company counsel argues that Indian company law cannot impose general fines on overseas entities.',
      'Evaluate Sec. 391(1)–(2) application/exemption rules and the Sec. 392 general penalty framework.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec391-application', 'sec392-penalty'],
    mutationSummary: 'No ledger mutation (teaching scenario only).',
    decisions: [
      {
        id: 'fc5-d1',
        prompt: 'Sec. 391 — does the Act apply to foreign companies?',
        caseContext: 'Jurisdiction & exemption scope check',
        requiredCitations: ['Sec. 391(1)', 'Sec. 391(2)'],
        hasVerify: true,
        verifyNote: 'Sec 391 — CG exemption power; scope of application of the Act.',
        options: [
          {
            id: 'a',
            label: 'Companies Act, 2013 never applies to foreign entities.',
            isCorrect: false,
            citation: 'Sec. 391(2)',
            feedback: 'Sec. 391(2) explicitly applies the Act as provided in Chapter XXII.',
          },
          {
            id: 'b',
            label: 'The Act applies in full to every foreign company with zero exemption mechanism.',
            isCorrect: false,
            citation: 'Sec. 391(1)',
            feedback: 'Sec. 391(1) empowers the Central Government to notify conditional exemptions.',
          },
          {
            id: 'c',
            label: 'Act applies per Ch XXII; CG may exempt classes by notification u/s 391.',
            isCorrect: true,
            citation: 'Sec. 391(1)–(2)',
            feedback:
              'Correct. Under Sec. 391(1), the Central Government may exempt any foreign company or class by notification subject to conditions; under Sec. 391(2), the Act applies to the extent provided in Chapter XXII.',
          },
          {
            id: 'd',
            label: 'Chapter XXII provisions apply solely to foreign companies listed on Indian exchanges.',
            isCorrect: false,
            citation: 'Sec. 391',
            feedback: 'Unlisted foreign companies with an Indian place of business are also covered.',
          },
        ],
      },
      {
        id: 'fc5-d2',
        prompt: 'Sec. 392 — penalty for contravention of Chapter XXII — general penalty rule?',
        caseContext: 'Contravention enforcement review',
        requiredCitations: ['Sec. 392'],
        hasVerify: false,
        verifyNote: 'Sec. 392 — Foreign Company fine ₹1,00,000–₹3,00,000 (+ up to ₹50,000/day continuing); officer in default ₹25,000–₹5,00,000.',
        options: [
          {
            id: 'a',
            label: 'Single flat fine of ₹1 lakh regardless of default duration.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Sec. 392 imposes ₹1 lakh–₹3 lakh on the company plus up to ₹50,000/day continuing fine (and ₹25,000–₹5 lakh on officers in default).',
          },
          {
            id: 'b',
            label: 'Co.: ₹1L–₹3L (+₹50,000/day continuing); officer: ₹25,000–₹5L u/s 392.',
            isCorrect: true,
            citation: 'Sec. 392',
            feedback:
              'Correct. Under Sec. 392, a foreign company contravening Chapter XXII faces a fine of ₹1,00,000 to ₹3,00,000, plus up to ₹50,000 per day for continuing default; every officer in default faces a fine of ₹25,000 to ₹5,00,000.',
          },
          {
            id: 'c',
            label: 'No monetary penalty applies unless the breach causes verified investor loss.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Sec. 392 penalises Chapter XXII contraventions even without proving investor loss.',
          },
          {
            id: 'd',
            label: 'Only individual Indian directors bear liability; the foreign company is immune.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Both the foreign company and officers in default face liability.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch22-fc6-exemptions-continuing',
    code: 'FC6',
    tab: 'compliance',
    title: 'CG Exemptions & Continuing Default (Sec. 393 & 392)',
    subtitle: 'Notification-based modification of Chapter XXII & daily continuing fine',
    briefing: [
      'A foreign sovereign tech incubator asks which authority can modify Chapter XXII rules for its class, and what penalty accrues if an overdue breach stays uncured.',
      'Check Sec. 393 exemption authority and Sec. 392 daily continuing-default consequences.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec393-exemptions', 'sec392-penalty'],
    mutationSummary: 'No ledger mutation (teaching scenario only).',
    decisions: [
      {
        id: 'fc6-d1',
        prompt: 'Sec. 393 — what power does the Central Government have under this section?',
        caseContext: 'Authority to grant class exemptions/modifications',
        requiredCitations: ['Sec. 393'],
        hasVerify: true,
        verifyNote: 'Sec 393 — CG power to direct non-application/modification of Chapter XXII.',
        options: [
          {
            id: 'a',
            label: 'Registrar of Companies (ROC) can exempt any foreign firm via administrative order.',
            isCorrect: false,
            citation: 'Sec. 393',
            feedback: 'Exemption/modification power vests in the Central Government, not the ROC.',
          },
          {
            id: 'b',
            label: 'NCLT holds exclusive jurisdiction to waive Chapter XXII rules for foreign firms.',
            isCorrect: false,
            citation: 'Sec. 393',
            feedback: 'Notification power belongs to the Central Government, not NCLT.',
          },
          {
            id: 'c',
            label: 'No statutory authority can modify Chapter XXII rules.',
            isCorrect: false,
            citation: 'Sec. 393',
            feedback: 'Sec. 393 expressly grants the Central Government notification-based power.',
          },
          {
            id: 'd',
            label: 'CG may notify non-application or modified Ch XXII rules u/s 393.',
            isCorrect: true,
            citation: 'Sec. 393',
            feedback:
              'Correct. Under Sec. 393, the Central Government may by notification direct that any Chapter XXII provision shall not apply, or shall apply with specified exceptions, modifications, and adaptations.',
          },
        ],
      },
      {
        id: 'fc6-d2',
        prompt: 'Continuing default — what happens if the failure to comply with Chapter XXII continues after the initial penalty?',
        caseContext: 'Ongoing non-compliance exposure review',
        requiredCitations: ['Sec. 392'],
        hasVerify: false,
        verifyNote: 'Sec. 392 — continuing default up to ₹50,000/day on the foreign company (officer in default ₹25,000–₹5,00,000).',
        options: [
          {
            id: 'a',
            label: 'No extra fine accrues once the initial order is settled.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Ongoing failure triggers an additional daily penalty during the default period.',
          },
          {
            id: 'b',
            label: 'One additional flat ₹1 lakh penalty applies for the entire ongoing default term.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'The continuing penalty accrues per day (up to ₹50,000/day), not as a flat ₹1 lakh.',
          },
          {
            id: 'c',
            label: 'Further fine up to ₹50,000/day on company; ₹25k–₹5L on officers u/s 392.',
            isCorrect: true,
            citation: 'Sec. 392',
            feedback:
              'Correct. Under Sec. 392, continuing failure attracts a further fine extendable to ₹50,000 per day on the foreign company during which the default continues, and every officer in default faces ₹25,000 to ₹5,00,000.',
          },
          {
            id: 'd',
            label: 'Mandatory imprisonment alone applies with no monetary fine for continuing breach.',
            isCorrect: false,
            citation: 'Sec. 392',
            feedback: 'Continuing default triggers a daily monetary fine extendable to ₹50,000 per day.',
          },
        ],
      },
    ],
  },
];

export const CH22_ALL_SCENARIOS: Ch22Scenario[] = [
  ...CH22_REGISTRATION_SCENARIOS,
  ...CH22_COMPLIANCE_SCENARIOS,
];

export const CH22_REGISTRATION_DECISIONS = CH22_REGISTRATION_SCENARIOS.reduce(
  (sum, s) => sum + s.decisions.length,
  0
);

export const CH22_COMPLIANCE_DECISIONS = CH22_COMPLIANCE_SCENARIOS.reduce(
  (sum, s) => sum + s.decisions.length,
  0
);

export const CH22_TOTAL_DECISIONS = CH22_REGISTRATION_DECISIONS + CH22_COMPLIANCE_DECISIONS;
