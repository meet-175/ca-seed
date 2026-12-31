import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec48VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.13 — Section 48: Class Meetings (Variation of Class Rights).
 */
export const SEC48_CLASS_MEETINGS_VERIFICATION: Sec48VerificationEntry[] = [
  {
    id: 'v-sec48-core',
    citation: 'Sec. 48 — Variation of Class Rights',
    ruleTitle: 'Separate Class Meeting / Written Consent & Dissenters’ NCLT Right',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'Rights attached to shares of any class may be varied only with consent in writing of holders of not less than 3/4 of the issued shares of that class OR by a Special Resolution passed at a separate meeting of the holders of the issued shares of that class (Sec. 48(1)). Dissenters holding ≥10% of issued shares of that class may apply to the NCLT within 21 days to cancel the variation (Sec. 48(2)).',
    sourceVerification:
      'Companies Act, 2013 Sec. 48(1)–(4) (notified w.e.f. 15-12-2016).',
  },
  {
    id: 'v-rule48-scd',
    citation: 'Rule 48 (Share Capital & Debentures)',
    ruleTitle: 'Written Consent & Documentation Rules',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current wording: Confirm the exact rule number and current wording under the Companies (Share Capital & Debentures) Rules, 2014 governing consent in writing, MOA/AOA authorization checks, and consequential filings (Form MGT-14) for variation of class rights.',
    sourceVerification:
      'Companies (Share Capital & Debentures) Rules, 2014 — verify current rule wording & numbering.',
  },
  {
    id: 'v-sec48-1-proviso',
    citation: 'Sec. 48(1) Proviso — Written Consent Threshold',
    ruleTitle: '≥ 3/4 (75%) in Value of That Class + Effect on Other Classes',
    status: 'VERIFY',
    effectiveFrom: '2016-12-15',
    note: 'VERIFY current scope: Verify whether the 3/4 written-consent route applies uniformly across unlisted/private and listed companies, and check Sec. 48(1) proviso requiring consent of ≥3/4 of any OTHER class whose rights are affected by the variation.',
    sourceVerification:
      'Companies Act, 2013 Sec. 48(1) proviso — verify current wording & applicability.',
  },
];

/**
 * Module M5.13 — Section 48: Class Meetings (Variation of Class Rights) (2 playable scenarios)
 * Triggered after a second class of shares (Preference Shares) is introduced alongside Aarav's Equity.
 * Shadows are strictly restricted to that class of shareholders (equity-only holders excluded).
 * Ledger writes: meetings[] entry with type: 'Class_Meeting', classId, variationApproved.
 */
export const SEC48_CLASS_MEETINGS_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.13-A: CLASS MEETING TO VARY PREFERENCE RIGHTS
  // ==========================================================
  {
    id: 'm513-class-meeting-vary-rights',
    moduleCode: 'M5.13',
    code: 'M5.13-A',
    title: 'Class Meeting — Vary Series A Preference Rights',
    subtitle: 'Sec. 48(1) · Triggered after Preference Shares issued — separate class meeting, NOT General Meeting',
    meetingTypeId: 'class_meeting',
    meetingKindLabel: 'Class_Meeting',
    eventDate: '2031-02-14',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 (Series A Class Room)',
    calledBy: 'Board of Directors — Separate Class Meeting (Sec. 48(1)(b))',
    chairmanName: 'Ravi Mehta',
    classMeetingAudit: {
      classId: 'SERIES_A_PREF_10PCT',
      className: '10% Cumulative Redeemable Preference Shares (Series A)',
      route: 'class_meeting',
      totalClassValueInr: 10000000,
      proposedVariation: 'Reduce cumulative dividend rate from 10% p.a. to 7% p.a. for FY 2031–33.',
      expectedApproved: true,
      holders: [
        { name: 'Meridian Capital (Pref)', valueInr: 4000000, pct: 40, consented: true },
        { name: 'Gujarat Venture Fund (Pref)', valueInr: 2500000, pct: 25, consented: true },
        { name: 'Desai Family Office (Pref)', valueInr: 1500000, pct: 15, consented: true },
        { name: 'Apex Trustee Holdings (Pref)', valueInr: 500000, pct: 5, consented: true },
        { name: 'Apex Merchant Bank Mezzanine Bloc (Pref)', valueInr: 1500000, pct: 15, consented: false },
      ],
      dissentThresholdNote:
        '15% dissented (≥10% threshold under Sec. 48(2)): dissenting Series A holders may apply to NCLT within 21 days to cancel the variation.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Separate Class Meeting Required — Do NOT Mix Equity Holders Into Preference Vote!',
      date: '2031-02-14',
      body: [
        '**Trigger Note:** In Dept 2, Aarav Technologies held only a single class of Equity Shares. Now that a second class — **10% Cumulative Redeemable Preference Shares (Series A, ₹1 Cr)** — has been issued, **Sec. 48 Class Meetings** are unlocked.',
        'Management wants to reduce the **Series A dividend rate from 10% to 7% p.a.**, and a draft notice wrongly calls a **combined General Meeting of Equity + Preference holders**!',
        'Flag that trap, confirm the shadows on the floor are **restricted strictly to Series A Preference Shareholders**, rule on **3 objections**, verify the **85% Special Resolution approval** (noting the **15% dissenter NCLT right u/s 48(2)**), and record `type: Class_Meeting, classId: SERIES_A_PREF_10PCT, variationApproved: true`.',
      ],
      keyObjective:
        'Flag the combined Equity+Preference notice trap, convene a separate **Series A Class Meeting** restricted to preference shareholders, pass the Special Resolution (85% ≥ 75%), and note Sec. 48(2) dissenters’ NCLT right.',
    },
    notice: {
      noticeDate: '2031-01-20',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm513a-l1',
          label: 'Class Identity & Proposed Variation',
          text: 'CLASS MEETING — SERIES A 10% CUMULATIVE REDEEMABLE PREFERENCE SHARES (₹1,00,00,000 issued value). Proposed variation: reduce dividend rate from 10% p.a. to 7% p.a.',
          isDefective: false,
        },
        {
          id: 'm513a-l2',
          label: 'Combined Equity + Preference Vote (Trap)',
          text: '“To save time, Equity Shareholders (ordinary class) shall attend, count toward quorum, and vote alongside Series A Preference holders at one combined General Meeting to vary Series A dividend rights.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Under Sec. 48(1), rights of a particular class can be varied ONLY by ≥3/4 written consent of that class OR a Special Resolution at a SEPARATE Class Meeting restricted to holders of that class. Equity-only holders cannot vote to dilute Preference rights.',
          citation: 'Sec. 48(1)',
        },
        {
          id: 'm513a-l3',
          label: 'MOA / AOA Authorization Check',
          text: 'Variation permitted by Articles of Association (Clause 14) and terms of issue of Series A Preference Shares.',
          isDefective: false,
        },
        {
          id: 'm513a-l4',
          label: 'Dissenters’ Right Note (Sec. 48(2))',
          text: 'Holders of not less than 10% of issued shares of the class who did not consent/vote in favour may apply to the NCLT within 21 days to have the variation cancelled.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm513a-chair',
        role: 'Meeting Chairman (Non-Voting)',
        name: 'Ravi Mehta (Chair)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm513a-cs',
        role: 'Company Secretary (Recorder)',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Equity-only shareholders have been excluded from this room! Under Sec. 48(1), ONLY Series A Preference Shareholders may vote and count toward quorum at this separate Class Meeting.',
          legalPoint: 'Exclusive participation of affected class',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 48(1)',
          csAdvice:
            'Sustain the CS. Allowing equity shareholders to vote on a preference-rights variation violates Sec. 48(1) and invalidates the resolution.',
        },
      },
      {
        id: 'm513a-p1',
        role: 'Series A Pref (40% · ₹40L)',
        name: 'Meridian Capital (Pref)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 40000,
        ledgerSource: 'member',
      },
      {
        id: 'm513a-p2',
        role: 'Series A Pref (25% · ₹25L)',
        name: 'Gujarat Venture (Pref)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 25000,
        ledgerSource: 'member',
      },
      {
        id: 'm513a-p3',
        role: 'Series A Pref (15% · ₹15L)',
        name: 'Desai Family (Pref)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 15000,
        ledgerSource: 'member',
      },
      {
        id: 'm513a-p4',
        role: 'Series A Pref (5% · ₹5L)',
        name: 'Apex Trustee (Pref)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 5000,
        ledgerSource: 'member',
      },
      {
        id: 'm513a-p5',
        role: 'Series A Pref (15% · ₹15L · Dissenter)',
        name: 'Apex Merchant Bank Mezzanine (Pref)',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 15000,
        ledgerSource: 'member',
        objection: {
          text: 'We hold 15% of Series A Preference Shares and dissent! Record our dissent explicitly because ≥10% dissenters may apply to NCLT within 21 days under Sec. 48(2) to cancel this variation!',
          legalPoint: 'Sec. 48(2) 10% dissenters’ NCLT right (21 days)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 48(2)',
          csAdvice:
            'Sustain recording the dissent. Although 85% passes the Special Resolution (≥75%), Apex Merchant Bank’s 15% exceeds the 10% threshold giving them 21 days to petition the NCLT to cancel the variation.',
        },
      },
      {
        id: 'm513a-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'S. Krishnan, FCA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Shouldn’t we also confirm under Sec. 48(1) proviso whether any OTHER class (e.g., Equity holders’ dividend waterfall) is affected by this variation?',
          legalPoint: 'Sec. 48(1) proviso — effect on other classes',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 48(1) Proviso',
          csAdvice:
            'Overrule blocking the vote: reducing Preference dividend actually improves (does NOT adversely affect) Equity holders’ surplus; still document the Sec. 48(1) proviso check in minutes (marked VERIFY).',
        },
      },
    ],
    resolution: {
      title: 'Variation of Series A Preference Dividend Rate (10% → 7% p.a.)',
      type: 'Special',
      text: 'RESOLVED THAT pursuant to Section 48(1) of the Companies Act, 2013, by a Special Resolution passed at a separate Class Meeting of the holders of Series A 10% Cumulative Redeemable Preference Shares, the dividend rate be varied from 10% p.a. to 7% p.a. for FY 2031–33 (85% in favour, 15% dissented — Sec. 48(2) 21-day NCLT window noted).',
    },
    discussionItems: [
      {
        id: 'm513a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Restrict Floor & Voting to Series A Class Only',
        summary: 'Confirm equity-only holders are excluded from quorum and voting u/s 48(1).',
        section: 'Sec. 48(1)',
        raisedBy: 'Kavita Rao (CS)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm513a-d2',
        itemNumber: 'Item 2',
        kind: 'Special',
        title: 'Vary Series A Dividend (10% → 7% p.a.)',
        summary: 'Special Resolution passed by 85% of Series A issued value (4 support : 1 object).',
        section: 'Sec. 48(1)(b)',
        raisedBy: 'Meridian Capital (Pref)',
        resolutionType: 'Special',
      },
      {
        id: 'm513a-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Record 15% Dissent & Sec. 48(2) NCLT Window',
        summary: 'Apex Merchant Bank Mezzanine (15% ≥ 10%) may apply to NCLT within 21 days to cancel variation.',
        section: 'Sec. 48(2)',
        raisedBy: 'Apex Merchant Bank Mezzanine (Pref)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm513a-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Sec. 48(1) Proviso — Impact on Other Classes',
        summary: 'Verify no adverse effect on Equity class (VERIFY current proviso wording).',
        section: 'Sec. 48(1) Proviso',
        raisedBy: 'S. Krishnan, FCA',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Separate Class Meeting quorum met — 5 Series A Preference Shareholders present (representing 100% of ₹1 Cr Series A class).',
      citation: 'Sec. 48(1) · SS-2',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m513a-class',
      adjournmentOptions: [
        {
          id: 'adj-m513a-class',
          label: 'Separate Series A Class Meeting (equity excluded).',
          isCorrect: true,
          feedback: 'Correct — Sec. 48(1) demands a separate meeting restricted to the affected class.',
        },
        {
          id: 'adj-m513a-gm',
          label: 'Merge into GM with Equity voting.',
          isCorrect: false,
          feedback: 'Incorrect — Equity holders cannot vote to vary Preference Shareholders’ class rights.',
        },
        {
          id: 'adj-m513a-board',
          label: 'Pass the dividend cut by a simple Board resolution without consulting Series A.',
          isCorrect: false,
          feedback: 'Incorrect — Board cannot unilaterally vary shareholder class rights.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll', 'show_of_hands', 'e_voting', 'postal_ballot'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'At the separate Series A Class Meeting, 85% of issued class value (4 support vs 1 object) passed the Special Resolution (≥75%). Variation approved (`variationApproved: true`), subject to 15% dissenters’ 21-day NCLT right u/s 48(2).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm513a-min-cls',
          label: 'Separate Series A Class Meeting (equity excluded)',
          keywords: ['class meeting', 'series a', 'preference', '48'],
          weight: 5,
          hint: 'Specify that this was a separate Class Meeting restricted to Series A Preference holders.',
        },
        {
          id: 'm513a-min-var',
          label: 'Dividend variation (10% → 7%)',
          keywords: ['10%', '7%', 'dividend'],
          weight: 5,
          hint: 'Record the variation of cumulative dividend from 10% to 7%.',
        },
        {
          id: 'm513a-min-85',
          label: '85% Special Resolution passed',
          keywords: ['85', 'special', 'passed'],
          weight: 5,
          hint: 'Confirm Special Resolution passed with 85% (≥75%) of Series A value.',
        },
        {
          id: 'm513a-min-15',
          label: '15% dissent & 21-day NCLT right u/s 48(2)',
          keywords: ['15', 'nclt', '21', 'dissent'],
          weight: 5,
          hint: 'Log Apex Merchant Bank’s 15% dissent and the 21-day NCLT cancellation window u/s 48(2).',
        },
      ],
      modelMinutes:
        'Minutes of the Separate Class Meeting of holders of 10% Cumulative Redeemable Preference Shares (Series A, ₹1 Cr) held on 14 February 2031 at 11:00 AM IST in Ahmedabad. Equity-only shareholders were excluded u/s 48(1). All 5 Series A holders (100% value) were present. On poll, the Special Resolution varying the dividend rate from 10% to 7% p.a. was declared PASSED with 85% of issued class value in favour (`variationApproved: true`). Dissent of Apex Merchant Bank Mezzanine Bloc (15% ≥ 10%) was recorded alongside the 21-day NCLT cancellation application window u/s 48(2).',
    },
    citations: ['Sec. 48(1)–(2)', 'Rule 48 (VERIFY)', 'Sec. 114(2)'],
    consequences: {
      passNote: 'Class Meeting saved (`type: Class_Meeting`, `classId: SERIES_A_PREF_10PCT`, `variationApproved: true`).',
      failNote: 'Mixing equity holders into a preference class meeting violates Sec. 48(1).',
    },
  },

  // ==========================================================
  // M5.13-B: WRITTEN CONSENT ROUTE — 68% < 75% (INVALID)
  // ==========================================================
  {
    id: 'm513-class-written-consent',
    moduleCode: 'M5.13',
    code: 'M5.13-B',
    title: 'Written Consent Route — 68% vs. 3/4 Value Required',
    subtitle: 'Sec. 48(1) Proviso · Test whether written consent from Series B holders meets the 75% value bar',
    meetingTypeId: 'class_meeting',
    meetingKindLabel: 'Class_Meeting',
    eventDate: '2031-03-08',
    meetingTime: '02:30 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 (Written Consent Verification)',
    calledBy: 'Company Secretary — Written Consent Audit (Sec. 48(1) Proviso)',
    chairmanName: 'Ravi Mehta',
    classMeetingAudit: {
      classId: 'SERIES_B_PREF_8PCT',
      className: '8% Optionally Convertible Preference Shares (Series B)',
      route: 'written_consent',
      totalClassValueInr: 10000000,
      proposedVariation: 'Remove optional conversion right into Equity Shares.',
      expectedApproved: false,
      holders: [
        { name: 'Horizon PE Partners (Pref B)', valueInr: 3800000, pct: 38, consented: true },
        { name: 'Western Seed Trust (Pref B)', valueInr: 3000000, pct: 30, consented: true },
        { name: 'Minority Pref Bloc A (Pref B)', valueInr: 2000000, pct: 20, consented: false },
        { name: 'Minority Pref Bloc B (Pref B)', valueInr: 1200000, pct: 12, consented: false },
      ],
      dissentThresholdNote:
        'Only 68% in value signed written consent — BELOW the required 3/4 (75%) threshold under Sec. 48(1)! Written consent is INVALID (`variationApproved: false`).',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Written Consent Verification — Only 68% of Series B Holders Signed!',
      date: '2031-03-08',
      body: [
        'Instead of holding a Class Meeting, promoters circulated a **written consent form** to vary **Series B 8% OCPS** (remove optional equity conversion right).',
        'Two investors signed totaling **₹68 Lakh out of ₹1 Crore (68.0% in value)** — claiming *"simple majority in writing is enough!"*',
        'Flag the invalid notice, restrict the room to **Series B Preference holders**, audit the exact value percentages in Stage 5, and rule the written consent **INVALID / FAILED (`variationApproved: false`)** because **68% < 75% (3/4 in value)**.',
      ],
      keyObjective:
        'Reject the 68% written-consent claim against Sec. 48(1)’s **≥ 3/4 (75%) in value** requirement, rule on 3 objections, and record `type: Class_Meeting, classId: SERIES_B_PREF_8PCT, variationApproved: false`.',
    },
    notice: {
      noticeDate: '2031-02-15',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm513b-l1',
          label: 'Class Identity & Proposed Variation',
          text: 'WRITTEN CONSENT AUDIT — SERIES B 8% OCPS (₹1,00,00,000 issued value). Proposed variation: eliminate optional conversion right into equity.',
          isDefective: false,
        },
        {
          id: 'm513b-l2',
          label: 'Written Consent Threshold Claim (Trap)',
          text: '“Written consents signed by holders representing 68% (₹68 Lakh of ₹1 Crore) of Series B Preference Shares satisfy Sec. 48(1) because >50% majority is sufficient in writing.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Sec. 48(1) strictly requires written consent of holders of NOT LESS THAN 3/4 (75% = ₹75 Lakh) of issued shares of that class! 68% falls 7% (₹7 Lakh) short — INVALID.',
          citation: 'Sec. 48(1) · Rule 48 (VERIFY)',
        },
        {
          id: 'm513b-l3',
          label: 'Non-Consenting Holders',
          text: 'Minority Pref Bloc A (₹20L, 20%) refused; Minority Pref Bloc B (₹12L, 12%) did not respond.',
          isDefective: false,
        },
        {
          id: 'm513b-l4',
          label: 'Threshold Reference (Listed / All-Co Note)',
          text: 'Verify Sec. 48(1) proviso & Rule 48 wording for current written-consent scope (marked VERIFY).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm513b-chair',
        role: 'Meeting Chairman (Non-Voting)',
        name: 'Ravi Mehta (Chair)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm513b-cs',
        role: 'Company Secretary (Recorder)',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Written consent stands at ₹68L / ₹100L = 68.0% — short by ₹7L (7%) of the mandatory 3/4 (75%) threshold under Sec. 48(1)! We cannot record this variation as approved.',
          legalPoint: '3/4 (75%) written consent threshold u/s 48(1)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 48(1)',
          csAdvice:
            'Sustain the CS. 68% in value fails the 3/4 (75%) statutory requirement for written consent.',
        },
      },
      {
        id: 'm513b-h1',
        role: 'Series B Pref (38% · ₹38L · Signed)',
        name: 'Horizon PE (Pref B)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 38000,
        ledgerSource: 'member',
      },
      {
        id: 'm513b-h2',
        role: 'Series B Pref (30% · ₹30L · Signed)',
        name: 'Western Seed (Pref B)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 30000,
        ledgerSource: 'member',
      },
      {
        id: 'm513b-h3',
        role: 'Series B Pref (20% · ₹20L · Refused)',
        name: 'Minority Bloc A (Pref B)',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 20000,
        ledgerSource: 'member',
        objection: {
          text: 'We refused to sign! Count by value (₹68L / ₹100L = 68%), NOT by headcount of letters, and verify we have NOT hit 75%!',
          legalPoint: 'Value-based computation (not headcount)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 48(1)',
          csAdvice:
            'Sustain! Sec. 48(1) counts **3/4 of issued shares of that class (in value)** — ₹68L is below ₹75L.',
        },
      },
      {
        id: 'm513b-h4',
        role: 'Series B Pref (12% · ₹12L · Unsigned)',
        name: 'Minority Bloc B (Pref B)',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 12000,
        ledgerSource: 'member',
      },
      {
        id: 'm513b-cfo',
        role: 'CFO (Observer)',
        name: 'Vikram Deshmukh',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Can we treat silence from Minority Bloc B (12%) as deemed written consent so 68% + 12% = 80%?',
          legalPoint: 'Silence is NOT deemed written consent',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 48(1)',
          csAdvice:
            'Overrule the CFO! Written consent requires affirmative signed consent in writing — silence cannot be counted as consent.',
        },
      },
    ],
    resolution: {
      title: 'Removal of Series B Conversion Right — Written Consent INVALID (68%)',
      type: 'Special',
      text: 'RECORD NOTE: Proposed variation removing optional conversion right of Series B 8% OCPS received affirmative written consent of only 68% in value (₹68L of ₹1Cr) — BELOW the mandatory 3/4 (75% = ₹75L) required under Sec. 48(1). Variation NOT APPROVED (`variationApproved: false`).',
    },
    discussionItems: [
      {
        id: 'm513b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute Written Consent by Issued Share Value',
        summary: '₹38L (Horizon) + ₹30L (Western) = ₹68L / ₹100L = 68.0% (short by ₹7L).',
        section: 'Sec. 48(1)',
        raisedBy: 'Minority Bloc A (Pref B)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm513b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Reject Deemed Consent for Silent Holders (12%)',
        summary: 'Silence from Minority Bloc B cannot be added to written consent.',
        section: 'Sec. 48(1)',
        raisedBy: 'Vikram Deshmukh (CFO)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm513b-d3',
        itemNumber: 'Item 3',
        kind: 'Special',
        title: 'Rule Proposed Variation INVALID / FAILED',
        summary: 'Written consent below 3/4 (75%) bar → `variationApproved: false`.',
        section: 'Sec. 48(1) Proviso',
        raisedBy: 'Kavita Rao (CS)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm513b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Rule 48 & Sec. 48(1) Proviso Check (VERIFY)',
        summary: 'Confirm current wording & scope for written consent route.',
        section: 'Rule 48 (VERIFY)',
        raisedBy: 'Ravi Mehta (Chair)',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Series B class verification session — all 4 Series B Preference Shareholders represented (100% of ₹1 Cr class).',
      citation: 'Sec. 48(1) Proviso',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m513b-invalid',
      adjournmentOptions: [
        {
          id: 'adj-m513b-invalid',
          label: '68% written consent INVALID (< 3/4 = 75%).',
          isCorrect: true,
          feedback: 'Correct — short by ₹7L (7%) of the mandatory 3/4 value threshold.',
        },
        {
          id: 'adj-m513b-silence',
          label: 'Count silent Minority Bloc B (12%) as deemed consent to reach 80%.',
          isCorrect: false,
          feedback: 'Incorrect — written consent must be affirmatively signed.',
        },
        {
          id: 'adj-m513b-50',
          label: 'Accept 68% as simple majority.',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 48(1) requires ≥ 3/4 (75%) in value.',
        },
      ],
    },
    voting: {
      expectedMode: 'postal_ballot',
      allowedModes: ['postal_ballot', 'poll', 'show_of_hands', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'failed',
      explanation:
        'Only 68% in value signed written consent (₹68L / ₹100L) vs. 75% (₹75L) required under Sec. 48(1). Variation NOT APPROVED (`variationApproved: false`).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm513b-min-cls',
          label: 'Series B class written consent audit',
          keywords: ['series b', 'written consent', '48'],
          weight: 5,
          hint: 'Reference the Series B written consent verification under Sec. 48(1).',
        },
        {
          id: 'm513b-min-68',
          label: '68% (₹68L) vs 75% (₹75L / 3/4) required',
          keywords: ['68', '75', '3/4', 'short'],
          weight: 5,
          hint: 'Show 68% (₹68L) falls below the 3/4 (75% = ₹75L) requirement.',
        },
        {
          id: 'm513b-min-sil',
          label: 'Silence of 12% NOT deemed consent',
          keywords: ['silence', '12', 'deemed'],
          weight: 5,
          hint: 'Confirm silent holders (12%) cannot be treated as consenting.',
        },
        {
          id: 'm513b-min-fail',
          label: 'Variation NOT APPROVED / FAILED',
          keywords: ['failed', 'invalid', 'not approved'],
          weight: 5,
          hint: 'Record the variation as FAILED / NOT APPROVED (`variationApproved: false`).',
        },
      ],
      modelMinutes:
        'Minutes of the Series B 8% OCPS Written Consent Audit held on 08 March 2031 at 2:30 PM IST in Ahmedabad. Issued class value: ₹1,00,00,000. Affirmative written consents received totaled ₹68,00,000 (68.0%: Horizon PE ₹38L + Western Seed ₹30L), falling ₹7,00,000 short of the mandatory 3/4 (75% = ₹75L) required under Sec. 48(1). The CFO’s proposal to treat silent Minority Bloc B (12%) as deemed consent was overruled. Result: FAILED / NOT APPROVED (`variationApproved: false`).',
    },
    citations: ['Sec. 48(1) Proviso', 'Rule 48 (VERIFY)'],
    consequences: {
      passNote: 'Invalid 68% written consent recorded (`type: Class_Meeting`, `classId: SERIES_B_PREF_8PCT`, `variationApproved: false`).',
      failNote: 'Approving a class variation on 68% written consent breaches Sec. 48(1).',
    },
  },
];
