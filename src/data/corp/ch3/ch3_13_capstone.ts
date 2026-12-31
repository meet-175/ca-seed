import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export type CapstoneRouteId = 'private_placement' | 'public_offer_rhp' | 'rights_issue';

export interface CapstoneOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface CapstoneObjection {
  id: string;
  speakerName: string;
  speakerRole: string;
  stageNum: number;
  text: string;
  citation: string;
  correctResponseId: 'sustain' | 'overrule';
  nuanceNote: string;
  defectFlagOnMiss: ComplianceFlagType;
}

export interface CapstoneScenario {
  id: string;
  code: string;
  title: string;
  companyName: string;
  targetAmount: number;
  faceValue: number;
  newSharesCount: number;
  boardMeetingDate: string;
  srDate: string;
  mgt14DueDate: string;
  rhpFiledDate: string;
  offerOpenDate: string;
  offerCloseDate: string;
  allotmentDate: string;
  pas3PublicDueDate: string;
  pas3PrivateDueDate: string;
  briefingSummary: string[];
  routes: {
    id: CapstoneRouteId;
    title: string;
    section: string;
    summary: string;
    allotmentWindow: string;
    pas3Window: string;
    strategicFitNote: string;
    isRecommendedForGoal: boolean;
  }[];
  resolutionCheck: {
    prompt: string;
    optionsByRoute: Record<CapstoneRouteId, CapstoneOption[]>;
  };
  offerDocumentChecklist: {
    id: string;
    label: string;
    requiredFor: ('all' | CapstoneRouteId)[];
  }[];
  filingSequenceOptions: CapstoneOption[];
  listingCheckOptions: CapstoneOption[];
  advertisementCheckOptions: CapstoneOption[];
  abridgedCheckOptions: CapstoneOption[];
  minSubCheckOptions: CapstoneOption[];
  allotmentCheckByRoute: Record<CapstoneRouteId, CapstoneOption[]>;
  pas3CheckByRoute: Record<CapstoneRouteId, CapstoneOption[]>;
  objections: CapstoneObjection[];
  shadows: ShadowAttendee[];
}

export const CH3_13_CAPSTONE_SCENARIO: CapstoneScenario = {
  id: 'ch3-13-capstone-50cr',
  code: 'CH3.13',
  title: 'Capstone: The ₹50 Crore Raise',
  companyName: 'Aarav Technologies Limited',
  targetAmount: 500_000_000, // ₹50 Cr
  faceValue: 10,
  newSharesCount: 50_000_000, // 5 Cr shares @ ₹10 face value (at par for clean ledger cap-table entry)
  boardMeetingDate: '2028-06-05',
  srDate: '2028-06-26',
  mgt14DueDate: '2028-07-26', // 30 days from SR
  rhpFiledDate: '2028-07-29', // ≥ 3 days before 01 Aug 2028 opening
  offerOpenDate: '2028-08-01',
  offerCloseDate: '2028-08-04',
  allotmentDate: '2028-08-14',
  pas3PublicDueDate: '2028-09-13', // 30 days from 14 Aug 2028
  pas3PrivateDueDate: '2028-08-29', // 15 days from 14 Aug 2028
  briefingSummary: [
    'Aarav Technologies Limited (now converted from Private to Public under Sec. 14) needs to raise ₹50 Cr to fund plant expansion, R&D labs, and nationwide deployment.',
    'The CFO presents three legal routes under Sec. 23(1): (1) Private placement to 180 identified investors, (2) Public offer through a Red Herring Prospectus (RHP) followed by a final prospectus, or (3) Rights issue to existing shareholders.',
    'Navigate all 10 stages, handle 5 stakeholder objections across Chapter III (Sec. 23–42 & PAS Rules), commit a full ledger update (capital.offers[], capital.shares, filings[], complianceFlags), and re-audit every remaining VERIFY item.',
  ],
  routes: [
    {
      id: 'private_placement',
      title: 'Private Placement (180 Identified Investors)',
      section: 'Sec. 23(1)(b) & Sec. 42',
      summary: 'Offer-cum-application letter (PAS-4) to 180 Board-identified investors within the 200-person FY cap.',
      allotmentWindow: '60 days from receipt of application money',
      pas3Window: '15 days from allotment (Sec. 42(8))',
      strategicFitNote: 'Legal under Sec. 42(2) (180 ≤ 200 cap), though harder to absorb ₹50 Cr across a narrow base without public price discovery.',
      isRecommendedForGoal: false,
    },
    {
      id: 'public_offer_rhp',
      title: 'Public Offer via RHP → Final Prospectus (IPO)',
      section: 'Sec. 23(1)(a), 26, 29–33, 39 & 40',
      summary: 'Full book-built IPO route: RHP filed ≥ 3 days before opening, MSE/LSE listing, Sec. 30 ads, Sec. 33 abridged prospectus, then final prospectus.',
      allotmentWindow: 'Per prospectus timeline & Sec. 39 minimum subscription',
      pas3Window: '30 days from allotment (Sec. 39(4) / Rule 12)',
      strategicFitNote: 'Best aligned with the Board’s ₹50 Cr broad-capitalisation objective and public-company liquidity.',
      isRecommendedForGoal: true,
    },
    {
      id: 'rights_issue',
      title: 'Rights Issue to Existing Shareholders',
      section: 'Sec. 23(1)(c) & Sec. 62(1)(a)',
      summary: 'Proportional letter of offer to existing equity shareholders with right of renunciation.',
      allotmentWindow: 'As per Letter of Offer terms',
      pas3Window: '30 days from allotment (Sec. 39(4) / Rule 12)',
      strategicFitNote: 'Cheaper issuance route, legal for a public company, though capped by existing shareholders’ funding capacity.',
      isRecommendedForGoal: false,
    },
  ],
  resolutionCheck: {
    prompt: 'Select the legally required Board + Shareholder resolution combination for your chosen route:',
    optionsByRoute: {
      public_offer_rhp: [
        {
          id: 'res-pub-1',
          label: 'Board recommendation + SR u/s 62(1)(c) / MGT-14 (30 days) for the ₹50 Cr public offer',
          isCorrect: true,
          feedback: 'Compliant resolution authority for a public offer to outside investors.',
        },
        {
          id: 'res-pub-2',
          label: 'CFO memo alone approving the issue — no Board or shareholder resolution is required',
          isCorrect: false,
          feedback: 'Insufficient statutory authority.',
        },
      ],
      private_placement: [
        {
          id: 'res-pp-1',
          label: 'Board names 180 investors + prior SR (Rule 14(1)) + MGT-14 before issuing PAS-4',
          isCorrect: true,
          feedback: 'Exact Sec. 42 & Rule 14(1) sequence.',
        },
        {
          id: 'res-pp-2',
          label: 'Ordinary Resolution passed six months after allotment to ratify the issue retrospectively',
          isCorrect: false,
          feedback: 'Violates Rule 14(1) prior SR mandate.',
        },
      ],
      rights_issue: [
        {
          id: 'res-ri-1',
          label: 'Board resolution + Letter of Offer u/s 62(1)(a) (OR/SR if capital/AOA requires)',
          isCorrect: true,
          feedback: 'Compliant under Sec. 62(1)(a).',
        },
        {
          id: 'res-ri-2',
          label: 'Unanimous written shareholder waiver dispensing with any Board meeting resolution',
          isCorrect: false,
          feedback: 'Sec. 179(3)(c) requires a Board meeting resolution to issue securities.',
        },
      ],
    },
  },
  offerDocumentChecklist: [
    { id: 'doc-issuer', label: 'Issuer details, capital structure, objects & risk factors (Sec. 26(1))', requiredFor: ['all'] },
    { id: 'doc-fin', label: 'Auditor’s report, financial information & material contracts (Sec. 26(1))', requiredFor: ['all'] },
    { id: 'doc-expert', label: 'Written expert consents & non-withdrawal statement (Sec. 26(5))', requiredFor: ['public_offer_rhp'] },
    { id: 'doc-exchange', label: 'Names of MSE/LSE applied to for listing permission (Sec. 40(1)–(2))', requiredFor: ['public_offer_rhp'] },
    { id: 'doc-pas4', label: 'Serially numbered Form PAS-4 addressed specifically to 180 investors (Rule 14(3)–(4))', requiredFor: ['private_placement'] },
    { id: 'doc-pas5', label: 'Complete offer record maintained in Form PAS-5 (Rule 14(5))', requiredFor: ['private_placement'] },
    { id: 'doc-rights', label: 'Letter of Offer with renunciation notice & dispatch proof (Sec. 62(1)(a))', requiredFor: ['rights_issue'] },
    { id: 'doc-rhp-final', label: 'RHP omitting final price/quantum followed by Final Prospectus highlighting variations (Sec. 32)', requiredFor: ['public_offer_rhp'] },
  ],
  filingSequenceOptions: [
    {
      id: 'fs-1',
      label: 'SR → MGT-14 (30d) → File RHP/Prospectus with ROC (≥ 3d pre-opening) → Issue → Allot → PAS-3',
      isCorrect: true,
      feedback: 'Exact statutory filing sequence.',
    },
    {
      id: 'fs-2',
      label: 'Circulate prospectus → Collect money → Allot → File MGT-14 & ROC copy next fiscal year',
      isCorrect: false,
      feedback: 'Violates Sec. 26(2), Sec. 32(2), and Rule 14(8).',
    },
  ],
  listingCheckOptions: [
    {
      id: 'lst-1',
      label: 'Apply to MSE/LSE before offer & get listing permission pre-allotment (Sec. 40(1) — VERIFIED)',
      isCorrect: true,
      feedback: 'Satisfies Sec. 40(1) listing gate.',
    },
    {
      id: 'lst-2',
      label: 'Allot shares first and apply for MSE/LSE stock exchange listing only after the next AGM',
      isCorrect: false,
      feedback: 'Triggers public_offer_without_listing_permission.',
    },
  ],
  advertisementCheckOptions: [
    {
      id: 'ad-1',
      label: 'Include MOA objects, liability, capital & signatories; ad ≠ prospectus (Sec. 30 — VERIFY)',
      isCorrect: true,
      feedback: 'Compliant advertisement under Sec. 30.',
    },
    {
      id: 'ad-2',
      label: 'Publish a bare billboard headline inviting subscriptions without filing any prospectus copy',
      isCorrect: false,
      feedback: 'Triggers advertisement_as_prospectus.',
    },
  ],
  abridgedCheckOptions: [
    {
      id: 'ab-1',
      label: 'Attach matching-number abridged prospectus with every application form (Sec. 33 — VERIFIED)',
      isCorrect: true,
      feedback: 'Compliant under Sec. 33(1).',
    },
    {
      id: 'ab-2',
      label: 'Share the abridged prospectus separately as an optional standalone PDF link on the website',
      isCorrect: false,
      feedback: 'Triggers abridged_prospectus_missing.',
    },
  ],
  minSubCheckOptions: [
    {
      id: 'ms-1',
      label: 'Verify min sub & ≥ 5% app money (Sec. 39(1)–(2) — VERIFIED); keep in separate scheduled bank account',
      isCorrect: true,
      feedback: 'Full Sec. 39 & Sec. 40(3) compliance.',
    },
    {
      id: 'ms-2',
      label: 'Accept 2% application money and sweep proceeds into capex vendors before allotment clears',
      isCorrect: false,
      feedback: 'Breaches Sec. 39(2) and Sec. 40(3).',
    },
  ],
  allotmentCheckByRoute: {
    public_offer_rhp: [
      {
        id: 'al-pub-1',
        label: 'Allot 14 Aug 2028 after listing, min sub, ≥ 5% app money & demat setup (Sec. 29)',
        isCorrect: true,
        feedback: 'Valid public-offer allotment gate.',
      },
      {
        id: 'al-pub-2',
        label: 'Allot on Day 1 of bidding while exchange listing permission is still pending review',
        isCorrect: false,
        feedback: 'Violates Sec. 40(1).',
      },
    ],
    private_placement: [
      {
        id: 'al-pp-1',
        label: 'Allot in 60 days (else refund in 15 days + 12% p.a. interest u/s 42(6))',
        isCorrect: true,
        feedback: 'Exact Sec. 42(6) allotment gate.',
      },
      {
        id: 'al-pp-2',
        label: 'Allot within 120 days of receipt with zero refund or interest obligation',
        isCorrect: false,
        feedback: 'Triggers private_placement_allotment_late_60d.',
      },
    ],
    rights_issue: [
      {
        id: 'al-ri-1',
        label: 'Allot per Letter of Offer window in demat form (Rule 9A) post-receipt',
        isCorrect: true,
        feedback: 'Valid rights-issue allotment.',
      },
      {
        id: 'al-ri-2',
        label: 'Issue physical certificates to bypass depository onboarding timelines',
        isCorrect: false,
        feedback: 'Violates Rule 9A for unlisted/public companies.',
      },
    ],
  },
  pas3CheckByRoute: {
    public_offer_rhp: [
      {
        id: 'p3-pub-1',
        label: 'File PAS-3 in 30 days — due 13 Sep 2028 (Sec. 39(4) / Rule 12 — VERIFIED)',
        isCorrect: true,
        feedback: 'Exact general/public 30-day PAS-3 deadline.',
      },
      {
        id: 'p3-pub-2',
        label: 'Wait and disclose allotments only inside next year’s MGT-7 annual return',
        isCorrect: false,
        feedback: 'Non-compliant.',
      },
    ],
    private_placement: [
      {
        id: 'p3-pp-1',
        label: 'File PAS-3 in 15 days — due 29 Aug 2028 (Sec. 42(8) — VERIFIED)',
        isCorrect: true,
        feedback: 'Exact tightened 15-day private-placement PAS-3 deadline.',
      },
      {
        id: 'p3-pp-2',
        label: 'File PAS-3 within 30 days (incorrect general window for Sec. 42)',
        isCorrect: false,
        feedback: 'Sec. 42(8) requires 15 days, NOT 30 days.',
      },
    ],
    rights_issue: [
      {
        id: 'p3-ri-1',
        label: 'File PAS-3 in 30 days — due 13 Sep 2028 (Sec. 39(4) / Rule 12 — VERIFIED)',
        isCorrect: true,
        feedback: 'Exact 30-day PAS-3 deadline.',
      },
      {
        id: 'p3-ri-2',
        label: 'No Form PAS-3 filing is required for proportional rights allotments',
        isCorrect: false,
        feedback: 'Incorrect — PAS-3 is mandatory.',
      },
    ],
  },
  objections: [
    {
      id: 'obj-1-pp-180',
      speakerName: 'Rohan Desai',
      speakerRole: 'CFO',
      stageNum: 1,
      text: 'We can raise ₹50 Cr through private placement of 180 investors.',
      citation: 'Sec. 23(1)(b) & Sec. 42(2)',
      correctResponseId: 'sustain',
      nuanceNote:
        'Sustain as legally permissible (180 ≤ 200-person FY cap under Sec. 42(2)), while noting that a public offer via RHP gives better scale and liquidity for a ₹50 Cr raise.',
      defectFlagOnMiss: 'private_placement_200_breach',
    },
    {
      id: 'obj-2-allot-before-listing',
      speakerName: 'Kabir Malhotra',
      speakerRole: 'Merchant Banker',
      stageNum: 5,
      text: 'We can allot before listing permission.',
      citation: 'Sec. 40(1), Companies Act, 2013 (VERIFIED)',
      correctResponseId: 'overrule',
      nuanceNote:
        'Overrule — listing permission from the named recognised stock exchange(s) is mandatory before allotment in a public offer.',
      defectFlagOnMiss: 'public_offer_without_listing_permission',
    },
    {
      id: 'obj-3-capex-before-allotment',
      speakerName: 'Rohan Desai',
      speakerRole: 'CFO',
      stageNum: 8,
      text: 'We can use application money for capex before allotment.',
      citation: 'Sec. 40(3) / Sec. 42(3) (VERIFY bare text)',
      correctResponseId: 'overrule',
      nuanceNote:
        'Overrule — application monies must stay locked in a separate scheduled bank account and cannot be spent on capex before valid allotment + PAS-3 filing.',
      defectFlagOnMiss: 'application_money_misused',
    },
    {
      id: 'obj-4-rhp-enough',
      speakerName: 'Rohan Desai',
      speakerRole: 'CFO',
      stageNum: 3,
      text: 'The RHP is enough; no final prospectus needed.',
      citation: 'Sec. 32, Companies Act, 2013 (VERIFIED)',
      correctResponseId: 'overrule',
      nuanceNote:
        'Overrule — an RHP omits final price/quantum and MUST be followed by a final prospectus highlighting all variations and filed with ROC/SEBI.',
      defectFlagOnMiss: 'rhp_variations_not_highlighted',
    },
    {
      id: 'obj-5-abridged-pdf',
      speakerName: 'Kabir Malhotra',
      speakerRole: 'Merchant Banker',
      stageNum: 7,
      text: 'The abridged prospectus can be a separate PDF.',
      citation: 'Sec. 33(1), Companies Act, 2013 (VERIFIED)',
      correctResponseId: 'overrule',
      nuanceNote:
        'Overrule — every application form must be accompanied by an abridged prospectus bearing the same printed number/reference.',
      defectFlagOnMiss: 'abridged_prospectus_missing',
    },
  ],
  shadows: [
    {
      id: 'cap-cfo',
      role: 'CFO',
      name: 'Rohan Desai',
      silhouette: 'cfo',
      stance: 'object',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
    },
    {
      id: 'cap-cs',
      role: 'Company Secretary',
      name: 'Meera Nair',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
    },
    {
      id: 'cap-mb',
      role: 'Merchant Banker',
      name: 'Kabir Malhotra',
      silhouette: 'md',
      stance: 'object',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'cap-roc',
      role: 'ROC Interface',
      name: 'MCA V3 Scrutiny Desk',
      silhouette: 'tribunal_registrar',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'cap-exch',
      role: 'Stock Exchange Interface',
      name: 'MSE / LSE Listing Desk',
      silhouette: 'silent_observer',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
  ],
};
