import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH5TO8_DUAL_ROLE_STORAGE_KEY = 'dualrole:ch5to8:v1';

export const CH5TO8_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'ch5to8-cv1-deposits',
    code: 'CV1',
    title: 'Eligible Public Company Deposits (Sec. 76)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Public Deposit Acceptance & DPT-1 / DPT-3 Board Pack (Sec. 76)',
      content:
        'Prepared by CM: Verified eligible company test (Public co., net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr), 10% members + 25% public deposit cap (35% total), mandatory annual credit rating (Rule 3(8)), 20% Deposit Repayment Reserve by 30 Apr (Sec. 73(2)(c)), and Form DPT-3 due 30 Jun.',
    },
    bmBriefing:
      'Review the Treasury proposal to accept fixed deposits from the general public. Verify eligibility, credit rating, and Sec. 76A personal-officer exposure.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch5to8-cv1-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Deposit Pack. What net worth / turnover test qualifies an "Eligible Company" u/s 76?',
        requiredCitations: ['Sec. 76(1)', 'Rule 2(1)(e)'],
        correct: ['Confirm: net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr (plus SR).', 'Sec. 76(1)', 'Correct. Only a public company meeting ≥₹100 Cr net worth OR ≥₹500 Cr turnover (with prior SR) may invite public deposits u/s 76.'],
        distractors: [
          ['Approve: any private company with ₹5 Cr paid-up capital qualifies.', 'Sec. 76(1)', 'Private companies can never accept deposits from the general public.'],
          ['Approve: ₹10 Cr net worth alone permits unlimited public deposits.', 'Rule 2(1)(e)', 'Minimum threshold is ₹100 Cr net worth OR ₹500 Cr turnover.'],
          ['Skip credit rating: credit rating is optional for 3-year deposits.', 'Rule 3(8)', 'Annual credit rating from a recognised agency is mandatory.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch5to8-cv1-bm-d2',
        prompt: 'If repayment fails or deposits are accepted illegally, what personal consequence hits defaulting officers u/s 76A?',
        requiredCitations: ['Sec. 76A'],
        correct: ['Up to 7 years jail AND ₹25 lakh to ₹2 crore fine (+ refund).', 'Sec. 76A', 'Correct. Sec. 76A imposes strict criminal liability on officers in default (up to 7 yrs imprisonment + ₹25L–₹2 Cr fine), plus company penalty min ₹1 Cr / 2× deposit.'],
        distractors: [
          ['Nominal ₹10,000 compoundable fee with zero personal liability.', 'Sec. 76A', 'Sec. 76A is a severe non-trivial criminal and financial sanction.'],
          ['Only external auditors face penalties; directors remain shielded.', 'Sec. 76A', 'Every officer in default faces personal prosecution u/s 76A.'],
          ['Reclassification of overdue public deposits into free reserves.', 'Sec. 76A', 'Unpaid deposits remain strict liabilities plus statutory interest.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch5to8-cv1-bm-standalone',
      prompt: 'Standalone Board Review — What DRR percentage must be parked in a scheduled bank by 30 April each year?',
      requiredCitations: ['Sec. 73(2)(c)'],
      correct: ['At least 20% of deposits maturing during the following financial year.', 'Sec. 73(2)(c)', 'Correct. Deposit Repayment Reserve Account must hold ≥20% of deposits maturing in the next FY by 30 April each year.'],
      distractors: [
        ['Flat 5% of total annual sales turnover held in office petty cash.', 'Sec. 73(2)(c)', 'DRR is 20% of maturing deposits in a separate scheduled bank account.'],
        ['50% of authorised share capital pledged with the stock exchange.', 'Sec. 73(2)(c)', 'Unrelated to authorised capital; based on maturing deposits.'],
        ['Zero reserve required if Board holds an annual statutory audit.', 'Sec. 73(2)(c)', 'DRR maintenance is mandatory regardless of audit opinion.'],
      ],
    }),
  },
  {
    scenarioId: 'ch5to8-cv2-charges',
    code: 'CV2',
    title: 'Charges Register & Condonation (Sec. 77–87)',
    handoffArtifact: {
      type: 'filing',
      title: 'Charge Registration & CHG-1 / CHG-4 Compliance Sheet',
      content:
        'Prepared by CM: Verified creation/modification of secured bank charge — Form CHG-1 timeline: 30 days normal + 30 days additional fee + 60 days ad valorem fee (post-2019 = 120d max). Satisfaction Form CHG-4: 30d normal (up to 300d with addl. fee). Register CHG-7 kept permanently.',
    },
    bmBriefing:
      'Review a late-discovered bank mortgage charge before signing debt covenants. Ensure valid perfection of charge and protect against liquidator voidness.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch5to8-cv2-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s CHG-1 Timeline Sheet. What is the maximum filing window after charge creation?',
        requiredCitations: ['Sec. 77(1)'],
        correct: ['Confirm: 30 + 30 + 60 days (120 days total with escalating fees).', 'Sec. 77(1)', 'Correct. Post-2019 amendment, CHG-1 permits 30d normal, +30d with additional fee, and +60d with ad valorem fee (120 days max).'],
        distractors: [
          ['Approve 300 days automatically matching old pre-2019 charge law.', 'Sec. 77(1)', 'The old 300-day CHG-1 window was abolished by the 2019 amendment.'],
          ['Wait until loan repayment ends before filing Form CHG-1 with ROC.', 'Sec. 77(1)', 'Unregistered charges lose secured priority against liquidators/creditors.'],
          ['Skip CHG-1 entirely when charge covers movable factory machinery.', 'Sec. 77(1)', 'Post-2013 Act covers charges on ANY property (movable or immovable).'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch5to8-cv2-bm-d2',
        prompt: 'What commercial risk arises if a lender’s ₹15 Cr charge stays unregistered beyond Sec. 77 windows?',
        requiredCitations: ['Sec. 77(3)'],
        correct: ['Void against liquidator/creditors; debt stands payable immediately.', 'Sec. 77(3) & (4)', 'Correct. Unregistered charge loses security priority in winding up, though the underlying repayment obligation remains intact (unsecured).'],
        distractors: [
          ['The entire ₹15 Cr loan is forgiven automatically by the bank.', 'Sec. 77(4)', 'Sec. 77(4) expressly keeps the underlying repayment obligation alive.'],
          ['Loan converts automatically into fully paid preference shares.', 'Sec. 77(3)', 'Unregistered charges never convert into equity or preference shares.'],
          ['Zero consequence applies if Board keeps the loan PDF inside email.', 'Sec. 77(3)', 'Internal records never substitute for public ROC registration.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch5to8-cv2-bm-standalone',
      prompt: 'Standalone Board Review — Which form petitions the Central Govt (RD) to condone delay in filing CHG-4 satisfaction?',
      requiredCitations: ['Sec. 87', 'Rule 12 Charges'],
      correct: ['Form CHG-8 filed with Regional Director for delay condonation.', 'Sec. 87 · CHG-8', 'Correct. Sec. 87 enables filing Form CHG-8 with the Regional Director (CG) for rectification/condonation of CHG-4 satisfaction omissions.'],
      distractors: [
        ['Form CHG-6 filed by the company secretary within 7 calendar days.', 'Sec. 84', 'CHG-6 reports receiver/manager appointment, not condonation.'],
        ['Form PAS-6 certified by a practicing accountant every half-year.', 'Rule 9A PAS', 'PAS-6 covers demat share reconciliation, not charges.'],
        ['Form SH-13 executed by individual holders with witness signature.', 'Sec. 72', 'SH-13 is the nomination form for securities.'],
      ],
    }),
  },
  {
    scenarioId: 'ch5to8-cv3-registers',
    code: 'CV3',
    title: 'Statutory Registers & Beneficial Interest (Sec. 88–89)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Statutory Registers (MGT-1/2) & MGT-4/5/6 Verification Audit',
      content:
        'Prepared by CM: Verified Register of Members (MGT-1, permanent custody), Debenture Register (MGT-2), and beneficial-interest separation declarations (MGT-4 registered holder + MGT-5 beneficial owner → 30d each; MGT-6 company filing to ROC within 30d of receipt).',
    },
    bmBriefing:
      'A nominee shareholder votes at an AGM without filing MGT-4/5/6 declarations. Decide the Board’s legal posture on vote validity and dividend rights.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch5to8-cv3-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Audit. If MGT-4/5/6 are unfiled, can the beneficial owner enforce voting rights?',
        requiredCitations: ['Sec. 89(8)'],
        correct: ['Reject vote: rights unenforceable u/s 89(8), except dividends.', 'Sec. 89(8)', 'Correct. Sec. 89(8) bars the beneficial owner from enforcing ANY right on those shares until declarations are filed, while dividend obligation remains.'],
        distractors: [
          ['Count vote: verbal assurance from the legal owner waives MGT-6.', 'Sec. 89(8)', 'Written MGT-4/5/6 filings are mandatory statutory preconditions.'],
          ['Forfeit the shares permanently and confiscate dividend payments.', 'Sec. 89(9)', 'Dividend payout obligation expressly survives Sec. 89(8) defaults.'],
          ['Shift filing responsibility solely to the statutory auditor firm.', 'Sec. 89(6)', 'Filing MGT-6 within 30 days of receipt is the company’s duty.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch5to8-cv3-bm-d2',
        prompt: 'How long must the Register of Members (Form MGT-1) be preserved under Rule 15 M&A Rules?',
      requiredCitations: ['Rule 15(1) M&A Rules'],
        correct: ['Permanently in custody of Company Secretary or Board officer.', 'Rule 15(1) M&A', 'Correct. Register of Members and Index are preserved permanently; debenture registers and annual returns are kept for 8 years.'],
        distractors: [
          ['Three financial years, after which shredding is officially advised.', 'Rule 15(1)', 'Destroying MGT-1 after 3 years violates permanent-preservation rules.'],
          ['Five years unless extended by an Ordinary Resolution at the AGM.', 'Rule 15(1)', 'MGT-1 must be preserved permanently without expiry.'],
          ['Eight years matching routine accounting voucher retention limits.', 'Rule 15(2)', '8 years applies to MGT-2/MGT-7; MGT-1 itself is permanent.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch5to8-cv3-bm-standalone',
      prompt: 'Standalone Board Review — What inspection right do members have over the Register of Members u/s 94?',
      requiredCitations: ['Sec. 94(2)'],
      correct: ['Free inspection during business hours (min 2 hrs/day per Rule 14).', 'Sec. 94(2) · R.14', 'Correct. Members/debenture-holders inspect free; outsiders pay prescribed fee (max ₹50 per inspection).'],
      distractors: [
        ['Only institutional investors owning ≥25% equity may inspect MGT-1.', 'Sec. 94(2)', 'Every single member has free inspection rights regardless of stake.'],
        ['Zero inspection allowed without obtaining an NCLT court warrant.', 'Sec. 94(2)', 'No court order is needed for routine statutory register inspection.'],
        ['Company may charge ₹5,000 per page to every inquiring shareholder.', 'Rule 14 M&A', 'Extracts/copies are capped at ₹10 per page under Rule 14(2).'],
      ],
    }),
  },
  {
    scenarioId: 'ch5to8-cv4-sbo',
    code: 'CV4',
    title: 'Significant Beneficial Ownership (Sec. 90)',
    handoffArtifact: {
      type: 'filing',
      title: 'SBO Tracing & BEN-1 / BEN-2 / BEN-4 Escalation File (Sec. 90)',
      content:
        'Prepared by CM: Traced corporate member owning 18% shares to identify natural-person SBO (≥10% indirect/combined holding or control). Issued Form BEN-4 inquiry notice; logged BEN-1 receipt → BEN-2 filing (30d) + BEN-3 register update. Escalate to NCLT in 15d post-30d non-reply.',
    },
    bmBriefing:
      'A corporate shareholder refuses to reply to the company’s Form BEN-4 SBO inquiry notice past 30 days. Direct the Board’s statutory escalation.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch5to8-cv4-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Escalation File. What MUST the Board do when BEN-4 goes unanswered past 30 days?',
        requiredCitations: ['Sec. 90(7)'],
        correct: ['Apply to NCLT within 15 days for share-restriction orders.', 'Sec. 90(7)', 'Correct. Sec. 90(7) obligates the company to apply to NCLT within 15 days after the 30-day reply window expires for transfer/voting/dividend curbs.'],
        distractors: [
          ['Close the inquiry file politely and stop asking for disclosures.', 'Sec. 90(7)', 'Dropping the inquiry breaches statutory enforcement duties u/s 90(4A).'],
          ['Record the corporate entity itself as the natural-person SBO.', 'Rule 2(1)(h) SBO', 'Only a natural-person individual can ever be a Significant Beneficial Owner.'],
          ['Sell the unresponsive member’s shares on open market via auction.', 'Sec. 90(7)', 'Only NCLT—not the Board unilaterally—may restrict share rights.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch5to8-cv4-bm-d2',
        prompt: 'If a non-resident individual claims exemption because they own 12% DIRECTLY in their own name, is BEN-1 required?',
        requiredCitations: ['Rule 2(1)(h) SBO'],
        correct: ['No: purely direct holding without indirect stake is not SBO.', 'Rule 2(1)(h) SBO', 'Correct. SBO triggers only when holding is INDIRECT (or indirect + direct combined) ≥10%, or significant influence/control.'],
        distractors: [
          ['Yes: every single equity holder above 1% must file Form BEN-1.', 'Rule 2(1)(h)', '10% threshold and indirect holding requirement both apply.'],
          ['Yes: foreign citizenship automatically forces SBO declaration.', 'Rule 2(1)(h)', 'Direct holding alone never triggers SBO regardless of nationality.'],
          ['Yes: Board must report them to NCLT immediately for owning 12%.', 'Sec. 90(7)', 'Only unanswered BEN-4 notices trigger NCLT escalation.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch5to8-cv4-bm-standalone',
      prompt: 'Standalone Board Review — What filing deadline links Form BEN-1 receipt to Form BEN-2 ROC filing?',
      requiredCitations: ['Sec. 90(4)', 'Rule 4 SBO'],
      correct: ['Company files Form BEN-2 with ROC within 30 days of BEN-1 receipt.', 'Sec. 90(4) · R.4', 'Correct. SBO gives BEN-1 within 30 days of acquiring/changing status; company files BEN-2 within 30 days of receiving BEN-1.'],
      distractors: [
        ['File BEN-2 annually once every three years alongside AOC-4 CFS.', 'Rule 4 SBO', 'BEN-2 is an event-based 30-day filing, not triennial.'],
        ['No ROC filing is required if BEN-3 register stays at head office.', 'Sec. 90(4)', 'Both BEN-2 filing and BEN-3 register maintenance are mandatory.'],
        ['File BEN-2 within 24 hours strictly signed by the statutory auditor.', 'Rule 4 SBO', 'Company officers file BEN-2 within 30 days, not 24 hours.'],
      ],
    }),
  },
  {
    scenarioId: 'ch5to8-cv5-annual-return',
    code: 'CV5',
    title: 'Annual Return & Listed AGM Report (Sec. 92 & 121)',
    handoffArtifact: {
      type: 'filing',
      title: 'Annual Return (MGT-7 / MGT-8) & MGT-15 Filing Control Sheet',
      content:
        'Prepared by CM: Verified Form MGT-7 due 60 days from AGM (website link in Board’s Report — not full MGT-9), Form MGT-8 PCS certification (listed OR ≥₹10 Cr PU OR ≥₹50 Cr TO), and Form MGT-15 AGM report within 30 days (listed companies u/s 121).',
    },
    bmBriefing:
      'Review the final Annual Return pack before Board approval and director DSC affixation. Confirm MGT-8 certification and website disclosure compliance.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch5to8-cv5-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Control Sheet. Must full MGT-9 extract still be attached to the Board’s Report?',
        requiredCitations: ['Sec. 92(3)'],
        correct: ['Confirm: post-2017, place MGT-7 online and give web-link only.', 'Sec. 92(3)', 'Correct. Sec. 92(3) now requires placing the annual return on the website (if any) and disclosing its web-link inside the Board’s Report.'],
        distractors: [
          ['Reject: attach 60-page MGT-9 printed inside every AGM notice copy.', 'Sec. 92(3)', 'Mandatory MGT-9 attachment was omitted by the 2017 Amendment Act.'],
          ['Skip both web-link and MGT-7 filing for listed public companies.', 'Sec. 92(3)–(4)', 'Both ROC filing (60d) and web-link disclosure are mandatory.'],
          ['Publish MGT-7 exclusively inside a locked intranet employee folder.', 'Sec. 92(3)', 'Annual return link must be publicly accessible on the website.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch5to8-cv5-bm-d2',
        prompt: 'Who must certify Form MGT-8 for a listed company (or public/private co. ≥₹10 Cr PU or ≥₹50 Cr turnover)?',
        requiredCitations: ['Sec. 92(2)', 'Rule 11(2)'],
        correct: ['A Company Secretary in Practice (PCS) certifying compliance.', 'Sec. 92(2)', 'Correct. Sec. 92(2) mandates PCS certification in Form MGT-8 confirming full statement accuracy and statutory compliance.'],
        distractors: [
          ['Any in-house marketing manager holding a commerce degree.', 'Sec. 92(2)', 'MGT-8 can only be issued by a practicing Company Secretary.'],
          ['The statutory auditor firm performing the annual Ind AS audit.', 'Sec. 92(2)', 'Statutory auditors audit financial statements, not MGT-8.'],
          ['Two non-executive directors signing together on company letterhead.', 'Sec. 92(2)', 'Director signatures certify MGT-7, not independent MGT-8.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch5to8-cv5-bm-standalone',
      prompt: 'Standalone Board Review — Which filing deadline applies to Form MGT-15 (listed AGM report) vs MGT-7?',
      requiredCitations: ['Sec. 121(2)', 'Sec. 92(4)'],
      correct: ['MGT-15 within 30 days of AGM; MGT-7 within 60 days of AGM.', 'Sec. 121 · 92(4)', 'Correct. Listed AGM report (MGT-15) is due at AGM + 30 days, while Annual Return (MGT-7) is due at AGM + 60 days.'],
      distractors: [
        ['Both MGT-15 and MGT-7 are due together within 90 days of FY-end.', 'Sec. 121 · 92', 'Deadlines anchor to the AGM date (30d and 60d), not FY-end.'],
        ['MGT-15 within 60 days of AGM; MGT-7 within 15 days of AGM.', 'Sec. 121 · 92', 'That reverses the deadlines and compresses MGT-7 wrongly.'],
        ['Only MGT-7 applies; MGT-15 was abolished permanently in 2018.', 'Sec. 121(2)', 'MGT-15 remains active for all listed public companies.'],
      ],
    }),
  },
  {
    scenarioId: 'ch5to8-cv6-dividend',
    code: 'CV6',
    title: 'Dividend Out of Reserves & IEPF (Sec. 123–127)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Rule 3 Reserve Dividend & Unpaid Dividend IEPF Pack',
      content:
        'Prepared by CM: Checked 3 cumulative Rule 3 tests for declaring dividend from free reserves during inadequate profits — (1) Rate ≤ 3-yr avg, (2) Withdrawal ≤ 10% (PU + FR), (3) Balance FR post-draw ≥ 15% PU. Separate bank 5d; payout 30d; UDA 7d; IEPF transfer at 7 years.',
    },
    bmBriefing:
      'Decide the Board’s dividend payout during a low-profit year using free reserves (Rule 3) and oversee legacy Unpaid Dividend Account → IEPF transfers.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch5to8-cv6-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Rule 3 Pack. May the Board draw 12% of (PU + FR) from free reserves to match rivals?',
        requiredCitations: ['Rule 3(2) Dividend Rules'],
        correct: ['Reject: cap draw at 10% of (PU + FR) and keep ≥15% PU reserve.', 'Rule 3(2)–(4)', 'Correct. All four Rule 3 conditions (3-yr avg rate, ≤10% draw, absorb current losses, ≥15% PU reserve floor) are strictly cumulative.'],
        distractors: [
          ['Approve: draw up to 25% of reserves whenever shareholders clap.', 'Rule 3(2)', 'Exceeding 10% draw breaches Rule 3(2) free-reserve limits.'],
          ['Approve: skip setting off current-year losses before dividend draw.', 'Rule 3(3)', 'Current-year losses must be set off before paying dividend.'],
          ['Approve: use Revaluation Reserve to top up the cash payout pool.', 'Sec. 123(1)', 'Revaluation Reserve can never be used to declare dividend.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch5to8-cv6-bm-d2',
        prompt: 'Unclaimed dividend has sat inside the Unpaid Dividend Account for 7 consecutive years. What statutory step must the Board approve?',
        requiredCitations: ['Sec. 124(5)–(6)'],
        correct: ['Transfer both unpaid cash AND underlying shares to IEPF.', 'Sec. 124(5)–(6)', 'Correct. After 7 years from transfer to UDA, both unpaid dividend AND underlying shares (where dividend stayed unclaimed 7 yrs) move to IEPF.'],
        distractors: [
          ['Write back unclaimed dividend into company general profit reserve.', 'Sec. 124(5)', 'Forfeiting unclaimed shareholder dividends into company profit is illegal.'],
          ['Hold unpaid money inside promoter fixed deposit indefinitely.', 'Sec. 124(5)', 'Statutory transfer to IEPF is mandatory after 7 years.'],
          ['Transfer only cash; leave underlying shares permanently frozen.', 'Sec. 124(6)', 'Sec. 124(6) mandates transferring the underlying shares too.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch5to8-cv6-bm-standalone',
      prompt: 'Standalone Board Review — What criminal and interest penalty hits wilful failure to pay dividend within 30 days (Sec. 127)?',
      requiredCitations: ['Sec. 127'],
      correct: ['Up to 2 yrs jail + ₹1,000/day fine; company pays 18% p.a. interest.', 'Sec. 127', 'Correct. Sec. 127 holds knowingly defaulting directors liable to 2 years imprisonment + ₹1,000/day fine, plus 18% p.a. simple interest.'],
      distractors: [
        ['Flat ₹5,000 advisory notice with zero interest owed to members.', 'Sec. 127', 'Statutory interest runs at 18% p.a. during the period of default.'],
        ['6% p.a. bank savings interest capped at maximum ₹25,000 total.', 'Sec. 127', 'Statutory rate under Sec. 127 is strictly 18% p.a.'],
        ['No penalty applies if Board announces dividend in a newspaper ad.', 'Sec. 127', 'Actual dispatch/payment within 30 days of declaration is mandatory.'],
      ],
    }),
  },
];
