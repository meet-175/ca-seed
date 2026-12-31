import type {
  ComplianceFlagType,
  DraftClauseSpec,
  ExpertConsentRecord,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface ProspectusChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ProspectusBuildScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  entityType: 'Public';
  listed: boolean;
  eventDate: string;
  targetAmount: number;
  prospectusType: 'ordinary';
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    icdrOverlayNote: string;
  };
  /** 13 mandatory Sec. 26(1) prospectus sections checklist / drafting spec */
  mandatorySectionsList: {
    id: string;
    label: string;
    category: string;
    keywords: string[];
  }[];
  documentSpec: DraftClauseSpec;
  filingTimingCheck: {
    prompt: string;
    proposedCirculationDate: string;
    proposedFilingDate: string;
    options: ProspectusChoiceOption[];
  };
  expertConsentCheck: {
    prompt: string;
    defaultExperts: ExpertConsentRecord[];
    options: ProspectusChoiceOption[];
  };
  variationCheck: {
    prompt: string;
    options: ProspectusChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  /** Shadows (CFO, Merchant Banker, ROC Interface, Statutory Auditor) — 2–3 objections per scenario */
  shadows: ShadowAttendee[];
  defectFlagOnMiss?: ComplianceFlagType[];
  defectFlagTitle?: string;
  defectFlagDetail?: string;
  rationale: string;
}

export const MANDATORY_PROSPECTUS_SECTIONS = [
  { id: 'ms-issuer', label: 'Issuer Details (name, CIN, registered office, CS/CFO)', category: 'Core', keywords: ['issuer', 'cin', 'registered office', 'aarav'] },
  { id: 'ms-risk', label: 'Risk Factors (internal & external)', category: 'Disclosures', keywords: ['risk factor', 'risks'] },
  { id: 'ms-capital', label: 'Capital Structure (authorised, issued, paid-up, promoter holding)', category: 'Structure', keywords: ['capital structure', 'authorised', 'paid-up', 'equity'] },
  { id: 'ms-objects', label: 'Objects of the Issue (utilisation schedule)', category: 'Objects', keywords: ['objects', 'utilisation', 'utilization', 'expansion', '50 cr'] },
  { id: 'ms-terms', label: 'Terms of the Offer (price band, issue size, dates)', category: 'Offer', keywords: ['terms of the offer', 'offer terms', 'price', 'opening', 'closing'] },
  { id: 'ms-minsub', label: 'Minimum Subscription (90% threshold / refund rule)', category: 'Offer', keywords: ['minimum subscription', '90%'] },
  { id: 'ms-mgmt', label: 'Management & Directors (board, KMP, interests)', category: 'Governance', keywords: ['management', 'directors', 'board', 'kmp'] },
  { id: 'ms-fin', label: 'Financial Information (restated financials, ratios)', category: 'Financials', keywords: ['financial', 'restated', 'balance sheet', 'profit'] },
  { id: 'ms-lit', label: 'Outstanding Litigation & Material Defaults', category: 'Legal', keywords: ['litigation', 'default', 'disputes', 'pending'] },
  { id: 'ms-contracts', label: 'Material Contracts & Documents for Inspection', category: 'Legal', keywords: ['material contract', 'inspection'] },
  { id: 'ms-auditor', label: 'Auditor’s Report & Financial Certification', category: 'Reports', keywords: ['auditor', 'audit report', 'statutory auditor'] },
  { id: 'ms-expert', label: 'Expert Consents Statement (given & not withdrawn — Sec. 26(5))', category: 'Consents', keywords: ['expert consent', 'not withdrawn', 'written consent', '26(5)'] },
  { id: 'ms-listing', label: 'Listing Permission Statement (stock exchange approval)', category: 'Exchange', keywords: ['listing', 'stock exchange', 'permission'] },
];

export const CH3_3_PROSPECTUS_BUILD_SCENARIOS: ProspectusBuildScenario[] = [
  {
    id: 'ch3-3-s1-assembly',
    code: 'CH3.3.1',
    title: 'Prospectus Assembly — ₹50 Cr IPO (Aarav Public)',
    subtitle: 'Draft all 13 mandatory Sec. 26(1) prospectus sections with SEBI ICDR overlay',
    companyName: 'Aarav Technologies Limited',
    entityType: 'Public',
    listed: true,
    eventDate: '2027-07-10',
    targetAmount: 500_000_000,
    prospectusType: 'ordinary',
    briefing: {
      fromName: 'Rohan Mehta',
      fromTitle: 'Chief Financial Officer',
      subject: 'Draft Ordinary Prospectus — ₹50 Crore Initial Public Offer',
      summary: [
        'Aarav Technologies Private Limited has converted into a public company under Sec. 14 and now operates as Aarav Technologies Limited (proposed listed public company).',
        'Management plans to raise ₹50 Cr via an ordinary public offer prospectus to fund its second Gujarat manufacturing facility.',
        'Draft a complete prospectus skeleton covering all 13 mandatory statutory heads, confirm filing timing with the ROC before circulation, verify expert consents, and confirm Sec. 26(3) variation-of-terms discipline.',
      ],
      icdrOverlayNote:
        'VERIFY: Bare Section 26(1) is NOT exhaustive for listed entities. Cross-check every section against the current Schedule VI of SEBI (ICDR) Regulations, 2018 before filing.',
    },
    mandatorySectionsList: MANDATORY_PROSPECTUS_SECTIONS,
    documentSpec: {
      mode: 'draft',
      title: 'Draft Ordinary Prospectus Outline — 13 Mandatory Sections (Sec. 26(1))',
      instructions:
        'Draft Aarav Technologies Limited’s prospectus disclosures covering: issuer details, risk factors, capital structure, objects of the issue, terms of the offer, minimum subscription, management, financial information, litigation, material contracts, auditor’s report, expert consents, and listing permission statement. Evaluated blindly at Review.',
      placeholder:
        'PROSPECTUS — AARAV TECHNOLOGIES LIMITED (CIN, Registered Office)...\n1. Issuer Details & Management\n2. Risk Factors\n3. Capital Structure & Objects of the Issue (₹50 Cr)\n4. Terms of the Offer & Minimum Subscription (90%)\n5. Financial Information, Auditor’s Report & Litigation\n6. Material Contracts, Expert Consents (given & not withdrawn u/s 26(5)) & Listing Permission...',
      suggestedMinWords: 90,
      criteria: [
        {
          id: 'p-core-risk-cap',
          label: 'Issuer details, risk factors & capital structure',
          keywords: ['issuer', 'risk factor', 'capital structure', 'paid-up'],
          weight: 5,
          feedbackHint: 'Include issuer details (CIN/office), risk factors, and capital structure.',
        },
        {
          id: 'p-obj-terms-min',
          label: 'Objects of the issue, terms of the offer & minimum subscription (90%)',
          keywords: ['objects', 'terms of the offer', 'offer terms', 'minimum subscription', '90%'],
          weight: 5,
          feedbackHint: 'State objects of the ₹50 Cr issue, offer terms, and 90% minimum subscription.',
        },
        {
          id: 'p-mgmt-fin-lit',
          label: 'Management, restated financial info, litigation & material contracts',
          keywords: ['management', 'financial', 'litigation', 'material contract'],
          weight: 5,
          feedbackHint: 'Cover directors/management, financial information, outstanding litigation, and material contracts.',
        },
        {
          id: 'p-aud-exp-list',
          label: 'Auditor’s report, expert consents (not withdrawn) & listing permission',
          keywords: ['auditor', 'expert consent', 'not withdrawn', 'listing'],
          weight: 5,
          feedbackHint: 'Add auditor’s report, expert consent non-withdrawal statement (Sec. 26(5)), and stock exchange listing permission.',
        },
      ],
      modelAnswer:
        'Prospectus for Aarav Technologies Limited (ordinary prospectus, ₹50 Cr IPO, dated and signed by all directors). Includes: (1) Issuer details, CIN, registered office, CS/CFO; (2) Internal & external risk factors; (3) Capital structure (authorised, issued, paid-up, promoter holding); (4) Objects of the issue (₹50 Cr Gujarat plant expansion); (5) Terms of the offer (price band, size, opening/closing dates); (6) Minimum subscription (90% rule with refund fallback); (7) Management & Board disclosures; (8) Restated financial information; (9) Outstanding litigation & defaults; (10) Material contracts for inspection; (11) Statutory Auditor’s report; (12) Expert consents statement confirming written consent given and NOT withdrawn u/s 26(5); and (13) Stock exchange in-principle listing permission statement (plus SEBI ICDR Schedule VI overlay).',
    },
    filingTimingCheck: {
      prompt: 'When must the dated and signed copy of Aarav’s prospectus be filed with the ROC?',
      proposedCirculationDate: '2027-07-18',
      proposedFilingDate: '2027-07-15',
      options: [
        {
          id: 'ft-1',
          label: 'On or before publication — dated, signed by directors, filed with ROC first (valid 90 days)',
          isCorrect: true,
          feedback: 'Compliant under Sec. 26(2)/(4) (VERIFIED).',
        },
        {
          id: 'ft-2',
          label: 'Within 30 days after allotment, attached together with the Form PAS-3 return of allotment filing',
          isCorrect: false,
          feedback: 'Incorrect — PAS-3 is post-allotment; the prospectus must be filed BEFORE circulation.',
        },
        {
          id: 'ft-3',
          label: 'Only if retail subscription crosses 100% of total public issue size.',
          isCorrect: false,
          feedback: 'Filing before circulation is unconditional regardless of subscription outcome.',
        },
      ],
    },
    expertConsentCheck: {
      prompt: 'Which expert-consent disclosure is legally required inside the prospectus under Sec. 26(5)?',
      defaultExperts: [
        {
          id: 'exp-auditor',
          expertName: 'Engagement Partner Devika Sen (Devika Sen & Associates)',
          role: 'Statutory Auditor',
          statementIncluded: true,
          consentGiven: true,
          withdrawnBeforeCirculation: false,
          prospectusCorrected: true,
          consentDate: '2027-07-12',
        },
        {
          id: 'exp-valuer',
          expertName: 'R. K. Sharma (IBBI Registered Valuer)',
          role: 'Registered Valuer',
          statementIncluded: true,
          consentGiven: true,
          withdrawnBeforeCirculation: false,
          prospectusCorrected: true,
          consentDate: '2027-07-12',
        },
      ],
      options: [
        {
          id: 'ec-1',
          label: 'Each expert is independent, gave written consent, and has not withdrawn it pre-filing',
          isCorrect: true,
          feedback: 'Exact requirement of Sec. 26(5).',
        },
        {
          id: 'ec-2',
          label: 'Verbal consent recorded on a Zoom call suffices for including the statutory auditor report',
          isCorrect: false,
          feedback: 'Written consent and an explicit non-withdrawal statement in the prospectus are mandatory.',
        },
      ],
    },
    variationCheck: {
      prompt: 'After raising ₹50 Cr, the CFO wants to divert ₹12 Cr from Plant Expansion to buy a Mumbai commercial office (varying prospectus objects/contract terms). What is required?',
      options: [
        {
          id: 'vc-1',
          label: 'Pass SR in general meeting (Sec. 26(3) / Sec. 27), file MGT-14, and offer dissenting exit option',
          isCorrect: true,
          feedback: 'Compliant — prospectus terms/objects cannot be varied by Board Resolution alone.',
        },
        {
          id: 'vc-2',
          label: 'Pass a simple Board Resolution and disclose the object change in the next annual website PDF',
          isCorrect: false,
          feedback: 'Breaches statutory variation-of-terms protection under Sec. 26(3) / Sec. 27.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-26-1', 'ch3-sec-26-2', 'ch3-sec-26-3', 'ch3-sec-26-5', 'ch3-decoy-sebi-icdr', 'ch3-sec-42-1-2'],
    requiredLawIds: ['ch3-sec-26-1', 'ch3-sec-26-2', 'ch3-sec-26-5'],
    shadows: [
      {
        id: 'sh-s1-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Bare Section 26 is short — let’s skip litigation and risk-factor appendices to keep the booklet under 15 pages.',
          legalPoint: 'Sec. 26(1) mandates SEBI-specified disclosures; for listed entities, Schedule VI of SEBI ICDR is mandatory.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 26(1) & SEBI (ICDR) Regulations, 2018 (VERIFY Schedule VI)',
          csAdvice: 'Overrule. Bare Sec. 26 is not exhaustive — omitting litigation or risk factors breaches ICDR disclosure norms.',
        },
      },
      {
        id: 'sh-s1-cfo',
        role: 'CFO',
        name: 'Rohan Mehta',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
        objection: {
          text: 'Can we keep objects of the issue vague ("general corporate flexibility") so we don’t need a Special Resolution later?',
          legalPoint: 'Objects must be disclosed clearly; varying material contracts or objects later requires SR under Sec. 26(3) / Sec. 27.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 26(1) & Sec. 26(3) / Sec. 27, Companies Act, 2013',
          csAdvice: 'Overrule. Unallocated general corporate purposes are strictly capped under ICDR, and varying objects requires Special Resolution.',
        },
      },
      {
        id: 'sh-s1-aud',
        role: 'Statutory Auditor',
        name: 'Engagement Partner Devika Sen',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
      {
        id: 'sh-s1-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagOnMiss: ['public_offer_no_roc_filing', 'prospectus_no_expert_consent_statement'],
    defectFlagTitle: 'Prospectus assembly incomplete or missing statutory declarations',
    defectFlagDetail: 'One or more mandatory Sec. 26(1) sections, ROC filing checks, or Sec. 26(5) expert consent statements were missed.',
    rationale:
      'A public offer prospectus must satisfy all mandatory Sec. 26(1) heads (plus SEBI ICDR Schedule VI for listed issuers — marked VERIFY), be dated/signed/filed with ROC before circulation (Sec. 26(2)), include expert consent & non-withdrawal statements (Sec. 26(5)), and lock objects/contract terms against unilateral variation (Sec. 26(3) / Sec. 27).',
  },
  {
    id: 'ch3-3-s2-filing-trap',
    code: 'CH3.3.2',
    title: 'Filing-Before-Circulation Trap (Sec. 26(2))',
    subtitle: 'Refuse merchant banker’s proposal to circulate first and file with ROC after issue opens',
    companyName: 'Aarav Technologies Limited',
    entityType: 'Public',
    listed: true,
    eventDate: '2027-07-22',
    targetAmount: 500_000_000,
    prospectusType: 'ordinary',
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Fast-Track Launch: Circulate Prospectus Today, File with ROC Next Week',
      summary: [
        'To hit a tight market window, the merchant banker proposes emailing and publishing Aarav’s ₹50 Cr prospectus to institutional and retail desks immediately — and uploading the signed copy to the ROC portal three days AFTER the issue opens.',
        'Two directors have not yet signed the prospectus date page.',
        'Enforce Sec. 26(2)/(4) strictly: refuse premature circulation, require dating & signatures, and ensure ROC filing happens BEFORE publication.',
      ],
      icdrOverlayNote:
        'Companies (Amendment) Act, 2019 substituted "registration" with "filing" with the Registrar before publication. Issue must open/circulate within 90 days of filing.',
    },
    mandatorySectionsList: MANDATORY_PROSPECTUS_SECTIONS,
    documentSpec: {
      mode: 'draft',
      title: 'Draft Compliance Hold Notice — Blocking Pre-Filing Circulation',
      instructions:
        'Draft the Company Secretary / Board hold notice rejecting circulation prior to ROC filing, requiring the prospectus to be dated and signed by every director (or authorised attorney), noting the 90-day validity window, and recording expert consent statements.',
      placeholder:
        'HOLD NOTICE UNDER SECTION 26(2) — Circulation of the prospectus is prohibited prior to filing with the Registrar of Companies... [Cite dating, director signatures, ROC filing before publication, 90-day validity, and statutory penalty risk]',
      suggestedMinWords: 55,
      criteria: [
        {
          id: 't-refuse',
          label: 'Explicitly refuses circulation prior to ROC filing (Sec. 26(2))',
          keywords: ['refuse', 'prohibit', 'hold', 'before circulation', 'before publication', '26(2)'],
          weight: 5,
          feedbackHint: 'Direct an immediate hold blocking circulation before ROC filing.',
        },
        {
          id: 't-date-sign',
          label: 'Requires dating and signature by every named director / attorney',
          keywords: ['dated', 'signed', 'signature', 'director', 'attorney'],
          weight: 5,
          feedbackHint: 'Confirm prospectus must be dated and signed by every director/proposed director.',
        },
        {
          id: 't-90d',
          label: 'Notes 90-day validity window post-filing & ROC filing acknowledgment',
          keywords: ['90 day', '90-day', 'roc', 'registrar', 'acknowledg'],
          weight: 5,
          feedbackHint: 'State ROC filing acknowledgment and the 90-day issue validity limit.',
        },
        {
          id: 't-penalty',
          label: 'Flags Sec. 26(9) contravention penalty & expert consent check',
          keywords: ['penalty', 'consent', '26(5)', '26(9)', 'liable'],
          weight: 5,
          feedbackHint: 'Warn of statutory penalty/liability and confirm expert consent non-withdrawal.',
        },
      ],
      modelAnswer:
        'HOLD NOTICE: Under Section 26(2)/(4) of the Companies Act, 2013, Aarav Technologies Limited refuses the merchant banker’s request to circulate the ₹50 Cr prospectus prior to ROC filing. The prospectus must first be dated, signed by every person named as a director or proposed director (or duly authorised attorney), accompanied by Sec. 26(5) expert consents, and filed with the Registrar ON OR BEFORE publication/circulation. Once filed, the prospectus remains valid for 90 days. Issuing without filing attracts Sec. 26(9) monetary penalties on the company and every party knowingly involved.',
    },
    filingTimingCheck: {
      prompt: 'Merchant banker asks to circulate on 22 Jul 2027 and file with ROC on 25 Jul 2027. Your ruling?',
      proposedCirculationDate: '2027-07-22',
      proposedFilingDate: '2027-07-25',
      options: [
        {
          id: 'ft2-1',
          label: 'Refuse — ROC filing must be on or before circulation (after dating & signing)',
          isCorrect: true,
          feedback: 'Exact rule under Sec. 26(2)/(4).',
        },
        {
          id: 'ft2-2',
          label: 'Allow — a 3-day grace window applies to electronic PDFs sent to QIB desks',
          isCorrect: false,
          feedback: 'No grace window exists in Sec. 26 for electronic circulation.',
        },
      ],
    },
    expertConsentCheck: {
      prompt: 'Confirm expert consent status before submitting the signed copy to the ROC:',
      defaultExperts: [
        {
          id: 'exp-s2-aud',
          expertName: 'Engagement Partner Devika Sen',
          role: 'Statutory Auditor',
          statementIncluded: true,
          consentGiven: true,
          withdrawnBeforeCirculation: false,
          prospectusCorrected: true,
          consentDate: '2027-07-20',
        },
      ],
      options: [
        {
          id: 'ec2-1',
          label: 'Attach written consents and verify none withdrawn as of the ROC filing date',
          isCorrect: true,
          feedback: 'Correct — satisfies Sec. 26(5).',
        },
        {
          id: 'ec2-2',
          label: 'Collect the auditor’s consent after IPO closure and archive it internally',
          isCorrect: false,
          feedback: 'Consent must exist before filing/circulation.',
        },
      ],
    },
    variationCheck: {
      prompt: 'If the Board decides to alter a material underwriting contract disclosed in the prospectus AFTER filing, what is required?',
      options: [
        {
          id: 'vc2-1',
          label: 'Obtain SR in general meeting (Sec. 26(3) / Sec. 27) and update filing/disclosure',
          isCorrect: true,
          feedback: 'Correct — prevents unauthorised post-filing contract variation.',
        },
        {
          id: 'vc2-2',
          label: 'Let the merchant banker quietly hand-edit the filed PDF copy before allotment',
          isCorrect: false,
          feedback: 'Unlawful — breaches Sec. 26(2)/(3).',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-26-2', 'ch3-sec-26-1', 'ch3-sec-26-3', 'ch3-sec-26-5', 'ch3-form-mgt14'],
    requiredLawIds: ['ch3-sec-26-2', 'ch3-sec-26-5'],
    shadows: [
      {
        id: 'sh-s2-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'The 2019 amendment removed ROC "registration" — that means we don’t have to file with ROC before circulation anymore!',
          legalPoint: 'The 2019 amendment replaced "registration" with "filing", NOT abolition. Filing BEFORE publication remains mandatory.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 26(4), Companies Act, 2013 (2019 Amendment — VERIFIED)',
          csAdvice: 'Overrule. Filing with ROC on or before publication is still strictly mandatory.',
        },
      },
      {
        id: 'sh-s2-cfo',
        role: 'CFO',
        name: 'Rohan Mehta',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
        objection: {
          text: 'Two directors are travelling — let’s file an unsigned draft with ROC now and add signatures later.',
          legalPoint: 'Every person named as a director/proposed director (or duly authorised attorney) must sign before filing.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 26(4), Companies Act, 2013',
          csAdvice: 'Overrule. Unsigned filing is defective; use a written power of attorney if a director is travelling.',
        },
      },
      {
        id: 'sh-s2-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'System Alert: No SRN / filing acknowledgment exists for the prospectus dated 22 Jul 2027. Publication prior to filing triggers public_offer_no_roc_filing flag.',
          legalPoint: 'Circulation without prior ROC filing contravenes Sec. 26(2)/(4) & attracts Sec. 26(9) penalty.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 26(2)/(4) & Sec. 26(9), Companies Act, 2013',
          csAdvice: 'Sustain the ROC alert. Block circulation until filing acknowledgment is logged.',
        },
      },
    ],
    defectFlagOnMiss: ['public_offer_no_roc_filing'],
    defectFlagTitle: 'Public offer prospectus circulated without prior ROC filing',
    defectFlagDetail: 'Attempted to circulate Aarav’s prospectus before dating, signing, and filing with ROC under Sec. 26(2)/(4).',
    rationale:
      'Even after the Companies (Amendment) Act, 2019 changed "registration" to "filing", a dated and signed copy of the prospectus MUST be filed with the Registrar ON OR BEFORE its circulation/publication (Sec. 26(2)/(4)).',
  },
  {
    id: 'ch3-3-s3-expert-withdrawal',
    code: 'CH3.3.3',
    title: 'Expert Consent Withdrawal (Sec. 26(5))',
    subtitle: 'Statutory auditor withdraws consent before circulation — halt, correct & re-file',
    companyName: 'Aarav Technologies Limited',
    entityType: 'Public',
    listed: true,
    eventDate: '2027-07-28',
    targetAmount: 500_000_000,
    prospectusType: 'ordinary',
    briefing: {
      fromName: 'Engagement Partner Devika Sen',
      fromTitle: 'Statutory Auditor',
      subject: 'Notice of Withdrawal of Consent Under Section 26(5)',
      summary: [
        'Two days before Aarav’s ₹50 Cr prospectus is scheduled to be circulated to investors, the statutory auditor (an expert under Sec. 2(38)) delivers a written withdrawal of consent following an unresolved contingent-liability footnote dispute.',
        'The CFO asks to leave the auditor’s name and statement in the booklet because "the consent existed when we sent the PDF to the printer."',
        'Apply Sec. 26(5) strictly: halt circulation, remove/correct the statement, obtain fresh/updated audit clearance, and re-file before circulation.',
      ],
      icdrOverlayNote:
        'Under Sec. 2(38), "expert" includes engineer, valuer, chartered accountant, company secretary, cost accountant, and any person with power/authority to issue a certificate in pursuance of any law.',
    },
    mandatorySectionsList: MANDATORY_PROSPECTUS_SECTIONS,
    documentSpec: {
      mode: 'draft',
      title: 'Draft Corrected Expert Consent Clause & Withdrawal Action Note (Sec. 26(5))',
      instructions:
        'Draft the Board corrective memo responding to the statutory auditor’s pre-circulation withdrawal: halting publication, correcting the prospectus to remove/update the affected statement, inserting the mandatory non-withdrawal consent declaration only for consenting experts, and noting re-filing with ROC.',
      placeholder:
        'CORRECTIVE ACTION UNDER SECTION 26(5) — Following written withdrawal of consent by the Statutory Auditor prior to circulation... [Halt issue, correct prospectus, include consent & non-withdrawal statement only after resolution, re-file with ROC]',
      suggestedMinWords: 55,
      criteria: [
        {
          id: 'w-cite-26-5',
          label: 'Applies Sec. 26(5) expert consent & pre-circulation withdrawal rule',
          keywords: ['26(5)', 'withdraw', 'withdrawn', 'expert'],
          weight: 5,
          feedbackHint: 'Explicitly cite Sec. 26(5) and the auditor’s written withdrawal prior to circulation.',
        },
        {
          id: 'w-halt-correct',
          label: 'Halts circulation and mandates correction of the prospectus',
          keywords: ['halt', 'stop', 'correct', 'amend', 'remove', 'update'],
          weight: 5,
          feedbackHint: 'Stop circulation immediately and correct/remove the unconsented statement.',
        },
        {
          id: 'w-statement',
          label: 'Requires explicit statement that consenting experts gave & did NOT withdraw consent',
          keywords: ['statement', 'given', 'not withdrawn', 'written consent'],
          weight: 5,
          feedbackHint: 'Include the mandatory Sec. 26(5) statement of consent and non-withdrawal.',
        },
        {
          id: 'w-refile',
          label: 'Requires re-dating, re-signing & re-filing with ROC prior to circulation',
          keywords: ['re-file', 'refile', 'roc', 'registrar', 'before circulation'],
          weight: 5,
          feedbackHint: 'Corrected prospectus must be re-filed with ROC before circulation.',
        },
      ],
      modelAnswer:
        'Under Sec. 26(5) of the Companies Act, 2013, because Statutory Auditor Engagement Partner Devika Sen withdrew written consent before circulation/filing completion, the prospectus CANNOT be circulated with her report or statement intact. Aarav Technologies Limited halts circulation immediately, corrects the prospectus (resolving the contingent-liability disclosure and obtaining fresh written consent, or removing the statement), ensures an explicit statement confirming each named expert has given and has NOT withdrawn written consent, and re-dates, re-signs, and re-files the corrected prospectus with the Registrar before circulation.',
    },
    filingTimingCheck: {
      prompt: 'After correcting the prospectus for the auditor’s withdrawal, when must the corrected copy be filed with ROC?',
      proposedCirculationDate: '2027-08-05',
      proposedFilingDate: '2027-08-03',
      options: [
        {
          id: 'ft3-1',
          label: 'Re-file the corrected, dated, and signed prospectus with ROC before resuming circulation',
          isCorrect: true,
          feedback: 'Compliant under Sec. 26(2) & Sec. 26(5).',
        },
        {
          id: 'ft3-2',
          label: 'Circulate the original PDF immediately and mail an errata slip after the issue closes',
          isCorrect: false,
          feedback: 'Errata after issue close violates both Sec. 26(2) and Sec. 26(5).',
        },
      ],
    },
    expertConsentCheck: {
      prompt: 'Choose the legally compliant action for Engagement Partner Devika Sen’s withdrawal:',
      defaultExperts: [
        {
          id: 'exp-s3-aud',
          expertName: 'Engagement Partner Devika Sen (Devika Sen & Associates)',
          role: 'Statutory Auditor',
          statementIncluded: true,
          consentGiven: true,
          withdrawnBeforeCirculation: true,
          prospectusCorrected: false,
          consentDate: '2027-07-26',
          notes: 'Withdrawn pre-circulation over contingent liability footnote.',
        },
        {
          id: 'exp-s3-val',
          expertName: 'R. K. Sharma (IBBI Registered Valuer)',
          role: 'Registered Valuer',
          statementIncluded: true,
          consentGiven: true,
          withdrawnBeforeCirculation: false,
          prospectusCorrected: true,
          consentDate: '2027-07-20',
        },
      ],
      options: [
        {
          id: 'ec3-1',
          label: 'Halt issue, mark consent withdrawn, correct prospectus, get fresh consent or remove report',
          isCorrect: true,
          feedback: 'Exact compliance under Sec. 26(5).',
        },
        {
          id: 'ec3-2',
          label: 'Ignore the withdrawal notice because consent existed when the PDF went to the printer',
          isCorrect: false,
          feedback: 'Directly breaches Sec. 26(5) and triggers misstatement liability.',
        },
      ],
    },
    variationCheck: {
      prompt: 'If resolving the footnote dispute also changes a material contract term set out in the prospectus before allotment, what applies?',
      options: [
        {
          id: 'vc3-1',
          label: 'Follow Sec. 26(3) / Sec. 27 (SR post-allotment; amend & re-file if pre-circulation)',
          isCorrect: true,
          feedback: 'Accurate legal distinction.',
        },
        {
          id: 'vc3-2',
          label: 'CFO may unilaterally strike through contract clauses inside the printed prospectus',
          isCorrect: false,
          feedback: 'Unauthorised alteration breaches Sec. 26(3) and invalidates filing.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-26-5', 'ch3-sec-26-2', 'ch3-sec-26-3', 'ch3-sec-26-1', 'ch3-decoy-sebi-icdr'],
    requiredLawIds: ['ch3-sec-26-5', 'ch3-sec-26-2'],
    shadows: [
      {
        id: 'sh-s3-aud',
        role: 'Statutory Auditor',
        name: 'Engagement Partner Devika Sen',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'I have formally withdrawn my consent under Sec. 26(5). You may not circulate my report in the prospectus until the contingent-liability note is corrected.',
          legalPoint: 'Sec. 26(5) prohibits including an expert’s statement once consent is withdrawn before filing/circulation.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 26(5), Companies Act, 2013 (VERIFIED)',
          csAdvice: 'Sustain immediately. Halt circulation, correct the prospectus, and obtain fresh written consent.',
        },
      },
      {
        id: 'sh-s3-cfo',
        role: 'CFO',
        name: 'Rohan Mehta',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'kmp',
        objection: {
          text: 'Printing cost ₹18 lakh already — leave the auditor’s consent paragraph as-is and sort it out after the IPO closes.',
          legalPoint: 'Sunk printing cost cannot override Sec. 26(5) or misstatement liability under Sec. 34/35.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 26(5), Companies Act, 2013',
          csAdvice: 'Overrule. Circulating after withdrawal exposes directors to severe civil and criminal liability.',
        },
      },
      {
        id: 'sh-s3-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Just delete the sentence saying "consent has not been withdrawn" — then nobody can accuse us of lying.',
          legalPoint: 'Sec. 26(5) REQUIRES an affirmative consent & non-withdrawal statement for every expert statement included.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 26(5), Companies Act, 2013',
          csAdvice: 'Overrule. Deleting the statement violates Sec. 26(5) and triggers prospectus_no_expert_consent_statement flag.',
        },
      },
    ],
    defectFlagOnMiss: ['prospectus_no_expert_consent_statement'],
    defectFlagTitle: 'Prospectus missing valid Sec. 26(5) expert consent statement / withdrawal fix',
    defectFlagDetail: 'Statutory auditor withdrew consent pre-circulation, yet prospectus was not corrected or lacked mandatory non-withdrawal statement.',
    rationale:
      'Under Sec. 26(5) (VERIFIED), a prospectus may include an expert’s statement only if written consent is given and NOT withdrawn before delivery to the Registrar. If withdrawn before circulation, publication must halt and the prospectus must be corrected and re-filed.',
  },
];
