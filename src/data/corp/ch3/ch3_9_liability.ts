import type { ShadowAttendee } from '../../../types/corp/companyLedger';

export interface LiabilityChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface LiabilityScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  caseType: 'sec_34_criminal' | 'sec_35_civil' | 'sec_36_fraudulent';
  companyName: string;
  eventDate: string;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  liablePersonsPool: {
    id: string;
    label: string;
    isLiable: boolean;
  }[];
  defenceOptions: {
    id: string;
    label: string;
    isApplicable: boolean;
  }[];
  classificationCheck: {
    prompt: string;
    options: LiabilityChoiceOption[];
  };
  compensationCheck: {
    prompt: string;
    options: LiabilityChoiceOption[];
  };
  penaltySummary: string;
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  objectionShadowId: string;
  rationale: string;
}

function buildTribunalShadows(
  objectorId: string,
  objectorText: string,
  objectorLegalPoint: string,
  objectorCitation: string,
  objectorCsAdvice: string
): ShadowAttendee[] {
  const roster: ShadowAttendee[] = [
    {
      id: 'sh-t-investor',
      role: 'Claimant · Retail Investor',
      name: 'Priya Singh',
      silhouette: 'shareholder',
      stance: objectorId === 'sh-t-investor' ? 'object' : 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-t-promoter',
      role: 'Defendant · Promoter',
      name: 'Vikram Shah',
      silhouette: 'chairman',
      stance: objectorId === 'sh-t-promoter' ? 'object' : 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-t-director',
      role: 'Defendant · Director',
      name: 'Ananya Rao',
      silhouette: 'independent_director',
      stance: objectorId === 'sh-t-director' ? 'object' : 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'director',
    },
    {
      id: 'sh-t-mb',
      role: 'Defendant · Merchant Banker',
      name: 'Kabir Malhotra',
      silhouette: 'md',
      stance: objectorId === 'sh-t-mb' ? 'object' : 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-t-expert',
      role: 'Defendant · Expert (Valuer)',
      name: 'Dr. S. Kulkarni',
      silhouette: 'auditor',
      stance: objectorId === 'sh-t-expert' ? 'object' : 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-t-roc',
      role: 'ROC Interface',
      name: 'MCA Prosecution Desk',
      silhouette: 'silent_observer',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-t-chair',
      role: 'Tribunal Chair',
      name: 'Hon. NCLT Bench Member',
      silhouette: 'tribunal_registrar',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'external',
    },
  ];

  return roster.map((s) =>
    s.id === objectorId
      ? {
          ...s,
          objection: {
            text: objectorText,
            legalPoint: objectorLegalPoint,
            isSustained: false,
            correctResponseId: 'overrule',
            citation: objectorCitation,
            csAdvice: objectorCsAdvice,
          },
        }
      : s
  );
}

export const CH3_9_LIABILITY_SCENARIOS: LiabilityScenario[] = [
  {
    id: 'ch3-9-s1-sec34-criminal',
    code: 'CH3.9.1',
    title: 'Sec. 34 — Criminal Liability for Misstatement',
    subtitle: 'Identify liable persons and evaluate statutory defences for misleading prospectus',
    caseType: 'sec_34_criminal',
    companyName: 'Aarav Technologies Limited',
    eventDate: '2028-03-10',
    briefing: {
      fromName: 'MCA Prosecution Desk',
      fromTitle: 'Registrar of Companies Interface',
      subject: 'Show-Cause Proceeding: Misleading Capacity Claim in IPO Prospectus',
      summary: [
        'Aarav’s filed IPO prospectus overstated its Gujarat factory’s commissioned capacity as "100% operational" when line-2 machinery had not yet cleared safety trials.',
        'One independent director resigned and formally withdrew consent before the prospectus was issued; the promoter and board majority signed and authorised the issue. Identify all liable persons and valid Sec. 34 defences.',
      ],
      statutoryNote:
        'Sec. 34(1) liable persons (VERIFIED) · Sec. 34(2) / proviso defences (VERIFIED): criminal liability under Sec. 447 applies unless statement was immaterial or person had reasonable grounds to believe it was true (or withdrew consent / lacked knowledge before issue).',
    },
    liablePersonsPool: [
      { id: 'lp-company', label: 'The Company (Aarav Technologies Ltd.)', isLiable: true },
      { id: 'lp-directors', label: 'Directors who authorised the prospectus', isLiable: true },
      { id: 'lp-promoters', label: 'Promoters', isLiable: true },
      { id: 'lp-authorisers', label: 'Persons who authorised the issue of prospectus', isLiable: true },
      { id: 'lp-bystander', label: 'Unrelated junior canteen contractor', isLiable: false },
    ],
    defenceOptions: [
      { id: 'def-withdrew', label: 'Withdrew consent in writing before issue of prospectus', isApplicable: true },
      { id: 'def-noknow', label: 'Issued without his knowledge or consent (with prompt public notice)', isApplicable: true },
      { id: 'def-reasonable', label: 'Had reasonable grounds to believe the statement was true', isApplicable: true },
      { id: 'def-didntread', label: 'Signed blindly without reading the prospectus', isApplicable: false },
    ],
    classificationCheck: {
      prompt: 'How is this misleading prospectus claim classified under Chapter III?',
      options: [
        {
          id: 'c1-34',
          label: 'Sec. 34 — Criminal liability for prospectus misstatement (u/s 447)',
          isCorrect: true,
          feedback: 'Exact classification under Sec. 34 (VERIFIED).',
        },
        {
          id: 'c1-35',
          label: 'Internal HR grievance; no Companies Act remedy',
          isCorrect: false,
          feedback: 'Incorrect — statutory misstatement liability attaches.',
        },
        {
          id: 'c1-29',
          label: 'Technical dematerialisation breach under Sec. 29 depositories rules only',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    compensationCheck: {
      prompt: 'How do Sec. 34 criminal sanctions differ from Sec. 35 civil compensation?',
      options: [
        {
          id: 'cm1-1',
          label: 'Sec. 34 punishes authorisers (Sec. 447); investor loss recovery sits u/s 35',
          isCorrect: true,
          feedback: 'Accurate distinction between criminal sanction and civil compensation.',
        },
        {
          id: 'cm1-2',
          label: 'Sec. 34 prosecution automatically bars any investor civil suit u/s 35',
          isCorrect: false,
          feedback: 'Incorrect — criminal and civil proceedings may run independently.',
        },
      ],
    },
    penaltySummary: 'Sec. 34 triggers prosecution under Sec. 447 (fraud) unless statutory defences are proven.',
    selectableLawIds: ['ch3-sec-34-1', 'ch3-sec-34-2', 'ch3-sec-35-1', 'ch3-sec-36'],
    requiredLawIds: ['ch3-sec-34-1', 'ch3-sec-34-2'],
    shadows: buildTribunalShadows(
      'sh-t-director',
      'I never read the capacity page I signed — so I should automatically get off free!',
      'Not reading a signed prospectus is NOT a statutory defence under Sec. 34/35. A director must prove reasonable grounds to believe the statement was true, withdrawal of consent before issue, or issue without knowledge/consent.',
      'Sec. 34 & Sec. 35(2), Companies Act, 2013 (VERIFIED)',
      'Overrule. Reject "did not read it" and apply only the statutory defences: consent withdrawn, no knowledge/consent, or reasonable belief.'
    ),
    objectionShadowId: 'sh-t-director',
    rationale:
      'Under Sec. 34(1) (VERIFIED), the company, directors, promoters, and persons authorising the prospectus face criminal liability (Sec. 447) for untrue/misleading statements or omissions. Only statutory defences (VERIFIED) — immateriality, reasonable grounds to believe truth, withdrawal of consent before issue, or issue without knowledge/consent — exempt a defendant.',
  },
  {
    id: 'ch3-9-s2-sec35-civil',
    code: 'CH3.9.2',
    title: 'Sec. 35 — Civil Liability & Compensation',
    subtitle: 'Assess investor reliance, loss compensation, and expert/director defences',
    caseType: 'sec_35_civil',
    companyName: 'Aarav Technologies Limited',
    eventDate: '2028-03-18',
    briefing: {
      fromName: 'Priya Singh',
      fromTitle: 'Claimant · Retail Investor',
      subject: 'Civil Compensation Claim for Loss on ₹4 Lakh IPO Subscription',
      summary: [
        'Investor Priya Singh subscribed ₹4 lakh in Aarav’s IPO relying on an inflated patent valuation published in the prospectus. When corrected, the share price dropped 40% and she suffered a ₹1.6 lakh loss.',
        'Evaluate who is civilly liable under Sec. 35, how reliance/causation affects compensation, and which defences resemble Sec. 34.',
      ],
      statutoryNote:
        'Sec. 35(1) civil compensation (VERIFY exact quantification wording): liable persons must compensate subscribers for loss or damage sustained by relying on the misleading statement; Sec. 35(2) offers parallel statutory defences.',
    },
    liablePersonsPool: [
      { id: 'lp-company', label: 'The Company (Aarav Technologies Ltd.)', isLiable: true },
      { id: 'lp-directors', label: 'Directors / proposed directors at issue time', isLiable: true },
      { id: 'lp-promoters', label: 'Promoters', isLiable: true },
      { id: 'lp-expert', label: 'Expert who gave the inflated valuation consent', isLiable: true },
      { id: 'lp-retail', label: 'Unrelated retail shareholder who bought 10 shares', isLiable: false },
    ],
    defenceOptions: [
      { id: 'def-withdrew', label: 'Withdrew consent before issue of prospectus', isApplicable: true },
      { id: 'def-noknow', label: 'Prospectus issued without knowledge or consent + public notice', isApplicable: true },
      { id: 'def-reasonable', label: 'Reasonable grounds to believe expert statement was true', isApplicable: true },
      { id: 'def-market', label: 'Stock market volatility cancels all misstatement claims', isApplicable: false },
    ],
    classificationCheck: {
      prompt: 'Which statutory remedy addresses Priya’s ₹1.6 lakh subscription loss?',
      options: [
        {
          id: 'c2-35',
          label: 'Sec. 35 — Civil compensation for subscribers suffering loss from misstatement',
          isCorrect: true,
          feedback: 'Correct — Sec. 35 governs civil compensation.',
        },
        {
          id: 'c2-36',
          label: 'Sec. 27 variation-of-objects postal ballot petition filed with ROC only',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    compensationCheck: {
      prompt: 'How does reliance factor into Sec. 35 civil compensation?',
      options: [
        {
          id: 'cm2-1',
          label: 'Payable to subscribers who relied on misstatement for loss caused — reliance matters',
          isCorrect: true,
          feedback: 'Accurate Sec. 35(1) civil compensation principle (VERIFY exact quantification phrasing).',
        },
        {
          id: 'cm2-2',
          label: 'Any non-subscriber bystander who read the prospectus can claim double damages',
          isCorrect: false,
          feedback: 'Incorrect — claimant must have subscribed acting on the misleading prospectus.',
        },
      ],
    },
    penaltySummary: 'Civil liability to compensate subscribers for loss/damage sustained (+ personal unlimited liability u/s 35(3) if fraudulent intent proven).',
    selectableLawIds: ['ch3-sec-35-1', 'ch3-sec-34-1', 'ch3-sec-34-2', 'ch3-sec-36'],
    requiredLawIds: ['ch3-sec-35-1', 'ch3-sec-34-2'],
    shadows: buildTribunalShadows(
      'sh-t-promoter',
      'We only have to pay back investors if they can prove a criminal conviction first!',
      'Incorrect. Sec. 35 civil compensation is independent of Sec. 34 criminal conviction — subscribers who relied on the misleading statement and sustained loss may claim directly under Sec. 35.',
      'Sec. 35(1), Companies Act, 2013 (VERIFY quantification)',
      'Overrule. Civil liability under Sec. 35 stands independently of criminal prosecution under Sec. 34.'
    ),
    objectionShadowId: 'sh-t-promoter',
    rationale:
      'Under Sec. 35(1) (VERIFY), subscribers who relied on misleading prospectus statements and suffered loss/damage may recover civil compensation from the company, directors, promoters, experts, and authorising persons — subject to Sec. 35(2) statutory defences.',
  },
  {
    id: 'ch3-9-s3-sec36-fraudulent',
    code: 'CH3.9.3',
    title: 'Sec. 36 — Fraudulently Inducing Investments',
    subtitle: 'Distinguish deliberate criminal fraud (Sec. 36) from Sec. 34 and Sec. 35',
    caseType: 'sec_36_fraudulent',
    companyName: 'Aarav Technologies Limited',
    eventDate: '2028-03-25',
    briefing: {
      fromName: 'Hon. NCLT Bench Member',
      fromTitle: 'Tribunal Chair',
      subject: 'Deliberate Fabrication of Export Order Book by CFO to Induce Subscriptions',
      summary: [
        'Forensic emails reveal the CFO knowingly forged ₹40 Cr of fake export contracts and circulated misleading forecasts during roadshows AND in prospectus notes specifically to induce investors to subscribe.',
        'Distinguish Sec. 36 (fraudulent inducement — knowingly/recklessly deceptive) from Sec. 34 (prospectus misstatement) and Sec. 35 (civil compensation).',
      ],
      statutoryNote:
        'Sec. 36 penalty (VERIFY exact current Sec. 36 / Sec. 447 wording): knowing or reckless false/deceptive statement or deliberate concealment to induce investment triggers Sec. 447 fraud penalties.',
    },
    liablePersonsPool: [
      { id: 'lp-cfo', label: 'CFO who knowingly fabricated contracts & forecasts', isLiable: true },
      { id: 'lp-company', label: 'The Company (if acting through directing mind)', isLiable: true },
      { id: 'lp-promoters', label: 'Promoters complicit in deliberate concealment', isLiable: true },
      { id: 'lp-independent', label: 'Director who resigned & withdrew consent before issue', isLiable: false },
    ],
    defenceOptions: [
      { id: 'def-withdrew', label: 'Withdrew consent before issue & had zero involvement in fabrication', isApplicable: true },
      { id: 'def-noknow', label: 'No knowledge/consent & acted promptly to notify public', isApplicable: true },
      { id: 'def-reasonable', label: 'Reasonable belief that audited statement was accurate (no recklessness)', isApplicable: true },
      { id: 'def-growth', label: 'Claiming "every startup exaggerates forecasts"', isApplicable: false },
    ],
    classificationCheck: {
      prompt: 'How do you classify the CFO’s KNOWING fabrication to induce subscriptions?',
      options: [
        {
          id: 'c3-36',
          label: 'Sec. 36 — Fraudulent inducement (u/s 447), distinct from Sec. 34 & Sec. 35',
          isCorrect: true,
          feedback: 'Exact statutory distinction across Sec. 34, 35, and 36.',
        },
        {
          id: 'c3-35only',
          label: 'Sec. 35 civil compensation alone — deliberate fabrication carries no fraud',
          isCorrect: false,
          feedback: 'Incorrect — knowing fabrication to induce investment triggers Sec. 36 fraud.',
        },
      ],
    },
    compensationCheck: {
      prompt: 'Can affected investors ALSO pursue civil remedies alongside Sec. 36 fraud prosecution?',
      options: [
        {
          id: 'cm3-1',
          label: 'Yes — Sec. 36 (u/s 447) runs alongside Sec. 35 & Sec. 35(3) personal liability',
          isCorrect: true,
          feedback: 'Correct — parallel civil and criminal accountability.',
        },
        {
          id: 'cm3-2',
          label: 'No — filing Sec. 36 permanently extinguishes investor civil recovery rights',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    penaltySummary: 'Sec. 36 attracts punishment under Sec. 447 for fraud (VERIFY exact current imprisonment & fine slabs).',
    selectableLawIds: ['ch3-sec-36', 'ch3-sec-34-1', 'ch3-sec-35-1', 'ch3-sec-34-2'],
    requiredLawIds: ['ch3-sec-36', 'ch3-sec-34-1', 'ch3-sec-35-1'],
    shadows: buildTribunalShadows(
      'sh-t-mb',
      'Because the fake forecast was mostly repeated on roadshows instead of page 1 of the prospectus, Sec. 36 cannot apply!',
      'Incorrect. Sec. 36 applies to ANY knowing or reckless false, deceptive, or misleading statement, promise, or forecast made to induce investment — not solely printed prospectus clauses.',
      'Sec. 36, Companies Act, 2013 (VERIFY current penalty wording)',
      'Overrule. Sec. 36 reaches roadshow forecasts and deliberate concealment aimed at inducing investment.'
    ),
    objectionShadowId: 'sh-t-mb',
    rationale:
      'Sec. 36 (VERIFY exact current penalty wording) targets anyone knowingly or recklessly making false/deceptive statements or deliberately concealing material facts to induce investment — distinct from Sec. 34 (prospectus misstatement) and Sec. 35 (civil compensation to subscribers).',
  },
];
