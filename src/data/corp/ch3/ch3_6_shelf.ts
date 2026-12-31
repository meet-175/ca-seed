import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface ShelfChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ShelfProspectusScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  isListed: boolean;
  firstOfferOpenDate: string; // ISO YYYY-MM-DD
  expectedValidUntil: string; // ISO YYYY-MM-DD (1 year from firstOfferOpenDate)
  proposedSubsequentOfferDate: string; // ISO YYYY-MM-DD
  isExpiredTrap: boolean;
  targetAmount: number;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  validityCheck: {
    prompt: string;
    options: ShelfChoiceOption[];
  };
  infoMemoRequirementCheck: {
    prompt: string;
    options: ShelfChoiceOption[];
  };
  filingBeforeOfferCheck: {
    prompt: string;
    options: ShelfChoiceOption[];
  };
  imDraftCriteria: {
    id: string;
    label: string;
    keywords: string[];
    weight: number;
    hint: string;
  }[];
  modelImSummary: string;
  timelineQuestion: {
    prompt: string;
    expectedValidUntil: string;
    expectedExpired: boolean;
    hint: string;
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

const DEFAULT_IM_CRITERIA: ShelfProspectusScenario['imDraftCriteria'] = [
  {
    id: 'im-charges',
    label: 'New charges created since first/previous offer',
    keywords: ['charge', 'chg', 'hypothecation', 'mortgage', 'security', 'lender'],
    weight: 3,
    hint: 'Disclose every new charge created after the filing of the shelf prospectus or previous offer.',
  },
  {
    id: 'im-financials',
    label: 'Changes in financial position between offers',
    keywords: ['financial', 'profit', 'loss', 'revenue', 'debt', 'net worth', 'balance sheet'],
    weight: 3,
    hint: 'Summarise material financial changes between the first/previous offer and the succeeding offer.',
  },
  {
    id: 'im-pre-filing',
    label: 'Statement of filing with ROC prior to subsequent offer',
    keywords: ['roc', 'registrar', 'prior', 'before', 'pas-2', 'file', 'filed'],
    weight: 2,
    hint: 'Confirm the Information Memorandum is filed with the Registrar prior to issuing the subsequent offer.',
  },
  {
    id: 'im-refund',
    label: 'Intimation & refund option for prior applicants (if material change)',
    keywords: ['intimat', 'refund', 'withdraw', 'applicant', 'option'],
    weight: 2,
    hint: 'Note that applicants who paid prior to intimation of material changes must be given an option to withdraw with refund.',
  },
];

function buildShelfShadows(isListed: boolean, objectorName: string, objectorRole: string): ShadowAttendee[] {
  const base: ShadowAttendee[] = [
    {
      id: `sh-cfo-${isListed ? 'l' : 'u'}`,
      role: objectorRole,
      name: objectorName,
      silhouette: 'cfo',
      stance: 'object',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
      objection: {
        text: 'The shelf prospectus is good for three years.',
        legalPoint:
          'Under Sec. 31(1) of the Companies Act, 2013, a shelf prospectus is valid for a maximum period of ONE YEAR from the date of opening of the first offer of securities — never three years.',
        isSustained: false,
        correctResponseId: 'overrule',
        citation: 'Sec. 31(1), Companies Act, 2013 (VERIFIED)',
        csAdvice:
          'Overrule immediately. Sec. 31 caps validity at one year from the opening date of the first offer; subsequent tranches inside that year need an Information Memorandum, and tranches after expiry require a fresh prospectus.',
      },
    },
    {
      id: `sh-mb-${isListed ? 'l' : 'u'}`,
      role: 'Merchant Banker',
      name: 'Kabir Malhotra',
      silhouette: 'md',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: `sh-roc-${isListed ? 'l' : 'u'}`,
      role: 'ROC Interface',
      name: 'MCA V3 Scrutiny Desk',
      silhouette: 'silent_observer',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
  ];

  if (isListed) {
    base.push({
      id: 'sh-sebi-listed',
      role: 'SEBI Interface (Listed)',
      name: 'SEBI ICDR/NCS Desk',
      silhouette: 'independent_director',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    });
  }

  return base;
}

export const CH3_6_SHELF_SCENARIOS: ShelfProspectusScenario[] = [
  {
    id: 'ch3-6-s1-shelf-filing',
    code: 'CH3.6.1',
    title: 'Sec. 31 — Shelf Prospectus Filing & Validity',
    subtitle: 'Set the 1-year validity window from opening of first offer and IM gate',
    companyName: 'Aarav Technologies Limited',
    isListed: true,
    firstOfferOpenDate: '2027-06-01',
    expectedValidUntil: '2028-06-01',
    proposedSubsequentOfferDate: '2027-11-15',
    isExpiredTrap: false,
    targetAmount: 1_000_000_000,
    briefing: {
      fromName: 'Rohan Desai',
      fromTitle: 'Chief Financial Officer',
      subject: '₹100 Cr Multi-Tranche NCD Programme — Shelf Prospectus Planning',
      summary: [
        'Aarav Technologies Limited (now a SEBI-listed public company eligible under SEBI’s shelf regulations) plans to raise ₹100 Cr across three debt tranches starting with Tranche 1 opening on 01 Jun 2027.',
        'The CFO asks whether filing one shelf prospectus eliminates all further ROC filings for the next three years.',
      ],
      statutoryNote:
        'Sec. 31 (VERIFIED): Shelf prospectus validity cannot exceed 1 year from the date of opening of the first offer. Rule 15 (VERIFY current sub-rule numbering): Information Memorandum is mandatory prior to each subsequent offer. SEBI overlay applies because the issuer is listed.',
    },
    validityCheck: {
      prompt: 'What is the maximum statutory validity period of Aarav’s shelf prospectus?',
      options: [
        {
          id: 'sv1-1',
          label: 'Up to 1 year from opening of the first offer of securities (expires 01 Jun 2028)',
          isCorrect: true,
          feedback: 'Correct — Sec. 31(1) (VERIFIED) caps validity at one year from the opening date of the first offer.',
        },
        {
          id: 'sv1-2',
          label: 'Up to 3 years from the date of the Board resolution approving the entire debt programme',
          isCorrect: false,
          feedback: 'Incorrect — three years is the classic shelf-validity trap; Sec. 31 allows at most 1 year.',
        },
        {
          id: 'sv1-3',
          label: 'Valid until the ₹100 Cr shelf limit is fully subscribed.',
          isCorrect: false,
          feedback: 'Incorrect — unissued balance lapses once the 1-year window closes.',
        },
      ],
    },
    infoMemoRequirementCheck: {
      prompt: 'For Tranche 2 opening on 15 Nov 2027 (within the 1-year window), what must Aarav file?',
      options: [
        {
          id: 'sim1-1',
          label: 'Information Memorandum: new charges, financial changes & updates (Sec. 31(2) / Rule 15)',
          isCorrect: true,
          feedback: 'Correct — even inside the 1-year period, a fresh Information Memorandum is mandatory for every subsequent offer.',
        },
        {
          id: 'sim1-2',
          label: 'Nothing additional — original shelf prospectus covers every tranche without updates',
          isCorrect: false,
          feedback: 'Incorrect — omitting the IM triggers information_memorandum_not_filed.',
        },
      ],
    },
    filingBeforeOfferCheck: {
      prompt: 'When must the Information Memorandum be filed with the Registrar (ROC)?',
      options: [
        {
          id: 'sfb1-1',
          label: 'Prior to issuing the second or subsequent offer of securities',
          isCorrect: true,
          feedback: 'Exact Sec. 31(2) sequence.',
        },
        {
          id: 'sfb1-2',
          label: 'Within 30 days after allotment of Tranche 2 debt securities',
          isCorrect: false,
          feedback: 'Incorrect — post-allotment filing defeats investor disclosure prior to subscription.',
        },
      ],
    },
    imDraftCriteria: DEFAULT_IM_CRITERIA,
    modelImSummary:
      'Information Memorandum filed with the Registrar prior to Tranche 2 opening on 15 Nov 2027 under Sec. 31(2) and Rule 15 (PAS Rules, 2014): discloses all new charges created since 01 Jun 2027, material changes in financial position (revenue, net debt, net worth), and confirms intimation and refund/withdrawal option to prior applicants whose money was received before notice of material changes.',
    timelineQuestion: {
      prompt: 'Given First Offer Opening Date 01 Jun 2027, compute the statutory Valid Until date (1 year):',
      expectedValidUntil: '2028-06-01',
      expectedExpired: false,
      hint: 'Sec. 31(1): exactly 1 year from the date of opening of the first offer.',
    },
    selectableLawIds: ['ch3-sec-31', 'ch3-rule-15-im', 'ch3-sebi-icdr-shelf', 'ch3-sec-26-2', 'ch3-sec-30'],
    requiredLawIds: ['ch3-sec-31', 'ch3-rule-15-im', 'ch3-sebi-icdr-shelf'],
    shadows: buildShelfShadows(true, 'Rohan Desai', 'CFO'),
    defectFlagsOnMiss: ['information_memorandum_not_filed'],
    rationale:
      'Under Sec. 31(1) (VERIFIED), a shelf prospectus is valid for up to one year from the opening date of the first offer. Every subsequent tranche inside that year requires filing an Information Memorandum with the ROC prior to the offer (Rule 15 — VERIFY sub-rule numbering vs. Rule 10 / Form PAS-2), plus SEBI ICDR/NCS compliance for listed issuers.',
  },
  {
    id: 'ch3-6-s2-validity-expiry-trap',
    code: 'CH3.6.2',
    title: 'Validity Expiry Trap (> 1 Year)',
    subtitle: 'Block a new tranche relying on an expired shelf prospectus',
    companyName: 'Aarav Technologies Limited',
    isListed: true,
    firstOfferOpenDate: '2026-04-10',
    expectedValidUntil: '2027-04-10',
    proposedSubsequentOfferDate: '2027-05-15',
    isExpiredTrap: true,
    targetAmount: 400_000_000,
    briefing: {
      fromName: 'Rohan Desai',
      fromTitle: 'Chief Financial Officer',
      subject: 'Urgent Tranche 2 Launch — 15 May 2027 Under 2026 Shelf Prospectus',
      summary: [
        'Aarav’s first offer under its shelf prospectus opened on 10 Apr 2026. The CFO proposes launching a ₹40 Cr Tranche 2 on 15 May 2027 using the same shelf prospectus, arguing it still has nearly two years left.',
        'You must compute the exact expiry date (10 Apr 2027), confirm the proposed tranche is 35 days past expiry, and block the unlawful reliance.',
      ],
      statutoryNote:
        'Sec. 31(1) (VERIFIED): Once 1 year from opening of the first offer elapses, the shelf prospectus expires. Any new public offer requires a fresh prospectus/shelf prospectus filing.',
    },
    validityCheck: {
      prompt: 'Can Aarav launch Tranche 2 on 15 May 2027 using the shelf prospectus opened on 10 Apr 2026?',
      options: [
        {
          id: 'sv2-1',
          label: 'No — expired 10 Apr 2027 (35d ago); flag shelf_validity_expired & file fresh prospectus',
          isCorrect: true,
          feedback: 'Correct — caught the expiry trap under Sec. 31(1).',
        },
        {
          id: 'sv2-2',
          label: 'Yes — attach a late condonation memo alongside the new Information Memorandum filing packet',
          isCorrect: false,
          feedback: 'Incorrect — an IM cannot revive an expired shelf prospectus.',
        },
        {
          id: 'sv2-3',
          label: 'Yes — shelf prospectuses stay valid 3 years from ROC filing date.',
          isCorrect: false,
          feedback: 'Incorrect — violates Sec. 31(1) one-year ceiling.',
        },
      ],
    },
    infoMemoRequirementCheck: {
      prompt: 'If Aarav had attempted Tranche 2 BEFORE 10 Apr 2027, would an Information Memorandum alone suffice?',
      options: [
        {
          id: 'sim2-1',
          label: 'Yes — inside the 1-year window, filing the IM prior to the offer suffices',
          isCorrect: true,
          feedback: 'Correct — the IM bridges updates during validity, not after expiry.',
        },
        {
          id: 'sim2-2',
          label: 'No — a fresh full prospectus is mandatory even 2 months after opening',
          isCorrect: false,
          feedback: 'Incorrect — that would defeat the entire purpose of Sec. 31.',
        },
      ],
    },
    filingBeforeOfferCheck: {
      prompt: 'Since 10 Apr 2027 has already passed, what filing sequence is legally required for the 15 May 2027 raise?',
      options: [
        {
          id: 'sfb2-1',
          label: 'Halt Tranche 2, flag expiry, file fresh prospectus / shelf prospectus pre-circulation',
          isCorrect: true,
          feedback: 'Exact compliant remediation.',
        },
        {
          id: 'sfb2-2',
          label: 'Start marketing now and backdate the Information Memorandum filing to 09 Apr 2027',
          isCorrect: false,
          feedback: 'Unlawful backdating violates Sec. 31 and exposes officers to misstatement liability.',
        },
      ],
    },
    imDraftCriteria: DEFAULT_IM_CRITERIA,
    modelImSummary:
      'Compliance Hold Memo: Shelf prospectus opened 10 Apr 2026 expired on 10 Apr 2027 (Sec. 31(1)). Tranche 2 scheduled 15 May 2027 CANNOT proceed via Information Memorandum alone — flag shelf_validity_expired, file fresh prospectus/shelf prospectus with ROC prior to circulation, and disclose all new charges, changes in financial position, and refund rights for any early applicants.',
    timelineQuestion: {
      prompt: 'Given First Offer Opening Date 10 Apr 2026, enter the Valid Until date (1 year):',
      expectedValidUntil: '2027-04-10',
      expectedExpired: true,
      hint: 'Compare 2027-04-10 against the proposed Tranche 2 date (2027-05-15) — it is expired by 35 days.',
    },
    selectableLawIds: ['ch3-sec-31', 'ch3-rule-15-im', 'ch3-sebi-icdr-shelf', 'ch3-sec-26-2'],
    requiredLawIds: ['ch3-sec-31', 'ch3-sebi-icdr-shelf'],
    shadows: buildShelfShadows(true, 'Rohan Desai', 'CFO'),
    defectFlagsOnMiss: ['shelf_validity_expired'],
    rationale:
      'Under Sec. 31(1) (VERIFIED), a shelf prospectus opened on 10 Apr 2026 lapsed on 10 Apr 2027. Attempting Tranche 2 on 15 May 2027 triggers the shelf_validity_expired flag and requires a fresh prospectus/shelf prospectus.',
  },
  {
    id: 'ch3-6-s3-info-memorandum',
    code: 'CH3.6.3',
    title: 'Rule 15 — Information Memorandum Draft & Filing',
    subtitle: 'Draft and file the pre-offer IM updating charges and financial position',
    companyName: 'Aarav Technologies Limited',
    isListed: false,
    firstOfferOpenDate: '2027-04-01',
    expectedValidUntil: '2028-04-01',
    proposedSubsequentOfferDate: '2027-10-01',
    isExpiredTrap: false,
    targetAmount: 300_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Drafting Information Memorandum — Tranche 2 (01 Oct 2027)',
      summary: [
        'Aarav’s shelf prospectus opened on 01 Apr 2027 (still valid through 01 Apr 2028). Between April and September 2027, Aarav created a fresh ₹15 Cr hypothecation charge in favour of Deccan Commercial Bank and recorded a 18% dip in operating profit.',
        'The team wants to open Tranche 2 on 01 Oct 2027 and file the Information Memorandum "only after allotment if ROC asks." Draft the Information Memorandum and enforce pre-offer ROC filing.',
      ],
      statutoryNote:
        'Rule 15 PAS Rules, 2014 (VERIFY current sub-rule numbering vs. Rule 10 / Form PAS-2): Disclose all new charges, changes in financial position, and prescribed updates, and file with ROC BEFORE the subsequent offer.',
    },
    validityCheck: {
      prompt: 'Is Aarav’s 01 Apr 2027 shelf prospectus still within its statutory validity on 01 Oct 2027?',
      options: [
        {
          id: 'sv3-1',
          label: 'Yes — valid until 01 Apr 2028 (6 months left under Sec. 31(1) 1-year cap)',
          isCorrect: true,
          feedback: 'Correct — within the 1-year window.',
        },
        {
          id: 'sv3-2',
          label: 'No — every shelf prospectus expires strictly 6 months after first offer opening',
          isCorrect: false,
          feedback: 'Incorrect — statutory ceiling is 1 year from opening of the first offer.',
        },
      ],
    },
    infoMemoRequirementCheck: {
      prompt: 'Which disclosures MUST appear in the Tranche 2 Information Memorandum?',
      options: [
        {
          id: 'sim3-1',
          label: '₹15 Cr Deccan Commercial Bank charge, 18% profit dip, financial changes & applicant refund option',
          isCorrect: true,
          feedback: 'Complete Sec. 31(2) & Rule 15 update disclosure.',
        },
        {
          id: 'sim3-2',
          label: 'Only the revised tranche coupon rate, credit rating, and opening/closing dates',
          isCorrect: false,
          feedback: 'Omitting new charges and adverse financial changes violates Sec. 31(2).',
        },
      ],
    },
    filingBeforeOfferCheck: {
      prompt: 'Approve the correct ROC filing timing for the Information Memorandum:',
      options: [
        {
          id: 'sfb3-1',
          label: 'File IM with ROC prior to issuing Tranche 2 (01 Oct 2027), not post-allotment',
          isCorrect: true,
          feedback: 'Compliant pre-offer ROC filing sequence.',
        },
        {
          id: 'sfb3-2',
          label: 'Skip ROC filing unless the Registrar sends a scrutiny query post-allotment',
          isCorrect: false,
          feedback: 'Triggers information_memorandum_not_filed compliance flag.',
        },
      ],
    },
    imDraftCriteria: DEFAULT_IM_CRITERIA,
    modelImSummary:
      'Information Memorandum (Sec. 31(2) & Rule 15, PAS Rules, 2014 — verify PAS-2/sub-rule) filed with ROC prior to Tranche 2 (01 Oct 2027): discloses (1) new ₹15 Cr hypothecation charge created in favour of Deccan Commercial Bank, (2) 18% operating profit decline and updated financial position since 01 Apr 2027, (3) confirmation of prior ROC filing before opening, and (4) intimation and refund option to any applicants who paid prior to notice of these material changes.',
    timelineQuestion: {
      prompt: 'Enter the statutory Valid Until date for the 01 Apr 2027 shelf prospectus:',
      expectedValidUntil: '2028-04-01',
      expectedExpired: false,
      hint: 'Sec. 31(1): 1 year from opening of the first offer (2028-04-01).',
    },
    selectableLawIds: ['ch3-sec-31', 'ch3-rule-15-im', 'ch3-sec-26-2', 'ch3-sec-33'],
    requiredLawIds: ['ch3-sec-31', 'ch3-rule-15-im'],
    shadows: buildShelfShadows(false, 'Rohan Desai', 'CFO'),
    defectFlagsOnMiss: ['information_memorandum_not_filed'],
    rationale:
      'Under Sec. 31(2) read with Rule 15 (VERIFY current sub-rule numbering vs. Rule 10 / Form PAS-2), every subsequent offer during the 1-year validity window requires an Information Memorandum detailing new charges, material financial changes, and applicant refund intimation — filed with the ROC BEFORE the subsequent offer opens.',
  },
];
