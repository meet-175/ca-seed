import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface ListingChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ListingBankScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  offerDate: string; // ISO YYYY-MM-DD
  targetAmount: number;
  subscriptionReceived: number;
  exchangesApplied: string[];
  listingPermissionGranted: boolean;
  listingPermissionDate?: string;
  separateAccountMaintained: boolean;
  applicationMoneyUtilisedBeforeAllotment: boolean;
  workingCapitalDivertedAmount: number;
  isListingRefusedScenario: boolean;
  isBankMisuseScenario: boolean;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  listingPermissionCheck: {
    prompt: string;
    options: ListingChoiceOption[];
  };
  refusalConsequencesCheck: {
    prompt: string;
    options: ListingChoiceOption[];
  };
  separateAccountCheck: {
    prompt: string;
    options: ListingChoiceOption[];
  };
  nonUtilisationCheck: {
    prompt: string;
    options: ListingChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

function buildListingShadows(
  objectorRole: string,
  objectorName: string,
  objectorSilhouette: ShadowAttendee['silhouette'],
  objectorText: string,
  objectorLegalPoint: string,
  objectorCitation: string,
  objectorCsAdvice: string
): ShadowAttendee[] {
  const isExchangeObjecting = objectorRole === 'Stock Exchange Interface';
  const isCfoObjecting = objectorRole === 'CFO';

  return [
    {
      id: 'sh-l-exchange',
      role: 'Stock Exchange Interface',
      name: 'MSE / LSE Listing Desk',
      silhouette: 'silent_observer',
      stance: isExchangeObjecting ? 'object' : 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
      ...(isExchangeObjecting
        ? {
            objection: {
              text: objectorText,
              legalPoint: objectorLegalPoint,
              isSustained: false,
              correctResponseId: 'overrule',
              citation: objectorCitation,
              csAdvice: objectorCsAdvice,
            },
          }
        : {}),
    },
    {
      id: 'sh-l-cfo',
      role: 'CFO',
      name: 'Rohan Desai',
      silhouette: 'cfo',
      stance: isCfoObjecting ? 'object' : 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
      ...(isCfoObjecting
        ? {
            objection: {
              text: objectorText,
              legalPoint: objectorLegalPoint,
              isSustained: false,
              correctResponseId: 'overrule',
              citation: objectorCitation,
              csAdvice: objectorCsAdvice,
            },
          }
        : {}),
    },
    {
      id: 'sh-l-cs',
      role: 'Company Secretary',
      name: 'Meera Nair',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
    },
    {
      id: 'sh-l-roc',
      role: 'ROC Interface',
      name: 'MCA V3 Scrutiny Desk',
      silhouette: 'tribunal_registrar',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-l-inv',
      role: 'Investor Representative',
      name: 'Priya Singh',
      silhouette: 'shareholder',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    ...(objectorRole !== 'CFO' && objectorRole !== 'Stock Exchange Interface'
      ? [
          {
            id: 'sh-l-other-objector',
            role: objectorRole,
            name: objectorName,
            silhouette: objectorSilhouette,
            stance: 'object' as const,
            countsForQuorum: false,
            canVote: false,
            ledgerSource: 'external' as const,
            objection: {
              text: objectorText,
              legalPoint: objectorLegalPoint,
              isSustained: false,
              correctResponseId: 'overrule' as const,
              citation: objectorCitation,
              csAdvice: objectorCsAdvice,
            },
          },
        ]
      : []),
  ];
}

export const CH3_11_LISTING_SCENARIOS: ListingBankScenario[] = [
  {
    id: 'ch3-11-s1-listing-permission',
    code: 'CH3.11.1',
    title: 'Prior Listing Permission & Prospectus Disclosure',
    subtitle: 'Apply to recognised stock exchange(s) and name them in the prospectus before public offer',
    companyName: 'Aarav Technologies Limited',
    offerDate: '2028-05-15',
    targetAmount: 500_000_000,
    subscriptionReceived: 510_000_000,
    exchangesApplied: ['Metropolitan Stock Exchange (MSE)', 'London Stock Exchange (LSE)'],
    listingPermissionGranted: true,
    listingPermissionDate: '2028-05-08',
    separateAccountMaintained: true,
    applicationMoneyUtilisedBeforeAllotment: false,
    workingCapitalDivertedAmount: 0,
    isListingRefusedScenario: false,
    isBankMisuseScenario: false,
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Pre-Issue Verification — Stock Exchange Application & Escrow Setup (₹50 Cr Public Offer)',
      summary: [
        'Aarav Technologies Limited plans to open its ₹50 Cr public offer on 15 May 2028. Prior in-principle applications have been lodged with MSE and LSE, with permission letters dated 08 May 2028, and a dedicated scheduled-bank escrow account has been opened to hold all application monies.',
        'Confirm that the prospectus explicitly names every recognised stock exchange applied to, check refusal contingencies under Sec. 40(2), and confirm that the separate bank account cannot be touched until allotment and Form PAS-3 filing.',
      ],
      statutoryNote:
        'Sec. 40(1) (VERIFIED): Mandatory prior application to one or more recognised stock exchanges before public offer. Sec. 40(2) & 40(3) (VERIFY bare text): Confirm exchange-naming, refusal refund consequences, and separate scheduled bank account wording.',
    },
    listingPermissionCheck: {
      prompt: 'Before opening the ₹50 Cr public offer, what does Sec. 40(1) require regarding listing permission?',
      options: [
        {
          id: 'lp1-a',
          label: 'Apply to a recognised stock exchange only after allotment closes and complete listing within 12 months of issue close',
          isCorrect: false,
          feedback: 'Violates Sec. 40(1) — application and permission must precede the public offer.',
        },
        {
          id: 'lp1-b',
          label: 'Apply to recognised stock exchange(s) before offer, obtain permission, and name them in the prospectus',
          isCorrect: true,
          feedback: 'Compliant with Sec. 40(1) (VERIFIED) and Sec. 40(2) disclosure requirement.',
        },
        {
          id: 'lp1-c',
          label: 'Promise to seek listing only if retail oversubscription exceeds 2×.',
          isCorrect: false,
          feedback: 'Insufficient — statutory prior application and prospectus disclosure are mandatory.',
        },
      ],
    },
    refusalConsequencesCheck: {
      prompt: 'Even though MSE & LSE granted permission here, what rule applies if any named exchange refuses listing permission?',
      options: [
        {
          id: 'rc1-a',
          label: 'Allot shares anyway and keep them permanently unlisted equities.',
          isCorrect: false,
          feedback: 'Prohibited — allotment cannot be completed when listing permission is refused.',
        },
        {
          id: 'rc1-b',
          label: 'No allotment allowed; refund application money within prescribed time with applicable interest',
          isCorrect: true,
          feedback: 'Correct Sec. 40(2) rule (VERIFY exact bare-text refund window & interest rate).',
        },
        {
          id: 'rc1-c',
          label: 'Convert the unapproved public offer into a bonus issue credited directly from accumulated general reserves',
          isCorrect: false,
          feedback: 'Incorrect — subscription monies must be refunded.',
        },
      ],
    },
    separateAccountCheck: {
      prompt: 'Where must all public offer application monies be deposited during the issue window?',
      options: [
        {
          id: 'sa1-a',
          label: 'Separate bank account in a scheduled bank exclusively for application monies',
          isCorrect: true,
          feedback: 'Matches Sec. 40(3) (VERIFY exact bare-text wording).',
        },
        {
          id: 'sa1-b',
          label: 'In the company’s primary cash-credit/overdraft account to reduce daily working-capital interest expense',
          isCorrect: false,
          feedback: 'Commingling application money breaches Sec. 40(3).',
        },
        {
          id: 'sa1-c',
          label: 'Promoter’s personal savings account pending bank reconciliation',
          isCorrect: false,
          feedback: 'Strictly unlawful.',
        },
      ],
    },
    nonUtilisationCheck: {
      prompt: 'When may the funds held in the separate scheduled bank account be released for company use?',
      options: [
        {
          id: 'nu1-a',
          label: 'Immediately on issue close, before Board allotment approval',
          isCorrect: false,
          feedback: 'Violates Sec. 40(3) restriction against pre-allotment utilisation.',
        },
        {
          id: 'nu1-b',
          label: 'Once half the minimum subscription is crossed on Day 1 of the book-building subscription window period',
          isCorrect: false,
          feedback: 'Strictly prohibited.',
        },
        {
          id: 'nu1-c',
          label: 'Only against valid allotment (listing permission + PAS-3), or repayment if unable to allot',
          isCorrect: true,
          feedback: 'Exact compliance with Sec. 40(3) permitted uses.',
        },
      ],
    },
    selectableLawIds: [
      'ch3-sec-40-1',
      'ch3-sec-40-2',
      'ch3-sec-40-3',
      'ch3-sec-39-1',
      'ch3-sec-39-4',
    ],
    requiredLawIds: ['ch3-sec-40-1', 'ch3-sec-40-2', 'ch3-sec-40-3'],
    shadows: buildListingShadows(
      'CFO',
      'Rohan Desai',
      'cfo',
      'Why waste printing space naming MSE and LSE in the prospectus? Investors already know we plan to list somewhere!',
      'Sec. 40(1)–(2) requires stating the exact name or names of the recognised stock exchange(s) applied to in the prospectus before opening the public offer.',
      'Sec. 40(1), Companies Act, 2013 (VERIFIED)',
      'Overrule. Verify that the prospectus explicitly names both MSE and LSE along with the prior application disclosure.'
    ),
    defectFlagsOnMiss: ['public_offer_without_listing_permission'],
    rationale:
      'Under Sec. 40(1) (VERIFIED), every company making a public offer must apply to one or more recognised stock exchanges for permission before the offer and state those exchange names in the prospectus. All monies stay locked in a separate scheduled bank account under Sec. 40(3) (VERIFY bare text) until valid allotment + PAS-3.',
  },
  {
    id: 'ch3-11-s2-listing-refused',
    code: 'CH3.11.2',
    title: 'Stock Exchange Refuses Listing Permission',
    subtitle: 'Block allotment and trigger mandatory refund with interest under Sec. 40(2)',
    companyName: 'Aarav Technologies Limited',
    offerDate: '2028-05-22',
    targetAmount: 350_000_000,
    subscriptionReceived: 360_000_000,
    exchangesApplied: ['Metropolitan Stock Exchange (MSE)', 'London Stock Exchange (LSE)'],
    listingPermissionGranted: false,
    separateAccountMaintained: true,
    applicationMoneyUtilisedBeforeAllotment: false,
    workingCapitalDivertedAmount: 0,
    isListingRefusedScenario: true,
    isBankMisuseScenario: false,
    briefing: {
      fromName: 'MSE / LSE Listing Desk',
      fromTitle: 'Stock Exchange Interface',
      subject: 'Listing Application Rejected — Permission Refused for Equity Public Offer (₹36 Cr Collected)',
      summary: [
        'Although ₹36 Cr was received in the separate scheduled bank account against the ₹35 Cr public offer, the exchange formally refused listing permission due to unresolved eligibility deficiencies.',
        'The CFO asks to proceed with allotment as an unlisted public company. Apply Sec. 40(2) (VERIFY bare text): refuse allotment, mandate full refund within the prescribed time with interest, and flag public_offer_without_listing_permission if disregarded.',
      ],
      statutoryNote:
        'Sec. 40(2) & 40(5) (VERIFY exact bare-text wording): Where listing permission is refused or not granted, allotment cannot be made and all application money must be refunded within the prescribed time with interest.',
    },
    listingPermissionCheck: {
      prompt: 'With listing permission refused by the named exchange, may Aarav complete the public offer allotment?',
      options: [
        {
          id: 'lp2-a',
          label: 'No — without listing permission from named exchange(s), allotment cannot proceed',
          isCorrect: true,
          feedback: 'Correct — avoids public_offer_without_listing_permission.',
        },
        {
          id: 'lp2-b',
          label: 'Yes — allotment is valid because ₹36 Cr collected exceeds the ₹35 Cr public offer target amount',
          isCorrect: false,
          feedback: 'Violates Sec. 40(1)–(2); oversubscription cannot cure refused listing permission.',
        },
        {
          id: 'lp2-c',
          label: 'Yes — rename the public offer a private placement post-closure',
          isCorrect: false,
          feedback: 'Strictly prohibited — violates both Sec. 40 and Sec. 42.',
        },
      ],
    },
    refusalConsequencesCheck: {
      prompt: 'Select the mandatory statutory consequence under Sec. 40(2) when listing permission is refused:',
      options: [
        {
          id: 'rc2-a',
          label: 'Retain 50% as an application fee and refund the remaining cash balance.',
          isCorrect: false,
          feedback: 'Unlawful — entire application money must be returned.',
        },
        {
          id: 'rc2-b',
          label: 'Block allotment, refund 100% within prescribed period with interest, or face Sec. 40(5) penalties',
          isCorrect: true,
          feedback: 'Exact Sec. 40(2) consequence (VERIFY bare-text refund period & interest rate).',
        },
        {
          id: 'rc2-c',
          label: 'Hold the ₹36 Cr indefinitely in escrow until the company files a fresh listing application next year',
          isCorrect: false,
          feedback: 'Violates refund mandate under Sec. 40(2)–(3).',
        },
      ],
    },
    separateAccountCheck: {
      prompt: 'How must the ₹36 Cr be safeguarded while refunds are processed?',
      options: [
        {
          id: 'sa2-a',
          label: 'Transfer funds into fixed deposits pledged as collateral for the company’s term loan facility account',
          isCorrect: false,
          feedback: 'Strictly violates Sec. 40(3).',
        },
        {
          id: 'sa2-b',
          label: 'Keep ring-fenced in the separate scheduled bank account until repaid directly to subscribers',
          isCorrect: true,
          feedback: 'Preserves Sec. 40(3)(b) repayment protection.',
        },
        {
          id: 'sa2-c',
          label: 'Sweep into promoter treasury account for refund disbursement later',
          isCorrect: false,
          feedback: 'Constitutes application_money_misused.',
        },
      ],
    },
    nonUtilisationCheck: {
      prompt: 'May the company pay IPO marketing or legal invoices out of the ₹36 Cr before refunding subscribers?',
      options: [
        {
          id: 'nu2-a',
          label: 'Yes — deduct IPO issue expenses pro rata from each investor refund',
          isCorrect: false,
          feedback: 'Prohibited — Sec. 40(3) bars utilisation for anything other than allotment adjustment or full repayment.',
        },
        {
          id: 'nu2-b',
          label: 'No — zero utilisation allowed; issue expenses come from company’s own funds, not app monies',
          isCorrect: true,
          feedback: 'Compliant with Sec. 40(3).',
        },
        {
          id: 'nu2-c',
          label: 'Yes — up to 10% may be deducted to settle invoices if signed off by the lead merchant banker team',
          isCorrect: false,
          feedback: 'Incorrect — statutory restriction cannot be waived by intermediaries.',
        },
      ],
    },
    selectableLawIds: [
      'ch3-sec-40-1',
      'ch3-sec-40-2',
      'ch3-sec-40-3',
      'ch3-sec-39-3',
      'ch3-rule-11-pas',
    ],
    requiredLawIds: ['ch3-sec-40-1', 'ch3-sec-40-2', 'ch3-sec-40-3'],
    shadows: buildListingShadows(
      'CFO',
      'Rohan Desai',
      'cfo',
      'We already collected ₹36 Cr — let’s just allot the shares as an unlisted public company and tell investors we’ll try listing again next year!',
      'Under Sec. 40(2) (VERIFY bare text), if listing permission is refused by the named exchange(s), allotment cannot lawfully proceed and application money must be refunded with interest.',
      'Sec. 40(2), Companies Act, 2013 (VERIFY)',
      'Overrule. Halt allotment, flag public_offer_without_listing_permission if attempted, and initiate full refund from the separate bank account.'
    ),
    defectFlagsOnMiss: ['public_offer_without_listing_permission'],
    rationale:
      'Refusal of listing permission halts allotment entirely. Under Sec. 40(2) (VERIFY exact bare text), full application money held in the separate scheduled bank account must be refunded within the prescribed time with interest — issue expenses cannot be deducted from subscriber funds.',
  },
  {
    id: 'ch3-11-s3-separate-bank-account',
    code: 'CH3.11.3',
    title: 'Application Money Diverted to Working Capital',
    subtitle: 'Refuse pre-allotment drawdown under Sec. 40(3) and flag application_money_misused',
    companyName: 'Aarav Technologies Limited',
    offerDate: '2028-06-02',
    targetAmount: 400_000_000,
    subscriptionReceived: 420_000_000,
    exchangesApplied: ['Metropolitan Stock Exchange (MSE)', 'London Stock Exchange (LSE)'],
    listingPermissionGranted: true,
    listingPermissionDate: '2028-05-26',
    separateAccountMaintained: false,
    applicationMoneyUtilisedBeforeAllotment: true,
    workingCapitalDivertedAmount: 65_000_000,
    isListingRefusedScenario: false,
    isBankMisuseScenario: true,
    briefing: {
      fromName: 'Priya Singh',
      fromTitle: 'Investor Representative',
      subject: 'Urgent Alert: ₹6.50 Cr Drawn From Public Offer Application Monies for Working Capital',
      summary: [
        'Although MSE and LSE granted in-principle listing permission on 26 May 2028, allotment has NOT been completed and Form PAS-3 has NOT been filed yet. The CFO instructed Treasury to sweep ₹6.50 Cr from the public offer collection pool into the operating account to clear vendor payroll and raw-material bills.',
        'Refuse this transfer under Sec. 40(3) (VERIFY bare text), enforce a separate scheduled bank account, restore the diverted ₹6.50 Cr immediately, and flag application_money_misused on the ledger.',
      ],
      statutoryNote:
        'Sec. 40(3) (VERIFY bare text): Application monies MUST remain in a separate bank account in a scheduled bank and may NOT be utilised for working capital or any purpose other than adjustment against valid allotment or repayment.',
    },
    listingPermissionCheck: {
      prompt: 'Does having in-principle listing permission authorise the CFO to spend application money before allotment + PAS-3?',
      options: [
        {
          id: 'lp3-a',
          label: 'Yes — once listing permission arrives, application money becomes unrestricted operating cash flow',
          isCorrect: false,
          feedback: 'Incorrect — listing permission satisfies Sec. 40(1), not the Sec. 40(3) fund-lock.',
        },
        {
          id: 'lp3-b',
          label: 'No — Sec. 40(1) and Sec. 40(3) fund-lock are separate; no drawdown until allotment + PAS-3',
          isCorrect: true,
          feedback: 'Correct separation of Sec. 40(1) and Sec. 40(3) gates.',
        },
        {
          id: 'lp3-c',
          label: 'Yes — draw up to 20% for urgent vendor payments pre-allotment',
          isCorrect: false,
          feedback: 'Violates Sec. 40(3); triggers application_money_misused.',
        },
      ],
    },
    refusalConsequencesCheck: {
      prompt: 'What happens if the company misuses ₹6.50 Cr and later becomes unable to allot (e.g., listing withdrawal or compliance failure)?',
      options: [
        {
          id: 'rc3-a',
          label: 'Breaches Sec. 40(3) & impairs repayment; officers face default penalties and repayment liability',
          isCorrect: true,
          feedback: 'Accurate exposure analysis under Sec. 40(3) & 40(5).',
        },
        {
          id: 'rc3-b',
          label: 'Subscribers wait until future revenues replenish the emptied escrow pool',
          isCorrect: false,
          feedback: 'Unlawful — breaches statutory refund obligation.',
        },
        {
          id: 'rc3-c',
          label: 'No default penalty applies if the CFO signs an internal IOU memo promising prompt fund restoration',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    separateAccountCheck: {
      prompt: 'What immediate corrective action is required for the ₹42 Cr collected from public subscribers?',
      options: [
        {
          id: 'sa3-a',
          label: 'Leave ₹6.50 Cr in the operating account and disclose the shortfall in the next annual report cycle',
          isCorrect: false,
          feedback: 'Does not cure the ongoing Sec. 40(3) breach.',
        },
        {
          id: 'sa3-b',
          label: 'Segregate full ₹42 Cr in a separate scheduled bank account and restore diverted ₹6.50 Cr now',
          isCorrect: true,
          feedback: 'Exact remediation under Sec. 40(3).',
        },
        {
          id: 'sa3-c',
          label: 'Use ₹35.5 Cr to repay promoter loans before creditors attach it',
          isCorrect: false,
          feedback: 'Compounds the Sec. 40(3) breach.',
        },
      ],
    },
    nonUtilisationCheck: {
      prompt: 'Which two uses ONLY are permitted for money held in the Sec. 40(3) separate bank account?',
      options: [
        {
          id: 'nu3-a',
          label: 'Daily working capital and short-term equity treasury investments today',
          isCorrect: false,
          feedback: 'Strictly barred.',
        },
        {
          id: 'nu3-b',
          label: 'Paying underwriting commission, brokerage fees, and newspaper advertisement invoices pre-allotment stage',
          isCorrect: false,
          feedback: 'Not permitted pre-allotment uses under Sec. 40(3).',
        },
        {
          id: 'nu3-c',
          label: '(a) Adjustment against allotment (listing permission + PAS-3), or (b) repayment if unable to allot',
          isCorrect: true,
          feedback: 'Exact Sec. 40(3)(a)–(b) wording (VERIFY bare text).',
        },
      ],
    },
    selectableLawIds: [
      'ch3-sec-40-3',
      'ch3-sec-40-1',
      'ch3-sec-40-2',
      'ch3-sec-39-4',
      'ch3-sec-42-3',
    ],
    requiredLawIds: ['ch3-sec-40-3', 'ch3-sec-40-1', 'ch3-sec-39-4'],
    shadows: buildListingShadows(
      'CFO',
      'Rohan Desai',
      'cfo',
      'We only borrowed ₹6.50 Cr from the IPO pool for 10 days to pay suppliers — we’ll put it back right after allotment!',
      'Sec. 40(3) (VERIFY bare text) strictly forbids using application monies for ANY purpose other than adjustment against allotment or repayment — even temporary working-capital sweeps breach the statute and trigger application_money_misused.',
      'Sec. 40(3), Companies Act, 2013 (VERIFY)',
      'Overrule. Flag application_money_misused, block further withdrawals, and immediately restore ₹6.50 Cr to the separate scheduled bank account.'
    ),
    defectFlagsOnMiss: ['application_money_misused'],
    rationale:
      'Under Sec. 40(3) (VERIFY bare text), every rupee of public-issue application money must remain locked in a separate scheduled bank account and cannot be used for working capital until valid allotment and PAS-3 filing. Premature sweep triggers application_money_misused.',
  },
];
