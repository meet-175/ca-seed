import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec97VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.2 — Sections 97 & 98: Tribunal-Called General Meetings.
 * Read with Rule 63 of the NCLT Rules, 2016.
 */
export const SEC97_TRIBUNAL_VERIFICATION: Sec97VerificationEntry[] = [
  {
    id: 'v-sec97-agm',
    citation: 'Sec. 97',
    ruleTitle: 'Power of Tribunal to Call Annual General Meeting (AGM)',
    status: 'VERIFIED',
    effectiveFrom: '2016-06-01',
    note: 'If any default is made in holding an AGM under Sec. 96, the NCLT may, on the application of any member, call or direct the calling of an AGM and give consequential directions — including directing that one member present in person or by proxy shall constitute quorum. An extension/adjournment direction for the current year normally operates up to 3 months unless the Tribunal thinks fit otherwise.',
    sourceVerification:
      'Companies Act, 2013 Sec. 97 (notified w.e.f. 01-06-2016 upon constitution of NCLT via MCA Notification S.O. 1934(E)).',
  },
  {
    id: 'v-sec98-other-gm',
    citation: 'Sec. 98',
    ruleTitle: 'Power of Tribunal to Call General Meeting (Other Than AGM)',
    status: 'VERIFIED',
    effectiveFrom: '2016-06-01',
    note: 'If for any reason it is impracticable to call, hold, or conduct a general meeting other than an AGM in the manner prescribed by the Act or Articles, the NCLT may — suo motu or on application of any director or member entitled to vote — order the meeting to be called and conducted, including directing that one member present in person or by proxy constitutes quorum.',
    sourceVerification:
      'Companies Act, 2013 Sec. 98 (notified w.e.f. 01-06-2016 via MCA Notification S.O. 1934(E)).',
  },
  {
    id: 'v-nclt-rule-63',
    citation: 'NCLT Rules, 2016 (Rule 63)',
    ruleTitle: 'Procedural Application Form, Annexures & Filing Rules',
    status: 'VERIFY',
    effectiveFrom: '2016-07-21',
    note: 'Check exact current NCLT Rules, 2016 Rule 63 wording, Form NCLT-1 / annexure checklist, and applicable filing fee schedule before locking (Rule 63 governs presentation/scrutiny procedure — verify latest NCLT amendment notifications).',
    sourceVerification:
      'VERIFY: NCLT Rules, 2016 notified 21-07-2016 (G.S.R. 716(E)); confirm current procedural fee table & exact Rule 63 cross-reference for Sec. 97/98 applications.',
  },
];

/**
 * Module M5.2 — Sections 97 & 98: Tribunal-Called General Meetings (2 playable scenarios)
 * Uses the existing Shadow Meeting Room engine (5-rubric 7/10 scoring, CompanyLedger.meetings).
 * Ledger writes: type = 'Tribunal_Called_GM', ncltOrderRef, calledBy, and
 * complianceFlags = 'agm_extension_granted' on successful pass.
 */
export const SEC97_TRIBUNAL_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.2-A: SEC. 97 — AGM NOT HELD IN TIME (NCLT ORDER)
  // ==========================================================
  {
    id: 'm52-sec97-agm-default',
    moduleCode: 'M5.2',
    code: 'M5.2-A',
    title: 'Sec. 97 — AGM Not Held in Time (NCLT Order)',
    subtitle: 'Member application u/s 97 · Tribunal Registrar presents extension & 1-member quorum order',
    meetingTypeId: 'tribunal_gm',
    meetingKindLabel: 'Tribunal_Called_GM',
    eventDate: '2029-11-12',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 (under NCLT Order)',
    ncltOrderRef: 'CP/412/NCLT/AHM/2029',
    calledBy: 'NCLT Ahmedabad Bench (u/s 97)',
    withinWindow: true,
    outsideRegisteredOffice: false,
    tribunalOrder: {
      ncltOrderRef: 'CP/412/NCLT/AHM/2029',
      calledBy: 'NCLT Ahmedabad Bench (u/s 97)',
      bench: 'National Company Law Tribunal, Ahmedabad Bench (Division Bench)',
      section: 'Sec. 97',
      oneMemberQuorumDirected: true,
      extensionNote:
        'Tribunal directs the defaulted FY 2028-29 AGM to be called within an extended period of up to 3 months for the current year (unless the Tribunal thinks fit otherwise) without prejudice to Sec. 99 default examination.',
      orderSummary:
        'ORDER (CP/412/NCLT/AHM/2029): On application of member Ms. Ananya Deshmukh under Sec. 97 read with NCLT Rules, 2016 (Rule 63 — VERIFY), the Tribunal directs Aarav Technologies Pvt. Ltd. to convene its overdue FY 2028-29 AGM on 12 Nov 2029 at 11:00 AM IST at the registered office, with an extension/adjournment window of up to 3 months for the current year. Further directed that ONE member present in person or by proxy shall be deemed to constitute valid quorum.',
      applicationPrompts: [
        {
          id: 'grounds',
          label: '1. Grounds of Application (Sec. 97)',
          placeholder: 'Explain the statutory default in holding the AGM u/s 96...',
          hint: 'Cite failure/default by the Board to convene the FY 2028-29 AGM within the Sec. 96(1) statutory window.',
          keywords: ['default', '96', 'agm', 'not held', 'fail'],
        },
        {
          id: 'period',
          label: '2. Period of Default',
          placeholder: 'State the last AGM date, FY close, and exact deadline breached...',
          hint: 'Reference 15 Sep 2029 (15-month gap from 15 Jun 2028) and/or 30 Sep 2029 (6 months from 31 Mar 2029).',
          keywords: ['15 sep', '30 sep', '2029', '15 month', '6 month', 'june 2028'],
        },
        {
          id: 'relief',
          label: '3. Relief Sought from NCLT',
          placeholder: 'Specify directions requested (calling AGM, extension up to 3 months, 1-member quorum)...',
          hint: 'Seek an order calling the AGM, extension/adjournment up to 3 months for current year, and 1-member quorum direction u/s 97(1) proviso.',
          keywords: ['call', '3 month', 'extension', 'one member', '1 member', 'quorum', 'direction'],
        },
      ],
    },
    briefing: {
      fromName: 'Tribunal Registrar (Registry Desk)',
      fromTitle: 'NCLT Ahmedabad Bench',
      subject: 'Service of NCLT Order — CP/412/NCLT/AHM/2029 (Sec. 97 AGM Default)',
      date: '2029-10-18',
      body: [
        'Aarav Technologies Private Limited failed to hold its FY 2028-29 Annual General Meeting within the statutory window under Sec. 96(1) (last AGM: 15 Jun 2028; 15-month cap expired 15 Sep 2029; 6-month cap expired 30 Sep 2029).',
        'Member Ms. Ananya Deshmukh petitioned the NCLT Ahmedabad Bench under Sec. 97. Before entering the Boardroom to execute the order, complete the Application Essentials summary (grounds, period of default, relief sought).',
        'Inside the Shadow Room, the Tribunal Registrar presents Order CP/412/NCLT/AHM/2029 directing the AGM to be held with up to a 3-month extension/adjournment direction and one-member quorum override.',
      ],
      keyObjective:
        'Draft the Sec. 97 application essentials, catch the mis-stated ROC/quorum clauses in the company secretary’s draft notice, confirm Tribunal-ordered quorum (1 member), sustain the Registrar’s directions, and minute Order CP/412/NCLT/AHM/2029 cleanly.',
    },
    notice: {
      noticeDate: '2029-10-20',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm52a-l1',
          label: 'Heading & Order Reference',
          text: 'NOTICE OF TRIBUNAL-CALLED ANNUAL GENERAL MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED (Pursuant to NCLT Ahmedabad Bench Order CP/412/NCLT/AHM/2029 under Sec. 97).',
          isDefective: false,
        },
        {
          id: 'm52a-l2',
          label: 'Date, Notice Period & Venue',
          text: 'Notice dated 20 Oct 2029 for AGM on Monday, 12 Nov 2029 (22 clear days, Sec. 101) at 11:00 AM IST, Registered Office: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009.',
          isDefective: false,
        },
        {
          id: 'm52a-l3',
          label: 'Authority Granting Extension',
          text: 'Extension Note: "This AGM extension up to 3 months is granted by the Registrar of Companies under Sec. 97, and no further Tribunal oversight applies."',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Sec. 97 vests the power to call a defaulted AGM and issue extension/adjournment directions solely in the NCLT (Tribunal) — NOT the Registrar of Companies (ROC extension powers sit under Sec. 96(1) third proviso only).',
          citation: 'Sec. 97(1)',
        },
        {
          id: 'm52a-l4',
          label: 'Quorum Statement',
          text: 'Quorum required: Minimum 5 members personally present; a one-member meeting is strictly prohibited under the Companies Act, 2013 even under an NCLT order.',
          isDefective: true,
          defectType: 'wrong_quorum',
          defectExplanation:
            'The proviso to Sec. 97(1) expressly empowers the NCLT to direct that ONE member of the company present in person or by proxy shall be deemed to constitute a valid meeting — overriding normal Sec. 103 quorum.',
          citation: 'Sec. 97(1) Proviso',
        },
        {
          id: 'm52a-l5',
          label: 'Ordinary Business Agenda',
          text: 'To receive, consider, and adopt the audited FY 2028-29 Financial Statements, Board’s Report, and Auditors’ Report; declare dividend if recommended; appoint retiring director and auditors.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-m52a-reg',
        role: 'Tribunal Registrar (Order Presenter)',
        name: 'Registry Officer — NCLT Ahmedabad',
        silhouette: 'tribunal_registrar',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Tribunal Order CP/412/NCLT/AHM/2029 is hereby placed on the table: the company defaulted under Sec. 96, so this AGM is convened BY THE NCLT under Sec. 97 with up to a 3-month extension direction and one-member quorum. Confirm compliance and minute these exact directions!',
          legalPoint: 'Sec. 97(1) & (2): A meeting called/held pursuant to NCLT directions is deemed to be an AGM of the company; consequential directions (including 1-member quorum & adjournment/extension) bind the company.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 97(1) & (2) · NCLT Rules, 2016 Rule 63 (VERIFY)',
          csAdvice:
            'Sustain and record the Tribunal Registrar’s directions verbatim! Under Sec. 97(2), an AGM called pursuant to an NCLT order is legally deemed to be an AGM of the company for all purposes of the Act.',
        },
      },
      {
        id: 'att-m52a-chair',
        role: 'Member / Applicant (Sec. 97)',
        name: 'Ananya Deshmukh',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 1500,
        ledgerSource: 'member',
      },
      {
        id: 'att-m52a-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-m52a-aud',
        role: 'Statutory Auditor (Sec. 146)',
        name: 'Desai & Kulkarni CA',
        silhouette: 'auditor',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-m52a-m2',
        role: 'Absent Promoter Director',
        name: 'Ravi Mehta (Absent)',
        silhouette: 'silent_observer',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'member',
      },
      {
        id: 'att-m52a-counsel',
        role: 'Company Defense Counsel',
        name: 'Adv. Suresh Kulkarni',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'The management intends to appeal! Can’t we pause the Tribunal-called AGM today simply because an appeal may be filed next week?',
          legalPoint: 'Unless an appellate stay order is expressly granted by NCLAT u/s 421, an NCLT Order under Sec. 97 remains operative and enforceable.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 97(1) & Sec. 421 / Sec. 425',
          csAdvice:
            'Overrule Counsel’s plea! Mere intention to appeal does NOT stay an NCLT order. Without a certified NCLAT stay order, the company must comply with CP/412/NCLT/AHM/2029 or risk contempt u/s 425.',
        },
      },
      {
        id: 'att-m52a-cred',
        role: 'Secured Bank Observer',
        name: 'Sahyadri Commercial Bank Loan Covenant Desk',
        silhouette: 'creditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'charge_holder',
        objection: {
          text: 'Has the defaulted AGM triggered an Event of Default under our sanction letter — and when will audited FY 2028-29 accounts be filed on AOC-4?',
          legalPoint: 'Under Sec. 137(1), AOC-4 must be filed within 30 days of the AGM (and Sec. 137(2) still applies even if AGM is delayed — due date computed from last date AGM ought to have been held).',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 137(1)–(2) · Sec. 92(4)',
          csAdvice:
            'Sustain the lender’s compliance query. Record that AOC-4 (Sec. 137) and MGT-7 (Sec. 92) will be filed promptly alongside the Sec. 97 Tribunal-called AGM reference, and notify the bank of compliance.',
        },
      },
      {
        id: 'att-m52a-cfo',
        role: 'CFO (Presenter)',
        name: 'Nikhil Verma',
        silhouette: 'cfo',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-m52a-id',
        role: 'Independent Director (Observer)',
        name: 'Siddharth Rao',
        silhouette: 'independent_director',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Execution of NCLT Sec. 97 Order (CP/412/NCLT/AHM/2029) & Adoption of FY 2028-29 Accounts',
      type: 'Ordinary',
      text: 'RESOLVED THAT pursuant to Order CP/412/NCLT/AHM/2029 of the NCLT Ahmedabad Bench under Sec. 97 of the Companies Act, 2013, the FY 2028-29 Annual General Meeting stands validly convened with one member present constituting quorum and the extension direction noted.',
    },
    discussionItems: [
      {
        id: 'm52a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Certified NCLT Order CP/412/NCLT/AHM/2029 & Extension Direction',
        summary: 'Place Tribunal order on record granting up to 3 months extension/adjournment for the defaulted FY 2028-29 AGM and note Sec. 97(2) deemed-AGM status.',
        section: 'Sec. 97(1) & (2)',
        raisedBy: 'Tribunal Registrar',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm52a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'One-Member Quorum Override & Absence of Stay Order',
        summary: 'Confirm Ms. Ananya Deshmukh alone satisfies quorum under Sec. 97(1) proviso and reject un-stayed appeal objections (NCLAT Sec. 421).',
        section: 'Sec. 97(1) Proviso & 425',
        raisedBy: 'Adv. Suresh Kulkarni',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm52a-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Adoption of FY 2028-29 Audited Accounts, Board’s & Auditors’ Reports',
        summary: 'Approve financial statements and direct statutory auditor reporting & signature formalities.',
        section: 'Sec. 129 & Sec. 134',
        raisedBy: 'Desai & Kulkarni CA',
        resolutionType: 'Ordinary',
      },
      {
        id: 'm52a-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Post-AGM Filings (AOC-4 & MGT-7) & Bank Covenant Cure',
        summary: 'Schedule AOC-4 (Sec. 137) and MGT-7 (Sec. 92) filings and provide certified copies to Sahyadri Commercial Bank Loan Covenant Desk.',
        section: 'Sec. 92 & Sec. 137',
        raisedBy: 'Sahyadri Commercial Bank Loan Covenant Desk',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Sec. 97(1) Proviso: NCLT explicitly directed that 1 member present in person or by proxy constitutes valid quorum (even though Ravi Mehta is absent!).',
      citation: 'Sec. 97(1) Proviso',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m52a-proceed',
      adjournmentOptions: [
        {
          id: 'adj-m52a-proceed',
          label: '1 member valid per NCLT CP/412/NCLT/AHM/2029 (Sec. 97(2)).',
          isCorrect: true,
          feedback: 'Correct! Sec. 97(1) proviso allows a single member (in person or by proxy) to form valid quorum when directed by NCLT.',
        },
        {
          id: 'adj-m52a-wait',
          label: 'Refuse to proceed until 5 members personally attend (ignoring the Tribunal order).',
          isCorrect: false,
          feedback: 'Incorrect — disobeying an NCLT direction risks contempt proceedings u/s 425; 1 member satisfies quorum here.',
        },
        {
          id: 'adj-m52a-cancel',
          label: 'Cancel Tribunal AGM; Ravi absent.',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 97 specifically prevents defaulting management from blocking an AGM by staying away.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'With the Tribunal Registrar’s order sustained and valid 1-member quorum met (Ananya Deshmukh supporting), the ordinary business resolution is validly PASSED and deemed an AGM under Sec. 97(2).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm52a-ref',
          label: 'NCLT Order Reference (CP/412/NCLT/AHM/2029)',
          keywords: ['cp/412', '412', 'nclt', 'ahmedabad'],
          weight: 5,
          hint: 'Cite exact NCLT Order Ref: CP/412/NCLT/AHM/2029 (Ahmedabad Bench).',
        },
        {
          id: 'm52a-sec97',
          label: 'Section 97 Authority & Deemed AGM u/s 97(2)',
          keywords: ['97', 'tribunal', 'deemed'],
          weight: 4,
          hint: 'Record that the meeting was called by NCLT u/s 97 (deemed AGM u/s 97(2)).',
        },
        {
          id: 'm52a-ext',
          label: 'Extension / Adjournment Direction (Up to 3 Months)',
          keywords: ['3 month', 'extension', 'adjourn'],
          weight: 4,
          hint: 'Minute the Tribunal’s direction extending the period by up to 3 months for the current year.',
        },
        {
          id: 'm52a-quorum',
          label: 'One-Member Quorum Direction (Sec. 97(1) Proviso)',
          keywords: ['one member', '1 member', 'quorum', 'ananya'],
          weight: 4,
          hint: 'Record that Ms. Ananya Deshmukh alone satisfied quorum under the NCLT’s 1-member direction.',
        },
        {
          id: 'm52a-pass',
          label: 'Tribunal Registrar Presentation & Outcome',
          keywords: ['registrar', 'passed', 'financial statements', 'agm'],
          weight: 3,
          hint: 'Note that the Tribunal Registrar presented the order and the FY 2028-29 AGM resolution passed.',
        },
      ],
      modelMinutes:
        'Minutes of the Tribunal-Called Annual General Meeting (Tribunal_Called_GM) of Aarav Technologies Private Limited held on 12 November 2029 at 11:00 AM IST at 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 pursuant to NCLT Ahmedabad Bench Order CP/412/NCLT/AHM/2029 under Section 97 of the Companies Act, 2013 (cross-ref NCLT Rules, 2016 Rule 63 — VERIFY). The Tribunal Registrar formally placed the certified order on the table. Consequential directions minuted: (1) Extension/adjournment of up to 3 months granted for holding the current year’s defaulted FY 2028-29 AGM (default occurred past 15 Sep 2029 / 30 Sep 2029 u/s 96(1)); (2) One member present in person or by proxy deemed valid quorum under the proviso to Sec. 97(1). Attendance: Ms. Ananya Deshmukh (Member & Applicant) personally present — quorum valid despite absence of Mr. Ravi Mehta. Statutory Auditor Desai & Kulkarni CA and CS Meera Nair attended. Draft notice errors (ROC extension wording and 5-member quorum) were formally corrected. Result: Ordinary business resolution passed by show of hands; deemed an AGM of the company under Sec. 97(2). Compliance flag agm_extension_granted recorded.',
    },
    citations: ['Sec. 97(1) & (2)', 'Sec. 96(1)', 'Sec. 99', 'NCLT Rules, 2016 Rule 63 (VERIFY)'],
    consequences: {
      passNote: 'NCLT Order CP/412/NCLT/AHM/2029 executed; ledger updated with type Tribunal_Called_GM and flag agm_extension_granted.',
      failNote: 'Defects in Tribunal order execution or minutes may trigger NCLT non-compliance exposure.',
    },
  },

  // ==========================================================
  // M5.2-B: SEC. 98 — IMPRACTICABILITY OF CALLING AN EGM
  // ==========================================================
  {
    id: 'm52-sec98-impracticable',
    moduleCode: 'M5.2',
    code: 'M5.2-B',
    title: 'Sec. 98 — Impracticable EGM (Director Deadlock)',
    subtitle: 'Sec. 100 requisition blocked · NCLT orders one-member EGM u/s 98 (non-AGM)',
    meetingTypeId: 'tribunal_gm',
    meetingKindLabel: 'Tribunal_Called_GM',
    eventDate: '2029-12-03',
    meetingTime: '02:30 PM IST',
    venue: 'Conference Hall B, Ashram Road Corporate Centre, Ahmedabad 380009 (NCLT-designated venue)',
    ncltOrderRef: 'CP/438/NCLT/AHM/2029',
    calledBy: 'NCLT Ahmedabad Bench (u/s 98)',
    withinWindow: true,
    outsideRegisteredOffice: false,
    tribunalOrder: {
      ncltOrderRef: 'CP/438/NCLT/AHM/2029',
      calledBy: 'NCLT Ahmedabad Bench (u/s 98)',
      bench: 'National Company Law Tribunal, Ahmedabad Bench (Division Bench)',
      section: 'Sec. 98',
      oneMemberQuorumDirected: true,
      extensionNote:
        'Sec. 98 covers general meetings OTHER than AGMs. The Tribunal overrides Board deadlock by designating a neutral venue, appointing an independent Chairperson, and ordering that ONE member constitutes valid quorum.',
      orderSummary:
        'ORDER (CP/438/NCLT/AHM/2029): Finding that calling a shareholders’ requisitioned EGM (u/s 100) has become impracticable due to a director deadlock, the Tribunal under Sec. 98 (read with NCLT Rules, 2016 Rule 63 — VERIFY) orders an Extraordinary General Meeting on 03 Dec 2029 at 02:30 PM IST at the designated Ahmedabad venue. ONE member present in person or by proxy shall constitute valid quorum.',
      applicationPrompts: [
        {
          id: 'grounds',
          label: '1. Grounds of Impracticability (Sec. 98)',
          placeholder: 'Explain why calling/holding the Sec. 100 EGM is impracticable...',
          hint: 'Reference the director deadlock, refusal to sign notice, and blocked access to registered office making Sec. 100 requisition impracticable.',
          keywords: ['impracticable', 'deadlock', 'dispute', '100', 'requisition', 'egm'],
        },
        {
          id: 'period',
          label: '2. Period of Deadlock / Default',
          placeholder: 'Note how long the Sec. 100 requisition has remained unhonoured...',
          hint: 'State the 21-day Board action window & 45-day deadline under Sec. 100(4) that lapsed due to deadlock.',
          keywords: ['21 day', '45 day', 'deadlock', 'lapsed', 'pending', 'month'],
        },
        {
          id: 'relief',
          label: '3. Relief Sought from NCLT',
          placeholder: 'Specify non-AGM EGM order, neutral venue, Chairperson, and 1-member quorum...',
          hint: 'Request an order u/s 98 (NOT Sec. 97) calling the EGM, naming a Chairperson/venue, and directing a one-member meeting.',
          keywords: ['98', 'one member', '1 member', 'egm', 'chair', 'venue', 'quorum'],
        },
      ],
    },
    briefing: {
      fromName: 'Tribunal Registrar (Registry Desk)',
      fromTitle: 'NCLT Ahmedabad Bench',
      subject: 'Service of NCLT Order — CP/438/NCLT/AHM/2029 (Sec. 98 Impracticability)',
      date: '2029-11-08',
      body: [
        'Shareholders holding >10% voting power submitted a valid requisition under Sec. 100 to convene an EGM for independent audit oversight and board restructuring. Due to an escalating director dispute, the Board refused to issue notice and locked the registered office.',
        'Because this is a general meeting OTHER than an AGM, member Vikram Patel petitioned the NCLT under Sec. 98 citing impracticability.',
        'Complete the Sec. 98 application essentials, then enter the Shadow Meeting Room where the Tribunal Registrar presents Order CP/438/NCLT/AHM/2029 directing a one-member EGM.',
      ],
      keyObjective:
        'Distinguish Sec. 98 (non-AGM impracticability) from Sec. 97 (AGM default), catch the wrong statutory citation in the draft notice, confirm one-member quorum under NCLT direction, sustain the Registrar’s order, and minute the directions accurately.',
    },
    notice: {
      noticeDate: '2029-11-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm52b-l1',
          label: 'Heading & Order Reference',
          text: 'NOTICE OF TRIBUNAL-CALLED EXTRAORDINARY GENERAL MEETING — AARAV TECHNOLOGIES PRIVATE LIMITED (CP/438/NCLT/AHM/2029).',
          isDefective: false,
        },
        {
          id: 'm52b-l2',
          label: 'Statutory Section Invoked',
          text: 'Convened pursuant to Section 97 of the Companies Act, 2013 to transact non-AGM requisitioned business regarding director dispute and independent audit review.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Section 97 applies ONLY to Annual General Meetings (AGMs). Any general meeting OTHER than an AGM where holding is impracticable MUST be called under Section 98.',
          citation: 'Sec. 98(1) vs Sec. 97(1)',
        },
        {
          id: 'm52b-l3',
          label: 'Date, Time & NCLT-Designated Venue',
          text: 'Monday, 03 December 2029 at 02:30 PM IST at Conference Hall B, Ashram Road Corporate Centre, Ahmedabad 380009 (notice dated 10 Nov 2029 — 22 clear days).',
          isDefective: false,
        },
        {
          id: 'm52b-l4',
          label: 'Quorum Direction',
          text: 'Quorum: Pursuant to the NCLT Order, ONE member present in person or by proxy shall constitute valid quorum for this EGM.',
          isDefective: false,
        },
        {
          id: 'm52b-l5',
          label: 'Special Business Item (Sec. 102)',
          text: 'To appoint an Independent Non-Executive Director and commission a forensic expense review. Explanatory Statement under Sec. 102(1) annexed.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'att-m52b-reg',
        role: 'Tribunal Registrar (Order Presenter)',
        name: 'Registry Officer — NCLT Ahmedabad',
        silhouette: 'tribunal_registrar',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'Order CP/438/NCLT/AHM/2029 directs this Extraordinary General Meeting under Sec. 98 due to impracticability of the Sec. 100 requisition. Note that Sec. 98 expressly allows a ONE-MEMBER meeting here — confirm the meeting is validly called and minute all Tribunal directions!',
          legalPoint: 'Sec. 98(1) covers general meetings other than AGMs (suo motu or on director/member application) and empowers NCLT to direct a one-member meeting.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 98(1) & (2) · NCLT Rules, 2016 Rule 63 (VERIFY)',
          csAdvice:
            'Sustain the Registrar’s direction. Verify that the notice citation is corrected from Sec. 97 to Sec. 98 and confirm that Vikram Patel alone constitutes valid quorum under the NCLT’s one-member order.',
        },
      },
      {
        id: 'att-m52b-m1',
        role: 'Member / Requisitionist (Sec. 98)',
        name: 'Vikram Patel',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 900,
        ledgerSource: 'member',
      },
      {
        id: 'att-m52b-cs',
        role: 'Company Secretary',
        name: 'Meera Nair',
        silhouette: 'cs',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'att-m52b-dir-abs',
        role: 'Deadlocked Promoter',
        name: 'Ravi Mehta (Boycotted)',
        silhouette: 'silent_observer',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'member',
      },
      {
        id: 'att-m52b-counsel',
        role: 'Promoter’s Counsel (Observer)',
        name: 'Adv. Rajesh Trivedi',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
        objection: {
          text: 'The Board’s Articles state a general meeting needs a minimum of 2 directors present. Therefore your one-member EGM violates the AOA!',
          legalPoint: 'Sec. 6 (Act overrides Articles) + Sec. 98(1) express statutory override: an NCLT order directing a one-member meeting supersedes conflicting AOA quorum clauses.',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 6 · Sec. 98(1) & (2)',
          csAdvice:
            'Overrule immediately! Under Sec. 6, provisions of the Act override the Articles. Sec. 98(1) specifically lets NCLT order a meeting "in such manner as the Tribunal thinks fit", overriding AOA deadlock clauses.',
        },
      },
      {
        id: 'att-m52b-aud',
        role: 'Statutory Auditor (Sec. 146)',
        name: 'Desai & Kulkarni CA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Ensure the forensic expense review resolution clearly defines scope, access to books u/s 128, and preserves independence from statutory audit duties u/s 144.',
          legalPoint: 'Sec. 144 restricts statutory auditors from rendering certain non-audit management services; forensic engagement terms should go to an independent firm.',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 128 & Sec. 144',
          csAdvice:
            'Sustain the auditor’s safeguard! Clarify in the minutes that the forensic review will be performed by an independent firm (preserving Sec. 144 independence) with access to books u/s 128.',
        },
      },
      {
        id: 'att-m52b-sh2',
        role: 'Supporting Shareholder',
        name: 'Kavita Shah',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 800,
        ledgerSource: 'member',
      },
      {
        id: 'att-m52b-trustee',
        role: 'Debenture Trustee Observer',
        name: 'Axis Trustee Desk',
        silhouette: 'debenture_trustee',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'debenture',
      },
      {
        id: 'att-m52b-chair-nom',
        role: 'NCLT-Nominated Observer',
        name: 'Engagement Partner Meenakshi Iyer',
        silhouette: 'independent_director',
        stance: 'abstain',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'external',
      },
    ],
    resolution: {
      title: 'Execution of NCLT Sec. 98 Order — Appointment of Independent Director & Forensic Audit',
      type: 'Ordinary',
      text: 'RESOLVED THAT pursuant to Order CP/438/NCLT/AHM/2029 under Sec. 98 of the Companies Act, 2013, the Tribunal-called EGM stands validly constituted as a one-member meeting and approves appointment of an independent non-executive director and forensic review.',
    },
    discussionItems: [
      {
        id: 'm52b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Sec. 98 vs Sec. 97 Statutory Basis Correction',
        summary: 'Correct draft notice citation from Sec. 97 (AGM only) to Sec. 98 (impracticability of any general meeting other than AGM) and minute Order CP/438/NCLT/AHM/2029.',
        section: 'Sec. 98(1) & (2)',
        raisedBy: 'Tribunal Registrar',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm52b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Act Override Over AOA Deadlock & One-Member Quorum',
        summary: 'Confirm NCLT’s one-member quorum direction overrides conflicting AOA provisions under Sec. 6 and Sec. 98(1).',
        section: 'Sec. 6 & Sec. 98(1)',
        raisedBy: 'Adv. Rajesh Trivedi',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm52b-d3',
        itemNumber: 'Item 3',
        kind: 'Special',
        title: 'Appointment of Independent Non-Executive Director',
        summary: 'Review DIR-2 consent, DIR-8 non-disqualification, and Form DIR-12 filing deadline (30 days post-appointment u/s 170(2)).',
        section: 'Sec. 149, 152 & 170(2)',
        raisedBy: 'Vikram Patel',
        resolutionType: 'Ordinary',
      },
      {
        id: 'm52b-d4',
        itemNumber: 'Item 4',
        kind: 'Special',
        title: 'Independent Forensic Expense Review & Sec. 144 Safeguard',
        summary: 'Appoint an independent CA firm (not the statutory auditor) to review disputed expenses with books access u/s 128.',
        section: 'Sec. 128 & Sec. 144',
        raisedBy: 'Desai & Kulkarni CA',
        resolutionType: 'Ordinary',
      },
      {
        id: 'm52b-d5',
        itemNumber: 'Item 5',
        kind: 'Statutory',
        title: 'Compliance Report to NCLT & Debenture Holder Update',
        summary: 'Prepare Chairperson’s compliance report for NCLT registry and share material governance update with Axis Trustee.',
        section: 'NCLT Rule 63 (VERIFY)',
        raisedBy: 'Engagement Partner Meenakshi Iyer',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Sec. 98(1) Proviso: Tribunal directed that a ONE-MEMBER meeting (Vikram Patel alone) constitutes valid quorum despite boycott by rival directors.',
      citation: 'Sec. 98(1) Proviso',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m52b-one-member',
      adjournmentOptions: [
        {
          id: 'adj-m52b-one-member',
          label: '1-member EGM valid per CP/438/NCLT/AHM/2029 (Sec. 98(2)).',
          isCorrect: true,
          feedback: 'Correct! Sec. 98(1) expressly authorizes one-member meetings to break deadlock/impracticability.',
        },
        {
          id: 'adj-m52b-cancel-req',
          label: 'Cancel u/s 103(2) over director boycott.',
          isCorrect: false,
          feedback: 'Incorrect — the Tribunal order overrides standard quorum/adjournment rules to break impracticability.',
        },
        {
          id: 'adj-m52b-sec97',
          label: 'Re-file the petition under Sec. 97 because all Tribunal-called meetings fall under Sec. 97.',
          isCorrect: false,
          feedback: 'Incorrect — Sec. 97 is strictly for AGMs; non-AGM general meetings fall under Sec. 98.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'postal_ballot', 'e_voting'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Under Sec. 98(1) & (2), Vikram Patel’s affirmative vote in a NCLT-authorized one-member meeting validly passes the ordinary resolution.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm52b-ref',
          label: 'NCLT Order Reference (CP/438/NCLT/AHM/2029)',
          keywords: ['cp/438', '438', 'nclt', 'ahmedabad'],
          weight: 5,
          hint: 'Cite exact NCLT Order Ref: CP/438/NCLT/AHM/2029.',
        },
        {
          id: 'm52b-sec98',
          label: 'Section 98 (Non-AGM) vs Sec. 97 Distinction',
          keywords: ['98', 'impracticable', 'other than agm', 'egm', 'non-agm'],
          weight: 5,
          hint: 'Record that Sec. 98 (NOT Sec. 97) applies because holding the non-AGM Sec. 100 EGM was impracticable.',
        },
        {
          id: 'm52b-one',
          label: 'One-Member Meeting Direction',
          keywords: ['one member', '1 member', 'vikram', 'quorum'],
          weight: 4,
          hint: 'Document that Vikram Patel alone formed valid quorum under the Tribunal’s one-member order.',
        },
        {
          id: 'm52b-reg',
          label: 'Tribunal Registrar Presentation & Deadlock Cause',
          keywords: ['registrar', 'deadlock', '100', 'requisition'],
          weight: 3,
          hint: 'Record the director deadlock over the Sec. 100 requisition and Registrar’s presentation of the order.',
        },
        {
          id: 'm52b-pass',
          label: 'Deemed Valid Meeting & Resolution Passed',
          keywords: ['passed', 'deemed', 'independent director', 'audit'],
          weight: 3,
          hint: 'State the resolution passed and deemed a valid general meeting u/s 98(2).',
        },
      ],
      modelMinutes:
        'Minutes of the Tribunal-Called Extraordinary General Meeting (Tribunal_Called_GM) of Aarav Technologies Private Limited held on 03 December 2029 at 02:30 PM IST at Conference Hall B, Ashram Road Corporate Centre, Ahmedabad 380009 pursuant to NCLT Ahmedabad Bench Order CP/438/NCLT/AHM/2029 under Section 98 of the Companies Act, 2013 (cross-ref NCLT Rules, 2016 Rule 63 — VERIFY). Note: Draft notice error citing Sec. 97 was corrected to Sec. 98 (as this is a general meeting other than an AGM called due to impracticability following a director deadlock over the Sec. 100 requisition). The Tribunal Registrar placed the certified order on record. Quorum direction minuted: ONE member present in person or by proxy constitutes valid quorum under Sec. 98(1). Attendance: Mr. Vikram Patel (Member & Requisitionist) present personally — quorum met despite boycott by Mr. Ravi Mehta; CS Meera Nair in attendance. Result: Ordinary resolution appointing an independent non-executive director and commissioning a forensic review passed by show of hands; deemed a valid general meeting of the company under Sec. 98(2).',
    },
    citations: ['Sec. 98(1) & (2)', 'Sec. 100', 'Sec. 102(1)', 'NCLT Rules, 2016 Rule 63 (VERIFY)'],
    consequences: {
      passNote: 'NCLT Order CP/438/NCLT/AHM/2029 executed; one-member EGM passed and logged as Tribunal_Called_GM.',
      failNote: 'Check Sec. 98 vs Sec. 97 distinction and ensure Tribunal Registrar directions are fully minuted.',
    },
  },
];
