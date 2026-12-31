export interface Ch1DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface Ch1Decision {
  id: string;
  prompt: string;
  profileContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  options: Ch1DecisionOption[];
}

export interface Ch1Scenario {
  id: string;
  code: '1A' | '1B' | '1C';
  title: string;
  subtitle: string;
  briefing: string[];
  estimatedMinutes: number;
  lawRefIds: string[];
  decisions: Ch1Decision[];
}

export const CH1_SCENARIOS: Ch1Scenario[] = [
  {
    id: 'ch1-1a-entity-triage',
    code: '1A',
    title: 'Entity Type Triage',
    subtitle: 'Classify 5 fictional company profiles across OPC, Private, Public, Small, Government & Associate',
    briefing: [
      'Your advisory desk has received incorporation and restructuring files for five fictional entities. Before assigning compliance calendars, classify each entity under the Companies Act, 2013 definitions.',
      'This Chapter I exercise is read-only and does not mutate the live Aarav Company Ledger.',
    ],
    estimatedMinutes: 12,
    lawRefIds: [
      'sec2-68-pvt',
      'sec2-62-opc',
      'sec2-45-govt',
      'sec2-6-associate',
      'sec2-46-87-holding-sub',
      'sec2-85-small',
    ],
    decisions: [
      {
        id: 'ch1-1a-d1',
        prompt: 'Profile 1: Aarav Technologies Pvt Ltd — 15 members, 3 directors, paid-up capital ₹5 lakh, turnover ₹8 lakh. Classify this entity.',
        profileContext: 'Members: 15 | Directors: 3 | Paid-up: ₹5L | Turnover: ₹8L',
        requiredCitations: ['Sec. 2(68)'],
        options: [
          {
            id: 'a',
            label: 'Private Company under Sec. 2(68) with restricted share transfers, 200-member cap, and no public offer.',
            isCorrect: true,
            citation: 'Sec. 2(68)',
            feedback: 'Correct. With 15 members, private Articles restrictions, and no public invitation, Aarav is a Private Company under Sec. 2(68) (and below Small Company limits too).',
          },
          {
            id: 'b',
            label: 'Public Company under Sec. 2(71) because it has 3 directors and turnover above ₹5 lakh.',
            isCorrect: false,
            citation: 'Sec. 2(71)',
            feedback: 'Incorrect. Director count and small turnover do not convert a private company into a public company; Sec. 2(68) governs.',
          },
          {
            id: 'c',
            label: 'One Person Company under Sec. 2(62) because promoters retain majority control and management authority.',
            isCorrect: false,
            citation: 'Sec. 2(62)',
            feedback: 'Incorrect. An OPC can have only one member under Sec. 2(62), whereas Aarav has 15 members.',
          },
          {
            id: 'd',
            label: 'Government Company under Sec. 2(45) because it operates within an Indian State jurisdiction.',
            isCorrect: false,
            citation: 'Sec. 2(45)',
            feedback: 'Incorrect. Government Company status requires at least 51% paid-up share capital held by Central/State Government(s).',
          },
        ],
      },
      {
        id: 'ch1-1a-d2',
        prompt: 'Profile 2: BioLife Innovations Pvt Ltd — 1 member, 1 director, nominee named in MOA. Classify this entity.',
        profileContext: 'Members: 1 | Directors: 1 | Nominee: Appointed in MOA',
        requiredCitations: ['Sec. 2(62)'],
        options: [
          {
            id: 'a',
            label: 'One Person Company (OPC) under Sec. 2(62) having a single member and functioning as a private entity.',
            isCorrect: true,
            citation: 'Sec. 2(62)',
            feedback: 'Correct. Sec. 2(62) defines an OPC as a company with only one person as a member; it requires at least 1 director and a named nominee.',
          },
          {
            id: 'b',
            label: 'Small Public Company under Sec. 2(71) with relaxed single-member board rules.',
            isCorrect: false,
            citation: 'Sec. 2(71)',
            feedback: 'Incorrect. A public company requires at least 7 members under Sec. 3(1)(a) and 3 directors under Sec. 149(1).',
          },
          {
            id: 'c',
            label: 'Associate Company under Sec. 2(6) because one founder holds 100% of voting power in the entity.',
            isCorrect: false,
            citation: 'Sec. 2(6)',
            feedback: 'Incorrect. Associate status under Sec. 2(6) describes one company holding significant influence over another company.',
          },
          {
            id: 'd',
            label: 'Subsidiary Company under Sec. 2(87) owned solely by an individual resident promoter shareholder.',
            isCorrect: false,
            citation: 'Sec. 2(87)',
            feedback: 'Incorrect. A holding-subsidiary relationship exists between companies/bodies corporate, not an individual member.',
          },
        ],
      },
      {
        id: 'ch1-1a-d3',
        prompt: 'Profile 3: State Road Transport Corp Ltd — 51% paid-up share capital held by the State Government. Classify this entity.',
        profileContext: 'State Govt Stake: 51% | Public/Other: 49% | Incorporated under Companies Act',
        requiredCitations: ['Sec. 2(45)'],
        options: [
          {
            id: 'a',
            label: 'Government Company under Sec. 2(45) because at least 51% paid-up capital is held by the State Government.',
            isCorrect: true,
            citation: 'Sec. 2(45)',
            feedback: 'Correct. Sec. 2(45) triggers when not less than 51% of paid-up share capital is held by Central and/or State Government(s).',
          },
          {
            id: 'b',
            label: 'Holding Company under Sec. 2(46) solely because a State department owns voting equity.',
            isCorrect: false,
            citation: 'Sec. 2(46)',
            feedback: 'Incorrect. The State Government is not a company under Sec. 2(46); this entity is a Government Company under Sec. 2(45).',
          },
          {
            id: 'c',
            label: 'Private Small Company under Sec. 2(85) whenever its annual operating revenue stays quite low.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Public/government entities do not qualify as small private companies under Sec. 2(85).',
          },
          {
            id: 'd',
            label: 'Statutory Corporation exempt from Companies Act definitions due to State Government ownership stake.',
            isCorrect: false,
            citation: 'Sec. 2(45)',
            feedback: 'Incorrect. A company incorporated under the Companies Act with 51%+ government holding is squarely a Government Company.',
          },
        ],
      },
      {
        id: 'ch1-1a-d4',
        prompt: 'Profile 4: Alpha Holdings Ltd holds 51% of Beta Ltd; Beta Ltd holds 25% voting power in Gamma Ltd. How is Gamma classified in relation to Beta?',
        profileContext: 'Alpha → 51% Beta | Beta → 25% Gamma (no Board control)',
        requiredCitations: ['Sec. 2(6)', 'Rule 23'],
        hasVerify: true,
        verifyNote: 'Sec 2(6) Associate Company 20% threshold and Rule 23 — verify statutory cross-reference.',
        options: [
          {
            id: 'a',
            label: 'Gamma is an Associate of Beta under Sec. 2(6) due to 25% voting power (≥ 20% threshold).',
            isCorrect: true,
            citation: 'Sec. 2(6)',
            feedback: 'Correct. Holding 20% or more of total voting power (25% here) gives significant influence, making Gamma an Associate Company of Beta under Sec. 2(6). Rule 23 cross-check remains flagged VERIFY.',
          },
          {
            id: 'b',
            label: 'Gamma is a Subsidiary of Alpha under Sec. 2(87) via indirect 12.75% voting stake.',
            isCorrect: false,
            citation: 'Sec. 2(87)',
            feedback: 'Incorrect. A subsidiary requires >50% voting power or Board control; 25% does not make Gamma a subsidiary.',
          },
          {
            id: 'c',
            label: 'Gamma is a Holding Company of Beta under Sec. 2(46) because Beta holds equity shares in Gamma.',
            isCorrect: false,
            citation: 'Sec. 2(46)',
            feedback: 'Incorrect. The direction is reversed; Beta holds 25% in Gamma, not the other way around.',
          },
          {
            id: 'd',
            label: 'Gamma is a Small Company of Alpha under Sec. 2(85) based strictly on the inter-corporate ownership tier.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Ownership percentages determine subsidiary/associate status, not Small Company classification.',
          },
        ],
      },
      {
        id: 'ch1-1a-d5',
        prompt: 'Profile 5: Chetak Steel Ltd — paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr (not a holding, subsidiary, Sec. 8, or Special Act body). Classify the threshold test.',
        profileContext: 'Paid-up: ≤ ₹10 Cr | Turnover: ≤ ₹100 Cr | No Sec. 2(85) proviso exclusion',
        requiredCitations: ['Sec. 2(85)'],
        options: [
          {
            id: 'a',
            label: 'Small Company under Sec. 2(85) (paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr; private-company status required).',
            isCorrect: true,
            citation: 'Sec. 2(85)',
            feedback: 'Correct. Both thresholds (paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr under Sec. 2(85)) must be met. Note: despite "Ltd" in the prompt label, Sec. 2(85) strictly applies to a company other than a public company.',
          },
          {
            id: 'b',
            label: 'One Person Company under Sec. 2(62) because capital lies under ₹10 Cr.',
            isCorrect: false,
            citation: 'Sec. 2(62)',
            feedback: 'Incorrect. OPC status depends on having exactly one member, not the ₹10 Cr / ₹100 Cr threshold.',
          },
          {
            id: 'c',
            label: 'Government Company under Sec. 2(45) because it operates in a regulated core steel business sector.',
            isCorrect: false,
            citation: 'Sec. 2(45)',
            feedback: 'Incorrect. Operating in steel does not create Government Company status; 51% government shareholding is required.',
          },
          {
            id: 'd',
            label: 'Associate Company under Sec. 2(6) whenever its turnover remains comfortably below the ₹100 Cr benchmark ceiling.',
            isCorrect: false,
            citation: 'Sec. 2(6)',
            feedback: 'Incorrect. Associate status turns on 20% significant influence by another company, not turnover ceilings.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch1-1b-kmp-oid',
    code: '1B',
    title: 'KMP & Officer in Default',
    subtitle: 'Sec. 2(51) KMP roster, Sec. 2(60) officer in default & statutory immunity defence',
    briefing: [
      'During a statutory compliance review, the Board asks you to separate Key Managerial Personnel from independent auditors and pinpoint who faces officer-in-default exposure if a filing is missed.',
      'This Chapter I scenario is analytical only and does not mutate the live ledger.',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec2-51-kmp', 'sec2-60-oid'],
    decisions: [
      {
        id: 'ch1-1b-d1',
        prompt: 'From a list of 6 persons (CEO, CFO, Company Secretary, Manager, Whole-Time Director, Statutory Auditor), who qualifies as KMP under Sec. 2(51)?',
        profileContext: 'Roster: CEO · CFO · CS · Manager · Whole-Time Director · Statutory Auditor',
        requiredCitations: ['Sec. 2(51)'],
        options: [
          {
            id: 'a',
            label: 'CEO, CFO, CS, Manager, Whole-Time Director, and prescribed officer under Sec. 2(51); Statutory Auditor is excluded.',
            isCorrect: true,
            citation: 'Sec. 2(51)',
            feedback: 'Correct. Sec. 2(51) covers CEO/MD/Manager, CS, WTD, CFO, and prescribed officers (incl. Board-designated one level below directors). The statutory auditor is independent and NOT a KMP.',
          },
          {
            id: 'b',
            label: 'Only the Statutory Auditor and Independent Directors qualify as KMP under Sec. 2(51) rules.',
            isCorrect: false,
            citation: 'Sec. 2(51)',
            feedback: 'Incorrect. Both statutory auditors and independent directors are excluded from KMP under Sec. 2(51).',
          },
          {
            id: 'c',
            label: 'All six listed persons including the Statutory Auditor qualify as KMP u/s 2(51) once Board-appointed.',
            isCorrect: false,
            citation: 'Sec. 2(51)',
            feedback: 'Incorrect. Statutory auditors must remain independent of management and are never KMP.',
          },
          {
            id: 'd',
            label: 'Only the Company Secretary qualifies under Sec. 2(51); CEO, CFO, and Manager remain regular company employees.',
            isCorrect: false,
            citation: 'Sec. 2(51)',
            feedback: 'Incorrect. CEO/MD/Manager, CFO, and WTD are all expressly enumerated in Sec. 2(51).',
          },
        ],
      },
      {
        id: 'ch1-1b-d2',
        prompt: 'A mandatory ROC filing was skipped intentionally despite reminders. Who is included as an "officer who is in default" under Sec. 2(60)?',
        profileContext: 'Filing missed intentionally after Board reminder',
        requiredCitations: ['Sec. 2(60)'],
        options: [
          {
            id: 'a',
            label: 'MD, Whole-Time Director, specific KMP, and any officer knowingly failing to comply u/s 2(60).',
            isCorrect: true,
            citation: 'Sec. 2(60)',
            feedback: 'Correct. Sec. 2(60) attaches default liability to the WTD, KMP (incl. MD/CS/CFO), shadow directors, and persons charged with compliance responsibility who knowingly fail to comply.',
          },
          {
            id: 'b',
            label: 'Only the external statutory auditor and minority shareholders below 5% paid-up voting stake.',
            isCorrect: false,
            citation: 'Sec. 2(60)',
            feedback: 'Incorrect. Shareholders and external auditors are not officers in default for routine filing lapses.',
          },
          {
            id: 'c',
            label: 'Every passive shareholder who voted in favour of adopting financial statements at the last AGM.',
            isCorrect: false,
            citation: 'Sec. 2(60)',
            feedback: 'Incorrect. Voting at an AGM does not make a shareholder an officer in default under Sec. 2(60).',
          },
          {
            id: 'd',
            label: 'Only the clerical filing vendor hired by the company, shielding the entire Board and all KMP.',
            isCorrect: false,
            citation: 'Sec. 2(60)',
            feedback: 'Incorrect. Outsourcing administrative filing never shifts statutory Sec. 2(60) responsibility off MD, WTD, and KMP.',
          },
        ],
      },
      {
        id: 'ch1-1b-d3',
        prompt: 'When is a company or officer NOT exposed to officer-in-default liability (i.e., when can the statutory defence/immunity succeed)?',
        profileContext: 'Contravention occurred without an officer’s participation',
        requiredCitations: ['Sec. 2(60)'],
        options: [
          {
            id: 'a',
            label: 'Where the officer proves no knowledge of the contravention and exercised all due diligence u/s 2(60).',
            isCorrect: true,
            citation: 'Sec. 2(60)',
            feedback: 'Correct. Immunity/defence turns on proving absence of knowledge/connivance and exercise of reasonable due diligence (and timely objection where Board minutes record the issue).',
          },
          {
            id: 'b',
            label: 'Whenever the officer simply abstained from Board meetings for the full year.',
            isCorrect: false,
            citation: 'Sec. 2(60)',
            feedback: 'Incorrect. Passive absenteeism after receiving Board papers does not establish due diligence.',
          },
          {
            id: 'c',
            label: 'Whenever the company pays a late filing fee afterward, erasing prior statutory contraventions.',
            isCorrect: false,
            citation: 'Sec. 2(60)',
            feedback: 'Incorrect. Additional filing fees do not retroactively grant blanket immunity from default penalties.',
          },
          {
            id: 'd',
            label: 'Whenever signing was delegated orally to an external consultant without proper board monitoring.',
            isCorrect: false,
            citation: 'Sec. 2(60)',
            feedback: 'Incorrect. Unsupervised oral delegation fails the due-diligence standard required for immunity.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch1-1c-small-company',
    code: '1C',
    title: 'Small Company Thresholds',
    subtitle: 'Sec. 2(85) dual AND condition & statutory proviso exclusions',
    briefing: [
      'Two clients claim Small Company exemptions to avoid mandatory cash-flow statements and Board meeting frequency rules. Evaluate their eligibility strictly under Sec. 2(85).',
      'This Chapter I scenario is analytical only and does not mutate the live ledger.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec2-85-small'],
    decisions: [
      {
        id: 'ch1-1c-d1',
        prompt: 'A private company has paid-up capital of ₹3 Cr (≤ ₹10 Cr) and turnover of ₹55 Cr (≤ ₹100 Cr). Is it a Small Company?',
        profileContext: 'Paid-up: ₹3 Cr (PASS ≤ ₹10 Cr) | Turnover: ₹55 Cr (PASS ≤ ₹100 Cr)',
        requiredCitations: ['Sec. 2(85)'],
        options: [
          {
            id: 'a',
            label: 'Yes — both paid-up capital (≤ ₹10 Cr) AND turnover (≤ ₹100 Cr) are met under Sec. 2(85).',
            isCorrect: true,
            citation: 'Sec. 2(85)',
            feedback: 'Correct. Sec. 2(85) sets a cumulative AND test: paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr. With ₹3 Cr capital and ₹55 Cr turnover (assuming no proviso exclusion), it IS a Small Company.',
          },
          {
            id: 'b',
            label: 'No — turnover of ₹55 Cr crosses the ₹40 Cr ceiling (prior to 1 Dec 2025).',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Current Sec. 2(85) limits (eff. 1 Dec 2025) are paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr, not the old ₹4 Cr / ₹40 Cr caps (prior to 1 Dec 2025).',
          },
          {
            id: 'c',
            label: 'No — private companies automatically lose Small Company status once turnover exceeds ₹50 Cr.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. There is no ₹50 Cr cutoff; the statutory turnover limit is ₹100 Cr under Sec. 2(85).',
          },
          {
            id: 'd',
            label: 'Yes — meeting either the capital cap OR the turnover cap alone qualifies under Sec. 2(85).',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect conclusion reasoning. Both limits must be satisfied simultaneously ("AND", not "OR"). Here both pass.',
          },
        ],
      },
      {
        id: 'ch1-1c-d2',
        prompt: 'A private subsidiary has paid-up capital of ₹1 Cr and turnover of ₹2 Cr. Does it qualify as a Small Company?',
        profileContext: 'Paid-up: ₹1 Cr | Turnover: ₹2 Cr | Status: Subsidiary Company',
        requiredCitations: ['Sec. 2(85)'],
        options: [
          {
            id: 'a',
            label: 'No — Sec. 2(85) proviso expressly excludes holding, subsidiary, Sec. 8, and Special Act companies.',
            isCorrect: true,
            citation: 'Sec. 2(85)',
            feedback: 'Correct. Regardless of tiny size, the Sec. 2(85) proviso bars holding companies, subsidiary companies, Sec. 8 companies, and Special Act bodies from Small Company status.',
          },
          {
            id: 'b',
            label: 'Yes — because both ₹1 Cr capital and ₹2 Cr turnover sit far below the ₹10 Cr / ₹100 Cr caps.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Numeric caps never override the categorical proviso exclusion for holding/subsidiary companies.',
          },
          {
            id: 'c',
            label: 'Yes — a subsidiary is excluded only when its holding company is listed.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. The exclusion applies to every holding and subsidiary company, listed or unlisted.',
          },
          {
            id: 'd',
            label: 'Yes — the Board may waive the subsidiary exclusion by passing an Ordinary Resolution u/s 2(85).',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Statutory definitions cannot be waived by Board or member resolution.',
          },
        ],
      },
    ],
  },
];

export const CH1_TOTAL_DECISIONS = CH1_SCENARIOS.reduce((sum, s) => sum + s.decisions.length, 0);
