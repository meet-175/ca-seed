import type {
  ComplianceFlagType,
  ShadowAttendee,
} from '../../../types/corp/companyLedger';

export interface AllotmentChoiceOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface AllotmentGateScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  companyName: string;
  issueCloseDate: string; // ISO YYYY-MM-DD
  targetAmount: number;
  minimumSubscription: number;
  subscriptionReceived: number;
  nominalFaceValue: number;
  applicationMoneyReceivedPerShare: number;
  applicationMoneyPct: number;
  allotmentDate?: string;
  pas3DueDate?: string;
  expectedRefundDueDate?: string;
  refundDelayDays: number;
  isRefundScenario: boolean;
  isBelow5PctTrap: boolean;
  isIrregularAllotment: boolean;
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    summary: string[];
    statutoryNote: string;
  };
  minSubCheck: {
    prompt: string;
    options: AllotmentChoiceOption[];
  };
  appMoneyCheck: {
    prompt: string;
    options: AllotmentChoiceOption[];
  };
  refundCheck: {
    prompt: string;
    expectedInterestAmount?: number; // simple interest at 12% p.a. on subscriptionReceived for refundDelayDays
    hint?: string;
    options: AllotmentChoiceOption[];
  };
  pas3Check: {
    prompt: string;
    options: AllotmentChoiceOption[];
  };
  irregularCheck: {
    prompt: string;
    options: AllotmentChoiceOption[];
  };
  selectableLawIds: string[];
  requiredLawIds: string[];
  shadows: ShadowAttendee[];
  defectFlagsOnMiss: ComplianceFlagType[];
  rationale: string;
}

function buildAllotmentShadows(
  objectorText: string,
  objectorLegalPoint: string,
  objectorCitation: string,
  objectorCsAdvice: string
): ShadowAttendee[] {
  return [
    {
      id: 'sh-a-cfo',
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
      id: 'sh-a-cs',
      role: 'Company Secretary',
      name: 'Meera Nair',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      ledgerSource: 'kmp',
    },
    {
      id: 'sh-a-roc',
      role: 'ROC Interface',
      name: 'MCA V3 Scrutiny Desk',
      silhouette: 'silent_observer',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-a-mb',
      role: 'Merchant Banker',
      name: 'Kabir Malhotra',
      silhouette: 'md',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: 'sh-a-inv',
      role: 'Investor Representative',
      name: 'Priya Singh',
      silhouette: 'shareholder',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
  ];
}

export const CH3_10_ALLOTMENT_SCENARIOS: AllotmentGateScenario[] = [
  {
    id: 'ch3-10-s1-min-sub-met',
    code: 'CH3.10.1',
    title: 'Minimum Subscription Met — Valid Allotment',
    subtitle: 'Confirm min sub, ≥ 5% application money, timely allotment & 30-day PAS-3',
    companyName: 'Aarav Technologies Limited',
    issueCloseDate: '2028-04-05',
    targetAmount: 500_000_000,
    minimumSubscription: 450_000_000,
    subscriptionReceived: 480_000_000,
    nominalFaceValue: 100,
    applicationMoneyReceivedPerShare: 10,
    applicationMoneyPct: 10,
    allotmentDate: '2028-04-12',
    pas3DueDate: '2028-05-12',
    refundDelayDays: 0,
    isRefundScenario: false,
    isBelow5PctTrap: false,
    isIrregularAllotment: false,
    briefing: {
      fromName: 'Kabir Malhotra',
      fromTitle: 'Lead Merchant Banker',
      subject: 'Public Offer Allotment Clearance — ₹48 Cr Received (Min Sub ₹45 Cr)',
      summary: [
        'Aarav’s ₹50 Cr public offer closed on 05 Apr 2028. Valid applications total ₹48 Cr against the prospectus minimum subscription of ₹45 Cr. Nominal face value is ₹100; application money collected is ₹10/share (10%).',
        'Verify every Sec. 39 gate before authorising allotment on 12 Apr 2028 and filing Form PAS-3 by 12 May 2028 (30 days).',
      ],
      statutoryNote:
        'Sec. 39(1), 39(2) & 39(4) (VERIFIED): Minimum subscription met, application money ≥ 5% of nominal, and Form PAS-3 due within 30 days of allotment (Rule 12).',
    },
    minSubCheck: {
      prompt: 'Has the Sec. 39(1) minimum subscription gate been satisfied?',
      options: [
        {
          id: 'ms1-1',
          label: 'Yes — ₹48 Cr received ≥ ₹45 Cr prospectus minimum subscription; allotment may proceed',
          isCorrect: true,
          feedback: 'Compliant under Sec. 39(1) (VERIFIED).',
        },
        {
          id: 'ms1-2',
          label: 'No — must receive 100% of ₹50 Cr target even when prospectus minimum subscription is ₹45 Cr',
          isCorrect: false,
          feedback: 'Incorrect — gate is the minimum amount stated in the prospectus.',
        },
      ],
    },
    appMoneyCheck: {
      prompt: 'Verify application money (₹10 collected on ₹100 nominal face value = 10%):',
      options: [
        {
          id: 'am1-1',
          label: 'Compliant — 10% ≥ 5% statutory floor under Sec. 39(2) (VERIFIED)',
          isCorrect: true,
          feedback: 'Valid under Sec. 39(2).',
        },
        {
          id: 'am1-2',
          label: 'Invalid — Sec. 39(2) caps application money at a maximum of 5% only',
          isCorrect: false,
          feedback: 'Incorrect — 5% is a minimum floor, not a ceiling.',
        },
      ],
    },
    refundCheck: {
      prompt: 'Is a Sec. 39(3) minimum-subscription failure refund triggered?',
      options: [
        {
          id: 'rf1-1',
          label: 'No refund — minimum subscription met; proceed to allotment (₹0 delay interest)',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'rf1-2',
          label: 'Yes — refund entire ₹48 Cr immediately because the full ₹50 Cr offer target was missed',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    pas3Check: {
      prompt: 'When is Form PAS-3 due for the 12 Apr 2028 public allotment (Sec. 39(4) / Rule 12)?',
      options: [
        {
          id: 'p3-1-1',
          label: 'Within 30 days of allotment (on or before 12 May 2028)',
          isCorrect: true,
          feedback: 'Exact Sec. 39(4) / Rule 12 deadline (VERIFIED).',
        },
        {
          id: 'p3-1-2',
          label: 'Within 15 days of allotment (Sec. 42(8) window)',
          isCorrect: false,
          feedback: 'Careful — 15 days is Sec. 42(8) private placement; public allotment u/s 39(4) & Rule 12 is 30 days.',
        },
      ],
    },
    irregularCheck: {
      prompt: 'Is this allotment irregular?',
      options: [
        {
          id: 'ir1-1',
          label: 'No — valid allotment (min sub met, ≥ 5% app money, timely PAS-3)',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'ir1-2',
          label: 'Yes — irregular_allotment (₹2 Cr of ₹50 Cr unsubscribed)',
          isCorrect: false,
          feedback: 'Incorrect — all Sec. 39 gates are satisfied.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-39-1', 'ch3-sec-39-2', 'ch3-sec-39-4', 'ch3-rule-12-pas', 'ch3-rule-11-pas'],
    requiredLawIds: ['ch3-sec-39-1', 'ch3-sec-39-2', 'ch3-sec-39-4'],
    shadows: buildAllotmentShadows(
      'We can skip filing PAS-3 until the annual general meeting since everyone already got demat credits!',
      'Sec. 39(4) read with Rule 12 requires filing Form PAS-3 with ROC within 30 days of allotment regardless of demat credit.',
      'Sec. 39(4), Companies Act, 2013 (VERIFIED)',
      'Overrule. File Form PAS-3 with the list of allottees within 30 days of allotment (12 May 2028).'
    ),
    defectFlagsOnMiss: [],
    rationale:
      'All Sec. 39 gates are met: minimum subscription received (₹48 Cr ≥ ₹45 Cr), application money 10% ≥ 5% floor, timely allotment, and Form PAS-3 due within 30 days under Sec. 39(4) / Rule 12.',
  },
  {
    id: 'ch3-10-s2-min-sub-refund',
    code: 'CH3.10.2',
    title: 'Minimum Subscription Not Met — Refund & Interest',
    subtitle: 'Apply 15-day refund window & compute 12% p.a. delay interest',
    companyName: 'Aarav Technologies Limited',
    issueCloseDate: '2028-04-01',
    targetAmount: 200_000_000,
    minimumSubscription: 180_000_000,
    subscriptionReceived: 100_000_000, // ₹10 Cr for clean math: 10 Cr * 12% * (30/365) ≈ ₹9,86,301
    nominalFaceValue: 100,
    applicationMoneyReceivedPerShare: 10,
    applicationMoneyPct: 10,
    expectedRefundDueDate: '2028-04-16',
    refundDelayDays: 30,
    isRefundScenario: true,
    isBelow5PctTrap: false,
    isIrregularAllotment: false,
    briefing: {
      fromName: 'Priya Singh',
      fromTitle: 'Investor Representative',
      subject: 'Subscription Shortfall — ₹10 Cr Collected vs ₹18 Cr Minimum Subscription',
      summary: [
        'Aarav’s ₹20 Cr public offer closed on 01 Apr 2028 with only ₹10 Cr subscribed against the ₹18 Cr minimum subscription.',
        'The refund due date (15 days from closure) is 16 Apr 2028. Refunds were delayed by 30 days beyond the deadline. Apply the 12% p.a. simple interest computation benchmark (and note VERIFY flag on Rule 11 bare-text interest wording).',
      ],
      statutoryNote:
        'Sec. 39(3) & Rule 11 (VERIFY exact wording): Verify 15-day refund window from closure and note whether bare Rule 11 specifies 15% p.a. vs. the 12% p.a. scenario benchmark.',
    },
    minSubCheck: {
      prompt: 'Can Aarav allot the ₹10 Cr received against an ₹18 Cr minimum subscription?',
      options: [
        {
          id: 'ms2-1',
          label: 'No — allotment barred under Sec. 39(1); refund in full under Sec. 39(3) & Rule 11',
          isCorrect: true,
          feedback: 'Correct — minimum subscription failed.',
        },
        {
          id: 'ms2-2',
          label: 'Yes — allot proportionally to the ₹10 Cr subscribers and cancel the unsubscribed balance',
          isCorrect: false,
          feedback: 'Violates Sec. 39(1) & 39(3).',
        },
      ],
    },
    appMoneyCheck: {
      prompt: 'Check the application money collected per ₹100 nominal share (₹10 = 10%):',
      options: [
        {
          id: 'am2-1',
          label: '10% ≥ 5% floor, yet entire ₹10 Cr must be refunded because min sub failed',
          isCorrect: true,
          feedback: 'Accurate.',
        },
        {
          id: 'am2-2',
          label: 'Keep the 5% floor portion as application fee and refund only the excess 5%',
          isCorrect: false,
          feedback: 'Incorrect — entire application money received must be refunded.',
        },
      ],
    },
    refundCheck: {
      prompt: 'Enter the refund deadline and confirm interest calculation on ₹10,00,00,000 at 12% p.a. for 30 days delay:',
      expectedInterestAmount: Math.round((100_000_000 * 0.12 * 30) / 365), // 986301
      hint: '15 days from 01 Apr 2028 = 16 Apr 2028. Simple interest = ₹10 Cr × 12% × (30/365) ≈ ₹9,86,301 (note VERIFY vs Rule 11 15% p.a.).',
      options: [
        {
          id: 'rf2-1',
          label: 'Refund by 16 Apr 2028 (15 days from closure) + 12% p.a. delay interest (≈ ₹9,86,301 for 30d; VERIFY bare Rule 11)',
          isCorrect: true,
          feedback: 'Correct refund rule and interest computation.',
        },
        {
          id: 'rf2-2',
          label: 'Refund within 90 days from issue closure with 0% interest after passing a routine Board extension resolution',
          isCorrect: false,
          feedback: 'Incorrect — triggers minimum_subscription_not_met_no_refund.',
        },
      ],
    },
    pas3Check: {
      prompt: 'Is Form PAS-3 (Return of Allotment) required when NO allotment occurs?',
      options: [
        {
          id: 'p3-2-1',
          label: 'No — PAS-3 applies only when securities are allotted; log refund compliance',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'p3-2-2',
          label: 'Yes — file PAS-3 listing refunded applicants as cancelled provisional allottees',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    irregularCheck: {
      prompt: 'What happens if the company retains the ₹10 Cr past the refund window without refunding?',
      options: [
        {
          id: 'ir2-1',
          label: 'Flag minimum_subscription_not_met_no_refund — officers face joint & several repayment + interest + penalty',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'ir2-2',
          label: 'Company may convert unrefunded cash into working capital loans pending a fresh public offer next year',
          isCorrect: false,
          feedback: 'Strictly prohibited.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-39-1', 'ch3-sec-39-3', 'ch3-rule-11-pas', 'ch3-sec-39-2', 'ch3-sec-39-4'],
    requiredLawIds: ['ch3-sec-39-1', 'ch3-sec-39-3', 'ch3-rule-11-pas'],
    shadows: buildAllotmentShadows(
      'We can hold the ₹10 Cr for 6 months while we look for private anchor investors to fill the gap!',
      'Under Sec. 39(3) & Rule 11 (VERIFY exact wording), if minimum subscription fails, application money MUST be refunded within 15 days of closure — holding it exposes directors to interest and default penalties.',
      'Sec. 39(3) & Rule 11, PAS Rules, 2014 (VERIFY)',
      'Overrule. Trigger immediate refund within 15 days (16 Apr 2028) with applicable delay interest.'
    ),
    defectFlagsOnMiss: ['minimum_subscription_not_met_no_refund'],
    rationale:
      'When minimum subscription fails, allotment is prohibited and 100% of application money must be refunded within 15 days of issue closure (Rule 11 — VERIFY exact bare-text wording & interest rate: 15% p.a. vs. 12% p.a. scenario benchmark).',
  },
  {
    id: 'ch3-10-s3-app-money-4pct-trap',
    code: 'CH3.10.3',
    title: '5% Application Money Trap (4% Offered)',
    subtitle: 'Refuse application money below 5% of nominal face value under Sec. 39(2)',
    companyName: 'Aarav Technologies Limited',
    issueCloseDate: '2028-04-20',
    targetAmount: 300_000_000,
    minimumSubscription: 270_000_000,
    subscriptionReceived: 280_000_000,
    nominalFaceValue: 100,
    applicationMoneyReceivedPerShare: 4,
    applicationMoneyPct: 4,
    refundDelayDays: 0,
    isRefundScenario: false,
    isBelow5PctTrap: true,
    isIrregularAllotment: false,
    briefing: {
      fromName: 'Rohan Desai',
      fromTitle: 'Chief Financial Officer',
      subject: 'Lower Entry Ticket — Collect ₹4 per ₹100 Share on Application',
      summary: [
        'To boost demand on a ₹100 nominal face-value share, the CFO proposes collecting only ₹4 per share (4%) on application and the rest on allotment.',
        'Under Sec. 39(2), application money CANNOT be less than 5% of the nominal amount (i.e., at least ₹5 per ₹100 share). Refuse the 4% structure and demand the compliant amount.',
      ],
      statutoryNote:
        'Sec. 39(2) (VERIFIED): Application money shall NOT be less than 5% of nominal amount (or higher percentage if specified by SEBI).',
    },
    minSubCheck: {
      prompt: 'Even if subscription commitments reach ₹28 Cr, can Aarav allot on 4% application money?',
      options: [
        {
          id: 'ms3-1',
          label: 'No — Sec. 39(2) bars application money below 5% of nominal (demand ≥ ₹5 per ₹100 share)',
          isCorrect: true,
          feedback: 'Caught the 4% application-money trap.',
        },
        {
          id: 'ms3-2',
          label: 'Yes — 4% is substantially compliant if the Board waives the 1% gap and collects it on allotment',
          isCorrect: false,
          feedback: 'Incorrect — triggers application_money_below_5pct.',
        },
      ],
    },
    appMoneyCheck: {
      prompt: 'What is the minimum lawful application money on a ₹100 nominal face-value share under Sec. 39(2)?',
      options: [
        {
          id: 'am3-1',
          label: 'At least ₹5/share (5% of ₹100 nominal) — refuse ₹4; demand ≥ ₹5 (or higher SEBI floor)',
          isCorrect: true,
          feedback: 'Exact Sec. 39(2) calculation (VERIFIED).',
        },
        {
          id: 'am3-2',
          label: 'At least ₹2 per share (2% of nominal), provided the balance is called within 90 days of issue closure',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    refundCheck: {
      prompt: 'If applicants cannot pay the corrected ≥ 5% application money, what happens to defective 4% deposits?',
      options: [
        {
          id: 'rf3-1',
          label: 'Reject/return defective 4% monies and flag application_money_below_5pct until cured',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'rf3-2',
          label: 'Retain the 4% deposits and automatically issue partly paid shares with calls due next quarter',
          isCorrect: false,
          feedback: 'Violates Sec. 39(2).',
        },
      ],
    },
    pas3Check: {
      prompt: 'Only after compliant allotment occurs, when is Form PAS-3 filed with ROC?',
      options: [
        {
          id: 'p3-3-1',
          label: 'Within 30 days of allotment under Sec. 39(4) / Rule 12',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'p3-3-2',
          label: 'Within 120 days of issue closing alongside annual return',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    irregularCheck: {
      prompt: 'Proceeding with allotment on 4% application money causes:',
      options: [
        {
          id: 'ir3-1',
          label: 'Breaches Sec. 39(2) — flag application_money_below_5pct & penalty under Sec. 39(5)',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'ir3-2',
          label: 'No consequence applies once statutory auditors sign off on the next financial statements',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-39-2', 'ch3-sec-39-1', 'ch3-sec-39-4', 'ch3-rule-12-pas'],
    requiredLawIds: ['ch3-sec-39-2', 'ch3-sec-39-1'],
    shadows: buildAllotmentShadows(
      '4% on application is just 1% shy of 5% — we can collect the extra 1% next month!',
      'Sec. 39(2) sets a strict statutory floor of 5% of nominal value payable ON application (or higher SEBI percentage). Accepting 4% breaches Sec. 39(2).',
      'Sec. 39(2), Companies Act, 2013 (VERIFIED)',
      'Overrule. Reject 4% application money and require at least ₹5 per ₹100 nominal share on application.'
    ),
    defectFlagsOnMiss: ['application_money_below_5pct'],
    rationale:
      'Under Sec. 39(2) (VERIFIED), application money on every security must be at least 5% of the nominal amount (₹5 on a ₹100 share). Accepting 4% triggers application_money_below_5pct.',
  },
  {
    id: 'ch3-10-s4-irregular-allotment',
    code: 'CH3.10.4',
    title: 'Irregular Allotment Without Minimum Subscription',
    subtitle: 'Flag irregular_allotment and identify director/officer liability & penalties',
    companyName: 'Aarav Technologies Limited',
    issueCloseDate: '2028-04-28',
    targetAmount: 400_000_000,
    minimumSubscription: 360_000_000,
    subscriptionReceived: 210_000_000,
    nominalFaceValue: 100,
    applicationMoneyReceivedPerShare: 10,
    applicationMoneyPct: 10,
    allotmentDate: '2028-04-30',
    refundDelayDays: 0,
    isRefundScenario: false,
    isBelow5PctTrap: false,
    isIrregularAllotment: true,
    briefing: {
      fromName: 'MCA V3 Scrutiny Desk',
      fromTitle: 'ROC Interface',
      subject: 'Audit Alert: Allotment Board Entry Recorded at ₹21 Cr vs ₹36 Cr Min Sub',
      summary: [
        'Despite receiving only ₹21 Cr against the ₹36 Cr minimum subscription, the Board prematurely passed an allotment resolution on 30 Apr 2028.',
        'Flag irregular_allotment immediately and identify the statutory consequences: refund obligation, director/officer-in-default liability, and Sec. 39(5) penalty.',
      ],
      statutoryNote:
        'Sec. 39(1), 39(3) & 39(5): Allotting without minimum subscription is an irregular allotment — directors and officers in default face statutory penalties and repayment liability.',
    },
    minSubCheck: {
      prompt: 'Evaluate the 30 Apr 2028 allotment of ₹21 Cr against ₹36 Cr minimum subscription:',
      options: [
        {
          id: 'ms4-1',
          label: 'Irregular allotment — breaches Sec. 39(1); flag irregular_allotment and refund now',
          isCorrect: true,
          feedback: 'Caught irregular allotment.',
        },
        {
          id: 'ms4-2',
          label: 'Valid allotment because more than 50% of the total offer target was subscribed before closing',
          isCorrect: false,
          feedback: 'Incorrect — must meet stated minimum subscription (₹36 Cr).',
        },
      ],
    },
    appMoneyCheck: {
      prompt: 'Does compliant 10% application money cure the failure to reach minimum subscription?',
      options: [
        {
          id: 'am4-1',
          label: 'No — Sec. 39(1) (min sub) and Sec. 39(2) (≥ 5% app money) are independent gates',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'am4-2',
          label: 'Yes — collecting 10% waives the prospectus minimum subscription requirement automatically',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    refundCheck: {
      prompt: 'What must happen to the ₹21 Cr collected under the irregular allotment?',
      options: [
        {
          id: 'rf4-1',
          label: 'Refund full ₹21 Cr (with delay interest if past 15-day window)',
          isCorrect: true,
          feedback: 'Correct.',
        },
        {
          id: 'rf4-2',
          label: 'Transfer the ₹21 Cr into free reserves as forfeited application money',
          isCorrect: false,
          feedback: 'Unlawful.',
        },
      ],
    },
    pas3Check: {
      prompt: 'Should you file Form PAS-3 to "regularise" an unlawful allotment?',
      options: [
        {
          id: 'p3-4-1',
          label: 'No — hold PAS-3 for an irregular allotment; escalate and remediate via refund/adjudication',
          isCorrect: true,
          feedback: 'Exact compliance stance.',
        },
        {
          id: 'p3-4-2',
          label: 'Yes — filing Form PAS-3 automatically validates the allotment and waives the Sec. 39(1) breach',
          isCorrect: false,
          feedback: 'Incorrect — ROC filing cannot validate a breach of Sec. 39(1).',
        },
      ],
    },
    irregularCheck: {
      prompt: 'Select the consequences of irregular allotment under Sec. 39(5) / Rule 11:',
      options: [
        {
          id: 'ir4-1',
          label: 'Flag irregular_allotment — Sec. 39(5) penalty (₹1,000/day up to ₹1 lakh) + joint/several repayment liability',
          isCorrect: true,
          feedback: 'Accurate consequence identification.',
        },
        {
          id: 'ir4-2',
          label: 'Zero monetary penalty applies — ROC issues only a non-binding advisory email after reviewing annual filings',
          isCorrect: false,
          feedback: 'Incorrect.',
        },
      ],
    },
    selectableLawIds: ['ch3-sec-39-1', 'ch3-sec-39-3', 'ch3-sec-39-4', 'ch3-rule-11-pas', 'ch3-sec-39-2'],
    requiredLawIds: ['ch3-sec-39-1', 'ch3-sec-39-3', 'ch3-rule-11-pas'],
    shadows: buildAllotmentShadows(
      'Since the Board already passed the allotment resolution, we cannot undo it — just file PAS-3 quietly!',
      'An allotment made without minimum subscription violates Sec. 39(1). Filing PAS-3 does not cure it — flag irregular_allotment, hold PAS-3, and initiate refund with director/officer liability disclosure.',
      'Sec. 39(1), (3) & (5), Companies Act, 2013',
      'Overrule. Flag irregular_allotment immediately and initiate full refund to subscribers.'
    ),
    defectFlagsOnMiss: ['irregular_allotment'],
    rationale:
      'Allotting securities without meeting minimum subscription is an irregular allotment under Sec. 39(1). It mandates flagging irregular_allotment, returning subscriber monies (Rule 11), and exposing the company and officers in default to Sec. 39(5) penalties.',
  },
];
