import type {
  CompanyLedger,
  MeetingScenario,
  ShadowAttendee,
} from '../../types/corp/companyLedger';

/**
 * 7 playable scenarios for Aarav Technologies Private Limited (post-Dept 3 ledger:
 * ₹5L paid-up equity, 15 members, 3 active directors, ₹2 Cr free reserves,
 * secured NCDs from Dept 3, active bank charge from Dept 3).
 *
 * Notice checks contain deliberate defects in several scenarios AND clean notices in others
 * to prevent blind clicking at the 7/10 difficulty standard.
 */
export const MEETING_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // SCENARIO 1: BOARD MEETING — FINANCIAL STATEMENTS (Sec 179(3)(g))
  // ==========================================================
  {
    id: 'mtg-s1-board-fs',
    code: 'M1',
    title: 'Board Meeting — Financial Statements & RPT',
    subtitle: 'Sec. 173, 174, 179(3)(g) & 184 · Notice defect + interested director recusal',
    meetingTypeId: 'board_meeting',
    meetingKindLabel: 'Board Meeting',
    eventDate: '2027-11-08',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'Ravi Mehta',
      fromTitle: 'Promoter & Chairman',
      subject: 'Urgent Board Meeting to approve FY 2026-27 Financials & Cloud Vendor Renewal',
      date: '2027-11-05',
      body: [
        'We need the Board to approve the financial statements under Sec. 179(3)(g) and renew the hosting agreement with Mehta Digital Ventures LLP (where Siddharth holds an indirect interest and I am a 15% designated partner).',
        'I circulated the notice this morning (05 Nov) for the meeting on 08 Nov so we beat the bank review deadline.',
        'Please run the Board table, check the notice and quorum, rule on any objections raised around the table, and record proper minutes.',
      ],
      keyObjective:
        'Flag the short-notice defect under Sec. 173(3), handle both the short-notice objection and the interested-director recusal under Sec. 184, verify active charge-holder consent covenants, and log compliant minutes.',
    },
    notice: {
      noticeDate: '2027-11-05',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's1-l1',
          label: 'Heading',
          text: 'NOTICE OF THE 4TH BOARD MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED (CIN: U72900MH2021PTC0DEMO)',
          isDefective: false,
        },
        {
          id: 's1-l2',
          label: 'Date of Notice & Meeting',
          text: 'Notice dated: 05 Nov 2027 · Meeting scheduled for: 08 Nov 2027 at 11:00 AM IST (3 days’ notice). No shorter-notice consent or Independent Director ratification note enclosed.',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Sec. 173(3) mandates at least 7 days’ notice in writing. Shorter notice is permitted only if at least one Independent Director is present (or decisions are circulated and ratified by ≥1 ID).',
          citation: 'Sec. 173(3) & Proviso · SS-1 Para 1.3.7',
        },
        {
          id: 's1-l3',
          label: 'Venue',
          text: 'Registered Office: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad, Gujarat 380009.',
          isDefective: false,
        },
        {
          id: 's1-l4',
          label: 'Agenda Item 1',
          text: 'To consider and approve the audited Financial Statements for the financial year and Board’s Report (Sec. 179(3)(g) & Sec. 134).',
          isDefective: false,
        },
        {
          id: 's1-l5',
          label: 'Quorum Statement',
          text: 'Quorum required: Any 1 director present shall constitute valid quorum for Board approval of financial statements.',
          isDefective: true,
          defectType: 'wrong_quorum',
          defectExplanation:
            'Sec. 174(1) sets Board quorum at 1/3rd of total strength OR 2 directors, whichever is higher. One director can never form valid Board quorum.',
          citation: 'Sec. 174(1) · SS-1 Para 3.1',
        },
        {
          id: 's1-l6',
          label: 'Agenda Item 2',
          text: 'To take note of disclosures of interest under Sec. 184(1) (Form MBP-1) and consider renewal of vendor agreement with Mehta Digital Ventures LLP.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-s1-chair',
        role: 'Chairman',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        isInterested: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'att-s1-md',
        role: 'Managing Director',
        name: 'Ananya Deshmukh',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'This meeting was called on only 3 days’ notice without shorter-notice consent. Under Sec. 173(3), Board meetings require 7 days’ notice!',
          legalPoint: 'Sec. 173(3) mandates 7 days’ notice; Aarav has no Independent Director present to validate shorter notice.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(3) & Proviso · SS-1 Para 1.3.11',
          csAdvice:
            'Short notice is defective here. Even under the proviso, shorter notice needs at least one Independent Director present or subsequent ratification by an ID. You should sustain the objection and note the defect / adjourn or re-issue valid 7-day notice.',
        },
      },
      {
        id: 'att-s1-dir',
        role: 'Director (Interested)',
        name: 'Siddharth Rao',
        silhouette: 'independent_director',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I am an interested director in the Mehta Digital Ventures contract under Sec. 184 — I must disclose my interest and not vote on this item.',
          legalPoint: 'Sec. 184(2) bars an interested director from participating/voting in the interested contract item (note Pvt Ltd notification 5 Jun 2015 permits participation only after prior MBP-1 disclosure, though recusal from voting remains best governance).',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 184(2) · MCA Pvt Ltd Notification (5 Jun 2015)',
          csAdvice:
            'Sustain the recusal. Recording Siddharth’s disclosure under Sec. 184(2) and excluding him from voting protects the validity of the RPT item. For Pvt Ltd companies, participation after disclosure is permitted by notification, but recusal from voting is clean governance.',
        },
      },
      {
        id: 'att-s1-cfo',
        role: 'CFO (Presenter)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-s1-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-s1-bank',
        role: 'Charge Holder Observer',
        name: 'Deccan Commercial Bank / Sahyadri Commercial Bank Covenant Desk',
        silhouette: 'creditor',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'charge_holder',
      },
    ],
    resolution: {
      title: 'Approval of Financial Statements & RPT Renewal',
      type: 'Board',
      text: 'RESOLVED THAT the financial statements for the year ended 31 March 2027 be approved pursuant to Sec. 179(3)(g), subject to compliance with Sec. 173(3) notice period and recording of Sec. 184(2) disclosures.',
    },
    quorumRule: {
      kind: 'board',
      description: 'Higher of 1/3rd of total active directors (rounded up) or 2 directors (Sec. 174(1)). Non-directors (CFO, CS, observers) do not count.',
      citation: 'Sec. 174(1) & (3)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-bm-next-week',
      adjournmentOptions: [
        {
          id: 'adj-bm-next-week',
          label: 'Same day next week, same time/place (next working day if national holiday).',
          isCorrect: true,
          feedback: 'Correct under Sec. 174(4): automatic adjournment for want of Board quorum moves to the same day next week, same time and place.',
        },
        {
          id: 'adj-bm-30min',
          label: 'Proceed with 1 director after 30 minutes and ratify at AGM.',
          isCorrect: false,
          feedback: 'Incorrect — 1 director can never form valid Board quorum.',
        },
        {
          id: 'adj-bm-cancel',
          label: 'Permanently cancel the Board Meeting with no further obligation to reconvene this quarter.',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 174(4) prescribes adjournment, and Sec. 173 requires 4 Board Meetings per year.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'board',
      expectedResult: 'adjourned',
      explanation:
        'Because notice was only 3 days (Sec. 173(3) defect with no ID ratification) AND an interested director recused from the RPT item, the prudent statutory declaration is to adjourn / re-convene on valid 7-day notice before approving the financials.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm1-dtv',
          label: 'Date, Time & Venue',
          keywords: ['08 nov', '2027', '11:00', 'ahmedabad', 'riverfront'],
          weight: 4,
          hint: 'State meeting date (08 Nov 2027), time (11:00 AM), and registered office venue.',
        },
        {
          id: 'm1-att',
          label: 'Attendance & Quorum',
          keywords: ['ravi mehta', 'ananya', 'siddharth', 'quorum'],
          weight: 4,
          hint: 'Record present directors and note quorum status under Sec. 174.',
        },
        {
          id: 'm1-res',
          label: 'Resolution / Agenda Subject',
          keywords: ['financial statements', '179', 'mehta digital'],
          weight: 4,
          hint: 'Capture the financial statements (Sec. 179(3)(g)) and RPT agenda item.',
        },
        {
          id: 'm1-dissent',
          label: 'Objections & Sec. 184 Recusal',
          keywords: ['173', 'short notice', '184', 'recus', 'disclos'],
          weight: 4,
          hint: 'Note both the 3-day short-notice objection (Sec. 173(3)) and Siddharth Rao’s Sec. 184 disclosure/recusal.',
        },
        {
          id: 'm1-out',
          label: 'Decision / Adjournment Outcome',
          keywords: ['adjourn', 'next week', '7 day', 'notice'],
          weight: 4,
          hint: 'Record adjournment pending valid 7-day notice (Sec. 173(3) / Sec. 174(4)).',
        },
      ],
      modelMinutes:
        'Minutes of the 4th Board Meeting of Aarav Technologies Private Limited held on 08 Nov 2027 at 11:00 AM IST at 402, Riverfront Commerce Tower, Ahmedabad 380009. Present: Ravi Mehta (Chairman), Ananya Deshmukh (MD), Siddharth Rao (Director). In attendance: Nikhil Verma (CFO), Meera Nair (CS). Quorum under Sec. 174(1) was noted. Ms. Ananya Deshmukh objected that notice dated 05 Nov 2027 gave only 3 days instead of 7 days under Sec. 173(3) without shorter-notice ID ratification. Mr. Siddharth Rao disclosed his interest under Sec. 184(2) regarding the Mehta Digital Ventures LLP renewal and recused from voting. Active bank charge covenant consent was also flagged for verification. Decision: Meeting adjourned pending issue of fresh 7-day notice under Sec. 173(3) / SS-1 (same day next week, same time and place) for formal approval of Financial Statements (Sec. 179(3)(g)).',
    },
    citations: ['Sec. 173(3)', 'Sec. 174(1) & (4)', 'Sec. 179(3)(g)', 'Sec. 184(2)', 'ICSI SS-1'],
    consequences: {
      passNote: 'Board meeting defects caught early; clean adjournment recorded and Dept 3 charge-holder covenant flagged.',
      failNote: 'Short-notice or interested-director compliance flag logged on the Company Ledger.',
    },
  },

  // ==========================================================
  // SCENARIO 2: AGM — ORDINARY BUSINESS (Sec 96, 103, 109, 146)
  // ==========================================================
  {
    id: 'mtg-s2-agm',
    code: 'M2',
    title: 'Annual General Meeting — Ordinary Business',
    subtitle: 'Sec. 96, 102, 103, 109 & 146 · Poll demand + absent auditor',
    meetingTypeId: 'agm',
    meetingKindLabel: 'AGM',
    eventDate: '2027-09-29',
    meetingTime: '03:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'Nikhil Verma',
      fromTitle: 'Chief Financial Officer',
      subject: '1st AGM Notice Review, Auditor Absence & Shareholder Poll Demand',
      date: '2027-09-05',
      body: [
        'We scheduled the AGM on 29 Sep 2027 (within 6 months of FY end) with ordinary business — adoption of financials, director retirement by rotation, and auditor ratification.',
        'At the last minute, the promoter also slipped in a special business item (increasing borrowing limits under Sec. 180(1)(c)), and the statutory auditor emailed that they cannot attend today without seeking company exemption.',
        'Prepare to check the notice for a Sec. 102 defect, handle the auditor absence under Sec. 146, and administer a valid poll demand under Sec. 109.',
      ],
      keyObjective:
        'Catch the missing explanatory statement under Sec. 102, sustain the eligible poll demand under Sec. 109, enforce Sec. 146 auditor attendance rules, and conduct voting by Poll.',
    },
    notice: {
      noticeDate: '2027-09-05',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's2-l1',
          label: 'Heading',
          text: 'NOTICE OF THE 1ST ANNUAL GENERAL MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED',
          isDefective: false,
        },
        {
          id: 's2-l2',
          label: 'Notice Period',
          text: 'Notice dated 05 Sep 2027 for AGM on 29 Sep 2027 at 03:00 PM IST (23 clear days).',
          isDefective: false,
        },
        {
          id: 's2-l3',
          label: 'Ordinary Business',
          text: 'Items 1–3: (1) Adopt Financial Statements, (2) Re-appoint Director retiring by rotation, (3) Note Auditor appointment (Desai & Kulkarni CA).',
          isDefective: false,
        },
        {
          id: 's2-l4',
          label: 'Special Business',
          text: 'Item 4 (Special Business): Approve enhancement of borrowing ceiling u/s 180(1)(c). Note: No explanatory statement annexed.',
          isDefective: true,
          defectType: 'missing_explanatory_statement',
          defectExplanation:
            'Under Sec. 102(1), every item of Special Business transacted at a general meeting MUST be accompanied by an Explanatory Statement disclosing material facts and director/KMP interest.',
          citation: 'Sec. 102(1) · SS-2 Para 1.2.5',
        },
        {
          id: 's2-l5',
          label: 'Venue',
          text: 'Registered Office: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad, Gujarat 380009 (during business hours, not a National Holiday).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-s2-chair',
        role: 'Chairman',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 2200,
        paidUpValue: 220000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s2-ananya',
        role: 'Member / MD',
        name: 'Ananya Deshmukh',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1100,
        paidUpValue: 110000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s2-sh',
        role: 'Shareholder (20% Bloc)',
        name: 'Meera & Karan Bloc (1,000 shares)',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1000,
        paidUpValue: 100000,
        ledgerSource: 'member',
        objection: {
          text: 'I hold over 1/10th of the total voting power (20% — 1,000 of 5,000 shares). I formally demand a Poll under Sec. 109!',
          legalPoint: 'Sec. 109(1)(a) allows members present holding ≥ 1/10th of total voting power OR shares with aggregate paid-up value ≥ ₹5 lakh to demand a poll.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 109(1)(a) · SS-2 Para 9',
          csAdvice:
            'Sustain the demand! Under Sec. 109(1)(a), holding ≥ 10% voting power entitles the shareholder bloc to demand a poll. Voting MUST switch from Show of Hands to Poll.',
        },
      },
      {
        id: 'att-s2-aud',
        role: 'Statutory Auditor (Absent)',
        name: 'Desai & Kulkarni CA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Point of order: The Statutory Auditor is absent today with NO prior exemption granted by the company — contravening Sec. 146!',
          legalPoint: 'Under Sec. 146, the auditor MUST attend every general meeting (personally or via qualified authorized representative) unless exempted by the company.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 146 · SS-2 Para 4.2',
          csAdvice:
            'Sustain the procedural point. Under Sec. 146, the auditor is obligated to attend general meetings unless expressly exempted by the company. Record the absence and exemption status in minutes.',
        },
      },
      {
        id: 'att-s2-cfo',
        role: 'CFO (Presenter)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-s2-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Adoption of Audited Financial Statements (Ordinary Business)',
      type: 'Ordinary',
      text: 'RESOLVED THAT the Audited Financial Statements of the Company for the financial year ended 31 March 2027 together with the Reports of the Board of Directors and Auditors thereon be and are hereby received, considered and adopted.',
    },
    quorumRule: {
      kind: 'gm',
      description: 'Sec. 103(1)(b): For a Private Limited company, 2 members personally present constitute quorum (unless AOA specifies higher).',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-gm-next-week',
      adjournmentOptions: [
        {
          id: 'adj-gm-next-week',
          label: 'Same day next week, same time/place (3 days’ notice if rescheduled by Board).',
          isCorrect: true,
          feedback: 'Correct under Sec. 103(2): adjourned GM moves to the same day next week, same time and place.',
        },
        {
          id: 'adj-gm-cancel',
          label: 'Cancel the AGM permanently because private companies are exempt from reconvening AGMs.',
          isCorrect: false,
          feedback: 'Incorrect — only a Requisitionists’ EGM stands cancelled for want of quorum, NOT an AGM.',
        },
        {
          id: 'adj-gm-1member',
          label: 'Continue immediately with 1 shareholder plus 1 valid proxy.',
          isCorrect: false,
          feedback: 'Incorrect — proxies do not count toward quorum under Sec. 103.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Because an eligible bloc holding 20% voting power demanded a Poll under Sec. 109(1)(a), voting MUST be conducted by Poll. Ordinary resolution passes by simple majority of votes cast.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm2-dtv',
          label: 'Date, Time & Venue',
          keywords: ['29 sep', '2027', '03:00', 'ahmedabad', 'riverfront'],
          weight: 4,
          hint: 'Include 29 Sep 2027, 03:00 PM IST, Ahmedabad registered office.',
        },
        {
          id: 'm2-att',
          label: 'Members Present & Quorum',
          keywords: ['quorum', '103', 'ravi mehta', 'ananya'],
          weight: 4,
          hint: 'Record personally present members meeting Sec. 103 quorum.',
        },
        {
          id: 'm2-res',
          label: 'Ordinary Business Resolution',
          keywords: ['financial statements', 'adopted', 'ordinary'],
          weight: 4,
          hint: 'State adoption of Financial Statements (and deferral of Item 4 missing Sec. 102 explanatory statement).',
        },
        {
          id: 'm2-vote',
          label: 'Poll Demand & Result',
          keywords: ['poll', '109', 'passed', 'majority'],
          weight: 4,
          hint: 'Record the Sec. 109 poll demand and final voting result.',
        },
        {
          id: 'm2-aud',
          label: 'Auditor Absence / Sec. 102 Note',
          keywords: ['auditor', '146', '102', 'explanatory'],
          weight: 4,
          hint: 'Record auditor absence (Sec. 146) and missing explanatory statement objection (Sec. 102).',
        },
      ],
      modelMinutes:
        'Minutes of the 1st Annual General Meeting of Aarav Technologies Private Limited held on 29 Sep 2027 at 03:00 PM IST at 402, Riverfront Commerce Tower, Ahmedabad 380009. Quorum of 2+ members personally present under Sec. 103(1)(b) was verified (Ravi Mehta, Ananya Deshmukh, and Meera & Karan bloc). Auditor Desai & Kulkarni CA was noted absent without prior company exemption (Sec. 146). Item 4 (Special Business) was flagged for missing Explanatory Statement under Sec. 102(1) and deferred. On Item 1 (Adoption of Financial Statements — Ordinary Resolution), eligible members holding 20% voting power demanded a Poll under Sec. 109(1)(a). Voting proceeded by Poll: Resolution PASSED by requisite simple majority.',
    },
    citations: ['Sec. 96', 'Sec. 102(1)', 'Sec. 103(1)(b)', 'Sec. 109(1)(a)', 'Sec. 146', 'ICSI SS-2'],
    consequences: {
      passNote: 'AGM concluded validly via Poll; Sec. 102 & Sec. 146 defects duly minuted.',
      failNote: 'Compliance flag raised for improper AGM procedure / voting mode.',
    },
  },

  // ==========================================================
  // SCENARIO 3: REQUISITIONISTS' EGM (Sec 100(4))
  // ==========================================================
  {
    id: 'mtg-s3-req-egm',
    code: 'M3',
    title: "Requisitionists' EGM",
    subtitle: 'Sec. 100(2) & 100(4) · 8% headcount vs 1/10 paid-up capital trap',
    meetingTypeId: 'egm_requisitionists',
    meetingKindLabel: 'Requisitionists EGM',
    eventDate: '2027-12-10',
    meetingTime: '02:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'Karan Shah',
      fromTitle: 'Requisitionist Shareholder',
      subject: 'Requisitionists’ EGM called under Sec. 100(4) after Board inaction',
      date: '2027-11-16',
      body: [
        'On 20 Oct 2027, shareholders holding 18% of Aarav’s paid-up voting capital (2 members out of 15) deposited a valid requisition for an EGM to seek removal of a non-performing executive agreement.',
        'The Board failed to proceed within 21 days (by 10 Nov 2027), so requisitionists are convening the EGM directly on 10 Dec 2027 (within 3 months of deposit) under Sec. 100(4).',
        'Expect pushback from management claiming “8% of member headcount is too low” and that “only the Board can issue notice”.',
      ],
      keyObjective:
        'Validate the requisitionists’ statutory right under Sec. 100(4), spot the clean-vs-defective venue/notice check, and overrule both invalid management objections.',
    },
    notice: {
      noticeDate: '2027-11-16',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's3-l1',
          label: 'Heading',
          text: 'NOTICE OF EXTRAORDINARY GENERAL MEETING CONVENED BY REQUISITIONISTS U/S 100(4)',
          isDefective: false,
        },
        {
          id: 's3-l2',
          label: 'Notice Period',
          text: 'Notice dated 16 Nov 2027 for EGM on 10 Dec 2027 (23 clear days; within 3 months of requisition deposit on 20 Oct 2027).',
          isDefective: false,
        },
        {
          id: 's3-l3',
          label: 'Venue',
          text: 'Venue: Private Resort Banquet Hall, Mount Abu, Rajasthan (outside registered office city of Ahmedabad).',
          isDefective: true,
          defectType: 'wrong_venue',
          defectExplanation:
            'Under Rule 17(2) of the Companies (Management and Administration) Rules, 2014, a requisitionists’ EGM must be held at the registered office or within the same city/town/village where the registered office is situated (Ahmedabad).',
          citation: 'Rule 17(2) MGT Rules · Sec. 100(4)',
        },
        {
          id: 's3-l4',
          label: 'Business & Explanatory Statement',
          text: 'Explanatory Statement attached setting out reasons for the proposed resolution regarding executive consultancy contract review.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-s3-chair',
        role: 'Elected Chairman',
        name: 'Ananya Deshmukh',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1100,
        paidUpValue: 110000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s3-req',
        role: 'Requisitionist (18% Capital)',
        name: 'Karan Shah & Seed Bloc',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 900,
        paidUpValue: 90000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s3-md',
        role: 'Promoter / Director',
        name: 'Ravi Mehta',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 2200,
        paidUpValue: 220000,
        ledgerSource: 'member',
        objection: {
          text: 'This requisition is invalid! It was signed by only ~8% of total members by headcount — below the 10% threshold!',
          legalPoint: 'Sec. 100(2)(a) requires ≥ 1/10th of PAID-UP SHARE CAPITAL carrying voting rights — NOT 1/10th of member headcount.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 100(2)(a)',
          csAdvice:
            'Overrule the objection! The threshold for a company with share capital is ≥ 1/10th of paid-up voting capital (here requisitionists hold 18%). Member headcount does not apply.',
        },
      },
      {
        id: 'att-s3-obs',
        role: 'Non-Executive Director',
        name: 'Siddharth Rao',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'Only the Board of Directors has legal authority to call an EGM. Requisitionists cannot send notices themselves!',
          legalPoint: 'Sec. 100(4) expressly empowers requisitionists to call and hold the EGM within 3 months when the Board fails to act within 21 days.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 100(4) & (6)',
          csAdvice:
            'Overrule! Because the Board defaulted beyond 21 days, Sec. 100(4) vests the statutory power directly in the requisitionists, and reasonable expenses are recoverable from the company u/s 100(6).',
        },
      },
      {
        id: 'att-s3-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Review & Termination of Non-Core Executive Consultancy Contract',
      type: 'Ordinary',
      text: 'RESOLVED THAT the Company review and terminate the discretionary executive consultancy arrangement pending fresh competitive bidding.',
    },
    quorumRule: {
      kind: 'gm',
      description: 'Sec. 103(1)(b): 2 members personally present. Special proviso: if quorum is absent within 30 minutes at a Requisitionists’ EGM, it stands CANCELLED (not adjourned)!',
      citation: 'Sec. 103(1)(b) & 103(2) Proviso',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-req-cancel',
      adjournmentOptions: [
        {
          id: 'adj-req-cancel',
          label: 'Stands CANCELLED (does NOT adjourn to next week).',
          isCorrect: true,
          feedback: 'Correct! Sec. 103(2) proviso explicitly states a meeting called by requisitionists u/s 100(4) is cancelled if quorum fails within 30 minutes.',
        },
        {
          id: 'adj-req-next-week',
          label: 'Automatically adjourn to the same day next week, same time and place.',
          isCorrect: false,
          feedback: 'Incorrect — that rule applies to Board-called GMs/AGMs, NOT requisitionists’ EGMs u/s 100(4).',
        },
        {
          id: 'adj-req-board',
          label: 'Convert EGM into a regular Board Meeting',
          isCorrect: false,
          feedback: 'Incorrect — a members’ EGM cannot convert into a Board Meeting.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'No eligible poll demand was tabled; default voting by Show of Hands gives 2 in favour (Ananya, Karan bloc) vs 1 against (Ravi) — Ordinary Resolution passed.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm3-dtv',
          label: 'Date, Time & Venue',
          keywords: ['10 dec', '2027', '02:00', 'ahmedabad', 'mount abu'],
          weight: 4,
          hint: 'State date, time, and note the venue compliance issue under Rule 17(2).',
        },
        {
          id: 'm3-att',
          label: 'Attendance & Quorum',
          keywords: ['quorum', '103', 'ananya', 'karan', 'ravi'],
          weight: 4,
          hint: 'List members present meeting Sec. 103 quorum.',
        },
        {
          id: 'm3-res',
          label: 'Resolution Text / Subject',
          keywords: ['consultancy', 'terminate', '100(4)', 'requisition'],
          weight: 4,
          hint: 'Capture the Sec. 100(4) requisitionists’ resolution.',
        },
        {
          id: 'm3-obj',
          label: 'Overruled Objections',
          keywords: ['overrul', 'paid-up', '1/10', 'capital', 'board'],
          weight: 4,
          hint: 'Document overruling the 8%-headcount and Board-only objections with Sec. 100(2)/(4) basis.',
        },
        {
          id: 'm3-vote',
          label: 'Voting Result',
          keywords: ['show of hands', 'passed', 'majority', '2', '1'],
          weight: 4,
          hint: 'Record show of hands count and passed result.',
        },
      ],
      modelMinutes:
        'Minutes of the Requisitionists’ EGM of Aarav Technologies Private Limited held on 10 Dec 2027 at 02:00 PM IST (noting Rule 17(2) objection regarding Mount Abu venue vs Ahmedabad registered office city). Quorum under Sec. 103(1)(b) satisfied with 3 members personally present (Ananya Deshmukh, Karan Shah bloc, Ravi Mehta). Two objections were overruled: (1) Sec. 100(2)(a) threshold is ≥ 1/10th of paid-up voting capital (18% held), not member headcount; (2) Sec. 100(4) empowers requisitionists to call the EGM after 21-day Board default. On Show of Hands (2 FOR, 1 AGAINST), the Ordinary Resolution reviewing/terminating the consultancy contract was PASSED.',
    },
    citations: ['Sec. 100(2)(a)', 'Sec. 100(4) & (6)', 'Sec. 103(2) Proviso', 'Rule 17(2) MGT Rules', 'ICSI SS-2'],
    consequences: {
      passNote: 'Requisitionists’ rights upheld; Rule 17(2) venue caution recorded.',
      failNote: 'Compliance flag logged for misapplying Sec. 100 requisition thresholds.',
    },
  },

  // ==========================================================
  // SCENARIO 4: INDEPENDENT DIRECTORS' MEETING (Schedule IV Clause VII)
  // ==========================================================
  {
    id: 'mtg-s4-id-meeting',
    code: 'M4',
    title: "Independent Directors' Separate Meeting",
    subtitle: 'Schedule IV Clause VII · Clean notice check + ID review mandate',
    meetingTypeId: 'id_meeting',
    meetingKindLabel: 'ID Meeting',
    eventDate: '2028-01-18',
    meetingTime: '04:00 PM IST',
    venue: 'Board Room B, 402 Riverfront Commerce Tower, Ahmedabad 380009',
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Annual Separate Meeting of Independent Directors (Governance Drill)',
      date: '2028-01-08',
      body: [
        'As part of its Series-B readiness charter, Aarav voluntarily inducted two Independent Directors and is holding its first annual separate ID meeting under Schedule IV, Clause VII.',
        'Review the draft notice carefully — do NOT falsely flag compliant lines! Both non-independent directors and management have been excluded as required.',
        'Handle any objections challenging the IDs’ authority to review the Chairperson or hold a management-free meeting.',
      ],
      keyObjective:
        'Verify a clean notice without false positives, confirm management exclusion under Schedule IV Clause VII, and overrule objections challenging IDs’ Chairperson evaluation duty.',
    },
    notice: {
      noticeDate: '2028-01-08',
      hasDeliberateDefect: false,
      lines: [
        {
          id: 's4-l1',
          label: 'Heading',
          text: 'NOTICE OF SEPARATE MEETING OF INDEPENDENT DIRECTORS — SCHEDULE IV, CLAUSE VII (VOLUNTARY GOVERNANCE CHARTER)',
          isDefective: false,
        },
        {
          id: 's4-l2',
          label: 'Notice Period',
          text: 'Notice dated 08 Jan 2028 for meeting on 18 Jan 2028 at 04:00 PM IST (9 clear days’ notice).',
          isDefective: false,
        },
        {
          id: 's4-l3',
          label: 'Attendance Scope',
          text: 'Attendance restricted exclusively to Independent Directors; no non-independent directors or management personnel invited.',
          isDefective: false,
        },
        {
          id: 's4-l4',
          label: 'Agenda',
          text: '1. Review performance of non-IDs & Board as a whole. 2. Review Chairperson performance (considering views of exec/non-exec directors). 3. Assess flow of information from management.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-s4-id1',
        role: 'Lead Independent Director',
        name: 'Dr. Kavita Iyer (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'external',
      },
      {
        id: 'att-s4-id2',
        role: 'Independent Director',
        name: 'Justice Retd. A. K. Shah (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'external',
      },
      {
        id: 'att-s4-chair-obs',
        role: 'Promoter Observer (Excluded)',
        name: 'Ravi Mehta (Note)',
        silhouette: 'silent_observer',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'Independent Directors have no mandate to review the Chairperson’s performance — only shareholders can evaluate the Chairman!',
          legalPoint: 'Schedule IV, Clause VII(b) expressly requires IDs to review the performance of the Chairperson of the company, taking into account the views of executive and non-executive directors.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Schedule IV, Clause VII(b)',
          csAdvice:
            'Overrule! Reviewing the Chairperson’s performance is an explicit statutory duty of Independent Directors under Schedule IV, Clause VII(b).',
        },
      },
      {
        id: 'att-s4-mgmt-obs',
        role: 'Management Observer (Excluded)',
        name: 'CFO / Management Note',
        silhouette: 'silent_observer',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'No non-independent directors or management executives are seated inside, so this meeting lacks quorum!',
          legalPoint: 'Schedule IV, Clause VII specifically mandates holding this meeting WITHOUT the attendance of non-independent directors and members of management.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Schedule IV, Clause VII',
          csAdvice:
            'Overrule! Absence of management and non-IDs is literally the core legal requirement of the separate ID meeting.',
        },
      },
    ],
    resolution: {
      title: 'Adoption of Annual ID Performance Review Observations',
      type: 'Board',
      text: 'RESOLVED THAT the Independent Directors place on record their evaluation of non-independent directors, the Board as a whole, the Chairperson, and management information flow quality for submission to the Board.',
    },
    quorumRule: {
      kind: 'id_meeting',
      description: 'Schedule IV Clause VII: All Independent Directors should strive to be present; NO non-IDs or management allowed.',
      citation: 'Schedule IV, Clause VII',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-id-resched',
      adjournmentOptions: [
        {
          id: 'adj-id-resched',
          label: 'Reschedule within the same FY for maximum ID attendance.',
          isCorrect: true,
          feedback: 'Correct — Schedule IV Clause VII requires at least one separate ID meeting per financial year.',
        },
        {
          id: 'adj-id-invite-md',
          label: 'Invite the Managing Director and CFO to fill the absent ID seats.',
          isCorrect: false,
          feedback: 'Incorrect — non-IDs and management must NOT attend.',
        },
        {
          id: 'adj-id-skip',
          label: 'Merge ID review into the next AGM agenda.',
          isCorrect: false,
          feedback: 'Incorrect — it is a separate ID governance meeting.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Consensus / show of hands among the 2 Independent Directors passes the review observations unanimously.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm4-dtv',
          label: 'Date, Time & Venue',
          keywords: ['18 jan', '2028', '04:00', 'ahmedabad', 'board room'],
          weight: 4,
          hint: 'Record 18 Jan 2028, 04:00 PM IST, Board Room B, Ahmedabad.',
        },
        {
          id: 'm4-att',
          label: 'IDs Present & Management Excluded',
          keywords: ['kavita', 'shah', 'without', 'management', 'independent'],
          weight: 4,
          hint: 'Confirm only IDs attended (no non-IDs/management).',
        },
        {
          id: 'm4-rev',
          label: 'Chairperson & Board Evaluation',
          keywords: ['chairperson', 'non-independent', 'schedule iv', 'vii'],
          weight: 4,
          hint: 'Note Schedule IV Clause VII review of non-IDs, Board, Chairperson, and info flow.',
        },
        {
          id: 'm4-obj',
          label: 'Objections Overruled',
          keywords: ['overrul', 'chairperson', 'mandate'],
          weight: 4,
          hint: 'Record overruling both invalid challenges to ID authority.',
        },
        {
          id: 'm4-out',
          label: 'Result / Observations Recorded',
          keywords: ['passed', 'unanimous', 'record', 'board'],
          weight: 4,
          hint: 'State consensus adoption / transmission of observations to Board.',
        },
      ],
      modelMinutes:
        'Minutes of the Separate Meeting of Independent Directors of Aarav Technologies Private Limited held on 18 Jan 2028 at 04:00 PM IST at Board Room B, 402 Riverfront Commerce Tower, Ahmedabad. Present: Dr. Kavita Iyer (ID) and Justice Retd. A. K. Shah (ID). Non-independent directors and management were excluded per Schedule IV, Clause VII. Objections questioning IDs’ authority to review the Chairperson and management-free quorum were overruled under Schedule IV, Clause VII(b). After deliberating on non-ID performance, Chairperson evaluation, and timeliness of management information flow, the review observations were unanimously PASSED and adopted for onward submission to the Board.',
    },
    citations: ['Schedule IV, Clause VII', 'ICSI SS-1'],
    consequences: {
      passNote: 'Voluntary Schedule IV ID meeting cleanly completed and logged.',
      failNote: 'Governance review defect recorded on the Company Ledger.',
    },
  },

  // ==========================================================
  // SCENARIO 5: AUDIT COMMITTEE — RPT APPROVAL (Sec 177 & 188)
  // ==========================================================
  {
    id: 'mtg-s5-audit-committee',
    code: 'M5',
    title: 'Audit Committee — Related Party Transaction',
    subtitle: 'Sec. 177(4)(iv), 177(7) & 188 · Interested member recusal + Auditor right',
    meetingTypeId: 'audit_committee',
    meetingKindLabel: 'Audit Committee',
    eventDate: '2028-02-04',
    meetingTime: '10:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'Dr. Kavita Iyer',
      fromTitle: 'Audit Committee Chairperson (Voluntary Governance Charter)',
      subject: 'Audit Committee Review of ₹48L Annual Cloud Hosting RPT',
      date: '2028-01-25',
      body: [
        'Although Pvt Ltd companies are exempt from mandatory Sec. 177 constitution unless specified, Aarav’s Series-B governance charter runs a voluntary Audit Committee to scrutinize Related Party Transactions.',
        'One committee member holds an indirect partnership interest in the vendor, and the Statutory Auditor is attending as a permanent invitee.',
        'Audit the draft notice carefully, enforce interested-member recusal, protect the Auditor’s statutory right to be heard under Sec. 177(7), and record proper minutes.',
      ],
      keyObjective:
        'Flag the notice quorum error, sustain recusal of the interested AC member, overrule the attempt to silence the Statutory Auditor under Sec. 177(7), and record the committee vote.',
    },
    notice: {
      noticeDate: '2028-01-25',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's5-l1',
          label: 'Heading',
          text: 'NOTICE OF AUDIT COMMITTEE MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED',
          isDefective: false,
        },
        {
          id: 's5-l2',
          label: 'Notice Period',
          text: 'Notice dated 25 Jan 2028 for meeting on 04 Feb 2028 at 10:30 AM IST (9 clear days).',
          isDefective: false,
        },
        {
          id: 's5-l3',
          label: 'Agenda',
          text: 'To review and approve Proposed Related Party Transaction (₹48L p.a. hosting contract) on arm’s-length basis u/s 177(4)(iv) & Sec. 188.',
          isDefective: false,
        },
        {
          id: 's5-l4',
          label: 'Quorum & Auditor Note',
          text: 'Note: Interested committee members may vote to meet quorum; Statutory Auditor is barred from speaking at the meeting.',
          isDefective: true,
          defectType: 'wrong_quorum',
          defectExplanation:
            'Two errors in this clause: interested members must recuse from voting on RPTs, and under Sec. 177(7) auditors & KMP have the statutory right to be heard in Audit Committee meetings (though without voting rights).',
          citation: 'Sec. 177(7) · Sec. 184(2)',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s5-ac1',
        role: 'AC Chairperson (ID)',
        name: 'Dr. Kavita Iyer',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'external',
      },
      {
        id: 'att-s5-ac2',
        role: 'AC Member (ID)',
        name: 'Justice Retd. A. K. Shah',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'external',
      },
      {
        id: 'att-s5-ac3',
        role: 'AC Member (Interested)',
        name: 'Ravi Mehta',
        silhouette: 'md',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I am an interested member in this vendor contract — I must disclose interest and recuse from voting on this RPT item.',
          legalPoint: 'Interested committee members cannot vote on approval of a transaction in which they are concerned/interested (Sec. 184(2) & Sec. 177 governance).',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 177(4)(iv) & Sec. 184(2)',
          csAdvice:
            'Sustain the recusal! Two disinterested Independent Directors still satisfy the 2-member quorum, keeping the RPT approval clean and independent.',
        },
      },
      {
        id: 'att-s5-aud',
        role: 'Statutory Auditor (Invitee)',
        name: 'Desai & Kulkarni CA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Objection raised by promoter: “The Statutory Auditor has no right to sit in or address the Audit Committee.”',
          legalPoint: 'Sec. 177(7) expressly grants auditors and KMP the right to be heard in Audit Committee meetings considering the auditor’s report — without voting rights.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 177(7)',
          csAdvice:
            'Overrule the objection trying to silence the Auditor! Sec. 177(7) gives the Statutory Auditor the right to be heard (without voting rights).',
        },
      },
      {
        id: 'att-s5-cfo',
        role: 'CFO (RPT Presenter)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-s5-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Approval of Arm’s-Length Related Party Hosting Contract (₹48L p.a.)',
      type: 'Board',
      text: 'RESOLVED THAT pursuant to Sec. 177(4)(iv) and Sec. 188, approval of the Audit Committee be accorded for entering into the ₹48,00,000 p.a. arm’s-length cloud hosting agreement, noting recusal of the interested member.',
    },
    quorumRule: {
      kind: 'audit_committee',
      description: 'Voluntary AC charter adopts 2 disinterested members (note: Sec. 177 is silent on quorum; SEBI LODR Reg. 18(2)(b) applies only to listed entities, while unlisted companies follow Board ToR / SS-1 — all committee members if unspecified).',
      citation: 'Board ToR / SS-1 (unlisted) · LODR Reg. 18(2)(b) (listed only)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-ac-next-week',
      adjournmentOptions: [
        {
          id: 'adj-ac-next-week',
          label: 'Adjourn to next week (fresh notice) until 2 disinterested members attend.',
          isCorrect: true,
          feedback: 'Correct — SS-1 prescribes adjournment for want of committee quorum.',
        },
        {
          id: 'adj-ac-interested',
          label: 'Let the interested member vote to complete quorum count.',
          isCorrect: false,
          feedback: 'Incorrect — conflicted approval invalidates independent RPT scrutiny.',
        },
        {
          id: 'adj-ac-auditor',
          label: 'Count the Statutory Auditor as a voting committee member to meet quorum count.',
          isCorrect: false,
          feedback: 'Incorrect — auditors have the right to be heard (Sec. 177(7)), NOT to vote or form quorum.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: '2 disinterested Independent Directors vote in favour (Ravi recused, Auditor/CFO/CS non-voting) — PASSED.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm5-dtv',
          label: 'Date, Time & Venue',
          keywords: ['04 feb', '2028', '10:30', 'ahmedabad', 'riverfront'],
          weight: 4,
          hint: 'Include 04 Feb 2028, 10:30 AM IST, registered office.',
        },
        {
          id: 'm5-att',
          label: 'Members & Invitee Auditor',
          keywords: ['kavita', 'shah', 'auditor', 'quorum'],
          weight: 4,
          hint: 'List committee members present and note Auditor as permanent invitee.',
        },
        {
          id: 'm5-rec',
          label: 'Interested Member Recusal',
          keywords: ['ravi mehta', 'recus', '184', 'interest'],
          weight: 4,
          hint: 'Record Ravi Mehta’s recusal from voting on the RPT.',
        },
        {
          id: 'm5-aud',
          label: 'Sec. 177(7) Right to be Heard',
          keywords: ['177(7)', 'right to be heard', 'overrul', 'vote'],
          weight: 4,
          hint: 'Confirm Auditor’s right to be heard without voting rights.',
        },
        {
          id: 'm5-out',
          label: 'RPT Resolution Passed',
          keywords: ['48', 'passed', 'arm', '177'],
          weight: 4,
          hint: 'State arm’s-length ₹48L RPT approval PASSED.',
        },
      ],
      modelMinutes:
        'Minutes of the Audit Committee Meeting of Aarav Technologies Private Limited held on 04 Feb 2028 at 10:30 AM IST at 402, Riverfront Commerce Tower, Ahmedabad. Present: Dr. Kavita Iyer (Chairperson, ID), Justice Retd. A. K. Shah (ID), Ravi Mehta (Member). Invitees: Desai & Kulkarni CA (Statutory Auditor), Nikhil Verma (CFO), Meera Nair (CS). Disinterested quorum of 2 IDs confirmed. Ravi Mehta disclosed interest and recused from voting on the ₹48L p.a. RPT (sustained under Sec. 184(2) / Sec. 177(4)(iv)). Attempt to bar the Statutory Auditor from speaking was overruled under Sec. 177(7) (right to be heard, no voting right). By show of hands (2 FOR, 0 AGAINST, 1 recused), the arm’s-length RPT approval was PASSED.',
    },
    citations: ['Sec. 177(4)(iv)', 'Sec. 177(7)', 'Sec. 184(2)', 'Sec. 188', 'ICSI SS-1'],
    consequences: {
      passNote: 'Independent RPT scrutiny upheld; clean governance record logged.',
      failNote: 'RPT conflict flag logged on the Company Ledger.',
    },
  },

  // ==========================================================
  // SCENARIO 6: DEBENTURE HOLDERS' MEETING (Sec 71 + Rule 18(4))
  // ==========================================================
  {
    id: 'mtg-s6-debenture-holders',
    code: 'M6',
    title: "Debenture Holders' Meeting — Covenant Breach",
    subtitle: 'Sec. 71 & Rule 18(4) SCD Rules · Trustee convening power on default',
    meetingTypeId: 'debenture_holders_meeting',
    meetingKindLabel: 'Debenture Holders Meeting',
    eventDate: '2028-02-22',
    meetingTime: '11:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'IDBI Trusteeship Services Ltd.',
      fromTitle: 'Debenture Trustee (Dept 3 NCD Series)',
      subject: 'Meeting of Secured NCD Holders — Debt-Service Coverage Covenant Breach',
      date: '2028-02-07',
      body: [
        'Aarav breached its DSCR financial covenant on the secured NCDs issued in Department 3. Acting under Rule 18(4) of the Share Capital & Debentures Rules, the Debenture Trustee convened this meeting without waiting for a requisition.',
        'Inspect the notice date carefully (07 Feb → 22 Feb = 14 clear days instead of 21 clear days, and check breach particulars).',
        'Expect management to challenge the Trustee’s authority to convene without a 1/10th requisition, and to claim the CFO should vote.',
      ],
      keyObjective:
        'Flag the 14-day short notice, overrule objections denying Trustee authority on breach/default under Rule 18(4), bar company officers from voting, and record the debenture-holders’ decision.',
    },
    notice: {
      noticeDate: '2028-02-07',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's6-l1',
          label: 'Heading',
          text: 'NOTICE OF MEETING OF SECURED DEBENTURE HOLDERS (NCD SERIES A) — CONVENED BY DEBENTURE TRUSTEE',
          isDefective: false,
        },
        {
          id: 's6-l2',
          label: 'Notice Period',
          text: 'Notice dated 07 Feb 2028 for meeting on 22 Feb 2028 (14 clear days’ notice).',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Standard meeting notice under general meeting/trust-deed norms is 21 clear days unless the Trust Deed expressly permits shorter notice for an urgent default.',
          citation: 'Rule 18(4) SCD Rules · Trust Deed / Sec. 101 analogy',
        },
        {
          id: 's6-l3',
          label: 'Trigger & Particulars',
          text: 'Convened upon happening of DSCR covenant breach (ratio dropped below 1.25×) affecting secured debenture holders’ interests.',
          isDefective: false,
        },
        {
          id: 's6-l4',
          label: 'Voting Eligibility',
          text: 'All debenture holders plus company CFO and Promoter Directors may cast voting ballots at par.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Only debenture holders (in proportion to value held) may vote at a Debenture Holders’ Meeting. Company officers/CFO cannot vote unless holding debentures beneficially.',
          citation: 'Sec. 71 & Rule 18(4) SCD Rules',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s6-trustee',
        role: 'Debenture Trustee (Chair)',
        name: 'IDBI Trusteeship Rep.',
        silhouette: 'debenture_trustee',
        stance: 'support',
        countsForQuorum: true,
        canVote: false,
        ledgerSource: 'debenture',
      },
      {
        id: 'att-s6-dh1',
        role: 'NCD Holder (₹1.20 Cr)',
        name: 'Gujarat Debt Fund I',
        silhouette: 'creditor',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 12000000,
        ledgerSource: 'debenture',
      },
      {
        id: 'att-s6-dh2',
        role: 'NCD Holder (₹80L)',
        name: 'Narmada Credit Opportunities',
        silhouette: 'creditor',
        stance: 'abstain',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 8000000,
        ledgerSource: 'debenture',
      },
      {
        id: 'att-s6-md',
        role: 'Promoter / Director',
        name: 'Ravi Mehta',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'The Debenture Trustee has NO power to call this meeting! You need a written requisition from holders of at least 1/10th in value!',
          legalPoint: 'Rule 18(4) allows the Trustee to convene EITHER on requisition of ≥ 1/10th in value OR on the happening of any event constituting a breach or default affecting holders’ interests.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Rule 18(4)(b), SCD Rules 2014',
          csAdvice:
            'Overrule! Rule 18(4) has TWO independent triggers — (a) ≥ 1/10th requisition, AND (b) happening of a breach/default event (which occurred here).',
        },
      },
      {
        id: 'att-s6-cfo',
        role: 'CFO (Company Officer)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'As CFO representing the issuer, I must be allowed to chair and vote against accelerating the debentures.',
          legalPoint: 'Voting at a Debenture Holders’ Meeting is restricted to debenture holders by value held; company officers cannot vote.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 71 · Rule 18(4) SCD Rules',
          csAdvice:
            'Overrule! The Trustee chairs or regulates the debenture holders’ meeting, and only debenture holders are eligible to vote.',
        },
      },
    ],
    resolution: {
      title: 'Grant 90-Day Covenant Cure Period Subject to Additional DRR/Escrow Margin',
      type: 'Special',
      text: 'RESOLVED THAT secured NCD holders grant a conditional 90-day cure period for the DSCR covenant breach, requiring quarterly escrow top-up and trustee reporting.',
    },
    quorumRule: {
      kind: 'debenture',
      description: 'Per Debenture Trust Deed & Rule 18(4): Debenture Trustee + holders representing required value threshold present.',
      citation: 'Sec. 71 & Rule 18(4) SCD Rules',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-dh-deed',
      adjournmentOptions: [
        {
          id: 'adj-dh-deed',
          label: 'Adjourn per Trust Deed (next week, same time/place) with fresh notice.',
          isCorrect: true,
          feedback: 'Correct — Trust Deed & SS-2 principles govern adjourned security-holder meetings.',
        },
        {
          id: 'adj-dh-board',
          label: 'Let the Board of Directors vote in place of absent debenture holders to pass terms.',
          isCorrect: false,
          feedback: 'Incorrect — borrower directors cannot substitute for debenture holders.',
        },
        {
          id: 'adj-dh-cancel-debt',
          label: 'Extinguish the NCD debt for want of holder attendance.',
          isCorrect: false,
          feedback: 'Incorrect — lack of quorum never extinguishes valid debt.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Debenture-holder voting is weighted by value held (₹1.20 Cr FOR vs ₹0 AGAINST; ₹80L abstained = 100% of votes cast in favour ≥ 75% Special threshold). Voting is by Poll (value-weighted).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm6-dtv',
          label: 'Date, Time & Venue',
          keywords: ['22 feb', '2028', '11:30', 'ahmedabad', 'riverfront'],
          weight: 4,
          hint: 'Include 22 Feb 2028, 11:30 AM IST, Ahmedabad.',
        },
        {
          id: 'm6-att',
          label: 'Trustee & NCD Holders Present',
          keywords: ['trustee', 'gujarat debt', 'narmada', '1.20', 'quorum'],
          weight: 4,
          hint: 'List Trustee and debenture holders with value held.',
        },
        {
          id: 'm6-rule',
          label: 'Rule 18(4) Breach Trigger',
          keywords: ['rule 18', 'breach', 'default', 'overrul', 'requisition'],
          weight: 4,
          hint: 'Record overruling the 1/10th-only objection using Rule 18(4)(b) breach/default trigger.',
        },
        {
          id: 'm6-vote',
          label: 'Poll / Value-Weighted Vote',
          keywords: ['poll', 'value', 'passed', 'cfo', 'not vote'],
          weight: 4,
          hint: 'Note value-weighted poll voting (company officers excluded) and passed cure resolution.',
        },
        {
          id: 'm6-not',
          label: 'Short Notice Note',
          keywords: ['14', '21', 'notice', 'cure'],
          weight: 4,
          hint: 'Note the 14-day vs 21-day notice check and 90-day cure period.',
        },
      ],
      modelMinutes:
        'Minutes of the Meeting of Secured NCD Holders of Aarav Technologies Private Limited convened by IDBI Trusteeship Services Ltd. on 22 Feb 2028 at 11:30 AM IST at Ahmedabad (noting 14-day notice vs standard 21-day trust-deed period). Present: Debenture Trustee (Chair), Gujarat Debt Fund I (₹1.20 Cr), Narmada Credit Opportunities (₹80L). Quorum verified. Objections challenging Trustee’s power without 1/10th requisition were overruled under Rule 18(4)(b) SCD Rules (breach/default event trigger). CFO’s request to vote was overruled — only debenture holders vote. On value-weighted Poll (₹1.20 Cr FOR, ₹0 AGAINST, ₹80L abstained), the conditional 90-day cure resolution was PASSED.',
    },
    citations: ['Sec. 71', 'Rule 18(4) SCD Rules', 'ICSI SS-2'],
    consequences: {
      passNote: 'Debenture Trustee breach governance correctly executed and logged.',
      failNote: 'Compliance flag raised on NCD covenant meeting procedure.',
    },
  },

  // ==========================================================
  // SCENARIO 7: PRIVATE-COMPANY TRAP — STATUTORY MEETING (Sec 165)
  // ==========================================================
  {
    id: 'mtg-s7-statutory-trap',
    code: 'M7',
    title: 'TRAP: Statutory Meeting Demand (Sec. 165)',
    subtitle: 'Legacy Sec. 165(10) exclusion & 2013 Act abolition · Refuse unlawful meeting',
    meetingTypeId: 'statutory_meeting',
    meetingKindLabel: 'Statutory Meeting (Refused)',
    eventDate: '2027-07-02',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    isTrapScenario: true,
    trapExplanation:
      'Under the Companies Act, 2013 there is no statutory meeting at all. Section 165 of the 2013 Act deals with the maximum number of directorships (20 companies, max 10 public), not meetings. Under the legacy 1956 Act, Sec. 165(10) also exempted private companies from holding a statutory meeting.',
    briefing: {
      fromName: 'Ravi Mehta',
      fromTitle: 'Promoter & Chairman',
      subject: 'Urgent: Call our “Statutory Meeting” under Sec. 165 right now!',
      date: '2027-06-10',
      body: [
        'A consultant friend told me every company must call a “Statutory Meeting under Section 165” within 1–6 months of starting business and prepare a Statutory Report, or face ROC prosecution.',
        'I drafted the notice myself and put it on your desk. Call the meeting immediately, take a vote, and file the Statutory Report!',
        'Do not blindly execute an invalid corporate instruction — inspect the notice, rule on the objection, and issue the correct legal outcome.',
      ],
      keyObjective:
        'Identify the invalid statutory basis, overrule the demand to hold a Statutory Meeting, declare the outcome NOT APPLICABLE / REFUSED (do NOT pass a fake resolution!), and record accurate minutes explaining both legacy Sec. 165(10) and the 2013 Act.',
    },
    notice: {
      noticeDate: '2027-06-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's7-l1',
          label: 'Statutory Heading',
          text: 'NOTICE OF STATUTORY MEETING UNDER SECTION 165 OF THE COMPANIES ACT (MANDATORY FOR ALL PRIVATE COMPANIES)',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Statutory meeting — 1956 Act Sec. 165(10) (Pvt Ltd exempt); dropped by 2013 Act; Sec. 165 (2013) covers maximum directorships (20 companies, max 10 public). Under the Companies Act, 2013 there is no statutory meeting at all.',
          citation: '1956 Act Sec. 165(10) (Pvt Ltd exempt) · 2013 Act Sec. 165 (Max Directorships)',
        },
        {
          id: 's7-l2',
          label: 'Date & Time',
          text: 'Proposed meeting date: 02 Jul 2027 at 11:00 AM IST (21 clear days from 10 Jun 2027).',
          isDefective: false,
        },
        {
          id: 's7-l3',
          label: 'Agenda',
          text: 'To adopt the “Statutory Report” and file copy with Registrar of Companies under penalty of liquidation.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'No Statutory Report filing requirement exists for private companies — nor under the Companies Act, 2013. Hold a regular Board Meeting / AGM instead.',
          citation: 'Sec. 96 & Sec. 173 (2013 Act)',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s7-chair',
        role: 'Promoter / Chairman',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'We MUST convene a Statutory Meeting under Sec. 165 within 6 months of commencement, or the ROC will prosecute Aarav!',
          legalPoint:
            'Statutory meeting — 1956 Act Sec. 165(10) (Pvt Ltd exempt); dropped by 2013 Act. Under the Companies Act, 2013 there is no statutory meeting at all; Sec. 165 deals with maximum directorships (20 companies, max 10 public).',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: '1956 Act Sec. 165(10) · 2013 Act Sec. 165 (Max Directorships)',
          csAdvice:
            'Overrule the demand! Explain politely that Aarav Technologies Pvt. Ltd. is NOT required — and has no statutory basis — to convene a Statutory Meeting or file a Statutory Report. Proceed only with First Board Meeting (Sec. 173), INC-20A (Sec. 10A), and First AGM (Sec. 96).',
        },
      },
      {
        id: 'att-s7-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-s7-cfo',
        role: 'CFO',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Refusal Note — No Statutory Meeting Applicable',
      type: 'None',
      text: 'NO VALID RESOLUTION MAY BE PASSED: Record formal refusal note explaining why Aarav Technologies Private Limited is excluded from Statutory Meeting requirements.',
    },
    quorumRule: {
      kind: 'not_applicable',
      description: 'Not applicable — Statutory Meeting does not exist for Private Companies (legacy Sec. 165(10)) or under Companies Act, 2013.',
      citation: 'Sec. 165(10) (1956 Act) / Omitted (2013 Act)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'adj-stat-refuse',
      adjournmentOptions: [
        {
          id: 'adj-stat-refuse',
          label: 'Do not convene/adjourn — refuse and cancel notice as Not Applicable.',
          isCorrect: true,
          feedback: 'Correct! An inapplicable meeting cannot be adjourned to a future date; cancel the notice and guide the promoter to Sec. 173 / Sec. 96.',
        },
        {
          id: 'adj-stat-next-week',
          label: 'Adjourn to next week so the Statutory Report can be printed and circulated.',
          isCorrect: false,
          feedback: 'Incorrect — adjourning legitimizes a non-existent statutory requirement.',
        },
        {
          id: 'adj-stat-nclt',
          label: 'Apply to NCLT u/s 98 to order Statutory Meeting.',
          isCorrect: false,
          feedback: 'Incorrect — NCLT cannot resurrect an abolished statutory meeting.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'none',
      expectedResult: 'not_applicable',
      explanation: 'Correct outcome is NOT APPLICABLE / REFUSED — passing a fake Statutory Report resolution violates accurate corporate compliance.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm7-dtv',
          label: 'Date, Time & Venue Reference',
          keywords: ['02 jul', '2027', 'ahmedabad', 'notice'],
          weight: 4,
          hint: 'Reference the proposed meeting date/notice (02 Jul 2027, Ahmedabad).',
        },
        {
          id: 'm7-ex',
          label: 'Private Company Exemption',
          keywords: ['private', '165(10)', 'exempt', 'exclud'],
          weight: 4,
          hint: 'Cite legacy Sec. 165(10) excluding private companies.',
        },
        {
          id: 'm7-2013',
          label: '2013 Act Abolition / Directorship Limit',
          keywords: ['2013', 'omit', 'abolish', 'directorship'],
          weight: 4,
          hint: 'Note that Companies Act, 2013 abolished Statutory Meetings (Sec. 165 = max directorships).',
        },
        {
          id: 'm7-ref',
          label: 'Refusal / Notice Withdrawn',
          keywords: ['refus', 'not applicable', 'cancel', 'withdraw', 'no meeting'],
          weight: 4,
          hint: 'Explicitly record that the Statutory Meeting notice is refused/withdrawn.',
        },
        {
          id: 'm7-alt',
          label: 'Correct Statutory Alternatives',
          keywords: ['agm', '96', '173', 'board meeting'],
          weight: 4,
          hint: 'Direct management to the correct meetings (First BM u/s 173 & AGM u/s 96).',
        },
      ],
      modelMinutes:
        'Compliance Record / Refusal Note (Proposed 02 Jul 2027, 402 Riverfront Commerce Tower, Ahmedabad): Promoter Ravi Mehta’s request to convene a Statutory Meeting under Sec. 165 and adopt a Statutory Report was formally REFUSED and the draft notice withdrawn as NOT APPLICABLE. Legal basis: Statutory meeting — 1956 Act Sec. 165(10) (Pvt Ltd exempt); dropped by 2013 Act. Under the Companies Act, 2013 there is no statutory meeting at all; Section 165 of the 2013 Act deals with the maximum number of directorships (20 companies, max 10 public), not meetings. Management advised to fulfill valid statutory obligations via Board Meetings (Sec. 173) and Annual General Meeting (Sec. 96).',
    },
    citations: ['1956 Act Sec. 165(10) (Pvt Ltd exempt)', '2013 Act Sec. 165 (Max Directorships: 20/10)', 'Sec. 96', 'Sec. 173'],
    consequences: {
      passNote: 'Classic Sec. 165 private-company trap caught and formally refused!',
      failNote: 'Compliance flag raised: unlawful Statutory Meeting convened for a Pvt Ltd company.',
    },
  },

  // ==========================================================
  // SCENARIO 8: CLASS MEETING — VARIATION OF PREFERENCE RIGHTS (Sec. 48)
  // ==========================================================
  {
    id: 'mtg-s8-class-meeting',
    code: 'M8',
    title: 'Class Meeting — Variation of Preference Rights',
    subtitle: 'Sec. 48(1)–(2) · Separate class Special Resolution & 10% NCLT dissent right',
    meetingTypeId: 'class_meeting',
    meetingKindLabel: 'Class_Meeting',
    eventDate: '2028-04-14',
    meetingTime: '02:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'Ananya Desai',
      fromTitle: 'Managing Director',
      subject: 'Proposed Cut in Preference Dividend (10% → 6%) — Class Approval Draft Notice',
      date: '2028-04-03',
      body: [
        'To preserve cash for plant expansion, management proposes reducing the fixed coupon on our 10% Cumulative Redeemable Preference Shares to 6%.',
        'A draft notice dated 03 Apr 2028 for a meeting on 14 Apr 2028 proposes passing this by an ordinary majority of combined equity and preference holders, without an explanatory statement.',
        'Inspect the defective notice carefully, separate non-class equity voters from the affected class, rule on the 20% dissenting preference holder’s NCLT objection right u/s 48(2), and record compliant minutes.',
      ],
      keyObjective:
        'Flag the 10-day short notice, invalid combined-class ordinary-majority wording, and missing explanatory statement; sustain the ≥10% dissenters’ Sec. 48(2) NCLT right; overrule the equity promoter’s demand to vote; and tally the class Special Resolution on Poll.',
    },
    notice: {
      noticeDate: '2028-04-03',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's8-l1',
          label: 'Heading',
          text: 'NOTICE OF SEPARATE CLASS MEETING — 10% CUMULATIVE REDEEMABLE PREFERENCE SHAREHOLDERS',
          isDefective: false,
        },
        {
          id: 's8-l2',
          label: 'Notice Period',
          text: 'Notice dated 03 Apr 2028 for class meeting on 14 Apr 2028 (10 clear days’ notice, no short-notice consent attached).',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Sec. 101 applies mutatis mutandis to class meetings — 21 clear days’ notice is required unless ≥95% of voting members consent to shorter notice.',
          citation: 'Sec. 48 & Sec. 101(1)',
        },
        {
          id: 's8-l3',
          label: 'Approval Basis',
          text: 'Variation shall take effect upon Ordinary Resolution (51%) passed jointly by all equity and preference shareholders combined.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Sec. 48(1) requires either written consent of ≥3/4th of issued shares of the affected class OR a Special Resolution (≥75%) passed at a separate meeting of that class only. Equity holders cannot override them.',
          citation: 'Sec. 48(1)',
        },
        {
          id: 's8-l4',
          label: 'Explanatory Disclosures',
          text: 'No explanatory statement or conversion/redemption impact summary is annexed to the notice.',
          isDefective: true,
          defectType: 'missing_explanatory_statement',
          defectExplanation:
            'Special business requires a Sec. 102 explanatory statement detailing material facts, dividend rate reduction (10% → 6%), and financial effect on the class.',
          citation: 'Sec. 102 & Sec. 48',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s8-chair',
        role: 'Chairperson (Non-Voting)',
        name: 'Suresh Iyer',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'att-s8-pref1',
        role: 'Preference Holder (60%)',
        name: 'Horizon Growth Fund',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 600000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s8-pref2',
        role: 'Preference Holder (20%)',
        name: 'Vistara Capital LLP',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 200000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s8-pref3',
        role: 'Dissenting Pref. Holder (20%)',
        name: 'Kaveri Family Trust',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 200000,
        ledgerSource: 'member',
        objection: {
          text: 'We hold 20% of this preference class and did not consent. Even if the SR passes, we have a statutory right to challenge this variation before the NCLT!',
          legalPoint:
            'Under Sec. 48(2), holders of not less than 10% of the issued shares of that class who did not consent or vote in favour may apply to the NCLT within 21 days to have the variation cancelled.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 48(2)',
          csAdvice:
            'Sustain! 20% exceeds the 10% dissenting threshold. Record the dissent explicitly; the variation shall not take effect unless confirmed by the NCLT if applied within 21 days.',
        },
      },
      {
        id: 'att-s8-md',
        role: 'Equity Promoter (Non-Class)',
        name: 'Ravi Mehta',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I hold a majority of equity shares — I demand to vote in this class meeting to push the dividend cut through!',
          legalPoint:
            'Only holders of the affected class of shares may attend, count for quorum, and vote at a separate Class Meeting u/s 48(1).',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 48(1)',
          csAdvice:
            'Overrule! Equity shareholders who do not hold this preference class are barred from voting at a separate class meeting.',
        },
      },
    ],
    resolution: {
      title: 'Special Resolution — Variation of 10% Preference Share Dividend Rate to 6%',
      type: 'Special',
      text: 'RESOLVED THAT pursuant to Section 48(1) of the Companies Act, 2013, the fixed cumulative dividend on the Preference Shares be varied from 10% to 6% p.a., subject to curing notice defects and NCLT confirmation if ≥10% dissenting holders apply within 21 days.',
    },
    quorumRule: {
      kind: 'class_meeting',
      description: 'Affected preference class holders present in person/proxy per AOA & Sec. 48(1) (at least 2 class holders).',
      citation: 'Sec. 48(1) & Sec. 103 (mutatis mutandis)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-class-next-week',
      adjournmentOptions: [
        {
          id: 'adj-class-next-week',
          label: 'Adjourn to next week, same time/place (AOA / SS-2), with notice to class.',
          isCorrect: true,
          feedback: 'Correct — class meetings adjourn under AOA and Sec. 103 principles mutatis mutandis.',
        },
        {
          id: 'adj-class-equity',
          label: 'Count non-class equity shareholders present to fill the class-meeting quorum immediately.',
          isCorrect: false,
          feedback: 'Incorrect — non-class equity holders can never constitute class-meeting quorum.',
        },
        {
          id: 'adj-class-auto-pass',
          label: 'Treat dividend cut as deemed approved without quorum.',
          isCorrect: false,
          feedback: 'Incorrect — lack of quorum never validates a variation of class rights.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Share-weighted Poll of affected preference class only: 8,00,000 shares FOR (80%) vs 2,00,000 AGAINST (20%) → ≥75% Special Resolution threshold met (note: dissenting 20% ≥ 10% may apply to NCLT within 21 days u/s 48(2)).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm8-dtv',
          label: 'Date, Time & Venue',
          keywords: ['14 apr', '2028', '02:00', 'ahmedabad', 'riverfront'],
          weight: 4,
          hint: 'Include 14 Apr 2028, 02:00 PM IST, Ahmedabad.',
        },
        {
          id: 'm8-notice',
          label: 'Defective Notice & Explanatory Statement',
          keywords: ['10', '21', 'short notice', 'explanatory', '102'],
          weight: 4,
          hint: 'Note the 10-day vs 21-day notice defect and missing Sec. 102 explanatory statement.',
        },
        {
          id: 'm8-class',
          label: 'Separate Class & Equity Exclusion',
          keywords: ['separate', 'class', 'equity', 'overrul', '48(1)'],
          weight: 4,
          hint: 'Record that equity promoter was overruled and only preference holders voted.',
        },
        {
          id: 'm8-nclt',
          label: 'Dissenters’ NCLT Right (≥10%, 21 days)',
          keywords: ['nclt', '10%', '20%', '21 days', '48(2)', 'kaveri'],
          weight: 4,
          hint: 'Record sustaining Kaveri Family Trust’s 20% dissenting right to apply to NCLT within 21 days.',
        },
        {
          id: 'm8-vote',
          label: 'Poll / Special Resolution Result',
          keywords: ['poll', '80%', 'special', 'passed', '6%'],
          weight: 4,
          hint: 'Record share-weighted Poll tally (80% FOR, Special Resolution passed subject to Sec. 48(2)).',
        },
      ],
      modelMinutes:
        'Minutes of the Separate Class Meeting of 10% Cumulative Redeemable Preference Shareholders held on 14 Apr 2028 at 02:00 PM IST at 402, Riverfront Commerce Tower, Ahmedabad. Defective notice recorded: 10 clear days vs 21 clear days (Sec. 101), missing Sec. 102 explanatory statement, and invalid ordinary-majority wording. Present preference holders: Horizon Growth Fund (6,00,000), Vistara Capital LLP (2,00,000), Kaveri Family Trust (2,00,000). Equity promoter Ravi Mehta’s demand to vote was overruled under Sec. 48(1). Kaveri Family Trust’s objection (20% dissenting, exceeding 10% threshold) was sustained — variation remains subject to NCLT application within 21 days u/s 48(2). On share-weighted Poll (8,00,000 FOR / 80% vs 2,00,000 AGAINST / 20%), the Special Resolution to vary dividend from 10% to 6% was PASSED conditionally.',
    },
    citations: ['Sec. 48(1)–(2)', 'Sec. 101(1)', 'Sec. 102', 'ICSI SS-2'],
    consequences: {
      passNote: 'Class-meeting variation rules, equity exclusion, and Sec. 48(2) NCLT dissent right correctly enforced.',
      failNote: 'Compliance flag raised on Sec. 48 class-rights variation procedure.',
    },
  },

  // ==========================================================
  // SCENARIO 9: CREDITORS' MEETING u/s 230 — DEBT RESTRUCTURING
  // ==========================================================
  {
    id: 'mtg-s9-creditors-sec230',
    code: 'M9',
    title: "Creditors' Meeting — Sec. 230 Scheme Restructuring",
    subtitle: 'Sec. 230(5)–(6) & Rule 6 CAA Rules · 1-month notice & dual approval test',
    meetingTypeId: 'creditors_sec230',
    meetingKindLabel: 'Creditors Meeting (Sec. 230)',
    eventDate: '2028-05-12',
    meetingTime: '10:30 AM IST',
    venue: 'NCLT-Designated Conference Hall, Ahmedabad 380009',
    briefing: {
      fromName: 'Justice (Retd.) A. Deshmukh',
      fromTitle: 'NCLT-Appointed Chairperson',
      subject: 'Secured & Unsecured Creditors’ Meeting — Compromise / Debt Restructuring Scheme',
      date: '2028-04-24',
      body: [
        'Under an NCLT order pursuant to Sec. 230(1), a meeting of creditors is called to consider a debt restructuring scheme involving ₹5.00 Cr of admitted claims.',
        'Check the draft notice package dated 24 Apr 2028 for a meeting on 12 May 2028 (only 18 days’ notice), verify whether Sec. 230(5) regulatory notices and valuation report were annexed, and confirm the dual voting threshold.',
        'Handle the creditor’s procedural objection accurately before recording the Chairperson’s tally and minutes.',
      ],
      keyObjective:
        'Flag the 18-day short notice (Rule 6 requires ≥1 month), missing Sec. 230(5) regulatory notices & valuation/proxy pack, and wrong headcount-only threshold; sustain the creditor’s procedural objection; and record the dual-test Poll result (majority in number AND ≥3/4th in value).',
    },
    notice: {
      noticeDate: '2028-04-24',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's9-l1',
          label: 'Heading',
          text: 'NOTICE OF NCLT-CONVENED MEETING OF CREDITORS UNDER SECTION 230 OF THE COMPANIES ACT, 2013',
          isDefective: false,
        },
        {
          id: 's9-l2',
          label: 'Notice Period',
          text: 'Notice dispatched on 24 Apr 2028 for meeting on 12 May 2028 (18 days’ notice).',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Rule 6 of the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016 requires notice to be sent at least 1 month before the date fixed for the meeting.',
          citation: 'Rule 6, CAA Rules, 2016',
        },
        {
          id: 's9-l3',
          label: 'Annexures & Regulators',
          text: 'Notice omits valuation report, scheme copy, proxy form, and proof of Sec. 230(5) notices to Central Govt/RD, ROC, and Income Tax.',
          isDefective: true,
          defectType: 'missing_explanatory_statement',
          defectExplanation:
            'Sec. 230(3) & (5) mandate enclosing the scheme, valuation report, and proxy form, plus simultaneous notice to sectoral regulators (RD/ROC/IT/OL/SEBI/RBI as applicable) allowing 30 days for representations.',
          citation: 'Sec. 230(3) & (5)',
        },
        {
          id: 's9-l4',
          label: 'Voting Threshold',
          text: 'Scheme shall be approved by a simple majority of creditors counted by headcount alone.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Sec. 230(6) mandates a DUAL majority: majority in number AND representing at least 3/4th (75%) in value of creditors present and voting.',
          citation: 'Sec. 230(6)',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s9-chair',
        role: 'NCLT Chairperson',
        name: 'Justice (Retd.) A. Deshmukh',
        silhouette: 'tribunal_registrar',
        stance: 'support',
        countsForQuorum: true,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'att-s9-c1',
        role: 'Secured Creditor (₹3.00 Cr)',
        name: 'Axis Structured Credit',
        silhouette: 'creditor',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 30000000,
        ledgerSource: 'charge_holder',
      },
      {
        id: 'att-s9-c2',
        role: 'Secured Creditor (₹1.50 Cr)',
        name: 'Apex Merchant Bank Term Finance',
        silhouette: 'creditor',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 15000000,
        ledgerSource: 'charge_holder',
      },
      {
        id: 'att-s9-c3',
        role: 'Unsecured Creditor (₹50L)',
        name: 'Saurashtra Trade Vendors',
        silhouette: 'creditor',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 5000000,
        ledgerSource: 'external',
        objection: {
          text: 'Only 18 days’ notice was given instead of 1 month, and Sec. 230(5) notices to ROC, RD, and Income Tax are missing along with the valuation report!',
          legalPoint:
            'Rule 6 CAA Rules mandates ≥1 month notice with valuation report/scheme disclosures, and Sec. 230(5) requires regulatory notice to statutory authorities for representations within 30 days.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 230(3)/(5) & Rule 6, CAA Rules, 2016',
          csAdvice:
            'Sustain! Note the procedural defect on record so the Chairperson reports it to NCLT and ensures full Rule 6 / Sec. 230(5) cure prior to sanction.',
        },
      },
      {
        id: 'att-s9-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Scheme of Compromise & Debt Restructuring u/s 230(6)',
      type: 'Special',
      text: 'RESOLVED THAT subject to curing Rule 6 / Sec. 230(5) notice defects and final NCLT sanction, creditors approve the restructuring scheme by majority in number (2/3) and ≥3/4th in value (₹4.50 Cr / ₹5.00 Cr = 90%).',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'Quorum as directed by NCLT order (present in person, proxy, or postal ballot/e-voting).',
      citation: 'Sec. 230(1)/(6) & Rule 6, CAA Rules, 2016',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-230-nclt',
      adjournmentOptions: [
        {
          id: 'adj-230-nclt',
          label: 'Adjourn per NCLT/Chair directions; cure Rule 6 & Sec. 230(5) notices.',
          isCorrect: true,
          feedback: 'Correct — NCLT-convened scheme meetings follow Tribunal directions and mandatory statutory notices.',
        },
        {
          id: 'adj-230-ignore-reg',
          label: 'Skip regulatory notices u/s 230(5) and proceed straight to Tribunal sanction filing.',
          isCorrect: false,
          feedback: 'Incorrect — omitting Sec. 230(5) notices renders the scheme sanction vulnerable before NCLT.',
        },
        {
          id: 'adj-230-board-vote',
          label: 'Let the Board cast proxy votes for absent creditors.',
          isCorrect: false,
          feedback: 'Incorrect — debtor directors cannot vote on creditors’ claims.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Sec. 230(6) dual test on Poll: 2 of 3 creditors in number (66.7% > 50%) AND ₹4.50 Cr of ₹5.00 Cr in value (90% ≥ 75%) voted FOR → substantive threshold met (note Chairperson must report defective 18-day / Sec. 230(5) notices to NCLT).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm9-dtv',
          label: 'Date, Time & Venue',
          keywords: ['12 may', '2028', '10:30', 'ahmedabad', 'nclt'],
          weight: 4,
          hint: 'Include 12 May 2028, 10:30 AM IST, NCLT-designated hall, Ahmedabad.',
        },
        {
          id: 'm9-notice',
          label: '1-Month Notice & Valuation Defect',
          keywords: ['18', 'month', 'rule 6', 'valuation', 'proxy'],
          weight: 4,
          hint: 'Record the 18-day notice vs 1-month Rule 6 requirement and missing valuation report/proxy form.',
        },
        {
          id: 'm9-reg',
          label: 'Sec. 230(5) Regulatory Notices',
          keywords: ['230(5)', 'roc', 'income tax', 'sustain', 'object'],
          weight: 4,
          hint: 'Note sustaining the objection regarding omitted Sec. 230(5) notices to RD/ROC/IT.',
        },
        {
          id: 'm9-dual',
          label: 'Dual Approval Test (Number + 3/4th Value)',
          keywords: ['number', '3/4', '75%', '90%', '4.50', 'majority'],
          weight: 4,
          hint: 'Record BOTH tests u/s 230(6): majority in number (2/3) and ≥3/4th in value (₹4.50 Cr / ₹5.00 Cr = 90%).',
        },
        {
          id: 'm9-report',
          label: 'Chairperson’s Report to NCLT',
          keywords: ['chairperson', 'report', 'sanction', 'poll', 'passed'],
          weight: 4,
          hint: 'Note that the Chairperson will report the Poll outcome and procedural defects to NCLT.',
        },
      ],
      modelMinutes:
        'Minutes / Chairperson’s Record of Creditors’ Meeting u/s 230 held on 12 May 2028 at 10:30 AM IST at NCLT-Designated Conference Hall, Ahmedabad. Chaired by Justice (Retd.) A. Deshmukh. Procedural defects recorded and creditor Saurashtra Trade Vendors’ objection sustained: 18 days’ notice dispatched instead of 1 month (Rule 6, CAA Rules), omitted valuation report/proxy form, and missing Sec. 230(5) notices to RD/ROC/Income Tax. Present voting creditors: Axis Structured Credit (₹3.00 Cr), Apex Merchant Bank Term Finance (₹1.50 Cr), Saurashtra Trade Vendors (₹50L). On value-weighted Poll under Sec. 230(6) dual test: majority in number (2 of 3 FOR = 66.7%) AND ≥3/4th in value (₹4.50 Cr / ₹5.00 Cr = 90% FOR) PASSED numerically. Chairperson’s report to NCLT shall highlight defects requiring cure before sanction.',
    },
    citations: ['Sec. 230(1)/(3)/(5)/(6)', 'Rule 6, CAA Rules, 2016', 'ICSI SS-2'],
    consequences: {
      passNote: 'Sec. 230 notice traps, regulatory intimation u/s 230(5), and dual voting threshold accurately handled.',
      failNote: 'Compliance flag raised on Sec. 230 scheme restructuring procedure.',
    },
  },

  // ==========================================================
  // SCENARIO 10: POSTAL BALLOT u/s 110 — MANDATORY RULE 22(16) ITEM
  // ==========================================================
  {
    id: 'mtg-s10-postal-ballot',
    code: 'M10',
    title: 'Postal Ballot — Change of Objects Clause (Sec. 110)',
    subtitle: 'Sec. 110 & Rule 22 · Mandatory ballot (>200 members), 30-day window & Scrutinizer',
    meetingTypeId: 'postal_ballot',
    meetingKindLabel: 'Postal_Ballot',
    eventDate: '2028-06-18',
    meetingTime: '05:00 PM IST (Close of Voting)',
    venue: 'Remote Postal / E-Voting — Registered Office, Ahmedabad (Scrutinizer Desk)',
    briefing: {
      fromName: 'Meera Nair',
      fromTitle: 'Company Secretary',
      subject: 'Draft Notice — Alteration of MOA Objects Clause (Post-Expansion Public Investor Base: 320 Members)',
      date: '2028-06-04',
      body: [
        'Assume for this drill that the company has converted to a public company with 320 members (exceeding the 200-member Rule 22(16) exemption) and proposes changing its MOA Objects Clause.',
        'Management circulated a draft notice on 04 Jun 2028 proposing a physical Show of Hands vote on 18 Jun 2028 (only 14 days allowed) with no independent Scrutinizer appointed.',
        'Inspect every notice defect, sustain the institutional shareholder’s procedural objection, confirm there is no physical assembly quorum for Postal Ballot, and record the Scrutinizer-verified outcome.',
      ],
      keyObjective:
        'Flag the unlawful physical show-of-hands mode for a >200-member mandatory Rule 22(16) item, 14-day vs 30-day dispatch window, and missing Scrutinizer appointment; sustain the objection; select Postal Ballot voting mode; and record compliant minutes including MGT-14 filing.',
    },
    notice: {
      noticeDate: '2028-06-04',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's10-l1',
          label: 'Heading',
          text: 'NOTICE TO MEMBERS (320 MEMBERS) — SPECIAL RESOLUTION FOR ALTERATION OF OBJECTS CLAUSE OF MOA',
          isDefective: false,
        },
        {
          id: 's10-l2',
          label: 'Mode of Voting',
          text: 'Business shall be transacted strictly by physical Show of Hands at a general meeting (no postal ballot or e-voting facility).',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'For a company with >200 members, alteration of MOA objects under Sec. 110 & Rule 22(16) must be transacted via Postal Ballot (or via e-voting facility u/s 108 if provided at a general meeting).',
          citation: 'Sec. 110(1) & Rule 22(16), MGT Rules, 2014',
        },
        {
          id: 's10-l3',
          label: 'Ballot Return Window',
          text: 'Dispatch date 04 Jun 2028; ballots close 18 Jun 2028 (14 days allowed to members for assent/dissent).',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Rule 22(10) requires giving members 30 days from the date of dispatch of notice to send their assent or dissent in writing.',
          citation: 'Rule 22(10), MGT Rules, 2014',
        },
        {
          id: 's10-l4',
          label: 'Scrutinizer & Report',
          text: 'Votes will be counted informally by the promoter’s PA; no independent Scrutinizer is appointed and no MGT-14 is scheduled.',
          isDefective: true,
          defectType: 'missing_explanatory_statement',
          defectExplanation:
            'Rule 22(5) mandates appointing an independent Scrutinizer (who is not in employment of the company), submitting report within 7 days of close (Rule 22(9)), and filing Special Resolution in Form MGT-14 within 30 days.',
          citation: 'Rule 22(5)/(9) & Sec. 117',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s10-chair',
        role: 'Chairperson (Non-Voting)',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'att-s10-scrut',
        role: 'Independent Scrutinizer',
        name: 'Engagement Partner Vikram Rao',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
      {
        id: 'att-s10-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-s10-sh1',
        role: 'Retail Postal Assents',
        name: 'Retail Ballot Pool (Assent)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: true,
        sharesHeld: 1800000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s10-sh2',
        role: 'Domestic Fund Assents',
        name: 'Bharatiya Equity Trust',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: true,
        sharesHeld: 700000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s10-sh3',
        role: 'Institutional Pool (Dissent)',
        name: 'Apex Institutional Fund',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: false,
        canVote: true,
        sharesHeld: 500000,
        ledgerSource: 'member',
        objection: {
          text: 'With 320 members, you cannot force a physical show-of-hands vote with a 14-day window and no independent Scrutinizer on a mandatory Rule 22(16) objects alteration!',
          legalPoint:
            'Sec. 110 & Rule 22 mandate postal ballot (or e-voting u/s 108), a 30-day dispatch/assent window, and an independent Scrutinizer for companies with >200 members.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 110 & Rule 22(5)/(10)/(16)',
          csAdvice:
            'Sustain! Note that OPCs and companies with ≤200 members are exempt under Rule 22(16) proviso, but at 320 members full Rule 22 compliance is mandatory.',
        },
      },
    ],
    resolution: {
      title: 'Special Resolution by Postal Ballot — Alteration of MOA Objects Clause',
      type: 'Special',
      text: 'RESOLVED THAT pursuant to Sec. 13 & Sec. 110 of the Companies Act, 2013 read with Rule 22, the Objects Clause of the Memorandum of Association be altered as set out in the explanatory statement, subject to curing dispatch window and Scrutinizer appointment.',
    },
    quorumRule: {
      kind: 'postal_ballot',
      description: 'No physical assembly quorum applies to a Postal Ballot u/s 110 — deemed passed if requisite majority assents.',
      citation: 'Sec. 110 & Rule 22, MGT Rules, 2014',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'adj-pb-redispatch',
      adjournmentOptions: [
        {
          id: 'adj-pb-redispatch',
          label: 'No physical adjournment — re-dispatch 30-day notice with Scrutinizer.',
          isCorrect: true,
          feedback: 'Correct — Postal Ballots have no physical quorum or adjournment; cure via fresh compliant 30-day dispatch.',
        },
        {
          id: 'adj-pb-hands',
          label: 'Convert immediately into a physical Show of Hands with 3 members present today.',
          isCorrect: false,
          feedback: 'Incorrect — violates Rule 22(16) for a company with >200 members without e-voting.',
        },
        {
          id: 'adj-pb-pa-count',
          label: 'Have promoter PA tally emails and close on day 14.',
          isCorrect: false,
          feedback: 'Incorrect — breaches Rule 22(5) independent Scrutinizer and Rule 22(10) 30-day window rules.',
        },
      ],
    },
    voting: {
      expectedMode: 'postal_ballot',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Share-weighted Postal Ballot tally: 25,00,000 shares FOR (83%) vs 5,00,000 AGAINST (17%) → ≥75% Special Resolution threshold met. File MGT-14 within 30 days.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm10-dtv',
          label: 'Date, Mode & Member Base',
          keywords: ['18 jun', '2028', 'postal ballot', '320', 'ahmedabad'],
          weight: 4,
          hint: 'Include 18 Jun 2028, Postal Ballot mode, and 320-member threshold context.',
        },
        {
          id: 'm10-rule',
          label: 'Rule 22(16) & Show-of-Hands Trap',
          keywords: ['rule 22', '110', 'show of hands', '200', 'objects'],
          weight: 4,
          hint: 'Cite Sec. 110 & Rule 22(16) mandatory ballot for >200 members (rejecting physical show of hands).',
        },
        {
          id: 'm10-win',
          label: '30-Day Window & Scrutinizer',
          keywords: ['30', '14', 'scrutinizer', 'vikram', 'sustain'],
          weight: 4,
          hint: 'Note sustaining the objection on 14 vs 30-day window and independent Scrutinizer appointment.',
        },
        {
          id: 'm10-quorum',
          label: 'No Physical Quorum',
          keywords: ['no physical', 'quorum', 'not applicable', 'deemed'],
          weight: 4,
          hint: 'Record that physical assembly quorum does not apply to a Postal Ballot.',
        },
        {
          id: 'm10-vote',
          label: 'Special Resolution Tally & MGT-14',
          keywords: ['83%', 'special', 'passed', 'mgt-14', '75%'],
          weight: 4,
          hint: 'Record 83% FOR Special Resolution outcome and Form MGT-14 filing requirement.',
        },
      ],
      modelMinutes:
        'Summary Record of Postal Ballot Proceedings u/s 110 & Rule 22 (Close: 18 Jun 2028, Registered Office, Ahmedabad; 320 members > 200 exemption threshold). Mandatory Rule 22(16) item: Alteration of MOA Objects Clause. Apex Institutional Fund’s objection was sustained — physical show of hands without e-voting is barred, ballot window must be 30 days (not 14 days), and independent Scrutinizer Engagement Partner Vikram Rao must be appointed (Rule 22(5)) prior to re-dispatch. Physical quorum: Not applicable. Share-weighted Postal Ballot tally (25,00,000 FOR / 83% vs 5,00,000 AGAINST / 17%): Special Resolution PASSED (≥75%) subject to compliant 30-day window and filing Form MGT-14 within 30 days.',
    },
    citations: ['Sec. 110', 'Rule 22(5)/(9)/(10)/(16), MGT Rules, 2014', 'Sec. 117 (MGT-14)'],
    consequences: {
      passNote: 'Mandatory Postal Ballot workflow, 30-day window, and Scrutinizer rules correctly enforced.',
      failNote: 'Compliance flag raised on Sec. 110 Postal Ballot procedure.',
    },
  },

  // ==========================================================
  // SCENARIO 11: BUYBACK GENERAL MEETING (Sec. 68 & Rule 17)
  // ==========================================================
  {
    id: 'mtg-s11-buyback-meeting',
    code: 'M11',
    title: 'Buyback Meeting — >10% Equity Buyback (Sec. 68)',
    subtitle: 'Sec. 68(2)(b) Special Resolution · SH-9 solvency declaration & 2:1 debt-equity cap',
    meetingTypeId: 'buyback_meeting',
    meetingKindLabel: 'Buyback General Meeting',
    eventDate: '2028-07-19',
    meetingTime: '03:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    briefing: {
      fromName: 'Nikhil Verma',
      fromTitle: 'Chief Financial Officer',
      subject: 'Proposed 18% Equity Share Buyback — Draft Notice & Solvency Checklist',
      date: '2028-07-08',
      body: [
        'Aarav proposes buying back 18% of its paid-up equity share capital and free reserves from existing shareholders (post-buyback debt-equity ratio stays within 2:1).',
        'A draft notice dated 08 Jul 2028 for a meeting on 19 Jul 2028 claims a Board Resolution alone authorizes the 18% buyback and omits the Sec. 68(3) explanatory statement and SH-9 Declaration of Solvency.',
        'Flag all three notice defects, sustain the minority angel holder’s objection, verify GM quorum u/s 103, conduct a share-weighted Poll, and record compliant buyback minutes.',
      ],
      keyObjective:
        'Flag the invalid Board-Resolution-only authority for an 18% buyback (Sec. 68(2)(b) requires SR above 10%, max 25%), missing Sec. 68(3)/SH-9 disclosures, and 10-day short notice; sustain the objection; pass the SR on Poll; and list MGT-14, SH-9 & SH-11 filings.',
    },
    notice: {
      noticeDate: '2028-07-08',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's11-l1',
          label: 'Heading',
          text: 'NOTICE OF EXTRAORDINARY GENERAL MEETING — BUYBACK OF 18% PAID-UP EQUITY CAPITAL & FREE RESERVES',
          isDefective: false,
        },
        {
          id: 's11-l2',
          label: 'Resolution Authority',
          text: 'An 18% buyback may be completed solely by a Board Resolution without passing a Special Resolution of members.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Under Sec. 68(2)(b) proviso, a Board Resolution suffices ONLY up to 10% of paid-up equity capital and free reserves. Any buyback above 10% (up to 25% cap) requires a Special Resolution (≥75%).',
          citation: 'Sec. 68(2)(b) & (c)',
        },
        {
          id: 's11-l3',
          label: 'Explanatory Statement & SH-9',
          text: 'Sec. 68(3) explanatory disclosures and Form SH-9 Declaration of Solvency have been omitted from the meeting papers.',
          isDefective: true,
          defectType: 'missing_explanatory_statement',
          defectExplanation:
            'Sec. 68(3) requires full disclosure of necessity, class, amount, and time-limit (max 1 year); Sec. 68(6) requires filing Form SH-9 Declaration of Solvency verified by affidavit with ROC before buyback.',
          citation: 'Sec. 68(3) & (6) · Rule 17(3)',
        },
        {
          id: 's11-l4',
          label: 'Notice Period',
          text: 'Notice dated 08 Jul 2028 for meeting on 19 Jul 2028 (10 clear days’ notice, no 95% short-notice consent).',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Sec. 101(1) mandates 21 clear days’ notice for a general meeting unless ≥95% of voting members consent to shorter notice.',
          citation: 'Sec. 101(1)',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s11-chair',
        role: 'Chairman & Promoter (40%)',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 400000,
        ledgerSource: 'director',
      },
      {
        id: 'att-s11-md',
        role: 'Managing Director (30%)',
        name: 'Ananya Desai',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 300000,
        ledgerSource: 'director',
      },
      {
        id: 'att-s11-sh1',
        role: 'Institutional Investor (20%)',
        name: 'Growth Equity Fund II',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 200000,
        ledgerSource: 'member',
      },
      {
        id: 'att-s11-sh2',
        role: 'Minority Angel Holder (10%)',
        name: 'Vikramaditya Jain',
        silhouette: 'shareholder',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 100000,
        ledgerSource: 'member',
        objection: {
          text: 'An 18% buyback exceeds the 10% Board limit! You need a Special Resolution, Sec. 68(3) disclosures, a post-buyback 2:1 debt-equity confirmation, and Form SH-9 solvency declaration!',
          legalPoint:
            'Sec. 68(2)(b) mandates SR for >10% up to 25%; Sec. 68(2)(d) enforces ≤2:1 post-buyback debt-equity ratio; Sec. 68(6) mandates SH-9 solvency declaration; and SH-11 return of buyback must be filed within 30 days of completion.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 68(2)–(6) & Rule 17 SCD Rules',
          csAdvice:
            'Sustain! Put the Special Resolution formally to Poll only after recording full Sec. 68 compliance requirements (SH-9, MGT-14, 2:1 ratio, 1-year completion, SH-11).',
        },
      },
      {
        id: 'att-s11-cfo',
        role: 'CFO (Non-Voting)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Special Resolution — Buyback of 18% Equity Share Capital & Free Reserves (Sec. 68)',
      type: 'Special',
      text: 'RESOLVED THAT pursuant to Sec. 68(2)(b) and Rule 17, subject to curing notice defects, filing Form MGT-14 and SH-9 Declaration of Solvency, and maintaining post-buyback debt-equity ≤ 2:1, the company approve buyback of 18% paid-up equity capital and free reserves within 1 year.',
    },
    quorumRule: {
      kind: 'gm',
      description: 'Sec. 103 General Meeting quorum (2 members personally present for Pvt Ltd; 5/15/30 for Public Ltd).',
      citation: 'Sec. 103(1)(b) & Sec. 68(2)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-bb-next-week',
      adjournmentOptions: [
        {
          id: 'adj-bb-next-week',
          label: 'Adjourn to next week, same time/place (Sec. 103(2)); cure SH-9.',
          isCorrect: true,
          feedback: 'Correct — general meeting quorum adjournment rules apply u/s 103(2).',
        },
        {
          id: 'adj-bb-board',
          label: 'Bypass shareholders and execute the 18% buyback via Board Resolution u/s 68.',
          isCorrect: false,
          feedback: 'Incorrect — Board Resolution is capped at 10% u/s 68(2)(b) proviso.',
        },
        {
          id: 'adj-bb-skip-sh9',
          label: 'Proceed with buyback payout before Form SH-9.',
          isCorrect: false,
          feedback: 'Incorrect — SH-9 Declaration of Solvency must be filed before executing buyback u/s 68(6).',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Share-weighted Poll: 9,00,000 shares FOR (90%) vs 1,00,000 AGAINST (10%) → ≥75% Special Resolution threshold passed (subject to curing notice, MGT-14, SH-9 & SH-11 filings).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm11-dtv',
          label: 'Date, Time & Venue',
          keywords: ['19 jul', '2028', '03:00', 'ahmedabad', 'riverfront'],
          weight: 4,
          hint: 'Include 19 Jul 2028, 03:00 PM IST, Ahmedabad.',
        },
        {
          id: 'm11-sr',
          label: '18% Exceeds 10% BR Limit (SR Needed)',
          keywords: ['18%', '10%', '25%', 'special', '68(2)'],
          weight: 4,
          hint: 'State why 18% exceeds the 10% Board limit and requires Special Resolution u/s 68(2)(b).',
        },
        {
          id: 'm11-safeguard',
          label: 'SH-9 Solvency & 2:1 Ratio',
          keywords: ['sh-9', 'solvency', '2:1', 'debt-equity', 'sustain'],
          weight: 4,
          hint: 'Record sustaining minority objection on Form SH-9 Declaration of Solvency and 2:1 debt-equity cap.',
        },
        {
          id: 'm11-notice',
          label: 'Short Notice & Sec. 68(3) Disclosures',
          keywords: ['10', '21', 'short notice', '68(3)', 'explanatory'],
          weight: 4,
          hint: 'Record the 10-day vs 21-day notice defect and omitted Sec. 68(3) explanatory statement.',
        },
        {
          id: 'm11-vote',
          label: 'Poll Result & MGT-14 / SH-11',
          keywords: ['poll', '90%', 'passed', 'mgt-14', 'sh-11'],
          weight: 4,
          hint: 'Record share-weighted Poll tally (90% FOR, PASSED) plus MGT-14 and SH-11 return filings.',
        },
      ],
      modelMinutes:
        'Minutes of the EGM (Buyback u/s 68) held on 19 Jul 2028 at 03:00 PM IST at 402, Riverfront Commerce Tower, Ahmedabad. Quorum verified u/s 103. Defective notice recorded: 10 clear days vs 21 clear days (Sec. 101), omitted Sec. 68(3) explanatory statement, and erroneous claim that 18% buyback needs only a Board Resolution (capped at 10% u/s 68(2)(b); up to 25% requires Special Resolution). Minority holder Vikramaditya Jain’s objection was sustained: Form SH-9 Declaration of Solvency (Sec. 68(6)) and post-buyback 2:1 debt-equity compliance are mandatory. On share-weighted Poll (9,00,000 FOR / 90% vs 1,00,000 AGAINST / 10%), the Special Resolution was PASSED conditionally, with MGT-14 and SH-11 return of buyback to be filed within 30 days.',
    },
    citations: ['Sec. 68(2)–(6)', 'Rule 17, SCD Rules, 2014', 'Sec. 101', 'Sec. 117'],
    consequences: {
      passNote: 'Buyback Special Resolution limit, SH-9 solvency gate, and 2:1 debt-equity rules properly enforced.',
      failNote: 'Compliance flag raised on Sec. 68 buyback approval procedure.',
    },
  },

  // ==========================================================
  // SCENARIO 12: COMMITTEE OF CREDITORS (CoC) — IBC 2016
  // ==========================================================
  {
    id: 'mtg-s12-coc-meeting',
    code: 'M12',
    title: 'Committee of Creditors (CoC) — Sec. 28 Action (IBC)',
    subtitle: 'IBC Sec. 21, 24, 28 & CIRP Reg. 19/22/24 · Related-party bar & 66% vote share',
    meetingTypeId: 'coc_meeting',
    meetingKindLabel: 'Committee of Creditors',
    eventDate: '2028-08-25',
    meetingTime: '11:00 AM IST',
    venue: 'Resolution Professional Virtual Room & Ahmedabad Office (CIRP)',
    briefing: {
      fromName: 'Vikram Kulkarni, IP',
      fromTitle: 'Resolution Professional (IBBI-Reg.)',
      subject: '3rd CoC Meeting — Sec. 28 Interim Finance Approval (₹10.00 Cr Admitted Non-Related FC Debt)',
      date: '2028-08-23',
      body: [
        'In this CIRP governance drill, admitted non-related Financial Creditor (FC) claims total ₹10.00 Cr: National Industrial Bank (₹5.00 Cr / 50%), Deccan Commercial Bank (₹2.50 Cr / 25%), and Indusind Leasing (₹2.50 Cr / 25%). Promoter-group NBFC Mehta Promoters Finserv also claims ₹1.50 Cr.',
        'The draft notice dated 23 Aug 2028 calls the meeting in just 48 hours (without prior CoC approval to reduce the 5-day default notice), proposes counting Mehta Promoters Finserv in quorum/voting, and claims 51% approves a Sec. 28 action.',
        'Flag all three traps, sustain the FC’s procedural objection, overrule the related-party FC’s voting demand u/s 21(2), verify the 33% voting-share quorum, and record e-voting outcome + 48-hour minutes circulation.',
      ],
      keyObjective:
        'Flag 48-hr short notice (<5 days CIRP Reg. 19), related-party FC inclusion (barred u/s 21(2) proviso), and 51% vs 66% Sec. 28 supermajority; sustain the FC objection and overrule the related-party demand; confirm 100% ≥ 33% quorum; and record 75% e-voting approval with 48-hr minutes rule.',
    },
    notice: {
      noticeDate: '2028-08-23',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 's12-l1',
          label: 'Heading',
          text: 'NOTICE OF 3RD MEETING OF COMMITTEE OF CREDITORS (CoC) — INTERIM FINANCE APPROVAL u/s 28 IBC, 2016',
          isDefective: false,
        },
        {
          id: 's12-l2',
          label: 'Notice Period',
          text: 'Notice issued on 23 Aug 2028 for meeting on 25 Aug 2028 (48 hours’ notice; no prior CoC resolution reducing notice period).',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'CIRP Reg. 19(1) requires at least 5 days’ written notice. Notice may be reduced to not less than 24 hours ONLY if the CoC itself previously approved the shorter period (Reg. 19(2)).',
          citation: 'IBBI (CIRP) Reg. 19(1)–(2)',
        },
        {
          id: 's12-l3',
          label: 'Related-Party FC Inclusion',
          text: 'Mehta Promoters Finserv (Related-Party Financial Creditor, ₹1.50 Cr) shall be counted in CoC quorum and allotted voting share.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'First proviso to IBC Sec. 21(2) strictly bars any financial creditor who is a related party of the corporate debtor from any right of representation, participation, or voting in a CoC meeting.',
          citation: 'IBC 2016 Sec. 21(2) First Proviso',
        },
        {
          id: 's12-l4',
          label: 'Voting Share Threshold',
          text: 'Raising interim finance under Sec. 28 shall stand approved by a 51% routine majority of voting share.',
          isDefective: true,
          defectType: 'wrong_quorum',
          defectExplanation:
            'Section 28(3) requires at least 66% voting share for interim finance and other Sec. 28 actions (and Resolution Plan approval u/s 30(4)). Routine decisions use 51% u/s 21(8).',
          citation: 'IBC 2016 Sec. 28(3) & Sec. 30(4)',
        },
      ],
    },
    attendees: [
      {
        id: 'att-s12-rp',
        role: 'Resolution Professional (Chair)',
        name: 'Vikram Kulkarni, IP',
        silhouette: 'tribunal_registrar',
        stance: 'support',
        countsForQuorum: true,
        canVote: false,
        ledgerSource: 'external',
      },
      {
        id: 'att-s12-fc1',
        role: 'Financial Creditor (50% Share)',
        name: 'National Industrial Bank',
        silhouette: 'creditor',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 50000000,
        ledgerSource: 'charge_holder',
      },
      {
        id: 'att-s12-fc2',
        role: 'Financial Creditor (25% Share)',
        name: 'Deccan Commercial Bank',
        silhouette: 'creditor',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 25000000,
        ledgerSource: 'charge_holder',
      },
      {
        id: 'att-s12-fc3',
        role: 'Financial Creditor (25% Share)',
        name: 'Indusind Leasing',
        silhouette: 'creditor',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        isDebentureHolder: true,
        debentureValue: 25000000,
        ledgerSource: 'external',
        objection: {
          text: 'Only 48 hours’ notice was issued without a CoC resolution reducing the 5-day CIRP Reg. 19 period, and raising interim finance u/s 28 requires 66% voting share — not 51%!',
          legalPoint:
            'CIRP Reg. 19(1) mandates 5 days’ notice (reducible only by prior CoC vote), and IBC Sec. 28(3) requires ≥66% voting share.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'CIRP Reg. 19(1) & IBC Sec. 28(3)',
          csAdvice:
            'Sustain! Confirm the ≥66% threshold applies (and that notice shortfall must be waived/ratified or re-issued at 5 days).',
        },
      },
      {
        id: 'att-s12-rpfc',
        role: 'Related-Party FC (Barred)',
        name: 'Mehta Promoters Finserv',
        silhouette: 'md',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        isDebentureHolder: true,
        debentureValue: 15000000,
        ledgerSource: 'director',
        objection: {
          text: 'We advanced ₹1.50 Cr to the Corporate Debtor — we demand a seat, quorum count, and voting share in the CoC!',
          legalPoint:
            'Under the first proviso to IBC Sec. 21(2), a related-party financial creditor has NO right of representation, participation, or voting in a meeting of the CoC.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'IBC 2016 Sec. 21(2) First Proviso',
          csAdvice:
            'Overrule! Exclude Mehta Promoters Finserv from representation, quorum calculation, and voting share entirely.',
        },
      },
      {
        id: 'att-s12-obs',
        role: 'Suspended Director (Observer)',
        name: 'Suspended Board Rep.',
        silhouette: 'silent_observer',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
    ],
    resolution: {
      title: 'Sec. 28 Approval — Interim Finance of ₹2.00 Cr (≥66% CoC Voting Share)',
      type: 'Special',
      text: 'RESOLVED THAT pursuant to Sec. 28(1)(a) & (3) of the Insolvency and Bankruptcy Code, 2016, interim finance of ₹2.00 Cr is approved subject to ≥66% non-related Financial Creditor voting share and curing notice defect under CIRP Reg. 19.',
    },
    quorumRule: {
      kind: 'coc',
      description: 'At least 33% of voting share of non-related Financial Creditors present in person or via video/electronic means (CIRP Reg. 22(1)).',
      citation: 'IBC Sec. 21(2), Sec. 24 & CIRP Reg. 22(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-coc-next-day',
      adjournmentOptions: [
        {
          id: 'adj-coc-next-day',
          label: 'Auto-adjourn to same time/place next day (CIRP Reg. 22(2)).',
          isCorrect: true,
          feedback: 'Correct — CIRP Reg. 22(2) automatically adjourns an inquorate CoC meeting to the same time next day.',
        },
        {
          id: 'adj-coc-related',
          label: 'Include related-party FC (₹1.50 Cr) in quorum.',
          isCorrect: false,
          feedback: 'Incorrect — related-party FCs are strictly barred from CoC representation, quorum, and voting u/s 21(2).',
        },
        {
          id: 'adj-coc-director-vote',
          label: 'Let the Suspended Director vote on behalf of absent Financial Creditors.',
          isCorrect: false,
          feedback: 'Incorrect — suspended directors may attend u/s 24(3)(b) with NO voting right.',
        },
      ],
    },
    voting: {
      expectedMode: 'e_voting',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Admitted non-related FC voting share: National Industrial Bank (₹5.00 Cr / 50%) + Deccan Commercial Bank (₹2.50 Cr / 25%) = 75% FOR vs Indusind Leasing (₹2.50 Cr / 25%) AGAINST → ≥66% Sec. 28 supermajority threshold passed (related-party FC excluded).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm12-dtv',
          label: 'Date, Time & RP Chair',
          keywords: ['25 aug', '2028', '11:00', 'vikram', 'resolution professional'],
          weight: 4,
          hint: 'Include 25 Aug 2028, 11:00 AM IST, and Resolution Professional Vikram Kulkarni.',
        },
        {
          id: 'm12-quorum',
          label: '33% Voting-Share Quorum & Related-Party Bar',
          keywords: ['33%', '21(2)', 'related', 'overrul', 'mehta'],
          weight: 4,
          hint: 'Record 33% quorum rule (CIRP Reg. 22) and overruling Mehta Promoters Finserv u/s 21(2).',
        },
        {
          id: 'm12-notice',
          label: '48-Hr vs 5-Day Notice Defect',
          keywords: ['48', '5 day', 'reg. 19', 'sustain', 'notice'],
          weight: 4,
          hint: 'Note sustaining the objection on 48-hr short notice vs default 5-day CIRP Reg. 19 period.',
        },
        {
          id: 'm12-vote',
          label: '66% Supermajority & 75% Result',
          keywords: ['66%', '75%', 'e-voting', 'sec. 28', 'passed'],
          weight: 4,
          hint: 'Record Sec. 28 66% threshold (not 51%) and 75% FOR e-voting result.',
        },
        {
          id: 'm12-circ',
          label: 'Minutes Circulation Within 48 Hours',
          keywords: ['48 hour', 'circulat', 'reg. 24', 'suspended'],
          weight: 4,
          hint: 'Record CIRP Reg. 24(7) requirement to circulate minutes within 48 hours and note suspended director non-voting attendance.',
        },
      ],
      modelMinutes:
        'Minutes of the 3rd Meeting of the Committee of Creditors (CoC) chaired by Resolution Professional Vikram Kulkarni, IP on 25 Aug 2028 at 11:00 AM IST (virtual & Ahmedabad). Admitted non-related FC voting share represented: 100% (exceeds 33% quorum u/CIRP Reg. 22(1)); Suspended Director attended without voting right u/s 24(3)(b). Mehta Promoters Finserv (related-party FC, ₹1.50 Cr) objection overruled and excluded from quorum/voting u/s 21(2) first proviso. Indusind Leasing’s objection sustained regarding 48-hour notice vs default 5-day period (CIRP Reg. 19(1)) and Sec. 28 requiring ≥66% voting share (not 51%). On e-voting: National Industrial Bank (50%) + Deccan Commercial Bank (25%) = 75% FOR vs Indusind Leasing (25%) AGAINST — Sec. 28 interim finance resolution PASSED (≥66%). Minutes to be circulated to all participants within 48 hours per CIRP Reg. 24(7).',
    },
    citations: ['IBC 2016 Sec. 21(2)', 'Sec. 24(3)(b)', 'Sec. 28(3)', 'CIRP Reg. 19, 22 & 24(7)'],
    consequences: {
      passNote: 'CoC related-party exclusion, 33% quorum, 66% Sec. 28 threshold, and 48-hr minutes rule accurately enforced.',
      failNote: 'Compliance flag raised on IBC CoC governance procedure.',
    },
  },
];

/**
 * Dynamically enriches scenario attendees from the live CompanyLedger
 * (directors, KMP, members, debentures, and Dept 3 active charge).
 */
export function buildLiveAttendeesFromLedger(
  scenario: MeetingScenario,
  ledger: CompanyLedger
): { attendees: ShadowAttendee[]; ledgerLinks: string[] } {
  const ledgerLinks: string[] = [];
  const activeCharges = (ledger.registers.chargeRecords ?? []).filter(
    (c) => c.status === 'active' || c.status === 'modified'
  );
  const debentures = ledger.capital.debentures ?? [];
  const memberCount = ledger.registers.members.length > 0 ? 15 : ledger.capital.capTable.length;

  ledgerLinks.push(`Paid-up Capital: ₹${ledger.constitution.paidUpCapital.toLocaleString('en-IN')}`);
  ledgerLinks.push(`Active Directors: ${ledger.directors.filter((d) => d.status === 'Active').length}`);
  ledgerLinks.push(`Members (MGT-1): ${memberCount} (post-D2 baseline)`);
  if (debentures.length > 0) {
    ledgerLinks.push(`Dept 3 NCDs: ${debentures.map((d) => `${d.series} (₹${d.amount.toLocaleString('en-IN')})`).join(', ')}`);
  }
  if (activeCharges.length > 0) {
    ledgerLinks.push(
      `Active Charge: ${activeCharges.map((c) => `${c.chargeHolder} (₹${c.amount.toLocaleString('en-IN')})`).join(', ')}`
    );
  }

  const attendees = scenario.attendees.map((att) => {
    if (att.ledgerSource === 'charge_holder' && activeCharges.length > 0) {
      const ch = activeCharges[0];
      return {
        ...att,
        name: `${ch.chargeHolder} Covenant Check`,
      };
    }
    if (att.ledgerSource === 'director') {
      const matched = ledger.directors.find((d) =>
        att.name.toLowerCase().includes(d.name.split(' ')[0].toLowerCase())
      );
      if (matched) {
        return {
          ...att,
          name: matched.name,
          isInterested: att.isInterested || matched.interestDisclosures.length > 0,
        };
      }
    }
    if (att.ledgerSource === 'kmp') {
      const cfo = ledger.kmp.find((k) => k.role === 'CFO' && k.status === 'Active');
      if (cfo && att.silhouette === 'cfo') {
        return { ...att, name: cfo.name };
      }
    }
    return att;
  });

  return { attendees, ledgerLinks };
}
