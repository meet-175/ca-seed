import { makePublicDecision, makePublicModule } from './pcModuleHelper';
import type { PublicSectionModule } from './types';

export const PUBLIC_PC3_MODULES: PublicSectionModule[] = [
  // PC-3.1 — Sec 76 — Eligible Public Company Deposits
  makePublicModule({
    id: 'pc-3.1',
    chapter: 'V',
    section: 'Sec 76',
    title: 'Eligible Public Company Deposits & Net Worth Limit',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec76'],
    briefing:
      'Vindhya Tech Limited (paid-up capital ₹8 Cr, net worth ₹65 Cr, turnover ₹220 Cr) wants to invite fixed deposits from the general public. Evaluate "Eligible Company" status and statutory caps.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-3.1-cm-d1',
        prompt: 'Does Vindhya (net worth ₹65 Cr, turnover ₹220 Cr) qualify as an "eligible company" u/s 76?',
        caseContext: 'Rule 2(1)(e) Deposits Rules — ₹100 Cr net worth OR ₹500 Cr turnover',
        requiredCitations: ['Sec. 76(1)', 'Rule 2(1)(e) Deposits'],
        correct: ['No, needs net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr.', 'Sec. 76(1) · R.2(1)(e)', 'Correct. An eligible public company must have net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr, plus prior consent in GM by Special Resolution (OR if within Sec. 180(1)(c) limit).'],
        distractors: [
          ['Yes, every listed public company qualifies regardless of financial size.', 'Sec. 76(1)', 'Listing alone never confers eligible-company status for public deposits.'],
          ['Yes, net worth above ₹50 Cr suffices for inviting public deposits.', 'Rule 2(1)(e)', 'The net worth threshold is ₹100 Cr, not ₹50 Cr.'],
          ['Yes, turnover above ₹100 Cr automatically unlocks public deposit limits.', 'Rule 2(1)(e)', 'The turnover threshold is ₹500 Cr, not ₹100 Cr.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.1-cm-d2',
        prompt: 'For a non-Govt eligible company, what deposit ceilings apply under Rule 3(4)?',
        caseContext: 'Members (10%) vs Public (25%) = 35% aggregate',
        requiredCitations: ['Rule 3(4) Deposits'],
        correct: ['10% from members and 25% from public (35% total limit).', 'Rule 3(4) Deposits', 'Correct. Eligible non-Govt public companies may accept up to 10% from members and 25% from the public (total 35%) of aggregate paid-up capital + free reserves + securities premium.'],
        distractors: [
          ['35% from members and 35% from public (70% total limit).', 'Rule 3(4)', 'Total cap is 35% (10% members + 25% public), not 70%.'],
          ['Unlimited deposits from public once credit rating reaches investment grade.', 'Rule 3(4)', 'Even rated companies are capped at 25% from public / 10% members.'],
          ['20% from members and 10% from public (30% total limit).', 'Rule 3(4)', 'The statutory split is 10% members and 25% public.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Public Deposit Eligibility Check — Sec. 76',
      content:
        'Vindhya Tech Limited (net worth ₹65 Cr, turnover ₹220 Cr): INELIGIBLE to invite deposits from the general public u/s 76 (requires net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr). Even once eligible: (1) Pass SR (OR if within Sec. 180(1)(c)); (2) Obtain annual credit rating; (3) Issue Circular in DPT-1 (filed 30d prior); (4) Cap: 10% members + 25% public = 35% of paid-up + free reserves + SPA (Govt eligible co: 35% total).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-3.1-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 76 Eligibility Check. Should the Board reject the public deposit plan?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 76(1)', 'Rule 2(1)(e)'],
        isHandoffCheck: true,
        correct: ['Confirm: reject public deposit scheme; thresholds not met yet.', 'Sec. 76(1)', 'Correct. Vindhya fails both ₹100 Cr net worth and ₹500 Cr turnover tests, so accepting public deposits would trigger severe Sec. 76A penalties.'],
        distractors: [
          ['Approve public deposits now and meet ₹100 Cr net worth later.', 'Sec. 76(1)', 'Eligibility must exist BEFORE inviting or accepting public deposits.'],
          ['Launch a private ad campaign restricted only to 500 wealthy savers.', 'Sec. 76(1)', 'Non-member public deposits remain illegal regardless of campaign size.'],
          ['Accept 35% directly from the public without passing any GM vote.', 'Sec. 76(1)', 'Both eligibility AND GM approval/credit rating/DPT-1 are mandatory.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.1-bm-d2',
        prompt: 'If Vindhya later qualifies u/s 76, how often must it obtain a credit rating for deposits?',
        caseContext: 'Sec. 76(1) proviso — annual credit rating rule',
        requiredCitations: ['Sec. 76(1) proviso'],
        correct: ['At time of invitation and every year during deposit tenure.', 'Sec. 76(1) proviso', 'Correct. Eligible companies must obtain a credit rating from a recognised agency at the time of invitation AND every year thereafter during the tenure of the deposits (filed with DPT-3).'],
        distractors: [
          ['Once only at incorporation with zero renewal during deposit tenure.', 'Sec. 76(1) proviso', 'Annual renewal is mandatory throughout the deposit tenure.'],
          ['Every five years matching the statutory auditor rotation cycle.', 'Sec. 76(1) proviso', 'Credit rating must be obtained every year, not every five years.'],
          ['Optional unless public deposits exceed ₹500 crore in aggregate.', 'Sec. 76(1) proviso', 'Credit rating is compulsory regardless of deposit amount.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-3.1-bm-standalone-d1',
      prompt: 'Standalone Board Review — What tenure limits apply to deposits accepted by eligible public companies?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 3(1) Deposits'],
      correct: ['Minimum 6 months to maximum 36 months (3m allowed ≤10% short-term).', 'Rule 3(1) Deposits', 'Correct. Deposits must be repayable within 6–36 months; short-term deposits of 3–6 months are allowed solely to meet short-term funding needs up to 10% of paid-up + free reserves + SPA.'],
      distractors: [
        ['Minimum 1 month to maximum 10 years with zero short-term cap.', 'Rule 3(1)', 'Maximum tenure is 36 months, not 10 years.'],
        ['Repayable on demand like savings bank accounts held with banks.', 'Rule 3(1)', 'Rule 3(1) expressly bans accepting deposits repayable on demand.'],
        ['Fixed strictly at 24 months with zero flexibility for shorter terms.', 'Rule 3(1)', 'Tenure can range from 6 to 36 months (3m–6m narrow exception).'],
      ],
    }),
    verifyFlags: ['Sec 76', 'Rule 2(1)(e)'],
  }),

  // PC-3.2 — Sec 73–76A — Deposit Repayment Reserve & DPT-3
  makePublicModule({
    id: 'pc-3.2',
    chapter: 'V',
    section: 'Sec 73–76A',
    title: 'Deposit Repayment Reserve & DPT-3 Return',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec73-76a'],
    briefing:
      'Vindhya’s eligible group company has ₹10 Cr of accepted member/public deposits maturing in the following FY and ₹4 Cr of exempted bank loans. Verify DRR deposit date, DPT-3 deadline, and Sec. 76A penalty.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-3.2-cm-d1',
        prompt: 'How much must be kept in the Deposit Repayment Reserve (DRR) account, and by when?',
        caseContext: 'Sec. 73(2)(c) post-2018 amendment (20%)',
        requiredCitations: ['Sec. 73(2)(c)'],
        correct: ['20% of deposits maturing during following FY, deposited by 30 April.', 'Sec. 73(2)(c)', 'Correct. Post-2018 Companies (Amendment) Act, at least 20% of deposits maturing during the following financial year must be deposited in a separate scheduled bank DRR account on or before 30 April each year.'],
        distractors: [
          ['15% of deposits maturing during following FY, deposited by 30 June.', 'Sec. 73(2)(c)', '15% was the pre-2018 rule; it was raised to 20% by 30 April.'],
          ['50% of all total outstanding deposits, deposited by 31 March.', 'Sec. 73(2)(c)', 'It is 20% of deposits maturing in the following FY, not 50% of total.'],
          ['10% of paid-up capital only, maintained inside current cash till.', 'Sec. 73(2)(c)', 'DRR must be in a separate scheduled bank account, at 20% of maturing deposits.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.2-cm-d2',
        prompt: 'When is annual Form DPT-3 due, and does it cover exempted bank borrowings?',
        caseContext: 'Rule 16 Deposits Rules — 30 June deadline',
        requiredCitations: ['Rule 16 Deposits', 'DPT-3'],
        correct: ['30 June every year; covers both deposits and exempted loans/receipts.', 'Rule 16 · DPT-3', 'Correct. Form DPT-3 must be filed on or before 30 June every year covering information as at 31 March, including particulars of non-deposit/exempted receipts (bank loans, promoter loans, etc.).'],
        distractors: [
          ['30 October every year; strictly excludes all bank term loans.', 'Rule 16', '30 October is LLP Form 8; DPT-3 is due 30 June and covers exempted receipts too.'],
          ['30 days after AGM; applies only to companies accepting public deposits.', 'Rule 16', 'DPT-3 is fixed at 30 June and applies even when holding exempted loans only.'],
          ['31 December every year; optional whenever balance stays under ₹10 Cr.', 'Rule 16', 'DPT-3 is mandatory by 30 June with no ₹10 Cr exemption.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'DRR & DPT-3 Compliance Schedule — Sec. 73–76A',
      content:
        'For ₹10 Cr deposits maturing in following FY: (1) Transfer ≥ ₹2 Cr (20%) into separate scheduled bank Deposit Repayment Reserve account on or before 30 April; (2) File audited Form DPT-3 on or before 30 June covering both deposits and ₹4 Cr exempted bank borrowings; (3) Note Sec. 76A penalty for non-repayment/breach: company min ₹1 Cr or 2× deposit (whichever less), max ₹10 Cr; defaulting officers: imprisonment up to 7 years + fine ₹25L–₹2 Cr.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-3.2-bm-d1',
        prompt: 'Handoff Check — Review the CM’s DRR & DPT-3 Schedule. Are ₹2 Cr DRR and 30 June DPT-3 correct?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 73(2)(c)', 'Rule 16'],
        isHandoffCheck: true,
        correct: ['Confirm: ₹2 Cr DRR (20%) by 30 April; DPT-3 due 30 June.', 'Sec. 73 & R.16', 'Correct. 20% × ₹10 Cr = ₹2 Cr by 30 April, and DPT-3 covering deposits + exempted receipts is due 30 June.'],
        distractors: [
          ['Amend: reduce DRR to ₹1.5 Cr (15%) and delay deposit to 30 June.', 'Sec. 73(2)(c)', 'The post-2018 requirement is 20% by 30 April, not 15% by 30 June.'],
          ['Omit the ₹4 Cr bank loans from DPT-3 since they are not deposits.', 'Rule 16', 'Exempted loans/receipts must still be reported in DPT-3.'],
          ['Use DRR funds during Q2 to cover temporary factory payroll dips.', 'Sec. 73(2)(c)', 'DRR monies can be used strictly for repayment of deposits only.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.2-bm-d2',
        prompt: 'What penalty applies to the company under Sec. 76A if accepted deposits go unpaid on maturity?',
        caseContext: 'Severe criminal & monetary exposure u/s 76A',
        requiredCitations: ['Sec. 76A'],
        verifyNote: 'Sec. 76A: company fine min ₹1 Cr or 2× deposit (whichever lower), max ₹10 Cr; officers up to 7 yrs imprisonment + ₹25L–₹2 Cr.',
        correct: ['Min ₹1 Cr or 2× deposit amount (whichever lower), up to ₹10 Cr.', 'Sec. 76A', 'Correct. Beyond refunding deposit + interest, Sec. 76A imposes severe fine on the company (min ₹1 Cr or 2× deposit, max ₹10 Cr) plus up to 7 years imprisonment and ₹25L–₹2 Cr fine on defaulting officers.'],
        distractors: [
          ['Flat ₹50,000 administrative fine with zero officer criminal liability.', 'Sec. 76A', 'Sec. 76A carries crore-scale penalties and up to 7 years imprisonment.'],
          ['Simple late fee of ₹100 per day capped strictly at ₹1 lakh total.', 'Sec. 76A', 'That is much lower than Sec. 76A’s minimum ₹1 Cr/2× penalty structure.'],
          ['Interest penalty of 2% p.a. only with automatic 2-year grace period.', 'Sec. 76A', 'Default triggers immediate Sec. 76A liability without a 2-year grace.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-3.2-bm-standalone-d1',
      prompt: 'Standalone Board Review — What can monies deposited in the Sec. 73(2)(c) DRR account be used for?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 73(2)(c)'],
      correct: ['Solely for repayment of deposits maturing during the relevant year.', 'Sec. 73(2)(c)', 'Correct. The DRR bank account is ring-fenced exclusively for deposit repayments and must not dip below 20% of deposits maturing during the FY.'],
      distractors: [
        ['Paying annual interim equity dividends when cashflow tightens.', 'Sec. 73(2)(c)', 'DRR cannot be diverted to dividends.'],
        ['Buying listed equity shares for short-term treasury yield gains.', 'Sec. 73(2)(c)', 'DRR cannot be invested in speculative equities.'],
        ['Funding general capital expenditure projects on plant expansion.', 'Sec. 73(2)(c)', 'Capital expenditure is not a permitted use of DRR.'],
      ],
    }),
    verifyFlags: ['Sec 73(2)(c)', 'Sec 76A', 'DPT-3'],
  }),

  // PC-3.3 — Sec 123 & Rule 3 — Dividend Declaration & Free Reserves Formula
  makePublicModule({
    id: 'pc-3.3',
    chapter: 'VIII',
    section: 'Sec 123 & Rule 3',
    title: 'Dividend Declaration & Free Reserves Formula',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec123'],
    briefing:
      'Vindhya Tech Limited suffered a loss this year (after prior 3-year dividends of 10%, 12%, 14%) and wants to declare equity dividend out of free reserves. Apply Rule 3 limits and Sec. 123(4) deposit timelines.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-3.3-cm-d1',
        prompt: 'Under Rule 3 (dividend out of accumulated profits), what caps govern the rate and withdrawal amount?',
        caseContext: 'Companies (Declaration and Payment of Dividend) Rules, 2014',
        requiredCitations: ['Sec. 123(1) proviso', 'Rule 3 Dividend'],
        correct: ['Rate ≤ 3-yr avg (12%); draw ≤ 10% (PU+FR); balance ≥ 15% PU.', 'Rule 3 Dividend', 'Correct. Rule 3 requires: (1) rate ≤ average of preceding 3 yrs (12% here); (2) total drawn ≤ 10% of paid-up capital + free reserves; (3) set off current losses first; (4) remaining free reserves ≥ 15% of paid-up capital.'],
        distractors: [
          ['Rate ≤ 5-yr max (14%); draw ≤ 25% (PU+FR); no balance floor.', 'Rule 3 Dividend', 'Cap is 3-yr average (12%), 10% withdrawal, and 15% remaining balance floor.'],
          ['Any rate approved by Board; draw up to 50% of revaluation reserve.', 'Sec. 123(1)', 'Revaluation reserves can never be used to declare dividend.'],
          ['Zero dividend allowed out of free reserves during any loss year.', 'Sec. 123(1) proviso', 'Dividend out of accumulated free reserves IS allowed subject to Rule 3.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.3-cm-d2',
        prompt: 'Once dividend is declared at the AGM, when must funds move to a separate bank account and be paid?',
        caseContext: 'Sec. 123(4) & Sec. 127 timelines',
        requiredCitations: ['Sec. 123(4)', 'Sec. 127'],
        correct: ['Deposit in scheduled bank within 5 days; pay within 30 days.', 'Sec. 123(4) · 127', 'Correct. Deposit total dividend (incl. interim) in a separate scheduled bank account within 5 days of declaration, and pay/dispatch warrants within 30 days of declaration.'],
        distractors: [
          ['Deposit within 30 days; pay shareholders inside 90 calendar days.', 'Sec. 123(4)', '5 days to deposit and 30 days to pay are the strict statutory limits.'],
          ['Keep funds in general cash account; pay within 60 days of AGM.', 'Sec. 123(4)', 'A separate scheduled bank account within 5 days is mandatory.'],
          ['Deposit within 7 days; pay shareholders inside 45 calendar days.', 'Sec. 123(4)', '5 days / 30 days are fixed by Sec. 123(4) and Sec. 127.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Rule 3 Dividend Out-of-Reserves Calculator — Sec. 123',
      content:
        'Vindhya Tech Limited (prior dividends 10%, 12%, 14% → 3-yr avg = 12%): (1) Max rate = 12% (not 14%); (2) Total amount drawn ≤ 10% of (Paid-up Capital + Free Reserves per latest audited FS); (3) Drawn sum must first set off current-year losses; (4) Free reserves balance after withdrawal must remain ≥ 15% of Paid-up Capital (₹1.2 Cr on ₹8 Cr PU); (5) Deposit in separate scheduled bank a/c within 5 days; (6) Pay within 30 days of AGM.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-3.3-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Rule 3 Calculator. Are 12% max rate and 5-day bank deposit verified?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 123', 'Rule 3'],
        isHandoffCheck: true,
        correct: ['Confirm: 12% cap, 10% draw, 15% PU floor, 5d bank, 30d payout.', 'Sec. 123 · Rule 3', 'Correct. All Rule 3 conditions (avg 12%, 10% cap, loss set-off, 15% PU reserve floor) and Sec. 123(4)/127 dates are exact.'],
        distractors: [
          ['Increase proposed dividend rate to 14% matching the highest prior year.', 'Rule 3 Dividend', 'Rule 3 caps the rate at the 3-year average (12%), not the peak year.'],
          ['Skip depreciation charge this year to expand distributable profits.', 'Sec. 123(2)', 'Depreciation per Schedule II MUST be provided before declaring dividend.'],
          ['Hold declared dividend inside the operating account for 30 full days.', 'Sec. 123(4)', 'Funds must move to a separate scheduled bank account within 5 days.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.3-bm-d2',
        prompt: 'What penalty falls on defaulting directors u/s 127 for failing to pay dividend within 30 days?',
        caseContext: 'Sec. 127 criminal imprisonment + 18% p.a. interest',
        requiredCitations: ['Sec. 127'],
        correct: ['Up to 2 yrs imprisonment + ₹1,000/day fine; co pays 18% p.a.', 'Sec. 127', 'Correct. Sec. 127 makes directors knowingly party liable for up to 2 years imprisonment + ₹1,000/day fine, and the company pays 18% p.a. simple interest during default.'],
        distractors: [
          ['Company pays 6% p.a. interest only with zero director liability.', 'Sec. 127', 'Company interest is 18% p.a. and directors face imprisonment + daily fine.'],
          ['Flat ₹25,000 ROC late fee with no interest owed to shareholders.', 'Sec. 127', '18% p.a. interest to shareholders is mandatory during default.'],
          ['Automatic 60-day extension applies whenever AGM occurs past September.', 'Sec. 127', 'No automatic extension applies to the 30-day payout window.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-3.3-bm-standalone-d1',
      prompt: 'Standalone Board Review — Can Vindhya declare interim dividend if losses occurred up to Q3?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 123(3) proviso'],
      correct: ['Rate cannot exceed average dividends of the immediately preceding 3 FYs.', 'Sec. 123(3) proviso', 'Correct. Where the company incurs a loss during the current FY up to the end of the quarter preceding interim dividend declaration, the rate cannot exceed the average of the preceding 3 FYs.'],
      distractors: [
        ['Board can declare any unlimited interim rate from revaluation surplus.', 'Sec. 123(3)', 'Revaluation reserves are prohibited and 3-year average caps the rate.'],
        ['Interim dividends are permanently banned in every listed company.', 'Sec. 123(3)', 'Sec. 123(3) allows interim dividends subject to the loss-quarter cap.'],
        ['Rate is capped strictly at 5% regardless of past dividend history.', 'Sec. 123(3) proviso', 'The cap is the average of the preceding 3 FYs, not a fixed 5%.'],
      ],
    }),
    verifyFlags: ['Sec 123', 'Rule 3 Dividend', 'Sec 127'],
  }),

  // PC-3.4 — Sec 124–125 — Unpaid Dividend Account & IEPF Transfer
  makePublicModule({
    id: 'pc-3.4',
    chapter: 'VIII',
    section: 'Sec 124–125',
    title: 'Unpaid Dividend Account & IEPF Transfer',
    effectiveFrom: '2016-09-07',
    lawRefIds: ['pub-sec124-125'],
    briefing:
      'Out of Vindhya Tech Limited’s declared dividend, ₹8.5 lakh remained unclaimed after the 30-day payout window. Manage the Unpaid Dividend Account (UDA), website disclosure, and 7-year IEPF transfer.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-3.4-cm-d1',
        prompt: 'After the 30-day payment window expires, within how many days must ₹8.5L move to UDA?',
        caseContext: 'Sec. 124(1) & 124(2) — 7 days + 90-day statement',
        requiredCitations: ['Sec. 124(1)–(2)'],
        correct: ['Within 7 days to UDA; post website statement within 90 days.', 'Sec. 124(1)–(2)', 'Correct. Transfer unclaimed dividend within 7 days after expiry of 30 days into an Unpaid Dividend Account in a scheduled bank, and upload shareholder-wise details on company/CG website within 90 days of transfer.'],
        distractors: [
          ['Within 30 days to UDA; post website statement within 180 days.', 'Sec. 124(1)–(2)', 'Deadlines are 7 days to UDA and 90 days for website statement.'],
          ['Immediately to IEPF within 15 days after the AGM ends.', 'Sec. 124(5)', 'IEPF transfer happens only after 7 YEARS in UDA, not 15 days.'],
          ['Retain inside general cash account until shareholders email a claim.', 'Sec. 124(1)', 'Failure to transfer triggers 12% p.a. interest u/s 124(3).'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.4-cm-d2',
        prompt: 'What happens to BOTH unclaimed dividend AND underlying shares after 7 consecutive years?',
        caseContext: 'Sec. 124(5) & Sec. 124(6) — IEPF transfer',
        requiredCitations: ['Sec. 124(5)–(6)', 'Sec. 125'],
        correct: ['Both unclaimed money AND underlying shares transfer to the IEPF.', 'Sec. 124(5)–(6)', 'Correct. Dividend unpaid/unclaimed for 7 years from UDA transfer moves to IEPF, AND all shares where dividend remained unpaid for 7 consecutive years must also be transferred to IEPF (claimable back via Form IEPF-5).'],
        distractors: [
          ['Only cash transfers to IEPF; underlying shares revert to promoters.', 'Sec. 124(6)', 'Underlying shares transfer to IEPF, never to promoters.'],
          ['Cash forfeits permanently to company reserves after 5 fiscal years.', 'Sec. 124(5)', 'The window is 7 years and funds go to IEPF, not company reserves.'],
          ['Both cash and shares stay permanently locked with the bank.', 'Sec. 124(5)–(6)', 'After 7 years they must transfer to the IEPF Authority.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Unpaid Dividend & IEPF Lifecycle Tracker — Sec. 124–125',
      content:
        'Unclaimed ₹8.5L after 30-day dividend window: (1) Transfer to scheduled bank Unpaid Dividend Account within 7 days (delay attracts 12% p.a. interest u/s 124(3)); (2) Publish name, last-known address & unpaid amount on website within 90 days of UDA transfer; (3) Reconcile annual claims; (4) After 7 years from transfer to UDA, transfer BOTH unpaid dividend AND underlying shares (if unpaid 7 consecutive yrs) to IEPF (holders may later reclaim via IEPF-5).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-3.4-bm-d1',
        prompt: 'Handoff Check — Review the CM’s UDA Tracker. Are 7-day transfer, 12% interest, and 7-year IEPF rule exact?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 124(1)–(6)'],
        isHandoffCheck: true,
        correct: ['Confirm: 7d UDA, 90d web list, 12% delay, 7-yr IEPF + shares.', 'Sec. 124', 'Correct. All UDA timelines, 12% p.a. delay interest, and 7-year IEPF cash + share transfer obligations are accurately stated.'],
        distractors: [
          ['Remove share transfer step; IEPF receives only unclaimed cash amounts.', 'Sec. 124(6)', 'Sec. 124(6) expressly mandates transferring the underlying shares too.'],
          ['Delay UDA transfer by 60 days; penalty interest starts at 6% only.', 'Sec. 124(3)', 'Interest u/s 124(3) is 12% p.a. from the date of default.'],
          ['Hold unpaid cash for 10 years before reporting to the IEPF.', 'Sec. 124(5)', 'The statutory transfer period is 7 years, not 10 years.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.4-bm-d2',
        prompt: 'Can a shareholder whose dividend and shares moved to IEPF ever reclaim them?',
        caseContext: 'Sec. 124(6) proviso & Sec. 125(3) — Form IEPF-5',
        requiredCitations: ['Sec. 124(6) proviso', 'Sec. 125(3)'],
        correct: ['Yes, by filing a verified refund claim with IEPF Authority (IEPF-5).', 'Sec. 124(6) · IEPF-5', 'Correct. Claimants do not lose ownership permanently; they may apply to the IEPF Authority in Form IEPF-5 (with company nodal-officer verification) to reclaim both dividend money and shares.'],
        distractors: [
          ['No, IEPF transfers extinguish all shareholder title permanently forever.', 'Sec. 124(6) proviso', 'The Act expressly preserves the right to reclaim from the IEPF.'],
          ['Only within 30 days of transfer via an urgent NCLT appeal.', 'Sec. 125(3)', 'No 30-day cut-off exists; claimants apply directly to IEPF Authority.'],
          ['Only by repurchasing the same shares on the stock market.', 'Sec. 125(3)', 'IEPF Authority returns the original shares/money upon verification.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-3.4-bm-standalone-d1',
      prompt: 'Standalone Board Review — What interest rate applies for late transfer to the Unpaid Dividend Account?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 124(3)'],
      correct: ['12% per annum from the date of default, benefiting unpaid members.', 'Sec. 124(3)', 'Correct. Sec. 124(3) imposes 12% p.a. interest from the date of default, which enures to the benefit of the unpaid members in proportion to their unpaid amounts.'],
      distractors: [
        ['18% per annum paid into the Consolidated Fund of India directly.', 'Sec. 124(3)', '18% p.a. is Sec. 127 (late initial payment); Sec. 124(3) UDA delay is 12% p.a.'],
        ['6% per annum paid exclusively to the company’s statutory auditors.', 'Sec. 124(3)', 'Statutory rate is 12% p.a. for the benefit of affected members.'],
        ['Zero interest applies as long as dividend clears inside 12 months.', 'Sec. 124(3)', 'Interest starts immediately after the 7-day transfer deadline lapses.'],
      ],
    }),
    verifyFlags: ['Sec 124', 'Sec 125', 'IEPF-5'],
  }),

  // PC-3.5 — Sec 77–79 — Creation & Modification of Charges (CHG-1 / CHG-9)
  makePublicModule({
    id: 'pc-3.5',
    chapter: 'VI',
    section: 'Sec 77–79',
    title: 'Creation & Modification of Charges (CHG-1 / CHG-9)',
    effectiveFrom: '2018-11-02',
    lawRefIds: ['pub-sec77-79'],
    briefing:
      'Vindhya Tech Limited raises a ₹120 Cr syndicated term loan secured by plant & machinery and separately issues secured debentures of ₹80 Cr. Apply the post-2019 30 + 30 + 60 day charge filing window, CHG-1 vs CHG-9 form selection, and Sec. 77(3) unregistrable consequences.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-3.5-cm-d1',
        prompt: 'Under Sec. 77(1) post-2019 amendment, what is the maximum total window to register a newly created charge with ROC?',
        caseContext: 'Post-2 Nov 2018 regime — 120-day absolute cap (NOT 300 days)',
        requiredCitations: ['Sec. 77(1) provisos'],
        correct: [
          '30d normal + 30d addl. fee + 60d ad valorem (max 120 days total).',
          'Sec. 77(1) provisos',
          'Correct. Post-2019 amendment (eff. 2 Nov 2018), creation/modification must be filed within 30 days (normal fee), extendable by another 30 days (additional fees), and further 60 days on ad valorem fees — a strict 120-day maximum.',
        ],
        distractors: [
          [
            '30d normal + 270d additional fees (300 days maximum total limit).',
            'Sec. 77(1)',
            'The 300-day limit was abolished for creation/modification (it applies only to CHG-4 satisfaction).',
          ],
          [
            '60d normal + 180d extra grace period without ad valorem penalty.',
            'Sec. 77(1)',
            'Normal filing window is 30 days, and total maximum cap is 120 days.',
          ],
          [
            'Unlimited time provided the bank keeps holding physical title deeds.',
            'Sec. 77(3)',
            'Unregistered charges become void against liquidator and other creditors u/s 77(3).',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.5-cm-d2',
        prompt: 'Which MCA forms must Vindhya file for the syndicated bank loan vs the secured debenture charge?',
        caseContext: 'Rule 3 Registration of Charges Rules, 2014',
        requiredCitations: ['Rule 3 Charges', 'CHG-1 & CHG-9'],
        correct: [
          'CHG-1 for syndicated bank loan and CHG-9 for secured debentures.',
          'Rule 3 · CHG-1 / CHG-9',
          'Correct. Form CHG-1 registers creation/modification of charges other than debentures (syndicated bank loans), while Form CHG-9 applies specifically to charges securing debentures (including modification/rectification).',
        ],
        distractors: [
          [
            'CHG-9 for syndicated bank loan and CHG-1 for secured debentures.',
            'Rule 3 Charges',
            'The forms are reversed: CHG-1 is non-debenture; CHG-9 is specifically for debentures.',
          ],
          [
            'CHG-4 for both new facilities with zero separate debenture filing.',
            'Rule 8 Charges',
            'CHG-4 is exclusively for satisfaction (repayment) of a registered charge.',
          ],
          [
            'PAS-3 for the bank loan and DPT-3 for the secured debenture issue.',
            'Rule 3 Charges',
            'PAS-3 is allotment return and DPT-3 is deposit return — neither registers a charge.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'Syndicated Debt & Debenture Charge Schedule — Sec. 77–79',
      content:
        'Vindhya Tech Limited charges register pack: (1) ₹120 Cr syndicated term loan → Form CHG-1 (signed by company + lender); (2) ₹80 Cr secured debentures → Form CHG-9; (3) Statutory window (post-2019): 30d normal fee + 30d additional fee + 60d ad valorem fee = 120d absolute maximum (NOT 300d); (4) Sec. 79 applies equally to acquired charged property and any modification of terms; (5) Update Register of Charges in Form CHG-7 permanently; (6) Failure renders security void against liquidator & creditors u/s 77(3) (debt itself remains unsecured & payable).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-3.5-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Charge Schedule. Can the Board wait 200 days to file CHG-1 on the syndicated loan?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 77(1)', 'Sec. 77(3)'],
        isHandoffCheck: true,
        correct: [
          'Reject: absolute cap is 120 days; delay risks voiding the security.',
          'Sec. 77(1) & (3)',
          'Correct. Post-2019 amendment, the ROC cannot accept CHG-1 beyond 120 days without condonation, and an unregistered charge is void against the liquidator and other creditors (though the underlying debt stays payable).',
        ],
        distractors: [
          [
            'Approve: ROC routinely accepts CHG-1 filings up to 300 days late.',
            'Sec. 77(1)',
            '300 days applies strictly to CHG-4 satisfaction u/s 82, NOT CHG-1 creation.',
          ],
          [
            'Ignore CHG-1 since syndicated bank loans need zero registration.',
            'Sec. 77(1)',
            'All charges on company property (incl. syndicated loans) must be registered.',
          ],
          [
            'Assume the underlying loan itself cancels if CHG-1 is filed late.',
            'Sec. 77(3) proviso',
            'Only the SECURITY becomes void against liquidator/creditors; the loan remains repayable.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.5-bm-d2',
        prompt: 'If Vindhya buys land already subject to an existing mortgage from a seller company, does Sec. 79 require fresh charge registration?',
        caseContext: 'Sec. 79(a) — property acquired subject to existing charge',
        requiredCitations: ['Sec. 79(a)'],
        correct: [
          'Yes, Sec. 79(a) treats acquired encumbered property as new charge.',
          'Sec. 79(a)',
          'Correct. Under Sec. 79(a), Sec. 77 applies to a company acquiring any property subject to a charge, AND under Sec. 79(b) to any modification of terms, conditions, extent, or operation of a registered charge.',
        ],
        distractors: [
          [
            'No, the seller company’s old filing transfers cleanly with zero action.',
            'Sec. 79(a)',
            'The acquiring company must register the charge in its own name under Sec. 77/79.',
          ],
          [
            'Only if the land value crosses ₹500 crore in independent valuation.',
            'Sec. 79(a)',
            'No monetary threshold exempts acquired encumbered property from Sec. 79.',
          ],
          [
            'Only when the lender issues a formal court decree demanding filing.',
            'Sec. 79(a)',
            'Filing obligation arises statutorily upon acquisition, with no court decree needed.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-3.5-bm-standalone-d1',
      prompt: 'Standalone Board Review — If Vindhya fails to file CHG-1 within 30 days, who else may apply to register the charge u/s 78?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 78'],
      correct: [
        'The charge-holder (lender), after giving 14 days notice to Vindhya.',
        'Sec. 78',
        'Correct. Under Sec. 78, if the company fails to register within 30 days, the person in whose favour the charge is created may apply to ROC; ROC gives 14 days notice to the company and registers the charge, recovering fees from the company.',
      ],
      distractors: [
        [
          'Any minority equity shareholder holding under 1% paid-up capital.',
          'Sec. 78',
          'Only the charge-holder (creditor/debenture trustee) can apply u/s 78.',
        ],
        [
          'Only the statutory auditor after filing an electronic Form ADT-4.',
          'Sec. 78',
          'Auditors do not register charges on behalf of defaulting borrowers.',
        ],
        [
          'Only the NCLT acting through a suo motu insolvency admission order.',
          'Sec. 78',
          'Registration u/s 78 happens directly with the ROC without NCLT proceedings.',
        ],
      ],
    }),
    verifyFlags: ['Sec 77', 'CHG-1', 'CHG-9'],
  }),

  // PC-3.6 — Sec 82–87 — Satisfaction of Charge (CHG-4) & RD Condonation (CHG-8)
  makePublicModule({
    id: 'pc-3.6',
    chapter: 'VI',
    section: 'Sec 82–87',
    title: 'Satisfaction of Charge (CHG-4) & RD Condonation (CHG-8)',
    effectiveFrom: '2018-11-02',
    lawRefIds: ['pub-sec82-87'],
    briefing:
      'Vindhya Tech Limited fully repaid a ₹40 Cr machinery loan on 1 March, yet the compliance team missed the initial 30-day Form CHG-4 filing and discovers an older satisfied charge from 2024 was never filed either. Navigate the 30d/300d CHG-4 rule and Sec. 87 Form CHG-8 RD condonation.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-3.6-cm-d1',
        prompt: 'What is the filing deadline for Form CHG-4 (intimation of full satisfaction of charge) u/s 82(1)?',
        caseContext: '30 days normal + extendable up to 300 days with addl. fees',
        requiredCitations: ['Sec. 82(1) proviso', 'Form CHG-4'],
        correct: [
          '30 days from full payment; ROC may allow up to 300d on addl. fees.',
          'Sec. 82(1) · CHG-4',
          'Correct. Unlike creation (capped at 120 days), satisfaction of charge in Form CHG-4 must be filed within 30 days of full payment/satisfaction — extendable by ROC up to 300 days on payment of additional fees.',
        ],
        distractors: [
          [
            '120 days hard maximum with zero ROC power beyond four months.',
            'Sec. 82(1)',
            '120 days is for creation/modification (CHG-1/9); satisfaction (CHG-4) allows up to 300 days.',
          ],
          [
            'Within 7 days of repayment, matching Unpaid Dividend Account rule.',
            'Sec. 82(1)',
            '7 days applies to UDA u/s 124(1), not CHG-4 satisfaction of charge.',
          ],
          [
            'Optional filing only requested when selling company land parcels.',
            'Sec. 82(1)',
            'Intimation of full satisfaction u/s 82(1) is a mandatory statutory filing.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.6-cm-d2',
        prompt: 'For the 2024 repaid charge (well past 300 days), which authority and form handle condonation u/s 87?',
        caseContext: 'Rectification / condonation of omission or misstatement',
        requiredCitations: ['Sec. 87', 'Form CHG-8'],
        correct: [
          'Central Govt (delegated to Regional Director) via Form CHG-8.',
          'Sec. 87 · CHG-8',
          'Correct. Post-2019 amendment, omission to intimate satisfaction within 300 days (or omission/misstatement in any charge filing) requires applying to the Regional Director (delegated CG power) in Form CHG-8 u/s 87.',
        ],
        distractors: [
          [
            'National Company Law Tribunal (NCLT) via Form INC-28 petition.',
            'Sec. 87',
            'NCLT is not the authority for Sec. 87 charge condonation; Regional Director decides.',
          ],
          [
            'SEBI adjudication bench via annual listed-entity XBRL disclosure.',
            'Sec. 87',
            'SEBI has zero jurisdiction over MCA Register of Charges condonation.',
          ],
          [
            'Simple self-declaration signed by Vindhya’s CS inside Form MGT-7.',
            'Sec. 87',
            'Annual return cannot cure missed CHG-4; an RD order on CHG-8 is required.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Charge Satisfaction & RD Condonation Pack — Sec. 82–87',
      content:
        'Vindhya Tech Limited: (1) ₹40 Cr loan repaid 1 Mar → file Form CHG-4 with lender No-Objection Certificate (NOC) within 30 days (by 31 Mar); if missed, ROC may still accept up to 300 days with additional fees (Sec. 82(1) proviso); (2) ROC issues Memorandum of Satisfaction in Form CHG-5; (3) Older 2024 repaid charge (>300 days) → file Form CHG-8 to Regional Director u/s 87 (inadvertence / non-prejudice to creditors) → upon RD order, file INC-28 + CHG-4; (4) Record entries in CHG-7 permanently.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-3.6-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Satisfaction Pack. Is it right to route the 2024 missed CHG-4 to the Regional Director?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 82(1)', 'Sec. 87'],
        isHandoffCheck: true,
        correct: [
          'Confirm: ≤300d uses CHG-4 to ROC; >300d requires CHG-8 to RD.',
          'Sec. 82 & 87',
          'Correct. Satisfaction within 300 days goes directly to ROC in CHG-4; past 300 days, condonation must be sought from the Regional Director in Form CHG-8 u/s 87 before ROC records satisfaction.',
        ],
        distractors: [
          [
            'Refile the 2024 repayment as a fresh CHG-1 creation instead.',
            'Sec. 82',
            'CHG-1 creates/modifies charges; it can never record repayment/satisfaction.',
          ],
          [
            'Delete the 2024 charge row manually from Vindhya’s CHG-7 ledger.',
            'Sec. 85',
            'Unauthorised deletion of statutory register entries triggers Sec. 86 penalties.',
          ],
          [
            'File CHG-8 with the Stock Exchange Board instead of the RD.',
            'Sec. 87',
            'Form CHG-8 is filed strictly with the Regional Director (MCA/CG).',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-3.6-bm-d2',
        prompt: 'Under Sec. 82(2), when does ROC dispense with issuing a 14-day show-cause notice to the lender upon receiving CHG-4?',
        caseContext: 'Sec. 82(2) proviso — signed lender NOC/intimation',
        requiredCitations: ['Sec. 82(2) proviso'],
        correct: [
          'When intimation is signed by the charge-holder (lender letter).',
          'Sec. 82(2) proviso',
          'Correct. Normally ROC sends a 14-day notice asking the charge-holder why satisfaction should not be recorded; however, where the intimation itself is signed by the charge-holder (or lender NOC accompanies it), no notice is needed.',
        ],
        distractors: [
          [
            'Whenever repayment amount is below ₹10 crore in aggregate value.',
            'Sec. 82(2)',
            'No ₹10 Cr monetary threshold waives the lender notice requirement.',
          ],
          [
            'Whenever the borrower company is listed on a recognised exchange.',
            'Sec. 82(2)',
            'Listing status does not waive notice to the secured lender.',
          ],
          [
            'Whenever the Board passes a unanimous resolution confirming payment.',
            'Sec. 82(2)',
            'Unilateral Board confirmation cannot replace the lender’s signature/notice.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-3.6-bm-standalone-d1',
      prompt: 'Standalone Board Review — What monetary penalty u/s 86(1) applies for default in Chapter VI charge registration/satisfaction?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 86(1)'],
      correct: [
        '₹5 lakh on the company and ₹50,000 on every officer in default.',
        'Sec. 86(1)',
        'Correct. Post-2020 decriminalisation, Sec. 86(1) imposes a fixed penalty of ₹5 lakh on the company and ₹50,000 on every officer in default for contravening Chapter VI (while wilful false info attracts Sec. 447 u/s 86(2)).',
      ],
      distractors: [
        [
          '₹50,000 on the company and ₹5,000 on each officer in default.',
          'Sec. 86(1)',
          'Statutory penalty u/s 86(1) is 10× higher: ₹5 lakh company / ₹50,000 officer.',
        ],
        [
          'Mandatory 7 years imprisonment with ₹10 crore fine for directors.',
          'Sec. 86(1)',
          'Simple Chapter VI default was decriminalised; Sec. 447 applies only to wilful false info u/s 86(2).',
        ],
        [
          'Zero penalty applies once repayment clears inside five fiscal years.',
          'Sec. 86(1)',
          'Delay still attracts Sec. 86(1) penalty unless duly condoned.',
        ],
      ],
    }),
    verifyFlags: ['Sec 82', 'Sec 87', 'CHG-4', 'CHG-8'],
  }),
];

