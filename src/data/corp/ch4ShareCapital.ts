import type { CompanyLedger, CorpRole, LedgerMutation } from '../../types/corp/companyLedger';

export interface Ch4DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface Ch4Decision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  options: Ch4DecisionOption[];
}

export interface Ch4Scenario {
  id: string;
  code: 'SC1' | 'SC2' | 'SC3' | 'SC4' | 'SC5' | 'SC6' | 'SC7';
  title: string;
  subtitle: string;
  briefing: string[];
  estimatedMinutes: number;
  lawRefIds: string[];
  decisions: Ch4Decision[];
}

export const CH4_SCENARIOS: Ch4Scenario[] = [
  {
    id: 'ch4-sc1-dvr',
    code: 'SC1',
    title: 'Differential Voting Rights (Sec. 43)',
    subtitle: 'Rule 4 conditions, AOA authority, OR & 74% total voting power cap',
    briefing: [
      'Aarav’s founders want to raise growth capital by issuing equity shares carrying differential dividend and voting rights while retaining founder control.',
      'Evaluate the statutory route and voting-power cap under Sec. 43(a) read with Rule 4 of the Share Capital and Debentures Rules, 2014.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['sec43-a-rule4-dvr'],
    decisions: [
      {
        id: 'ch4-sc1-d1',
        prompt: 'What is the compliant route to issue shares with differential rights as to dividend, voting, or otherwise?',
        caseContext: 'Proposed DVR equity issue to strategic investors',
        requiredCitations: ['Sec. 43(a)', 'Rule 4'],
        hasVerify: true,
        verifyNote: 'Sec 43(a) + Rule 4 — DVR share conditions and 74% voting ceiling (Rule 4(2)(h)).',
        options: [
          {
            id: 'a',
            label: 'Equity only u/s 43(a) & Rule 4: AOA authority, OR, and max 74% voting power.',
            isCorrect: true,
            citation: 'Sec. 43(a) & Rule 4',
            feedback: 'Correct. DVR shares must be equity shares authorised by AOA, approved by Ordinary Resolution, and capped at 74% of total voting power. Sub-rule citation flagged VERIFY.',
          },
          {
            id: 'b',
            label: 'Issue DVR shares via Board consent alone without AOA authority.',
            isCorrect: false,
            citation: 'Rule 4',
            feedback: 'Incorrect. Both AOA authorisation and a general meeting Ordinary Resolution are mandatory.',
          },
          {
            id: 'c',
            label: 'Issue preference shares carrying differential voting rights without equity limits.',
            isCorrect: false,
            citation: 'Sec. 43(a)',
            feedback: 'Incorrect. DVR rights apply to equity share capital under Sec. 43(a)(ii), not preference shares.',
          },
          {
            id: 'd',
            label: 'Issue DVR shares freely to any investor without a member resolution or voting-power cap.',
            isCorrect: false,
            citation: 'Rule 4',
            feedback: 'Incorrect. Ordinary Resolution approval and the 74% voting power cap cannot be bypassed.',
          },
        ],
      },
      {
        id: 'ch4-sc1-d2',
        prompt: 'What is the maximum permissible voting power of DVR shares relative to total voting power?',
        caseContext: 'Cap-table check after proposed DVR allotment',
        requiredCitations: ['Rule 4(2)(h)', 'Sec. 43(a)'],
        hasVerify: true,
        verifyNote: 'Confirm Rule 4(1)(c) vs Rule 4(2)(h) 74% voting power cap wording.',
        options: [
          {
            id: 'a',
            label: 'Max 74% of total voting power (Rule 4(2)(h)); 26% stays normal equity.',
            isCorrect: true,
            citation: 'Rule 4(2)(h)',
            feedback: 'Correct. DVR voting power cannot exceed 74% of total voting power (including voting power of DVR shares issued earlier), leaving at least 26% with normal equity. Re-check Rule 4(1)(c) vs 4(2)(h).',
          },
          {
            id: 'b',
            label: 'Max 26% total voting power with no cap on differential dividends.',
            isCorrect: false,
            citation: 'Rule 4',
            feedback: 'Incorrect. The former 26% cap was raised to 74% of total voting power in August 2019.',
          },
          {
            id: 'c',
            label: 'Up to 90% of total voting power whenever promoters pass a Special Resolution.',
            isCorrect: false,
            citation: 'Rule 4',
            feedback: 'Incorrect. Total DVR voting power may never exceed 74% regardless of resolution type.',
          },
          {
            id: 'd',
            label: 'No statutory voting power ceiling applies to unlisted private companies u/s 43(a).',
            isCorrect: false,
            citation: 'Sec. 43(a)',
            feedback: 'Incorrect. The 74% cap applies under Rule 4 unless specifically exempted via Articles under GSR 464(E).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4-sc2-premium',
    code: 'SC2',
    title: 'Securities Premium Utilisation (Sec. 52)',
    subtitle: 'Prohibition on dividends & six permitted statutory uses',
    briefing: [
      'The CFO proposes dipping into the Securities Premium Account to declare an interim dividend and fund routine working capital during a short cash crunch.',
      'Test the proposal strictly against Sec. 52(2) permitted applications.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['sec52-2-premium'],
    decisions: [
      {
        id: 'ch4-sc2-d1',
        prompt: 'Can the CFO use the Securities Premium Account to pay equity dividends during a cash-flow gap?',
        caseContext: 'Securities Premium balance: ₹85 lakh | Proposed dividend: ₹20 lakh',
        requiredCitations: ['Sec. 52(2)'],
        hasVerify: true,
        verifyNote: 'Sec 52(2) — 6 permitted purposes; dividends prohibited.',
        options: [
          {
            id: 'a',
            label: 'No — Sec. 52(2) allows only 6 specified uses; dividends are barred.',
            isCorrect: true,
            citation: 'Sec. 52(2)',
            feedback: 'Correct. Securities Premium is not free reserves for dividend distribution; Sec. 52(2) restricts application strictly to its enumerated capital/issue-expense uses.',
          },
          {
            id: 'b',
            label: 'Yes — dividends allowed from premium when free reserves drop.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. Cash-flow or reserve shortfalls never unlock Securities Premium for dividends.',
          },
          {
            id: 'c',
            label: 'Yes — permitted by a simple Board resolution inside private companies.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. Board consent cannot override statutory Sec. 52(2) restrictions.',
          },
          {
            id: 'd',
            label: 'Yes — permitted solely for paying cumulative preference share dividends anytime.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. Neither equity nor preference dividends can be paid out of Securities Premium.',
          },
        ],
      },
      {
        id: 'ch4-sc2-d2',
        prompt: 'Which set accurately lists the permitted uses of Securities Premium under Sec. 52(2)?',
        caseContext: 'Board compliance note for statutory auditor sign-off',
        requiredCitations: ['Sec. 52(2)', 'Sec. 68', 'Sec. 133'],
        hasVerify: true,
        verifyNote: 'Verify whether the 6th "class of companies complying with Sec. 133" limb is still in force.',
        options: [
          {
            id: 'a',
            label: 'Bonus shares, prelim/issue write-offs, redemption premium, Sec. 68 buy-back & Sec. 133 class u/s 52(2).',
            isCorrect: true,
            citation: 'Sec. 52(2)',
            feedback: 'Correct. Covers fully paid bonus shares, preliminary expenses, share/debenture issue expenses/commission/discount, redemption premium, Sec. 68 buy-back, and prescribed Sec. 133 class expenses (check Sec. 52(2)/(3)).',
          },
          {
            id: 'b',
            label: 'Paying annual equity dividends, director sitting fees, and routine factory electricity bills.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. Dividends, remuneration, and operating bills are all prohibited uses of Securities Premium.',
          },
          {
            id: 'c',
            label: 'Funding director remuneration bonuses, brand marketing campaigns, warehouse rents, and office utilities.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. General operating expenses and director bonuses cannot draw from Securities Premium.',
          },
          {
            id: 'd',
            label: 'General working capital overdrafts, unsecured promoter loans, vendor trade payables, and routine staff payroll costs.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. Working capital and promoter loans are outside Sec. 52(2) permitted uses.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4-sc3-discount',
    code: 'SC3',
    title: 'Shares at a Discount (Sec. 53)',
    subtitle: 'Prohibition, Sec. 54 / RBI exceptions, ₹5L penalty & 12% p.a. refund',
    briefing: [
      'A distressed supplier offers to infuse equity quickly if allotted shares of face value ₹10 at ₹7 each.',
      'Assess the legality under Sec. 53(1) and the penalty/refund consequences under Sec. 53(3).',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec53-1-bar', 'sec53-2a-debt-conversion', 'sec53-3-discount-penalty'],
    decisions: [
      {
        id: 'ch4-sc3-d1',
        prompt: 'Can the company issue fresh shares at a discount to face value to raise capital quickly?',
        caseContext: 'Proposed issue: ₹10 face value shares allotted at ₹7 cash',
        requiredCitations: ['Sec. 53(1)', 'Sec. 54'],
        options: [
          {
            id: 'a',
            label: 'No — barred u/s 53(1), except Sec. 54 sweat equity or RBI debt-conversion plans.',
            isCorrect: true,
            citation: 'Sec. 53(1) & (2A)',
            feedback: 'Correct. Any issue at a discount is void under Sec. 53(2), except sweat equity u/s 54 and creditor debt-to-equity conversions under a statutory resolution plan / RBI restructuring scheme.',
          },
          {
            id: 'b',
            label: 'Yes — allowed if Board approves discount pricing in minutes.',
            isCorrect: false,
            citation: 'Sec. 53(1)',
            feedback: 'Incorrect. Board approval never creates an exception to Sec. 53(1).',
          },
          {
            id: 'c',
            label: 'Yes — permitted for any preferential allotment made to existing suppliers.',
            isCorrect: false,
            citation: 'Sec. 53(1)',
            feedback: 'Incorrect. Preferential allotments cannot be priced below nominal face value.',
          },
          {
            id: 'd',
            label: 'Yes — permitted if every shareholder gives unanimous written consent for that issue.',
            isCorrect: false,
            citation: 'Sec. 53(1)',
            feedback: 'Incorrect. Even unanimous shareholder consent cannot validate a discounted cash share issue.',
          },
        ],
      },
      {
        id: 'ch4-sc3-d2',
        prompt: 'If a company still issues shares at a discount in violation of Sec. 53, what consequence applies under Sec. 53(3)?',
        caseContext: 'Non-exempt discounted allotment already executed',
        requiredCitations: ['Sec. 53(3)'],
        hasVerify: true,
        verifyNote: 'Sec 53(3) — penalty amount (₹5 lakh / amount raised, whichever is less); confirm current wording.',
        options: [
          {
            id: 'a',
            label: 'Penalty = amount raised or ₹5L (lower) u/s 53(3) + refund at 12% p.a.',
            isCorrect: true,
            citation: 'Sec. 53(3)',
            feedback: 'Correct. Company and every officer in default face penalty equal to amount raised or ₹5 lakh, whichever is less, plus refund of all monies received with 12% p.a. interest.',
          },
          {
            id: 'b',
            label: 'Only a ₹10,000 late-filing fee; no investor refund applies.',
            isCorrect: false,
            citation: 'Sec. 53(3)',
            feedback: 'Incorrect. Sec. 53(3) requires full refund with 12% p.a. interest plus statutory penalty.',
          },
          {
            id: 'c',
            label: 'Issue stands valid and discount is adjusted into existing free reserves.',
            isCorrect: false,
            citation: 'Sec. 53(2)',
            feedback: 'Incorrect. Shares issued in breach of Sec. 53 are void under Sec. 53(2).',
          },
          {
            id: 'd',
            label: 'Penalty applies solely to subscribers; company and officers face no statutory loss.',
            isCorrect: false,
            citation: 'Sec. 53(3)',
            feedback: 'Incorrect. Liability falls squarely on the company and every officer in default.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4-sc4-preference',
    code: 'SC4',
    title: 'Preference Shares & Redemption (Sec. 55)',
    subtitle: '20-year window, redemption sources & CRR bonus-only rule',
    briefing: [
      'Aarav plans to issue redeemable preference shares to an angel fund and later redeem them out of accumulated profits.',
      'Check the issuing conditions, funding sources, and Capital Redemption Reserve transfer rules under Sec. 55.',
    ],
    estimatedMinutes: 9,
    lawRefIds: ['sec55-1-b-redemption-window', 'sec55-2-c-crr'],
    decisions: [
      {
        id: 'ch4-sc4-d1',
        prompt: 'Which set states the mandatory conditions for issuing redeemable preference shares?',
        caseContext: 'Proposed ₹50 lakh preference share term sheet',
        requiredCitations: ['Sec. 55(1)', 'Sec. 55(2)'],
        hasVerify: true,
        verifyNote: 'Sec 55(1)(b) — 20-year redemption window; confirm whether any extensions permitted.',
        options: [
          {
            id: 'a',
            label: 'AOA authority, OR, redeemable only, max 20-yr term u/s 55(1).',
            isCorrect: true,
            citation: 'Sec. 55(1)–(2)',
            feedback: 'Correct. Irredeemable preference shares are barred; AOA authorisation, resolution approval (verify SR under Rule 9 vs OR), and ≤ 20-year redemption apply (30 yrs infrastructure).',
          },
          {
            id: 'b',
            label: 'Irredeemable preference shares allowed if Board approves.',
            isCorrect: false,
            citation: 'Sec. 55(1)',
            feedback: 'Incorrect. Sec. 55(1) strictly prohibits issuing irredeemable preference shares.',
          },
          {
            id: 'c',
            label: 'Special Resolution plus mandatory 15-year fixed redemption cap for all.',
            isCorrect: false,
            citation: 'Sec. 55(2)',
            feedback: 'Incorrect. The general statutory ceiling is 20 years (30 years for infrastructure projects), not 15.',
          },
          {
            id: 'd',
            label: 'Board resolution alone without any AOA authorisation or expiry timeline set.',
            isCorrect: false,
            citation: 'Sec. 55(2)',
            feedback: 'Incorrect. AOA authorisation, member approval, and a stated redemption period are mandatory.',
          },
        ],
      },
      {
        id: 'ch4-sc4-d2',
        prompt: 'From which sources can redeemable preference shares lawfully be redeemed?',
        caseContext: 'Redemption payout of ₹50 lakh face value due',
        requiredCitations: ['Sec. 55(2)(a)', 'Sec. 55(2)(c)'],
        hasVerify: true,
        verifyNote: 'Verify statutory redemption sources and CRR linkage under Sec. 55(2).',
        options: [
          {
            id: 'a',
            label: 'Profits for dividend, fresh issue proceeds, or permitted sales; create CRR u/s 55.',
            isCorrect: true,
            citation: 'Sec. 55(2)(a)–(c)',
            feedback: 'Correct. Redemption must come out of profits available for dividend or proceeds of a fresh issue made for the purpose (or prescribed asset-sale proceeds), with CRR equal to nominal value redeemed out of profits.',
          },
          {
            id: 'b',
            label: 'Only from accumulated profits; fresh equity issue proceeds are forbidden.',
            isCorrect: false,
            citation: 'Sec. 55(2)(a)',
            feedback: 'Incorrect. Fresh issue proceeds made specifically for redemption are explicitly permitted.',
          },
          {
            id: 'c',
            label: 'Only from a fresh issue of shares; distributable profits cannot be used.',
            isCorrect: false,
            citation: 'Sec. 55(2)(a)',
            feedback: 'Incorrect. Profits otherwise available for dividend are a primary permitted source.',
          },
          {
            id: 'd',
            label: 'Directly from the Securities Premium Account without any restrictions.',
            isCorrect: false,
            citation: 'Sec. 52(2)',
            feedback: 'Incorrect. Securities Premium may cover redemption *premium*, not unrestricted nominal face value.',
          },
        ],
      },
      {
        id: 'ch4-sc4-d3',
        prompt: 'When preference shares are redeemed out of profits, what CRR requirement applies under Sec. 55(2)(c)?',
        caseContext: 'Nominal value redeemed out of free reserves: ₹50 lakh',
        requiredCitations: ['Sec. 55(2)(c)', 'Sec. 55(4)'],
        hasVerify: true,
        verifyNote: 'Sec 55(2)(c) — CRR creation; confirm the "only for fully paid bonus shares" restriction.',
        options: [
          {
            id: 'a',
            label: 'Transfer nominal value to CRR u/s 55(2)(c); use only for bonus shares.',
            isCorrect: true,
            citation: 'Sec. 55(2)(c) & (4)',
            feedback: 'Correct. A sum equal to the nominal value of shares redeemed out of profits moves to CRR, which may only be applied to issue fully paid bonus shares.',
          },
          {
            id: 'b',
            label: 'No CRR transfer is required while equity reserves stay positive.',
            isCorrect: false,
            citation: 'Sec. 55(2)(c)',
            feedback: 'Incorrect. Transferring nominal value to CRR is mandatory whenever redemption is out of profits.',
          },
          {
            id: 'c',
            label: 'Transfer 10% of nominal value to CRR and apply freely for annual dividends.',
            isCorrect: false,
            citation: 'Sec. 55(4)',
            feedback: 'Incorrect. 100% of nominal value redeemed from profits must move to CRR, and dividends are barred.',
          },
          {
            id: 'd',
            label: 'Keep CRR only until the next AGM, then merge the balance back into free reserves.',
            isCorrect: false,
            citation: 'Sec. 55(4)',
            feedback: 'Incorrect. CRR is treated as paid-up capital for reduction rules and cannot simply return to free reserves.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4-sc5-transfer',
    code: 'SC5',
    title: 'Transfer, Refusal & Forged Transfer (Sec. 56–59)',
    subtitle: 'Form SH-4 60d, Sec. 58 refusal appeal & Sec. 59 forged transfer',
    briefing: [
      'Your secretarial desk processes a share transfer packet, receives a Board refusal query, and uncovers a forged transfer deed.',
      'Resolve all three statutory gates under Sec. 56, Sec. 58, and Sec. 59.',
    ],
    estimatedMinutes: 9,
    lawRefIds: ['sec56-1-a-sh4', 'sec58-2-nclt-appeal', 'sec59-forged-transfer'],
    decisions: [
      {
        id: 'ch4-sc5-d1',
        prompt: 'What constitutes a proper instrument of transfer and delivery window under Sec. 56(1)(a)?',
        caseContext: 'Physical equity share transfer packet submitted to CS',
        requiredCitations: ['Sec. 56(1)(a)', 'SH-4'],
        hasVerify: true,
        verifyNote: 'Sec 56(1)(a) — Form SH-4; confirm the 60-day delivery window.',
        options: [
          {
            id: 'a',
            label: 'Form SH-4 stamped, dated, signed; deliver within 60 days u/s 56(1)(a).',
            isCorrect: true,
            citation: 'Sec. 56(1)(a) & SH-4',
            feedback: 'Correct. Physical transfers require duly stamped, dated, and executed Form SH-4 delivered to the company within 60 days from execution along with the share certificate.',
          },
          {
            id: 'b',
            label: 'Form SH-4 delivered within 30 days with no stamp duty needed.',
            isCorrect: false,
            citation: 'Sec. 56(1)(a)',
            feedback: 'Incorrect. The delivery window is 60 days from execution, and proper stamping is mandatory.',
          },
          {
            id: 'c',
            label: 'No Form SH-4 is required when transferor and transferee sign an email note.',
            isCorrect: false,
            citation: 'Sec. 56(1)(a)',
            feedback: 'Incorrect. Physical shares cannot be transferred by email without a valid Form SH-4.',
          },
          {
            id: 'd',
            label: 'Updating the register of members alone suffices without a signed transfer deed here.',
            isCorrect: false,
            citation: 'Sec. 56(1)(a)',
            feedback: 'Incorrect. Companies cannot register physical transfers without receiving a proper Form SH-4.',
          },
        ],
      },
      {
        id: 'ch4-sc5-d2',
        prompt: 'When a company refuses to register a share transfer under Sec. 58, what notice and appeal timelines apply?',
        caseContext: 'Refusal letter drafted after Board declines transfer',
        requiredCitations: ['Sec. 58(1)', 'Sec. 58(3)', 'Sec. 58(4)'],
        hasVerify: false,
        verifyNote: 'Sec. 58(1): 30d refusal notice. NCLT appeal: Pvt u/s 58(3) = 30d from notice / 60d from delivery; Public u/s 58(4) = 60d from notice / 90d from delivery.',
        options: [
          {
            id: 'a',
            label: 'Notice 30d; Pvt appeal 30d/60d u/s 58(3); Public 60d/90d u/s 58(4).',
            isCorrect: true,
            citation: 'Sec. 58(3) & Sec. 58(4)',
            feedback: 'Correct. Refusal notice with reasons is due within 30 days. Private company appeal lies to NCLT within 30 days of notice (or 60 days from delivery if no notice) u/s 58(3); public company appeal lies within 60 days of notice (or 90 days from delivery if no notice) u/s 58(4).',
          },
          {
            id: 'b',
            label: 'Send refusal notice in 15 days; no Tribunal appeal lies.',
            isCorrect: false,
            citation: 'Sec. 58',
            feedback: 'Incorrect. Notice window is 30 days and aggrieved parties have a statutory NCLT appeal right.',
          },
          {
            id: 'c',
            label: 'No refusal notice is required so long as Board minutes record the refusal.',
            isCorrect: false,
            citation: 'Sec. 58(1)',
            feedback: 'Incorrect. Written notice with reasons to both transferor and transferee is mandatory.',
          },
          {
            id: 'd',
            label: 'Appeal goes strictly to the ROC inside 15 days rather than to the NCLT.',
            isCorrect: false,
            citation: 'Sec. 58(3)–(4)',
            feedback: 'Incorrect. Statutory appeals against transfer refusal lie to the NCLT, not the ROC.',
          },
        ],
      },
      {
        id: 'ch4-sc5-d3',
        prompt: 'A share transfer is discovered to be based on a forged SH-4 signature. What is the legal remedy under Sec. 59?',
        caseContext: 'Original holder challenges forged deed already entered in Register',
        requiredCitations: ['Sec. 59'],
        hasVerify: true,
        verifyNote: 'Sec 59 — forged transfer remedy; confirm the company’s liability limits.',
        options: [
          {
            id: 'a',
            label: 'Forged deed is void u/s 59; restore original holder (check demat exception).',
            isCorrect: true,
            citation: 'Sec. 59',
            feedback: 'Correct. A forged transfer conveys no title. The company must restore the original holder’s name to the Register of Members under Sec. 59 (note negligence/demat bona fide purchaser nuances).',
          },
          {
            id: 'b',
            label: 'Bona fide purchaser keeps title over the original defrauded holder.',
            isCorrect: false,
            citation: 'Sec. 59',
            feedback: 'Incorrect. Forgery is null and void; a forged instrument cannot strip the true owner of title.',
          },
          {
            id: 'c',
            label: 'Shares are automatically forfeited by the ROC without restoring the true owner.',
            isCorrect: false,
            citation: 'Sec. 59',
            feedback: 'Incorrect. The remedy is rectification restoring the original holder, not forfeiture.',
          },
          {
            id: 'd',
            label: 'Company must issue double bonus shares to both parties to settle the ownership dispute.',
            isCorrect: false,
            citation: 'Sec. 59',
            feedback: 'Incorrect. The register is rectified to restore the true owner; no double bonus is mandated.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4-sc6-reduction',
    code: 'SC6',
    title: 'Reduction of Share Capital (Sec. 66)',
    subtitle: 'SR + NCLT confirmation, exceptions & deposit-default bar',
    briefing: [
      'Aarav explores cancelling unrepresented paid-up share capital after an asset write-down.',
      'Confirm the mandatory Sec. 66 approval pathway and the deposit-default precondition.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec66-2-reduction'],
    decisions: [
      {
        id: 'ch4-sc6-d1',
        prompt: 'What approvals are required to reduce share capital under Sec. 66 (outside statutory exceptions)?',
        caseContext: 'Proposed capital reduction cancelling ₹20 lakh lost capital',
        requiredCitations: ['Sec. 66(1)', 'Sec. 66(2)'],
        hasVerify: true,
        verifyNote: 'Sec 66(2) — NCLT procedure and exceptions (buy-back, preference redemption).',
        options: [
          {
            id: 'a',
            label: 'SR + NCLT order u/s 66, except Sec. 68 buy-back / Sec. 55 redemption.',
            isCorrect: true,
            citation: 'Sec. 66(1)–(2)',
            feedback: 'Correct. Capital reduction requires a Special Resolution, application to NCLT, and NCLT confirmation, except for Sec. 68 buy-back or Sec. 55 preference share redemption.',
          },
          {
            id: 'b',
            label: 'Board resolution alone suffices if paid-up capital is under ₹1 Cr.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Incorrect. Board consent alone can never authorise a share capital reduction.',
          },
          {
            id: 'c',
            label: 'Ordinary Resolution alone is sufficient with no application filed to NCLT.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Incorrect. Both Special Resolution and NCLT confirmation are mandatory under Sec. 66.',
          },
          {
            id: 'd',
            label: 'Special Resolution filed in Form MGT-14 skips NCLT confirmation completely here.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Incorrect. MGT-14 alone does not effect reduction; NCLT confirmation order is required.',
          },
        ],
      },
      {
        id: 'ch4-sc6-d2',
        prompt: 'Which financial precondition bars a company from applying for capital reduction under Sec. 66?',
        caseContext: 'Company has overdue member deposit interest on application date',
        requiredCitations: ['Sec. 66(1) Proviso'],
        hasVerify: false,
        verifyNote: 'Proviso to Sec. 66(1) bars capital reduction while in arrears of repayment of any deposits or interest thereon.',
        options: [
          {
            id: 'a',
            label: 'No reduction if in arrears on deposits or interest (Proviso to Sec. 66(1)).',
            isCorrect: true,
            citation: 'Sec. 66(1) Proviso',
            feedback: 'Correct. Under the Proviso to Sec. 66(1), no reduction of share capital is permitted if the company is in arrears in repayment of any deposits accepted by it or the interest payable thereon.',
          },
          {
            id: 'b',
            label: 'Reduction is blocked only when revenue drops under ₹10 lakh.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Incorrect. Deposit repayment defaults—not low revenue—trigger the statutory bar.',
          },
          {
            id: 'c',
            label: 'Defaulting companies may freely reduce capital if promoters pay late fee.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Incorrect. Paying a late fee does not cure overdue deposit arrears under Sec. 66.',
          },
          {
            id: 'd',
            label: 'No arrears bar applies whenever net worth stays positive on the balance sheet.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Incorrect. Deposit/interest arrears bar reduction regardless of positive net worth.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch4-sc7-fin-assist',
    code: 'SC7',
    title: 'Financial Assistance (Sec. 67)',
    subtitle: 'Ban on loans for own shares & statutory proviso exceptions',
    briefing: [
      'A public-company client wants to extend a loan to a group company so the group entity can buy shares in the client company.',
      'Assess the restriction and permitted exceptions under Sec. 67(2)–(3).',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec67-2-financial-assistance'],
    decisions: [
      {
        id: 'ch4-sc7-d1',
        prompt: 'May a public company lend money to a group company to purchase shares in the lending company?',
        caseContext: 'Proposed ₹1 Cr loan for group entity share acquisition',
        requiredCitations: ['Sec. 67(2)'],
        hasVerify: true,
        verifyNote: 'Sec 67(2) — exceptions list; confirm current proviso text.',
        options: [
          {
            id: 'a',
            label: 'No — Sec. 67(2) bars loans/security for buying own shares.',
            isCorrect: true,
            citation: 'Sec. 67(2)',
            feedback: 'Correct. A public company cannot directly or indirectly give loans, guarantees, or security as financial assistance to purchase its own (or its holding company’s) shares.',
          },
          {
            id: 'b',
            label: 'Yes — allowed once Board records arm’s-length interest.',
            isCorrect: false,
            citation: 'Sec. 67(2)',
            feedback: 'Incorrect. Arm’s-length interest and Board approval do not override Sec. 67(2).',
          },
          {
            id: 'c',
            label: 'Yes — permitted whenever funded strictly out of free equity reserves.',
            isCorrect: false,
            citation: 'Sec. 67(2)',
            feedback: 'Incorrect. Funding from free reserves does not bypass the Sec. 67(2) prohibition.',
          },
          {
            id: 'd',
            label: 'Yes — permitted whenever the borrower happens to be a group company.',
            isCorrect: false,
            citation: 'Sec. 67(2)',
            feedback: 'Incorrect. Indirect assistance through group entities is specifically caught by Sec. 67(2).',
          },
        ],
      },
      {
        id: 'ch4-sc7-d2',
        prompt: 'Which set accurately lists statutory exceptions to the Sec. 67(2) financial assistance prohibition?',
        caseContext: 'Evaluating ESOP trust funding and bank lending carve-outs',
        requiredCitations: ['Sec. 67(2) Proviso', 'Sec. 67(3)'],
        hasVerify: true,
        verifyNote: 'Sec 67(2) — exceptions list; confirm current proviso text.',
        options: [
          {
            id: 'a',
            label: 'ESOP/employee schemes, NBFC/bank ordinary lending & pledge carve-outs u/s 67.',
            isCorrect: true,
            citation: 'Sec. 67(2)–(3)',
            feedback: 'Correct per review scope. Exceptions cover bona fide employee benefit/ESOP schemes, ordinary-course bank/lender assistance, and share pledges; verify exact Sec. 67(2)/(3) NBFC/HFC wording.',
          },
          {
            id: 'b',
            label: 'Unsecured loans to promoter relatives for open-market share trading.',
            isCorrect: false,
            citation: 'Sec. 67(2)',
            feedback: 'Incorrect. Loans to promoters/relatives to trade own shares violate both Sec. 67 and Sec. 185.',
          },
          {
            id: 'c',
            label: 'Interest-free guarantees issued to hedge funds buying controlling equity stakes.',
            isCorrect: false,
            citation: 'Sec. 67(2)',
            feedback: 'Incorrect. Third-party guarantees for share purchases are squarely barred by Sec. 67(2).',
          },
          {
            id: 'd',
            label: 'Direct cash advances given to external consultants to subscribe in the company’s next IPO.',
            isCorrect: false,
            citation: 'Sec. 67(2)',
            feedback: 'Incorrect. External consultants are not covered by employee benefit scheme exceptions.',
          },
        ],
      },
    ],
  },
];

export const CH4_TOTAL_DECISIONS = CH4_SCENARIOS.reduce((sum, s) => sum + s.decisions.length, 0);

// Chapter IV gap exercises are analytical review modules: they append roleHistory only
// (never silently mutate share capital balances or issue shares).
export function buildCh4CompletionMutations(
  params: {
    scenarioId: Ch4Scenario['id'];
    role: CorpRole;
    eventDate: string;
    scoreTotal: number;
    passed: boolean;
  }
): LedgerMutation[] {
  const { scenarioId, role, eventDate, scoreTotal, passed } = params;
  const rubricVal = Math.min(20, Math.round(scoreTotal * 0.2));
  return [
    {
      actorRole: role,
      assignmentId: scenarioId,
      action: passed ? `Completed ${scenarioId} (Ch IV)` : `Attempted ${scenarioId} (Ch IV)`,
      detail: `Chapter IV share capital gap review logged (${scoreTotal}/100); capital balances unchanged.`,
      patch: (current: CompanyLedger) => ({
        roleHistory: [
          {
            assignmentId: scenarioId,
            role,
            completedAt: eventDate,
            score: {
              legalAccuracy: rubricVal,
              proceduralSequence: rubricVal,
              documentAccuracy: rubricVal,
              deadlineAccuracy: rubricVal,
              finalCompliance: rubricVal,
              total: scoreTotal,
              passed,
              notes: {
                legalAccuracy: 'Chapter IV statutory citations evaluated.',
                proceduralSequence: 'Statutory sequence checked.',
                documentAccuracy: 'Compliance documentation criteria evaluated.',
                deadlineAccuracy: 'Statutory timelines checked.',
                finalCompliance: passed ? 'Passed 7/10 Honours benchmark.' : 'Below 65/100 or rubric minimum.',
              },
            },
            summary: `Completed ${scenarioId} (${scoreTotal}/100)`,
            outcome: passed ? 'compliant' : 'failed',
          },
          ...current.roleHistory,
        ],
      }),
    },
  ];
}
