import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface AncillaryChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface AncillaryProspectusScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  eventDate: string;
  targetAmount: number;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  dematCheck: {
    prompt: string;
    options: AncillaryChoiceOption[];
  };
  advertisementCheck: {
    prompt: string;
    mandatoryItems: { id: string; label: string }[];
    options: AncillaryChoiceOption[];
  };
  abridgedCheck: {
    prompt: string;
    prospectusPrintedNo: string;
    applicationAbridgedNo: string;
    options: AncillaryChoiceOption[];
  };
  filingSequenceCheck: {
    prompt: string;
    options: AncillaryChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

const AD_MANDATORY_ITEMS = [
  { id: 'ad-objects', label: 'Objects clause summary from Memorandum (MOA)' },
  { id: 'ad-liability', label: 'Liability of members clause' },
  { id: 'ad-capital', label: 'Amount of authorised / share capital & capital structure' },
  { id: 'ad-signatories', label: 'Names of MOA signatories & number of shares subscribed' },
];

export const CH3_5_ANCILLARY_SCENARIOS: AncillaryProspectusScenario[] = [
  {
    id: 'ch3-5-s1-demat-offer',
    code: 'CH3.5.1',
    title: 'Sec. 29 — Dematerialised Public Offer',
    subtitle: 'Reject physical share certificate option in Aarav’s ₹50 Cr public offer',
    companyName: 'Aarav Technologies Limited',
    eventDate: '2027-09-05',
    targetAmount: 500_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Physical Share Certificate Option for Non-Demat Retail Buyers',
      summary: [
        'For Aarav Technologies Limited’s ₹50 Cr public offer, the merchant banker proposes printing a "Physical Certificate Opt-In" checkbox on the retail application form to capture small-town buyers who do not yet hold a demat account.',
        'Under Sec. 29(1) of the Companies Act, 2013 read with the Depositories Act, 1996, every public offer must be issued ONLY in dematerialised form.',
      ],
      statutoryNote:
        'Sec. 29 (VERIFIED): Mandatory dematerialisation for all public offers. Physical certificates are prohibited as an allotment option.',
    },
    dematCheck: {
      prompt: 'How must Aarav respond to the merchant banker’s physical certificate option?',
      options: [
        {
          id: 'dm1-1',
          label: 'Reject physical option — Sec. 29 mandates demat-only public offers (ISIN + Depository)',
          isCorrect: true,
          feedback: 'Compliant under Sec. 29 (VERIFIED).',
        },
        {
          id: 'dm1-2',
          label: 'Allow physical share certificates for small retail applications under ₹2 lakh',
          isCorrect: false,
          feedback: 'No de minimis physical-certificate exemption exists for public offers under Sec. 29.',
        },
      ],
    },
    advertisementCheck: {
      prompt: 'If Aarav publishes a newspaper IPO announcement, what must it contain (Sec. 30)?',
      mandatoryItems: AD_MANDATORY_ITEMS,
      options: [
        {
          id: 'ad1-1',
          label: 'MOA objects, liability, share capital, signatories & capital structure — ad ≠ prospectus',
          isCorrect: true,
          feedback: 'Compliant under Sec. 30(1) (VERIFY exact prescribed form).',
        },
        {
          id: 'ad1-2',
          label: 'Only brand logo, IPO open/close dates, price band, and expected listing gain highlights',
          isCorrect: false,
          feedback: 'Omits mandatory Sec. 30 MOA particulars and risks advertisement_as_prospectus flag.',
        },
      ],
    },
    abridgedCheck: {
      prompt: 'Verify the abridged prospectus pairing for application forms (Sec. 33):',
      prospectusPrintedNo: 'ATL/PROS/2027-28/001',
      applicationAbridgedNo: 'ATL/PROS/2027-28/001',
      options: [
        {
          id: 'ab1-1',
          label: 'Attach abridged prospectus matching printed no. ATL/PROS/2027-28/001 to every form',
          isCorrect: true,
          feedback: 'Exact Sec. 33 compliance.',
        },
        {
          id: 'ab1-2',
          label: 'Skip printing the abridged prospectus and display a generic QR code link instead',
          isCorrect: false,
          feedback: 'Violates Sec. 33 requirement to accompany every application form.',
        },
      ],
    },
    filingSequenceCheck: {
      prompt: 'Confirm the lawful sequence for demat offer launch:',
      options: [
        {
          id: 'fs1-1',
          label: 'ISIN/depository (Sec. 29) → File prospectus (Sec. 26) → Ad (Sec. 30) & abridged form (Sec. 33)',
          isCorrect: true,
          feedback: 'Exact statutory sequence.',
        },
        {
          id: 'fs1-2',
          label: 'Collect cheques with physical opt-in forms first → apply for depository ISIN post-allotment',
          isCorrect: false,
          feedback: 'Violates Sec. 29 and Sec. 26 filing order.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-29', 'ch3-sec-30', 'ch3-sec-33', 'ch3-sec-26-2', 'ch3-sec-42-1-2'],
    requiredLawIds: ['ch3-sec-29', 'ch3-sec-33'],
    shadows: [
      {
        id: 'sh-35s1-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Offering physical share certificates to small-town buyers will boost subscription by 20%!',
          legalPoint: 'Sec. 29 mandates dematerialised-only issue for every public offer — physical option is unlawful.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 29, Companies Act, 2013 (VERIFIED)',
          csAdvice: 'Overrule immediately. Remove the physical certificate checkbox and require a valid demat account.',
        },
      },
      {
        id: 'sh-35s1-retail',
        role: 'Retail Investor',
        name: 'Priya Singh',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'sh-35s1-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
      },
      {
        id: 'sh-35s1-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagsOnMiss: ['public_offer_not_demat'],
    rationale:
      'Under Sec. 29 (VERIFIED), every company making a public offer must issue securities strictly in dematerialised form via Depositories Act compliance. Offering physical certificates triggers the public_offer_not_demat compliance flag.',
  },
  {
    id: 'ch3-5-s2-advertisement-trap',
    code: 'CH3.5.2',
    title: 'Sec. 30 — Prospectus Advertisement Trap',
    subtitle: 'Check prescribed MOA particulars & prohibit ad from substituting for prospectus',
    companyName: 'Aarav Technologies Limited',
    eventDate: '2027-09-10',
    targetAmount: 500_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Full-Page Newspaper IPO Ad — Draft Ready for Release',
      summary: [
        'Aarav wants to publish a full-page newspaper advertisement announcing the ₹50 Cr IPO, highlighting growth projections while omitting the MOA objects, liability of members, signatories, and capital structure.',
        'The marketing team suggests skipping circulation of the full prospectus because "everybody saw the full-page newspaper ad."',
      ],
      statutoryNote:
        'Sec. 30(1) (VERIFY exact prescribed form & ICDR ads code): Advertisement MUST specify MOA objects, liability of members, share capital, signatories + subscribed shares, and capital structure — and can never substitute for the prospectus.',
    },
    dematCheck: {
      prompt: 'Confirm allotment form for the advertised IPO:',
      options: [
        {
          id: 'dm2-1',
          label: 'Demat form only (Sec. 29) — confirm depository/ISIN readiness',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'dm2-2',
          label: 'Physical or demat certificate at each individual subscriber’s choice',
          isCorrect: false,
          feedback: 'Violates Sec. 29.',
        },
      ],
    },
    advertisementCheck: {
      prompt: 'Audit the draft newspaper ad against Sec. 30(1):',
      mandatoryItems: AD_MANDATORY_ITEMS,
      options: [
        {
          id: 'ad2-1',
          label: 'Hold until MOA items are added; confirm ad cannot replace the filed prospectus',
          isCorrect: true,
          feedback: 'Compliant under Sec. 30(1).',
        },
        {
          id: 'ad2-2',
          label: 'Approve the flashy ad to replace the full prospectus and save printing costs',
          isCorrect: false,
          feedback: 'Triggers advertisement_as_prospectus compliance flag.',
        },
      ],
    },
    abridgedCheck: {
      prompt: 'Even after a valid Sec. 30 newspaper ad runs, what must accompany every application form?',
      prospectusPrintedNo: 'ATL/PROS/2027-28/002',
      applicationAbridgedNo: 'ATL/PROS/2027-28/002',
      options: [
        {
          id: 'ab2-1',
          label: 'Abridged prospectus matching printed number ATL/PROS/2027-28/002',
          isCorrect: true,
          feedback: 'Exact Sec. 33 rule.',
        },
        {
          id: 'ab2-2',
          label: 'A folded newspaper tear-sheet copy of the published IPO advertisement',
          isCorrect: false,
          feedback: 'An ad is not an abridged prospectus.',
        },
      ],
    },
    filingSequenceCheck: {
      prompt: 'When may the Sec. 30 IPO advertisement be released?',
      options: [
        {
          id: 'fs2-1',
          label: 'With Sec. 30(1) contents alongside/after ROC prospectus filing — never replacing it',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'fs2-2',
          label: 'Two weeks before drafting, signing, or filing the final prospectus with ROC',
          isCorrect: false,
          feedback: 'Premature public solicitation without filed prospectus violates Sec. 26 & Sec. 30.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-30', 'ch3-sec-26-2', 'ch3-sec-33', 'ch3-sec-29'],
    requiredLawIds: ['ch3-sec-30', 'ch3-sec-26-2'],
    shadows: [
      {
        id: 'sh-35s2-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'The newspaper ad is eye-catching — why bore readers with MOA signatories and capital structure, or circulate the actual prospectus?',
          legalPoint: 'Sec. 30(1) mandates MOA particulars in every prospectus ad, and an ad cannot substitute for the filed prospectus.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 30(1), Companies Act, 2013 (VERIFY prescribed form)',
          csAdvice: 'Overrule. Add all mandatory Sec. 30 MOA items and ensure the actual prospectus is filed and circulated.',
        },
      },
      {
        id: 'sh-35s2-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
      },
      {
        id: 'sh-35s2-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagsOnMiss: ['advertisement_as_prospectus'],
    rationale:
      'Under Sec. 30(1) (VERIFY exact prescribed form), any prospectus advertisement must include mandatory MOA details (objects, member liability, share capital, signatories & subscribed shares, capital structure) and never replaces the filed & circulated prospectus.',
  },
  {
    id: 'ch3-5-s3-abridged-prospectus',
    code: 'CH3.5.3',
    title: 'Sec. 33 — Abridged Prospectus & Matching Number',
    subtitle: 'Flag omitted or separately numbered abridged prospectus on application forms',
    companyName: 'Aarav Technologies Limited',
    eventDate: '2027-09-14',
    targetAmount: 500_000_000,
    briefing: {
      fromName: 'Priya Singh',
      fromTitle: 'Retail Investor Representative',
      subject: 'Application Forms Distributed Without Attached Abridged Prospectus',
      summary: [
        'Brokerage booths distributed 5,000 paper IPO application forms printed separately from the abridged prospectus — and bearing mismatched reference number ATL/MISC/999 instead of the filed prospectus number ATL/PROS/2027-28/003.',
        'The merchant banker insists: "Investors can just download the prospectus from the website — no need to attach the abridged version."',
      ],
      statutoryNote:
        'Sec. 33(1) (VERIFIED): No application form may be issued unless accompanied by an abridged prospectus bearing the same printed number as the prospectus.',
    },
    dematCheck: {
      prompt: 'Confirm dematerialisation compliance for the retail applications:',
      options: [
        {
          id: 'dm3-1',
          label: 'All retail allotments must be strictly dematerialised under Sec. 29',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'dm3-2',
          label: 'Allow physical share certificates if the investor requests via branch',
          isCorrect: false,
          feedback: 'Prohibited under Sec. 29.',
        },
      ],
    },
    advertisementCheck: {
      prompt: 'Ensure accompanying launch posters satisfy Sec. 30:',
      mandatoryItems: AD_MANDATORY_ITEMS,
      options: [
        {
          id: 'ad3-1',
          label: 'Posters/ads must specify Sec. 30 MOA items and refer readers to the filed prospectus',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'ad3-2',
          label: 'Website homepage banner replaces both Sec. 30 ad rules and Sec. 33 attachment',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    abridgedCheck: {
      prompt: 'Compare the filed prospectus number (ATL/PROS/2027-28/003) with the form batch (ATL/MISC/999). Your action?',
      prospectusPrintedNo: 'ATL/PROS/2027-28/003',
      applicationAbridgedNo: 'ATL/MISC/999',
      options: [
        {
          id: 'ab3-1',
          label: 'Recall batch — attach abridged prospectus matching printed no. ATL/PROS/2027-28/003',
          isCorrect: true,
          feedback: 'Exact Sec. 33 compliance.',
        },
        {
          id: 'ab3-2',
          label: 'Keep distributing detached forms since the PDF stays downloadable on the website',
          isCorrect: false,
          feedback: 'Triggers abridged_prospectus_missing compliance flag.',
        },
      ],
    },
    filingSequenceCheck: {
      prompt: 'If a retail investor requests a FULL copy of the prospectus before the subscription closes, what must Aarav do?',
      options: [
        {
          id: 'fs3-1',
          label: 'Furnish full filed prospectus before subscription list closes (Sec. 33(2))',
          isCorrect: true,
          feedback: 'Compliant under Sec. 33(2).',
        },
        {
          id: 'fs3-2',
          label: 'Refuse the request — only QIBs are entitled to inspect the full prospectus',
          isCorrect: false,
          feedback: 'Sec. 33(2) mandates providing a copy on request to any person before closing.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-33', 'ch3-sec-29', 'ch3-sec-30', 'ch3-sec-26-2'],
    requiredLawIds: ['ch3-sec-33', 'ch3-sec-26-2'],
    shadows: [
      {
        id: 'sh-35s3-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Investors can just download the prospectus from the website — no need to attach the abridged version.',
          legalPoint: 'Sec. 33(1) strictly requires the abridged prospectus to accompany every application form.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 33(1), Companies Act, 2013 (VERIFIED)',
          csAdvice: 'Overrule. Recall detached/mismatched forms and attach the abridged prospectus bearing the same printed number.',
        },
      },
      {
        id: 'sh-35s3-retail',
        role: 'Retail Investor',
        name: 'Priya Singh',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'sh-35s3-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
      },
      {
        id: 'sh-35s3-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagsOnMiss: ['abridged_prospectus_missing'],
    rationale:
      'Under Sec. 33(1) (VERIFIED), every application form for securities must be accompanied by an abridged prospectus bearing the same printed number as the filed prospectus. Website links cannot substitute for attachment, and full copies must be supplied on request before subscription closes (Sec. 33(2)).',
  },
];
