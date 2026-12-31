import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec177VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.22 — Section 177: Audit Committee.
 */
export const SEC177_AC_VERIFICATION: Sec177VerificationEntry[] = [
  {
    id: 'v-sec177-1-rule6',
    citation: 'Sec. 177(1) and Rule 6 thresholds',
    ruleTitle: 'Applicability & Rule 6 Thresholds (Public Co. Only; JV/WOS/Dormant Exempt)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Sec. 177(1) read with Rule 6 of the Companies (Meetings of Board & its Powers) Rules, 2014: Audit Committee is mandatory for (1) every listed public company, and (2) other public companies with paid-up share capital ≥ ₹10 Cr, OR turnover ≥ ₹100 Cr, OR aggregate outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr. JV, WOS, dormant, and private companies are exempt. Sec. 177 prescribes COMPOSITION & FUNCTIONS ONLY (minimum 3 directors, independent directors forming a majority, majority financially literate incl. Chairperson) — NOT meeting frequency or quorum.',
    sourceVerification:
      'Companies Act, 2013 Sec. 177(1)–(2); MBP Rules, 2014 Rule 6 (composition & functions only).',
  },
  {
    id: 'v-sec177-4-role',
    citation: 'Sec. 177(4) role',
    ruleTitle: 'Terms of Reference — Auditor, Financials, RPTs, Inter-Corporate Loans & Vigil',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Under Sec. 177(4), the Audit Committee recommends appointment/remuneration of auditors, reviews auditor independence, examines financial statements and audit reports, approves/subsequently modifies related-party transactions (RPTs) u/s 177(4)(iv), scrutinises inter-corporate loans & investments, conducts valuation of undertakings/assets, evaluates internal financial controls, and monitors end-use of funds raised through public offers.',
    sourceVerification:
      'Companies Act, 2013 Sec. 177(4)(i)–(viii) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-sec177-freq-120',
    citation: 'LODR Reg. 18(2) (Listed) vs SS-1 (Unlisted)',
    ruleTitle: 'AC Frequency & Quorum — Listed (LODR Reg. 18(2)) vs Unlisted (Board ToR / SS-1)',
    status: 'VERIFIED',
    effectiveFrom: '2015-12-01',
    note: 'Section 177 of the Companies Act, 2013 prescribes COMPOSITION AND FUNCTIONS ONLY — NOT meeting frequency or quorum. The 4 meetings/year, ≤ 120-day gap, and quorum of higher of 2 members or 1/3rd (with at least 2 independent directors) are SEBI (LODR) Regulation 18(2) rules for LISTED ENTITIES ONLY. For an UNLISTED public company covered by Rule 6, frequency and quorum follow the Board’s Terms of Reference (ToR) and ICSI SS-1 — if the Board has NOT specified a quorum, the presence of ALL committee members is required.',
    sourceVerification:
      'SEBI (LODR) Reg. 18(2)(a)–(b) (listed entities only) vs ICSI SS-1 & Board ToR (unlisted companies).',
  },
];

/**
 * Module M5.22 — Section 177: Audit Committee (3 playable scenarios)
 * Ledger writes: meetings[] with type: 'Audit_Committee', thresholdMet, meetingsThisYear, gapDays, rptApproved.
 */
export const SEC177_AC_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.22-A: APPLICABILITY CHECK (PRIVATE COMPANY EXEMPT)
  // ==========================================================
  {
    id: 'm522-applicability-check',
    moduleCode: 'M5.22',
    code: 'M5.22-A',
    title: 'AC Applicability Check — Aarav Ventures Pvt. Ltd. Exempt',
    subtitle: 'Sec. 177(1) & Rule 6 · Public Co. only (₹10/₹100/₹50 Cr); JV, WOS & dormant exempt',
    meetingTypeId: 'ac_applicability_check',
    meetingKindLabel: 'Audit_Committee',
    eventDate: '2031-11-24',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Board Request — Audit Committee Applicability Review',
    chairmanName: 'Engagement Partner Sunita Rao (Proposed AC Chair)',
    auditCommitteeAudit: {
      kind: 'applicability_check',
      entityType: 'Pvt',
      paidUpCapitalCr: 0.05,
      turnoverCr: 12.0,
      borrowingsCr: 6.0,
      expectedThresholdMet: false,
      meetingsThisYear: 0,
      gapDays: 0,
      totalMembers: 3,
      interestedMembers: 0,
      expectedQuorum: 0,
      expectedAction: 'refuse_not_covered',
      promptLabel: 'Rule 6 Borrowing Threshold for Public Companies (₹ Cr):',
      expectedNumericAnswer: 50,
      explanation:
        'Aarav Ventures Pvt. Ltd. is a PRIVATE company (PUC ₹0.05 Cr, Turnover ₹12 Cr, Borrowings ₹6 Cr). Under Sec. 177(1) & Rule 6, an Audit Committee is mandatory ONLY for listed public companies and unlisted public companies meeting Paid-up ≥ ₹10 Cr, OR Turnover ≥ ₹100 Cr, OR Outstanding Borrowings/Loans/Debentures/Deposits ≥ ₹50 Cr (JV, WOS, dormant exempt). Aarav is NOT covered → refuse mandatory AC constitution!',
    },
    briefing: {
      fromName: 'Vikram Joshi',
      fromTitle: 'CFO (Invitee)',
      subject: 'Must Aarav Ventures Pvt. Ltd. Constitute a Mandatory Audit Committee?',
      date: '2031-11-24',
      body: [
        'A prospective lender asks **Aarav Ventures Pvt. Ltd.** (PUC **₹5L**, Turnover **₹12 Cr**, Borrowings **₹6 Cr**) to constitute a statutory **Audit Committee** under **Sec. 177(1)**.',
        'Apply **Rule 6**: AC applies to **listed public companies** and **public companies** with **Paid-up ≥ ₹10 Cr**, **Turnover ≥ ₹100 Cr**, or **Borrowings/Loans/Debentures/Deposits ≥ ₹50 Cr** (with **JV, WOS, and dormant** companies exempt).',
        'Confirm Aarav is **NOT covered**, enter the Rule 6 borrowing threshold (`50` Cr) in the **AC Desk** in Stage 4, and **refuse** mandatory constitution (`thresholdMet: false`).',
      ],
      keyObjective:
        'Apply **Rule 6 thresholds**, confirm Aarav Pvt. Ltd. is **not covered (`thresholdMet: false`)**, and refuse mandatory AC constitution.',
    },
    notice: {
      noticeDate: '2031-11-17',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm522a-n1',
          label: 'Company Profile',
          text: 'Aarav Ventures Private Limited — Paid-up Capital ₹0.05 Cr, Turnover ₹12.00 Cr, Borrowings ₹6.00 Cr.',
          isDefective: false,
        },
        {
          id: 'm522a-n2',
          label: 'Lender Demand — DEFECT (Rule 6)',
          text: 'Under Sec. 177(1) and Rule 6, every private company with borrowings over ₹5 Cr is legally mandated to constitute an Audit Committee.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 177(1) & Rule 6',
          defectExplanation:
            'Defect! Sec. 177(1) & Rule 6 apply ONLY to listed public companies and unlisted public companies with PUC ≥ ₹10 Cr / Turnover ≥ ₹100 Cr / Borrowings ≥ ₹50 Cr (JV/WOS/dormant exempt). Private companies are NOT covered!',
        },
        {
          id: 'm522a-n3',
          label: 'Voluntary Option Note',
          text: 'The Board may voluntarily form a non-statutory governance committee, but Sec. 177(1) does not mandate it.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm522a-chair',
        role: 'AC Chairperson (ID)',
        name: 'Engagement Partner Sunita Rao (AC Chair · ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm522a-cfo',
        role: 'CFO (Invitee)',
        name: 'Vikram Joshi (CFO · Invitee)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Since our borrowings reached ₹6 Cr, surely Rule 6 forces us to constitute a statutory Audit Committee under Sec. 177(1)?',
          legalPoint: 'Rule 6 applies to public companies at ₹10 / ₹100 / ₹50 Cr',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 177(1) & Rule 6',
          csAdvice:
            'Overrule the CFO! Aarav is a private company below every threshold — Rule 6 applies to public companies at ₹10 Cr PUC / ₹100 Cr Turnover / ₹50 Cr Borrowings (JV/WOS/dormant exempt).',
        },
      },
      {
        id: 'm522a-aud',
        role: 'Statutory Auditor (Invitee)',
        name: 'Engagement Partner Meera Iyer (Auditor · Invitee)',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
      {
        id: 'm522a-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
    ],
    resolution: {
      title: 'Decline Mandatory Audit Committee Constitution — Not Covered u/s 177(1)',
      type: 'None',
      text: 'Recorded that Aarav Ventures Private Limited is NOT covered by Sec. 177(1) read with Rule 6 (PUC ₹0.05 Cr, Turnover ₹12 Cr, Borrowings ₹6 Cr; private company). Mandatory Audit Committee constitution declined (`thresholdMet: false`).',
    },
    discussionItems: [
      {
        id: 'm522a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Test Rule 6 Thresholds (₹10 / ₹100 / ₹50 Cr)',
        section: 'Sec. 177(1) & Rule 6',
        raisedBy: 'CFO (Invitee)',
        summary: 'Public companies only; JV, WOS & dormant companies exempt.',
      },
      {
        id: 'm522a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Confirm Private Company Status',
        section: 'Sec. 177(1)',
        raisedBy: 'AC Chairperson',
        summary: 'Aarav is private & well below ₹10/₹100/₹50 Cr → refuse.',
      },
    ],
    quorumRule: {
      kind: 'not_applicable',
      description: 'Sec. 177(1) Audit Committee is NOT mandatory for Aarav Ventures Pvt. Ltd. (`thresholdMet: false`).',
      citation: 'Sec. 177(1) & Rule 6 (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'refuse_ac',
      adjournmentOptions: [
        {
          id: 'refuse_ac',
          label: 'Refuse AC — private co. exempt (Rule 6).',
          isCorrect: true,
          feedback: 'Correct — logged as `thresholdMet: false`.',
        },
        {
          id: 'constitute_ac',
          label: 'Mandate statutory AC under Sec. 177(1).',
          isCorrect: false,
          feedback: 'Wrong — Aarav is a private company below all Rule 6 thresholds!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'not_applicable',
      explanation: 'Aarav is not covered by Sec. 177(1) / Rule 6 — mandatory AC constitution declined.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm522a-min-1', label: 'Rule 6 thresholds (10 / 100 / 50 Cr)', keywords: ['10', '100', '50'], weight: 5, hint: 'Cite Rule 6 thresholds: PUC ≥ ₹10 Cr, Turnover ≥ ₹100 Cr, Borrowings ≥ ₹50 Cr.' },
        { id: 'm522a-min-2', label: 'JV / WOS / dormant exemptions noted', keywords: ['jv', 'wos', 'dormant'], weight: 5, hint: 'Note JV, WOS, and dormant exemptions.' },
        { id: 'm522a-min-3', label: 'Private company not covered → refuse', keywords: ['private', 'not covered', 'refuse'], weight: 5, hint: 'State Aarav is a private company and not covered.' },
        { id: 'm522a-min-4', label: 'Sec. 177(1) cited', keywords: ['177'], weight: 5, hint: 'Cite Sec. 177(1).' },
      ],
      modelMinutes:
        'Applicability review u/s 177(1) & Rule 6: Statutory Audit Committee applies only to listed public companies and unlisted public companies with Paid-up ≥ ₹10 Cr, Turnover ≥ ₹100 Cr, or Borrowings/Debentures/Deposits ≥ ₹50 Cr (JV, WOS, and dormant exempt). Aarav Ventures Pvt. Ltd. is a private company well below these thresholds and therefore NOT covered — mandatory AC constitution refused (`thresholdMet: false`).',
    },
    citations: ['Sec. 177(1) and Rule 6 thresholds (VERIFIED)', 'Sec. 177(4) role (VERIFIED)'],
    consequences: {
      passNote: 'Recorded `type: "Audit_Committee"`, `thresholdMet: false` — avoided unnecessary statutory AC.',
      failNote: 'Misapplying Rule 6 imposes public-company obligations on a private company.',
    },
  },

  // ==========================================================
  // M5.22-B: MEETING FREQUENCY (2 MEETINGS / 200-DAY GAP BREACH)
  // ==========================================================
  {
    id: 'm522-meeting-frequency',
    moduleCode: 'M5.22',
    code: 'M5.22-B',
    title: 'AC Meeting Frequency — 2 Meetings & 200-Day Gap Breach',
    subtitle: 'Listed entity · SEBI LODR Reg. 18(2)(a) (4/yr & ≤120d gap) vs Unlisted ToR / SS-1',
    meetingTypeId: 'ac_frequency_check',
    meetingKindLabel: 'Audit_Committee',
    eventDate: '2031-12-05',
    meetingTime: '02:00 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai (Listed Public Co.)',
    calledBy: 'AC Chairperson — Compliance Calendar Review',
    chairmanName: 'Engagement Partner Sunita Rao (AC Chair · ID)',
    auditCommitteeAudit: {
      kind: 'meeting_frequency',
      entityType: 'Public',
      paidUpCapitalCr: 15.0,
      turnoverCr: 140.0,
      borrowingsCr: 60.0,
      expectedThresholdMet: true,
      meetingsThisYear: 2,
      gapDays: 200,
      totalMembers: 3,
      interestedMembers: 0,
      expectedQuorum: 2,
      expectedAction: 'flag_frequency_breach',
      promptLabel: 'Compute Gap Breach Over 120-Day Max (200 − 120 = ? days):',
      expectedNumericAnswer: 80,
      explanation:
        'This scenario involves a LISTED public company, where SEBI (LODR) Reg. 18(2)(a) mandates 4 AC meetings/year with ≤ 120-day gap — 2 meetings and a 200-day gap breach that rule by 80 days. Contrast with an UNLISTED public company: Sec. 177 prescribes composition & functions only, so frequency and quorum follow Board Terms of Reference & SS-1 (all committee members if unspecified).',
    },
    briefing: {
      fromName: 'Engagement Partner Sunita Rao',
      fromTitle: 'AC Chairperson (Independent Director)',
      subject: 'Audit Committee Calendar Breach — Only 2 Meetings, 200-Day Gap',
      date: '2031-12-05',
      body: [
        'For this **listed public company** (PUC ₹15 Cr, Turnover ₹140 Cr, Borrowings ₹60 Cr), the Audit Committee met **only 2 times** in FY 2031–32 with a **200-day gap** between Meeting 1 and Meeting 2!',
        'Rule distinction: **4 meetings/year & ≤ 120-day gap** come from **SEBI (LODR) Reg. 18(2)(a)** for **LISTED entities** — NOT Section 177! For an **unlisted public company**, Sec. 177 covers composition & functions only; frequency and quorum follow **Board ToR & SS-1** (all committee members if unspecified).',
        'Compute the **80-day excess gap** (`200 − 120`), **flag the LODR Reg. 18(2)(a) breach**, and log `meetingsThisYear: 2`, `gapDays: 200`, `thresholdMet: true`.',
      ],
      keyObjective:
        'Flag the **2 meetings / 200-day gap breach** under **SEBI LODR Reg. 18(2)(a)** (listed only) and note that **unlisted companies** follow **Board ToR & SS-1**.',
    },
    notice: {
      noticeDate: '2031-11-28',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm522b-n1',
          label: 'Covered Company Thresholds',
          text: 'Public company: Paid-up ₹15 Cr (≥10), Turnover ₹140 Cr (≥100), Borrowings ₹60 Cr (≥50) → Audit Committee mandatory u/s 177(1).',
          isDefective: false,
        },
        {
          id: 'm522b-n2',
          label: 'AC Calendar Summary — DEFECT',
          text: 'Only 2 Audit Committee meetings held in FY 2031–32 (10 Apr 2031 and 27 Oct 2031 — 200-day gap); marked "fully compliant with SEBI LODR Reg. 18(2)(a)".',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'SEBI LODR Reg. 18(2)(a) (listed)',
          defectExplanation:
            'Defect! For a listed entity, SEBI (LODR) Reg. 18(2)(a) mandates 4 meetings/year and a gap ≤ 120 days — 2 meetings / 200-day gap breaches this by 80 days. (Note: Sec. 177 itself is silent on frequency; unlisted public companies follow Board ToR & SS-1.)',
        },
        {
          id: 'm522b-n3',
          label: 'Listed vs Unlisted Distinction',
          text: 'SEBI (LODR) Reg. 18(2) governs listed entities (4/yr, ≤120d gap, 2 or 1/3 quorum with ≥2 IDs); unlisted public companies follow Board ToR & SS-1 (all members if unspecified).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm522b-chair',
        role: 'AC Chairperson (ID)',
        name: 'Engagement Partner Sunita Rao (AC Chair · ID)',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'For our listed company, 2 AC meetings and a 200-day gap breach SEBI LODR Reg. 18(2)(a) by 80 days! Flag this immediately (and distinguish from unlisted companies governed by SS-1 / Board ToR).',
          legalPoint: 'LODR Reg. 18(2)(a) AC frequency breach (listed entity)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'SEBI LODR Reg. 18(2)(a) (listed)',
          csAdvice:
            'Sustain the AC Chairperson! Log the breach (`meetingsThisYear: 2`, `gapDays: 200`) and schedule remedial meetings.',
        },
      },
      {
        id: 'm522b-cfo',
        role: 'CFO (Invitee)',
        name: 'Vikram Joshi (CFO · Invitee)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Can’t we just count Board meetings as AC meetings so our 200-day gap goes away?',
          legalPoint: 'Board meetings cannot substitute for separate AC meetings',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'SEBI LODR Reg. 18(2)(a) (listed)',
          csAdvice:
            'Overrule the CFO! Separate Audit Committee meetings with proper AC quorum and agenda are required.',
        },
      },
      {
        id: 'm522b-aud',
        role: 'Statutory Auditor (Invitee)',
        name: 'Engagement Partner Meera Iyer (Auditor · Invitee)',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
      {
        id: 'm522b-id2',
        role: 'AC Member (ID)',
        name: 'Raghav Menon (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
    ],
    resolution: {
      title: 'Note AC Frequency Breach (2 Meetings / 200-Day Gap) & Schedule Remediation',
      type: 'Board',
      text: 'RESOLVED to record the listed-entity Audit Committee frequency breach under SEBI (LODR) Reg. 18(2)(a) (2 meetings held; 200-day gap exceeding 120 days by 80 days) and adopt a catch-up calendar of 4 meetings/year with ≤120-day gaps (noting Sec. 177 covers composition & functions only; unlisted public companies follow Board ToR & SS-1).',
    },
    discussionItems: [
      {
        id: 'm522b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Flag 200-Day Gap Breach (80 Days Over)',
        section: 'SEBI LODR Reg. 18(2)(a) (listed)',
        raisedBy: 'AC Chairperson',
        summary: '2 meetings held; 200 − 120 = 80 days breach.',
      },
      {
        id: 'm522b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Listed (LODR) vs Unlisted (ToR / SS-1)',
        section: 'SEBI LODR Reg. 18(2) vs SS-1',
        raisedBy: 'Statutory Auditor',
        summary: 'Sec. 177 is silent on frequency/quorum; unlisted public cos follow Board ToR & SS-1 (all members if unspecified).',
      },
    ],
    quorumRule: {
      kind: 'audit_committee',
      description: 'AC quorum met (2 independent directors present). Record the 200-day gap breach and remediate.',
      citation: 'SEBI LODR Reg. 18(2) (listed) · SS-1 (unlisted)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'flag_breach',
      adjournmentOptions: [
        {
          id: 'flag_breach',
          label: 'Flag 2 meetings / 200d gap (>120d) & remediate.',
          isCorrect: true,
          feedback: 'Correct — breach recorded cleanly.',
        },
        {
          id: 'ignore_gap',
          label: 'Count Board meetings as AC meetings to hide gap.',
          isCorrect: false,
          feedback: 'Wrong — AC meetings must be separately convened with AC quorum!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Breach recorded (`meetingsThisYear: 2`, `gapDays: 200`) and remediation calendar adopted.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm522b-min-1', label: '2 meetings & 200-day gap flagged', keywords: ['200', '2 meeting', 'gap'], weight: 5, hint: 'Cite the 2 meetings and 200-day gap.' },
        { id: 'm522b-min-2', label: 'LODR Reg. 18(2)(a) 4/yr & 120-day rule (80 days over)', keywords: ['120', 'lodr', '80'], weight: 5, hint: 'Cite SEBI LODR Reg. 18(2)(a) 4/year & ≤120-day rule (80 days excess).' },
        { id: 'm522b-min-3', label: 'Unlisted distinction (Sec. 177 silent; SS-1 / ToR)', keywords: ['unlisted', 'ss-1', 'tor', 'terms of reference'], weight: 5, hint: 'Contrast listed (LODR) with unlisted public companies (Board ToR & SS-1).' },
        { id: 'm522b-min-4', label: 'Catch-up meetings scheduled', keywords: ['schedule', 'remediat', 'next'], weight: 5, hint: 'Record scheduling of remedial AC meetings.' },
      ],
      modelMinutes:
        'Audit Committee frequency review (listed public company; `thresholdMet: true`): Only 2 AC meetings were held with a 200-day gap (80 days over the 120-day maximum), breaching SEBI (LODR) Reg. 18(2)(a) (4 meetings/year, ≤120-day gap). Note: Section 177 itself prescribes composition & functions only; for unlisted public companies, frequency and quorum follow Board Terms of Reference & SS-1 (all members if unspecified). Catch-up AC meetings scheduled immediately.',
    },
    citations: ['SEBI LODR Reg. 18(2)(a) — listed entities only', 'Sec. 177(1) and Rule 6 thresholds (VERIFIED)', 'ICSI SS-1 / Board ToR — unlisted public cos'],
    consequences: {
      passNote: 'Logged `type: "Audit_Committee"`, `thresholdMet: true`, `meetingsThisYear: 2`, `gapDays: 200`.',
      failNote: 'Hiding a 200-day gap undermines Audit Committee governance and audit review.',
    },
  },

  // ==========================================================
  // M5.22-C: RPT APPROVAL (INTERESTED MEMBER RECUSED + QUORUM)
  // ==========================================================
  {
    id: 'm522-rpt-approval',
    moduleCode: 'M5.22',
    code: 'M5.22-C',
    title: 'AC RPT Approval — Interested Member Recusal & Quorum',
    subtitle: 'Sec. 177(4)(iv) · Listed (LODR Reg. 18(2)(b)) quorum = 2 IDs · 1 recused, 2 remain',
    meetingTypeId: 'ac_rpt_approval',
    meetingKindLabel: 'Audit_Committee',
    eventDate: '2031-12-12',
    meetingTime: '03:30 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai (Listed Public Co.)',
    calledBy: 'AC Chairperson — Related-Party Contract Review',
    chairmanName: 'Engagement Partner Sunita Rao (AC Chair · ID)',
    auditCommitteeAudit: {
      kind: 'rpt_approval',
      entityType: 'Public',
      paidUpCapitalCr: 15.0,
      turnoverCr: 140.0,
      borrowingsCr: 60.0,
      expectedThresholdMet: true,
      meetingsThisYear: 4,
      gapDays: 92,
      totalMembers: 3,
      interestedMembers: 1,
      expectedQuorum: 2,
      expectedRptApproved: true,
      expectedAction: 'approve_rpt_after_recusal',
      promptLabel: 'Compute Disinterested AC Quorum Present (3 members − 1 recused = ?):',
      expectedNumericAnswer: 2,
      explanation:
        'Under Sec. 177(4)(iv), the Audit Committee MUST approve related-party transactions (RPTs). For this LISTED company, SEBI (LODR) Reg. 18(2)(b) sets quorum at the higher of 2 members or 1/3rd (with ≥ 2 independent directors). With 3 members and 1 interested member (red ring) recused, 2 disinterested IDs remain — quorum met! (Note: for an UNLISTED public company, Sec. 177 is silent on quorum; Board ToR & SS-1 govern — all committee members if unspecified.) CFO & Auditor are invitees only.',
    },
    briefing: {
      fromName: 'Engagement Partner Sunita Rao',
      fromTitle: 'AC Chairperson (Independent Director)',
      subject: 'Sec. 177(4)(iv) Related-Party Transaction — Quorum & Recusal Check',
      date: '2031-12-12',
      body: [
        'A ₹40L IT services **related-party transaction (RPT)** is tabled before the 3-member Audit Committee under **Sec. 177(4)(iv)**.',
        'One AC member (**Neha Shah**, red ring) is **interested** in the vendor and must **recuse**! Meanwhile, the **CFO (Invitee)** and **Statutory Auditor (Invitee)** attend to answer questions — remember **invitees DO NOT count toward quorum**!',
        'Compute the disinterested quorum (**`2`** remaining independent members), sustain recusal, and **approve the arm’s-length RPT** (`rptApproved: true`).',
      ],
      keyObjective:
        'Compute disinterested AC quorum (**2**), exclude invitees & interested member, and approve the RPT (`rptApproved: true`).',
    },
    notice: {
      noticeDate: '2031-12-04',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm522c-n1',
          label: 'Agenda Item 1 — Sec. 177(4)(iv)',
          text: 'Prior approval of ₹40L arm’s-length IT services related-party transaction (RPT) under Sec. 177(4)(iv).',
          isDefective: false,
        },
        {
          id: 'm522c-n2',
          label: 'Quorum Sheet — DEFECT',
          text: 'Attendance count: 3 AC members + CFO + Statutory Auditor = 5 voting quorum members (interested member Neha Shah counted).',
          isDefective: true,
          defectType: 'wrong_quorum',
          citation: 'Sec. 177(4)(iv) & Sec. 174(3)',
          defectExplanation:
            'Defect! Neither invitees (CFO & Statutory Auditor) nor the interested member (Neha Shah) count toward AC quorum! Only the 2 disinterested independent directors count — meeting quorum of 2.',
        },
        {
          id: 'm522c-n3',
          label: 'Arm’s-Length Pricing Memo',
          text: 'CFO benchmark confirms market pricing across 3 independent vendor quotes.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm522c-chair',
        role: 'AC Chairperson (ID)',
        name: 'Engagement Partner Sunita Rao (AC Chair · ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm522c-id2',
        role: 'AC Member (ID)',
        name: 'Raghav Menon (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm522c-int',
        role: 'AC Member (Interested)',
        name: 'Neha Shah (Interested)',
        silhouette: 'md',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I am an AC member too — include me in quorum and let me vote to approve this RPT!',
          legalPoint: 'Interested member excluded from AC discussion, vote & quorum',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 177(4)(iv) & Sec. 184(2)',
          csAdvice:
            'Overrule Neha Shah! Recuse her immediately; 2 disinterested independent directors meet quorum of 2.',
        },
      },
      {
        id: 'm522c-cfo',
        role: 'CFO (Invitee)',
        name: 'Vikram Joshi (CFO · Invitee)',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'm522c-aud',
        role: 'Statutory Auditor (Invitee)',
        name: 'Engagement Partner Meera Iyer (Auditor · Invitee)',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
    ],
    resolution: {
      title: 'AC Approval of ₹40L Arm’s-Length RPT (Sec. 177(4)(iv) — After Recusal)',
      type: 'Board',
      text: 'RESOLVED by the 2 disinterested independent Audit Committee members (quorum met; invitees & interested member excluded) that the ₹40L arm’s-length IT services RPT is APPROVED u/s 177(4)(iv).',
    },
    discussionItems: [
      {
        id: 'm522c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Recuse Interested Member Neha Shah',
        section: 'Sec. 184(2) & 174(3)',
        raisedBy: 'AC Chairperson',
        summary: 'Excluded from discussion, vote & quorum.',
      },
      {
        id: 'm522c-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Exclude Invitees (CFO & Auditor) from Quorum',
        section: 'Sec. 177',
        raisedBy: 'AC Chairperson',
        summary: '2 disinterested ID members present → quorum met.',
      },
      {
        id: 'm522c-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Approve Arm’s-Length RPT u/s 177(4)(iv)',
        section: 'Sec. 177(4)(iv)',
        raisedBy: 'CFO (Invitee)',
        summary: '3 vendor quotes confirm arm’s-length pricing → `rptApproved: true`.',
      },
    ],
    quorumRule: {
      kind: 'audit_committee',
      description: '3 AC members − 1 interested (recused) = 2 disinterested ID members (invitees excluded). Quorum = 2 → MET.',
      citation: 'SEBI LODR Reg. 18(2)(b) (listed) · Sec. 177(4)(iv) · SS-1 (unlisted)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'approve_rpt',
      adjournmentOptions: [
        {
          id: 'approve_rpt',
          label: 'Recuse interested; exclude invitees (2 ID quorum).',
          isCorrect: true,
          feedback: 'Correct — logged as `rptApproved: true`.',
        },
        {
          id: 'count_invitees',
          label: 'Count CFO, Auditor & interested member (5 total).',
          isCorrect: false,
          feedback: 'Wrong — invitees and interested members never count toward AC quorum!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'RPT approved by 2 disinterested independent AC members after recusal (`rptApproved: true`).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm522c-min-1', label: 'Sec. 177(4)(iv) RPT approval cited', keywords: ['177(4)', 'rpt', 'related'], weight: 5, hint: 'Cite Sec. 177(4)(iv) for Audit Committee RPT approval.' },
        { id: 'm522c-min-2', label: 'Interested member recused', keywords: ['recuse', 'neha', 'interested'], weight: 5, hint: 'Record recusal of interested member Neha Shah.' },
        { id: 'm522c-min-3', label: 'Invitees (CFO/Auditor) excluded; quorum = 2', keywords: ['invitee', 'quorum', '2'], weight: 5, hint: 'State CFO & Auditor are invitees; 2 disinterested members met quorum.' },
        { id: 'm522c-min-4', label: 'Arm’s-length pricing noted & approved', keywords: ['arm', 'approv', '40'], weight: 5, hint: 'Record arm’s-length pricing and RPT approval.' },
      ],
      modelMinutes:
        'Audit Committee Meeting (covered public company): Agenda item for ₹40L IT services RPT u/s 177(4)(iv). Interested member Neha Shah recused herself. Invitees (CFO Vikram Joshi and Statutory Auditor Engagement Partner Meera Iyer) did not count for quorum or vote. The 2 remaining disinterested independent directors (quorum = 2 met) reviewed 3 vendor quotes confirming arm’s-length pricing and APPROVED the RPT (`rptApproved: true`).',
    },
    citations: ['Sec. 177(4) role (VERIFIED)', 'Sec. 177(1) and Rule 6 thresholds (VERIFIED)', 'Sec. 174(3)'],
    consequences: {
      passNote: 'Logged `type: "Audit_Committee"`, `thresholdMet: true`, `meetingsThisYear: 4`, `gapDays: 92`, `rptApproved: true`.',
      failNote: 'Counting invitees or interested members invalidates the AC RPT approval.',
    },
  },
];
