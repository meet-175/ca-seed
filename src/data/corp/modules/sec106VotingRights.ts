import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec106VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.7 — Section 106: Restriction on Voting Rights.
 */
export const SEC106_VOTING_RIGHTS_VERIFICATION: Sec106VerificationEntry[] = [
  {
    id: 'v-sec106-proportionate',
    citation: 'Sec. 106(1) — Proportionate Voting',
    ruleTitle: 'Partly Paid Shares Carry Proportionate Voting Rights',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Read with Sec. 47(1)(b): on a poll, a member’s voting right is in proportion to his share in the PAID-UP equity share capital of the company. For example, 1,000 shares of ₹100 face value with ₹50 paid up carry 500 effective votes (50%), NOT 1,000 full votes.',
    sourceVerification:
      'Companies Act, 2013 Sec. 47(1)(b) & Sec. 106(1) (w.e.f. 12-09-2013).',
  },
  {
    id: 'v-sec106-lien',
    citation: 'Sec. 106(2) — Calls / Lien Restriction',
    ruleTitle: 'Unpaid Calls & Lien Voting Bar (Articles Required)',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current wording: in the Companies Act, 2013 bare text, the restriction on voting for unpaid calls/sums presently payable or where the company has exercised a right of lien is located in Sec. 106(1) ("if the articles so provide"), while Sec. 106(2) bars companies from restricting voting on any OTHER ground. Always cross-check the company’s Articles (Table F Reg. 55) before disallowing votes.',
    sourceVerification:
      'Companies Act, 2013 Sec. 106(1)–(2) & Schedule I Table F Reg. 55 — verify exact sub-section numbering against current bare Act.',
  },
];

/**
 * Module M5.7 — Section 106: Restriction on Voting Rights (2 playable scenarios)
 * Full bustling cast (8 silhouettes, 3 objecting per meeting, 4 agenda items each).
 * Ledger writes: votingRightsAdjusted: true/false.
 */
export const SEC106_VOTING_RIGHTS_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.7-A: PARTLY PAID SHARES — PROPORTIONATE VOTING
  // ==========================================================
  {
    id: 'm57-partly-paid-shares',
    moduleCode: 'M5.7',
    code: 'M5.7-A',
    title: 'Partly Paid Shares — Proportionate Poll Votes',
    subtitle: 'Sec. 106(1) & Sec. 47(1)(b) · ₹50 paid on ₹100 share = 50% voting power (500 vs 1,000)',
    meetingTypeId: 'egm',
    meetingKindLabel: 'EGM',
    eventDate: '2030-03-14',
    meetingTime: '02:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Board of Directors (Sec. 100(1))',
    chairmanName: 'Ravi Mehta',
    votingRightsAdjusted: true,
    votingRightsAudit: {
      memberName: 'Rohan Joshi (Partly Paid Shareholder)',
      sharesHeld: 1000,
      faceValue: 100,
      paidUpPerShare: 50,
      claimedVotes: 1000,
      expectedAdjustedVotes: 500,
      articlesClauseRef: 'Article 61 & Sec. 47(1)(b)',
      explanation:
        'Rohan holds 1,000 equity shares of ₹100 face value with only ₹50/share paid up (50%). On a poll, voting rights are proportionate to paid-up capital: 1,000 × (50 / 100) = 500 effective votes. Unadjusted claim (1,000 Against): 2,400 / 3,400 = 70.6% (FAILS Special Resolution!). Adjusted (500 Against): 2,400 / 2,900 = 82.8% (PASSES Special Resolution!).',
      otherVotesFor: 2400,
      otherVotesAgainst: 0,
      resolutionThresholdPct: 75,
    },
    briefing: {
      fromName: 'Ravi Mehta',
      fromTitle: 'Chairman & Managing Director',
      subject: 'Partly Paid Shareholder Claims Full 1,000 Votes on Special Resolution Poll!',
      date: '2030-03-14',
      body: [
        'We have a Special Resolution (75% threshold) on the table to approve an alteration of the Objects Clause in Aarav’s MOA. A poll has been validly demanded under Sec. 109.',
        'Other fully paid members have cast 2,400 votes FOR. Partly Paid Shareholder **Rohan Joshi** holds 1,000 equity shares of ₹100 face value, on which only **₹50 per share** has been paid up (no overdue call — ₹50 uncalled).',
        'Rohan insists on casting **1,000 full votes AGAINST**! Notice how that flips the outcome: unadjusted 2,400 / 3,400 = 70.6% (FAILS), whereas adjusted **500 votes** gives 2,400 / 2,900 = **82.8% (PASSES!)**. Compute the proportionate voting rights in Stage 5 and rule accurately.',
      ],
      keyObjective:
        'Flag the defective notice line claiming every share carries 1 full vote on a poll regardless of paid-up value, overrule Rohan Joshi’s claim for 1,000 full votes, compute **500 effective votes** (50% paid-up), and declare the Special Resolution PASSED.',
    },
    notice: {
      noticeDate: '2030-02-17',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm57a-l1',
          label: 'Heading & Registered Office Venue',
          text: 'NOTICE OF EXTRAORDINARY GENERAL MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED. Venue: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009.',
          isDefective: false,
        },
        {
          id: 'm57a-l2',
          label: 'Notice Period (Sec. 101)',
          text: 'Issued 17 February 2030 for Thursday, 14 March 2030 at 02:00 PM IST (24 clear days’ notice delivered electronically).',
          isDefective: false,
        },
        {
          id: 'm57a-l3',
          label: 'Poll Voting Rights Clause (Trap)',
          text: '“On a poll, every equity shareholder shall have 1 FULL vote per share held, regardless of whether the shares are partly paid or fully paid.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Violates Sec. 47(1)(b) read with Sec. 106(1)! On a poll, equity voting rights MUST be in proportion to the PAID-UP equity share capital (e.g., ₹50 paid of ₹100 face value = 0.5 vote per share).',
          citation: 'Sec. 47(1)(b) · Sec. 106(1)',
        },
        {
          id: 'm57a-l4',
          label: 'Special Resolution Item & Explanatory Statement',
          text: 'Alteration of Objects Clause of MOA to add enterprise AI-audit software services (Special Resolution u/s 13; Explanatory Statement annexed u/s 102).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-m57a-chair',
        role: 'Chairman & Member (1,400 Fully Paid)',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1400,
        ledgerSource: 'member',
      },
      {
        id: 'att-m57a-sh1',
        role: 'Member (1,000 Fully Paid)',
        name: 'Ananya Deshmukh',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1000,
        ledgerSource: 'member',
      },
      {
        id: 'att-m57a-partly',
        role: 'Partly Paid Shareholder (1,000 @ ₹50/₹100)',
        name: 'Rohan Joshi',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 500, // Adjusted paid-up share-equivalent votes
        ledgerSource: 'member',
        objection: {
          text: 'I hold 1,000 equity shares — I paid ₹50 per share and the balance ₹50 isn’t even called yet! Count ALL 1,000 votes AGAINST so this Special Resolution fails at 70.6%!',
          legalPoint: 'Even when there are NO calls in arrears, on a poll under Sec. 47(1)(b) voting rights are strictly proportionate to PAID-UP share capital: 1,000 × (₹50 / ₹100) = 500 votes.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 47(1)(b) · Sec. 106(1)',
          csAdvice:
            'Overrule! Partly paid shares never carry full voting power on a poll — Rohan’s 1,000 shares (₹50 paid of ₹100) carry only 500 effective votes (50%), NOT 1,000.',
        },
      },
      {
        id: 'att-m57a-aud',
        role: 'Statutory Auditor (Poll Scrutinizer)',
        name: 'Desai & Kulkarni CA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Check the paid-up register MGT-1! Record both nominal shares (1,000) and paid-up equivalent votes (500) in the Scrutinizer’s Report (Form MGT-13) so the 82.8% Special Resolution result is audit-proof.',
          legalPoint: 'Scrutinizer’s Report on a poll must reconcile total shares vs paid-up voting power accurately under Rule 21.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 109 · Rule 21 M&A Rules',
          csAdvice:
            'Sustain! Log the adjusted paid-up vote math (2,400 For : 500 Against = 82.8% ≥ 75%) clearly in Form MGT-13 & minutes.',
        },
      },
      {
        id: 'att-m57a-sh2',
        role: 'Shareholder Proxy (MGT-11)',
        name: 'Arjun Malhotra (Proxy)',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Can Rohan argue that since he IS allowed to vote 1 hand on a show of hands, he should keep 1 full vote per share on the poll too?',
          legalPoint: 'On a show of hands, every member personally present has 1 vote regardless of paid-up value; ONLY on a poll does voting power become strictly proportionate to paid-up equity capital.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 47(1)(b) · Sec. 107 · Sec. 109',
          csAdvice:
            'Overrule! Show-of-hands equality (1 head = 1 vote) does NOT apply on a poll — poll votes are proportionate to paid-up equity capital.',
        },
      },
      {
        id: 'att-m57a-sh3',
        role: 'Minority Member (Abstain)',
        name: 'Kavita Shah',
        silhouette: 'shareholder',
        stance: 'abstain',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 400,
        ledgerSource: 'member',
      },
      {
        id: 'att-m57a-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-m57a-cfo',
        role: 'CFO (Presenter)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Alteration of MOA Objects Clause (Special Resolution u/s 13)',
      type: 'Special',
      text: 'RESOLVED THAT on a poll with proportionate voting adjustment applied to partly paid shares (₹50/₹100 paid up → 500 effective votes instead of 1,000), the alteration of the Objects Clause be PASSED (2,400 For : 500 Against = 82.8% ≥ 75%).',
    },
    discussionItems: [
      {
        id: 'm57a-d1',
        itemNumber: 'Item 1',
        title: 'Inspect MGT-1 Paid-Up Capital Details (₹50 / ₹100)',
        kind: 'Statutory',
        summary: 'Confirm Rohan Joshi holds 1,000 equity shares of ₹100 face value with ₹50 paid up and ₹50 uncalled (not in arrears).',
        section: 'Sec. 47(1)(b) · MGT-1',
        raisedBy: 'Meera Nair (CS)',
      },
      {
        id: 'm57a-d2',
        itemNumber: 'Item 2',
        title: 'Compute Proportionate Poll Votes (1,000 × 50% = 500)',
        kind: 'Statutory',
        summary: 'Apply Sec. 47(1)(b) / Sec. 106(1) formula to prevent partly paid shares voting as fully paid.',
        section: 'Sec. 106(1) · Sec. 47(1)(b)',
        raisedBy: 'Desai & Kulkarni CA',
      },
      {
        id: 'm57a-d3',
        itemNumber: 'Item 3',
        title: 'Compare Unadjusted (70.6% FAIL) vs Adjusted (82.8% PASS)',
        kind: 'Procedural',
        summary: 'Verify how miscounting partly paid shares would erroneously defeat a 75% Special Resolution.',
        section: 'Sec. 114(2)',
        raisedBy: 'Ravi Mehta (Chairman)',
      },
      {
        id: 'm57a-d4',
        itemNumber: 'Item 4',
        title: 'Adopt Altered Objects Clause (Special Resolution — Poll)',
        kind: 'Special',
        summary: 'Declare poll result and authorize Form MGT-14 filing within 30 days.',
        section: 'Sec. 13 · Sec. 117',
        raisedBy: 'Nikhil Verma (CFO)',
        resolutionType: 'Special',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Private company quorum = 2 members personally present. 4 members present (Ravi, Ananya, Rohan, Kavita).',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m57a-nextweek',
      adjournmentOptions: [
        {
          id: 'adj-m57a-nextweek',
          label: 'If quorum had failed, adjourn to same day next week, same time and place (Sec. 103(2)).',
          isCorrect: true,
          feedback: 'Correct — Sec. 103(2) governs quorum failure.',
        },
        {
          id: 'adj-m57a-full',
          label: 'Allow partly paid shares full votes on a poll with zero arrears.',
          isCorrect: false,
          feedback: 'Incorrect — even without arrears, poll voting power is strictly proportionate to paid-up capital.',
        },
        {
          id: 'adj-m57a-bar',
          label: 'Completely bar a partly paid shareholder from attending or speaking even with no arrears.',
          isCorrect: false,
          feedback: 'Incorrect — proportionate voting applies; total restriction applies only if calls/sums are presently payable or lien is exercised per Articles.',
        },
      ],
    },
    voting: {
      allowedModes: ['poll', 'show_of_hands', 'e_voting', 'postal_ballot'],
      expectedMode: 'poll',
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'A Poll is required so voting rights reflect paid-up capital (Sec. 47(1)(b) / Sec. 106(1)). Adjusted tally: 2,400 For : 500 Against = 82.8% ≥ 75% → Special Resolution PASSED.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm57a-mc1',
          label: 'Proportionate voting adjusted (1,000 × ₹50/₹100 = 500)',
          hint: 'State that Rohan Joshi’s 1,000 partly paid shares (₹50 paid of ₹100) carried 500 effective votes.',
          keywords: ['500', '50', '100', 'proportionate'],
          weight: 5,
        },
        {
          id: 'm57a-mc2',
          label: 'Poll mode & Sec. 47(1)(b) / Sec. 106(1) cited',
          hint: 'Cite Poll voting u/s 109 and proportionate rule under Sec. 47(1)(b) / Sec. 106(1).',
          keywords: ['poll', '106', '47'],
          weight: 5,
        },
        {
          id: 'm57a-mc3',
          label: 'Special Resolution 82.8% (≥75%) recorded',
          hint: 'Record the adjusted percentage (2,400 / 2,900 = 82.8% ≥ 75% threshold).',
          keywords: ['2400', '82', '75', 'special'],
          weight: 5,
        },
        {
          id: 'm57a-mc4',
          label: 'Resolution declared PASSED',
          hint: 'Confirm the Special Resolution was declared PASSED.',
          keywords: ['passed'],
          weight: 5,
        },
      ],
      modelMinutes:
        'MINUTES OF THE EGM OF AARAV TECHNOLOGIES PRIVATE LIMITED held on 14 March 2030 at 02:00 PM at 402, Riverfront Commerce Tower, Ahmedabad. Quorum met (4 members personally present). A poll was demanded u/s 109 on the Special Resolution altering the Objects Clause (Sec. 13). Shri Rohan Joshi held 1,000 equity shares of ₹100 face value with ₹50/share paid up (no calls in arrears). Applying Sec. 47(1)(b) read with Sec. 106(1), the Chairman overruled his claim to 1,000 full votes and adjusted his voting rights proportionately to 500 effective votes (50%). Adjusted poll result: 2,400 For, 500 Against (82.8% ≥ 75%; note unadjusted 70.6% would have failed). Special Resolution declared PASSED.',
    },
    citations: ['Sec. 106(1)', 'Sec. 47(1)(b)', 'Sec. 109', 'Sec. 114(2)', 'Form MGT-13'],
    consequences: {
      passNote: 'Proportionate voting adjustment accurately applied (`votingRightsAdjusted: true`) — Special Resolution validly PASSED.',
      failNote: 'Allowing partly paid shares to vote as fully paid distorts the poll tally and invalidates the Special Resolution outcome.',
    },
  },

  // ==========================================================
  // M5.7-B: UNPAID CALL / LIEN RESTRICTION (0 ELIGIBLE VOTES)
  // ==========================================================
  {
    id: 'm57-unpaid-call-lien',
    moduleCode: 'M5.7',
    code: 'M5.7-B',
    title: 'Unpaid Call & Company Lien — Voting Barred',
    subtitle: 'Sec. 106(1)/(2) & Table F Reg. 55 · Calls in arrears + active lien → 0 eligible votes',
    meetingTypeId: 'egm',
    meetingKindLabel: 'EGM',
    eventDate: '2030-03-22',
    meetingTime: '11:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Board of Directors (Sec. 100(1))',
    chairmanName: 'Ravi Mehta',
    votingRightsAdjusted: true,
    votingRightsAudit: {
      memberName: 'Rohan Joshi (Partly Paid Shareholder — Calls in Arrears / Lien)',
      sharesHeld: 1000,
      faceValue: 100,
      paidUpPerShare: 50,
      claimedVotes: 1000,
      expectedAdjustedVotes: 0,
      callsInArrears: 250000,
      lienActive: true,
      articlesClauseRef: 'Article 62 (adopting Table F Reg. 55)',
      explanation:
        'A valid call of ₹2,50,000 (₹25/share × 1,000 shares) has been overdue > 14 days AND Aarav has exercised its right of lien on Rohan’s shares. Under Article 62 (Table F Reg. 55) read with Sec. 106, Rohan is restricted from exercising ANY voting right until calls presently payable are paid: eligible votes = 0.',
      otherVotesFor: 2200,
      otherVotesAgainst: 0,
      resolutionThresholdPct: 50,
    },
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Calls in Arrears (₹2,50,000) & Active Lien — Member Demands to Vote!',
      date: '2030-03-22',
      body: [
        'Three weeks ago, Aarav served a valid final call notice on **Rohan Joshi** (1,000 shares of ₹100 face value, ₹50 paid, ₹25 called and **₹2,50,000 overdue** past the 14-day due date). Furthermore, the company has exercised its right of **lien** over those shares under **Article 62 (adopting Table F Reg. 55)**.',
        'Rohan arrives at today’s EGM insisting that because the company has not forfeited his shares yet, he can still vote on the Ordinary Resolution approving an equipment purchase contract.',
        'Check the Articles restriction (note the Sec. 106(1) vs (2) wording caveat!), verify **0 eligible votes** in the Stage 5 calculator, rule on all objections, and declare the resolution PASSED.',
      ],
      keyObjective:
        'Flag the defective notice claim ("unpaid calls cannot restrict voting"), confirm Article 62 & Sec. 106 permit barring voting for unpaid calls/active lien, set Rohan’s eligible votes to **0** in Stage 5, and pass the Ordinary Resolution.',
    },
    notice: {
      noticeDate: '2030-02-25',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm57b-l1',
          label: 'Heading & Venue',
          text: 'NOTICE OF EXTRAORDINARY GENERAL MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED. Venue: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009.',
          isDefective: false,
        },
        {
          id: 'm57b-l2',
          label: 'Notice Period (Sec. 101)',
          text: 'Issued 25 February 2030 for Friday, 22 March 2030 at 11:30 AM IST (24 clear days’ notice served electronically).',
          isDefective: false,
        },
        {
          id: 'm57b-l3',
          label: 'Restriction on Voting Clause (Trap)',
          text: '“Under Sec. 106, NO member may ever be restricted from exercising voting rights on account of unpaid calls or a company lien, even if the Articles so provide.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'False! Sec. 106(1) expressly allows the Articles to prohibit voting on shares where calls or other sums presently payable have NOT been paid, OR where the company has exercised a right of lien. (Sec. 106(2) bars restrictions on OTHER grounds only.)',
          citation: 'Sec. 106(1)–(2) · Table F Reg. 55',
        },
        {
          id: 'm57b-l4',
          label: 'Ordinary Resolution Business',
          text: 'Approval of automated server-testing equipment purchase agreement (Ordinary Resolution; Explanatory Statement annexed u/s 102).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-m57b-chair',
        role: 'Chairman & Member',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1400,
        ledgerSource: 'member',
      },
      {
        id: 'att-m57b-sh1',
        role: 'Member (Fully Paid)',
        name: 'Ananya Deshmukh',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 800,
        ledgerSource: 'member',
      },
      {
        id: 'att-m57b-partly',
        role: 'Partly Paid Shareholder (₹2.5L Arrears · Lien)',
        name: 'Rohan Joshi',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: false, // Barred under Article 62 / Sec. 106
        sharesHeld: 0,
        ledgerSource: 'member',
        objection: {
          text: 'My shares aren’t forfeited yet! Under Sec. 106(2), you can’t bar me from voting just because I owe ₹2,50,000 in unpaid calls and have a lien!',
          legalPoint: 'Sec. 106(1) explicitly allows Articles (Article 62 / Table F Reg. 55) to bar voting on shares with unpaid calls/sums presently payable or active lien. Sec. 106(2) bars restrictions on ANY OTHER ground only.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 106(1)–(2) · Table F Reg. 55 · AOA Art. 62',
          csAdvice:
            'Overrule! Because Article 62 enforces the Sec. 106 calls/lien restriction, Rohan holds 0 eligible votes until the ₹2,50,000 overdue call is paid.',
        },
      },
      {
        id: 'att-m57b-aud',
        role: 'Statutory Auditor (Sec. 146)',
        name: 'Desai & Kulkarni CA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Verify the company CANNOT restrict a member’s vote on ANY other ground — e.g., unpaid personal loan, pending litigation, or minimum holding period (Sec. 106(2))!',
          legalPoint: 'Under Sec. 106(2), a company shall NOT prohibit any member from exercising voting rights on any ground OTHER than those specified in Sec. 106(1) (calls/sums unpaid on shares or right of lien).',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 106(2)',
          csAdvice:
            'Sustain this! Confirm the voting bar applies strictly to the unpaid call / active lien on the shares under Article 62, and NOT any extraneous dispute.',
        },
      },
      {
        id: 'att-m57b-cred',
        role: 'Legal Counsel (External)',
        name: 'Adv. Siddharth Rao',
        silhouette: 'silent_observer',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Confirm the Call Notice allowed at least 14 days for payment (Table F Reg. 13) and verify the Board resolution authorizing the lien on Rohan’s shares is recorded in the Lien Register.',
          legalPoint: 'Before enforcing a Sec. 106 restriction, the call notice must be valid and overdue, and the lien properly exercised per Articles.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Table F Reg. 9 & 13 · Sec. 106(1)',
          csAdvice:
            'Sustain! Cite the valid call notice timestamp (>14 days overdue) and active lien resolution in the minutes.',
        },
      },
      {
        id: 'att-m57b-sh2',
        role: 'Minority Member (Abstain)',
        name: 'Kavita Shah',
        silhouette: 'shareholder',
        stance: 'abstain',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 400,
        ledgerSource: 'member',
      },
      {
        id: 'att-m57b-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-m57b-cfo',
        role: 'CFO (Presenter)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Approval of Automated Server-Testing Equipment Purchase',
      type: 'Ordinary',
      text: 'RESOLVED THAT after recording the Sec. 106 & Article 62 voting restriction on Shri Rohan Joshi’s 1,000 shares (₹2,50,000 unpaid call & active lien → 0 eligible votes), the Ordinary Resolution approving the equipment purchase be PASSED (2,200 For : 0 Against).',
    },
    discussionItems: [
      {
        id: 'm57b-d1',
        itemNumber: 'Item 1',
        title: 'Verify Valid Call Notice (>14 Days Overdue) & Lien Entry',
        kind: 'Statutory',
        summary: 'Confirm ₹2,50,000 call notice complied with Table F Reg. 13 and lien is active in the register.',
        section: 'Table F Reg. 9 & 13',
        raisedBy: 'Adv. Siddharth Rao',
      },
      {
        id: 'm57b-d2',
        itemNumber: 'Item 2',
        title: 'Enforce Article 62 / Sec. 106 Voting Bar (0 Eligible Votes)',
        kind: 'Statutory',
        summary: 'Disallow Rohan Joshi’s voting right on the 1,000 lien-encumbered shares with calls in arrears.',
        section: 'Sec. 106(1) · Table F Reg. 55',
        raisedBy: 'Ravi Mehta (Chairman)',
      },
      {
        id: 'm57b-d3',
        itemNumber: 'Item 3',
        title: 'Confirm No Extraneous Ground Used (Sec. 106(2))',
        kind: 'Procedural',
        summary: 'Confirm Aarav is NOT barring voting on any non-share ground prohibited by Sec. 106(2).',
        section: 'Sec. 106(2)',
        raisedBy: 'Desai & Kulkarni CA',
      },
      {
        id: 'm57b-d4',
        itemNumber: 'Item 4',
        title: 'Pass Equipment Purchase Agreement (Ordinary Resolution — Poll)',
        kind: 'Ordinary',
        summary: 'Count eligible fully paid votes (2,200 For : 0 Against).',
        section: 'Sec. 109 · Sec. 114(1)',
        raisedBy: 'Nikhil Verma (CFO)',
        resolutionType: 'Ordinary',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Private company quorum = 2 members personally present. Ravi, Ananya, and Kavita satisfy quorum even excluding Rohan.',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m57b-nextweek',
      adjournmentOptions: [
        {
          id: 'adj-m57b-nextweek',
          label: 'If quorum had failed, adjourn to same day next week, same time and place (Sec. 103(2)).',
          isCorrect: true,
          feedback: 'Correct — Sec. 103(2) governs quorum failure.',
        },
        {
          id: 'adj-m57b-other',
          label: 'Bar a member from voting even for an unrelated civil lawsuit if the Board passes a resolution.',
          isCorrect: false,
          feedback: 'Illegal — Sec. 106(2) prohibits restricting voting rights on any ground OTHER than unpaid calls/sums on shares or lien.',
        },
        {
          id: 'adj-m57b-forfeit',
          label: 'Allow voting on unpaid calls until the shares are formally forfeited.',
          isCorrect: false,
          feedback: 'Incorrect — Articles (Table F Reg. 55) suspend voting immediately while calls remain unpaid or lien is active.',
        },
      ],
    },
    voting: {
      allowedModes: ['poll', 'show_of_hands', 'e_voting', 'postal_ballot'],
      expectedMode: 'poll',
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Rohan Joshi holds 0 eligible votes due to ₹2,50,000 unpaid call and active lien under Article 62 / Sec. 106. Ordinary Resolution PASSES (2,200 For : 0 Against).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm57b-mc1',
          label: 'Unpaid call ₹2,50,000 & active lien recorded',
          hint: 'State the ₹2,50,000 overdue call (>14 days) and active company lien on Rohan Joshi’s 1,000 shares.',
          keywords: ['250000', '2,50,000', 'lien', 'call'],
          weight: 5,
        },
        {
          id: 'm57b-mc2',
          label: 'Voting barred u/s 106 & Article 62 (0 votes)',
          hint: 'Record that Rohan Joshi was restricted to 0 eligible votes under Sec. 106 and Article 62 / Table F Reg. 55.',
          keywords: ['106', 'article', '62', '0'],
          weight: 5,
        },
        {
          id: 'm57b-mc3',
          label: 'Sec. 106(2) no extraneous ground noted',
          hint: 'Confirm no ground other than unpaid calls/lien was invoked (Sec. 106(2)).',
          keywords: ['106(2)', 'other ground', 'no other'],
          weight: 5,
        },
        {
          id: 'm57b-mc4',
          label: 'Ordinary Resolution PASSED (2,200 For)',
          hint: 'Confirm the resolution passed with eligible votes (2,200 For : 0 Against).',
          keywords: ['passed', '2200', '2,200'],
          weight: 5,
        },
      ],
      modelMinutes:
        'MINUTES OF THE EGM OF AARAV TECHNOLOGIES PRIVATE LIMITED held on 22 March 2030 at 11:30 AM at 402, Riverfront Commerce Tower, Ahmedabad. Quorum met. Shri Rohan Joshi (1,000 shares) had unpaid calls of ₹2,50,000 overdue beyond 14 days from valid notice (Table F Reg. 13) and an active company lien entered in the register. Invoking Article 62 (Table F Reg. 55) read with Sec. 106(1) — and confirming no extraneous ground prohibited u/s 106(2) was applied — the Chairman disallowed Shri Joshi’s votes (0 eligible votes; `votingRightsAdjusted: true`). On Poll, the Ordinary Resolution approving the equipment purchase agreement was PASSED (2,200 For, 0 Against).',
    },
    citations: ['Sec. 106(1)–(2)', 'Table F Reg. 9, 13 & 55', 'Sec. 109', 'Sec. 114(1)'],
    consequences: {
      passNote: 'Calls/lien voting restriction enforced accurately (`votingRightsAdjusted: true`) and Ordinary Resolution PASSED.',
      failNote: 'Allowing votes on shares with unpaid calls/active lien violates Article 62 & Sec. 106.',
    },
  },
];
