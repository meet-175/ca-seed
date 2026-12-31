import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec184VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.21 — Section 184: Director Interest & Recusal.
 */
export const SEC184_INTEREST_VERIFICATION: Sec184VerificationEntry[] = [
  {
    id: 'v-sec184-1-2-pvt',
    citation: 'Sec. 184(1), 184(2), private company exception',
    ruleTitle: 'Standing Disclosure, Recusal, Private Co. Exception & Sec. 174(3) Quorum',
    status: 'VERIFIED',
    effectiveFrom: '2015-06-05',
    note: 'Sec. 184(1): Every director discloses concern/interest in any company/body corporate/firm/AOI at the first Board meeting in which he participates, at the first Board meeting of every FY, and whenever there is any change (at the next Board meeting). Sec. 184(2): A director interested (alone or with other directors holding > 2% shareholding in a body corporate, or promoter/manager/CEO, or firm where he/relative is partner/owner/member) MUST disclose interest and MUST NOT participate in such meeting (nor count toward quorum under Sec. 174(3)). Private-company exception (GSR 464(E), 5 June 2015, amended 13 June 2017): For a private company, Sec. 184(2) applies with the exception that the interested director MAY participate in the meeting AFTER disclosure of his interest.',
    sourceVerification:
      'Companies Act, 2013 Sec. 184(1)–(2), Sec. 174(3); MCA Notification GSR 464(E) (05-06-2015) as amended by GSR 583(E) (13-06-2017).',
  },
  {
    id: 'v-mbp1-form',
    citation: 'MBP-1 form',
    ruleTitle: 'Form MBP-1 Notice of Interest by Director (Rule 9)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Rule 9(1) of Companies (Meetings of Board & its Powers) Rules, 2014 prescribes Form MBP-1 for general notice of concern or interest under Sec. 184(1). All Form MBP-1 notices must be kept at the registered office, preserved for 8 years from the end of the FY to which they relate, and entered in the Register of Contracts/Arrangements (Form MBP-4 u/s 189).',
    sourceVerification:
      'Companies (Meetings of Board & its Powers) Rules, 2014 Rule 9 & Form MBP-1; Sec. 189.',
  },
];

/**
 * Module M5.21 — Section 184: Director Interest & Recusal (3 playable scenarios)
 * Ledger writes: meetings[] with interestDisclosures[], recusals[]; registers.contracts / rpts entry.
 * Compliance flag: '184_2_not_complied' if disclosure omission / recusal / private exception is missed.
 */
export const SEC184_INTEREST_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.21-A: STANDING DISCLOSURE (FORM MBP-1 — OMITTED CHANGE)
  // ==========================================================
  {
    id: 'm521-standing-mbp1-disclosure',
    moduleCode: 'M5.21',
    code: 'M5.21-A',
    title: 'Standing Disclosure (MBP-1) — Omitted Shareholding Change',
    subtitle: 'Sec. 184(1) & Rule 9 (MBP-1) · First FY Board Meeting; director omitted >2% stake change',
    meetingTypeId: 'board_sec184_mbp1',
    meetingKindLabel: 'Board',
    eventDate: '2031-04-14',
    meetingTime: '10:30 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Company Secretary — First Board Meeting of FY 2031–32',
    chairmanName: 'Ravi Mehta',
    sec184Audit: {
      kind: 'standing_mbp1',
      entityType: 'Pvt',
      directorName: 'Neha Shah',
      relatedEntity: 'Apex Logistics Pvt. Ltd.',
      interestNature: 'Shareholding increased from 1.5% to 4.2% (exceeds 2% threshold u/s 184(2))',
      formRef: 'MBP-1',
      omittedChangeLabel: 'Omitted 1.5% → 4.2% shareholding increase in Apex Logistics Pvt. Ltd.',
      quorumInteractionNote:
        'General MBP-1 standing disclosure is noted by the Board. Once Apex Logistics contracts are tabled later, check Sec. 184(2) & Sec. 174(3) based on company type.',
      expectedAction: 'flag_mbp1_omission',
      expectedDisclosures: [
        {
          directorName: 'Neha Shah',
          entity: 'Apex Logistics Pvt. Ltd.',
          natureOfInterest: 'Shareholding 4.2% (changed from 1.5% — > 2% threshold)',
          form: 'MBP-1',
          omittedChangeFlagged: true,
          date: '2031-04-14',
        },
        {
          directorName: 'Ravi Mehta',
          entity: 'None (Nil disclosure)',
          natureOfInterest: 'No disclosable interest u/s 184(1)',
          form: 'MBP-1',
          date: '2031-04-14',
        },
      ],
      expectedRecusal: {
        directorName: 'Neha Shah',
        recused: false,
        countedForQuorum: true,
        reason: 'Standing MBP-1 noting item only — no contract approval voted on at this agenda item.',
      },
      registerEntry: {
        bucket: 'contracts',
        label: 'MBP-1 Register Update — Neha Shah (Apex Logistics Pvt. Ltd., 4.2%)',
        detail: 'Updated Sec. 184(1) Form MBP-1 filed at first BM of FY 2031–32 capturing omitted shareholding jump (1.5% → 4.2%). Preserve 8 years (Rule 9).',
      },
      explanation:
        'Under Sec. 184(1) & Rule 9, every director must disclose interest in Form MBP-1 at the first Board Meeting of each FY AND report any change at the first BM held after the change. Neha Shah omitted her shareholding jump from 1.5% to 4.2% in supplier Apex Logistics Pvt. Ltd. — player MUST flag the omission and log an amended MBP-1.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'First Board Meeting of FY 2031–32 — Annual Form MBP-1 Review',
      date: '2031-04-14',
      body: [
        'At the **first Board Meeting of FY 2031–32**, every director must submit their standing notice of interest in **Form MBP-1** under **Sec. 184(1)** and **Rule 9**.',
        'Director **Neha Shah** (highlighted with a **red ring**) filed a "No change from last year" MBP-1 — omitting that she increased her shareholding in supplier **Apex Logistics Pvt. Ltd.** from **1.5% to 4.2%** (crossing the **2%** threshold)!',
        'Flag the **omitted shareholding change** in the notice and in the **Sec. 184 Disclosure Panel** in Stage 4 so the Register of Contracts (`registers.contracts`) and `interestDisclosures[]` stay accurate.',
      ],
      keyObjective:
        'Flag Neha Shah’s **omitted Form MBP-1 shareholding change** (1.5% → 4.2%), log `interestDisclosures[]`, and update `registers.contracts`.',
    },
    notice: {
      noticeDate: '2031-04-07',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm521a-n1',
          label: 'Agenda Item 1 — Sec. 184(1)',
          text: 'Take on record annual general notices of interest in Form MBP-1 from all directors at the first Board Meeting of FY 2031–32.',
          isDefective: false,
        },
        {
          id: 'm521a-n2',
          label: 'MBP-1 Declaration — DEFECT',
          text: 'Director Neha Shah submitted a carry-forward MBP-1 declaring "Nil change in shareholdings" (omitting her new 4.2% stake in Apex Logistics Pvt. Ltd., up from 1.5%).',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 184(1) & Form MBP-1',
          defectExplanation:
            'Defect! Sec. 184(1) mandates disclosing ANY change in previously disclosed interest in Form MBP-1 at the first BM after the change. Failing to disclose the 1.5% → 4.2% jump violates Sec. 184(1) and hides a >2% interest!',
        },
        {
          id: 'm521a-n3',
          label: 'Custody & Retention',
          text: 'Signed Form MBP-1 notices to be retained at the Registered Office for 8 years from the end of FY 2031–32 (Rule 9(3)).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm521a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521a-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521a-d2',
        role: 'Director (Interested)',
        name: 'Neha Shah (4.2% Apex)',
        silhouette: 'md',
        stance: 'object',
        isInterested: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'I already filed MBP-1 last year at 1.5% — surely I don’t need a fresh MBP-1 just because I bought more shares to reach 4.2%?',
          legalPoint: 'Sec. 184(1) requires disclosing any change in interest',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 184(1) & Rule 9 (MBP-1)',
          csAdvice:
            'Overrule Neha Shah! Any change in previously disclosed disclosures MUST be reported in Form MBP-1 at the first BM after the change — especially crossing 2%!',
        },
      },
      {
        id: 'm521a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Collect a fresh signed Form MBP-1 reflecting the 4.2% stake in Apex Logistics and update the Register of Contracts (`registers.contracts`).',
          legalPoint: 'Complete MBP-1 record & 8-year custody',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 184(1) & Form MBP-1',
          csAdvice:
            'Sustain the CS so `interestDisclosures[]` and the MBP-4/contracts register are complete.',
        },
      },
    ],
    resolution: {
      title: 'Note Annual Form MBP-1 Disclosures & Amended 4.2% Stake (FY 2031–32)',
      type: 'Board',
      text: 'RESOLVED that the Board takes on record Form MBP-1 disclosures u/s 184(1) and directs Director Neha Shah to file an amended MBP-1 reflecting the change in shareholding in Apex Logistics Pvt. Ltd. from 1.5% to 4.2%, to be entered in the Register of Contracts.',
    },
    discussionItems: [
      {
        id: 'm521a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Annual Form MBP-1 Filing (First FY BM)',
        section: 'Sec. 184(1) & Rule 9',
        raisedBy: 'Company Secretary',
        summary: 'Standing disclosure required every financial year.',
      },
      {
        id: 'm521a-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Flag Omitted Shareholding Change (1.5% → 4.2%)',
        section: 'Sec. 184(1)',
        raisedBy: 'Company Secretary',
        summary: 'Any change must be disclosed at the next BM.',
      },
      {
        id: 'm521a-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Update Register & 8-Year Retention',
        section: 'Rule 9(3) / Sec. 189',
        raisedBy: 'Chairperson',
        summary: 'Preserve signed MBP-1 notices at Registered Office for 8 years.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: '3/3 directors present. Standing MBP-1 noting item — require amended Form MBP-1 for omitted 4.2% stake.',
      citation: 'Sec. 184(1) & Rule 9 (MBP-1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'flag_mbp1',
      adjournmentOptions: [
        {
          id: 'flag_mbp1',
          label: 'Flag 1.5% → 4.2% omission; collect amended MBP-1.',
          isCorrect: true,
          feedback: 'Correct — standing disclosure updated and logged in `registers.contracts`.',
        },
        {
          id: 'accept_incomplete',
          label: 'Accept the incomplete "Nil change" Form MBP-1 as filed.',
          isCorrect: false,
          feedback: 'Wrong — violates Sec. 184(1) & triggers `184_2_not_complied` risk!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Board notes annual MBP-1 disclosures and records amended 4.2% shareholding disclosure.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm521a-min-1', label: 'Form MBP-1 & Sec. 184(1) cited', keywords: ['mbp-1', '184'], weight: 5, hint: 'Cite Sec. 184(1) and Form MBP-1.' },
        { id: 'm521a-min-2', label: 'Omitted change (1.5% to 4.2%) flagged', keywords: ['4.2', 'change', 'apex'], weight: 5, hint: 'Note the omitted 1.5% → 4.2% shareholding change in Apex Logistics.' },
        { id: 'm521a-min-3', label: 'First BM of FY / 8-year custody noted', keywords: ['first', '8 year', 'rule 9'], weight: 5, hint: 'Note first BM of FY and 8-year custody rule.' },
        { id: 'm521a-min-4', label: 'Register of Contracts update', keywords: ['register', 'contract', '189'], weight: 5, hint: 'Note entry into the Register of Contracts u/s 189.' },
      ],
      modelMinutes:
        'At the first Board Meeting of FY 2031–32, the Board took on record Form MBP-1 disclosures u/s 184(1) and Rule 9. The omission of Director Neha Shah’s shareholding change in Apex Logistics Pvt. Ltd. (1.5% → 4.2%) was flagged, and an amended signed Form MBP-1 was mandated for preservation at the Registered Office for 8 years and update in the Register of Contracts u/s 189.',
    },
    citations: ['Sec. 184(1) (VERIFIED)', 'MBP-1 form (VERIFIED)', 'Rule 9'],
    consequences: {
      passNote: 'Updated MBP-1 logged in `interestDisclosures[]` and `registers.contracts`.',
      failNote: 'Accepting an incomplete MBP-1 triggers compliance flag `184_2_not_complied`.',
    },
  },

  // ==========================================================
  // M5.21-B: INTERESTED DIRECTOR RECUSAL (PUBLIC COMPANY)
  // ==========================================================
  {
    id: 'm521-public-recusal-184-2',
    moduleCode: 'M5.21',
    code: 'M5.21-B',
    title: 'Interested Director Recusal — Public Co. (Sec. 184(2) & 174(3))',
    subtitle: 'Public Co. · >2% stake / firm partner → disclose, RECUSE & exclude from quorum',
    meetingTypeId: 'board_sec184_public_recusal',
    meetingKindLabel: 'Board',
    eventDate: '2031-11-07',
    meetingTime: '11:30 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai (Public Co. Case)',
    calledBy: 'Chairperson — Vendor Contract Approval (Public Co.)',
    chairmanName: 'Ravi Mehta',
    sec184Audit: {
      kind: 'public_recusal',
      entityType: 'Public',
      directorName: 'Neha Shah',
      relatedEntity: 'Apex Logistics Pvt. Ltd. (4.2% stake) & Shah Associates (brother is partner)',
      interestNature: 'Holds >2% equity (4.2%) in body corporate & relative is partner in contracting firm',
      formRef: 'MBP-1',
      quorumInteractionNote:
        'Sec. 174(3): Neha Shah is NOT counted toward quorum for this item! With 3 total directors, 2 remaining disinterested directors meet the minimum quorum of 2 — if 2 of 3 were interested, the item could NOT be transacted.',
      expectedAction: 'recuse',
      expectedDisclosures: [
        {
          directorName: 'Neha Shah',
          entity: 'Apex Logistics Pvt. Ltd. / Shah Associates',
          natureOfInterest: '4.2% equity (>2% threshold) & relative is partner in firm',
          form: 'MBP-1',
          date: '2031-11-07',
        },
      ],
      expectedRecusal: {
        directorName: 'Neha Shah',
        recused: true,
        countedForQuorum: false,
        reason: 'Public company u/s 184(2): interested director must disclose, recuse (no participation), and be excluded from quorum (Sec. 174(3)).',
      },
      registerEntry: {
        bucket: 'both',
        label: 'Contract & RPT — Apex Logistics / Shah Associates (Neha Shah Recused)',
        detail: 'Public company contract approved by 2 disinterested directors. Neha Shah disclosed u/s 184(2), recused from discussion/voting, and excluded from quorum u/s 174(3).',
      },
      explanation:
        'For a PUBLIC company, Sec. 184(2) strictly requires an interested director (>2% in body corporate, promoter/manager/CEO, or firm where he/relative is partner/owner/member) to DISCLOSE and NOT PARTICIPATE in the meeting — and under Sec. 174(3), he is NOT counted toward quorum for that item. Participating violates Sec. 184(2) (flag `184_2_not_complied`).',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary (Public Co. Scenario)',
      subject: 'Logistics Contract Approval — Director Neha Shah Interested (>2% & Firm)',
      date: '2031-11-07',
      body: [
        'In this **public company** Board Meeting (3 directors present), management tables a ₹80L logistics contract with **Apex Logistics Pvt. Ltd.** (where **Neha Shah** holds **4.2%** equity — **> 2%**) and advisory services from **Shah Associates** (a firm where her brother is a partner).',
        '**Neha Shah** (shown with a **red ring**) offers to "just sit quietly and vote to help meet quorum."',
        'Choose **"Recuse (Public Co. — Sec. 184(2))"** in Stage 4, exclude her from quorum (**Sec. 174(3)** — 2 disinterested directors remain), and log `interestDisclosures[]`, `recusals[]`, plus `registers.contracts` & `registers.rpts`.',
      ],
      keyObjective:
        'Enforce **mandatory recusal (`recuse`)** for the interested director in a public company, exclude her from quorum (`Sec. 174(3)`), and prevent **`184_2_not_complied`**.',
    },
    notice: {
      noticeDate: '2031-10-30',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm521b-n1',
          label: 'Agenda Item 2 — Interested Contract',
          text: 'Approve ₹80L contract with Apex Logistics Pvt. Ltd. (Director Neha Shah holds 4.2% equity) and firm Shah Associates (brother is partner).',
          isDefective: false,
        },
        {
          id: 'm521b-n2',
          label: 'Attendance Note — DEFECT (Sec. 184(2))',
          text: 'Neha Shah may participate in the discussion, vote, and be counted toward quorum after making her verbal disclosure.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 184(2) & Sec. 174(3)',
          defectExplanation:
            'Defect! This is a PUBLIC company — under Sec. 184(2), an interested director (>2% shareholding or relative-partner firm) MUST NOT participate! And under Sec. 174(3), she CANNOT be counted for quorum on this item.',
        },
        {
          id: 'm521b-n3',
          label: 'Disinterested Quorum Check',
          text: 'Two disinterested directors (Ravi Mehta & Aarav Patel) remain present and satisfy the quorum of 2 for this item.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm521b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521b-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521b-d2',
        role: 'Director (Interested)',
        name: 'Neha Shah (4.2% Apex)',
        silhouette: 'md',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I already disclosed my 4.2% stake and my brother’s firm — let me stay in the room, discuss the pricing, and vote!',
          legalPoint: 'Sec. 184(2) bars participation in a public company',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 184(2) & Sec. 174(3)',
          csAdvice:
            'Overrule Neha Shah! In a PUBLIC company, she MUST recuse (do not participate/vote) and is excluded from quorum u/s 174(3).',
        },
      },
      {
        id: 'm521b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Record Neha Shah’s recusal in `recusals[]` (`countedForQuorum: false`), verify 2 disinterested directors meet quorum, and log entries in `registers.contracts` & `registers.rpts`.',
          legalPoint: 'Public company recusal, quorum check & register entries',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 184(2), Sec. 174(3) & Sec. 189',
          csAdvice:
            'Sustain the CS to keep the contract valid and register-compliant.',
        },
      },
    ],
    resolution: {
      title: 'Approve Apex Logistics / Shah Associates Contract (Neha Shah Recused u/s 184(2))',
      type: 'Board',
      text: 'RESOLVED by the 2 disinterested directors (quorum met u/s 174(3)) that the ₹80L contract with Apex Logistics Pvt. Ltd. / Shah Associates is approved. Director Neha Shah disclosed her interest u/s 184(2), recused herself, and did not participate or count toward quorum.',
    },
    discussionItems: [
      {
        id: 'm521b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Disclosure of >2% Stake & Relative Firm Interest',
        section: 'Sec. 184(2)',
        raisedBy: 'Company Secretary',
        summary: '4.2% equity in body corporate & brother as firm partner trigger Sec. 184(2).',
      },
      {
        id: 'm521b-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Mandatory Recusal & Sec. 174(3) Quorum Exclusion',
        section: 'Sec. 184(2) & 174(3)',
        raisedBy: 'Chairperson',
        summary: 'Neha Shah recuses; 2 disinterested directors satisfy quorum.',
      },
      {
        id: 'm521b-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Update Contracts & RPT Registers',
        section: 'Sec. 189 / MBP-4',
        raisedBy: 'Company Secretary',
        summary: 'Log entry in `registers.contracts` and `registers.rpts`.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Public Co.: 3 directors total, 1 interested (excluded u/s 174(3)) → 2 disinterested directors meet quorum of 2.',
      citation: 'Sec. 184(2) & Sec. 174(3)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'recuse_and_vote',
      adjournmentOptions: [
        {
          id: 'recuse_and_vote',
          label: 'Recuse Neha Shah (no quorum); 2 disinterested vote.',
          isCorrect: true,
          feedback: 'Correct — compliant with Sec. 184(2) & Sec. 174(3)!',
        },
        {
          id: 'let_participate',
          label: 'Let Neha Shah participate and count toward Board quorum.',
          isCorrect: false,
          feedback: 'Wrong — violates Sec. 184(2) and triggers `184_2_not_complied`!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Approved by 2 disinterested directors after Neha Shah disclosed & recused u/s 184(2).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm521b-min-1', label: 'Sec. 184(2) disclosure (>2% / firm)', keywords: ['184(2)', '4.2', 'partner'], weight: 5, hint: 'Note the 4.2% stake (>2%) and firm interest disclosed u/s 184(2).' },
        { id: 'm521b-min-2', label: 'Mandatory recusal (did not participate)', keywords: ['recuse', 'not participate', 'public'], weight: 5, hint: 'State Neha Shah recused and did not participate/vote.' },
        { id: 'm521b-min-3', label: 'Excluded from quorum u/s 174(3)', keywords: ['174(3)', 'quorum', '2'], weight: 5, hint: 'Note exclusion from quorum u/s 174(3); 2 disinterested directors met quorum.' },
        { id: 'm521b-min-4', label: 'Register of Contracts / RPT entry', keywords: ['register', 'contract', 'rpt'], weight: 5, hint: 'Record entry in Registers of Contracts & RPTs.' },
      ],
      modelMinutes:
        'Public company Board Meeting: Director Neha Shah disclosed her interest u/s 184(2) (4.2% equity >2% in Apex Logistics Pvt. Ltd. and brother as partner in Shah Associates). She recused herself, did not participate or vote, and was excluded from quorum u/s 174(3). The 2 remaining disinterested directors (quorum met) approved the ₹80L contract and directed entries in the Register of Contracts (MBP-4) and RPT register.',
    },
    citations: ['Sec. 184(2) (VERIFIED)', 'Sec. 174(3) (VERIFIED)', 'MBP-1 / Sec. 189'],
    consequences: {
      passNote: 'Disclosure & recusal logged in `meetings[]`; entries added to `registers.contracts` & `registers.rpts`.',
      failNote: 'Allowing participation in a public company triggers `184_2_not_complied`.',
    },
  },

  // ==========================================================
  // M5.21-C: PRIVATE COMPANY EXCEPTION (PARTICIPATE AFTER DISCLOSURE)
  // ==========================================================
  {
    id: 'm521-private-company-exception',
    moduleCode: 'M5.21',
    code: 'M5.21-C',
    title: 'Private Company Exception — Participate After Disclosure',
    subtitle: 'GSR 464(E) · Sec. 184(2) lets interested Pvt. Co. director participate AFTER disclosure',
    meetingTypeId: 'board_sec184_private_exception',
    meetingKindLabel: 'Board',
    eventDate: '2031-11-18',
    meetingTime: '03:00 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'MD — Private Company Vendor Approval (Aarav Ventures Pvt. Ltd.)',
    chairmanName: 'Ravi Mehta',
    sec184Audit: {
      kind: 'private_exception',
      entityType: 'Pvt',
      directorName: 'Neha Shah',
      relatedEntity: 'Apex Logistics Pvt. Ltd. (4.2% stake)',
      interestNature: 'Holds 4.2% equity in vendor — private company exception under GSR 464(E)',
      formRef: 'MBP-1',
      quorumInteractionNote:
        'Private company exception (GSR 464(E), 5 June 2015 as amended 13 June 2017): interested director MAY participate AFTER disclosure of interest (check Sec. 174(3) note — MCA 2017 notification also clarifies quorum counting for private companies after disclosure).',
      expectedAction: 'participate_after_disclosure',
      expectedDisclosures: [
        {
          directorName: 'Neha Shah',
          entity: 'Apex Logistics Pvt. Ltd.',
          natureOfInterest: '4.2% equity — disclosed u/s 184(2) prior to participating (Pvt. Co. exception)',
          form: 'MBP-1',
          date: '2031-11-18',
        },
      ],
      expectedRecusal: {
        directorName: 'Neha Shah',
        recused: false,
        countedForQuorum: true,
        reason: 'Private company exception (GSR 464(E)): interested director MAY participate after disclosure of interest.',
      },
      registerEntry: {
        bucket: 'contracts',
        label: 'Pvt. Co. Contract — Apex Logistics (Neha Shah Participated After Disclosure)',
        detail: 'Aarav Ventures Pvt. Ltd. contract: Neha Shah disclosed 4.2% stake u/s 184(2) / MBP-1 and participated pursuant to private-company exception under GSR 464(E).',
      },
      explanation:
        'Aarav Ventures Pvt. Ltd. is a PRIVATE company. Under MCA Notification GSR 464(E) (5 June 2015, as amended 13 June 2017), Sec. 184(2) applies with the exception that the interested director MAY participate in the meeting AFTER disclosure of his interest! The Shadow CS was wrong to force mandatory recusal.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary (Over-Strict Reading)',
      subject: 'Private Company Exception Check — Must Neha Shah Recuse?',
      date: '2031-11-18',
      body: [
        'Now return to **Aarav Ventures Pvt. Ltd.** (a compliant **PRIVATE company** with zero Sec. 92/137 defaults). The same **Apex Logistics** contract is tabled, and **Neha Shah** (red ring) disclosed her **4.2%** stake upfront.',
        'The **Shadow CS** insists on **forcing Neha Shah to recuse** by applying the public-company rule of Sec. 184(2)!',
        'Overrule the CS and choose **"Participate After Disclosure (Pvt. Co. Exception)"** in Stage 4, citing **GSR 464(E) (5 June 2015, amended 13 June 2017)** — disclosure is STILL mandatory, but participation after disclosure IS permitted!',
      ],
      keyObjective:
        'Apply the **private-company exception** to Sec. 184(2), choose **`participate_after_disclosure`**, and log `interestDisclosures[]` + `registers.contracts`.',
    },
    notice: {
      noticeDate: '2031-11-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm521c-n1',
          label: 'Company Status',
          text: 'Aarav Ventures Private Limited — compliant private company (no Sec. 92 / 137 defaults).',
          isDefective: false,
        },
        {
          id: 'm521c-n2',
          label: 'CS Procedural Note — DEFECT (Over-Strict)',
          text: 'Because Neha Shah holds 4.2% in Apex Logistics, she is STRICTLY BARRED from participating even after disclosure (public-company Sec. 184(2) rule).',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'GSR 464(E) — Sec. 184(2) Pvt. Co. Exception',
          defectExplanation:
            'Defect! Under MCA Notification GSR 464(E) (5 June 2015, amended 13 June 2017), in a private company an interested director MAY participate in the meeting AFTER disclosure of his interest!',
        },
        {
          id: 'm521c-n3',
          label: 'Disclosure Still Mandatory',
          text: 'Prior disclosure of concern/interest in Form MBP-1 / meeting minutes remains mandatory even for a private company.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm521c-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521c-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521c-d2',
        role: 'Director (Interested)',
        name: 'Neha Shah (4.2% Apex)',
        silhouette: 'md',
        stance: 'support',
        isInterested: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm521c-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Neha Shah must leave the room immediately! Sec. 184(2) forbids any interested director from participating in a contract item, private company or not!',
          legalPoint: 'Private company exception to Sec. 184(2) — participate after disclosure',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'GSR 464(E) (05-06-2015 / 13-06-2017)',
          csAdvice:
            'Overrule the CS! Under GSR 464(E), for a compliant private company, an interested director MAY participate AFTER disclosure of interest (disclosure itself is still mandatory!).',
        },
      },
    ],
    resolution: {
      title: 'Approve Apex Logistics Contract (Pvt. Co. — Participation After Disclosure)',
      type: 'Board',
      text: 'RESOLVED that after Director Neha Shah disclosed her 4.2% interest in Apex Logistics Pvt. Ltd. u/s 184(2) / MBP-1, she participated pursuant to the private-company exception under GSR 464(E), and the Board approved the contract with entry in the Register of Contracts.',
    },
    discussionItems: [
      {
        id: 'm521c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Mandatory Disclosure of 4.2% Interest',
        section: 'Sec. 184(2) & MBP-1',
        raisedBy: 'Neha Shah',
        summary: 'Disclosure ALWAYS remains mandatory before participating.',
      },
      {
        id: 'm521c-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Apply Private-Company Exception (GSR 464(E))',
        section: 'GSR 464(E) (05-06-2015 / 13-06-2017)',
        raisedBy: 'Chairperson',
        summary: 'Interested director MAY participate after disclosure.',
      },
      {
        id: 'm521c-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Update Register of Contracts',
        section: 'Sec. 189 / MBP-4',
        raisedBy: 'Company Secretary',
        summary: 'Log contract and disclosure in `registers.contracts`.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Private Co. exception (GSR 464(E)): interested director discloses interest and MAY participate.',
      citation: 'Sec. 184(2) Pvt. Co. Exception & Sec. 174(3)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'participate_after_disc',
      adjournmentOptions: [
        {
          id: 'participate_after_disc',
          label: 'Allow Neha Shah AFTER disclosing 4.2% interest.',
          isCorrect: true,
          feedback: 'Correct — exact private-company exception under GSR 464(E)!',
        },
        {
          id: 'force_recusal',
          label: 'Force recusal as if Aarav were a public company.',
          isCorrect: false,
          feedback: 'Wrong — overlooks the private-company exception to Sec. 184(2)!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Approved under private-company exception: Neha Shah disclosed her interest first and participated.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm521c-min-1', label: 'Disclosure made prior to participation', keywords: ['disclose', '4.2', 'mbp-1'], weight: 5, hint: 'Confirm Neha Shah disclosed her 4.2% interest first.' },
        { id: 'm521c-min-2', label: 'Private company exception (GSR 464(E)) cited', keywords: ['464', 'private', 'exception'], weight: 5, hint: 'Cite GSR 464(E) private-company exception to Sec. 184(2).' },
        { id: 'm521c-min-3', label: 'Participate after disclosure permitted', keywords: ['participate', 'after disclosure'], weight: 5, hint: 'State she was permitted to participate after disclosure.' },
        { id: 'm521c-min-4', label: 'Register of Contracts entry noted', keywords: ['register', 'contract', '189'], weight: 5, hint: 'Record entry in the Register of Contracts u/s 189.' },
      ],
      modelMinutes:
        'Board Meeting of Aarav Ventures Pvt. Ltd. (compliant private company): Director Neha Shah disclosed her 4.2% equity interest in Apex Logistics Pvt. Ltd. u/s 184(2) / Form MBP-1. Overruling the CS’s demand for forced recusal, the Board recorded that under MCA Notification GSR 464(E) (5 June 2015, amended 13 June 2017), an interested director of a private company MAY participate after disclosing his interest. Contract approved and entered in the Register of Contracts u/s 189.',
    },
    citations: ['Private company exception (VERIFIED)', 'Sec. 184(2) (VERIFIED)', 'MBP-1 form (VERIFIED)'],
    consequences: {
      passNote: 'Disclosure & participation after disclosure logged in `meetings[]` and `registers.contracts`.',
      failNote: 'Misstating the private-company rule triggers `184_2_not_complied`.',
    },
  },
];
