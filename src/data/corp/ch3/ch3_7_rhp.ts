import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface RhpChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface RedHerringVariationItem {
  id: string;
  field: string;
  rhpValue: string;
  finalValue: string;
  hasVariation: boolean;
}

export interface RedHerringScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  offerOpenDate: string; // ISO YYYY-MM-DD
  proposedRhpFilingDate: string; // ISO YYYY-MM-DD
  expectedLatestRhpFilingDate: string; // ISO YYYY-MM-DD (offerOpenDate - 3 days)
  isLateFilingTrap: boolean;
  targetAmount: number;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  filingTimingCheck: {
    prompt: string;
    options: RhpChoiceOption[];
  };
  variationItems: RedHerringVariationItem[];
  fullProspectusCheck: {
    prompt: string;
    options: RhpChoiceOption[];
  };
  documentationCheck: {
    prompt: string;
    options: RhpChoiceOption[];
  };
  docDraftCriteria: {
    id: string;
    label: string;
    keywords: string[];
    weight: number;
    hint: string;
  }[];
  modelDocSummary: string;
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

const DEFAULT_DOC_CRITERIA: RedHerringScenario['docDraftCriteria'] = [
  {
    id: 'rhp-omitted',
    label: 'States price band / closing price & complete quantum pending book-building',
    keywords: ['price', 'quantum', 'band', 'closing', 'book'],
    weight: 3,
    hint: 'Clarify that the RHP omits complete price/quantum particulars under Sec. 32(1).',
  },
  {
    id: 'rhp-3days',
    label: 'Confirms ROC filing at least 3 days before offer opening',
    keywords: ['3 day', 'three day', 'prior', 'opening', 'roc', 'registrar'],
    weight: 3,
    hint: 'Cite Sec. 32(2) minimum 3-day pre-opening filing requirement.',
  },
  {
    id: 'rhp-var',
    label: 'Highlights variations between RHP and final prospectus',
    keywords: ['variation', 'highlight', 'change', 'difference', 'compare'],
    weight: 2,
    hint: 'Document every variation clearly in the final prospectus.',
  },
  {
    id: 'rhp-final',
    label: 'Files final prospectus with ROC & SEBI after closing',
    keywords: ['final prospectus', 'sebi', 'closing', 'capital raised'],
    weight: 2,
    hint: 'Confirm final prospectus with total capital raised & closing price is filed post-closing.',
  },
];

function buildRhpShadows(): ShadowAttendee[] {
  return [
    {
      id: 'sh-rhp-cfo',
      role: 'CFO',
      name: 'Rohan Desai',
      silhouette: 'cfo',
      stance: 'object',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
      objection: {
        text: 'Once the RHP is filed, we can allot.',
        legalPoint:
          'Incorrect under Sec. 32. The RHP omits final price/quantum; a final prospectus stating total capital raised, closing price, and highlighted variations MUST be filed with ROC and SEBI before completing final compliance.',
        isSustained: false,
        correctResponseId: 'overrule',
        citation: 'Sec. 32(1)–(4), Companies Act, 2013 (VERIFIED)',
        csAdvice:
          'Overrule immediately. File the RHP ≥ 3 days before opening, run book-building, highlight all variations, and file the final prospectus with complete price and quantum with ROC and SEBI.',
      },
    },
    {
      id: 'sh-rhp-mb',
      role: 'Merchant Banker',
      name: 'Kabir Malhotra',
      silhouette: 'md',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-rhp-roc',
      role: 'ROC Interface',
      name: 'MCA V3 Scrutiny Desk',
      silhouette: 'silent_observer',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-rhp-sebi',
      role: 'SEBI Interface',
      name: 'SEBI ICDR Book-Building Desk',
      silhouette: 'independent_director',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
  ];
}

export const CH3_7_RHP_SCENARIOS: RedHerringScenario[] = [
  {
    id: 'ch3-7-s1-rhp-filing',
    code: 'CH3.7.1',
    title: 'Sec. 32 — Red Herring Prospectus Filing',
    subtitle: 'Enforce RHP definition, same prospectus obligations & 3-day pre-opening ROC filing',
    companyName: 'Aarav Technologies Limited',
    offerOpenDate: '2027-10-15',
    proposedRhpFilingDate: '2027-10-14',
    expectedLatestRhpFilingDate: '2027-10-12',
    isLateFilingTrap: true,
    targetAmount: 600_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Book-Built IPO — RHP Filing Date Proposal (14 Oct for 15 Oct Open)',
      summary: [
        'Aarav Technologies Limited is conducting a ₹60 Cr book-built IPO opening on 15 Oct 2027. The draft RHP intentionally omits the final closing price and exact share quantum until book-building concludes.',
        'The merchant banker proposes filing the RHP with the ROC on 14 Oct 2027 — just 1 day before the subscription list opens.',
      ],
      statutoryNote:
        'Sec. 32(1) & 32(2) (VERIFIED): RHP omits complete quantum/price particulars, carries the SAME obligations as a prospectus, and MUST be filed with the ROC at least 3 days prior to opening of the subscription list and offer (latest: 12 Oct 2027).',
    },
    filingTimingCheck: {
      prompt: 'Audit the proposed 14 Oct 2027 ROC filing date for an offer opening on 15 Oct 2027:',
      options: [
        {
          id: 'rf1-1',
          label: 'Reject — RHP due ≥ 3 days before opening (latest 12 Oct 2027); 14 Oct triggers rhp_filed_late',
          isCorrect: true,
          feedback: 'Correct — caught the 3-day filing rule violation under Sec. 32(2) (VERIFIED).',
        },
        {
          id: 'rf1-2',
          label: 'Approve — filing 1 day prior to opening suffices for electronic MCA V3 portal uploads and clearance',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 32(2) strictly mandates at least 3 days prior to opening.',
        },
        {
          id: 'rf1-3',
          label: 'File after close alongside final book-built pricing discovery note.',
          isCorrect: false,
          feedback: 'Incorrect — RHP must be filed before opening, and final prospectus after closing.',
        },
      ],
    },
    variationItems: [
      {
        id: 'v1-price',
        field: 'Issue Price / Band',
        rhpValue: '₹240 – ₹255 (Indicative Band)',
        finalValue: '₹255 (Closing Price)',
        hasVariation: true,
      },
      {
        id: 'v1-quantum',
        field: 'Exact Share Quantum',
        rhpValue: 'Pending book-build',
        finalValue: '23,52,941 Equity Shares',
        hasVariation: true,
      },
      {
        id: 'v1-name',
        field: 'Issuer CIN & Registered Office',
        rhpValue: 'U72900MH2021PTC0DEMO · Ahmedabad',
        finalValue: 'U72900MH2021PTC0DEMO · Ahmedabad',
        hasVariation: false,
      },
    ],
    fullProspectusCheck: {
      prompt: 'Does the RHP carry the same statutory obligations as an ordinary prospectus (and is a final prospectus still required)?',
      options: [
        {
          id: 'rp1-1',
          label: 'Yes — same obligations as a prospectus (Sec. 32(3)), plus final prospectus post-closing',
          isCorrect: true,
          feedback: 'Exact Sec. 32 rule.',
        },
        {
          id: 'rp1-2',
          label: 'No — being preliminary, misstatement liability never attaches to an RHP filing',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 32(3) imposes identical prospectus obligations.',
        },
      ],
    },
    documentationCheck: {
      prompt: 'Which recipients must receive the final post-closing prospectus?',
      options: [
        {
          id: 'rd1-1',
          label: 'ROC and SEBI, stating total capital raised, closing price & omitted particulars',
          isCorrect: true,
          feedback: 'Exact Sec. 32 filing mandate.',
        },
        {
          id: 'rd1-2',
          label: 'Only the internal Board minutes file retained at the registered office premises',
          isCorrect: false,
          feedback: 'Incorrect — statutory filing with ROC and SEBI is mandatory.',
        },
      ],
    },
    docDraftCriteria: DEFAULT_DOC_CRITERIA,
    modelDocSummary:
      'Red Herring Prospectus compliance note under Sec. 32(1)–(4): filed with ROC on or before 12 Oct 2027 (≥ 3 days prior to 15 Oct 2027 opening). Price band and final share quantum remain open during book-building. Same prospectus obligations apply. Upon closing, all variations between RHP and final prospectus will be highlighted and the final prospectus stating closing price and total capital raised will be filed with ROC and SEBI.',
    selectableLawIds: ['ch3-sec-32-1', 'ch3-sec-32-2', 'ch3-sec-32-5', 'ch3-sec-26-2', 'ch3-sec-31'],
    requiredLawIds: ['ch3-sec-32-1', 'ch3-sec-32-2'],
    shadows: buildRhpShadows(),
    defectFlagsOnMiss: ['rhp_filed_late'],
    rationale:
      'Under Sec. 32(1)–(2) (VERIFIED), an RHP omits complete quantum/price particulars, carries the same obligations as a prospectus, and MUST be filed with the ROC at least 3 days prior to opening (by 12 Oct 2027 for a 15 Oct 2027 opening). Filing on 14 Oct triggers rhp_filed_late.',
  },
  {
    id: 'ch3-7-s2-variations-highlighted',
    code: 'CH3.7.2',
    title: 'Variations Highlighted Between RHP & Final',
    subtitle: 'Identify and highlight every material variation in the final prospectus',
    companyName: 'Aarav Technologies Limited',
    offerOpenDate: '2027-11-10',
    proposedRhpFilingDate: '2027-11-05',
    expectedLatestRhpFilingDate: '2027-11-07',
    isLateFilingTrap: false,
    targetAmount: 750_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Final Prospectus Sign-Off — Post Book-Build Changes Detected',
      summary: [
        'Aarav filed its RHP on 05 Nov 2027 (5 days before the 10 Nov opening — compliant). After book-building closed, three fields shifted from the RHP text: final issue price, total issue size, and a newly disclosed tax litigation item.',
        'The team pasted the updated numbers silently into the final prospectus without highlighting them as variations. Verify and flag every variation.',
      ],
      statutoryNote:
        'Sec. 32(5) / Sec. 32(3) (VERIFY exact sub-rule): ANY variation between the RHP and the final prospectus must be explicitly highlighted as a variation in the final prospectus.',
    },
    filingTimingCheck: {
      prompt: 'Was the 05 Nov 2027 RHP filing timely for the 10 Nov 2027 opening?',
      options: [
        {
          id: 'rf2-1',
          label: 'Yes — 5 days prior meets the ≥ 3-day Sec. 32(2) minimum (latest 07 Nov 2027)',
          isCorrect: true,
          feedback: 'Correct — 5 days ≥ 3 days.',
        },
        {
          id: 'rf2-2',
          label: 'No — an RHP must always be filed at least 30 days prior to offer opening',
          isCorrect: false,
          feedback: 'Incorrect — statutory minimum is 3 days prior to opening.',
        },
      ],
    },
    variationItems: [
      {
        id: 'v2-price',
        field: 'Issue Price',
        rhpValue: '₹300 – ₹320 band',
        finalValue: '₹318 closing price',
        hasVariation: true,
      },
      {
        id: 'v2-size',
        field: 'Total Offer Size',
        rhpValue: 'Up to ₹70 Cr',
        finalValue: '₹75 Cr (updated quantum)',
        hasVariation: true,
      },
      {
        id: 'v2-litigation',
        field: 'Material Litigation Disclosure',
        rhpValue: 'Nil tax demands above ₹5 Cr',
        finalValue: 'New ₹6.4 Cr GST notice disclosed',
        hasVariation: true,
      },
      {
        id: 'v2-auditor',
        field: 'Statutory Auditor',
        rhpValue: 'Mehta & Associates, Chartered Accountants',
        finalValue: 'Mehta & Associates, Chartered Accountants',
        hasVariation: false,
      },
    ],
    fullProspectusCheck: {
      prompt: 'May Aarav silently overwrite the changed numbers in the final prospectus without flagging them?',
      options: [
        {
          id: 'rp2-1',
          label: 'No — highlight every RHP-to-final variation explicitly in the final prospectus',
          isCorrect: true,
          feedback: 'Exact Sec. 32 variation-disclosure requirement.',
        },
        {
          id: 'rp2-2',
          label: 'Yes — only numerical changes exceeding 25% of issue size need disclosure',
          isCorrect: false,
          feedback: 'Incorrect — triggers rhp_variations_not_highlighted.',
        },
      ],
    },
    documentationCheck: {
      prompt: 'How should the three variations be documented in the final prospectus?',
      options: [
        {
          id: 'rd2-1',
          label: 'Add highlighted "Variations from RHP" schedule (price, quantum, ₹6.4 Cr GST notice); file ROC/SEBI',
          isCorrect: true,
          feedback: 'Compliant variation disclosure.',
        },
        {
          id: 'rd2-2',
          label: 'Disclose post-book-build changes privately by email solely to participating anchor investors',
          isCorrect: false,
          feedback: 'Violates equal public disclosure under Sec. 32.',
        },
      ],
    },
    docDraftCriteria: DEFAULT_DOC_CRITERIA,
    modelDocSummary:
      'Variations from RHP Schedule (Sec. 32 — verify exact sub-rule): RHP filed 05 Nov 2027 (≥ 3 days prior to 10 Nov opening). Highlights (1) closing price ₹318 vs indicative band, (2) updated quantum ₹75 Cr vs ₹70 Cr, and (3) new ₹6.4 Cr GST notice added under litigation. Final prospectus filed with ROC and SEBI upon closing.',
    selectableLawIds: ['ch3-sec-32-5', 'ch3-sec-32-1', 'ch3-sec-32-2', 'ch3-sec-26-2'],
    requiredLawIds: ['ch3-sec-32-5', 'ch3-sec-32-1'],
    shadows: buildRhpShadows(),
    defectFlagsOnMiss: ['rhp_variations_not_highlighted'],
    rationale:
      'Any variation between the RHP and the final prospectus (price, quantum, or new material disclosures like litigation) MUST be highlighted as variations in the final prospectus and filed with ROC and SEBI (VERIFY exact sub-section/sub-rule formatting).',
  },
  {
    id: 'ch3-7-s3-deemed-full-trap',
    code: 'CH3.7.3',
    title: 'Deemed Full Prospectus Trap',
    subtitle: 'Reject the CFO’s claim that filing an RHP waives the final prospectus',
    companyName: 'Aarav Technologies Limited',
    offerOpenDate: '2027-12-08',
    proposedRhpFilingDate: '2027-12-04',
    expectedLatestRhpFilingDate: '2027-12-05',
    isLateFilingTrap: false,
    targetAmount: 500_000_000,
    briefing: {
      fromName: 'Rohan Desai',
      fromTitle: 'Chief Financial Officer',
      subject: 'Skip Final Prospectus — Allot Immediately After RHP Closes',
      summary: [
        'Aarav’s RHP was timely filed on 04 Dec 2027 for a 08 Dec 2027 opening (4 days prior — compliant).',
        'Now the CFO argues: "Since Sec. 32 says an RHP carries the same obligations as a prospectus, the RHP IS a full prospectus — we can allot immediately without filing a final prospectus!"',
      ],
      statutoryNote:
        'Sec. 32(1)–(4) (VERIFIED): Same obligations ≠ waiver of final prospectus. After book-building closes, a final prospectus stating closing price, total capital raised, and any omitted details MUST be filed with ROC and SEBI.',
    },
    filingTimingCheck: {
      prompt: 'Check the RHP filing date (04 Dec 2027) against the opening date (08 Dec 2027):',
      options: [
        {
          id: 'rf3-1',
          label: 'Timely — 4 days prior meets Sec. 32(2) ≥ 3-day rule (latest 05 Dec 2027)',
          isCorrect: true,
          feedback: 'Correct — 4 days ≥ 3 days.',
        },
        {
          id: 'rf3-2',
          label: 'Late — an RHP must be filed at least 7 clear days prior to offer opening',
          isCorrect: false,
          feedback: 'Incorrect — statutory rule is 3 days prior to opening.',
        },
      ],
    },
    variationItems: [
      {
        id: 'v3-price',
        field: 'Closing Price',
        rhpValue: 'Omitted (Price band only)',
        finalValue: '₹200 (Discovered via book-build)',
        hasVariation: true,
      },
      {
        id: 'v3-capital',
        field: 'Total Capital Raised',
        rhpValue: 'Indicative only',
        finalValue: '₹50 Cr (Exact total raised)',
        hasVariation: true,
      },
      {
        id: 'v3-objects',
        field: 'Core Objects of Issue',
        rhpValue: 'R&D & Plant Expansion',
        finalValue: 'R&D & Plant Expansion',
        hasVariation: false,
      },
    ],
    fullProspectusCheck: {
      prompt: 'How do you rule on the CFO’s claim that "the RHP is legally the same as a full prospectus, so no final prospectus is needed"?',
      options: [
        {
          id: 'rp3-1',
          label: 'Reject — RHP ≠ final prospectus; file full prospectus (price & quantum) with ROC & SEBI',
          isCorrect: true,
          feedback: 'Caught the deemed-full-prospectus trap under Sec. 32.',
        },
        {
          id: 'rp3-2',
          label: 'Accept — publish a press release announcing final price and skip filing final prospectus',
          isCorrect: false,
          feedback: 'Incorrect — press release cannot substitute for filing the final prospectus.',
        },
      ],
    },
    documentationCheck: {
      prompt: 'What exact details must the final prospectus supply that were missing from the RHP?',
      options: [
        {
          id: 'rd3-1',
          label: 'Total capital raised, closing price, omitted details & highlighted variations',
          isCorrect: true,
          feedback: 'Complete Sec. 32 final prospectus checklist.',
        },
        {
          id: 'rd3-2',
          label: 'Only the CFO’s dated signature cover sheet attached to the original RHP',
          isCorrect: false,
          feedback: 'Incorrect — complete pricing/quantum and variations are required.',
        },
      ],
    },
    docDraftCriteria: DEFAULT_DOC_CRITERIA,
    modelDocSummary:
      'Memo rejecting CFO waiver request: Under Sec. 32, RHP carries the same obligations/liability as a prospectus but omits closing price and complete quantum. Timely filed 04 Dec 2027 (≥ 3 days prior to 08 Dec). Aarav MUST highlight all variations and file the final prospectus stating closing price (₹200) and total capital raised (₹50 Cr) with both ROC and SEBI post-closing.',
    selectableLawIds: ['ch3-sec-32-1', 'ch3-sec-32-2', 'ch3-sec-32-5', 'ch3-sec-26-2'],
    requiredLawIds: ['ch3-sec-32-1', 'ch3-sec-32-5'],
    shadows: buildRhpShadows(),
    defectFlagsOnMiss: ['rhp_variations_not_highlighted'],
    rationale:
      'Sec. 32(3) attaches prospectus-level obligations to an RHP, NOT a waiver of the final prospectus. After pricing/book-building concludes, a final prospectus stating total capital raised, closing price, omitted details, and highlighted variations MUST be filed with ROC and SEBI.',
  },
];
