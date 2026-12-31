import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec118VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.12 — Section 118: Minutes of General Meeting.
 */
export const SEC118_MINUTES_VERIFICATION: Sec118VerificationEntry[] = [
  {
    id: 'v-sec118-30days',
    citation: 'Sec. 118(1) — 30-Day Preparation',
    ruleTitle: 'Prepared & Signed Within 30 Days of Conclusion of Meeting',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Every company must cause minutes of the proceedings of every general meeting to be prepared and signed in such manner as may be prescribed and kept within 30 days of the conclusion of every such meeting concerned (or passing of resolution by postal ballot).',
    sourceVerification:
      'Companies Act, 2013 Sec. 118(1) (w.e.f. 01-04-2014).',
  },
  {
    id: 'v-icsi-ss2',
    citation: 'ICSI SS-2 (Revised) — Sec. 118(10)',
    ruleTitle: 'Secretarial Standard on General Meetings Mandatory',
    status: 'VERIFIED',
    effectiveFrom: '2017-10-01',
    note: 'Sec. 118(10) mandates every company to observe Secretarial Standards specified by ICSI and approved by the Central Government. SS-2 (Revised, w.e.f. 01-10-2017) prescribes mandatory contents of General Meeting minutes: date, time, venue, attendance (members, directors, KMP, auditors), quorum, resolutions, decisions, and voting results.',
    sourceVerification:
      'Companies Act, 2013 Sec. 118(10) & ICSI Secretarial Standard SS-2 (Revised, w.e.f. 01-10-2017).',
  },
  {
    id: 'v-rule25-ma',
    citation: 'Rule 25 (M&A Rules, 2014)',
    ruleTitle: 'Minute Book Maintenance, Signing & Safe Custody',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current wording: Rule 25 prescribes distinct minute books for GM/Board/Committees, consecutive numbering of pages, no pasting/attachment, signing of each page and last page dated by the Chairman of the same meeting (or succeeding director if dead/unable), permanent preservation, and custody with CS or authorized director.',
    sourceVerification:
      'Companies (Management & Administration) Rules, 2014, Rule 25 (G.S.R. 260(E)) — verify latest amendments.',
  },
];

const SS2_NINE_ELEMENT_CHECKLIST = [
  { id: 'ss2-date', label: 'Date of meeting', keywords: ['2030', 'december', 'january', 'date', 'dec', 'jan'] },
  { id: 'ss2-time', label: 'Time of meeting', keywords: ['am', 'pm', 'ist', 'time', '11:00', '03:00', '3:00'] },
  { id: 'ss2-venue', label: 'Venue / Registered Office', keywords: ['ahmedabad', 'riverfront', 'registered office', 'venue'] },
  { id: 'ss2-members', label: 'Record of members present', keywords: ['member', 'present', 'quorum'] },
  { id: 'ss2-directors', label: 'Record of directors present', keywords: ['director', 'chairman', 'meera', 'ravi'] },
  { id: 'ss2-kmp-aud', label: 'Record of KMP / Auditors present', keywords: ['cs', 'cfo', 'auditor', 'kavita', 'krishnan', 'kmp'] },
  { id: 'ss2-res', label: 'Resolutions tabled', keywords: ['resolution', 'resolved', 'ordinary', 'special'] },
  { id: 'ss2-dec', label: 'Decisions on each item', keywords: ['decision', 'approved', 'adopted', 'item', 'noted'] },
  { id: 'ss2-vote', label: 'Voting result', keywords: ['vote', 'voting', 'passed', 'for', 'against', 'show of hands', 'poll'] },
];

/**
 * Module M5.12 — Section 118: Minutes of General Meeting (2 playable scenarios)
 * Full bustling cast (8 silhouettes, 3 objecting per meeting, 4 discussion items each).
 * Interaction: Player drafts minutes in Stage 6 with live SS-2 completeness checker & Chairman signature.
 * Ledger writes: meetings[] entry with minutes, minutesPreparedDays, signedByChairman.
 * Compliance flag 'minutes_delayed' logged whenever minutesPreparedDays > 30.
 */
export const SEC118_MINUTES_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.12-A: MINUTES CONTENT — SEC. 118(1) & ICSI SS-2
  // ==========================================================
  {
    id: 'm512-minutes-content',
    moduleCode: 'M5.12',
    code: 'M5.12-A',
    title: 'Minutes Content — Incomplete SS-2 Draft',
    subtitle: 'Sec. 118(1) & (10) · ICSI SS-2 · Add missing attendance, KMP/auditor, decisions & voting result',
    meetingTypeId: 'egm',
    meetingKindLabel: 'EGM',
    eventDate: '2030-12-05',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Board of Directors (Sec. 100(1))',
    chairmanName: 'Ravi Mehta',
    minutesAudit: {
      incompleteDraft:
        'Meeting of Aarav Technologies held on 05 December 2030 at Ahmedabad. Everyone agreed to approve the resolution.',
      preparedDaysDefault: 18,
      maxDaysAllowed: 30,
      signedByChairmanDefault: true,
      ss2Checklist: SS2_NINE_ELEMENT_CHECKLIST,
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Draft Minutes Audit — Missing Mandatory Sec. 118(1) & SS-2 Elements!',
      date: '2030-12-05',
      body: [
        'A junior clerk prepared a **two-line draft** of the EGM minutes: *“Meeting of Aarav Technologies held on 05 December 2030 at Ahmedabad. Everyone agreed to approve the resolution.”*',
        'That draft omits **time, venue details, members present, directors present, KMP/auditors present, resolution text, decisions on each item, and voting result** — violating **Sec. 118(1) & ICSI SS-2 (Revised)**!',
        'Flag the defective notice/draft minutes line, rule on all **3 objections**, then use **Stage 6’s live SS-2 Completeness Checker** to record complete, compliant minutes within **30 days** (18 days default) and signed by the Chairman.',
      ],
      keyObjective:
        'Flag the incomplete draft minutes defect, rule on 3 objections, satisfy all **9 SS-2 elements** in the Stage 6 Minutes editor, and confirm Chairman signature within **30 days**.',
    },
    notice: {
      noticeDate: '2030-11-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm512a-l1',
          label: 'Meeting Date, Time & Venue',
          text: 'EGM OF AARAV TECHNOLOGIES PRIVATE LIMITED — Thursday, 05 December 2030 at 11:00 AM IST, 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009.',
          isDefective: false,
        },
        {
          id: 'm512a-l2',
          label: 'Draft Minutes Clause (Trap)',
          text: '“Minutes Policy Note: To keep the Minute Book short, General Meeting minutes need only record ‘Everyone agreed to approve the resolution’ — omitting time, directors, KMP/auditors, item-wise decisions, and exact voting results.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Sec. 118(1) read with ICSI SS-2 (Revised) strictly requires General Meeting minutes to contain: date, time, venue, members present, directors present, KMP/auditors present, resolutions, decisions on each item, and voting result.',
          citation: 'Sec. 118(1) & (10) · SS-2 Para 17',
        },
        {
          id: 'm512a-l3',
          label: 'Business Item',
          text: 'Ordinary Resolution approving renewal of cloud infrastructure vendor contract (₹18L/year).',
          isDefective: false,
        },
        {
          id: 'm512a-l4',
          label: 'Signing & Preservation (Rule 25)',
          text: 'Prepared within 18 days and signed on each page (last page dated) by the Chairman of the meeting.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm512a-chair',
        role: 'Chairman & MD',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 30000,
        ledgerSource: 'member',
      },
      {
        id: 'm512a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'The two-line draft minutes omit time, directors, KMP/auditors, item-wise decisions, and voting results! Under Sec. 118(10) & SS-2, incomplete minutes expose us to RoC penalties.',
          legalPoint: 'Mandatory SS-2 contents of General Meeting minutes',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 118(1) & (10) · SS-2',
          csAdvice:
            'Sustain the CS! Every General Meeting Minute Book entry must contain date, time, venue, attendance (members, directors, KMP, auditor), resolutions, decisions on each item, and voting result.',
        },
      },
      {
        id: 'm512a-cfo',
        role: 'Chief Financial Officer',
        name: 'Vikram Deshmukh',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Isn’t “Everyone agreed” enough for our private company Minute Book instead of recording voting mode and counts?',
          legalPoint: '“Everyone agreed” is non-compliant with SS-2',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 118(10) · SS-2 Para 17.2',
          csAdvice:
            'Overrule the CFO. SS-2 applies to both public and private companies and requires recording the voting mode, decision on each item, and exact voting result.',
        },
      },
      {
        id: 'm512a-id',
        role: 'Independent Director',
        name: 'Meera Nair',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm512a-auditor',
        role: 'Statutory Auditor',
        name: 'S. Krishnan, FCA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Record my attendance (Statutory Auditor) and the KMP present in the minutes — Rule 25 & SS-2 require accurate attendance records for audit trail verification.',
          legalPoint: 'Attendance of KMP & Statutory Auditor in minutes',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Rule 25 · SS-2 Para 17.2.1',
          csAdvice:
            'Sustain the Auditor. Recording members, directors, KMP, and Statutory Auditor presence establishes a verifiable audit trail.',
        },
      },
      {
        id: 'm512a-m1',
        role: 'Majority Promoter Bloc',
        name: 'Patel Holdings',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 25000,
        ledgerSource: 'member',
      },
      {
        id: 'm512a-m2',
        role: 'Angel Investor',
        name: 'Rohan Desai',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 15000,
        ledgerSource: 'member',
      },
      {
        id: 'm512a-m3',
        role: 'Employee Shareholder',
        name: 'Karan Joshi',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 10000,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Renewal of Cloud Infrastructure Contract (₹18L/year)',
      type: 'Ordinary',
      text: 'RESOLVED THAT the renewal of the cloud infrastructure vendor contract at ₹18,00,000 per annum be and is hereby approved as an Ordinary Resolution.',
    },
    discussionItems: [
      {
        id: 'm512a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Header Details — Date, Time & Venue',
        summary: 'Confirm 05 December 2030, 11:00 AM IST, 402 Riverfront Commerce Tower, Ahmedabad.',
        section: 'SS-2 Para 17.2',
        raisedBy: 'Kavita Rao (CS)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm512a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Attendance Register — Members, Directors, KMP & Auditor',
        summary: 'List Ravi Mehta (Chairman), Meera Nair (ID), Kavita Rao (CS), Vikram Deshmukh (CFO), S. Krishnan (Auditor), and 4 members.',
        section: 'Sec. 118(1) · SS-2',
        raisedBy: 'S. Krishnan, FCA',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm512a-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Approve Cloud Vendor Contract Renewal',
        summary: 'Ordinary Resolution passed by Show of Hands (4 For : 0 Against).',
        section: 'Sec. 107 · Sec. 114(1)',
        raisedBy: 'Vikram Deshmukh (CFO)',
        resolutionType: 'Ordinary',
      },
      {
        id: 'm512a-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Minute Book Signing & Custody (Rule 25)',
        summary: 'Initial each page, date last page, sign by Chairman within 30 days (prepared in 18 days).',
        section: 'Rule 25 (VERIFY)',
        raisedBy: 'Ravi Mehta (Chairman)',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Private company quorum = 2 members personally present. 4 members present.',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m512a-ok',
      adjournmentOptions: [
        {
          id: 'adj-m512a-ok',
          label: 'Rewrite SS-2 minutes with all 9 mandatory elements.',
          isCorrect: true,
          feedback: 'Correct — ensure date, time, venue, members, directors, KMP/auditor, resolutions, decisions, and voting result are all logged.',
        },
        {
          id: 'adj-m512a-short',
          label: 'Keep the two-line “Everyone agreed” summary to save paper.',
          isCorrect: false,
          feedback: 'Incorrect — violates Sec. 118(1), Sec. 118(10), and ICSI SS-2 (Revised).',
        },
        {
          id: 'adj-m512a-skip',
          label: 'Skip director, KMP & auditor presence.',
          isCorrect: false,
          feedback: 'Incorrect — SS-2 requires complete attendance records.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Ordinary Resolution passed unanimously on Show of Hands (4 For : 0 Against) — record full voting mode and result in Stage 6 minutes.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm512a-min-hdr',
          label: 'Date, time & venue',
          keywords: ['dec', '11:00', 'ahmedabad'],
          weight: 5,
          hint: 'Include 05 December 2030, 11:00 AM IST, and Ahmedabad Registered Office venue.',
        },
        {
          id: 'm512a-min-att',
          label: 'Members, directors, KMP & auditor present',
          keywords: ['member', 'director', 'auditor', 'cs'],
          weight: 5,
          hint: 'Record attendance of members, directors, KMP (CS/CFO), and Statutory Auditor.',
        },
        {
          id: 'm512a-min-res',
          label: 'Resolution & item-wise decision',
          keywords: ['resolution', 'cloud', 'approved', 'decision'],
          weight: 5,
          hint: 'Record the cloud contract resolution and decision on each item.',
        },
        {
          id: 'm512a-min-vote',
          label: 'Voting mode & result (passed)',
          keywords: ['show of hands', 'passed', 'vote'],
          weight: 5,
          hint: 'State Show of Hands voting result (4 For : 0 Against, PASSED).',
        },
      ],
      modelMinutes:
        'MINUTES OF THE EGM OF AARAV TECHNOLOGIES PRIVATE LIMITED held on 05 December 2030 at 11:00 AM IST at 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 (Registered Office). Present: Members — Ravi Mehta, Patel Holdings, Rohan Desai, Karan Joshi (quorum of 4 met); Directors — Ravi Mehta (Chairman) and Meera Nair (ID); KMP — Kavita Rao (CS) and Vikram Deshmukh (CFO); Auditor — S. Krishnan, FCA. Decisions on each item: Item 1–2 noted; Item 3 — Ordinary Resolution approving renewal of the cloud infrastructure contract (₹18L/year) was put to vote by Show of Hands and declared PASSED (4 For : 0 Against). Signed by Chairman within 18 days per Sec. 118(1) & ICSI SS-2.',
    },
    citations: ['Sec. 118(1)', 'Sec. 118(10)', 'ICSI SS-2 (Revised)', 'Rule 25'],
    consequences: {
      passNote: 'Complete SS-2 minutes recorded (`minutesPreparedDays: 18`, `signedByChairman: true`).',
      failNote: 'Incomplete minutes omit mandatory Sec. 118(1) & ICSI SS-2 particulars.',
    },
  },

  // ==========================================================
  // M5.12-B: MINUTES TIMELINE — 45 DAYS DELAYED (> 30 DAYS)
  // ==========================================================
  {
    id: 'm512-minutes-timeline',
    moduleCode: 'M5.12',
    code: 'M5.12-B',
    title: 'Minutes Timeline — Prepared 45 Days Later',
    subtitle: 'Sec. 118(1) · Statutory 30-day preparation & signing limit breached — flag `minutes_delayed`',
    meetingTypeId: 'egm',
    meetingKindLabel: 'EGM',
    eventDate: '2031-01-10',
    meetingTime: '03:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Board of Directors (Sec. 100(1))',
    chairmanName: 'Ravi Mehta',
    minutesAudit: {
      preparedDaysDefault: 45,
      maxDaysAllowed: 30,
      signedByChairmanDefault: false,
      ss2Checklist: SS2_NINE_ELEMENT_CHECKLIST,
    },
    briefing: {
      fromName: 'S. Krishnan, FCA',
      fromTitle: 'Statutory Auditor (Secretarial Audit Finding)',
      subject: 'Sec. 118(1) Delay Breach — Minutes Prepared 45 Days After Conclusion of Meeting!',
      date: '2031-01-10',
      body: [
        'Our EGM concluded on **10 January 2031**, yet the draft minutes were prepared **45 days later (24 February 2031)** and remain **unsigned by the Chairman**!',
        'Under **Sec. 118(1)**, minutes MUST be prepared and signed within **30 days** of the conclusion of the meeting (by **09 February 2031**).',
        'Flag the delayed timeline clause in Stage 2, rule on all **3 objections**, enter complete SS-2 minutes in Stage 6, leave **`minutesPreparedDays: 45`** logged so the ledger records the **`minutes_delayed`** compliance flag, and note the statutory breach.',
      ],
      keyObjective:
        'Flag the **45-day breach** against Sec. 118(1)’s **30-day limit**, sustain the Auditor’s objection, record SS-2 compliant minutes with **`minutesPreparedDays: 45`**, and trigger the **`minutes_delayed`** compliance flag.',
    },
    notice: {
      noticeDate: '2030-12-15',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm512b-l1',
          label: 'Meeting Date, Time & Venue',
          text: 'EGM OF AARAV TECHNOLOGIES PRIVATE LIMITED — Friday, 10 January 2031 at 3:00 PM IST, 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009.',
          isDefective: false,
        },
        {
          id: 'm512b-l2',
          label: 'Minutes Preparation Schedule (Trap)',
          text: '“Minutes of this meeting shall be prepared and placed in the Minute Book 45 days after conclusion (24 February 2031) and may remain unsigned until next year’s AGM.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Sec. 118(1) strictly requires minutes to be prepared, entered, and signed within 30 days of the conclusion of the meeting (by 09 February 2031). 45 days breaches Sec. 118(1) and attracts penalties u/s 118(11) & `minutes_delayed` flag.',
          citation: 'Sec. 118(1) & (11) · Rule 25',
        },
        {
          id: 'm512b-l3',
          label: 'Business Item',
          text: 'Ordinary Resolution approving appointment of internal auditor for FY 2030–31.',
          isDefective: false,
        },
        {
          id: 'm512b-l4',
          label: 'Evidentiary Value Warning',
          text: 'Only minutes kept in accordance with Sec. 118 serve as prima facie evidence of proceedings u/s 118(7)–(8).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm512b-chair',
        role: 'Chairman & MD',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 30000,
        ledgerSource: 'member',
      },
      {
        id: 'm512b-auditor',
        role: 'Statutory Auditor',
        name: 'S. Krishnan, FCA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'I object! Preparing minutes 45 days after the meeting violates the mandatory 30-day deadline under Sec. 118(1), and leaving them unsigned destroys their evidentiary value u/s 118(7)–(8).',
          legalPoint: '45-day breach of Sec. 118(1) 30-day deadline',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 118(1), (7) & (11)',
          csAdvice:
            'Sustain the Auditor! Log the 45-day delay (`minutes_delayed`) honestly — backdating minutes to fake 30-day compliance is a serious offence under Sec. 448/SS-2.',
        },
      },
      {
        id: 'm512b-cfo',
        role: 'Chief Financial Officer',
        name: 'Vikram Deshmukh',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Why not just backdate the Chairman’s signature to 05 February 2031 so it looks like we hit 30 days?',
          legalPoint: 'Prohibition on backdating minutes / false statements',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 118(11) · Sec. 448',
          csAdvice:
            'Overrule the CFO immediately! Backdating minutes constitutes falsification and attracts severe liability under Sec. 118(11) and Sec. 448. Record the true date (45 days) and remediate.',
        },
      },
      {
        id: 'm512b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Rule 25 also requires consecutive page numbering, permanent preservation, and safe custody of the Minute Book with the CS.',
          legalPoint: 'Rule 25 custody & formatting safeguards (VERIFY)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Rule 25 (M&A Rules, 2014)',
          csAdvice:
            'Sustain the CS. Record the Rule 25 custody & signing obligations (marked VERIFY for latest wording).',
        },
      },
      {
        id: 'm512b-id',
        role: 'Independent Director',
        name: 'Meera Nair',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm512b-m1',
        role: 'Majority Promoter Bloc',
        name: 'Patel Holdings',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 25000,
        ledgerSource: 'member',
      },
      {
        id: 'm512b-m2',
        role: 'Angel Investor',
        name: 'Rohan Desai',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 15000,
        ledgerSource: 'member',
      },
      {
        id: 'm512b-m3',
        role: 'Employee Shareholder',
        name: 'Karan Joshi',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 10000,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Appointment of Internal Auditor — FY 2030–31 (Minutes Delayed 45d)',
      type: 'Ordinary',
      text: 'RESOLVED THAT the appointment of the Internal Auditor for FY 2030–31 be approved as an Ordinary Resolution. (Compliance Note: Minutes prepared 45 days after conclusion — breach of Sec. 118(1) 30-day limit.)',
    },
    discussionItems: [
      {
        id: 'm512b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: '30-Day Preparation Deadline Check (Sec. 118(1))',
        summary: 'Meeting concluded 10 Jan 2031 → due 09 Feb 2031; prepared 45 days later (24 Feb 2031).',
        section: 'Sec. 118(1)',
        raisedBy: 'S. Krishnan, FCA',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm512b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Reject Backdating Suggestion',
        summary: 'Record actual date honestly; never backdate signatures to evade `minutes_delayed`.',
        section: 'Sec. 118(11) · Sec. 448',
        raisedBy: 'Vikram Deshmukh (CFO)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm512b-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Appointment of Internal Auditor (FY 2030–31)',
        summary: 'Ordinary Resolution passed by Show of Hands (4 For : 0 Against).',
        section: 'Sec. 138 · Sec. 114(1)',
        raisedBy: 'Ravi Mehta (Chairman)',
        resolutionType: 'Ordinary',
      },
      {
        id: 'm512b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Rule 25 Custody & Signing Review (VERIFY)',
        summary: 'Consecutive pagination, permanent preservation, Chairman signature & CS custody.',
        section: 'Rule 25 (VERIFY)',
        raisedBy: 'Kavita Rao (CS)',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Private company quorum = 2 members personally present. 4 members present.',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m512b-flag',
      adjournmentOptions: [
        {
          id: 'adj-m512b-flag',
          label: 'Log 45d delay (`minutes_delayed`); no backdating.',
          isCorrect: true,
          feedback: 'Correct — Sec. 118(1) sets a strict 30-day limit; record the actual 45-day breach cleanly.',
        },
        {
          id: 'adj-m512b-back',
          label: 'Backdate the Chairman’s signature to 05 Feb 2031 to appear within 30 days.',
          isCorrect: false,
          feedback: 'Incorrect — backdating constitutes falsification under Sec. 118(11) & Sec. 448.',
        },
        {
          id: 'adj-m512b-wait',
          label: 'Wait until next AGM to sign Minute Book.',
          isCorrect: false,
          feedback: 'Incorrect — signing must occur within 30 days of meeting conclusion.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'The underlying Ordinary Resolution passed on Show of Hands, but the 45-day minutes preparation breaches Sec. 118(1) (30-day limit) and triggers `minutes_delayed`.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm512b-min-hdr',
          label: 'Date, time & venue',
          keywords: ['jan', '3:00', 'ahmedabad'],
          weight: 5,
          hint: 'Include 10 January 2031, 3:00 PM IST, and Ahmedabad Registered Office venue.',
        },
        {
          id: 'm512b-min-att',
          label: 'Members, directors, KMP & auditor present',
          keywords: ['member', 'director', 'auditor', 'cs'],
          weight: 5,
          hint: 'Record attendance of members, directors, KMP, and Statutory Auditor.',
        },
        {
          id: 'm512b-min-45',
          label: '45-day delay vs 30-day Sec. 118(1) limit',
          keywords: ['45', '30', 'delay', '118'],
          weight: 5,
          hint: 'Explicitly record the 45-day preparation delay breaching Sec. 118(1)’s 30-day limit.',
        },
        {
          id: 'm512b-min-res',
          label: 'Resolution, decision & voting result',
          keywords: ['internal auditor', 'show of hands', 'passed'],
          weight: 5,
          hint: 'Record the Internal Auditor appointment, Show of Hands vote, and PASSED result.',
        },
      ],
      modelMinutes:
        'MINUTES OF THE EGM OF AARAV TECHNOLOGIES PRIVATE LIMITED held on 10 January 2031 at 3:00 PM IST at 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 (Registered Office). Present: Members — Ravi Mehta, Patel Holdings, Rohan Desai, Karan Joshi (quorum met); Directors — Ravi Mehta (Chairman) and Meera Nair (ID); KMP — Kavita Rao (CS) and Vikram Deshmukh (CFO); Auditor — S. Krishnan, FCA. Decisions: Item 1–2 noted (backdating proposal overruled); Item 3 — Ordinary Resolution approving appointment of Internal Auditor for FY 2030–31 was passed by Show of Hands (4 For : 0 Against, PASSED). DELAY BREACH RECORDED: Prepared 45 days after conclusion (24 Feb 2031) vs. statutory 30-day limit (09 Feb 2031) u/s 118(1); flagged as `minutes_delayed`.',
    },
    citations: ['Sec. 118(1)', 'Sec. 118(7)–(11)', 'ICSI SS-2 (Revised)', 'Rule 25'],
    consequences: {
      passNote: '45-day delay recorded honestly (`minutesPreparedDays: 45`, `signedByChairman: false`, `minutes_delayed` flag logged).',
      failNote: 'Failure to flag the 45-day delay violates Sec. 118(1) compliance and evidentiary rules.',
    },
  },
];
