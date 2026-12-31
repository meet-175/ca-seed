import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface VariationChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface VariationNewspaperOption {
  id: string;
  name: string;
  language: 'English' | 'Vernacular';
  circulationArea: string;
  isCompliant: boolean;
  note: string;
}

export interface VariationOfObjectsScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  registeredOfficeState: string;
  eventDate: string;
  unutilisedProceeds: number;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  srPostalBallotCheck: {
    prompt: string;
    options: VariationChoiceOption[];
  };
  noticeParticulars: { id: string; label: string }[];
  newspaperOptions: VariationNewspaperOption[];
  filingReportingCheck: {
    prompt: string;
    options: VariationChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  variationSuccessNote: string;
  rationale: string;
}

const RULE_7_NOTICE_PARTICULARS = [
  { id: 'np-orig', label: 'Original purpose / object stated in the prospectus' },
  { id: 'np-unutilised', label: 'Total money raised, amount utilised & unutilised balance' },
  { id: 'np-new', label: 'Particulars of the proposed new / varied object & amount earmarked' },
  { id: 'np-just', label: 'Justification for variation & reasons original object could not be achieved' },
  { id: 'np-impact', label: 'Estimated financial impact on earnings, cash flows & risk factors' },
  { id: 'np-time', label: 'Estimated time schedule for completion of the varied object' },
];

const GUJARAT_NEWSPAPERS: VariationNewspaperOption[] = [
  {
    id: 'nw-eng-gj',
    name: 'The Times of India (Ahmedabad / Gujarat Edition)',
    language: 'English',
    circulationArea: 'Gujarat (State of Registered Office)',
    isCompliant: true,
    note: 'Compliant English daily circulating in Gujarat.',
  },
  {
    id: 'nw-ver-gj',
    name: 'Gujarat Samachar (Ahmedabad Edition)',
    language: 'Vernacular',
    circulationArea: 'Gujarat (State of Registered Office)',
    isCompliant: true,
    note: 'Compliant vernacular (Gujarati) daily circulating in Gujarat.',
  },
  {
    id: 'nw-eng-tn',
    name: 'Chennai Morning Chronicle',
    language: 'English',
    circulationArea: 'Tamil Nadu only (wrong state)',
    isCompliant: false,
    note: 'Does not circulate in Gujarat where the registered office is situated.',
  },
  {
    id: 'nw-ver-mh',
    name: 'Pune Lokmat Daily',
    language: 'Vernacular',
    circulationArea: 'Maharashtra only (wrong state)',
    isCompliant: false,
    note: 'Wrong state / wrong vernacular language for Gujarat registered office.',
  },
];

function buildVariationShadows(): ShadowAttendee[] {
  return [
    {
      id: 'sh-v-cfo',
      role: 'CFO',
      name: 'Rohan Desai',
      silhouette: 'cfo',
      stance: 'object',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
      objection: {
        text: "The Board is the right authority for spending the company's own money.",
        legalPoint:
          'Incorrect under Sec. 27(1). Unutilised IPO proceeds are tied to the objects approved in the prospectus; varying those objects requires a Special Resolution passed by shareholders through postal ballot, prescribed Rule 7 notice particulars, newspaper publication, and exit offer for dissenting shareholders.',
        isSustained: false,
        correctResponseId: 'overrule',
        citation: 'Sec. 27(1)–(2) & Rule 7, PAS Rules, 2014',
        csAdvice:
          'Overrule immediately. A Board resolution alone is void for varying prospectus objects — conduct a postal ballot Special Resolution with Form PAS-1 newspaper publication (English + Gujarati) and file MGT-14.',
      },
    },
    {
      id: 'sh-v-cs',
      role: 'Company Secretary',
      name: 'Meera Nair',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
    },
    {
      id: 'sh-v-retail',
      role: 'Retail Shareholder',
      name: 'Priya Singh',
      silhouette: 'shareholder',
      stance: 'support',
      countsForQuorum: false,
      canVote: true,
      ledgerSource: 'external',
    },
    {
      id: 'sh-v-pb',
      role: 'Postal Ballot Interface',
      name: 'E-Voting / Scrutinizer Desk',
      silhouette: 'silent_observer',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
  ];
}

export const CH3_8_VARIATION_SCENARIOS: VariationOfObjectsScenario[] = [
  {
    id: 'ch3-8-s1-variation-of-objects',
    code: 'CH3.8.1',
    title: 'Sec. 27 — Variation of Unutilised IPO Objects',
    subtitle: 'Full postal ballot SR, Rule 7 notice particulars, newspaper ad & MGT-14',
    companyName: 'Aarav Technologies Limited',
    registeredOfficeState: 'Gujarat',
    eventDate: '2028-01-12',
    unutilisedProceeds: 180_000_000,
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Redirecting ₹18 Cr Unutilised IPO Proceeds to Data-Centre Expansion',
      summary: [
        'Aarav Technologies Limited raised ₹50 Cr in its IPO for manufacturing Unit B (Gujarat). ₹18 Cr remains unutilised because Unit B came in under budget. Management now wants to reallocate that ₹18 Cr to build an AI data centre.',
        'Apply Sec. 27 and Rule 7 end-to-end: Special Resolution through postal ballot, prescribed notice particulars, newspaper publication (1 English + 1 Gujarati daily in Gujarat), website display, exit offer note, and MGT-14 filing.',
      ],
      statutoryNote:
        'Sec. 27(1) (VERIFIED) & Sec. 27(2) postal ballot (VERIFIED). Rule 7 prescribed content & newspaper circulation wording (VERIFY exact text against latest PAS Rules, 2014).',
    },
    srPostalBallotCheck: {
      prompt: 'Which shareholder approval route is mandatory to vary the IPO prospectus objects?',
      options: [
        {
          id: 'v1-sr-pb',
          label: 'Special Resolution via Postal Ballot (Sec. 27(1) proviso & Sec. 110)',
          isCorrect: true,
          feedback: 'Exact Sec. 27 requirement (VERIFIED).',
        },
        {
          id: 'v1-or',
          label: 'Ordinary Resolution at AGM by show of hands',
          isCorrect: false,
          feedback: 'Incorrect — requires Special Resolution through postal ballot.',
        },
        {
          id: 'v1-br',
          label: 'Unanimous Board Resolution recorded in the signed board meeting minutes book',
          isCorrect: false,
          feedback: 'Incorrect — Board lacks power to vary prospectus objects (triggers section27_no_sr & section27_no_postal_ballot).',
        },
      ],
    },
    noticeParticulars: RULE_7_NOTICE_PARTICULARS,
    newspaperOptions: GUJARAT_NEWSPAPERS,
    filingReportingCheck: {
      prompt: 'After the postal ballot Special Resolution is passed, what filing & exit compliance applies?',
      options: [
        {
          id: 'vf1-1',
          label: 'File MGT-14 (30d), website notice & promoter exit offer for dissenters (Sec. 27(2))',
          isCorrect: true,
          feedback: 'Complete Sec. 27 post-approval compliance.',
        },
        {
          id: 'vf1-2',
          label: 'Wait until next MGT-7 Annual Return and skip MGT-14 plus dissenting exit offer',
          isCorrect: false,
          feedback: 'Incorrect — MGT-14 within 30 days and dissenting-shareholder exit offer are mandatory.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-27-1', 'ch3-sec-27-2-postal', 'ch3-rule-7-pas', 'ch3-form-mgt14', 'ch3-sec-26-3'],
    requiredLawIds: ['ch3-sec-27-1', 'ch3-sec-27-2-postal', 'ch3-rule-7-pas'],
    shadows: buildVariationShadows(),
    defectFlagsOnMiss: ['section27_no_sr', 'section27_no_postal_ballot', 'section27_no_newspaper_publication'],
    variationSuccessNote:
      'Sec. 27 variation of unutilised IPO proceeds (₹18 Cr → data-centre expansion) approved by SR via postal ballot with Rule 7 notice, Gujarat English+Gujarati newspaper ads, website notice, exit offer disclosure, and MGT-14.',
    rationale:
      'Under Sec. 27(1) (VERIFIED) and postal ballot proviso (VERIFIED), unutilised prospectus proceeds cannot be diverted without a Special Resolution passed via postal ballot, prescribed Rule 7 notice particulars (VERIFY exact wording), publication in 1 English + 1 vernacular newspaper in the registered office state, exit offer for dissenters, and MGT-14 filing within 30 days.',
  },
  {
    id: 'ch3-8-s2-board-only-trap',
    code: 'CH3.8.2',
    title: 'Board-Only Approval Trap',
    subtitle: 'Refuse the CFO’s proposal to vary IPO objects by Board resolution alone',
    companyName: 'Aarav Technologies Limited',
    registeredOfficeState: 'Gujarat',
    eventDate: '2028-02-04',
    unutilisedProceeds: 120_000_000,
    briefing: {
      fromName: 'Rohan Desai',
      fromTitle: 'Chief Financial Officer',
      subject: 'Urgent Board Agenda: Reallocate ₹12 Cr IPO Surplus to Overseas Acquisition',
      summary: [
        'Aarav has ₹12 Cr of unutilised IPO proceeds earmarked for debt repayment in the prospectus. The CFO inserts an urgent Board item proposing to approve buying a minority stake in an overseas SaaS firm by Board resolution alone.',
        'Refuse the Board-only shortcut and redirect the proposal to the mandatory Sec. 27 Special Resolution through postal ballot.',
      ],
      statutoryNote:
        'Sec. 27(1) (VERIFIED): Even a unanimous Board cannot vary prospectus objects. Attempting to spend unutilised IPO funds outside prospectus objects without SR + postal ballot triggers section27_no_sr and section27_no_postal_ballot.',
    },
    srPostalBallotCheck: {
      prompt: 'How must you rule on the CFO’s proposal to approve the ₹12 Cr diversion by Board resolution?',
      options: [
        {
          id: 'v2-sr-pb',
          label: 'Refuse Board-only — require SR via Postal Ballot u/s 27(1) before diversion',
          isCorrect: true,
          feedback: 'Correct — caught the Board-only trap.',
        },
        {
          id: 'v2-br',
          label: 'Approve via Board resolution subject to post-facto ratification at next AGM',
          isCorrect: false,
          feedback: 'Incorrect — violates Sec. 27(1) prior-approval mandate.',
        },
      ],
    },
    noticeParticulars: RULE_7_NOTICE_PARTICULARS,
    newspaperOptions: GUJARAT_NEWSPAPERS,
    filingReportingCheck: {
      prompt: 'What else must accompany the postal ballot Special Resolution route?',
      options: [
        {
          id: 'vf2-1',
          label: 'Rule 7 particulars, English + Gujarati ads, website, exit offer & MGT-14 (30d)',
          isCorrect: true,
          feedback: 'Complete compliance.',
        },
        {
          id: 'vf2-2',
          label: 'Internal CFO memo only — skip newspaper ads, website notice, and ROC filing',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-27-1', 'ch3-sec-27-2-postal', 'ch3-rule-7-pas', 'ch3-form-mgt14'],
    requiredLawIds: ['ch3-sec-27-1', 'ch3-sec-27-2-postal'],
    shadows: buildVariationShadows(),
    defectFlagsOnMiss: ['section27_no_sr', 'section27_no_postal_ballot'],
    variationSuccessNote:
      'Blocked Board-only diversion of ₹12 Cr IPO proceeds; redirected to Sec. 27 SR through postal ballot with Rule 7 disclosures and MGT-14.',
    rationale:
      'Prospectus objects bind the company once public money is raised. The Board cannot substitute for a shareholder Special Resolution passed through postal ballot under Sec. 27(1).',
  },
  {
    id: 'ch3-8-s3-newspaper-publication',
    code: 'CH3.8.3',
    title: 'Rule 7 — Newspaper Publication Venues',
    subtitle: 'Verify 1 English + 1 vernacular daily circulating in Gujarat (registered office state)',
    companyName: 'Aarav Technologies Limited',
    registeredOfficeState: 'Gujarat',
    eventDate: '2028-02-20',
    unutilisedProceeds: 95_000_000,
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Verify Publication Venues for Form PAS-1 (Sec. 27 Notice)',
      summary: [
        'Aarav’s registered office is in Ahmedabad, Gujarat. The PR agency booked ads in a Chennai English daily and a Pune Marathi daily because ad rates were 60% cheaper.',
        'Reject the out-of-state venues and select at least one English and one vernacular (Gujarati) newspaper circulating where the registered office is situated.',
      ],
      statutoryNote:
        'Rule 7, PAS Rules, 2014 (VERIFY exact wording): Notice details must be published in at least one English and one vernacular newspaper circulating in the state/district of the registered office, plus displayed on the company website.',
    },
    srPostalBallotCheck: {
      prompt: 'Even with valid newspaper ads, what shareholder vote authorizes the ₹9.5 Cr object change?',
      options: [
        {
          id: 'v3-sr-pb',
          label: 'Special Resolution passed through Postal Ballot (Sec. 27(1) proviso)',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'v3-or',
          label: 'Newspaper ad alone substitutes for the shareholder resolution',
          isCorrect: false,
          feedback: 'Incorrect — publication informs shareholders; SR via postal ballot approves the variation.',
        },
      ],
    },
    noticeParticulars: RULE_7_NOTICE_PARTICULARS,
    newspaperOptions: GUJARAT_NEWSPAPERS,
    filingReportingCheck: {
      prompt: 'After publishing in compliant Gujarat dailies and passing the SR, confirm next reporting step:',
      options: [
        {
          id: 'vf3-1',
          label: 'Website notice, keep tear-sheets, file MGT-14 (30d) & enable exit offer',
          isCorrect: true,
          feedback: 'Complete Sec. 27 & Rule 7 compliance.',
        },
        {
          id: 'vf3-2',
          label: 'Discard newspaper tear-sheets and skip uploading the notice on website',
          isCorrect: false,
          feedback: 'Incorrect — triggers section27_no_newspaper_publication.',
        },
      ],
    },
    selectableLawIds: ['ch3-rule-7-pas', 'ch3-sec-27-1', 'ch3-sec-27-2-postal', 'ch3-form-mgt14'],
    requiredLawIds: ['ch3-rule-7-pas', 'ch3-sec-27-1'],
    shadows: buildVariationShadows(),
    defectFlagsOnMiss: ['section27_no_newspaper_publication'],
    variationSuccessNote:
      'Verified Form PAS-1 publication in 1 English (Gujarat) + 1 Gujarati daily for Aarav’s ₹9.5 Cr Sec. 27 postal ballot variation.',
    rationale:
      'Under Rule 7 PAS Rules, 2014 (VERIFY exact wording), Sec. 27 variation notice particulars must be published in at least one English and one vernacular newspaper circulating in the state where the registered office is situated (Gujarat for Aarav) and on the company’s website.',
  },
];
