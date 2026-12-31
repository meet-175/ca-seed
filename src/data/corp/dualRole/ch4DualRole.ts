import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH4_DUAL_ROLE_STORAGE_KEY = 'dualrole:ch4:v1';

export const CH4_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'ch4-sc1-dvr',
    code: 'SC1',
    title: 'DVR Equity Shares (Sec. 43)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'DVR Capital Structure & Rule 4 Cap Summary (Sec. 43)',
      content:
        'Prepared by CM: Evaluated issuing Class B Differential Voting Rights equity shares — AoA authorisation verified, Ordinary Resolution required (postal ballot if listed/applicable), total voting power capped at 74% (post-2019 GSR 574(E)), zero default in FS/annual return/dividends/deposits, and no conversion of existing equity into DVR.',
    },
    bmBriefing:
      'Approve the Board’s DVR capital structure proposal for raising growth equity while retaining founder voting stability under Rule 4 SH&D.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc1-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s DVR Summary. Can the Board convert existing ordinary shares into DVR shares?',
        requiredCitations: ['Rule 4(2) SH&D Rules'],
        correct: ['Reject conversion: existing equity cannot be converted into DVR.', 'Rule 4(2) SH&D', 'Correct. Rule 4(2) forbids converting existing equity share capital with voting rights into DVR shares (and vice versa).'],
        distractors: [
          ['Approve conversion via a single Board resolution without member vote.', 'Rule 4(2) SH&D', 'Rule 4(2) strictly bans converting existing equity into DVR.'],
          ['Approve conversion if total voting power stays underneath 90% cap.', 'Rule 4(1)(c)', 'Both conversion ban AND 74% total voting power cap apply.'],
          ['Approve conversion provided the company had 3 years of net profits.', 'Rule 4 SH&D', 'Post-2019 rules removed the 3-year profit test but kept the conversion ban.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc1-bm-d2',
        prompt: 'Post-2019, what ceiling on voting power should guide the Board’s DVR equity sizing?',
        requiredCitations: ['Rule 4(1)(c) SH&D'],
        correct: ['Voting power on DVR shares must never exceed 74% of total voting.', 'Rule 4(1)(c)', 'Correct. GSR 574(E) (Aug 2019) replaced the old 26% post-issue cap with 74% of total voting power, including existing DVR shares.'],
        distractors: [
          ['DVR voting power may reach up to 95% with unanimous founder vote.', 'Rule 4(1)(c)', 'Statutory cap is strictly 74% of total voting power.'],
          ['DVR shares remain strictly capped at 10% of total equity shares.', 'Rule 4(1)(c)', 'Limit is 74% of total voting power, not 10% share count.'],
          ['No voting power ceiling applies to private technology companies.', 'Rule 4(1)(c)', 'Private companies follow AoA/exemption terms; Rule 4 sets the 74% cap.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc1-bm-standalone',
      prompt: 'Standalone Board Review — Which pre-2019 DVR condition was removed by the August 2019 amendment?',
      requiredCitations: ['Rule 4 SH&D (2019)'],
      correct: ['Consistent track record of distributable profits for past 3 years.', 'Rule 4 SH&D (2019)', 'Correct. The 2019 amendment omitted the 3-year distributable-profit prerequisite to help high-growth startups retain founder governance.'],
      distractors: [
        ['Requirement to avoid defaults in filing financial statements/returns.', 'Rule 4(1)(d)', 'No-default compliance record remains mandatory for DVR issues.'],
        ['Requirement that Articles of Association authorise DVR equity issue.', 'Rule 4(1)(a)', 'AoA authorisation remains mandatory under Rule 4(1)(a).'],
        ['Prohibition on converting existing equity shares directly into DVR.', 'Rule 4(2)', 'The conversion prohibition remains fully in force.'],
      ],
    }),
  },
  {
    scenarioId: 'ch4-sc2-premium',
    code: 'SC2',
    title: 'Securities Premium Utilisation (Sec. 52)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Securities Premium Account Governance Check (Sec. 52)',
      content:
        'Prepared by CM: Audited proposed uses of Securities Premium Account (₹12 Cr balance). Confirmed ONLY 5 permitted uses u/s 52(2) (fully paid bonus, preliminary expenses, issue expenses/commission/discount, redemption premium on pref shares/debentures, Sec. 68 buy-back). Flagged cash dividend & goodwill write-off as barred.',
    },
    bmBriefing:
      'Vette the CFO’s request to tap the Securities Premium Account to smooth annual dividends and fund working capital marketing campaigns.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc2-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Sec. 52 Audit. May the Board declare a cash dividend out of Securities Premium?',
        requiredCitations: ['Sec. 52(1)–(2)'],
        correct: ['Reject: paying cash dividend from SPA triggers Sec. 66 reduction.', 'Sec. 52(1)–(2)', 'Correct. SPA enjoys the protection of share capital; using it outside Sec. 52(2) requires NCLT-approved capital reduction u/s 66.'],
        distractors: [
          ['Approve: SPA is an unrestricted free reserve usable for dividends.', 'Sec. 52(2)', 'SPA is strictly excluded from free reserves u/s 2(43) and Sec. 123.'],
          ['Approve up to 20% of SPA balance during weak operating profit years.', 'Sec. 52(2)', 'No percentage carve-out allows cash dividends from SPA.'],
          ['Approve with a Board resolution if CFO stamps the voucher "Bonus".', 'Sec. 52(2)', 'Only fully paid bonus SHARES qualify — never cash payouts.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc2-bm-d2',
        prompt: 'For an Ind AS-compliant company (Sec. 52(3)), which uses of SPA remain permitted?',
        requiredCitations: ['Sec. 52(3)'],
        correct: ['Bonus shares, share-issue expenses, and Sec. 68 buy-back only.', 'Sec. 52(3)', 'Correct. Under Sec. 52(3), Ind AS companies cannot use SPA to write off preliminary expenses or preference/debenture redemption premium.'],
        distractors: [
          ['All five Sec. 52(2) items plus routine annual office rent expenses.', 'Sec. 52(3)', 'Sec. 52(3) narrows the list to 3 uses and never allows operating expenses.'],
          ['Unlimited write-off of operating losses without NCLT confirmation.', 'Sec. 52(3)', 'Writing off accumulated losses via SPA requires Sec. 66 NCLT reduction.'],
          ['Zero uses at all; SPA must stay permanently frozen forever.', 'Sec. 52(3)', 'Three statutory uses remain fully available under Sec. 52(3).'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc2-bm-standalone',
      prompt: 'Standalone Board Review — Which application of Securities Premium is valid under Sec. 52(2)?',
      requiredCitations: ['Sec. 52(2)(e)'],
      correct: ['Funding buy-back of own shares or securities under Section 68.', 'Sec. 52(2)(e)', 'Correct. Sec. 52(2)(e) expressly permits using SPA for buy-back of own shares or other securities in accordance with Sec. 68.'],
      distractors: [
        ['Paying executive performance cash bonuses during a revenue dip.', 'Sec. 52(2)', 'Payroll and executive bonuses cannot be charged to SPA.'],
        ['Declaring interim cash dividends to boost market stock price.', 'Sec. 123', 'SPA can never fund cash dividends under Sec. 123.'],
        ['Funding promoter personal property mortgages with zero disclosure.', 'Sec. 52(2)', 'Diverting SPA to promoters breaches capital-maintenance rules.'],
      ],
    }),
  },
  {
    scenarioId: 'ch4-sc3-discount',
    code: 'SC3',
    title: 'Shares at Discount Bar (Sec. 53)',
    handoffArtifact: {
      type: 'note',
      title: 'Share Pricing & Sec. 53 Voidness Advisory Memo',
      content:
        'Prepared by CM: Advised Board that issuing shares below face value is void u/s 53(2), except sweat equity (Sec. 54) and statutory creditor debt conversion (Sec. 53(2A) eff. 9 Feb 2018). Default incurs penalty equal to amount raised or ₹5L (whichever less) + 12% p.a. refund.',
    },
    bmBriefing:
      'A distressed supplier offers to accept ₹10 equity shares priced at ₹7 each to settle invoices, outside any statutory restructuring plan. Decide the Board’s response.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc3-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Advisory Memo. Is the bilateral vendor discount issue valid u/s 53(2A)?',
        requiredCitations: ['Sec. 53(1)–(2A)'],
        correct: ['Reject: Sec. 53(2A) applies only to statutory debt resolution plans.', 'Sec. 53(2A)', 'Correct. Voluntary vendor settlements outside a statutory resolution/debt-restructuring scheme cannot issue shares at a discount.'],
        distractors: [
          ['Approve: any creditor invoice qualifies automatically u/s 53(2A).', 'Sec. 53(2A)', 'Sec. 53(2A) strictly requires a statutory resolution/restructuring scheme.'],
          ['Approve: Sec. 53 bars discount only on public IPO share issues.', 'Sec. 53(1)', 'Sec. 53 applies to both private and public companies alike.'],
          ['Approve: print ₹10 on certificates while collecting ₹7 privately.', 'Sec. 53(3)', 'Concealing a discount issue triggers severe Sec. 53(3) & Sec. 447 liability.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc3-bm-d2',
        prompt: 'What alternative lawful route can reward a technical co-founder with shares below market value (or for know-how)?',
        requiredCitations: ['Sec. 54'],
        correct: ['Issue Sweat Equity u/s 54 (SR + valuation + 3-year lock-in).', 'Sec. 54 · R.8 SH&D', 'Correct. Sec. 54 creates an explicit exception for sweat equity issued to directors/employees for know-how/IP with SR and registered valuation.'],
        distractors: [
          ['Issue ordinary shares at ₹1 against ₹10 face value via simple BR.', 'Sec. 53(1)', 'Ordinary shares below par value are completely void u/s 53(2).'],
          ['Allot shares free of cost without board minutes or Form PAS-3.', 'Sec. 39', 'Every allotment requires proper authority, consideration, and PAS-3.'],
          ['Issue redeemable preference shares disguised as unsecured cash.', 'Sec. 55', 'Preference shares still require full lawful consideration.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc3-bm-standalone',
      prompt: 'Standalone Board Review — What interest rate applies on refunding money raised in violation of Sec. 53?',
      requiredCitations: ['Sec. 53(3)'],
      correct: ['Refund all monies received with 12% p.a. interest plus statutory fine.', 'Sec. 53(3)', 'Correct. Sec. 53(3) mandates refunding monies collected with 12% p.a. interest alongside penalty up to ₹5L (or amount raised, whichever less).'],
      distractors: [
        ['Zero refund required; shares automatically convert into gift equity.', 'Sec. 53(2)–(3)', 'Discount allotments are void and strictly refundable with interest.'],
        ['Refund principal alone with zero interest after ten fiscal years.', 'Sec. 53(3)', '12% p.a. interest runs from the date of receipt of monies.'],
        ['Convert the discounted sum into an interest-free promoter deposit.', 'Sec. 73', 'Unauthorised conversion breaches deposit rules under Sec. 73.'],
      ],
    }),
  },
  {
    scenarioId: 'ch4-sc4-preference',
    code: 'SC4',
    title: 'Preference Shares & CRR (Sec. 55)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Preference Share Redemption & CRR Resolution Pack (Sec. 55)',
      content:
        'Prepared by CM: Confirmed ₹10 Cr redeemable preference shares approaching 20-year statutory maturity (30 yrs only for infrastructure projects). Checked redemption sources: fresh issue proceeds OR profits available for dividend (transfer nominal value to CRR). Filed SH-7 in 30 days.',
    },
    bmBriefing:
      'Approve the Board’s preference share redemption funding plan and verify solvency & CRR capital-maintenance discipline.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc4-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Resolution Pack. Can partly paid preference shares be redeemed immediately?',
        requiredCitations: ['Sec. 55(2)(b)'],
        correct: ['Reject: make shares fully paid first before redeeming u/s 55.', 'Sec. 55(2)(b)', 'Correct. Preference shares cannot be redeemed unless they are fully paid up; make final call first before redemption.'],
        distractors: [
          ['Approve: redeem unpaid face value straight out of current bank loan.', 'Sec. 55(2)(b)', 'Only fully paid shares redeemed from profits/fresh issue are valid.'],
          ['Approve: deduct unpaid call amounts silently without issuing notice.', 'Sec. 49', 'Valid call procedures must be completed prior to redemption.'],
          ['Approve: extend maturity to 40 years for software services firms.', 'Sec. 55(2)', 'Only prescribed infrastructure projects may extend up to 30 years.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc4-bm-d2',
        prompt: 'When redeeming ₹4 Cr preference shares purely from free reserves, what accounting entry protects creditors?',
        requiredCitations: ['Sec. 55(2)(c)'],
        correct: ['Transfer ₹4 Cr nominal value to Capital Redemption Reserve (CRR).', 'Sec. 55(2)(c)', 'Correct. Transferring nominal value to CRR preserves total permanent capital; CRR may later only issue fully paid bonus shares.'],
        distractors: [
          ['Distribute ₹4 Cr directly to equity founders as interim cash bonus.', 'Sec. 55(2)(c)', 'Cash payouts undermine creditor capital cushion during redemption.'],
          ['Leave CRR at zero because bank overdraft covers cash outflow.', 'Sec. 55(2)(c)', 'Redemption out of profits unconditionally requires CRR transfer.'],
          ['Write off ₹4 Cr against Revaluation Reserve from office real estate.', 'Sec. 55(2)(c)', 'Revaluation reserves are not profits available for dividend/CRR.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc4-bm-standalone',
      prompt: 'Standalone Board Review — What statutory option exists if Aarav cannot redeem maturing preference shares u/s 55(3)?',
      requiredCitations: ['Sec. 55(3)'],
      correct: ['Issue further redeemable pref shares with 75% consent & NCLT nod.', 'Sec. 55(3)', 'Correct. With consent of holders of 3/4th in value plus NCLT approval, unredeemed shares + dividend may be replaced by fresh pref shares.'],
      distractors: [
        ['Convert unpaid preference capital into zero-value expired coupons.', 'Sec. 55(3)', 'Unilateral forfeiture of preference shareholder claims is unlawful.'],
        ['Extend redemption date forever via an ordinary Board meeting vote.', 'Sec. 55(3)', 'Requires 3/4th holder consent plus formal NCLT approval.'],
        ['Ignore maturity date permanently without disclosing in Balance Sheet.', 'Sec. 129', 'Financial statements must transparently disclose arrears/defaults.'],
      ],
    }),
  },
  {
    scenarioId: 'ch4-sc5-transfer',
    code: 'SC5',
    title: 'Transfer Refusal & Rectification (Sec. 56–59)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Share Transfer Scrutiny & Sec. 58 Refusal Memo',
      content:
        'Prepared by CM: Verified SH-4 instrument (duly stamped, executed within 60 days), original share certificate, and AoA transfer-restriction clauses. Flagged notice window for refusing transfer: 30 days from receipt (private co. Sec. 58(1); public co. Sec. 58(4) sufficient cause only).',
    },
    bmBriefing:
      'A minority shareholder seeks to transfer shares to a direct rival. Evaluate lawful Board refusal grounds under Sec. 58 and NCLT appeal exposure.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc5-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Scrutiny Memo. Within how many days must refusal notice with reasons reach parties?',
        requiredCitations: ['Sec. 58(1)'],
        correct: ['Confirm: 30 days from delivery of SH-4, stating valid AoA reasons.', 'Sec. 58(1)', 'Correct. Under Sec. 58(1), a private company refusing transfer must notify both transferor and transferee within 30 days with reasons.'],
        distractors: [
          ['Approve silent rejection with zero written notice to either party.', 'Sec. 58(1)', 'Silence triggers an extended 60-day NCLT appeal right u/s 58(3).'],
          ['Wait 180 days before deciding whether to register the SH-4 deed.', 'Sec. 58(1)', 'Statutory refusal notice window is strictly 30 days from receipt.'],
          ['Return SH-4 unsigned to save Board minutes drafting effort.', 'Sec. 58(1)', 'Transfer refusal requires a reasoned Board decision and notice.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc5-bm-d2',
        prompt: 'For a PUBLIC company (post-conversion), may the Board refuse a valid stamped SH-4 simply because it dislikes the buyer?',
        requiredCitations: ['Sec. 58(2)'],
        correct: ['No: public shares are freely transferable absent sufficient cause.', 'Sec. 58(2)', 'Correct. Public-company securities are freely transferable; refusal requires legally sufficient cause (not personal bias or rivalry).'],
        distractors: [
          ['Yes: public Boards hold arbitrary veto identical to private clubs.', 'Sec. 58(2)', 'Public companies cannot impose blanket private-style transfer bans.'],
          ['Yes: Board may refuse if buyer lives in a different Indian state.', 'Sec. 58(2)', 'Buyer residency inside India is never valid sufficient cause.'],
          ['Yes: refuse transfer until seller surrenders 50% equity as penalty.', 'Sec. 58(2)', 'Demanding surrender of shares is wholly unlawful and oppressive.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc5-bm-standalone',
      prompt: 'Standalone Board Review — What remedy exists under Sec. 59 if a member’s name is wrongly omitted from the Register?',
      requiredCitations: ['Sec. 59(1)'],
      correct: ['Aggrieved person may apply to NCLT to rectify the register.', 'Sec. 59(1)', 'Correct. Sec. 59 grants Tribunal rectification powers for improper entry, omission, or unnecessary delay in updating the Register of Members.'],
      distractors: [
        ['Only SEBI may order register updates inside private companies.', 'Sec. 59(1)', 'NCLT exercises rectification jurisdiction under Sec. 59.'],
        ['No legal remedy exists once the Board signs the annual minutes.', 'Sec. 59(1)', 'Tribunal can rectify registers despite prior Board minutes.'],
        ['File Form MGT-11 to replace the missing shareholder record.', 'Sec. 105', 'MGT-11 is a proxy form, unrelated to register rectification.'],
      ],
    }),
  },
  {
    scenarioId: 'ch4-sc6-reduction',
    code: 'SC6',
    title: 'Capital Reduction (Sec. 66)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Capital Reduction Proposal & NCLT Process Brief (Sec. 66)',
      content:
        'Prepared by CM: Evaluated write-off of accumulated losses via paid-up capital reduction. Confirmed Special Resolution + NCLT confirmation + 3-month notice to CG/ROC/SEBI (if listed)/creditors, auditor certificate on Sec. 133 accounting standards, and bar if deposit arrears exist.',
    },
    bmBriefing:
      'Vette the commercial case for a Sec. 66 capital reduction to clean up the balance sheet before institutional fundraising, protecting creditor confidence.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc6-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Brief. Can Aarav run Sec. 66 reduction while carrying unpaid matured public deposits?',
        requiredCitations: ['Sec. 66(1) proviso'],
        correct: ['Reject: deposit/interest arrears strictly bar Sec. 66 reduction.', 'Sec. 66(1) proviso', 'Correct. Sec. 66(1) proviso prohibits reduction of share capital if the company is in arrears in repaying any deposits or interest thereon.'],
        distractors: [
          ['Approve: NCLT waives deposit arrears automatically for startups.', 'Sec. 66(1) proviso', 'Zero arrears in deposit repayment is a strict statutory precondition.'],
          ['Approve: reduce capital via Ordinary Resolution without NCLT order.', 'Sec. 66(1)', 'Sec. 66 strictly requires SR plus formal NCLT confirmation.'],
          ['Hide overdue deposit interest from the statutory auditor certificate.', 'Sec. 447', 'Concealing arrears renders the filing fraudulent and voidable.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc6-bm-d2',
        prompt: 'Within what deadline must the NCLT capital-reduction order be filed with ROC in Form INC-28?',
        requiredCitations: ['Sec. 66(5)'],
        correct: ['Within 30 days of receipt of the certified NCLT confirmation order.', 'Sec. 66(5)', 'Correct. Copy of NCLT order and approved minute must be delivered to ROC within 30 days of receipt for registration certificate.'],
        distractors: [
          ['Within 180 days along with next year’s annual return filing.', 'Sec. 66(5)', 'Statutory deadline is 30 days from receipt of the order.'],
          ['Never; NCLT sends notice privately so company skips ROC filing.', 'Sec. 66(5)', 'The company itself must file Form INC-28 with ROC within 30 days.'],
          ['Within 24 hours strictly in Form PAS-3 as an equity allotment.', 'Sec. 39', 'PAS-3 covers allotments, not NCLT reduction orders.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc6-bm-standalone',
      prompt: 'Standalone Board Review — Which action is NOT a capital reduction requiring NCLT confirmation u/s 66?',
      requiredCitations: ['Sec. 61(1)(e)', 'Sec. 68'],
      correct: ['Sec. 68 buy-back and cancelling unissued shares under Sec. 61(1)(e).', 'Sec. 61 · 66(6) · 68', 'Correct. Sec. 66(6) expressly excludes Sec. 68 buy-backs, and cancelling unissued shares u/s 61(1)(e) is not a reduction.'],
      distractors: [
        ['Cancelling paid-up equity cash lost on accumulated trading deficits.', 'Sec. 66(1)(b)(i)', 'Writing off lost paid-up capital is a classic Sec. 66 reduction.'],
        ['Paying off paid-up capital in excess of company commercial wants.', 'Sec. 66(1)(b)(ii)', 'Refunding excess paid-up capital requires Sec. 66 NCLT approval.'],
        ['Extinguishing unpaid liability on partly paid equity shareholdings.', 'Sec. 66(1)(a)', 'Reducing unpaid liability requires Sec. 66 SR + NCLT confirmation.'],
      ],
    }),
  },
  {
    scenarioId: 'ch4-sc7-fin-assist',
    code: 'SC7',
    title: 'Financial Assistance Bar (Sec. 67)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 67 Financial Assistance & Employee Loan Compliance Note',
      content:
        'Prepared by CM: Reviewed proposal to lend ₹40 lakh to executives to buy Aarav shares. Flagged Sec. 67(2) prohibition for public companies (private companies exempt subject to GSR 464(E) 3 conditions: no body corporate member, borrowings < 2× paid-up or ₹50 Cr lower, no default). Narrow employee-loan cap = 6 months salary.',
    },
    bmBriefing:
      'Vette the commercial soundness and legality of providing company-funded loans to senior staff or an acquisition vehicle to buy Aarav equity.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch4-sc7-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Note. If Aarav converts to Public, can it lend ₹40L to a buyer vehicle acquiring Aarav shares?',
        requiredCitations: ['Sec. 67(2)'],
        correct: ['Reject: public companies cannot finance buying own/holding shares.', 'Sec. 67(2)', 'Correct. Sec. 67(2) strictly prohibits public companies from giving loans, guarantees, or security for purchasing own or holding-co shares.'],
        distractors: [
          ['Approve: commercial loans at 10% interest escape Sec. 67(2) limits.', 'Sec. 67(2)', 'Interest rate does not exempt prohibited financial assistance.'],
          ['Approve: funding through a guarantee instead of cash skips Sec. 67.', 'Sec. 67(2)', 'Sec. 67 expressly covers loans, guarantees, AND security alike.'],
          ['Approve: only listed companies are barred under Sec. 67(2) rules.', 'Sec. 67(2)', 'Sec. 67(2) applies to ALL public companies (listed and unlisted).'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch4-sc7-bm-d2',
        prompt: 'Under the Sec. 67(3)(c) employee-loan exception (non-director/KMP staff), what maximum loan cap applies?',
        requiredCitations: ['Sec. 67(3)(c)'],
        correct: ['Not exceeding 6 months’ salary or wages for fully paid shares.', 'Sec. 67(3)(c)', 'Correct. Bonafide non-director/KMP employees may borrow up to 6 months’ salary solely to purchase/subscribe fully paid shares of the company.'],
        distractors: [
          ['Up to 5 years’ gross CTC including unvested promoter bonuses.', 'Sec. 67(3)(c)', 'Statutory cap is strictly 6 months’ salary/wages.'],
          ['Unlimited loan amount for directors holding over 25% equity stake.', 'Sec. 67(3)(c)', 'Directors and KMP are expressly excluded from Sec. 67(3)(c) loans.'],
          ['Up to ₹1 crore flat per employee regardless of monthly salary.', 'Sec. 67(3)(c)', 'Cap is linked to 6 months’ salary, not a ₹1 Cr flat amount.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch4-sc7-bm-standalone',
      prompt: 'Standalone Board Review — Under GSR 464(E), when is a private company exempt from Sec. 67?',
      requiredCitations: ['Sec. 67 · GSR 464(E)'],
      correct: ['No corporate member, debt < lower of 2× PU/₹50 Cr, zero default.', 'GSR 464(E)', 'Correct. All three conditions must hold cumulatively for a private company to enjoy the GSR 464(E) exemption from Sec. 67.'],
      distractors: [
        ['Every private company unconditionally regardless of bank debt size.', 'GSR 464(E)', 'Private exemption fails if corporate investors or high debt exist.'],
        ['Whenever Board passes a resolution notarised on ₹100 stamp paper.', 'GSR 464(E)', 'Board resolutions cannot substitute for the three GSR 464(E) tests.'],
        ['Only private companies engaged exclusively in software exports.', 'GSR 464(E)', 'Sector type is irrelevant to the GSR 464(E) exemption conditions.'],
      ],
    }),
  },
];
