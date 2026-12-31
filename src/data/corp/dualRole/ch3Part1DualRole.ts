import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH3_PART1_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'pa1',
    code: 'PA1',
    title: 'Route Triage (Sec. 23 & 42)',
    handoffArtifact: {
      type: 'note',
      title: 'Route Compliance Memo — Public Offer vs. Private Placement (Sec. 23 & 42)',
      content:
        'Prepared by CM: Confirmed private company Aarav cannot invite the public u/s 23(2) & 2(68)(iii) without Sec. 14 conversion. Mapped permitted routes (rights/bonus/private placement ≤200 per security per FY excluding QIBs & ESOPs u/r 14(2)) and public-company dual routes u/s 23(1) with SEBI ICDR overlay for listed entities.',
    },
    bmBriefing:
      'Review the CM’s Route Compliance Memo and choose between private placement, rights issue, and Sec. 14 conversion to raise ₹50 Cr.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-pa1-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Route Memo. Can Aarav (Pvt Ltd) issue a retail prospectus for ₹50 Cr today?',
        requiredCitations: ['Sec. 23(2)', 'Sec. 2(68)(iii)'],
        correct: ['Reject: private cos must convert u/s 14 before public offers.', 'Sec. 23(2) · 14', 'Correct. Sec. 2(68)(iii) and Sec. 23(2) bar private companies from public invitations until Articles are altered and Sec. 14 conversion completes.'],
        distractors: [
          ['Approve: retail portals count as private friends if invite-only.', 'Sec. 23(2)', 'Public portal circulation always violates Sec. 2(68)(iii) and Sec. 42(7).'],
          ['Approve: file PAS-3 in advance to waive conversion requirements.', 'Sec. 42(8)', 'PAS-3 is a post-allotment return, never a waiver for a public offer.'],
          ['Approve: keep Pvt status since ₹50 Cr is under ₹100 Cr turnover.', 'Sec. 23(2)', 'Turnover size never exempts a private company from the public-offer ban.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-pa1-bm-d2',
        prompt: 'To raise capital privately without converting, the CFO proposes 210 equity investors (15 QIBs, 20 ESOPs). Board call?',
        requiredCitations: ['Sec. 42(2)', 'Rule 14(2) PAS'],
        correct: ['Approve: net count is 175 after QIB and ESOP exclusions.', 'Rule 14(2) PAS', 'Correct. Under Rule 14(2), QIBs and ESOP employees are excluded from the 200-person per security per FY cap (210 − 15 − 20 = 175 ≤ 200).'],
        distractors: [
          ['Reject: gross headcount always caps at 150 regardless of type.', 'Rule 14(2) PAS', 'Statutory limit is 200 per kind of security per FY, excluding QIBs & ESOPs.'],
          ['Split into 300 HNI invites across June and December tranches.', 'Sec. 42(2)', 'The 200 cap aggregates across the entire FY; tranching never resets it.'],
          ['Approve unlimited retail WhatsApp invites under private label.', 'Sec. 42(7)', 'Relabelling or public marketing breaches Sec. 42(7) and triggers deemed public offer.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-pa1-bm-standalone',
      prompt: 'Standalone Board Review — Which capital-raising route is barred for a private company?',
      requiredCitations: ['Sec. 23(2)', 'Sec. 2(68)(iii)'],
      correct: ['Public invitation via prospectus to retail investors nationwide.', 'Sec. 23(2)', 'Correct. Private companies may raise funds via rights/bonus issues or Sec. 42 private placements, never public invitations.'],
      distractors: [
        ['Rights issue offered proportionally to existing equity holders.', 'Sec. 23(2)(a)', 'Rights issues are expressly allowed under Sec. 23(2)(a) and Sec. 62(1)(a).'],
        ['Bonus issue capitalising free reserves for current shareholders.', 'Sec. 23(2)(a)', 'Bonus issues are permitted u/s 63 (though they raise zero fresh cash).'],
        ['Private placement to 120 identified investors with prior SR.', 'Sec. 23(2)(b)', 'Permitted under Sec. 42 with prior SR, PAS-4, PAS-5, and separate bank account.'],
      ],
    }),
  },
  {
    scenarioId: 'pa2',
    code: 'PA2',
    title: 'Private Placement (Sec. 42)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Rule 14 Register & Sec. 42 Execution Pack (PAS-4 / PAS-5 / MGT-14)',
      content:
        'Prepared by CM: Verified Board-identified offeree list, prior SR + explanatory statement (MGT-14 within 30d), serially numbered PAS-4 & master PAS-5 register, dedicated separate scheduled bank account (no cash, zero pre-PAS-3 use), 60-day allotment / 15-day refund (+12% p.a.), and 15-day PAS-3 filing.',
    },
    bmBriefing:
      'Review the CM’s Rule 14 Register before authorising PAS-4 dispatch, bank-account controls, and allotment timing.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-pa2-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Rule 14 Pack. May the CFO spend investor money from the separate bank account before PAS-3 is filed?',
        requiredCitations: ['Sec. 42(4)'],
        correct: ['Reject: funds stay locked in separate bank until PAS-3 filing.', 'Sec. 42(4)', 'Correct. Application monies cannot be utilised for any purpose other than adjustment on allotment or refund until Form PAS-3 is filed with ROC.'],
        distractors: [
          ['Approve: up to 50% may fund payroll once cheques clear bank.', 'Sec. 42(4)', 'Zero utilisation is allowed before filing Form PAS-3 with the Registrar.'],
          ['Approve: transfer funds into operating account after Board vote.', 'Sec. 42(3)–(4)', 'Monies must stay segregated in the separate scheduled bank account.'],
          ['Approve: private companies are exempt from PAS-3 lock-in rules.', 'Sec. 42(4)', 'Sec. 42(4) applies equally to private and public placements.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-pa2-bm-d2',
        prompt: 'If valuation delays push allotment past Day 60, what action must the Board authorise immediately?',
        requiredCitations: ['Sec. 42(6)'],
        correct: ['Refund full application money in 15 days (else 12% p.a.).', 'Sec. 42(6)', 'Correct. Failing to allot within 60 days requires refund within 15 days; late refunds carry 12% p.a. interest from expiry of the 60th day.'],
        distractors: [
          ['Grant a unilateral 30-day extension via circulating Board note.', 'Sec. 42(6)', 'The Board cannot extend the statutory 60-day allotment clock.'],
          ['Retain funds indefinitely as interest-free shareholder advances.', 'Sec. 42(6)', 'Retaining unallotted money attracts Sec. 73 deposit default & 12% interest.'],
          ['Convert unallotted receipts into unsecured vendor trade credits.', 'Sec. 42(6)', 'Application monies may only be adjusted on allotment or refunded.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-pa2-bm-standalone',
      prompt: 'Standalone Board Review — Within how many days of private-placement allotment must PAS-3 be filed?',
      requiredCitations: ['Sec. 42(8)'],
      correct: ['Within 15 days of allotment (not the 30-day general rule).', 'Sec. 42(8)', 'Correct. Sec. 42(8) prescribes a tighter 15-day PAS-3 filing deadline for private placements (with ₹1,000/day penalty up to ₹25 lakh).'],
      distractors: [
        ['Within 60 days along with the quarterly GST return summary.', 'Sec. 42(8)', '60 days is the allotment window, not the PAS-3 filing window.'],
        ['Within 90 days after the statutory auditor completes sign-off.', 'Sec. 42(8)', 'PAS-3 cannot wait 90 days for audit completion.'],
        ['Within 30 days of passing the initial EGM Special Resolution.', 'Sec. 117(3)', '30 days from SR is the MGT-14 deadline, not PAS-3.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_3',
    code: 'CH3.3',
    title: 'Prospectus Build (Sec. 26)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Draft Prospectus Checklist & Expert Consent Ledger (Sec. 26)',
      content:
        'Prepared by CM: Assembled mandatory Sec. 26(1) disclosures (dates, signatures, objects, capital structure, litigations, SEBI ICDR overlay), confirmed ROC filing copy delivered before publication (Sec. 26(4)), 90-day issue window (Sec. 26(8)), and verified independent expert consents u/s 26(5).',
    },
    bmBriefing:
      'Approve the final Draft Prospectus Checklist before directors sign, checking expert independence and ROC pre-publication filing.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-3-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Prospectus Checklist. An expert withdraws written consent before ROC delivery. Board action?',
        requiredCitations: ['Sec. 26(5)'],
        correct: ['Hold filing and remove the expert report until re-verified.', 'Sec. 26(5)', 'Correct. Under Sec. 26(5), an expert statement cannot appear if consent is withdrawn in writing before delivery of the prospectus to the Registrar.'],
        distractors: [
          ['Keep the report since the expert signed an earlier email draft.', 'Sec. 26(5)', 'Written withdrawal before ROC delivery cancels consent immediately.'],
          ['Publish first and seek fresh expert ratification post-listing.', 'Sec. 26(5)', 'Post-facto ratification cannot cure an unauthorised expert statement.'],
          ['Replace the expert’s name with the CFO’s personal signature.', 'Sec. 26(5)', 'An officer cannot masquerade as an independent technical expert.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-3-bm-d2',
        prompt: 'Once a signed prospectus is delivered to the Registrar, within what window must the issue open?',
        requiredCitations: ['Sec. 26(8)'],
        correct: ['Within 90 days from the date of delivery to the Registrar.', 'Sec. 26(8)', 'Correct. Under Sec. 26(8), no prospectus is valid if issued more than 90 days after filing a copy with the Registrar.'],
        distractors: [
          ['Within 180 days from the date of the initial Board resolution.', 'Sec. 26(8)', 'Statutory validity is 90 days from ROC delivery, not 180 days.'],
          ['Within 15 days of receiving exchange in-principle marketing nod.', 'Sec. 26(8)', '15 days is the PAS-3 private placement clock, not prospectus validity.'],
          ['Indefinitely for up to three financial years like a bank bond.', 'Sec. 26(8)', 'Even a Shelf Prospectus (Sec. 31) caps at 1 year, ordinary at 90 days.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-3-bm-standalone',
      prompt: 'Standalone Board Review — Who may NOT act as an independent expert giving a Sec. 26(5) statement?',
      requiredCitations: ['Sec. 26(5)'],
      correct: ['Any person engaged or interested in formation or management.', 'Sec. 26(5)', 'Correct. An expert must be unconnected with the formation, promotion, or management of the company to prevent conflicted valuations.'],
      distractors: [
        ['An independent registered valuer holding zero company shares.', 'Sec. 26(5)', 'Unconnected registered valuers qualify as experts under Sec. 26(5).'],
        ['An external chartered engineer unrelated to any promoter.', 'Sec. 26(5)', 'Independent engineers qualify if written consent is obtained.'],
        ['A neutral cost accountant reviewing plant feasibility data.', 'Sec. 26(5)', 'Independent professionals may give consented expert statements.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_4',
    code: 'CH3.4',
    title: 'Deemed Prospectus & OFS (Sec. 25 & 28)',
    handoffArtifact: {
      type: 'note',
      title: 'Deemed Prospectus & Member OFS Compliance Note (Sec. 25 & 28)',
      content:
        'Prepared by CM: Tested Sec. 25(2) presumptions (re-offer within 6 months of allotment OR consideration not fully received by company), attached Sec. 26 disclosures plus net consideration & inspection location (Sec. 25(3)), and documented Sec. 28 promoter OFS Board authorisation & expense reimbursement.',
    },
    bmBriefing:
      'Vette an investment-bank bulk allotment re-sold to retail buyers and confirm whether promoter OFS costs fall on sellers or the company.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-4-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Note. Shares allotted to an issuing house are offered to the public 4 months later. Status?',
        requiredCitations: ['Sec. 25(1)–(2)'],
        correct: ['Deemed prospectus: attach Sec. 26 details plus net consideration.', 'Sec. 25(1)–(2)', 'Correct. Offering within 6 months triggers the Sec. 25(2)(a) presumption, treating the offer document as a prospectus with full Sec. 26 and 34–36 liability.'],
        distractors: [
          ['Exempt secondary trade since the issuing house owns title.', 'Sec. 25(2)(a)', 'The 6-month presumption squarely defeats the secondary-trade argument.'],
          ['Private placement requiring only a Form PAS-5 internal register.', 'Sec. 25(1)', 'Offers made to the public through intermediaries are deemed prospectuses.'],
          ['Informal brochure exempt from director liability and signatures.', 'Sec. 25(3)', 'Two directors (or half of firm partners) must sign the deemed prospectus.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-4-bm-d2',
        prompt: 'Existing promoters ask the company to bear their Sec. 28 Offer-for-Sale marketing fees. Board governance decision?',
        requiredCitations: ['Sec. 28(3)'],
        correct: ['Approve only if sellers reimburse expenses per Sec. 28(3).', 'Sec. 28(3)', 'Correct. Under Sec. 28(3), selling members must reimburse the company for all expenses incurred in offering their shares to the public.'],
        distractors: [
          ['Absorb all promoter exit fees permanently from IPO proceeds.', 'Sec. 28(3)', 'Charging private seller exit fees to the company violates Sec. 28(3).'],
          ['Waive reimbursement silently without Board or AGM disclosures.', 'Sec. 28(3)', 'Undisclosed promoter benefit breaches fiduciary and statutory duties.'],
          ['Pay double brokerage from CSR reserves earmarked for education.', 'Sec. 135', 'CSR funds can never subsidise shareholder share-sale expenses.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-4-bm-standalone',
      prompt: 'Standalone Board Review — Besides Sec. 26 disclosures, what extra fact must a deemed prospectus state u/s 25(3)?',
      requiredCitations: ['Sec. 25(3)'],
      correct: ['Net consideration received by company and contract inspection place.', 'Sec. 25(3)', 'Correct. Sec. 25(3) mandates disclosing net amount received/receivable and time/place where the underlying allotment contract may be inspected.'],
      distractors: [
        ['Personal residential telephone numbers of every retail bidder.', 'Sec. 25(3)', 'Retail bidder contact data is not a Sec. 25(3) disclosure item.'],
        ['Projected stock-exchange share price five years post-listing.', 'Sec. 25(3)', 'Guaranteeing future market prices is improper and prohibited.'],
        ['Names of the issuing house’s private office lease landlords.', 'Sec. 25(3)', 'Intermediary landlord details are irrelevant under Sec. 25(3).'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_5',
    code: 'CH3.5',
    title: 'Demat, Ad & Abridged (Sec. 29, 30 & 33)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Public Offer Marketing & Abridged Prospectus Guardrails (Sec. 29, 30 & 33)',
      content:
        'Prepared by CM: Confirmed mandatory demat form for public offer u/s 29, reviewed launch advertisements for Sec. 30 mandatory items (MOA objects, member liability, share capital, signatories & shares subscribed, capital structure), and ensured Form PAS-2 abridged prospectus accompanies every application form (Sec. 33).',
    },
    bmBriefing:
      'Approve the IPO launch campaign only after verifying demat readiness, Sec. 30 advertisement disclosures, and Sec. 33 abridged prospectus attachment.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-5-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Marketing Guardrails. Marketing wants a 1-line ad saying "Best IPO of 2027 — Apply Now". Board ruling?',
        requiredCitations: ['Sec. 30'],
        correct: ['Block ad: must state MOA objects, liability & capital details.', 'Sec. 30', 'Correct. Sec. 30 mandates that any prospectus advertisement disclose objects, member liability, share capital, MOA signatories/shares, and capital structure.'],
        distractors: [
          ['Approve ad: teaser slogans are exempt from Companies Act rules.', 'Sec. 30', 'Every published advertisement of a prospectus triggers Sec. 30.'],
          ['Approve if a QR code links to an unfiled draft presentation.', 'Sec. 30', 'Mandatory Sec. 30 particulars must appear in the advertisement itself.'],
          ['Switch the headline to promise guaranteed 30% listing gains.', 'Sec. 34', 'Unfounded return guarantees trigger misstatement liability u/s 34–36.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-5-bm-d2',
        prompt: 'Under Sec. 33, when is the company excused from attaching Form PAS-2 (abridged prospectus) to an application form?',
        requiredCitations: ['Sec. 33(1) proviso'],
        correct: ['Bona fide underwriting invite or non-public offer to investors.', 'Sec. 33(1) proviso', 'Correct. Sec. 33(1) proviso exempts bona fide invitations to enter underwriting agreements and securities not offered to the public.'],
        distractors: [
          ['Whenever retail demand crosses 2x subscription on day one.', 'Sec. 33(1)', 'High demand never excuses omitting the abridged prospectus.'],
          ['Whenever the application form is printed on recycled paper.', 'Sec. 33(1)', 'Paper format does not waive Sec. 33 statutory investor protection.'],
          ['Whenever the Board votes to save brochure printing expenses.', 'Sec. 33(1)', 'Cost savings never override the ₹50,000 per-default Sec. 33 penalty.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-5-bm-standalone',
      prompt: 'Standalone Board Review — In what form MUST every public offer of securities be made u/s 29(1)?',
      requiredCitations: ['Sec. 29(1)(a)'],
      correct: ['Dematerialised form only via Depositories Act, 1996.', 'Sec. 29(1)(a)', 'Correct. Sec. 29(1) requires every company making a public offer to issue securities exclusively in dematerialised form.'],
      distractors: [
        ['Physical paper share certificates mailed via registered post.', 'Sec. 29(1)', 'Physical issuance is barred for public offers under Sec. 29(1).'],
        ['Investor choice between paper certificates or digital wallet.', 'Sec. 29(1)', 'Sec. 29 mandates demat-only issuance for public offers.'],
        ['Bearer share warrants exchangeable for cash at bank desks.', 'Sec. 29(1)', 'Bearer warrants are prohibited for Indian company equity offers.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_6',
    code: 'CH3.6',
    title: 'Shelf Prospectus (Sec. 31)',
    handoffArtifact: {
      type: 'note',
      title: 'Shelf Prospectus Validity & Form PAS-2 IM Checklist (Sec. 31 & Rule 10)',
      content:
        'Prepared by CM: Confirmed eligible issuer class (SEBI-specified public FIs / banks / issuers), 1-year validity clock from opening date of FIRST offer, mandatory Form PAS-2 Information Memorandum filed 1 month prior to second/subsequent offer disclosing new charges & financial changes, plus refund option for advance applicants.',
    },
    bmBriefing:
      'Authorise Tranche 2 under the Board’s Shelf Prospectus by confirming the 1-year expiry ceiling and material-change Information Memorandum (PAS-2).',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-6-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Shelf Note. Tranche 1 opened 14 months ago. Can the Board launch Tranche 2 using the same Shelf Prospectus?',
        requiredCitations: ['Sec. 31(1)'],
        correct: ['Reject: Shelf validity expires 1 year after first offer opens.', 'Sec. 31(1)', 'Correct. A Shelf Prospectus stays valid for a maximum of 1 year from the opening date of the first offer; Tranche 2 needs a fresh prospectus.'],
        distractors: [
          ['Approve: Shelf validity runs 2 years from ROC filing stamp.', 'Sec. 31(1)', 'Maximum period is strictly 1 year from first offer opening date.'],
          ['Approve if CFO attaches a brief letter noting zero new debt.', 'Sec. 31(1)', 'An Information Memorandum cannot extend an expired Shelf Prospectus.'],
          ['Extend validity automatically by passing an Ordinary Resolution.', 'Sec. 31(1)', 'Shareholder resolutions cannot override the 1-year statutory cap.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-6-bm-d2',
        prompt: 'Before Tranche 2 (within 1 year), a fresh ₹25 Cr bank charge was created. What must PAS-2 provide to investors who paid advance money?',
        requiredCitations: ['Sec. 31(2) proviso'],
        correct: ['Intimate changes and refund within 15 days if withdrawn.', 'Sec. 31(2) proviso', 'Correct. Advance applicants must be notified of material changes and refunded within 15 days if they choose to withdraw their application.'],
        distractors: [
          ['Lock advance monies permanently with zero withdrawal option.', 'Sec. 31(2) proviso', 'Sec. 31(2) expressly protects advance applicants’ withdrawal right.'],
          ['Disclose the new charge quietly inside next year’s MGT-7.', 'Sec. 31(2)', 'PAS-2 must report new charges 1 month before the subsequent offer.'],
          ['Forfeit 10% processing fee from any withdrawing investor.', 'Sec. 31(2) proviso', 'Full application money must be refunded within 15 days on withdrawal.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-6-bm-standalone',
      prompt: 'Standalone Board Review — When must the Information Memorandum (Form PAS-2) be filed with ROC u/s 31(2)?',
      requiredCitations: ['Sec. 31(2)', 'Rule 10 PAS'],
      correct: ['Within 1 month prior to the issue of the subsequent offer.', 'Sec. 31(2) · R.10', 'Correct. Rule 10 prescribes filing PAS-2 with the Registrar within 1 month prior to issuing a second or subsequent offer of securities.'],
      distractors: [
        ['Within 30 days after allotment of the final tranche closes.', 'Sec. 31(2)', 'PAS-2 is strictly a pre-offer filing, not a post-allotment return.'],
        ['Within 90 days after the bank approves the issuer credit line.', 'Sec. 31(2)', 'Filing links to the subsequent offer date, not bank approvals.'],
        ['Only if total cumulative tranches exceed ₹500 crore value.', 'Sec. 31(2)', 'Mandatory for every subsequent offer regardless of rupee size.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_7',
    code: 'CH3.7',
    title: 'Red Herring Prospectus (Sec. 32)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'RHP Pricing Guardrails & Final Prospectus Variance Log (Sec. 32)',
      content:
        'Prepared by CM: Confirmed RHP omits exact price/quantum of securities (book-building), scheduled ROC filing at least 3 days prior to opening of subscription list (Sec. 32(2)), tracked all RHP-to-Final Prospectus variations for highlighting (Sec. 32(3)), and prepared final prospectus filing with ROC & SEBI upon offer closing (Sec. 32(4)).',
    },
    bmBriefing:
      'Review the CM’s RHP Variance Log and approve book-building launch timing, final price disclosures, and variation transparency.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-7-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s RHP Log. The banker wants to open bidding 1 day after filing RHP to catch a rally. Board call?',
        requiredCitations: ['Sec. 32(2)'],
        correct: ['Defer opening: RHP must be filed ≥3 days before opening.', 'Sec. 32(2)', 'Correct. Sec. 32(2) mandates filing the Red Herring Prospectus with the Registrar at least 3 days prior to opening of the subscription list and offer.'],
        distractors: [
          ['Approve: 24 hours suffices whenever markets show momentum.', 'Sec. 32(2)', 'Market momentum never waives the mandatory 3-day pre-opening gap.'],
          ['Approve: file the RHP after bidding closes with final price.', 'Sec. 32(2)', 'Late post-close filing directly breaches Sec. 32(2) timing.'],
          ['Replace RHP with a one-page pricing tweet to cut delays.', 'Sec. 32(1)–(2)', 'Only a compliant RHP filed ≥3 days prior satisfies Sec. 32.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-7-bm-d2',
        prompt: 'After bidding closes, a material litigation arose between RHP and Final Prospectus. What must the Board mandate u/s 32(3)–(4)?',
        requiredCitations: ['Sec. 32(3)–(4)'],
        correct: ['Highlight all variations clearly in final prospectus filed.', 'Sec. 32(3)–(4)', 'Correct. Any variation between RHP and final prospectus must be explicitly highlighted as variations in the prospectus filed with ROC & SEBI.'],
        distractors: [
          ['Omit litigation details since bidders already viewed the RHP.', 'Sec. 32(3)', 'Hiding post-RHP material updates risks Sec. 34–35 misstatement claims.'],
          ['Bury the change quietly inside footnote 47 of appendix D.', 'Sec. 32(3)', 'Sec. 32(3) specifically requires highlighting variations transparently.'],
          ['Skip filing final prospectus since RHP already reached ROC.', 'Sec. 32(4)', 'Filing final prospectus with price & capital raised is mandatory.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-7-bm-standalone',
      prompt: 'Standalone Board Review — Which particulars are intentionally omitted from a Red Herring Prospectus u/s 32?',
      requiredCitations: ['Sec. 32 Expln.'],
      correct: ['Complete quantum and exact price of the securities offered.', 'Sec. 32 Expln.', 'Correct. The Explanation to Sec. 32 defines RHP as a prospectus lacking complete particulars of the quantum or price of the securities included therein.'],
      distractors: [
        ['Names and addresses of all current executive Board directors.', 'Sec. 26(1)', 'Director particulars remain mandatory inside the RHP.'],
        ['Statutory objects of the company and pending criminal cases.', 'Sec. 26(1)', 'Objects and material litigations must appear in the RHP.'],
        ['Minimum statutory expert consents and risk-factor warnings.', 'Sec. 26(5)', 'Consents and risk factors cannot be omitted from the RHP.'],
      ],
    }),
  },
];
