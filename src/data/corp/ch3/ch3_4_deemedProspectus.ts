import type {
  ComplianceFlagType,
  DraftClauseSpec,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface DeemedChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface DeemedProspectusScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  offerorType: 'company' | 'member';
  eventDate: string;
  targetAmount: number;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  classificationCheck: {
    prompt: string;
    options: DeemedChoiceOption[];
  };
  offerorDistinctionCheck: {
    prompt: string;
    options: DeemedChoiceOption[];
  };
  documentSpec: DraftClauseSpec;
  filingCheck: {
    prompt: string;
    circulationDate: string;
    options: DeemedChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

export const CH3_4_DEEMED_PROSPECTUS_SCENARIOS: DeemedProspectusScenario[] = [
  {
    id: 'ch3-4-s1-company-ofs',
    code: 'CH3.4.1',
    title: 'Offer for Sale by Company (Sec. 25)',
    subtitle: 'Allotment to issuing house for onward public sale triggers deemed prospectus',
    companyName: 'Aarav Technologies Limited',
    offerorType: 'company',
    eventDate: '2027-08-10',
    targetAmount: 300_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker (Issuing House)',
      subject: 'Wholesale Allotment Followed by Public Sale Brochure',
      summary: [
        'Aarav Technologies Limited (public company) allots ₹30 Cr of equity shares to FinBridge Capital (an issuing house) with the explicit understanding that FinBridge will re-offer those shares to the general public within 45 days using a glossy "Offer Brochure".',
        'FinBridge claims the brochure is a mere secondary-market marketing flyer — not a prospectus — so neither Sec. 26 contents nor Sec. 34–36 liabilities apply.',
        'Evaluate the document under Sec. 25(1)–(3) and enforce deemed-prospectus compliance before circulation.',
      ],
      statutoryNote:
        'Sec. 25(1) (VERIFIED): Any document offering allotted securities for sale to the public is a deemed prospectus. Offered within 6 months or before full consideration paid triggers the statutory presumption.',
    },
    classificationCheck: {
      prompt: 'How does the Companies Act, 2013 classify FinBridge’s "Offer Brochure"?',
      options: [
        {
          id: 'c1-1',
          label: 'Deemed prospectus u/s 25(1) — Sec. 26 contents and Sec. 34–36 liability apply',
          isCorrect: true,
          feedback: 'Exact rule under Sec. 25(1).',
        },
        {
          id: 'c1-2',
          label: 'Exempt secondary-market flyer outside Chapter III since FinBridge is not issuer',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 25 specifically closes the issuing-house loophole.',
        },
        {
          id: 'c1-3',
          label: 'Private placement offer letter (Form PAS-4) to retail public',
          isCorrect: false,
          feedback: 'Inviting the general public via brochure cannot be treated as a PAS-4 private placement.',
        },
      ],
    },
    offerorDistinctionCheck: {
      prompt: 'Which statutory section governs an offer for sale arranged via the company / issuing house vs existing members?',
      options: [
        {
          id: 'd1-1',
          label: 'Sec. 25 covers company/issuing-house offers for sale; Sec. 28 covers existing members',
          isCorrect: true,
          feedback: 'Clean distinction between Sec. 25 and Sec. 28.',
        },
        {
          id: 'd1-2',
          label: 'Sec. 28 covers primary allotments by the company; Sec. 25 covers promoter sales only',
          isCorrect: false,
          feedback: 'That reverses Sec. 25 and Sec. 28.',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Deemed Prospectus Compliance Clause (Sec. 25 & Sec. 26)',
      instructions:
        'Draft the operative compliance statement confirming the Offer Brochure is a deemed prospectus u/s 25(1), incorporating Sec. 26 disclosures, net consideration received by Aarav, contract inspection details, ROC filing prior to circulation, and Sec. 34–36 liability attachment.',
      placeholder:
        'DEEMED PROSPECTUS STATEMENT (SECTION 25): This offer document issued by FinBridge Capital for securities allotted by Aarav Technologies Limited... [Include: Sec. 26 matters, net consideration, contract inspection time/place, ROC filing before circulation, Sec. 34–36 liability]',
      suggestedMinWords: 55,
      criteria: [
        {
          id: 'dp1-c1',
          label: 'Recognises document as deemed prospectus u/s 25(1)',
          keywords: ['deemed prospectus', '25(1)', 'sec. 25', 'section 25'],
          weight: 5,
          feedbackHint: 'Explicitly designate the brochure a deemed prospectus under Sec. 25(1).',
        },
        {
          id: 'dp1-c2',
          label: 'Includes net consideration & contract inspection details (Sec. 25(2)–(3))',
          keywords: ['net consideration', 'net amount', 'consideration', 'inspection', 'contract'],
          weight: 5,
          feedbackHint: 'State net amount received/to be received by Aarav and time/place to inspect the allotment contract.',
        },
        {
          id: 'dp1-c3',
          label: 'Confirms Sec. 26 disclosures & filing with ROC before circulation',
          keywords: ['26', 'roc', 'registrar', 'before circulation', 'filed'],
          weight: 5,
          feedbackHint: 'Mandate Sec. 26 statement and ROC filing prior to circulation.',
        },
        {
          id: 'dp1-c4',
          label: 'Confirms Sec. 34–36 civil/criminal liability attachment',
          keywords: ['34', '35', '36', 'liability', 'misstatement'],
          weight: 5,
          feedbackHint: 'Note that Sec. 34–36 misstatement liability attaches to the issuing house and issuer.',
        },
      ],
      modelAnswer:
        'This document offering shares of Aarav Technologies Limited for sale to the public through FinBridge Capital within 6 months of allotment is a deemed prospectus under Section 25(1). It carries all Section 26 disclosures, states the net consideration received/to be received by Aarav (₹30 Cr), specifies the time and place where the allotment contract may be inspected, is signed and filed with the ROC prior to circulation, and attracts full liability under Sections 34–36.',
    },
    filingCheck: {
      prompt: 'When must the signed deemed prospectus be filed with the ROC?',
      circulationDate: '2027-08-20',
      options: [
        {
          id: 'f1-1',
          label: 'On or before circulation (20 Aug 2027), signed per Sec. 25 & Sec. 26',
          isCorrect: true,
          feedback: 'Compliant — deemed prospectus must be filed before circulation.',
        },
        {
          id: 'f1-2',
          label: 'No ROC filing needed because FinBridge already purchased the shares wholesale',
          isCorrect: false,
          feedback: 'Triggers deemed_prospectus_not_filed compliance flag.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-25-1', 'ch3-sec-25-2-3', 'ch3-sec-28', 'ch3-sec-26-1', 'ch3-sec-26-2'],
    requiredLawIds: ['ch3-sec-25-1', 'ch3-sec-25-2-3', 'ch3-sec-26-2'],
    shadows: [
      {
        id: 'sh-34s1-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'We only bought the shares wholesale and are reselling them in 45 days — a marketing brochure isn’t a prospectus!',
          legalPoint: 'Offer to the public within 6 months triggers the statutory Sec. 25 presumption of deemed prospectus.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 25(1)–(2), Companies Act, 2013',
          csAdvice: 'Overrule immediately. Re-selling within 6 months raises the presumption of public-offer intent; full Sec. 26 & 34–36 rules apply.',
        },
      },
      {
        id: 'sh-34s1-buyer',
        role: 'Retail Buyer',
        name: 'Neha Verma',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'sh-34s1-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagsOnMiss: ['deemed_prospectus_missing_sec26_statement', 'deemed_prospectus_not_filed'],
    rationale:
      'Under Sec. 25(1), any document through which securities allotted by a company are offered for sale to the public (presumed if within 6 months or unpaid) is a deemed prospectus carrying full Sec. 26 disclosures, filing before circulation, and Sec. 34–36 liability.',
  },
  {
    id: 'ch3-4-s2-member-ofs',
    code: 'CH3.4.2',
    title: 'Offer for Sale by Promoter / Existing Members (Sec. 28)',
    subtitle: 'Promoter selling existing shares to the public creates a deemed prospectus u/s 28',
    companyName: 'Aarav Technologies Limited',
    offerorType: 'member',
    eventDate: '2027-08-18',
    targetAmount: 200_000_000,
    briefing: {
      fromName: 'Vikram Aarav',
      fromTitle: 'Promoter & Existing Shareholder',
      subject: 'Secondary Stake Sale — ₹20 Cr Promoter Offer Document',
      summary: [
        'Promoter Vikram Aarav wants to liquidate ₹20 Cr of his existing equity shares to outside public investors through an online offer document issued in consultation with the Board.',
        'Vikram argues: "This is only a private sale between the promoter and a few investors — it’s not a public offer, and no new shares are being issued!"',
        'Apply Sec. 28: confirm it is a deemed prospectus, verify Sec. 26 contents, filing prior to circulation, Sec. 34–36 liability, and reimbursement of company expenses by the selling member.',
      ],
      statutoryNote:
        'Sec. 28 (VERIFIED): Offer for sale of existing shares by members in consultation with the Board is a deemed prospectus; selling members reimburse company expenses (Sec. 28(3)).',
    },
    classificationCheck: {
      prompt: 'If the promoter’s document invites the public to buy his existing shares, how is it classified?',
      options: [
        {
          id: 'c2-1',
          label: 'Deemed prospectus u/s 28 — Sec. 26 contents & Sec. 34–36 liability attach',
          isCorrect: true,
          feedback: 'Exact statutory rule under Sec. 28(1)–(2).',
        },
        {
          id: 'c2-2',
          label: 'Pure personal bilateral share transfer exempt from Companies Act Chapter III',
          isCorrect: false,
          feedback: 'A bilateral transfer is exempt, NOT a document inviting the public to buy.',
        },
      ],
    },
    offerorDistinctionCheck: {
      prompt: 'Who bears the transaction/filing expenses when existing members sell via Sec. 28 Offer for Sale?',
      options: [
        {
          id: 'd2-1',
          label: 'Selling member(s) reimburse all company expenses incurred (Sec. 28(3))',
          isCorrect: true,
          feedback: 'Correct rule under Sec. 28(3).',
        },
        {
          id: 'd2-2',
          label: 'The company permanently absorbs all personal promoter selling expenses',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 28(3) requires reimbursement by selling members.',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Sec. 28 Offer-for-Sale Compliance Clause (Member Exit)',
      instructions:
        'Draft the compliance directive confirming the promoter’s offer document is a deemed prospectus under Sec. 28, carries Sec. 26 contents and Sec. 34–36 liability, requires ROC filing prior to circulation, and confirms expense reimbursement by Vikram Aarav.',
      placeholder:
        'OFFER FOR SALE BY MEMBER (SECTION 28): The offer document for ₹20 Cr existing shares held by Promoter Vikram Aarav... [State deemed prospectus, Sec. 26 contents, ROC filing before circulation, Sec. 34–36 liability, expense reimbursement u/s 28(3)]',
      suggestedMinWords: 55,
      criteria: [
        {
          id: 'dp2-c1',
          label: 'Applies Sec. 28 deemed prospectus status to member’s offer for sale',
          keywords: ['sec. 28', 'section 28', 'deemed prospectus', 'member'],
          weight: 5,
          feedbackHint: 'Cite Sec. 28 making the member’s public offer document a deemed prospectus.',
        },
        {
          id: 'dp2-c2',
          label: 'Requires full Sec. 26 disclosures & filing with ROC before circulation',
          keywords: ['26', 'roc', 'registrar', 'before circulation', 'file'],
          weight: 5,
          feedbackHint: 'Include Sec. 26 contents and prior ROC filing.',
        },
        {
          id: 'dp2-c3',
          label: 'Confirms Sec. 34–36 misstatement liability attaches',
          keywords: ['34', '35', '36', 'liability'],
          weight: 5,
          feedbackHint: 'Explicitly state Sec. 34–36 liability attaches.',
        },
        {
          id: 'dp2-c4',
          label: 'Requires reimbursement of company expenses by selling member (Sec. 28(3))',
          keywords: ['reimburse', 'expense', '28(3)', 'selling member', 'promoter'],
          weight: 5,
          feedbackHint: 'Require Vikram Aarav to reimburse all company expenses u/s 28(3).',
        },
      ],
      modelAnswer:
        'Because Promoter Vikram Aarav’s document invites the public to purchase ₹20 Cr of existing shares in consultation with the Board, it is a deemed prospectus under Section 28(1). All Section 26 disclosures, filing with the ROC prior to circulation, and Sections 34–36 liability provisions apply. Pursuant to Section 28(3), Vikram Aarav shall reimburse the company for all expenses incurred in connection with the offer for sale.',
    },
    filingCheck: {
      prompt: 'Before publishing the promoter’s Offer for Sale document online, what must happen?',
      circulationDate: '2027-08-28',
      options: [
        {
          id: 'f2-1',
          label: 'Board consultation, Sec. 26 statement & ROC filing by 28 Aug 2027',
          isCorrect: true,
          feedback: 'Compliant under Sec. 28 read with Sec. 26.',
        },
        {
          id: 'f2-2',
          label: 'Publish immediately and file Form SH-4 after buyers transfer cash',
          isCorrect: false,
          feedback: 'SH-4 is for individual transfer deeds, not replacing ROC prospectus filing.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-28', 'ch3-sec-25-1', 'ch3-sec-26-1', 'ch3-sec-26-2', 'ch3-sec-42-1-2'],
    requiredLawIds: ['ch3-sec-28', 'ch3-sec-26-2'],
    shadows: [
      {
        id: 'sh-34s2-prom',
        role: 'Promoter',
        name: 'Vikram Aarav',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'This is only a private sale between the promoter and a few investors — it’s not a public offer.',
          legalPoint: 'If the document invites the public to buy, it is a deemed prospectus under Sec. 28 regardless of how the promoter labels it.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 28(1), Companies Act, 2013 (VERIFIED)',
          csAdvice: 'Overrule. An open/public invitation document is a deemed prospectus attracting Sec. 26 contents and Sec. 34–36 liability.',
        },
      },
      {
        id: 'sh-34s2-buyer',
        role: 'Buyer',
        name: 'Meera Joshi',
        silhouette: 'shareholder',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'sh-34s2-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'sh-34s2-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagsOnMiss: ['deemed_prospectus_missing_sec26_statement', 'deemed_prospectus_not_filed'],
    rationale:
      'Under Sec. 28 (VERIFIED), an offer for sale of existing shares by members in consultation with the Board is a deemed prospectus whenever the document invites the public to buy — attracting Sec. 26 contents, ROC filing before circulation, Sec. 34–36 liability, and expense reimbursement by selling members.',
  },
  {
    id: 'ch3-4-s3-statement-of-details',
    code: 'CH3.4.3',
    title: 'Statement of Details Audit (Sec. 25(2)–(3))',
    subtitle: 'Reject a bare 2-page offer letter lacking the full Sec. 26 & Sec. 25(3) statement',
    companyName: 'Aarav Technologies Limited',
    offerorType: 'company',
    eventDate: '2027-08-25',
    targetAmount: 150_000_000,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Draft 2-Page "Offer Letter" Ready for Public Distribution',
      summary: [
        'The issuing house submits a bare 2-page offer letter showing only share price (₹250) and application bank details — omitting the full Sec. 26 disclosures, net consideration received by Aarav, and the time/place to inspect the underlying allotment contract.',
        'Audit the document under Sec. 25(2)–(3) (note: VERIFY exact sub-rule/sub-section numbering against current bare Act).',
      ],
      statutoryNote:
        'VERIFY: Confirm exact sub-section/sub-rule mapping of Sec. 25(2) vs Sec. 25(3) for statement of details (net consideration + contract inspection time/place + Sec. 26 disclosures).',
    },
    classificationCheck: {
      prompt: 'Can a bare 2-page offer letter satisfy Sec. 25 when inviting the public to purchase securities?',
      options: [
        {
          id: 'c3-1',
          label: 'No — lacks Sec. 26 disclosures & Sec. 25(2)–(3) details (consideration, inspection)',
          isCorrect: true,
          feedback: 'Correct — triggers deemed_prospectus_missing_sec26_statement if released.',
        },
        {
          id: 'c3-2',
          label: 'Yes — price and bank account details suffice for any public offer under ₹20 Cr',
          isCorrect: false,
          feedback: 'There is no ₹20 Cr exemption from Sec. 25/26 statement requirements.',
        },
      ],
    },
    offerorDistinctionCheck: {
      prompt: 'Who must sign a Sec. 25 deemed prospectus issued by a corporate issuing house / firm?',
      options: [
        {
          id: 'd3-1',
          label: '≥ 2 directors of issuing house (or half of partners), plus company Sec. 26 signatures',
          isCorrect: true,
          feedback: 'Exact signing requirement for Sec. 25 deemed prospectuses.',
        },
        {
          id: 'd3-2',
          label: 'Any junior sales executive at the issuing house using an authorised email disclaimer',
          isCorrect: false,
          feedback: 'Insufficient signatory authority under Sec. 25(3).',
        },
      ],
    },
    documentSpec: {
      mode: 'draft',
      title: 'Draft Missing Sec. 25(2)–(3) & Sec. 26 Statement Addendum',
      instructions:
        'Draft the mandatory addendum converting the bare 2-page offer letter into a compliant deemed prospectus — covering net consideration, contract inspection time/place, key Sec. 26 heads (risks, financials, litigation, consents), and proper signatory block.',
      placeholder:
        'STATUTORY ADDENDUM — DEEMED PROSPECTUS (SEC. 25(2)–(3) READ WITH SEC. 26)... [Add: net consideration received by Aarav, time/place for contract inspection, Sec. 26 core disclosures, directors/partners signatures & ROC filing]',
      suggestedMinWords: 55,
      criteria: [
        {
          id: 'dp3-c1',
          label: 'Rejects bare offer letter & incorporates full Sec. 26 statement',
          keywords: ['26', 'reject', 'bare', 'disclosure', 'risk', 'financial'],
          weight: 5,
          feedbackHint: 'Mandate full Sec. 26 disclosures (risks, financials, litigation, consents).',
        },
        {
          id: 'dp3-c2',
          label: 'States net consideration received / to be received by company',
          keywords: ['net consideration', 'net amount', 'consideration', '15 cr'],
          weight: 5,
          feedbackHint: 'State net consideration received or to be received by Aarav.',
        },
        {
          id: 'dp3-c3',
          label: 'Specifies time & place for inspection of underlying contract',
          keywords: ['inspection', 'time', 'place', 'contract'],
          weight: 5,
          feedbackHint: 'Disclose time and place where the allotment contract can be inspected.',
        },
        {
          id: 'dp3-c4',
          label: 'Proper signatory block (2 directors / half partners) & ROC filing',
          keywords: ['two directors', '2 directors', 'partners', 'sign', 'roc'],
          weight: 5,
          feedbackHint: 'Include Sec. 25 signatory requirements and ROC filing before circulation.',
        },
      ],
      modelAnswer:
        'The bare 2-page offer letter is non-compliant. Before filing or circulation, attach the complete Section 26 statement (risk factors, capital structure, restated financials, auditor report, litigation, expert consents) plus the Section 25(2)–(3) statement of details: (a) net consideration received/to be received by Aarav (₹15 Cr); and (b) time and place where the allotment contract may be inspected. Execute with signatures of at least two directors of the issuing house (or half of partners if a firm) and file with ROC before circulation.',
    },
    filingCheck: {
      prompt: 'Choose the right action before the merchant banker distributes the 2-page letter:',
      circulationDate: '2027-09-02',
      options: [
        {
          id: 'f3-1',
          label: 'Block distribution until Sec. 26 + Sec. 25(2)–(3) statement is signed & filed with ROC',
          isCorrect: true,
          feedback: 'Prevents both missing-statement and unfiled-deemed-prospectus flags.',
        },
        {
          id: 'f3-2',
          label: 'Circulate the 2-page letter now and keep underlying contract details strictly private',
          isCorrect: false,
          feedback: 'Directly violates Sec. 25(2)–(3) and Sec. 26.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-25-2-3', 'ch3-sec-25-1', 'ch3-sec-26-1', 'ch3-sec-26-2', 'ch3-sec-28'],
    requiredLawIds: ['ch3-sec-25-2-3', 'ch3-sec-26-1'],
    shadows: [
      {
        id: 'sh-34s3-mb',
        role: 'Merchant Banker',
        name: 'Kabir Malhotra',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Retail investors don’t read 100 pages — send them the bare 2-page price sheet and keep the allotment contract confidential.',
          legalPoint: 'Sec. 25(2)–(3) mandates disclosing net consideration and contract inspection time/place alongside Sec. 26 details.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 25(2)–(3), Companies Act, 2013 (VERIFY sub-rule)',
          csAdvice: 'Overrule. Withholding net consideration or contract inspection details violates Sec. 25.',
        },
      },
      {
        id: 'sh-34s3-roc',
        role: 'ROC Interface',
        name: 'MCA V3 Scrutiny Desk',
        silhouette: 'silent_observer',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Defect Flag: Bare offer letter lacks the Sec. 26 statement of details and proper Sec. 25 signatory block.',
          legalPoint: 'Defective deemed prospectus cannot be filed or circulated.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 25 & Sec. 26, Companies Act, 2013',
          csAdvice: 'Sustain the ROC objection and hold circulation until the full statement is appended.',
        },
      },
      {
        id: 'sh-34s3-buyer',
        role: 'Buyer',
        name: 'Neha Verma',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    defectFlagsOnMiss: ['deemed_prospectus_missing_sec26_statement'],
    rationale:
      'A bare offer letter cannot bypass Sec. 25(2)–(3) (VERIFY exact sub-rule). It must carry the full Sec. 26 statement plus net consideration and time/place of contract inspection, signed properly and filed with ROC prior to circulation.',
  },
];
