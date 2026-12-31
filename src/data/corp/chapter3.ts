import type {
  CompanyType,
  ComplianceFlagType,
  DraftClauseSpec,
  ExecuteFilingSpec,
  ShadowAttendee,
} from '../../types/corp/companyLedger';

// ============================================================
// PA1 — ROUTE TRIAGE TYPES & SCENARIOS (3 scenarios, 6 stages)
// ============================================================

export type TriageBucketId = 'private_company' | 'public_company' | 'invalid_route';

export interface TriageInvestorMixCard {
  id: string;
  label: string;
  securityKind: 'equity' | 'preference' | 'debenture';
  totalProposed: number;
  qibCount: number;
  esopCount: number;
  effectiveCount: number;
  expectedBucket: 'private_company' | 'invalid_route';
  rationale: string;
}

export interface TriageOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface PA1Scenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  eventDate: string;
  companyName: string;
  entityType: CompanyType;
  listed?: boolean;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    capitalNeedSummary: string;
  };
  cardsToTriage: {
    id: string;
    title: string;
    description: string;
    expectedBucket: TriageBucketId;
    explanation: string;
  }[];
  investorMixCards?: TriageInvestorMixCard[];
  routeOptions: TriageOption[];
  obstacleOptions: TriageOption[];
  selectableLawIds: string[];
  requiredLawIds: string[];
  consequenceOptions: TriageOption[];
  shadows: ShadowAttendee[];
  defectFlagOnFail?: ComplianceFlagType;
  defectFlagTitle?: string;
  defectFlagDetail?: string;
  rationale: string;
}

export const PA1_SCENARIOS: PA1Scenario[] = [
  {
    id: 'pa1-s1-aarav-expansion',
    code: 'PA1.1',
    title: 'Aarav Expansion Plan — Prospectus Demand',
    subtitle: 'Private company vs public offer prohibition (Sec. 23(2) & Sec. 2(68))',
    eventDate: '2027-04-18',
    companyName: 'Aarav Technologies Private Limited',
    entityType: 'Pvt',
    listed: false,
    briefing: {
      fromName: 'Rohan Mehta',
      fromTitle: 'Chief Financial Officer',
      subject: 'Urgent: ₹50 Crore Expansion Capital — Prospectus Draft',
      summary: [
        'Aarav Technologies Private Limited (post-Department 3: active Pvt Ltd, ₹10L authorised, 2 subscribers, 3 directors incl. 1 woman) wants ₹50 Cr to commission a second Gujarat manufacturing line.',
        'The CFO asks the Board to approve a public prospectus campaign advertised across financial portals and retail brokerage apps next quarter.',
        'As Compliance Lead / Board Member, assess whether Aarav can invite the public as currently structured and assign every proposed funding card to its proper legal bucket.',
      ],
      capitalNeedSummary: 'Target: ₹50 Cr equity raise · Current entity: Unlisted Private Limited · Articles retain Sec. 2(68) restrictions',
    },
    cardsToTriage: [
      {
        id: 'c-pub-prospectus',
        title: '₹50 Cr Public Prospectus Offer (retail portals)',
        description: 'Invite retail investors nationwide via media ads and prospectus.',
        expectedBucket: 'invalid_route',
        explanation: 'Prohibited for a private company under Sec. 23(2) read with Sec. 2(68)(iii).',
      },
      {
        id: 'c-priv-placement',
        title: 'Private Placement to 180 Identified HNIs & Funds',
        description: 'Board-identified select group, SR u/s 42(2), PAS-4 issued privately.',
        expectedBucket: 'private_company',
        explanation: 'Permitted under Sec. 23(2)(b) read with Sec. 42 & Rule 14(2) (≤200/FY).',
      },
      {
        id: 'c-rights-issue',
        title: 'Rights Issue to Existing Equity Holders',
        description: 'Proportional offer to existing members with renunciation rules.',
        expectedBucket: 'private_company',
        explanation: 'Permitted for private companies under Sec. 23(2)(a) and Sec. 62(1)(a).',
      },
      {
        id: 'c-conv-public-ipo',
        title: 'Convert to Public (Sec. 14) + Public Prospectus',
        description: 'Amend Articles via SR to remove Sec. 2(68) limits, convert, then issue prospectus.',
        expectedBucket: 'public_company',
        explanation: 'Legal route ONLY after converting into a public company under Sec. 14.',
      },
    ],
    routeOptions: [
      {
        id: 'r-opt-2',
        label: 'Proceed with a private placement letter circulated to 300 angel investors through WhatsApp groups',
        isCorrect: false,
        feedback: 'Exceeds the 200-person FY limit and violates the Sec. 42(7) ban on public distribution/advertising.',
      },
      {
        id: 'r-opt-1',
        label: 'Refuse public offer; use private placement (≤200/FY), rights issue, or Sec. 14 conversion first',
        isCorrect: true,
        feedback: 'Exact statutory route under Sec. 23(2) and Sec. 14.',
      },
      {
        id: 'r-opt-3',
        label: 'File Form PAS-3 first with ROC and advertise the prospectus publicly while keeping Private Limited status',
        isCorrect: false,
        feedback: 'PAS-3 is a post-allotment return, not permission to make a public offer as a private company.',
      },
      {
        id: 'r-opt-4',
        label: 'Approve a bonus issue under Sec. 63 to raise ₹50 Cr cash',
        isCorrect: false,
        feedback: 'Bonus shares capitalise existing reserves for current members and raise zero cash.',
      },
    ],
    obstacleOptions: [
      {
        id: 'o-opt-3',
        label: 'Rule 12 requires 30-day filing before contacting investors',
        isCorrect: false,
        feedback: 'Rule 12 governs general post-allotment PAS-3 filing, not pre-offer prohibition.',
      },
      {
        id: 'o-opt-1',
        label: 'Sec. 23(2) read with Sec. 2(68)(iii) bars private companies from any public invitation',
        isCorrect: true,
        feedback: 'Correct immediate legal obstacle blocking a prospectus without conversion.',
      },
      {
        id: 'o-opt-2',
        label: 'Mandatory listing fee on stock exchanges applies even before filing SPICe+ incorporation forms',
        isCorrect: false,
        feedback: 'Exchange listing follows conversion and ICDR compliance; incorporation is already complete.',
      },
    ],
    selectableLawIds: [
      'ch3-sec-23-2',
      'ch3-sec-14-convert',
      'ch3-sec-42-1-2',
      'ch3-sec-39-4',
      'ch3-rule-12-pas',
      'ch3-decoy-sec-63',
    ],
    requiredLawIds: ['ch3-sec-23-2', 'ch3-sec-14-convert'],
    consequenceOptions: [
      {
        id: 'c-opt-2',
        label: 'Minor clerical late fee of ₹100/day with no refund obligation or deemed public offer risk here today',
        isCorrect: false,
        feedback: 'Understates statutory exposure under Sec. 42(10)–(11) and Sec. 2(68) breach.',
      },
      {
        id: 'c-opt-1',
        label: 'Deemed public offer / Sec. 42 penalties + mandatory refund with 12% p.a. interest & flag',
        isCorrect: true,
        feedback: 'Correct statutory consequence prediction.',
      },
      {
        id: 'c-opt-3',
        label: 'Automatic listed public conversion approved by ROC desk',
        isCorrect: false,
        feedback: 'ROC does not auto-convert defaulting private companies into listed entities.',
      },
    ],
    shadows: [
      {
        id: 'sh-pa1-cfo',
        role: 'CFO',
        name: 'Rohan Mehta',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
        objection: {
          text: 'Fine, drop the word "prospectus" and call it a "private placement" to 300 high-net-worth contacts from our CRM.',
          legalPoint: 'Relabelling cannot evade the 200-person per FY limit under Sec. 42(2) and Rule 14(2).',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 42(2) & Sec. 42(11), Companies Act, 2013',
          csAdvice: 'Overrule immediately. Offering to 300 non-exempt persons breaches the 200 cap regardless of the label and triggers deemed public offer consequences.',
        },
      },
      {
        id: 'sh-pa1-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
      },
      {
        id: 'sh-pa1-promoter',
        role: 'Promoter Director',
        name: 'Vikram Aarav',
        silhouette: 'md',
        stance: 'abstain',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'sh-pa1-investor',
        role: 'Identified Investor',
        name: 'Kiran Desai (HNI)',
        silhouette: 'shareholder',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'sh-pa1-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagOnFail: 'private_company_public_offer_attempt',
    defectFlagTitle: 'Private company attempted prohibited public offer / 300-person relabel',
    defectFlagDetail:
      'Aarav Technologies Private Limited is barred from issuing a prospectus or inviting >200 non-exempt persons under Sec. 23(2), Sec. 2(68)(iii), and Sec. 42(2).',
    rationale:
      'Sec. 23(2) allows a private company to issue securities only via rights/bonus or private placement. A ₹50 Cr public offer requires prior conversion to a public company under Sec. 14. Calling a 300-person offer a "private placement" still breaches the 200-person FY cap and triggers Sec. 42(10)–(11) consequences.',
  },
  {
    id: 'pa1-s2-vindhya-public',
    code: 'PA1.2',
    title: 'Vindhya Tech Ltd — Public Company Route Test',
    subtitle: 'Public company access to both public offer and private placement (Sec. 23(1))',
    eventDate: '2027-04-22',
    companyName: 'Vindhya Tech Limited',
    entityType: 'Public',
    listed: true,
    briefing: {
      fromName: 'Ananya Rao',
      fromTitle: 'VP Corporate Finance',
      subject: 'Comparative Test Card — Public Company ₹50 Cr Capital Raise',
      summary: [
        'As a control test, consider Vindhya Tech Limited — an existing listed public company planning a ₹50 Cr raise.',
        'Classify each proposed capital-raising route correctly and distinguish investor profile and regulatory overlays between public offers and private placements.',
      ],
      capitalNeedSummary: 'Target: ₹50 Cr · Entity: Listed Public Company (Vindhya Tech Ltd) · Dual routes permitted under Sec. 23(1)',
    },
    cardsToTriage: [
      {
        id: 'v-pub-offer',
        title: 'Public Offer via Prospectus (Sec. 23(1)(a))',
        description: 'Retail + institutional book-built offer complying with SEBI ICDR.',
        expectedBucket: 'public_company',
        explanation: 'Permitted for public companies under Sec. 23(1)(a) with SEBI ICDR overlay.',
      },
      {
        id: 'v-priv-place',
        title: 'Private Placement to 80 Institutional Investors',
        description: 'Select identified investors with SR u/s 42(2), PAS-4/PAS-5/PAS-3.',
        expectedBucket: 'public_company',
        explanation: 'Sec. 23(1)(b) explicitly allows public companies to use private placement under Sec. 42.',
      },
      {
        id: 'v-unreg-350',
        title: 'Unregistered "Private Placement" to 350 Retail Individuals',
        description: 'No prospectus, no QIB/ESOP exemptions, circulated publicly.',
        expectedBucket: 'invalid_route',
        explanation: 'Invalid even for a public company — breaches the 200-person cap and Sec. 42(7).',
      },
    ],
    routeOptions: [
      {
        id: 'vr-2',
        label: 'Only a public offer via prospectus is available; public companies cannot use Sec. 42 private placement',
        isCorrect: false,
        feedback: 'Incorrect — Sec. 23(1)(b) permits public companies to raise funds via private placement.',
      },
      {
        id: 'vr-1',
        label: 'Both public offer (Sec. 23(1)(a)) & Sec. 42 placement (Sec. 23(1)(b)) apply; add ICDR overlay',
        isCorrect: true,
        feedback: 'Correct reading of Sec. 23(1) for a public company.',
      },
      {
        id: 'vr-3',
        label: 'Convert back to Private Limited first to unlock private placement',
        isCorrect: false,
        feedback: 'Public companies already have access to private placement under Sec. 23(1)(b).',
      },
    ],
    obstacleOptions: [
      {
        id: 'vo-2',
        label: 'Sec. 23(2) bars listed public companies from approaching retail investors directly online',
        isCorrect: false,
        feedback: 'Sec. 23(2) applies to private companies, not public companies.',
      },
      {
        id: 'vo-1',
        label: 'Listed public raises trigger SEBI (ICDR) alongside Companies Act Chapter III',
        isCorrect: true,
        feedback: 'Correct — listed issuers must satisfy both Companies Act and SEBI ICDR rules.',
      },
      {
        id: 'vo-3',
        label: 'Act forbids preference shares via Sec. 42 placement.',
        isCorrect: false,
        feedback: 'Preference shares may be privately placed subject to Sec. 42 and Sec. 55.',
      },
    ],
    selectableLawIds: [
      'ch3-sec-23-1',
      'ch3-sec-42-1-2',
      'ch3-decoy-sebi-icdr',
      'ch3-sec-23-2',
      'ch3-decoy-pas6',
      'ch3-decoy-sec-68',
    ],
    requiredLawIds: ['ch3-sec-23-1', 'ch3-sec-42-1-2', 'ch3-decoy-sebi-icdr'],
    consequenceOptions: [
      {
        id: 'vc-1',
        label: 'Public solicitation without prospectus triggers deemed public offer & SEBI action',
        isCorrect: true,
        feedback: 'Accurate assessment for a listed public issuer.',
      },
      {
        id: 'vc-2',
        label: 'Public companies face zero ceiling on unregistered private placement offers',
        isCorrect: false,
        feedback: 'The 200-person FY cap applies equally to public companies using Sec. 42.',
      },
    ],
    shadows: [
      {
        id: 'sh-pa1s2-cfo',
        role: 'VP Finance',
        name: 'Ananya Rao',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'external',
        objection: {
          text: 'Since Vindhya is already a public company, we can skip a prospectus and privately invite 350 retail buyers under Sec. 42.',
          legalPoint: 'Sec. 42 200-person FY cap applies to public companies too (excl. QIBs & ESOPs).',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 23(1)(b) & Sec. 42(2), Companies Act, 2013',
          csAdvice: 'Overrule. Public status unlocks prospectus offers, NOT an unlimited private placement exemption.',
        },
      },
      {
        id: 'sh-pa1s2-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
      },
      {
        id: 'sh-pa1s2-roc',
        role: 'ROC / SEBI Desk',
        name: 'Market Surveillance',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    rationale:
      'Under Sec. 23(1), a public company has three modes: public offer via prospectus, private placement (still subject to Sec. 42 limits), and rights/bonus issues. Listed status additionally attracts SEBI (ICDR) Regulations, 2018.',
  },
  {
    id: 'pa1-s3-investor-cap-mix',
    code: 'PA1.3',
    title: 'Rule 14(2) Investor-Count Card — 200 Cap & Exclusions',
    subtitle: 'Per kind of security calculation with QIB and ESOP exclusions',
    eventDate: '2027-04-28',
    companyName: 'Aarav Technologies Private Limited',
    entityType: 'Pvt',
    listed: false,
    briefing: {
      fromName: 'Rohan Mehta',
      fromTitle: 'Chief Financial Officer',
      subject: 'Proposed Investor Pools for FY 2027-28 — Count Verification',
      summary: [
        'Three investor mix proposals sit on the Board table for Aarav Technologies Private Limited.',
        'Under Rule 14(2) PAS Rules, apply the 200-person aggregate limit per financial year separately for EACH kind of security, excluding Qualified Institutional Buyers (QIBs) and employees under an ESOP scheme u/s 62(1)(b).',
        'Assign every investor-mix card to either Private Company (Permitted) or Invalid Route (Breached).',
      ],
      capitalNeedSummary: 'Rule 14(2) Formula: Effective Count = Total Proposed − QIBs − ESOPs ≤ 200 per kind of security per FY',
    },
    cardsToTriage: [
      {
        id: 'mix-card-1',
        title: '180 Equity + 30 Preference (0 QIB / 0 ESOP)',
        description: 'Combined total is 210 across two distinct kinds of securities.',
        expectedBucket: 'private_company',
        explanation: 'Permitted! Rule 14(2) applies the 200 cap separately per kind (180 ≤ 200 equity; 30 ≤ 200 preference).',
      },
      {
        id: 'mix-card-2',
        title: '210 Equity incl. 15 QIBs & 20 ESOPs',
        description: 'Gross list shows 210 names before statutory exclusions.',
        expectedBucket: 'private_company',
        explanation: 'Permitted! Effective count = 210 − 15 − 20 = 175 ≤ 200.',
      },
      {
        id: 'mix-card-3',
        title: '215 Equity (0 QIBs, 0 ESOPs)',
        description: '215 identified HNI individuals in one financial year.',
        expectedBucket: 'invalid_route',
        explanation: 'Breached! 215 > 200 with zero statutory exclusions — deemed public offer breach.',
      },
    ],
    investorMixCards: [
      {
        id: 'mix-card-1',
        label: '180 Equity + 30 Preference',
        securityKind: 'equity',
        totalProposed: 180,
        qibCount: 0,
        esopCount: 0,
        effectiveCount: 180,
        expectedBucket: 'private_company',
        rationale: 'Separate per kind of security: 180 equity ≤ 200 and 30 preference ≤ 200.',
      },
      {
        id: 'mix-card-2',
        label: '210 Equity (15 QIBs, 20 ESOPs)',
        securityKind: 'equity',
        totalProposed: 210,
        qibCount: 15,
        esopCount: 20,
        effectiveCount: 175,
        expectedBucket: 'private_company',
        rationale: '210 − 15 (QIB) − 20 (ESOP) = 175 ≤ 200.',
      },
      {
        id: 'mix-card-3',
        label: '215 Equity (0 QIBs, 0 ESOPs)',
        securityKind: 'equity',
        totalProposed: 215,
        qibCount: 0,
        esopCount: 0,
        effectiveCount: 215,
        expectedBucket: 'invalid_route',
        rationale: '215 > 200 with no QIB or ESOP exclusions.',
      },
    ],
    routeOptions: [
      {
        id: 'mr-2',
        label: 'Only Card 1 breaches (180 + 30 = 210 across all securities).',
        isCorrect: false,
        feedback: 'Rule 14(2) computes the 200 limit separately for each kind of security.',
      },
      {
        id: 'mr-3',
        label: 'Both Card 2 (210) and Card 3 (215) breach because exclusions apply only to public companies',
        isCorrect: false,
        feedback: 'QIB and ESOP exclusions apply under Rule 14(2) for private placement generally.',
      },
      {
        id: 'mr-1',
        label: 'Cards 1 & 2 pass (180/30 per kind; 175 net QIB/ESOP); Card 3 (215) breaches cap',
        isCorrect: true,
        feedback: 'Exact application of Rule 14(2) calculation.',
      },
    ],
    obstacleOptions: [
      {
        id: 'mo-1',
        label: 'Counting gross invitees without QIB/ESOP exclusions or combining kinds causes mis-triage',
        isCorrect: true,
        feedback: 'Correct analytical trap identified.',
      },
      {
        id: 'mo-2',
        label: 'Sec. 39 minimum subscription blocks Card 2 before any QIB exclusion is applied',
        isCorrect: false,
        feedback: 'Sec. 39 minimum subscription applies to public offers, not private placements.',
      },
    ],
    selectableLawIds: [
      'ch3-rule-14-2',
      'ch3-sec-42-1-2',
      'ch3-sec-42-10',
      'ch3-decoy-sec-62-1a',
      'ch3-sec-39-4',
    ],
    requiredLawIds: ['ch3-rule-14-2', 'ch3-sec-42-1-2'],
    consequenceOptions: [
      {
        id: 'mc-1',
        label: 'Card 3 (215 non-exempt) breaches Sec. 42(2) — deemed public offer & refund',
        isCorrect: true,
        feedback: 'Correct consequence assessment.',
      },
      {
        id: 'mc-2',
        label: 'Exceeding 200 by 15 investors is waived automatically upon filing PAS-5',
        isCorrect: false,
        feedback: 'PAS-5 documents compliance; it cannot cure a breach of the 200-person cap.',
      },
    ],
    shadows: [
      {
        id: 'sh-pa1s3-cfo',
        role: 'CFO',
        name: 'Rohan Mehta',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
        objection: {
          text: 'Only 215 equity investors — 15 over 200 is a rounding error. Can we split it into two PAS-4 tranches in June and October?',
          legalPoint: 'The 200 limit is aggregate per financial year — splitting tranches cannot bypass it.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 42(2) & Rule 14(2), PAS Rules, 2014',
          csAdvice: 'Overrule. The 200 cap aggregates all offers of that kind of security within the same FY (note: verify current Rule 14(2) text before final lock).',
        },
      },
      {
        id: 'sh-pa1s3-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
      },
      {
        id: 'sh-pa1s3-inv',
        role: 'Identified Investor',
        name: 'Suresh Iyer (HNI)',
        silhouette: 'shareholder',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagOnFail: 'private_placement_200_breach',
    defectFlagTitle: 'Private placement 200-person FY cap breached (Rule 14(2))',
    defectFlagDetail:
      'Permitted an offer to 215 non-exempt equity investors in one financial year without QIB/ESOP exclusions.',
    rationale:
      'Rule 14(2) measures the 200-person cap separately for each kind of security per FY, excluding QIBs and employees under an ESOP scheme. Tranching within the same FY does not reset the cap.',
  },
];

// ============================================================
// PA2 — PRIVATE PLACEMENT EXECUTION (4 scenarios, 7 stages)
// ============================================================

export interface PA2Scenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  entityType: CompanyType;
  listed?: boolean;
  eventDate: string;
  srDate: string;
  applicationReceivedDate: string;
  allotmentDate?: string;
  targetAmount: number;
  investorCount: number;
  qibExcludedCount?: number;
  esopExcludedCount?: number;
  hasInstalmentDefect?: boolean;
  hasFreshOfferDefect?: boolean;
  hasSeparateAccountMisuse?: boolean;
  hasLateAllotment60d?: boolean;
  isUnnumberedPas4?: boolean;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    ledgerContext: string;
  };
  investorList: {
    id: string;
    name: string;
    category: 'HNI' | 'QIB' | 'ESOP' | 'Unidentified';
    amountInr: number;
    identifiedByBoard: boolean;
    paymentMode: 'NEFT/RTGS' | 'Cheque' | 'Cash';
  }[];
  srCheck: {
    prompt: string;
    mgt14ExpectedDays: number;
    requiredResolutionType: 'Special' | 'Board' | 'Ordinary';
    options: TriageOption[];
  };
  documentSpec: DraftClauseSpec;
  pas5Checklist: {
    id: string;
    label: string;
    compliantByDefault: boolean;
    issueNote: string;
  }[];
  gateCheck: {
    prompt: string;
    allotmentExpectedDays: number;
    refundExpectedDaysAfter60: number;
    refundInterestPct: number;
    options: TriageOption[];
  };
  filingSpec: ExecuteFilingSpec;
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagOnMiss?: ComplianceFlagType;
  defectFlagTitle?: string;
  defectFlagDetail?: string;
  sharesAddedOnS1?: {
    className: string;
    addedShares: number;
    faceValue: number;
  };
  rationale: string;
}

export const PA2_SCENARIOS: PA2Scenario[] = [
  {
    id: 'pa2-s1-aarav-3cr',
    code: 'PA2.1',
    title: 'Aarav Private Placement — ₹3 Cr from 12 HNIs',
    subtitle: 'Full Sec. 42 & Rule 14 execution: SR, MGT-14, PAS-4/PAS-5, bank lock, 60d allotment, 15d PAS-3',
    companyName: 'Aarav Technologies Private Limited',
    entityType: 'Pvt',
    listed: false,
    eventDate: '2027-05-01',
    srDate: '2027-05-01',
    applicationReceivedDate: '2027-05-18',
    allotmentDate: '2027-06-10',
    targetAmount: 30_000_000,
    investorCount: 12,
    qibExcludedCount: 0,
    esopExcludedCount: 0,
    briefing: {
      fromName: 'Rohan Mehta',
      fromTitle: 'Chief Financial Officer',
      subject: 'Execute ₹3 Cr Private Placement — 12 Identified HNIs',
      summary: [
        'Aarav Technologies Private Limited proposes raising ₹3 Cr (3,00,000 equity shares at ₹100 incl. premium / ₹10 face value) from 12 Board-identified HNI investors (no QIBs, no ESOPs).',
        'Prior Dept 2 allotment and PAS-3 are completed and closed, so no fresh-offer barrier blocks this placement.',
        'Walk through every statutory gate: investor verification, SR + MGT-14 (30 days), typed PAS-4 / SR / explanatory statement draft, PAS-5 register, separate scheduled bank account lock, 60-day allotment deadline, and PAS-3 filing within 15 days of allotment.',
      ],
      ledgerContext: 'Post-D3 Aarav ledger · Prior private placement allotment closed · Fresh offer gate clear once verified',
    },
    investorList: [
      { id: 'inv-1', name: 'Kiran Desai (HNI)', category: 'HNI', amountInr: 2_500_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
      { id: 'inv-2', name: 'Asha Patel (HNI)', category: 'HNI', amountInr: 2_500_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
      { id: 'inv-3', name: 'Rajan Kapoor (HNI)', category: 'HNI', amountInr: 2_500_000, identifiedByBoard: true, paymentMode: 'Cheque' },
      { id: 'inv-4', name: '9 Additional Identified HNIs (₹25L each)', category: 'HNI', amountInr: 22_500_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
    ],
    srCheck: {
      prompt: 'Which member approval and ROC filing sequence is mandatory before circulating PAS-4?',
      mgt14ExpectedDays: 30,
      requiredResolutionType: 'Special',
      options: [
        {
          id: 'sr-2',
          label: 'Board Resolution alone suffices because Aarav Technologies is a private company',
          isCorrect: false,
          feedback: 'Sec. 42(2) and Rule 14(1) require a prior Special Resolution — private status does not exempt it.',
        },
        {
          id: 'sr-1',
          label: 'Prior SR (Sec. 42(2)) + explanatory note; file MGT-14 (30d) before PAS-4',
          isCorrect: true,
          feedback: 'Correct — SR filed in MGT-14 within 30 days u/s 117 precedes PAS-4 dispatch.',
        },
        {
          id: 'sr-3',
          label: 'Circulate PAS-4 now and ratify via OR at the next AGM.',
          isCorrect: false,
          feedback: 'Post-facto Ordinary Resolution violates Rule 14(1) & Rule 14(8).',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Key Clauses: PAS-4 Offer Letter, Special Resolution & Explanatory Statement',
      instructions:
        'Draft the operative compliance clauses for Aarav’s ₹3 Cr private placement (12 identified HNIs). Address serial numbering, specific addressee, banking-channel payment into a separate scheduled bank account, basis of pricing / valuation report, and the 60-day allotment & 15-day PAS-3 timeline. Evaluated strictly at Review (blind drafting).',
      placeholder:
        'RESOLVED THAT pursuant to Section 42 and Rule 14 of PAS Rules, 2014... [Cover: serial number & named addressee, no cash/separate scheduled bank account, registered valuer price justification, 60-day allotment / 15-day refund with 12% interest, and PAS-3 within 15 days]',
      suggestedMinWords: 60,
      criteria: [
        {
          id: 'c-pas4-serial',
          label: 'PAS-4 serially numbered & addressed only to the identified offeree (non-renounceable)',
          keywords: ['serial', 'numbered', 'identified', 'addressed', 'non-renounceable'],
          weight: 5,
          feedbackHint: 'Specify that PAS-4 is serially numbered and addressed personally to each of the 12 identified HNIs.',
        },
        {
          id: 'c-bank-lock',
          label: 'Separate scheduled bank account & non-cash banking channel (no utilisation pre-PAS-3)',
          keywords: ['separate bank', 'scheduled bank', 'cheque', 'rtgs', 'neft', 'banking channel', 'no cash', 'utilisation', 'utilization'],
          weight: 5,
          feedbackHint: 'Require payment via banking channel (no cash) held in a separate scheduled bank account until PAS-3 filing.',
        },
        {
          id: 'c-sr-val',
          label: 'Special Resolution, explanatory statement & registered valuer / basis of price',
          keywords: ['special resolution', 'explanatory statement', 'valuer', 'valuation', 'price', 'mgt-14'],
          weight: 5,
          feedbackHint: 'Cite prior Special Resolution (MGT-14), explanatory statement particulars, and registered valuer pricing basis.',
        },
        {
          id: 'c-60-15',
          label: '60-day allotment, 15-day refund (12% p.a. interest) & 15-day PAS-3',
          keywords: ['60 days', '60-day', '15 days', '15-day', 'refund', '12%', 'pas-3'],
          weight: 5,
          feedbackHint: 'Include 60-day allotment deadline, 15-day refund with 12% p.a. interest, and 15-day PAS-3 filing.',
        },
      ],
      modelAnswer:
        'Form PAS-4 (Serial No. ATPL/PP/2027-28/01–12) is addressed exclusively to the 12 Board-identified HNI offerees; no other person may apply or renounce. Pursuant to Special Resolution passed u/s 42(2) and filed in Form MGT-14 within 30 days, the explanatory statement discloses offer particulars, allotment timeframe, and pricing basis backed by a Registered Valuer report (Rule 13 SCD / Sec. 62(1)(c)). Application monies shall be received solely via banking channel (NEFT/RTGS/cheque, no cash) into a dedicated separate account in a scheduled bank and shall not be utilised until Form PAS-3 is filed. Securities shall be allotted within 60 days of receipt (else refunded within 15 days, failing which 12% p.a. interest applies), and Form PAS-3 shall be filed within 15 days of allotment.',
    },
    pas5Checklist: [
      { id: 'p5-1', label: 'PAS-5 master record lists all 12 identified offerees & PAN/address', compliantByDefault: true, issueNote: 'Mandatory under Rule 14(4)/(5).' },
      { id: 'p5-2', label: 'Unique PAS-4 serial number recorded against each addressee', compliantByDefault: true, issueNote: 'Prevents unauthorised transfer or public circulation.' },
      { id: 'p5-3', label: 'Dispatch date within 30 days of Board recording names', compliantByDefault: true, issueNote: 'Check exact date against Board minutes.' },
    ],
    gateCheck: {
      prompt: 'Before opening the separate bank account and allotting shares, verify the statutory gate:',
      allotmentExpectedDays: 60,
      refundExpectedDaysAfter60: 15,
      refundInterestPct: 12,
      options: [
        {
          id: 'g-2',
          label: 'Use the regular operating current account and launch a second offer next week before allotment closes',
          isCorrect: false,
          feedback: 'Violates both Sec. 42(3) separate bank account lock and Sec. 42(4) no-fresh-offer gate.',
        },
        {
          id: 'g-1',
          label: 'Separate scheduled bank account; prior allotment closed; allot within 60 days',
          isCorrect: true,
          feedback: 'Exact compliance across Sec. 42(3), (4), and (6).',
        },
        {
          id: 'g-3',
          label: 'Accept 25% cash instalments; allot within 90 days',
          isCorrect: false,
          feedback: 'No cash allowed under Sec. 42(3); allotment window is strictly 60 days, not 90.',
        },
      ],
    },
    filingSpec: {
      mode: 'filing',
      title: 'File Post-Allotment Return (PAS-3) & Verify SR Filing (MGT-14)',
      instructions: 'Select the mandatory ROC forms for this private placement and calculate the exact PAS-3 due date from the allotment date (10 June 2027).',
      eventLabel: 'Date of Allotment',
      eventDate: '2027-06-10',
      formOptions: [
        { code: 'PAS-3', label: 'Return of Allotment — Private Placement (15 days u/s 42(8))' },
        { code: 'MGT-14', label: 'Filing of Special Resolution with ROC (30 days u/s 117)' },
        { code: 'PAS-6', label: 'Half-Yearly Demat Share Capital Audit (Rule 9A)', isTrap: true, trapReason: 'Applies to unlisted public companies, not private companies.' },
        { code: 'SH-11', label: 'Return of Buy-Back (Rule 17)', isTrap: true, trapReason: 'SH-11 is for buy-back completion, not fresh allotment.' },
      ],
      expectedForms: ['PAS-3', 'MGT-14'],
      forbiddenForms: ['PAS-6', 'SH-11'],
      expectedDaysFromEvent: 15,
      deadlineExplanation: 'Sec. 42(8) tightened PAS-3 for private placements to 15 days from allotment (10 Jun 2027 → 25 Jun 2027). MGT-14 is due 30 days from SR (01 May 2027 → 31 May 2027).',
    },
    selectableLawIds: [
      'ch3-sec-42-1-2',
      'ch3-sec-42-3',
      'ch3-sec-42-6',
      'ch3-sec-42-8',
      'ch3-rule-14-1',
      'ch3-rule-14-4-pas4',
      'ch3-rule-14-5-pas5',
      'ch3-form-mgt14',
      'ch3-rule-12-pas',
      'ch3-decoy-pas6',
    ],
    requiredLawIds: ['ch3-sec-42-1-2', 'ch3-sec-42-8', 'ch3-rule-14-1'],
    shadows: [
      { id: 'sh-pa2s1-cfo', role: 'CFO', name: 'Rohan Mehta', silhouette: 'cfo', stance: 'support', countsForQuorum: true, canVote: true, ledgerSource: 'kmp' },
      { id: 'sh-pa2s1-cs', role: 'Company Secretary', name: 'Meera Nair', silhouette: 'cs', stance: 'support', countsForQuorum: true, canVote: true, ledgerSource: 'kmp' },
      { id: 'sh-pa2s1-aud', role: 'Statutory Auditor (Invitee)', name: 'Engagement Partner Devika Sen', silhouette: 'auditor', stance: 'abstain', countsForQuorum: false, canVote: false, ledgerSource: 'auditor' },
      { id: 'sh-pa2s1-inv', role: 'Identified Investor', name: 'Kiran Desai (HNI)', silhouette: 'shareholder', stance: 'support', countsForQuorum: false, canVote: false, ledgerSource: 'external' },
      { id: 'sh-pa2s1-roc', role: 'ROC Interface', name: 'MCA V3 Portal', silhouette: 'silent_observer', stance: 'abstain', countsForQuorum: false, canVote: false, ledgerSource: 'external' },
    ],
    defectFlagOnMiss: 'private_placement_no_sr',
    defectFlagTitle: 'Private placement SR / PAS-4 / PAS-3 compliance defect',
    defectFlagDetail: 'One or more mandatory Sec. 42 execution gates (SR/MGT-14, PAS-4, separate bank account, or 15-day PAS-3) were missed.',
    sharesAddedOnS1: { className: 'Equity Shares (Private Placement — PA2.1)', addedShares: 300_000, faceValue: 10 },
    rationale:
      'Complete Sec. 42 execution requires: (1) identified investors ≤200/FY; (2) prior SR + explanatory statement filed in MGT-14 (30 days); (3) serially numbered PAS-4 & PAS-5 record; (4) separate scheduled bank account (no cash, no utilisation pre-PAS-3); (5) allotment within 60 days (else 15d refund + 12% p.a. interest); and (6) PAS-3 within 15 days of allotment.',
  },
  {
    id: 'pa2-s2-vindhya-public-pp',
    code: 'PA2.2',
    title: 'Public Company Private Placement — Vindhya Tech Ltd',
    subtitle: 'Sec. 42 applies to public companies too (with SEBI ICDR overlay if listed)',
    companyName: 'Vindhya Tech Limited',
    entityType: 'Public',
    listed: true,
    eventDate: '2027-05-10',
    srDate: '2027-05-10',
    applicationReceivedDate: '2027-05-25',
    allotmentDate: '2027-06-20',
    targetAmount: 80_000_000,
    investorCount: 45,
    qibExcludedCount: 10,
    esopExcludedCount: 0,
    briefing: {
      fromName: 'Ananya Rao',
      fromTitle: 'VP Corporate Finance',
      subject: 'Execute ₹8 Cr Private Placement by Listed Public Company',
      summary: [
        'Vindhya Tech Limited (listed public company) is placing ₹8 Cr with 45 identified investors (including 10 QIBs, so effective cap count is 35).',
        'A director argues that Sec. 42 applies only to private companies and that a listed public company follows SEBI rules exclusively.',
        'Execute the Sec. 42 workflow and layer the SEBI (ICDR) Regulations overlay.',
      ],
      ledgerContext: 'Vindhya Tech Ltd control scenario · Public & Listed · 35 non-QIB investors (≤200)',
    },
    investorList: [
      { id: 'v-inv-1', name: '10 Qualified Institutional Buyers (QIBs)', category: 'QIB', amountInr: 40_000_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
      { id: 'v-inv-2', name: '35 Identified Strategic / HNI Investors', category: 'HNI', amountInr: 40_000_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
    ],
    srCheck: {
      prompt: 'Does a listed public company still need a Special Resolution under Sec. 42(2) and MGT-14 filing?',
      mgt14ExpectedDays: 30,
      requiredResolutionType: 'Special',
      options: [
        {
          id: 'vsr-2',
          label: 'No — SEBI ICDR completely displaces Sec. 42(2) and MGT-14 for public companies',
          isCorrect: false,
          feedback: 'Both Companies Act Sec. 42 and SEBI ICDR apply concurrently to listed issuers.',
        },
        {
          id: 'vsr-1',
          label: 'Yes — Sec. 42 SR, MGT-14 (30d), PAS-4/5/3 & SEBI (ICDR) all apply together',
          isCorrect: true,
          feedback: 'Correct dual-compliance framework.',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Public-Company Private Placement Compliance Note (SR + PAS-4 + ICDR Overlay)',
      instructions:
        'Draft the Board/CS compliance clause confirming that Sec. 42 applies to public companies, excluding the 10 QIBs from the 200 cap, addressing PAS-4/PAS-5, and flagging the SEBI (ICDR) overlay.',
      placeholder:
        'Compliance Note for Vindhya Tech Limited: Pursuant to Sec. 23(1)(b) and Sec. 42... [State QIB exclusion, SR/MGT-14, PAS-4/PAS-5/PAS-3, separate bank account, SEBI ICDR overlay]',
      suggestedMinWords: 50,
      criteria: [
        {
          id: 'v-c-both',
          label: 'Sec. 42 applies to public companies (Sec. 23(1)(b))',
          keywords: ['public company', '23(1)(b)', 'section 42', 'sec. 42', 'sec 42'],
          weight: 5,
          feedbackHint: 'Confirm that public companies using private placement remain governed by Sec. 42.',
        },
        {
          id: 'v-c-qib',
          label: 'QIB exclusion yields 35 effective count (≤200)',
          keywords: ['qib', '35', '200', 'exclude', 'excluding'],
          weight: 5,
          feedbackHint: 'Show 45 − 10 QIBs = 35 effective offerees under Rule 14(2).',
        },
        {
          id: 'v-c-icdr',
          label: 'SEBI (ICDR) Regulations overlay cited for listed entity',
          keywords: ['sebi', 'icdr', 'listed'],
          weight: 5,
          feedbackHint: 'Flag that listed status requires parallel SEBI (ICDR) compliance.',
        },
        {
          id: 'v-c-pas',
          label: 'PAS-4 / PAS-5 / separate bank account / 15-day PAS-3',
          keywords: ['pas-4', 'pas-5', 'pas-3', '15 day', 'separate'],
          weight: 5,
          feedbackHint: 'Confirm PAS-4, PAS-5, separate scheduled bank account, and 15-day PAS-3.',
        },
      ],
      modelAnswer:
        'Under Sec. 23(1)(b), Vindhya Tech Limited (listed public company) must comply fully with Sec. 42 and Rule 14 alongside SEBI (ICDR) Regulations, 2018. Excluding 10 QIBs leaves 35 non-exempt investors against the 200 FY cap. Prior SR + MGT-14 (30 days), serially numbered PAS-4, PAS-5 record, separate scheduled bank account, and PAS-3 within 15 days of allotment are mandatory.',
    },
    pas5Checklist: [
      { id: 'vp5-1', label: 'Separate QIB classification noted in PAS-5 register', compliantByDefault: true, issueNote: 'Documents Rule 14(2) exclusion audit trail.' },
      { id: 'vp5-2', label: 'SEBI ICDR pricing & lock-in disclosures cross-referenced', compliantByDefault: true, issueNote: 'Listed issuer overlay.' },
    ],
    gateCheck: {
      prompt: 'Verify the effective investor count and statutory gate for Vindhya Tech Ltd:',
      allotmentExpectedDays: 60,
      refundExpectedDaysAfter60: 15,
      refundInterestPct: 12,
      options: [
        {
          id: 'vg-1',
          label: 'Effective count 35 (45 − 10 QIBs ≤ 200); lock funds in separate bank until PAS-3',
          isCorrect: true,
          feedback: 'Correct count and fund-lock rule.',
        },
        {
          id: 'vg-2',
          label: 'QIBs count double toward the 200 limit; SEBI waives the separate bank account rule',
          isCorrect: false,
          feedback: 'QIBs are excluded from the 200 count, and the separate bank account rule is never waived.',
        },
      ],
    },
    filingSpec: {
      mode: 'filing',
      title: 'File PAS-3 & MGT-14 for Vindhya Tech Ltd',
      instructions: 'Allotment completed on 20 June 2027. Select required forms and compute the exact PAS-3 due date.',
      eventLabel: 'Date of Allotment',
      eventDate: '2027-06-20',
      formOptions: [
        { code: 'PAS-3', label: 'Return of Allotment — Private Placement (15 days)' },
        { code: 'MGT-14', label: 'Special Resolution Filing (30 days)' },
        { code: 'PAS-6', label: 'Half-Yearly Demat Report (Rule 9A — separate obligation)', isTrap: true, trapReason: 'Not the allotment return for private placement.' },
      ],
      expectedForms: ['PAS-3', 'MGT-14'],
      forbiddenForms: ['PAS-6'],
      expectedDaysFromEvent: 15,
      deadlineExplanation: 'Sec. 42(8) prescribes 15 days from allotment (20 Jun 2027 → 05 Jul 2027).',
    },
    selectableLawIds: ['ch3-sec-23-1', 'ch3-sec-42-1-2', 'ch3-sec-42-8', 'ch3-decoy-sebi-icdr', 'ch3-rule-14-2', 'ch3-rule-14-2-iv'],
    requiredLawIds: ['ch3-sec-23-1', 'ch3-sec-42-1-2', 'ch3-decoy-sebi-icdr'],
    shadows: [
      {
        id: 'sh-pa2s2-dir',
        role: 'Director',
        name: 'Ananya Rao',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'external',
        objection: {
          text: 'Sec. 42 is just for private companies — listed public companies don’t need PAS-4 or a separate bank account.',
          legalPoint: 'Sec. 23(1)(b) subjects public companies to Sec. 42 in full.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 23(1)(b) & Sec. 42, Companies Act, 2013',
          csAdvice: 'Overrule. Both Companies Act Sec. 42 and SEBI ICDR apply.',
        },
      },
      { id: 'sh-pa2s2-cs', role: 'Company Secretary', name: 'Meera Nair', silhouette: 'cs', stance: 'support', countsForQuorum: true, canVote: true, ledgerSource: 'kmp' },
    ],
    rationale:
      'Public companies also use Sec. 42 private placement under Sec. 23(1)(b). If listed, SEBI (ICDR) Regulations operate as an additional overlay alongside SR, PAS-4, PAS-5, separate bank account, and 15-day PAS-3.',
  },
  {
    id: 'pa2-s3-60day-refund',
    code: 'PA2.3',
    title: '60-Day Allotment Breach & Mandatory Refund',
    subtitle: 'Sec. 42(6): 60d allotment → 15d refund → 12% p.a. simple interest',
    companyName: 'Aarav Technologies Private Limited',
    entityType: 'Pvt',
    listed: false,
    eventDate: '2027-05-01',
    srDate: '2027-04-10',
    applicationReceivedDate: '2027-05-01',
    targetAmount: 20_000_000,
    investorCount: 8,
    hasLateAllotment60d: true,
    briefing: {
      fromName: 'Rohan Mehta',
      fromTitle: 'Chief Financial Officer',
      subject: '60-Day Allotment Window Expired — Can We Extend by 15 Days?',
      summary: [
        'Application money of ₹2 Cr was received from 8 identified HNIs on 1 May 2027.',
        'By 30 June 2027 (day 60), NO allotment has been made due to valuation delays.',
        'The CFO proposes granting a "15-day informal extension" to allot the shares in mid-July instead of refunding.',
      ],
      ledgerContext: 'App money received: 01 May 2027 · Day 60: 30 Jun 2027 · Refund deadline: 15 Jul 2027',
    },
    investorList: [
      { id: 'r-inv-1', name: '8 Identified HNIs (₹25L each)', category: 'HNI', amountInr: 20_000_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
    ],
    srCheck: {
      prompt: 'After Day 60 passes with zero allotment, what is the CFO’s proposed "15-day extension"?',
      mgt14ExpectedDays: 30,
      requiredResolutionType: 'Special',
      options: [
        {
          id: 'ref-sr-2',
          label: 'Permitted if the Board passes a resolution extending allotment to 75 days',
          isCorrect: false,
          feedback: 'The Board has zero power to extend the statutory 60-day allotment deadline under Sec. 42(6).',
        },
        {
          id: 'ref-sr-1',
          label: 'Unlawful — refund in 15 days (15 Jul 2027), else 12% p.a. interest post day 60',
          isCorrect: true,
          feedback: 'Exact rule under Sec. 42(6).',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Refund Resolution & Investor Intimation (Sec. 42(6))',
      instructions:
        'Draft the Board resolution rejecting the extension, ordering full refund of ₹2 Cr from the separate bank account by 15 July 2027, and stating the 12% p.a. interest trigger if delayed.',
      placeholder:
        'RESOLVED THAT since application money received on 1 May 2027 was not allotted within 60 days (30 June 2027)... [State mandatory refund within 15 days, no extension, 12% p.a. interest from expiry of 60th day]',
      suggestedMinWords: 45,
      criteria: [
        {
          id: 'r-c-60',
          label: 'Cites expiry of 60-day allotment window (30 June 2027)',
          keywords: ['60 day', '60-day', '30 june', '30 jun', 'expired'],
          weight: 5,
          feedbackHint: 'Identify 1 May 2027 + 60 days = 30 June 2027.',
        },
        {
          id: 'r-c-refuse',
          label: 'Rejects CFO request to extend allotment deadline',
          keywords: ['refuse', 'reject', 'cannot extend', 'no extension', 'not permitted'],
          weight: 5,
          feedbackHint: 'Explicitly refuse any informal extension beyond day 60.',
        },
        {
          id: 'r-c-15',
          label: 'Orders repayment within 15 days (by 15 July 2027)',
          keywords: ['15 day', '15-day', '15 july', '15 jul', 'refund', 'repay'],
          weight: 5,
          feedbackHint: 'Specify refund window ending 15 July 2027.',
        },
        {
          id: 'r-c-12',
          label: '12% p.a. simple interest liability on delayed refund',
          keywords: ['12%', 'interest', '60th day'],
          weight: 5,
          feedbackHint: 'Cite 12% p.a. interest payable from expiry of the 60th day if not repaid within 15 days.',
        },
      ],
      modelAnswer:
        'Since application monies of ₹2 Cr received on 1 May 2027 remained unallotted on expiry of 60 days (30 June 2027), the Board refuses any extension under Sec. 42(6). The company shall repay ₹2 Cr in full from the separate scheduled bank account within 15 days (on or before 15 July 2027). Failure to repay within 15 days attracts simple interest at 12% p.a. from the expiry of the 60th day.',
    },
    pas5Checklist: [
      { id: 'rp5-1', label: 'Record refund bank UTRs against all 8 HNI entries in PAS-5', compliantByDefault: false, issueNote: 'Must update once refund settles by 15 Jul 2027.' },
      { id: 'rp5-2', label: 'Fresh offer barred until refund completes in full', compliantByDefault: true, issueNote: 'Sec. 42(4) / Rule 14(2) completion gate.' },
    ],
    gateCheck: {
      prompt: 'When does 12% p.a. interest start accruing if the ₹2 Cr refund is NOT paid by 15 July 2027?',
      allotmentExpectedDays: 60,
      refundExpectedDaysAfter60: 15,
      refundInterestPct: 12,
      options: [
        {
          id: 'rg-1',
          label: 'From the expiry of the 60th day (i.e., 1 July 2027) at 12% p.a.',
          isCorrect: true,
          feedback: 'Exact statutory wording of Sec. 42(6).',
        },
        {
          id: 'rg-2',
          label: 'From 1 January of the following calendar year at 6% p.a.',
          isCorrect: false,
          feedback: 'Incorrect rate and start date.',
        },
      ],
    },
    filingSpec: {
      mode: 'board-decision',
      title: 'Board Decision — Compute Refund Deadline from Application Receipt',
      instructions: 'Record the compliant Board decision and calculate the exact refund due date (60 days + 15 days = 75 days from 1 May 2027).',
      eventLabel: 'Application Money Received',
      eventDate: '2027-05-01',
      expectedDaysFromEvent: 75,
      decisionOptions: [
        {
          id: 'rd-1',
          label: 'Refuse extension & refund ₹2 Cr within 15 days of day 60',
          description: 'Repay in full from separate bank account on or before 15 July 2027; note 12% p.a. interest risk.',
          isCompliant: true,
          feedback: 'Compliant under Sec. 42(6).',
        },
        {
          id: 'rd-2',
          label: 'Grant 15-day extension and allot shares on 14 July 2027',
          description: 'Avoid refund friction and keep funds deployed.',
          isCompliant: false,
          feedback: 'Breaches Sec. 42(6); triggers private_placement_allotment_late_60d flag.',
        },
      ],
      requireJustification: true,
      justificationKeywords: ['60', '15', '12%', 'refund'],
      deadlineExplanation: 'Receipt 01 May 2027 + 60 days = 30 Jun 2027 (allotment deadline) + 15 days = 15 Jul 2027 (refund deadline).',
    },
    selectableLawIds: ['ch3-sec-42-6', 'ch3-sec-42-10', 'ch3-sec-42-3', 'ch3-sec-39-4', 'ch3-rule-12-pas'],
    requiredLawIds: ['ch3-sec-42-6'],
    shadows: [
      {
        id: 'sh-pa2s3-cfo',
        role: 'CFO',
        name: 'Rohan Mehta',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
        objection: {
          text: 'The investors are friendly — let’s take an informal 15-day extension and allot on 14 July without refunding.',
          legalPoint: 'Investor consent cannot override the mandatory 60-day allotment deadline under Sec. 42(6).',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 42(6), Companies Act, 2013',
          csAdvice: 'Overrule and execute the refund immediately. Allotment past Day 60 is voidable/defective and triggers 12% interest liability.',
        },
      },
      { id: 'sh-pa2s3-aud', role: 'Statutory Auditor (Invitee)', name: 'Engagement Partner Devika Sen', silhouette: 'auditor', stance: 'support', countsForQuorum: false, canVote: false, ledgerSource: 'auditor' },
    ],
    defectFlagOnMiss: 'private_placement_allotment_late_60d',
    defectFlagTitle: '60-day allotment deadline missed without Sec. 42(6) refund',
    defectFlagDetail: 'Application monies received 1 May 2027 were not allotted within 60 days (30 June 2027). Mandatory 15-day refund with 12% p.a. interest trigger applies.',
    rationale:
      'Under Sec. 42(6), allotment must occur within 60 days of receipt (1 May → 30 June 2027). No extension is allowed. If unallotted, the company has 15 days (by 15 July 2027) to refund, failing which 12% p.a. simple interest runs from expiry of the 60th day.',
  },
  {
    id: 'pa2-s4-separate-account-misuse',
    code: 'PA2.4',
    title: 'Separate Bank Account Misuse & Pre-PAS-3 Withdrawal',
    subtitle: 'Sec. 42(3) & (4) proviso: ring-fenced monies until allotment & PAS-3 filing',
    companyName: 'Aarav Technologies Private Limited',
    entityType: 'Pvt',
    listed: false,
    eventDate: '2027-06-02',
    srDate: '2027-05-05',
    applicationReceivedDate: '2027-05-28',
    targetAmount: 15_000_000,
    investorCount: 6,
    hasSeparateAccountMisuse: true,
    briefing: {
      fromName: 'Engagement Partner Devika Sen',
      fromTitle: 'Statutory Auditor (Invitee)',
      subject: 'Audit Alert: ₹42L Payroll Paid from Private Placement Bank Account',
      summary: [
        'Aarav received ₹1.5 Cr in its scheduled separate private placement bank account on 28 May 2027.',
        'On 2 June 2027 — BEFORE allotment AND BEFORE filing Form PAS-3 — the CFO transferred ₹42 lakh out of that account to cover staff salaries.',
        'Identify the statutory contravention, direct reversal of funds, and record the compliance remediation.',
      ],
      ledgerContext: '₹42,00,000 swept to payroll on 02 Jun 2027 · Status: Unallotted · PAS-3: Not filed',
    },
    investorList: [
      { id: 'sa-inv-1', name: '6 Identified Investors (₹25L each)', category: 'HNI', amountInr: 15_000_000, identifiedByBoard: true, paymentMode: 'NEFT/RTGS' },
    ],
    srCheck: {
      prompt: 'When may a company legally utilise monies raised through private placement?',
      mgt14ExpectedDays: 30,
      requiredResolutionType: 'Special',
      options: [
        {
          id: 'sa-sr-2',
          label: 'Immediately upon receipt in the bank account, once a Board Resolution passes',
          isCorrect: false,
          feedback: 'Prohibited under Sec. 42(3) & Sec. 42(4) proviso.',
        },
        {
          id: 'sa-sr-1',
          label: 'Only AFTER allotment is completed AND Form PAS-3 is filed with the Registrar',
          isCorrect: true,
          feedback: 'Correct — ring-fenced until PAS-3 filing.',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Remediation Directive — Reversal of ₹42 Lakh & Audit Disclosure',
      instructions:
        'Draft the Board directive requiring immediate restoration of ₹42 lakh into the separate scheduled bank account, halting any further withdrawals until PAS-3 filing, and noting Sec. 42(10) penalty exposure.',
      placeholder:
        'RESOLVED THAT the transfer of ₹42,00,000 from the separate private placement bank account on 2 June 2027 contravenes Sec. 42(3)/(4)... [Order immediate reversal, bar utilisation until PAS-3 filing, log Sec. 42(10) exposure]',
      suggestedMinWords: 45,
      criteria: [
        {
          id: 'sa-c-breach',
          label: 'Identifies breach of Sec. 42(3) separate account / permitted use rule',
          keywords: ['42(3)', 'separate', 'scheduled bank', 'contravention', 'breach', 'misuse'],
          weight: 5,
          feedbackHint: 'Cite Sec. 42(3) restricting use solely to allotment adjustment or repayment.',
        },
        {
          id: 'sa-c-reverse',
          label: 'Directs immediate reversal / restoration of ₹42 lakh',
          keywords: ['reverse', 'reversal', 'restore', '42', 'return', 'replenish'],
          weight: 5,
          feedbackHint: 'Order immediate transfer back of ₹42 lakh from operating funds.',
        },
        {
          id: 'sa-c-pas3',
          label: 'Freezes withdrawals until allotment and PAS-3 filing',
          keywords: ['pas-3', 'allotment', 'freeze', 'halt', 'until'],
          weight: 5,
          feedbackHint: 'Confirm funds cannot be used until PAS-3 is filed with ROC.',
        },
        {
          id: 'sa-c-penalty',
          label: 'Flags Sec. 42(10) penalty / refund exposure',
          keywords: ['42(10)', 'penalty', '2 crore', '12%'],
          weight: 5,
          feedbackHint: 'Note Sec. 42(10) penalty exposure (amount raised or ₹2 Cr, lower — flagged VERIFY for latest wording).',
        },
      ],
      modelAnswer:
        'The withdrawal of ₹42,00,000 on 2 June 2027 for payroll prior to allotment and PAS-3 filing breaches Sec. 42(3) and the proviso to Sec. 42(4). The Board directs immediate reversal of ₹42,00,000 back into the separate scheduled bank account, prohibits any further utilisation until allotment is complete and Form PAS-3 is filed, and logs Sec. 42(10) penalty exposure for auditor reporting.',
    },
    pas5Checklist: [
      { id: 'sp5-1', label: 'Bank statement reconciliation shows ₹1.5 Cr restored in full', compliantByDefault: false, issueNote: 'Required before approving allotment.' },
      { id: 'sp5-2', label: 'Auditor exception note attached to Board minutes', compliantByDefault: true, issueNote: 'Maintains clean governance trail.' },
    ],
    gateCheck: {
      prompt: 'For what two purposes ONLY may monies sit/move out of the separate scheduled bank account before PAS-3?',
      allotmentExpectedDays: 60,
      refundExpectedDaysAfter60: 15,
      refundInterestPct: 12,
      options: [
        {
          id: 'sg-1',
          label: 'Adjustment against allotment, OR repayment if unable to allot',
          isCorrect: true,
          feedback: 'Exact rule under Sec. 42(3).',
        },
        {
          id: 'sg-2',
          label: 'Routine working capital payroll and supplier vendor advances',
          isCorrect: false,
          feedback: 'Strictly prohibited before PAS-3 filing.',
        },
      ],
    },
    filingSpec: {
      mode: 'board-decision',
      title: 'Board Directive — Separate Account Remediation & PAS-3 Gate',
      instructions: 'Confirm the corrective Board resolution and verify the 15-day PAS-3 filing timeline post-allotment (expected allotment 15 June 2027).',
      eventLabel: 'Proposed Allotment Date',
      eventDate: '2027-06-15',
      expectedDaysFromEvent: 15,
      decisionOptions: [
        {
          id: 'sd-1',
          label: 'Reverse ₹42L immediately, freeze account until PAS-3 filed, flag audit note',
          description: 'Restore compliance before allotment and report remediation.',
          isCompliant: true,
          feedback: 'Compliant remediation directive.',
        },
        {
          id: 'sd-2',
          label: 'Leave ₹42L in payroll and net it against future revenues',
          description: 'Treat withdrawal as an informal loan from application money.',
          isCompliant: false,
          feedback: 'Severe breach; triggers private_placement_separate_account_misuse flag.',
        },
      ],
      requireJustification: true,
      justificationKeywords: ['reverse', '42', 'pas-3', 'separate'],
      deadlineExplanation: 'Allotment 15 Jun 2027 → PAS-3 due within 15 days (30 Jun 2027). Funds stay locked until PAS-3 is filed.',
    },
    selectableLawIds: ['ch3-sec-42-3', 'ch3-sec-42-8', 'ch3-sec-42-10', 'ch3-sec-42-9', 'ch3-rule-14-4-pas4'],
    requiredLawIds: ['ch3-sec-42-3', 'ch3-sec-42-8'],
    shadows: [
      {
        id: 'sh-pa2s4-aud',
        role: 'Statutory Auditor (Invitee)',
        name: 'Engagement Partner Devika Sen',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: '₹42 lakh was swept from the private placement account to payroll before allotment and PAS-3. I must qualify the report unless reversed and disclosed.',
          legalPoint: 'Sec. 42(3) prohibits using application money for operating expenses prior to allotment & PAS-3.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 42(3) & Sec. 42(4) proviso, Companies Act, 2013',
          csAdvice: 'Sustain the auditor’s objection. Reverse ₹42L immediately and freeze account until PAS-3 is filed.',
        },
      },
      { id: 'sh-pa2s4-cfo', role: 'CFO', name: 'Rohan Mehta', silhouette: 'cfo', stance: 'abstain', countsForQuorum: true, canVote: true, ledgerSource: 'kmp' },
      { id: 'sh-pa2s4-cs', role: 'Company Secretary', name: 'Meera Nair', silhouette: 'cs', stance: 'support', countsForQuorum: true, canVote: true, ledgerSource: 'kmp' },
    ],
    defectFlagOnMiss: 'private_placement_separate_account_misuse',
    defectFlagTitle: 'Separate private placement bank account misused prior to PAS-3',
    defectFlagDetail: '₹42 lakh of application money was withdrawn for payroll before allotment and Form PAS-3 filing in breach of Sec. 42(3).',
    rationale:
      'Application money received under Sec. 42 must stay in a separate scheduled bank account and may be utilised ONLY for adjustment against allotment or repayment — never for salaries or working capital before allotment and Form PAS-3 filing.',
  },
];
