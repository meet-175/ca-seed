import { makePublicDecision, makePublicModule } from './pcModuleHelper';
import type { PublicSectionModule } from './types';

export const PUBLIC_PC2_MODULES: PublicSectionModule[] = [
  // PC-2.1 — Sec 43 — Kinds of Share Capital & DVR
  makePublicModule({
    id: 'pc-2.1',
    chapter: 'IV',
    section: 'Sec 43',
    title: 'Kinds of Share Capital & Differential Voting Rights',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec43'],
    briefing:
      'Vindhya Tech Limited plans to issue Equity Shares with Differential Voting Rights (DVR) to strategic investors while maintaining promoter governance. Verify post-2019 Rule 4 limits and approval steps.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.1-cm-d1',
        prompt: 'What is the maximum voting power cap for DVR equity shares under Rule 4 (post-2019)?',
        caseContext: 'SH&D Rules, 2014 — Rule 4(1)(c) amended 16-08-2019',
        requiredCitations: ['Sec. 43(a)(ii)', 'Rule 4 SH&D'],
        verifyNote: 'Rule 4(1)(c) replaced 26% of post-issue paid-up capital with 74% total voting power cap (eff. 16-08-2019).',
        correct: ['Total voting power of DVR shares cannot exceed 74% of total voting power.', 'Rule 4(1)(c) SH&D', 'Correct. The 2019 amendment raised the cap to 74% of total voting power (including voting power of existing DVR shares).'],
        distractors: [
          ['Total voting power of DVR shares cannot exceed 10% of total voting power.', 'Rule 4(1)(c) SH&D', '10% is not the Rule 4 DVR cap.'],
          ['Total voting power of DVR shares cannot exceed 25% of total paid-up capital.', 'Rule 4(1)(c) SH&D', 'The old 26% paid-up capital cap was replaced by 74% voting power in 2019.'],
          ['Public companies cannot issue any DVR equity shares under Sec. 43.', 'Sec. 43(a)(ii)', 'Public companies may issue DVR shares if Articles and Rule 4 are satisfied.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.1-cm-d2',
        prompt: 'Is a 3-year consistent distributable profit track record still required before issuing DVR shares?',
        caseContext: 'Post-2019 removal of profitability condition',
        requiredCitations: ['Rule 4 SH&D'],
        verifyNote: '2019 amendment omitted the 3-year distributable profit track record rule.',
        correct: ['No, the 2019 amendment removed the 3-year distributable profit requirement.', 'Rule 4 SH&D (2019)', 'Correct. The 3-year distributable profit condition was omitted to help growth and startup companies raise DVR capital.'],
        distractors: [
          ['Yes, five consecutive years of audited profits remain strictly mandatory.', 'Rule 4 SH&D', 'Neither 5 nor 3 years of profit is required post-2019.'],
          ['Yes, three consecutive years of distributable profits are still mandatory.', 'Rule 4 SH&D', 'That condition was omitted by the 16-08-2019 SH&D amendment.'],
          ['Only unlisted companies are exempt from the five-year profit condition.', 'Rule 4 SH&D', 'The 2019 omission applies to both listed and unlisted companies.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'DVR Share Issue Pre-Check — Sec. 43 & Rule 4',
      content:
        'Vindhya Tech Limited (listed public company): (1) Confirm AOA authorises DVR shares; (2) Pass Ordinary Resolution in GM (postal ballot/e-voting since listed); (3) Check post-issue DVR voting power ≤ 74% of total voting power (2019 rule); (4) No 3-year profit track record needed; (5) Ensure no default in filing FS/AR for last 3 FYs or dividend/deposit/debenture payments; (6) File PAS-3 within 30 days of allotment.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.1-bm-d1',
        prompt: 'Handoff Check — Review the CM’s DVR Pre-Check. Are the Rule 4 voting-power cap and resolution type accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 43', 'Rule 4 SH&D'],
        isHandoffCheck: true,
        verifyNote: 'Confirm 74% total voting power cap and Ordinary Resolution (unless AOA requires SR).',
        correct: ['Confirm: 74% voting power cap and Ordinary Resolution via e-voting.', 'Rule 4 SH&D', 'Correct. The CM properly applied the post-2019 74% voting power cap and noted Ordinary Resolution with e-voting.'],
        distractors: [
          ['Reject: DVR issues still require a 26% paid-up capital limit strictly.', 'Rule 4 SH&D', '26% paid-up capital was replaced in August 2019 by 74% voting power.'],
          ['Reject: listed companies need NCLT sanction before issuing DVR shares.', 'Sec. 43', 'NCLT approval is not required for compliant DVR issues.'],
          ['Amend: only Board resolution is enough without consulting shareholders.', 'Rule 4(1)(b) SH&D', 'Shareholder approval by Ordinary Resolution is mandatory under Rule 4(1)(b).'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.1-bm-d2',
        prompt: 'Which past compliance default would block Vindhya from issuing DVR shares today?',
        caseContext: 'Disqualification screening under Rule 4(1)(d)–(f)',
        requiredCitations: ['Rule 4(1)(d)–(f) SH&D'],
        correct: ['Default in filing financial statements or annual returns in preceding 3 FYs.', 'Rule 4(1)(d)', 'Correct. Pending filing defaults for 3 immediately preceding FYs, unpaid declared dividends, or matured deposit defaults block a DVR issue.'],
        distractors: [
          ['Having fewer than 5,000 equity shareholders on the latest record date.', 'Rule 4 SH&D', 'Shareholder count above 7 never disqualifies a DVR issue.'],
          ['Maintaining an authorised capital ceiling below ₹50 crore at incorporation.', 'Rule 4 SH&D', 'Authorised capital size does not block DVR issuance.'],
          ['Appointing a resident director within the initial six months of formation.', 'Sec. 149(3)', 'Timely resident director appointment is compliant, not a DVR bar.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.1-bm-standalone-d1',
      prompt: 'Standalone Board Review — Under Rule 4 (post-2019), what cap governs voting power of DVR shares?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 43', 'Rule 4(1)(c) SH&D'],
      verifyNote: 'Post-2019 SH&D Rule 4(1)(c) cap is 74% of total voting power.',
      correct: ['74% of total voting power (including existing DVR voting power).', 'Rule 4(1)(c)', 'Correct. The 2019 amendment raised the ceiling to 74% of total voting power.'],
      distractors: [
        ['26% of total post-issue paid-up equity share capital strictly.', 'Rule 4 (pre-2019)', 'This was the pre-2019 cap replaced by 74% voting power.'],
        ['50% of total authorised capital recorded in the MOA clause.', 'Sec. 43', 'DVR caps measure total voting power, not authorised capital.'],
        ['15% of free reserves computed on the last balance sheet date.', 'Sec. 43', 'Free reserves do not limit DVR voting power.'],
      ],
    }),
    verifyFlags: ['Sec 43', 'Rule 4 SH&D'],
  }),

  // PC-2.2 — Sec 52 & 53 — Securities Premium & Discount Prohibition
  makePublicModule({
    id: 'pc-2.2',
    chapter: 'IV',
    section: 'Sec 52 & 53',
    title: 'Securities Premium Utilisation & Discount Prohibition',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec52', 'pub-sec53'],
    briefing:
      'Vindhya Tech Limited holds ₹4 Cr in Securities Premium Account and wants to fund equity dividend payouts, preliminary expenses, and a discounted equity placement to a vendor.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.2-cm-d1',
        prompt: 'Which proposed use of Securities Premium Account is permitted under Sec. 52(2)?',
        caseContext: 'Statutory ring-fencing of Securities Premium',
        requiredCitations: ['Sec. 52(2)'],
        correct: ['Writing off preliminary expenses or issuing fully paid bonus shares.', 'Sec. 52(2)', 'Correct. Sec. 52(2) allows fully paid bonus shares, preliminary expenses, issue expenses/commission, redemption premium, and Sec. 68 buy-back.'],
        distractors: [
          ['Declaring annual cash dividends to equity shareholders during a loss year.', 'Sec. 52(2)', 'Securities premium cannot be used to pay cash dividends.'],
          ['Funding routine factory payroll expenses during seasonal cashflow dips.', 'Sec. 52(2)', 'Operating payroll expenses are not a permitted Sec. 52(2) use.'],
          ['Paying sitting fees and bonuses to independent non-executive directors.', 'Sec. 52(2)', 'Remuneration cannot be funded out of the Securities Premium Account.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.2-cm-d2',
        prompt: 'Can Vindhya issue ordinary equity shares at a 10% discount to a private vendor under Sec. 53?',
        caseContext: 'Prohibition on issue of shares at a discount',
        requiredCitations: ['Sec. 53', 'Sec. 54'],
        verifyNote: 'Exceptions to Sec. 53: sweat equity (Sec. 54) and debt-to-equity conversion under statutory resolution plan (Sec. 53(2A)).',
        correct: ['No, discount issue is void except sweat equity or debt conversion plan.', 'Sec. 53(1)–(2A)', 'Correct. Issuing shares at a discount is strictly prohibited and void, except sweat equity (Sec. 54) or creditor debt conversion under a statutory resolution plan.'],
        distractors: [
          ['Yes, whenever the Board approves a discount below 15% of face value.', 'Sec. 53', 'Board approval cannot override the Sec. 53 statutory ban.'],
          ['Yes, listed companies are freely exempt from Sec. 53 discount bans.', 'Sec. 53', 'Listed companies are equally bound by Sec. 53.'],
          ['Yes, after filing Form INC-24 with the Regional Director within 30 days.', 'Sec. 53', 'INC-24 is for name change, not discounted share issues.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Securities Premium & Discount Compliance Note — Sec. 52–53',
      content:
        'Securities Premium (₹4 Cr) can only be used for Sec. 52(2) items (note Sec. 52(3) Ind AS class restrictions). Dividend payout from Securities Premium is prohibited. Proposed 10% discounted vendor equity issue is VOID under Sec. 53 unless restructured as Sweat Equity (Sec. 54) or statutory debt conversion (Sec. 53(2A)). Penalty u/s 53(3): refund money + 12% p.a. interest plus fine up to amount raised or ₹5L (whichever less).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.2-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 52–53 Note. Are both prohibitions correctly stated?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 52', 'Sec. 53'],
        isHandoffCheck: true,
        correct: ['Confirm: block dividend from premium and reject discounted vendor issue.', 'Sec. 52 & 53', 'Correct. Both proposals violate Sec. 52(2) and Sec. 53 and must be stopped at the Board level.'],
        distractors: [
          ['Approve dividend from premium while rejecting the discounted share issue.', 'Sec. 52(2)', 'Using Securities Premium for cash dividend amounts to unauthorised capital reduction.'],
          ['Approve discounted vendor shares once signed by two independent directors.', 'Sec. 53', 'No director sign-off can validate a prohibited discount issue.'],
          ['Approve both proposals since Vindhya holds ₹4 Cr in premium reserves.', 'Sec. 52 & 53', 'Reserve size never relaxes Sec. 52 or Sec. 53 restrictions.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.2-bm-d2',
        prompt: 'What is the statutory consequence if Vindhya proceeds with a prohibited discounted share issue?',
        caseContext: 'Sec. 53(2) & (3) refund and penalty exposure',
        requiredCitations: ['Sec. 53(2)–(3)'],
        verifyNote: 'Sec. 53(3) penalty: fine up to amount raised or ₹5L (whichever less) + refund with 12% p.a. interest.',
        correct: ['Issue is void; refund monies with 12% p.a. interest plus statutory fine.', 'Sec. 53(3)', 'Correct. The discounted issue is void, and the company must refund all monies received with 12% p.a. interest plus face fine up to amount raised or ₹5 lakh (whichever less).'],
        distractors: [
          ['Only a ₹10,000 late fee applies with shares remaining fully valid.', 'Sec. 53', 'Discounted shares are void ab initio — not curable by a small fee.'],
          ['Discounted shares convert automatically into redeemable preference shares.', 'Sec. 53', 'There is no automatic conversion mechanism under Sec. 53.'],
          ['Only the vendor faces penalty while Vindhya retains all issue proceeds.', 'Sec. 53(3)', 'Both company and defaulting officers are liable and must refund monies.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.2-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which exception permits issuing shares at a discount under Sec. 53?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 53(2A)', 'Sec. 54'],
      correct: ['Sweat equity shares (Sec. 54) or statutory creditor debt conversion.', 'Sec. 53 & 54', 'Correct. Only sweat equity under Sec. 54 and debt-to-equity conversion under a statutory resolution plan/debt restructuring (Sec. 53(2A)) are permitted.'],
      distractors: [
        ['Vendor bulk settlements exceeding ₹1 crore in a financial year.', 'Sec. 53', 'Vendor settlements are not exempt from Sec. 53.'],
        ['Public rights issues priced below prevailing market trading price.', 'Sec. 53', 'Below-market pricing above par value is NOT a discount under Sec. 53.'],
        ['Employee bonus allotments funded entirely from revaluation reserves.', 'Sec. 63', 'Bonus issues cannot use revaluation reserves and are not discount issues.'],
      ],
    }),
    verifyFlags: ['Sec 52', 'Sec 53'],
  }),

  // PC-2.3 — Sec 55 — Redemption of Preference Shares & CRR
  makePublicModule({
    id: 'pc-2.3',
    chapter: 'IV',
    section: 'Sec 55',
    title: 'Redemption of Preference Shares & CRR',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec55'],
    briefing:
      'Vindhya Tech Limited plans to issue ₹2 Cr of 25-year redeemable preference shares (non-infrastructure IT business) and redeem an older ₹1 Cr partly-paid series out of accumulated profits.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.3-cm-d1',
        prompt: 'What is the maximum tenure allowed for Vindhya’s redeemable preference shares?',
        caseContext: 'Infrastructure (30 yrs) vs non-infrastructure (20 yrs) cap',
        requiredCitations: ['Sec. 55(2)'],
        correct: ['Maximum 20 years (30 years applies only to infrastructure projects).', 'Sec. 55(2)', 'Correct. No company can issue irredeemable preference shares; tenure is capped at 20 years (30 years solely for infrastructure projects with 10% annual redemption from year 21).'],
        distractors: [
          ['Irredeemable preference shares are permitted for listed IT companies.', 'Sec. 55(1)', 'Sec. 55(1) strictly bans irredeemable preference shares.'],
          ['Maximum 30 years applies uniformly to every public limited company.', 'Sec. 55(2)', '30 years applies only to prescribed infrastructure projects.'],
          ['Maximum 10 years for equity and 50 years for preference shares.', 'Sec. 55(2)', 'Statutory tenure cap is 20 years (30 years for infrastructure).'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.3-cm-d2',
        prompt: 'What preconditions govern redeeming the existing ₹1 Cr partly-paid preference series?',
        caseContext: 'Fully-paid rule & CRR transfer mandate',
        requiredCitations: ['Sec. 55(2)(a)–(c)'],
        correct: ['Make shares fully paid first; transfer nominal amount to CRR account.', 'Sec. 55(2)', 'Correct. Partly-paid preference shares cannot be redeemed; when redeemed out of divisible profits, an equal nominal sum must be transferred to the Capital Redemption Reserve (CRR).'],
        distractors: [
          ['Redeem partly-paid shares immediately using bank overdraft facilities.', 'Sec. 55(2)', 'Shares must be fully paid and redeemed only from profits or fresh issue proceeds.'],
          ['Transfer the redemption amount to General Reserve instead of CRR.', 'Sec. 55(2)(c)', 'Sec. 55(2)(c) specifically requires transfer to Capital Redemption Reserve.'],
          ['Write off the uncalled portion against Securities Premium before paying.', 'Sec. 55(2)', 'Calls must be collected or paid before redemption can occur.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Preference Share Redemption & CRR Checklist — Sec. 55',
      content:
        'Vindhya Tech Limited (non-infrastructure): (1) Reject 25-year tenure — cap new issue at ≤20 years; (2) Confirm no irredeemable shares issued; (3) Call unpaid amount on old ₹1 Cr series so shares are 100% fully paid; (4) Transfer nominal value redeemed out of profits to Capital Redemption Reserve (usable only for fully paid bonus shares); (5) File Form SH-7 within 30 days of redemption.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.3-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 55 Checklist. Are tenure and CRR treatment correct?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 55(2)'],
        isHandoffCheck: true,
        correct: ['Confirm: cap tenure at 20 years and create CRR for profit redemption.', 'Sec. 55(2)', 'Correct. The CM accurately applied the 20-year non-infrastructure limit and CRR creation rule.'],
        distractors: [
          ['Approve 25-year tenure since Vindhya is listed on a recognised exchange.', 'Sec. 55(2)', 'Listing does not grant the 30-year infrastructure project exception.'],
          ['Skip CRR creation whenever the company carries zero bank term loans.', 'Sec. 55(2)(c)', 'CRR is mandatory whenever redemption occurs out of divisible profits.'],
          ['Proceed with redeeming partly-paid shares immediately on pro-rata basis.', 'Sec. 55(2)(b)', 'Partly-paid preference shares cannot lawfully be redeemed.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.3-bm-d2',
        prompt: 'Which ROC form and timeline notify the Registrar after completing redemption?',
        caseContext: 'Post-redemption filing under Sec. 64',
        requiredCitations: ['Sec. 64(1)', 'SH-7'],
        correct: ['File Form SH-7 with the Registrar within 30 days of redemption.', 'Sec. 64(1) · SH-7', 'Correct. Sec. 64(1)(b) requires filing notice of redemption of redeemable preference shares in Form SH-7 within 30 days.'],
        distractors: [
          ['File Form CHG-4 with the Registrar within 60 days of redemption.', 'CHG-4', 'CHG-4 is for satisfaction of charges, not preference redemption.'],
          ['File Form DPT-3 with the Registrar on or before 30 June next year.', 'DPT-3', 'DPT-3 is for deposits/exempted borrowings, not preference shares.'],
          ['No ROC filing is required until the next AGM annual return MGT-7.', 'Sec. 64(1)', 'SH-7 must be filed within 30 days of the redemption event.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.3-bm-standalone-d1',
      prompt: 'Standalone Board Review — What is CRR created under Sec. 55 permitted to be applied for?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 55(4)'],
      correct: ['Paying up unissued shares as fully paid bonus shares to members.', 'Sec. 55(4)', 'Correct. Capital Redemption Reserve can only be utilised for issuing fully paid bonus shares to members.'],
      distractors: [
        ['Paying annual interim cash dividends during weak profit quarters.', 'Sec. 55(4)', 'CRR cannot be distributed as cash dividend.'],
        ['Writing off routine administrative overheads in the P&L account.', 'Sec. 55(4)', 'CRR is a capital reserve restricted to bonus share issues.'],
        ['Repaying short-term working capital bank overdrafts on demand.', 'Sec. 55(4)', 'CRR cannot be applied to general working capital repayments.'],
      ],
    }),
    verifyFlags: ['Sec 55', 'Sec 64'],
  }),

  // PC-2.4 — Sec 58(2) — Free Transferability of Public Company Securities
  makePublicModule({
    id: 'pc-2.4',
    chapter: 'IV',
    section: 'Sec 58(2)',
    title: 'Free Transferability of Public Company Securities',
    effectiveFrom: '2013-09-12',
    lawRefIds: ['pub-sec58-2'],
    briefing:
      'A minority shareholder of Vindhya Tech Limited wants to sell shares without Board pre-emption approval. Check Sec. 58(2) free transferability and Tribunal appeal timelines if a company refuses registration.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.4-cm-d1',
        prompt: 'Can Vindhya’s Board refuse a valid share transfer solely because it dislikes the buyer?',
        caseContext: 'Sec. 58(2) free transferability of public company securities',
        requiredCitations: ['Sec. 58(2)'],
        correct: ['No, securities of a public company are freely transferable u/s 58(2).', 'Sec. 58(2)', 'Correct. Public company shares are freely transferable; refusal requires "sufficient cause" (e.g., defective instrument/legal bar), not personal dislike.'],
        distractors: [
          ['Yes, public Boards hold absolute veto power over every buyer identity.', 'Sec. 58(2)', 'Blanket veto power violates Sec. 58(2) free transferability.'],
          ['Yes, if the buyer holds fewer than 100 equity shares post-transfer.', 'Sec. 58(2)', 'Minimum lot limits cannot restrict lawful transfers.'],
          ['Yes, private-company pre-emption clauses bind all listed public shares.', 'Sec. 2(68) & 58(2)', 'Private transfer restrictions cannot exist in a public company AOA.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.4-cm-d2',
        prompt: 'If a public company refuses registration without sufficient cause, what is the Tribunal appeal window?',
        caseContext: 'Sec. 58(4) NCLT appeal timelines',
        requiredCitations: ['Sec. 58(4)'],
        correct: ['60 days from refusal notice, or 90 days from delivery if no notice.', 'Sec. 58(4)', 'Correct. For public companies, transferee may appeal to NCLT within 60 days of refusal notice, or 90 days from delivery of transfer instrument if no notice is received.'],
        distractors: [
          ['30 days from refusal notice, or 60 days if no notice is received.', 'Sec. 58(3)', '30/60 days applies to PRIVATE companies u/s 58(3), not public companies.'],
          ['15 days from refusal notice with no appeal if notice is omitted.', 'Sec. 58(4)', 'Public companies carry 60-day / 90-day appeal rights.'],
          ['180 days from Board resolution date via Regional Director petition.', 'Sec. 58(4)', 'Appeal lies to NCLT within 60/90 days, not RD.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Transferability & Refusal Compliance Note — Sec. 58(2)',
      content:
        'Vindhya Tech Limited (public company): Securities are freely transferable u/s 58(2) (listed shares also governed by demat/SEBI rules). Any valid contractual arrangement between 2+ persons on transfer is enforceable (proviso to Sec. 58(2)). Board can refuse only for "sufficient cause" and must send notice within 30 days. Transferee NCLT appeal window: 60 days (with notice) or 90 days (no notice).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.4-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 58(2) Note. Are free transferability and 60/90-day appeals accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 58(2)', 'Sec. 58(4)'],
        isHandoffCheck: true,
        correct: ['Confirm: freely transferable; NCLT appeal is 60d notice or 90d silent.', 'Sec. 58(2) & (4)', 'Correct. The CM accurately distinguished public-company 60/90-day timelines from private 30/60-day timelines.'],
        distractors: [
          ['Amend: public companies follow the 30d/60d private refusal timeline.', 'Sec. 58(3)', '30/60 days applies strictly to private companies u/s 58(3).'],
          ['Reject: shareholder lock-in contracts are void under Sec. 58(2) proviso.', 'Sec. 58(2) proviso', 'The proviso explicitly makes such inter-se contracts enforceable.'],
          ['Defer transfer permanently until all 1,450 shareholders vote at AGM.', 'Sec. 58(2)', 'AGM approval is never required for ordinary share transfers.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.4-bm-d2',
        prompt: 'Two promoter shareholders signed a private right-of-first-refusal contract on Vindhya shares. Is it valid?',
        caseContext: 'Proviso to Sec. 58(2) — inter-se transfer contracts',
        requiredCitations: ['Sec. 58(2) proviso'],
        correct: ['Yes, any contract between two or more persons is enforceable as contract.', 'Sec. 58(2) proviso', 'Correct. The proviso expressly declares that any contract or arrangement between two or more persons in respect of transfer of securities is enforceable as a contract.'],
        distractors: [
          ['No, any private contract touching listed shares is criminally void.', 'Sec. 58(2) proviso', 'Inter-se contracts between shareholders are statutorily recognised as enforceable.'],
          ['Only valid if registered beforehand with ROC in Form SH-7 within 30d.', 'SH-7', 'SH-7 is for share capital alteration, not shareholder contracts.'],
          ['Valid solely for unlisted private companies with fewer than 200 holders.', 'Sec. 58(2)', 'The proviso sits inside Sec. 58(2) specifically for public companies.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.4-bm-standalone-d1',
      prompt: 'Standalone Board Review — What test must a public company meet to refuse registering a transfer?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 58(2)', 'Sec. 58(4)'],
      correct: ['Must show "sufficient cause" (e.g. statutory bar or forged SH-4).', 'Sec. 58(4)', 'Correct. Public companies cannot arbitrarily refuse registration — sufficient cause must be established and notified within 30 days.'],
      distractors: [
        ['Simple majority preference of executive directors in a Board vote.', 'Sec. 58(2)', 'Board preference alone never constitutes sufficient cause.'],
        ['Transfer price differing from latest book value per equity share.', 'Sec. 58(2)', 'Pricing differences do not justify blocking a valid transfer.'],
        ['Absence of prior written consent from at least 51% of promoters.', 'Sec. 58(2)', 'Promoter consent is not required for public company transfers.'],
      ],
    }),
    verifyFlags: ['Sec 58(2)', 'Sec 58(4)'],
  }),

  // PC-2.5 — Sec 62(1)(a)–(c) — Rights, ESOP & Preferential Allotment
  makePublicModule({
    id: 'pc-2.5',
    chapter: 'IV',
    section: 'Sec 62(1)(a)–(c)',
    title: 'Rights Issue, ESOP & Preferential Allotment',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec62'],
    briefing:
      'Vindhya Tech Limited is evaluating three further-capital routes: a Rights Issue to its 1,450 members, an ESOP pool for senior engineers, and a Preferential Allotment to a PE fund.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.5-cm-d1',
        prompt: 'What shareholder approval applies when a public company issues ESOPs under Sec. 62(1)(b)?',
        caseContext: 'Public (SR) vs Private (OR) ESOP distinction',
        requiredCitations: ['Sec. 62(1)(b)', 'Rule 12 SH&D'],
        correct: ['Special Resolution (Ordinary Resolution relief is private-company only).', 'Sec. 62(1)(b)', 'Correct. Public companies must pass a Special Resolution (and comply with SEBI SBEB Regs if listed); Ordinary Resolution relief applies only to private companies.'],
        distractors: [
          ['Ordinary Resolution passed solely by promoter-group directors at BM.', 'Sec. 62(1)(b)', 'Board approval alone cannot authorise an ESOP pool.'],
          ['Board Resolution alone whenever the pool stays below 5% of equity.', 'Sec. 62(1)(b)', 'Even small ESOP grants require Special Resolution in a public company.'],
          ['No resolution required for listed companies under SEBI regulations.', 'Sec. 62(1)(b)', 'Both Companies Act SR and SEBI SBEB Regs apply.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.5-cm-d2',
        prompt: 'Which core requirement applies to a preferential allotment to the PE fund under Sec. 62(1)(c)?',
        caseContext: 'Special Resolution + Registered Valuer report + PAS-3',
        requiredCitations: ['Sec. 62(1)(c)', 'Rule 13 SH&D'],
        correct: ['Special Resolution, Registered Valuer price report, and PAS-3 filing.', 'Sec. 62(1)(c)', 'Correct. Preferential issue requires SR, Registered Valuer pricing report (listed cos also follow SEBI ICDR), separate rules for cash/non-cash, and PAS-3 within 15 days if Sec. 42 applies.'],
        distractors: [
          ['Ordinary Resolution alone with issue price fixed orally by directors.', 'Sec. 62(1)(c)', 'Oral pricing without a valuer report violates Sec. 62(1)(c).'],
          ['Rights offer letter open 15–30 days sent equally to all 1,450 holders.', 'Sec. 62(1)(a)', 'That describes a Rights Issue, not a preferential allotment.'],
          ['Prior NCLT petition and creditor newspaper notice lasting 90 days.', 'Sec. 66', 'That describes capital reduction, not preferential allotment.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Further Capital Route Comparison — Sec. 62(1)(a)–(c)',
      content:
        'Vindhya Tech Limited (listed, 1,450 members): (a) Rights Issue — Board approval, offer open 15–30 days (7 days post-2021 rules), notice 3 days prior, right to renounce unless AOA bars; (b) ESOP — Special Resolution + SEBI SBEB Regs + 1-year min vesting; (c) Preferential Allotment — Special Resolution + Registered Valuer report (SEBI ICDR pricing) + MGT-14 (30d) + PAS-3 (15d if private placement).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.5-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 62 Route Comparison. Are SR gates for ESOP and preferential issue right?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 62(1)(a)–(c)'],
        isHandoffCheck: true,
        correct: ['Confirm: SR for ESOP & preferential; Board & 15–30d for rights.', 'Sec. 62(1)', 'Correct. Both ESOP and preferential allotment require SR in a public company, while Rights Issues proceed via Board approval.'],
        distractors: [
          ['Reject: Rights Issue also requires Special Resolution from all members.', 'Sec. 62(1)(a)', 'Rights Issues to existing holders require Board approval, not SR.'],
          ['Amend: ESOP requires only Ordinary Resolution for listed companies.', 'Sec. 62(1)(b)', 'Ordinary Resolution applies only to private companies.'],
          ['Reject: preferential allotment needs zero Registered Valuer pricing.', 'Sec. 62(1)(c)', 'Price must be determined by a Registered Valuer report.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.5-bm-d2',
        prompt: 'What offer window rule applies to a Rights Issue letter sent to Vindhya’s 1,450 members?',
        caseContext: 'Sec. 62(1)(a)(i) & Rule 12A SH&D',
        requiredCitations: ['Sec. 62(1)(a)', 'Rule 12A'],
        verifyNote: 'Min 7 days (reduced from 15 days under Rule 12A, eff. 01-04-2021) to max 30 days.',
        correct: ['Open 15–30 days (may be shorter, minimum 7 days under Rule 12A).', 'Sec. 62(1)(a) · R.12A', 'Correct. Sec. 62(1)(a) sets 15–30 days, and Rule 12A permits a shorter period of not less than 7 days; notice dispatched ≥3 days before opening.'],
        distractors: [
          ['Must remain open strictly for 90–120 calendar days from dispatch.', 'Sec. 62(1)(a)', 'Maximum period is 30 days, not 90–120 days.'],
          ['Open for 24 hours only with no right to renounce to third parties.', 'Sec. 62(1)(a)', 'Offer must stay open at least 7 days and normally includes renunciation.'],
          ['No statutory offer period exists once shares list on a stock exchange.', 'Sec. 62(1)(a)', 'Both Sec. 62(1)(a) and SEBI ICDR prescribe strict offer windows.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.5-bm-standalone-d1',
      prompt: 'Standalone Board Review — Can Vindhya issue ESOPs to a promoter-director holding 25% equity?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 12(1) SH&D'],
      correct: ['No, promoters and >10% equity holders are barred (non-startup).', 'Rule 12(1)', 'Correct. For non-startups, ESOPs cannot be granted to promoters, promoter-group members, or directors holding >10% equity directly or indirectly.'],
      distractors: [
        ['Yes, promoters qualify for unlimited ESOP grants in listed firms.', 'Rule 12(1)', 'Promoters are excluded (except recognised startups for 10 years).'],
        ['Yes, provided independent directors sign a plain consent affidavit.', 'Rule 12(1)', 'Independent director consent cannot waive the statutory bar.'],
        ['Only after reducing promoter shareholding strictly below 49% total.', 'Rule 12(1)', 'The disqualification threshold is >10%, not 49%.'],
      ],
    }),
    verifyFlags: ['Sec 62(1)(a)–(c)', 'Rule 12A SH&D'],
  }),

  // PC-2.6 — Sec 63 — Bonus Issue Sources & Preconditions
  makePublicModule({
    id: 'pc-2.6',
    chapter: 'IV',
    section: 'Sec 63',
    title: 'Bonus Issue Sources & Preconditions',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec63'],
    briefing:
      'Vindhya Tech Limited proposes a 1:1 bonus equity issue funded partly out of its Revaluation Reserve and partly out of Capital Redemption Reserve while statutory employee PF dues remain unpaid.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.6-cm-d1',
        prompt: 'Which reserves are lawfully permitted to fund a bonus issue under Sec. 63(1)?',
        caseContext: 'Revaluation reserve prohibition',
        requiredCitations: ['Sec. 63(1)'],
        correct: ['Free reserves, Securities Premium, and CRR — never Revaluation Reserve.', 'Sec. 63(1)', 'Correct. Sec. 63(1) allows only Free Reserves, Securities Premium Account, and CRR. Revaluation reserves created by asset revaluation are strictly barred.'],
        distractors: [
          ['Revaluation reserves created by land appraisal plus any unpaid dividend.', 'Sec. 63(1)', 'Revaluation reserves are expressly prohibited u/s 63(1) proviso.'],
          ['Debenture Redemption Reserve only without touching any free reserves.', 'Sec. 63(1)', 'Free reserves, SPA, and CRR are the three statutory sources.'],
          ['Asset revaluation gains recorded solely during the current half-year.', 'Sec. 63(1)', 'Revaluation reserves can never be capitalised into bonus shares.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.6-cm-d2',
        prompt: 'Can Vindhya issue bonus shares while statutory employee PF dues remain in default?',
        caseContext: 'Sec. 63(2)(d) preconditions',
        requiredCitations: ['Sec. 63(2)'],
        correct: ['No, Sec. 63(2)(d) blocks bonus issues during unpaid statutory dues.', 'Sec. 63(2)(d)', 'Correct. Bonus issues require AOA authority, GM recommendation, no debt/deposit default, no statutory employee dues default, and no partly-paid shares.'],
        distractors: [
          ['Yes, PF defaults block only cash dividends, never bonus equity.', 'Sec. 63(2)(d)', 'Sec. 63(2)(d) explicitly blocks bonus issues during employee dues default.'],
          ['Yes, provided the bonus issue is made in lieu of cash dividend.', 'Sec. 63(3)', 'Sec. 63(3) explicitly prohibits issuing bonus shares in lieu of dividend.'],
          ['Yes, whenever the unpaid PF balance stays below ₹50 lakh total.', 'Sec. 63(2)(d)', 'There is no de minimis exemption for unpaid statutory employee dues.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Bonus Issue Eligibility Audit — Sec. 63',
      content:
        'Vindhya Tech Limited 1:1 bonus review: (1) REJECT Revaluation Reserve funding — restrict strictly to Free Reserves, Securities Premium, and CRR; (2) HOLD issue until unpaid statutory employee PF dues are cleared (Sec. 63(2)(d)); (3) Verify AOA authorisation, no partly-paid shares outstanding, and no debt/deposit defaults; (4) Confirm bonus is NOT in lieu of dividend (Sec. 63(3)); (5) Once Board recommends, bonus issue cannot be withdrawn (Rule 14).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.6-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Bonus Audit. Are both blockers accurately flagged?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 63(1)–(3)'],
        isHandoffCheck: true,
        correct: ['Confirm: remove revaluation reserve and clear PF dues before bonus.', 'Sec. 63(1)–(2)', 'Correct. Both the revaluation reserve source and unpaid statutory employee dues block the proposed bonus issue.'],
        distractors: [
          ['Approve bonus now using revaluation reserve and pay PF next quarter.', 'Sec. 63(1)–(2)', 'Both actions directly contravene Sec. 63(1) and Sec. 63(2)(d).'],
          ['Proceed with bonus in lieu of declaring annual equity cash dividend.', 'Sec. 63(3)', 'Bonus shares cannot replace dividend under Sec. 63(3).'],
          ['Ignore PF default since bonus equity causes zero cash outflow.', 'Sec. 63(2)(d)', 'Zero cash outflow does not waive the statutory compliance gate.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.6-bm-d2',
        prompt: 'Once the Board announces a bonus issue decision to the market, can it later withdraw it?',
        caseContext: 'Rule 14 SH&D Rules — irrevocability rule',
        requiredCitations: ['Rule 14 SH&D'],
        correct: ['No, a company announcing a Board bonus decision cannot withdraw it.', 'Rule 14 SH&D', 'Correct. Under Rule 14 of the SH&D Rules, once a company announces the Board decision recommending a bonus issue, it cannot subsequently withdraw the same.'],
        distractors: [
          ['Yes, freely at any time before filing Form PAS-3 with Registrar.', 'Rule 14 SH&D', 'Rule 14 bars withdrawing an announced Board bonus recommendation.'],
          ['Yes, simply by passing a fresh Board circular resolution cancelling it.', 'Rule 14 SH&D', 'A Board circular cannot override Rule 14.'],
          ['Only unlisted companies face withdrawal restrictions under Rule 14.', 'Rule 14 SH&D', 'Rule 14 applies to all companies recommending bonus issues.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.6-bm-standalone-d1',
      prompt: 'Standalone Board Review — What happens to existing partly-paid shares before a bonus issue?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 63(2)(e)'],
      correct: ['They must be made fully paid-up before bonus shares are issued.', 'Sec. 63(2)(e)', 'Correct. Sec. 63(2)(e) requires that all partly-paid shares outstanding on the date of allotment are made fully paid-up.'],
      distractors: [
        ['They can remain partly paid as long as holders waive voting rights.', 'Sec. 63(2)(e)', 'Voting waivers cannot substitute for making shares fully paid.'],
        ['They automatically receive half-sized bonus shares pro rata.', 'Sec. 63(2)(e)', 'No bonus issue may be made with partly-paid shares outstanding.'],
        ['They must be cancelled by NCLT capital reduction before bonus.', 'Sec. 66', 'Making them fully paid suffices; NCLT reduction is unnecessary.'],
      ],
    }),
    verifyFlags: ['Sec 63', 'Rule 14 SH&D'],
  }),

  // PC-2.7 — Sec 66 & 67 — Reduction & Financial Assistance Ban
  makePublicModule({
    id: 'pc-2.7',
    chapter: 'IV',
    section: 'Sec 66 & 67',
    title: 'Reduction of Share Capital & Financial Assistance Ban',
    effectiveFrom: '2016-12-15',
    lawRefIds: ['pub-sec66', 'pub-sec67'],
    briefing:
      'Vindhya Tech Limited proposes extinguishing ₹2 Cr of paid-up equity capital via Sec. 66 reduction AND lending ₹50 lakh to an unrelated buyer to purchase Vindhya’s own listed shares.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.7-cm-d1',
        prompt: 'What approvals and notices are mandatory for a Sec. 66 share capital reduction?',
        caseContext: 'SR + NCLT + 3-month regulatory/creditor notice',
        requiredCitations: ['Sec. 66(1)–(2)'],
        correct: ['SR, NCLT confirmation, and 3m CG/ROC/SEBI/creditor notice.', 'Sec. 66(1)–(2)', 'Correct. Sec. 66 requires SR, NCLT confirmation, and notice to CG, ROC, SEBI (since listed!), and creditors allowing 3 months for representations.'],
        distractors: [
          ['Board Resolution alone followed by Form SH-7 within 30 calendar days.', 'Sec. 66', 'Capital reduction cannot be effected solely by Board resolution or SH-7.'],
          ['Ordinary Resolution plus auditor solvency affidavit filed with bank.', 'Sec. 66', 'SR and NCLT order are strictly mandatory.'],
          ['Regional Director email approval after holding a 15-day EGM notice.', 'Sec. 66', 'Jurisdiction vests solely with NCLT, not RD email.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.7-cm-d2',
        prompt: 'Can Vindhya lend ₹50 lakh to an unrelated buyer to purchase its own shares u/s 67(2)?',
        caseContext: 'Public-company ban on financial assistance',
        requiredCitations: ['Sec. 67(2)–(3)'],
        correct: ['No, public companies cannot fund purchases of their own shares.', 'Sec. 67(2)', 'Correct. Sec. 67(2) bars public companies from giving loans/guarantees/financial assistance for purchasing their own or holding-company shares (exceptions: banks, employee trusts, 6-month employee salary loans).'],
        distractors: [
          ['Yes, whenever the loan carries a market interest rate above 12%.', 'Sec. 67(2)', 'Interest rate never exempts prohibited financial assistance.'],
          ['Yes, because listed companies are excluded from Sec. 67 altogether.', 'Sec. 67(2)', 'Sec. 67(2) applies strictly to ALL public companies (including listed).'],
          ['Yes, provided the Board records the loan in the next MGT-7 return.', 'Sec. 67(2)', 'Disclosure in MGT-7 cannot legalise a prohibited loan.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Capital Reduction & Financial Assistance Assessment — Sec. 66–67',
      content:
        'Two-part ruling for Vindhya Tech Limited (listed public company): (1) Sec. 66 Capital Reduction — permitted only via Special Resolution + NCLT order + 3-month notice to CG/ROC/SEBI/creditors + no deposit default (Sec. 66(1) proviso) + auditor AS compliance cert (Sec. 66(3)) + INC-28 within 30d; (2) Sec. 67 Loan to buyer — PROHIBITED u/s 67(2) (only narrow exceptions u/s 67(3): banking cos., employee share scheme trusts, and loans to non-director/KMP employees up to 6 months salary).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.7-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 66–67 Note. Is SEBI notice and the Sec. 67 loan ban correct?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 66(2)', 'Sec. 67(2)'],
        isHandoffCheck: true,
        correct: ['Confirm: NCLT + 3-month SEBI notice; reject ₹50L buyer loan.', 'Sec. 66 & 67', 'Correct. Being listed triggers mandatory SEBI notice u/s 66(2), and Sec. 67(2) prohibits financing third-party purchases of own shares.'],
        distractors: [
          ['Approve the ₹50L loan once buyer pledges personal property as security.', 'Sec. 67(2)', 'Collateral security does not remove the Sec. 67(2) prohibition.'],
          ['Drop SEBI notice since equity reduction is purely an internal matter.', 'Sec. 66(2)', 'Sec. 66(2) explicitly mandates notice to SEBI for listed companies.'],
          ['Approve capital reduction immediately before creditor representations end.', 'Sec. 66(2)', 'NCLT considers representations within the 3-month window before confirming.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.7-bm-d2',
        prompt: 'Which employee loan exception IS permitted under Sec. 67(3)(c)?',
        caseContext: '6-month salary cap for non-director/KMP employees',
        requiredCitations: ['Sec. 67(3)(c)'],
        correct: ['Loans to non-director/KMP employees up to 6 months’ salary or wages.', 'Sec. 67(3)(c)', 'Correct. Sec. 67(3)(c) permits loans to employees (other than directors or KMP) not exceeding 6 months’ salary/wages to subscribe/purchase fully paid shares for beneficial ownership.'],
        distractors: [
          ['Interest-free loans up to 3 years’ salary granted to Managing Director.', 'Sec. 67(3)(c)', 'Directors and KMP are expressly excluded from Sec. 67(3)(c).'],
          ['Loans of any unlimited size granted to external merchant bankers.', 'Sec. 67(3)(c)', 'External advisors are not employees and do not qualify.'],
          ['Unsecured loans up to 24 months’ salary for independent directors.', 'Sec. 67(3)(c)', 'Independent directors are excluded and the cap is 6 months.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.7-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which compliance block stops NCLT from admitting a Sec. 66 reduction?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 66(1) proviso'],
      correct: ['Arrears in repayment of accepted deposits or interest thereon.', 'Sec. 66(1) proviso', 'Correct. Sec. 66(1) proviso prohibits reduction of share capital if the company is in arrears in repayment of any deposits or interest payable thereon.'],
      distractors: [
        ['Holding more than 1,000 equity shareholders on the AGM record date.', 'Sec. 66', 'Shareholder count never blocks a Sec. 66 petition.'],
        ['Having fewer than 50% promoter shareholding as at quarter end.', 'Sec. 66', 'Promoter stake percentage is irrelevant to Sec. 66 eligibility.'],
        ['Operating profitably across the preceding three audited fiscal years.', 'Sec. 66', 'Profitable companies may still apply for capital reduction.'],
      ],
    }),
    verifyFlags: ['Sec 66', 'Sec 67'],
  }),

  // PC-2.8 — Sec 68 — Buy-Back of Securities
  makePublicModule({
    id: 'pc-2.8',
    chapter: 'IV',
    section: 'Sec 68',
    title: 'Buy-Back of Securities by Public Company',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec68'],
    briefing:
      'Vindhya Tech Limited plans a ₹2 Cr equity buy-back (paid-up ₹8 Cr + free reserves ₹2 Cr = ₹10 Cr total). Check Board vs SR thresholds, debt-equity ratio, cooling-off, and filing forms.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-2.8-cm-d1',
        prompt: 'Vindhya’s ₹2 Cr buy-back equals 20% of paid-up capital + free reserves (₹10 Cr). Which approval applies?',
        caseContext: '10% BR vs 25% SR buy-back threshold',
        requiredCitations: ['Sec. 68(2)(b)'],
        correct: ['Special Resolution (exceeds 10% Board limit; within 25% cap).', 'Sec. 68(2)(b)', 'Correct. Board resolution covers up to 10% of paid-up equity + free reserves; >10% up to 25% requires a Special Resolution (and SEBI Buy-Back Regs for listed cos).'],
        distractors: [
          ['Board Resolution alone since 20% stays below the 25% equity limit.', 'Sec. 68(2)(b)', 'Board-only ceiling is 10%, not 25%.'],
          ['Impossible — public companies can buy back at most 5% per year.', 'Sec. 68(2)(b)', 'Maximum cap is 25% of paid-up capital + free reserves (and 25% equity in a FY).'],
          ['Ordinary Resolution followed by NCLT approval within 60 calendar days.', 'Sec. 68', 'Buy-back under Sec. 68 does not require NCLT approval.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.8-cm-d2',
        prompt: 'What post-buy-back debt-equity ratio and completion window apply under Sec. 68?',
        caseContext: '2:1 leverage cap, 1-year completion, 6-month cooling off',
        requiredCitations: ['Sec. 68(2)(d)', 'Sec. 68(4)', 'Sec. 68(8)'],
        correct: ['Debt-equity ratio ≤ 2:1; complete within 1 year; 6-month issue bar.', 'Sec. 68(2)–(8)', 'Correct. Post-buy-back aggregate secured + unsecured debt cannot exceed 2× paid-up capital + free reserves; complete within 1 year; no same-kind issue for 6 months (except bonus/conversion/ESOP).'],
        distractors: [
          ['Debt-equity ratio ≤ 5:1; complete within 3 years; 12-month bar.', 'Sec. 68', 'Ratio is 2:1, completion is 1 year, and cooling-off is 6 months.'],
          ['Zero debt permitted post-buy-back; complete inside 30 working days.', 'Sec. 68', 'Debt up to 2:1 is allowed; completion window is 1 year.'],
          ['Debt-equity ratio ≤ 1:1; complete within 2 years; no cooling-off.', 'Sec. 68', 'Correct limits are 2:1, 1 year, and 6-month cooling-off.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'Buy-Back Execution & Filing Plan — Sec. 68',
      content:
        'Vindhya Tech Limited ₹2 Cr buy-back (20% of ₹10 Cr paid-up + free reserves): (1) Pass Special Resolution (MGT-14 within 30d) + comply with SEBI (Buy-Back) Regs; (2) Verify post-buy-back debt-equity ≤ 2:1 & all shares fully paid; (3) File SH-9 Declaration of Solvency (signed by ≥2 directors incl. MD) before buy-back; (4) Complete within 1 year; extinguish certificates within 7 days (Sec. 68(7)); (5) File SH-11 Return of Buy-Back + SH-15 cert within 30 days; (6) 6-month ban on further same-kind issue.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-2.8-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Buy-Back Plan. Are SR, SH-9, SH-11, and 6-month bar accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 68', 'Sec. 68(6)', 'Sec. 68(10)'],
        isHandoffCheck: true,
        correct: ['Confirm: SR, SH-9 solvency, 7-day extinction, SH-11 (30d), 6m bar.', 'Sec. 68', 'Correct. Every milestone and filing (MGT-14, SH-9, 7-day extinction, SH-11 + SH-15 in 30d) matches Sec. 68.'],
        distractors: [
          ['Approve buy-back via Board resolution and skip SH-9 solvency filing.', 'Sec. 68(6)', 'SH-9 is mandatory before buy-back, and 20% requires SR.'],
          ['Keep bought-back shares as treasury stock for future resale profits.', 'Sec. 68(7)', 'Indian law requires physical extinguishment within 7 days — no treasury stock.'],
          ['Delay SH-11 return until the next AGM annual return submission.', 'Sec. 68(10)', 'SH-11 must be filed with ROC and SEBI within 30 days of completion.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-2.8-bm-d2',
        prompt: 'Which issue is still permitted during the 6-month cooling-off period after buy-back?',
        caseContext: 'Sec. 68(8) exceptions',
        requiredCitations: ['Sec. 68(8)'],
        correct: ['Bonus issue or discharging subsisting ESOPs/warrants/conversions.', 'Sec. 68(8)', 'Correct. Bonus issues and allotments fulfilling subsisting obligations (conversion of warrants, stock options/ESOPs, sweat equity, preference/debenture conversion) remain allowed.'],
        distractors: [
          ['Fresh public IPO tranche of identical equity shares for expansion.', 'Sec. 68(8)', 'Fresh cash issues of the same kind of security are barred for 6 months.'],
          ['Preferential cash allotment of equity shares to new PE investors.', 'Sec. 68(8)', 'Preferential cash equity issues are barred during cooling-off.'],
          ['Rights issue of identical equity shares solely to raise working cash.', 'Sec. 68(8)', 'Rights issues of same-kind shares for cash are barred for 6 months.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-2.8-bm-standalone-d1',
      prompt: 'Standalone Board Review — Within how many days must bought-back shares be extinguished?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 68(7)'],
      correct: ['Within 7 days of the last date of completion of buy-back.', 'Sec. 68(7)', 'Correct. Sec. 68(7) mandates extinguishing and physically destroying bought-back securities within 7 days of completion.'],
      distractors: [
        ['Within 90 days after close of the audited financial year end.', 'Sec. 68(7)', 'Statutory limit is 7 days, not 90 days post-FY.'],
        ['Within 30 days after receiving approval from the Regional Director.', 'Sec. 68(7)', 'No RD approval applies; extinction must happen in 7 days.'],
        ['Within 180 days unless resold on exchange at higher market price.', 'Sec. 68(7)', 'Resale as treasury stock is prohibited in India.'],
      ],
    }),
    verifyFlags: ['Sec 68', 'SH-9', 'SH-11'],
  }),
];
