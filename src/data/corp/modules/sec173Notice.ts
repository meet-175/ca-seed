import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec173NoticeVerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.16 — Section 173(3): Notice & Shorter Notice.
 */
export const SEC173_NOTICE_VERIFICATION: Sec173NoticeVerificationEntry[] = [
  {
    id: 'v-sec173-3-provisos',
    citation: 'Sec. 173(3) provisos',
    ruleTitle: '7 Days’ Notice & Shorter-Notice Urgent Business Provisos',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'A Board Meeting requires not less than 7 days’ notice in writing to every director at their registered address (hand delivery, post, or electronic means per Rule 3(3)). First proviso: shorter notice allowed to transact urgent business provided at least one Independent Director (ID), if any, is present. Second proviso: if no ID is present, decisions taken at such shorter-notice meeting must be circulated to all directors and are final ONLY on ratification by at least one ID, if any.',
    sourceVerification:
      'Companies Act, 2013 Sec. 173(3) & first/second provisos; Companies (Meetings of Board & its Powers) Rules, 2014 Rule 3(3).',
  },
  {
    id: 'v-ss1-notice-para',
    citation: 'SS-1 notice paragraph',
    ruleTitle: 'Revised ICSI SS-1 Notice, Agenda & Notes on Agenda',
    status: 'VERIFIED',
    effectiveFrom: '2024-04-01',
    note: 'VERIFIED (Revised SS-1, eff. 01-04-2024): Notice of Board Meeting shall be issued in writing to every director with serial number, day, date, time, full venue address, and VC facility details (if provided), together with Agenda and Notes on Agenda at least 7 days before the meeting (longer period if specified in Articles). Fact of shorter notice must be stated in the Notice.',
    sourceVerification:
      'ICSI Revised Secretarial Standard-1 (SS-1) on Meetings of the Board of Directors, effective 01-04-2024.',
  },
];

/**
 * Module M5.16 — Section 173(3): Notice & Shorter Notice (3 playable scenarios)
 * Ledger writes: meetings[] entry with noticeDays, shortNotice, idPresent, ratificationRequired.
 * Compliance flag: 'short_notice_without_id' if ID absent on shorter notice and not circulated for ratification.
 */
export const SEC173_NOTICE_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.16-A: 7 DAYS' NOTICE DEFECT (4 DAYS, NO URGENCY)
  // ==========================================================
  {
    id: 'm516-seven-day-notice',
    moduleCode: 'M5.16',
    code: 'M5.16-A',
    title: '7 Days’ Notice Breach — 4 Days’ Electronic Notice (No Urgency)',
    subtitle: 'Sec. 173(3) · Notice sent 4 days before meeting with no urgent business stated → defect',
    meetingTypeId: 'board_notice_7d',
    meetingKindLabel: 'Board',
    eventDate: '2031-07-14',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — Routine Q2 Vendor Approval Meeting',
    chairmanName: 'Ravi Mehta',
    noticeDays: 4,
    boardNoticeAudit: {
      noticeDays: 4,
      shortNotice: false,
      urgencyStated: false,
      idPresent: true,
      ratificationRequired: false,
      electronicNoticeRule: 'Rule 3(3): Notice sent by email to registered email IDs with delivery log.',
      ss1Ref: 'Revised SS-1 (eff. 01-04-2024): ≥ 7 days notice + Agenda & Notes; fact of shorter notice must be stated.',
      expectedDecision: 'flag_short_notice',
      explanation:
        'Notice sent only 4 days before the meeting for routine (non-urgent) business violates Sec. 173(3) and Revised SS-1. Shorter notice cannot be invoked without urgent business clearly stated.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Routine Board Notice Sent Only 4 Days Early — No Urgency Stated!',
      date: '2031-07-14',
      body: [
        'An electronic notice (via email u/r **Rule 3(3)**) for a **routine office-furniture vendor contract** was dispatched on **10 July 2031** for a Board Meeting on **14 July 2031** — only **4 days’ notice**!',
        'Under **Sec. 173(3)** and **Revised SS-1 (eff. 01-04-2024)**, at least **7 days’ written notice** is mandatory unless the shorter-notice proviso is validly triggered for **urgent business** (and that fact is recorded in the notice).',
        'Highlight the defective **4-day notice line**, select **`Flag Defective 4-Day Notice (No Urgency)`** in Stage 4, and rule on the shadows’ points of order.',
      ],
      keyObjective:
        'Flag the **4-day notice defect** (no urgency stated u/s **173(3)**), distinguish Rule 3(3) electronic delivery from the 7-day timeline, and log `noticeDays: 4`.',
    },
    notice: {
      noticeDate: '2031-07-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm516a-l1',
          label: 'Electronic Delivery Mode (Rule 3(3))',
          text: 'Sent by email from cs@aaravtech.in to all directors’ registered email addresses with PDF agenda and read-receipt log.',
          isDefective: false,
        },
        {
          id: 'm516a-l2',
          label: '4-Day Notice Window / No Urgency (Trap)',
          text: '“Notice dated 10 July 2031 for routine Board Meeting on 14 July 2031 (4 days’ notice) to review quarterly stationery & furniture vendor quotes. No urgency applies.”',
          isDefective: true,
          defectType: 'short_notice',
          defectExplanation:
            'Defect! Sec. 173(3) & Revised SS-1 require ≥ 7 days’ notice for Board Meetings. Sending only 4 days’ notice without urgent business stated cannot rely on the shorter-notice proviso!',
          citation: 'Sec. 173(3) & Revised SS-1',
        },
        {
          id: 'm516a-l3',
          label: 'VC Facility Option',
          text: 'Directors may participate electronically via video conference link enclosed in the agenda pack.',
          isDefective: false,
        },
        {
          id: 'm516a-l4',
          label: 'Registered Office Venue',
          text: 'Venue: 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm516a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'We sent the notice by email under Rule 3(3), so surely 4 days is fast enough even without urgent business?',
          legalPoint: 'Confusing electronic delivery mode with 7-day notice period',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 173(3) & Rule 3(3)',
          csAdvice:
            'Overrule! Electronic delivery u/r 3(3) is valid mode, NOT a shortcut to reduce the 7-day notice period for routine business.',
        },
      },
      {
        id: 'm516a-id',
        role: 'Independent Director (Present)',
        name: 'Meera Nair (ID)',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'My presence as an ID only cures a shorter notice when URGENT business is stated! Routine stationery vendor approval lacks urgency — flag this 4-day notice as defective under Sec. 173(3).',
          legalPoint: 'Urgent business prerequisite under first proviso',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(3) First Proviso',
          csAdvice:
            'Sustain the Independent Director! Without urgent business stated, shorter notice is defective even if an ID attends.',
        },
      },
      {
        id: 'm516a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Under Revised SS-1 (eff. 01-04-2024), the fact of shorter notice must be explicitly recorded in the Notice and Minutes, and minimum 7 days applies to routine business.',
          legalPoint: 'Revised SS-1 notice documentation requirement',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Revised SS-1 (01-04-2024)',
          csAdvice:
            'Sustain the CS to uphold Revised SS-1 notice standards.',
        },
      },
      {
        id: 'm516a-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm516a-d2',
        role: 'Director',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm516a-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
    ],
    resolution: {
      title: 'Defer Routine Vendor Approval & Re-Issue Compliant 7-Day Notice',
      type: 'Board',
      text: 'RESOLVED THAT because only 4 days’ notice was given without urgent business stated under Sec. 173(3) & Revised SS-1, routine vendor approval be deferred to a fresh meeting called with not less than 7 days’ written notice.',
    },
    discussionItems: [
      {
        id: 'm516a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Check 7-Day Notice Period (10 Jul → 14 Jul = 4d)',
        section: 'Sec. 173(3)',
        raisedBy: 'Company Secretary',
        summary: '4 days < 7 days statutory minimum; notice falls short by 3 days.',
      },
      {
        id: 'm516a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Verify Rule 3(3) Electronic Delivery',
        section: 'Rule 3(3)',
        raisedBy: 'Chairperson',
        summary: 'Email delivery is valid mode, but does not waive the 7-day timeline.',
      },
      {
        id: 'm516a-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Confirm No Urgent Business Exception',
        section: 'Sec. 173(3) Proviso 1',
        raisedBy: 'Meera Nair (ID)',
        summary: 'ID presence alone does not justify shorter notice for routine vendor quotes.',
      },
      {
        id: 'm516a-d4',
        itemNumber: 'Item 4',
        kind: 'Ordinary',
        title: 'Defer & Re-Issue Fresh 7-Day Notice',
        section: 'Revised SS-1',
        raisedBy: 'Board',
        summary: 'Record deferral and reissue notice compliant with Revised SS-1 (01-04-2024).',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Board quorum met (4 directors present ≥ 2 required u/s 174(1)), including 1 Independent Director.',
      citation: 'Sec. 174(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'Flag 4d notice defect; re-issue fresh 7d notice.',
          isCorrect: true,
          feedback: 'Correct — notice defect caught cleanly despite quorum being present.',
        },
        {
          id: 'adj_pass',
          label: 'Ignore 4-day defect; pass routine contract now.',
          isCorrect: false,
          feedback: 'Wrong — breaches Sec. 173(3) and Revised SS-1.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Board resolved (3 support vs 1 object) to defer routine business and re-issue a compliant 7-day notice.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm516a-min-1', label: '4-day notice shortfall vs. 7-day rule (Sec. 173(3))', keywords: ['4 day', '7 day', '173(3)', 'short notice'], weight: 5, hint: 'Note notice was sent 4 days early vs. the 7-day minimum u/s 173(3).' },
        { id: 'm516a-min-2', label: 'No urgent business stated', keywords: ['urgent', 'urgency', 'routine'], weight: 5, hint: 'Record that no urgent business was stated to invoke the proviso.' },
        { id: 'm516a-min-3', label: 'Rule 3(3) / Revised SS-1 reference', keywords: ['rule 3', 'ss-1', 'electronic', 'email'], weight: 5, hint: 'Reference Rule 3(3) electronic notice and Revised SS-1.' },
        { id: 'm516a-min-4', label: 'Deferred for fresh 7-day notice', keywords: ['defer', 're-issue', 'fresh', 'passed'], weight: 5, hint: 'Confirm routine item was deferred pending fresh 7-day notice.' },
      ],
      modelMinutes:
        'Board noted electronic notice (Rule 3(3)) dated 10 July 2031 gave only 4 days’ notice for the 14 July 2031 meeting with no urgent business stated, breaching Sec. 173(3) and Revised SS-1 (eff. 01-04-2024). Presence of an Independent Director does not validate shorter notice for routine items. Board resolved to defer the vendor contract and re-issue a fresh 7-day written notice.',
    },
    citations: ['Sec. 173(3) (VERIFIED)', 'Rule 3(3)', 'Revised SS-1 (01-04-2024)'],
    consequences: {
      passNote: '4-day notice defect flagged accurately (`noticeDays: 4`, `shortNotice: false`, `idPresent: true`, `ratificationRequired: false`).',
      failNote: 'Proceeding on defective non-urgent shorter notice violates Sec. 173(3) and attracts Sec. 173(4) officer penalties.',
    },
  },

  // ==========================================================
  // M5.16-B: SHORTER NOTICE — VALID (URGENT + ID PRESENT)
  // ==========================================================
  {
    id: 'm516-shorter-notice-valid',
    moduleCode: 'M5.16',
    code: 'M5.16-B',
    title: 'Valid Shorter Notice — Urgent Business & ID Present',
    subtitle: 'Sec. 173(3) First Proviso · 2 days’ notice, urgent cyber-breach remediation, ID present → decisions valid',
    meetingTypeId: 'board_notice_short_valid',
    meetingKindLabel: 'Board',
    eventDate: '2031-07-22',
    meetingTime: '09:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 (+ VC)',
    calledBy: 'Chairperson — Urgent Cybersecurity Remediation Board Meeting',
    chairmanName: 'Ravi Mehta',
    noticeDays: 2,
    boardNoticeAudit: {
      noticeDays: 2,
      shortNotice: true,
      urgencyStated: true,
      idPresent: true,
      ratificationRequired: false,
      electronicNoticeRule: 'Rule 3(3): Shorter-notice PDF emailed & SMS-alerted with urgency clearly stated.',
      ss1Ref: 'Revised SS-1 (eff. 01-04-2024): Fact of shorter notice & urgent business explicitly stated in Notice and Minutes.',
      expectedDecision: 'valid_short_notice',
      explanation:
        'Urgent business + shorter notice (2 days) + at least ONE Independent Director PRESENT (Meera Nair, ID) = valid meeting and final decisions under Sec. 173(3) First Proviso. No subsequent ratification required.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Urgent 2-Day Shorter Notice: Ransomware Containment Budget (ID Attending!)',
      date: '2031-07-22',
      body: [
        'A critical **cybersecurity incident** required convening an urgent Board Meeting on **2 days’ notice** (`20 July → 22 July 2031`) to authorise ₹45 Lakh emergency containment spend.',
        'The notice **explicitly states urgency and shorter notice** (per **Revised SS-1**), was sent via email (per **Rule 3(3)**), and **Independent Director Meera Nair IS PRESENT**.',
        'Confirm under **Sec. 173(3) First Proviso** that **decisions are VALID and FINAL immediately** (no ratification required!). Spot the subtle trap line claiming even urgent meetings need 30 days’ approval.',
      ],
      keyObjective:
        'Validate **shorter notice with urgent business & ID present** (`idPresent: true`, `ratificationRequired: false`) and reject the false demand to re-ratify.',
    },
    notice: {
      noticeDate: '2031-07-20',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm516b-l1',
          label: 'Explicit Shorter-Notice & Urgency Clause (SS-1)',
          text: '“SHORTER NOTICE (2 DAYS) — Issued under Sec. 173(3) First Proviso to transact urgent business: emergency ransomware containment budget of ₹45 Lakh.”',
          isDefective: false,
        },
        {
          id: 'm516b-l2',
          label: 'False Blanket Ban on Shorter Notice (Trap)',
          text: '“Even where an Independent Director is present at an urgent shorter-notice meeting, decisions remain legally void until ratified again at the next AGM.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Under Sec. 173(3) First Proviso, shorter notice for urgent business WITH at least one ID present produces VALID, FINAL Board decisions immediately — no ratification at a Board meeting or AGM is required!',
          citation: 'Sec. 173(3) First Proviso',
        },
        {
          id: 'm516b-l3',
          label: 'Rule 3(3) Electronic Dispatch',
          text: 'Dispatched electronically to all directors with video-conferencing dial-in details and urgent incident brief.',
          isDefective: false,
        },
        {
          id: 'm516b-l4',
          label: 'Independent Director Attendance',
          text: 'Smt. Meera Nair (Independent Director) confirmed attendance in person at the meeting.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm516b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm516b-id',
        role: 'Independent Director (Present)',
        name: 'Meera Nair (ID)',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'I am personally present as Independent Director and this cybersecurity spend is genuinely urgent! Confirm on record that our resolution is valid and final immediately under Sec. 173(3) First Proviso.',
          legalPoint: 'Valid shorter notice with ID present — no ratification needed',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(3) First Proviso',
          csAdvice:
            'Sustain Meera Nair (ID)! Decisions at an urgent shorter-notice meeting with ≥ 1 ID present are final immediately.',
        },
      },
      {
        id: 'm516b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'm516b-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm516b-d2',
        role: 'Director (Over-cautious)',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Even though Meera (ID) is right here, shouldn’t we freeze the ₹45L spend until shareholders ratify it at the next AGM?',
          legalPoint: 'Unnecessary AGM ratification demand',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 173(3) First Proviso',
          csAdvice:
            'Overrule Neha! Sec. 173(3) First Proviso makes Board decisions final immediately when at least one ID attends.',
        },
      },
      {
        id: 'm516b-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Per Revised SS-1 (eff. 01-04-2024), confirm the minutes explicitly state the fact of shorter notice, urgency reason, and Meera Nair’s (ID) attendance.',
          legalPoint: 'Revised SS-1 shorter-notice minutes entry',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Revised SS-1 (01-04-2024)',
          csAdvice:
            'Sustain to keep the minutes audit-ready.',
        },
      },
    ],
    resolution: {
      title: 'Approve Urgent ₹45 Lakh Cybersecurity Containment Budget',
      type: 'Board',
      text: 'RESOLVED THAT pursuant to Sec. 173(3) First Proviso (urgent business, shorter notice of 2 days, Independent Director Meera Nair present), emergency expenditure up to ₹45 Lakh for ransomware containment be approved as final and binding immediately.',
    },
    discussionItems: [
      {
        id: 'm516b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Verify Urgency & Revised SS-1 Shorter-Notice Statement',
        section: 'Sec. 173(3) / SS-1',
        raisedBy: 'Company Secretary',
        summary: 'Active ransomware incident qualifies as urgent business; notice states shorter notice.',
      },
      {
        id: 'm516b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Confirm Independent Director Presence',
        section: 'Sec. 173(3) Proviso 1',
        raisedBy: 'Meera Nair (ID)',
        summary: '1 ID present satisfies First Proviso; no ratification needed.',
      },
      {
        id: 'm516b-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Approve ₹45L Emergency Containment Spend',
        section: 'Sec. 173(3)',
        raisedBy: 'Managing Director',
        summary: 'Board passes binding resolution immediately.',
      },
      {
        id: 'm516b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Record Fact of Shorter Notice in Minutes',
        section: 'Revised SS-1',
        raisedBy: 'Statutory Auditor',
        summary: 'Document urgency, shorter-notice fact, and ID attendance per Revised SS-1.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Board quorum met (4 directors present ≥ 2 required), including 1 Independent Director (Meera Nair).',
      citation: 'Sec. 174(1) & Sec. 173(3)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'ID present — approve urgent resolution as final.',
          isCorrect: true,
          feedback: 'Correct — Sec. 173(3) First Proviso fully satisfied.',
        },
        {
          id: 'adj_wait',
          label: 'Freeze spend and wait 7 days despite ID being present.',
          isCorrect: false,
          feedback: 'Unnecessary — First Proviso allows valid urgent decisions with ID present.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Urgent resolution valid & final immediately (3 support vs 1 object; ID present; ratificationRequired: false).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm516b-min-1', label: 'Fact of shorter notice (2 days) & urgent business', keywords: ['shorter notice', '2 day', 'urgent', 'ransomware'], weight: 5, hint: 'Record the 2-day shorter notice and urgent cybersecurity reason.' },
        { id: 'm516b-min-2', label: 'Independent Director present (Meera Nair)', keywords: ['independent director', 'meera nair', 'id present'], weight: 5, hint: 'Confirm Independent Director Meera Nair attended.' },
        { id: 'm516b-min-3', label: 'Decision valid & final immediately (no ratification)', keywords: ['valid', 'final', 'no ratification', 'first proviso'], weight: 5, hint: 'Confirm decisions are final under Sec. 173(3) First Proviso.' },
        { id: 'm516b-min-4', label: 'Revised SS-1 / ₹45L budget noted', keywords: ['45', 'ss-1', 'passed'], weight: 5, hint: 'Note Revised SS-1 compliance and approval of the ₹45L budget.' },
      ],
      modelMinutes:
        'Urgent Board Meeting held on 22 July 2031 with 2 days’ shorter notice (dispatched electronically u/r Rule 3(3) stating fact of shorter notice per Revised SS-1 eff. 01-04-2024) for emergency ransomware containment. Independent Director Smt. Meera Nair was present; under Sec. 173(3) First Proviso, decisions are valid and final immediately without further ratification. Board approved up to ₹45 Lakh emergency spend.',
    },
    citations: ['Sec. 173(3) First Proviso (VERIFIED)', 'Rule 3(3)', 'Revised SS-1 (01-04-2024)'],
    consequences: {
      passNote: 'Valid urgent shorter notice confirmed (`noticeDays: 2`, `shortNotice: true`, `idPresent: true`, `ratificationRequired: false`).',
      failNote: 'Misapplying Sec. 173(3) First Proviso delays critical cybersecurity action unnecessarily.',
    },
  },

  // ==========================================================
  // M5.16-C: SHORTER NOTICE — ID ABSENT (RATIFICATION REQUIRED!)
  // ==========================================================
  {
    id: 'm516-shorter-notice-id-absent',
    moduleCode: 'M5.16',
    code: 'M5.16-C',
    title: 'Shorter Notice — ID Absent (Circulate for Ratification!)',
    subtitle: 'Sec. 173(3) Second Proviso · No ID present — Board wrongly treats decision as final!',
    meetingTypeId: 'board_notice_short_no_id',
    meetingKindLabel: 'Board',
    eventDate: '2031-07-29',
    meetingTime: '04:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — Urgent Working-Capital Bridge Loan Meeting',
    chairmanName: 'Ravi Mehta',
    noticeDays: 2,
    boardNoticeAudit: {
      noticeDays: 2,
      shortNotice: true,
      urgencyStated: true,
      idPresent: false,
      ratificationRequired: true,
      electronicNoticeRule: 'Rule 3(3): Emailed 2 days prior; Meera Nair (ID) could NOT attend.',
      ss1Ref: 'Revised SS-1 (eff. 01-04-2024): Decisions must be circulated to ALL directors and ratified by ≥ 1 ID to become final.',
      expectedDecision: 'circulate_for_ratification',
      explanation:
        'Under Sec. 173(3) Second Proviso, because NO Independent Director was present at the shorter-notice meeting, decisions are NOT final yet — they MUST be circulated to all directors and become final ONLY on ratification by at least one ID!',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'TRAP: Urgent 2-Day Meeting Held Without ID — Board Treating Decision as Final!',
      date: '2031-07-29',
      body: [
        'An urgent Board Meeting was held on **2 days’ notice** to approve a ₹2 Cr bridge loan. **Independent Director Meera Nair is ABSENT** (travel conflict — marked `absent` in the shadow room!).',
        'The Chairperson insists the resolution is **“FINAL IMMEDIATELY”** and wants the bank mandate executed tonight!',
        'Flag the defective finality clause in the notice, **select `Circulate for Ratification` in Stage 4**, and prevent the **`short_notice_without_id`** breach under **Sec. 173(3) Second Proviso**!',
      ],
      keyObjective:
        'Catch the missing **ID**, reject immediate finality, select **`Circulate for Ratification`**, and log `idPresent: false`, `ratificationRequired: true`.',
    },
    notice: {
      noticeDate: '2031-07-27',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm516c-l1',
          label: 'Urgency & 2-Day Shorter Notice',
          text: 'Shorter notice (2 days) issued electronically u/r Rule 3(3) to approve urgent ₹2 Cr working-capital bridge facility.',
          isDefective: false,
        },
        {
          id: 'm516c-l2',
          label: 'False Finality Without ID (Trap)',
          text: '“Even though no Independent Director attended today’s shorter-notice meeting, all resolutions passed are FINAL and executable immediately without circulation or ID ratification.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Sec. 173(3) Second Proviso strictly requires that when NO Independent Director is present at a shorter-notice meeting, decisions MUST be circulated to all directors and are final ONLY upon ratification by at least one ID (if any)!',
          citation: 'Sec. 173(3) Second Proviso',
        },
        {
          id: 'm516c-l3',
          label: 'Independent Director Absence Log',
          text: 'Attendance register records Smt. Meera Nair (Independent Director): ABSENT (leave of absence requested).',
          isDefective: false,
        },
        {
          id: 'm516c-l4',
          label: 'Revised SS-1 Circulation Requirement',
          text: 'Draft decisions & minutes must be circulated promptly to all directors, including the absent ID.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm516c-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'We have quorum without Meera (ID)! Mark the ₹2 Cr bridge loan resolution FINAL tonight — we don’t need to circulate it for her ratification!',
          legalPoint: 'Treating shorter-notice decision as final without ID',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 173(3) Second Proviso',
          csAdvice:
            'Overrule the Chairperson! Executing a shorter-notice decision without ID ratification breaches Sec. 173(3) Second Proviso and logs `short_notice_without_id`.',
        },
      },
      {
        id: 'm516c-id',
        role: 'Independent Director (ABSENT)',
        name: 'Meera Nair (ID · Absent)',
        silhouette: 'independent_director',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm516c-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Because ID Meera Nair is ABSENT, Sec. 173(3) Second Proviso triggers: circulate decisions to ALL directors and hold execution until ratified by at least one ID!',
          legalPoint: 'Mandatory circulation & ID ratification',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(3) Second Proviso',
          csAdvice:
            'Sustain the CS! Select “Circulate for Ratification” in Stage 4 to comply.',
        },
      },
      {
        id: 'm516c-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm516c-d2',
        role: 'Director',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm516c-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Record `idPresent: false` and `ratificationRequired: true` — failing to circulate triggers compliance flag `short_notice_without_id`!',
          legalPoint: 'Prevent short_notice_without_id compliance breach',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(3) Second Proviso',
          csAdvice:
            'Sustain to ensure the ledger truthfully tracks pending ratification.',
        },
      },
    ],
    resolution: {
      title: 'Approve ₹2 Cr Bridge Loan — Subject to Circulation & ID Ratification',
      type: 'Board',
      text: 'RESOLVED THAT the ₹2 Cr bridge facility approved at this shorter-notice meeting (no ID present) be circulated to all directors and shall become FINAL only upon ratification by at least one Independent Director under Sec. 173(3) Second Proviso.',
    },
    discussionItems: [
      {
        id: 'm516c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Log ID Absence (Meera Nair Absent)',
        section: 'Sec. 173(3) Proviso 2',
        raisedBy: 'Company Secretary',
        summary: 'Quorum met (3 executive directors), but zero IDs present.',
      },
      {
        id: 'm516c-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Reject Immediate Finality',
        section: 'Sec. 173(3) Proviso 2',
        raisedBy: 'Chairperson',
        summary: 'Do NOT execute bank mandate before ID ratification.',
      },
      {
        id: 'm516c-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Circulate Decisions to All Directors',
        section: 'Revised SS-1',
        raisedBy: 'Company Secretary',
        summary: 'Send minutes/decision extract to all directors including Meera Nair (ID).',
      },
      {
        id: 'm516c-d4',
        itemNumber: 'Item 4',
        kind: 'Ordinary',
        title: 'Hold Finality Pending ≥ 1 ID Ratification',
        section: 'Sec. 173(3) Proviso 2',
        raisedBy: 'Statutory Auditor',
        summary: 'Log `ratificationRequired: true` cleanly in the ledger.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Board quorum met (3 present ≥ 2 required u/s 174(1)), BUT Independent Director is ABSENT.',
      citation: 'Sec. 174(1) & Sec. 173(3) Proviso 2',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'ID absent — pass subject to circulation & ID ratification.',
          isCorrect: true,
          feedback: 'Correct — decisions are provisional until ratified by ≥ 1 ID.',
        },
        {
          id: 'adj_final',
          label: 'Execute immediately as final without circulating to the absent ID.',
          isCorrect: false,
          feedback: 'Wrong — directly breaches Sec. 173(3) Second Proviso!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Resolution passed provisionally (2 support vs 1 object), pending mandatory circulation & ratification by ≥ 1 ID.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm516c-min-1', label: 'Shorter notice & ID absent recorded', keywords: ['shorter notice', 'absent', 'id', 'independent director'], weight: 5, hint: 'Note that the meeting was held at shorter notice with the ID absent.' },
        { id: 'm516c-min-2', label: 'Sec. 173(3) Second Proviso cited', keywords: ['173(3)', 'second proviso', 'proviso'], weight: 5, hint: 'Cite Sec. 173(3) Second Proviso.' },
        { id: 'm516c-min-3', label: 'Circulate decisions to all directors', keywords: ['circulate', 'all directors'], weight: 5, hint: 'State decisions must be circulated to all directors.' },
        { id: 'm516c-min-4', label: 'Final only upon ratification by ≥ 1 ID', keywords: ['ratif', 'final only', 'pending'], weight: 5, hint: 'Confirm decision is final only on ratification by at least one ID.' },
      ],
      modelMinutes:
        'Urgent Board Meeting held on 29 July 2031 at 2 days’ shorter notice (Rule 3(3) electronic notice; Revised SS-1 eff. 01-04-2024). Independent Director Smt. Meera Nair was absent. Pursuant to Sec. 173(3) Second Proviso, decisions regarding the ₹2 Cr bridge facility are NOT final immediately; they shall be circulated to all directors and become final only on ratification by at least one Independent Director.',
    },
    citations: ['Sec. 173(3) Second Proviso (VERIFIED)', 'Rule 3(3)', 'Revised SS-1 (01-04-2024)'],
    consequences: {
      passNote: 'Properly flagged ID absence, selected Circulate for Ratification (`shortNotice: true`, `idPresent: false`, `ratificationRequired: true`).',
      failNote: 'Treating a shorter-notice decision without an ID as final triggers compliance flag `short_notice_without_id`!',
    },
  },
];
