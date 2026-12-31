import type {
  CompanyType,
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface DematChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface DematBridgeScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  entityType: CompanyType;
  paidUpCapitalCr: number;
  turnoverCr: number;
  isSmallCompanyExempt: boolean;
  coveredByRule9A: boolean;
  halfYearEndDate: string; // ISO YYYY-MM-DD
  expectedPas6DueDate: string; // ISO YYYY-MM-DD (halfYearEndDate + 60 days)
  requiresDueDateInput: boolean;
  isin?: string;
  physicalShareCount: number;
  dematShareCount: number;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  smallCompanyCheck: {
    prompt: string;
    options: DematChoiceOption[];
  };
  pas6TimingCheck: {
    prompt: string;
    options: DematChoiceOption[];
  };
  dematFormCheck: {
    prompt: string;
    options: DematChoiceOption[];
  };
  publicOfferDematCheck: {
    prompt: string;
    options: DematChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

function buildDematShadows(
  objectorText: string,
  objectorLegalPoint: string,
  objectorCitation: string,
  objectorCsAdvice: string
): ShadowAttendee[] {
  return [
    {
      id: 'sh-d-cfo',
      role: 'CFO',
      name: 'Rohan Desai',
      silhouette: 'cfo',
      stance: 'object',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
      objection: {
        text: objectorText,
        legalPoint: objectorLegalPoint,
        isSustained: false,
        correctResponseId: 'overrule',
        citation: objectorCitation,
        csAdvice: objectorCsAdvice,
      },
    },
    {
      id: 'sh-d-cs',
      role: 'Company Secretary',
      name: 'Meera Nair',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
    },
    {
      id: 'sh-d-roc',
      role: 'ROC Interface',
      name: 'MCA V3 Scrutiny Desk',
      silhouette: 'tribunal_registrar',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-d-dep',
      role: 'Depository Interface',
      name: 'NSDL / CDSL Desk',
      silhouette: 'silent_observer',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
  ];
}

export const CH3_12_DEMAT_SCENARIOS: DematBridgeScenario[] = [
  {
    id: 'ch3-12-s1-small-company-check',
    code: 'CH3.12.1',
    title: 'Aarav Applicability Check — Small-Company Threshold',
    subtitle: 'Test paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr to decide demat & PAS-6 applicability',
    companyName: 'Aarav Technologies Private Limited',
    entityType: 'Pvt',
    paidUpCapitalCr: 5.2,
    turnoverCr: 38.0,
    isSmallCompanyExempt: true,
    coveredByRule9A: false,
    halfYearEndDate: '2028-09-30',
    expectedPas6DueDate: '2028-11-29',
    requiresDueDateInput: false,
    isin: 'INE0AAR01014',
    physicalShareCount: 120_000,
    dematShareCount: 400_000,
    briefing: {
      fromName: 'Rohan Desai',
      fromTitle: 'Chief Financial Officer',
      subject: 'Do We Qualify for the Small-Company Demat Exemption? (Paid-Up ₹5.20 Cr · Turnover ₹38.00 Cr)',
      summary: [
        'For FY 2027-28, Aarav’s turnover is ₹38.00 Cr (below ₹100 Cr) and paid-up share capital stands at ₹5.20 Cr (below ₹10 Cr). The CFO asks whether Aarav qualifies for the small-company exemption from demat compliance and PAS-6.',
        'Evaluate BOTH limbs of the small-company test (paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr). Because Aarav is a private company meeting both limits (assuming no proviso exclusion), it IS exempt as a small company — though demat & PAS-6 rules immediately apply if it exceeds either limit or converts to public.',
      ],
      statutoryNote:
        'Sec. 2(85) small-company threshold (eff. 1 Dec 2025): paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr. Rule 9B (eff. 12 Feb 2025): private companies non-small as on 31 Mar 2023 had until 30 Jun 2025; newly non-small entities get an 18-month rolling window based on audited FS as on 31 Mar, plus half-yearly Form PAS-6 (60 days).',
    },
    smallCompanyCheck: {
      prompt: 'Aarav (private, non-subsidiary) has ₹5.20 Cr paid-up capital and ₹38.00 Cr turnover. Is it exempt as a small company?',
      options: [
        {
          id: 'sc1-a',
          label: 'Yes — both paid-up capital (≤ ₹10 Cr) AND turnover (≤ ₹100 Cr) are satisfied under Sec. 2(85)',
          isCorrect: true,
          feedback: 'Correct — under the current Sec. 2(85) thresholds (eff. 1 Dec 2025: paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr), Aarav qualifies as a small company and is exempt from Rule 9B unless excluded by proviso.',
        },
        {
          id: 'sc1-b',
          label: 'No — ₹5.20 Cr paid-up breaches the ₹4 Cr cap (prior to 1 Dec 2025), removing exemption',
          isCorrect: false,
          feedback: 'Incorrect — the current paid-up capital limit (eff. 1 Dec 2025) is ₹10 Cr (prior to 1 Dec 2025: ₹4 Cr) alongside turnover ≤ ₹100 Cr.',
        },
        {
          id: 'sc1-c',
          label: 'Yes — private companies stay exempt regardless of paid-up capital or turnover size.',
          isCorrect: false,
          feedback: 'Incorrect — non-small private companies lose the exemption once either ₹10 Cr capital or ₹100 Cr turnover is crossed.',
        },
      ],
    },
    pas6TimingCheck: {
      prompt: 'If Aarav loses exemption (or converts to public), what is the Form PAS-6 filing deadline after each half-year end?',
      options: [
        {
          id: 'pt1-a',
          label: 'Within 60 days of each half-year end (30 Sep → 29 Nov; 31 Mar → 30 May)',
          isCorrect: true,
          feedback: 'Exact Rule 9A(8)/9B PAS-6 window — half-yearly within 60 days (30 Sep → 29 Nov; 31 Mar → 30 May).',
        },
        {
          id: 'pt1-b',
          label: 'Within 15 days of AGM adoption alongside annual financial statement filings',
          isCorrect: false,
          feedback: 'Incorrect — PAS-6 is a half-yearly return due within 60 days of each half-year end.',
        },
        {
          id: 'pt1-c',
          label: 'Every 5 years attached to the annual MGT-7 return',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    dematFormCheck: {
      prompt: 'Aarav still shows 1,20,000 shares in physical form. What must be done for non-exempt securities?',
      options: [
        {
          id: 'df1-a',
          label: 'Retain physical share certificates for all founders and early staff.',
          isCorrect: false,
          feedback: 'Triggers rule9a_not_complied once coverage applies.',
        },
        {
          id: 'df1-b',
          label: 'Obtain NSDL/CDSL ISIN, convert eligible holdings, and issue further securities only in demat',
          isCorrect: true,
          feedback: 'Compliant demat bridge workflow.',
        },
        {
          id: 'df1-c',
          label: 'Maintain an internal Excel register instead of onboarding with a SEBI-registered depository firm',
          isCorrect: false,
          feedback: 'Does not constitute dematerialisation.',
        },
      ],
    },
    publicOfferDematCheck: {
      prompt: 'If Aarav later converts to a public company and launches a public offer, which rule governs?',
      options: [
        {
          id: 'po1-a',
          label: 'Physical share certificates remain optional for retail applicants subscribing below ₹2 lakh limit',
          isCorrect: false,
          feedback: 'Violates Sec. 29.',
        },
        {
          id: 'po1-b',
          label: 'Sec. 29 (VERIFIED) — every public offer strictly in demat form under Depositories Act, 1996',
          isCorrect: true,
          feedback: 'Exact Sec. 29 requirement (VERIFIED).',
        },
        {
          id: 'po1-c',
          label: 'Only listed debt needs demat; equity shares may stay in physical form.',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 29 applies to public offers of securities broadly.',
        },
      ],
    },
    selectableLawIds: ['ch3-rule-9a-small-co', 'ch3-rule-9a-pas6', 'ch3-sec-29', 'ch3-rule-12-pas'],
    requiredLawIds: ['ch3-rule-9a-small-co', 'ch3-rule-9a-pas6', 'ch3-sec-29'],
    shadows: buildDematShadows(
      'Our turnover is ₹38 Cr, which is below ₹100 Cr — so meeting the turnover cap alone automatically exempts us even if capital ever crosses ₹10 Cr!',
      'Small-company exemption requires satisfying BOTH paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr. Here Aarav qualifies (₹5.20 Cr ≤ ₹10 Cr AND ₹38 Cr ≤ ₹100 Cr), but crossing either cap removes the exemption.',
      'Rule 9A / Sec. 2(85)',
      'Overrule the OR-test reasoning. Mark smallCompanyExemption: true under the current ₹10 Cr / ₹100 Cr limits, and monitor both caps for future triggers.'
    ),
    defectFlagsOnMiss: ['rule9a_not_complied'],
    rationale:
      'Small-company exemption is cumulative (eff. 1 Dec 2025: paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr). Under Rule 9B (eff. 12 Feb 2025), private companies non-small as on 31 Mar 2023 faced an extended 30 Jun 2025 demat deadline; those ceasing to be small later (tested on audited FS as on 31 Mar) get an 18-month rolling window, plus half-yearly Form PAS-6 within 60 days.',
  },
  {
    id: 'ch3-12-s2-pas6-filing',
    code: 'CH3.12.2',
    title: 'PAS-6 Half-Yearly Return Filing & Due Date',
    subtitle: 'Compute the exact 60-day Form PAS-6 deadline from 30 Sep 2028 and file reconciliation',
    companyName: 'Aarav Technologies Limited',
    entityType: 'Public',
    paidUpCapitalCr: 12.0,
    turnoverCr: 68.0,
    isSmallCompanyExempt: false,
    coveredByRule9A: true,
    halfYearEndDate: '2028-09-30',
    expectedPas6DueDate: '2028-11-29',
    requiresDueDateInput: true,
    isin: 'INE0AAR01014',
    physicalShareCount: 0,
    dematShareCount: 1_200_000,
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Half-Year Ended 30 Sep 2028 — Reconciliation Audit & Form PAS-6 Due Date',
      summary: [
        'Aarav’s Apr–Sep 2028 half-year closed on 30 Sep 2028. All 12,00,000 equity shares are held in demat form under ISIN INE0AAR01014 with zero discrepancies across NSDL/CDSL and the Register of Members.',
        'Compute the exact statutory filing due date (60 days from 30 Sep 2028) and confirm who certifies and files Form PAS-6. Missing the deadline triggers pas6_not_filed.',
      ],
      statutoryNote:
        'Rule 9A(8) — Form PAS-6 (VERIFIED): Must be filed within 60 days from the conclusion of each half-year, certified by a practicing CS or CA.',
    },
    smallCompanyCheck: {
      prompt: 'Does Aarav Technologies Limited (₹12 Cr paid-up, ₹68 Cr turnover, public company) qualify for any small-company exemption?',
      options: [
        {
          id: 'sc2-a',
          label: 'No — public companies fail Sec. 2(85) and face Rule 9A regardless of size',
          isCorrect: true,
          feedback: 'Exact legal rule.',
        },
        {
          id: 'sc2-b',
          label: 'Yes — turnover below ₹100 Cr grants automatic Rule 9A exemption to all companies',
          isCorrect: false,
          feedback: 'Incorrect — public companies never qualify as small companies.',
        },
        {
          id: 'sc2-c',
          label: 'Yes — exempt whenever total shareholders stay under 500.',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    pas6TimingCheck: {
      prompt: 'For the half-year ended 30 Sep 2028, which statutory due date & certification rule applies to Form PAS-6?',
      options: [
        {
          id: 'pt2-a',
          label: 'Within 30 days (30 Oct 2028), self-certified solely by the company CFO and filed with ROC',
          isCorrect: false,
          feedback: 'Incorrect — PAS-6 window is 60 days and needs CS/CA certification.',
        },
        {
          id: 'pt2-b',
          label: 'Within 90 days (29 Dec 2028), signed and filed with SEBI.',
          isCorrect: false,
          feedback: 'Incorrect — filed with ROC within 60 days.',
        },
        {
          id: 'pt2-c',
          label: 'Within 60 days (29 Nov 2028), certified by a practicing CS or CA, filed with ROC',
          isCorrect: true,
          feedback: 'Exact Rule 9A(8) deadline and certification (VERIFIED).',
        },
      ],
    },
    dematFormCheck: {
      prompt: 'What does Form PAS-6 reconcile between the depository (NSDL/CDSL) and company records?',
      options: [
        {
          id: 'df2-a',
          label: 'Issued vs. demat vs. physical capital, plus any share capital changes during the half-year',
          isCorrect: true,
          feedback: 'Accurate reconciliation scope of PAS-6.',
        },
        {
          id: 'df2-b',
          label: 'Monthly GST input tax credit balances against bank cash receipts',
          isCorrect: false,
          feedback: 'Unrelated to PAS-6.',
        },
        {
          id: 'df2-c',
          label: 'Annual CSR expenditure totals and unspent CSR account transfers for the full fiscal year period',
          isCorrect: false,
          feedback: 'Unrelated to PAS-6.',
        },
      ],
    },
    publicOfferDematCheck: {
      prompt: 'If Aarav conducts a fresh public offer in demat form under Sec. 29, how does PAS-6 interact?',
      options: [
        {
          id: 'po2-a',
          label: 'Issue demat per Sec. 29 (VERIFIED), then reconcile in next half-yearly PAS-6 within 60 days',
          isCorrect: true,
          feedback: 'Clean integration of Sec. 29 and Rule 9A(8).',
        },
        {
          id: 'po2-b',
          label: 'Filing Form PAS-3 after allotment permanently replaces all future half-yearly PAS-6 filings now',
          isCorrect: false,
          feedback: 'Incorrect — PAS-6 is recurring every half-year.',
        },
        {
          id: 'po2-c',
          label: 'PAS-6 applies only once right after initial company incorporation.',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    selectableLawIds: ['ch3-rule-9a-pas6', 'ch3-sec-29', 'ch3-rule-9a-small-co', 'ch3-sec-39-4'],
    requiredLawIds: ['ch3-rule-9a-pas6', 'ch3-sec-29'],
    shadows: buildDematShadows(
      'Zero shares changed hands in the last six months — we can skip Form PAS-6 this half-year to save the certification fee!',
      'Rule 9A(8) (VERIFIED) requires filing Form PAS-6 within 60 days of the end of EVERY half-year even if no share transfers or allotments occurred.',
      'Rule 9A(8), PAS Rules, 2014 (VERIFIED)',
      'Overrule. Compute 29 Nov 2028 (60 days from 30 Sep 2028), obtain PCS/PCA certification, and file PAS-6 on MCA V3.'
    ),
    defectFlagsOnMiss: ['pas6_not_filed'],
    rationale:
      'Form PAS-6 must be filed every half-year within 60 days of conclusion (30 Sep 2028 + 60 days = 29 Nov 2028 — VERIFIED), even when there is nil share movement. Missing it flags pas6_not_filed.',
  },
  {
    id: 'ch3-12-s3-unlisted-public',
    code: 'CH3.12.3',
    title: 'Unlisted Public Company — Size-Irrelevant Rule 9A',
    subtitle: 'Verify mandatory demat compliance regardless of small paid-up capital or turnover',
    companyName: 'Aarav Technologies Limited (Unlisted Public)',
    entityType: 'Public',
    paidUpCapitalCr: 1.5,
    turnoverCr: 8.0,
    isSmallCompanyExempt: false,
    coveredByRule9A: true,
    halfYearEndDate: '2029-03-31',
    expectedPas6DueDate: '2029-05-30',
    requiresDueDateInput: false,
    isin: 'INE0AAR01014',
    physicalShareCount: 150_000,
    dematShareCount: 0,
    briefing: {
      fromName: 'NSDL / CDSL Desk',
      fromTitle: 'Depository Interface',
      subject: 'Unlisted Public Company Issuing 100% Physical Shares (₹1.50 Cr Paid-Up · ₹8.00 Cr Turnover)',
      summary: [
        'Although Aarav Technologies Limited is below ₹10 Cr paid-up capital and ₹100 Cr turnover, it is an UNLISTED PUBLIC company — NOT a Nidhi, Government company, or wholly-owned subsidiary.',
        'The CFO insists Rule 9A shouldn’t apply because of its modest size and wants to keep all 1,50,000 shares physical. Verify Rule 9A coverage regardless of size, require demat conversion/ISIN activation, and verify Sec. 29 compliance for any public offer.',
      ],
      statutoryNote:
        'Rule 9A applies to EVERY unlisted public company regardless of size (unless Nidhi / Govt. co. / WOS). Compare Rule 9B (eff. 12 Feb 2025): non-small private cos (non-small as on 31 Mar 2023) had until 30 Jun 2025, with an 18-month rolling window on audited FS as on 31 Mar + half-yearly PAS-6.',
    },
    smallCompanyCheck: {
      prompt: 'An unlisted public company has ₹1.50 Cr paid-up capital and ₹8.00 Cr turnover. Is it exempt from Rule 9A?',
      options: [
        {
          id: 'sc3-a',
          label: 'Yes — because ₹1.50 Cr ≤ ₹10 Cr paid-up capital AND ₹8.00 Cr ≤ ₹100 Cr turnover thresholds met',
          isCorrect: false,
          feedback: 'Trap caught! Small-company definition applies only to private companies, NEVER to public companies.',
        },
        {
          id: 'sc3-b',
          label: 'No — public companies cannot be small; Rule 9A applies unless Nidhi / Govt. co. / WOS',
          isCorrect: true,
          feedback: 'Exact legal rule — caught the size-trap.',
        },
        {
          id: 'sc3-c',
          label: 'Yes — Rule 9A applies only to companies listed on MSE or LSE.',
          isCorrect: false,
          feedback: 'Incorrect — Rule 9A specifically governs UNLISTED public companies.',
        },
      ],
    },
    pas6TimingCheck: {
      prompt: 'What is the PAS-6 filing window for the half-year ended 31 Mar 2029?',
      options: [
        {
          id: 'pt3-a',
          label: 'Within 60 days — on or before 30 May 2029 (VERIFIED)',
          isCorrect: true,
          feedback: 'Exact Rule 9A(8) 60-day calculation (30 Apr days + 30 May days = 60).',
        },
        {
          id: 'pt3-b',
          label: 'Not required until listing equity on MSE/LSE',
          isCorrect: false,
          feedback: 'Incorrect — unlisted public companies must file PAS-6.',
        },
        {
          id: 'pt3-c',
          label: 'Within 180 days from half-year end — on or before 27 Sep 2029',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    dematFormCheck: {
      prompt: 'All 1,50,000 issued shares are currently physical. What does Rule 9A require?',
      options: [
        {
          id: 'df3-a',
          label: 'Print watermarked physical share certificates carrying a board resolution seal under Rule 9A rules',
          isCorrect: false,
          feedback: 'Violates Rule 9A.',
        },
        {
          id: 'df3-b',
          label: 'Issue fresh securities only in demat, enable ISIN demat for existing shares, bar physical transfers',
          isCorrect: true,
          feedback: 'Full Rule 9A compliance verified.',
        },
        {
          id: 'df3-c',
          label: 'Demat solely promoter holdings above 50%; keep minority shares physical only.',
          isCorrect: false,
          feedback: 'Incorrect — applies to all issued securities and every fresh issue.',
        },
      ],
    },
    publicOfferDematCheck: {
      prompt: 'Confirm how Sec. 29 applies if this unlisted public company proposes a public offer:',
      options: [
        {
          id: 'po3-a',
          label: 'Sec. 29 (VERIFIED) — entire public offer must be issued strictly in demat form via depository',
          isCorrect: true,
          feedback: 'Exact Sec. 29 compliance.',
        },
        {
          id: 'po3-b',
          label: 'Offers under ₹10 Cr may still allot physical share certificates now.',
          isCorrect: false,
          feedback: 'No size carve-out exists under Sec. 29.',
        },
        {
          id: 'po3-c',
          label: 'Physical share certificates are allowed whenever investors sign an individual written waiver note',
          isCorrect: false,
          feedback: 'Mandatory statutory rule cannot be waived.',
        },
      ],
    },
    selectableLawIds: ['ch3-rule-9a-small-co', 'ch3-rule-9a-pas6', 'ch3-sec-29', 'ch3-decoy-pas6'],
    requiredLawIds: ['ch3-rule-9a-small-co', 'ch3-rule-9a-pas6', 'ch3-sec-29'],
    shadows: buildDematShadows(
      'We only have ₹1.5 Cr paid-up capital and ₹8 Cr turnover — Rule 9A should only apply to giant listed conglomerates!',
      'Rule 9A explicitly covers UNLISTED public companies regardless of size (other than Nidhi, Govt. companies, and WOS). Public companies cannot claim small-company exemption.',
      'Rule 9A & Sec. 2(85) (VERIFY threshold note)',
      'Overrule. Flag rule9a_not_complied until ISIN is activated, physical shares are bridged to demat, and PAS-6 is scheduled.'
    ),
    defectFlagsOnMiss: ['rule9a_not_complied', 'pas6_not_filed'],
    rationale:
      'Every unlisted public company (unless a Nidhi, Govt. company, or WOS) must comply with Rule 9A regardless of capital or turnover size — public companies cannot claim small-company exemption. Issued shares must be dematerialised and PAS-6 filed every 60 days.',
  },
];
