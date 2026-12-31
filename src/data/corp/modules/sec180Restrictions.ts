import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec180VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.20 — Section 180: Restrictions on Board Powers.
 */
export const SEC180_RESTRICTIONS_VERIFICATION: Sec180VerificationEntry[] = [
  {
    id: 'v-sec180-1c-2-5',
    citation: 'Sec. 180(1)(c), 180(2), 180(5)',
    ruleTitle: 'Borrowing Ceiling, Specified SR Limit & Excess Borrowing Consequence',
    status: 'VERIFIED',
    effectiveFrom: '2013-09-12',
    note: 'Sec. 180(1)(a)–(d) restrict four Board powers without a Special Resolution: (a) sell/lease/dispose whole or substantially whole undertaking; (b) invest trust-security compensation; (c) borrow monies exceeding paid-up share capital + free reserves + securities premium (excluding temporary loans); (d) remit/give time for repayment of a director’s debt. Under Sec. 180(2), the SR under (c) MUST specify the total amount up to which monies may be borrowed (no open-ended SR). Under Sec. 180(5), debt incurred in excess of the limit is NOT valid or effectual against the company unless the lender proves it acted in good faith and without knowledge of the breach.',
    sourceVerification:
      'Companies Act, 2013 Sec. 180(1)(a)–(d), 180(2), and 180(5) (notified w.e.f. 12-09-2013).',
  },
  {
    id: 'v-sec180-pvt-exempt',
    citation: 'Private company exemption',
    ruleTitle: 'Sec. 180 Does Not Apply to Private Companies — GSR 464(E)',
    status: 'VERIFIED',
    effectiveFrom: '2017-06-13',
    note: 'Under MCA Exemption Notification GSR 464(E) dated 5 June 2015, as amended by GSR 583(E) dated 13 June 2017 (subject to no default in filing financial statements u/s 137 or annual return u/s 92), Section 180 DOES NOT apply to a private company. A Board Resolution alone suffices — NO Special Resolution and NO Form MGT-14 are required for a compliant private company.',
    sourceVerification:
      'MCA Notification GSR 464(E) dated 05-06-2015, as amended by GSR 583(E) dated 13-06-2017.',
  },
];

/**
 * Module M5.20 — Section 180: Restrictions on Board Powers (3 playable scenarios)
 * Ledger writes: meetings[] with resolutions[] (type: 'special' | 'board', under180: true/false);
 * filings[] MGT-14 where SR passed (public company).
 * Compliance flag: '180_breach' if ceiling/exemption/excess borrowing defect is missed.
 */
export const SEC180_RESTRICTIONS_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.20-A: BORROWING BEYOND THE CEILING (PUBLIC COMPANY)
  // ==========================================================
  {
    id: 'm520-public-ceiling-breach',
    moduleCode: 'M5.20',
    code: 'M5.20-A',
    title: 'Borrowing Beyond Ceiling — Public Co. & Sec. 180(2) Limit',
    subtitle: 'Sec. 180(1)(c) & 180(2) · Compute ceiling (excl. revaluation reserve) & reject open-ended SR',
    meetingTypeId: 'gm_sec180_public',
    meetingKindLabel: 'EGM',
    eventDate: '2031-10-15',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Auditorium, Mumbai (Public Co. Case)',
    calledBy: 'CFO — Expansion Term Loan (Public Company)',
    chairmanName: 'Ravi Mehta',
    sec180Audit: {
      kind: 'public_ceiling_breach',
      entityType: 'Public',
      paidUpCapitalCr: 2.0,
      freeReservesCr: 1.5,
      securitiesPremiumCr: 0.5,
      revaluationReserveExcludedCr: 0.8,
      existingDebtCr: 3.0,
      proposedOrDrawnDebtCr: 2.5,
      expectedCeilingCr: 4.0,
      expectedExcessCr: 1.5,
      expectedResolutionType: 'special',
      expectedUnder180: true,
      mgt14Required: true,
      mgt14DueDate: '2031-11-14',
      expectedAction: 'sr_specified_limit',
      promptLabel: 'Compute Sec. 180(1)(c) Borrowing Ceiling (₹ Cr, excl. Revaluation Reserve):',
      expectedInputCr: 4.0,
      explanation:
        'Ceiling = Paid-up Capital (₹2.00 Cr) + Free Reserves (₹1.50 Cr) + Securities Premium (₹0.50 Cr) = ₹4.00 Cr (₹0.80 Cr Revaluation Reserve EXCLUDED). Total proposed debt ₹5.50 Cr breaches the ₹4.00 Cr ceiling by ₹1.50 Cr → Special Resolution required! Under Sec. 180(2), an open-ended SR is DEFECTIVE — it MUST specify a total cap (e.g., ₹10.00 Cr) and file MGT-14 within 30 days (by 14 Nov 2031).',
    },
    briefing: {
      fromName: 'Vikram Joshi',
      fromTitle: 'Chief Financial Officer (Public Co. Scenario)',
      subject: 'EGM for Borrowing Beyond Ceiling — Open-Ended SR Proposal',
      date: '2031-10-15',
      body: [
        'For this **public company** benchmark case: Paid-up Capital **₹2.00 Cr**, Free Reserves **₹1.50 Cr**, Securities Premium **₹0.50 Cr**, Revaluation Reserve **₹0.80 Cr** (exclude!).',
        'Existing long-term borrowings are **₹3.00 Cr** and the CFO proposes a **₹2.50 Cr** new term loan (total **₹5.50 Cr**). The draft EGM notice asks shareholders to pass an **open-ended Special Resolution** authorising the Board to *"borrow without any ceiling"*.',
        'Use the **Ceiling Calculator** in Stage 4, flag the **open-ended SR defect (`Sec. 180(2)`)**, require a **specified total limit (e.g., ₹10 Cr)**, and log **Form MGT-14** within 30 days (`2031-11-14`).',
      ],
      keyObjective:
        'Compute **₹4.00 Cr** ceiling, reject the open-ended SR under **Sec. 180(2)**, pass a specified-limit SR (`type: "special"`, `under180: true`), and file **MGT-14**.',
    },
    notice: {
      noticeDate: '2031-09-20',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm520a-n1',
          label: 'Statutory Threshold',
          text: 'Public company seeking Special Resolution under Sec. 180(1)(c) (distinct from Sec. 180(1)(a) disposal of undertaking, (b) trust-security investment, and (d) director debt remission).',
          isDefective: false,
        },
        {
          id: 'm520a-n2',
          label: 'Draft SR Resolution — DEFECT',
          text: 'RESOLVED THAT the Board may borrow any sum of monies from time to time WITHOUT ANY UPPER LIMIT as it deems fit.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 180(2)',
          defectExplanation:
            'Defect! Sec. 180(2) mandates that every Special Resolution passed u/s 180(1)(c) MUST specify the TOTAL AMOUNT up to which monies may be borrowed by the Board. An open-ended SR is legally defective!',
        },
        {
          id: 'm520a-n3',
          label: 'MGT-14 Filing Notice',
          text: 'Form MGT-14 shall be filed with the ROC within 30 days of passing the Special Resolution (due 14 November 2031) u/s 117(3)(a).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm520a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm520a-cfo',
        role: 'CFO',
        name: 'Vikram Joshi (CFO)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Push this Special Resolution through with NO upper cap — and count the ₹0.80 Cr Revaluation Reserve so our ceiling looks like ₹4.80 Cr!',
          legalPoint: 'Sec. 180(2) requires a specified limit; Revaluation Reserve excluded',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 180(1)(c) & Sec. 180(2)',
          csAdvice:
            'Overrule the CFO! Exclude the ₹0.80 Cr Revaluation Reserve (ceiling = ₹4.00 Cr) AND amend the SR to specify a concrete total cap (e.g., ₹10.00 Cr) per Sec. 180(2).',
        },
      },
      {
        id: 'm520a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Fix the SR to specify ₹10.00 Cr total limit u/s 180(2), record `type: special`, `under180: true`, and file Form MGT-14 by 14 Nov 2031.',
          legalPoint: 'Mandatory specified ceiling & MGT-14 filing',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 180(2) & Sec. 117(3)(a)',
          csAdvice:
            'Sustain the CS so the EGM resolution is valid and filed on MGT-14 within 30 days.',
        },
      },
      {
        id: 'm520a-sh1',
        role: 'Shareholder',
        name: 'Meera Kapoor (Member)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'member',
      },
      {
        id: 'm520a-sh2',
        role: 'Shareholder',
        name: 'Rohan Desai (Member)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Sec. 180(1)(c) & (2) SR — Specified Borrowing Limit ₹10.00 Cr (Public Co.)',
      type: 'Special',
      text: 'RESOLVED AS A SPECIAL RESOLUTION u/s 180(1)(c) and 180(2) that the Board is authorised to borrow monies up to a SPECIFIED total aggregate limit of ₹10.00 Cr (exceeding the ₹4.00 Cr ceiling of PUC + FR + SP; revaluation reserve excluded), replacing the defective open-ended draft.',
    },
    discussionItems: [
      {
        id: 'm520a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute Sec. 180(1)(c) Borrowing Ceiling',
        section: 'Sec. 180(1)(c)',
        raisedBy: 'CFO',
        summary: '₹2.00 + ₹1.50 + ₹0.50 = ₹4.00 Cr (exclude ₹0.80 Cr Revaluation Reserve).',
      },
      {
        id: 'm520a-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Reject Open-Ended Special Resolution',
        section: 'Sec. 180(2)',
        raisedBy: 'Company Secretary',
        summary: 'SR MUST specify the total amount up to which monies may be borrowed.',
      },
      {
        id: 'm520a-d3',
        itemNumber: 'Item 3',
        kind: 'Special',
        title: 'Approve Specified ₹10.00 Cr Borrowing Cap',
        section: 'Sec. 180(1)(c) & (2)',
        raisedBy: 'Chairperson',
        summary: 'Replaces blank cheque with legally valid ₹10.00 Cr ceiling.',
      },
      {
        id: 'm520a-d4',
        itemNumber: 'Item 4',
        kind: 'Procedural',
        title: 'File Form MGT-14 Within 30 Days',
        section: 'Sec. 117(3)(a)',
        raisedBy: 'Company Secretary',
        summary: 'Due 14 Nov 2031 for public company Special Resolution.',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Public company EGM quorum met. Special Resolution must specify the total borrowing amount u/s 180(2).',
      citation: 'Sec. 180(1)(c), 180(2) & Sec. 103',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'amend_sr_limit',
      adjournmentOptions: [
        {
          id: 'amend_sr_limit',
          label: 'SR with ₹10.00 Cr limit (Sec. 180(2)) & MGT-14.',
          isCorrect: true,
          feedback: 'Correct — compliant with Sec. 180(1)(c) and 180(2); MGT-14 logged!',
        },
        {
          id: 'open_ended_sr',
          label: 'Pass the open-ended SR ("without any monetary limit").',
          isCorrect: false,
          feedback: 'Wrong — violates Sec. 180(2) and triggers `180_breach`!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Special Resolution passed with a specified ₹10.00 Cr borrowing cap u/s 180(2); MGT-14 due 14 Nov 2031.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm520a-min-1', label: '₹4.00 Cr ceiling computed (excl. revaluation reserve)', keywords: ['4', '4.00', 'revaluation'], weight: 5, hint: 'Show PUC ₹2 + FR ₹1.5 + SP ₹0.5 = ₹4.00 Cr (exclude ₹0.80 Cr revaluation reserve).' },
        { id: 'm520a-min-2', label: 'Open-ended SR defect rejected u/s 180(2)', keywords: ['180(2)', 'open-ended', 'specify'], weight: 5, hint: 'Note Sec. 180(2) requires a specified total amount.' },
        { id: 'm520a-min-3', label: 'Specified ₹10.00 Cr cap approved by SR', keywords: ['special resolution', '10', 'limit'], weight: 5, hint: 'Record the specified ₹10.00 Cr cap approved by Special Resolution.' },
        { id: 'm520a-min-4', label: 'MGT-14 filing within 30 days noted', keywords: ['mgt-14', '30 day', '14 nov'], weight: 5, hint: 'State Form MGT-14 must be filed within 30 days (14 Nov 2031).' },
      ],
      modelMinutes:
        'EGM of the public company computed the Sec. 180(1)(c) borrowing ceiling as ₹4.00 Cr (PUC ₹2.00 Cr + Free Reserves ₹1.50 Cr + Securities Premium ₹0.50 Cr; ₹0.80 Cr Revaluation Reserve excluded). Proposed total debt of ₹5.50 Cr exceeded the ceiling by ₹1.50 Cr. Rejecting the defective open-ended draft under Sec. 180(2), members passed a Special Resolution specifying an aggregate borrowing limit of ₹10.00 Cr. Form MGT-14 shall be filed within 30 days (by 14 Nov 2031).',
    },
    citations: ['Sec. 180(1)(c) (VERIFIED)', 'Sec. 180(2) (VERIFIED)', 'Sec. 117(3)(a) MGT-14'],
    consequences: {
      passNote: 'Specified-limit SR logged (`type: "special"`, `under180: true`) and MGT-14 added to `filings[]`.',
      failNote: 'Passing an open-ended SR or skipping the ceiling check triggers `180_breach`.',
    },
  },

  // ==========================================================
  // M5.20-B: PRIVATE COMPANY EXEMPTION (GSR 464(E))
  // ==========================================================
  {
    id: 'm520-private-exemption',
    moduleCode: 'M5.20',
    code: 'M5.20-B',
    title: 'Private Company Exemption — GSR 464(E) (No SR Needed)',
    subtitle: 'Sec. 180 does NOT apply to private companies · Board Resolution alone suffices',
    meetingTypeId: 'board_sec180_private',
    meetingKindLabel: 'Board',
    eventDate: '2031-10-22',
    meetingTime: '02:00 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'CFO — Client Demanding SR for Aarav Ventures Pvt. Ltd.',
    chairmanName: 'Ravi Mehta',
    sec180Audit: {
      kind: 'private_exemption',
      entityType: 'Pvt',
      paidUpCapitalCr: 0.05,
      freeReservesCr: 2.0,
      securitiesPremiumCr: 0.8,
      revaluationReserveExcludedCr: 0.45,
      existingDebtCr: 4.0,
      proposedOrDrawnDebtCr: 2.0,
      expectedCeilingCr: 2.85,
      expectedExcessCr: 0,
      expectedResolutionType: 'board',
      expectedUnder180: false,
      mgt14Required: false,
      expectedAction: 'br_only_private_exempt',
      promptLabel: 'Compute 1× Net Worth Base for Reference (₹ Cr: PUC + FR + SP, excl. Revaluation):',
      expectedInputCr: 2.85,
      explanation:
        'Aarav Ventures Pvt. Ltd.’s 1× base is ₹2.85 Cr (₹0.05 + ₹2.00 + ₹0.80 Cr; ₹0.45 Cr revaluation reserve excluded), and total debt is ₹6.00 Cr. HOWEVER, under MCA Notification GSR 464(E) dated 5 June 2015 (as amended by GSR 583(E), 13 June 2017; subject to no Sec. 92/137 filing default), Section 180 DOES NOT apply to a private company! A Board Resolution alone suffices — NO SR and NO MGT-14 required (this aligns Department 3’s BM path).',
    },
    briefing: {
      fromName: 'Vikram Joshi',
      fromTitle: 'CFO (Pushing for Unnecessary SR)',
      subject: 'Client Insists on Sec. 180(1)(c) SR for Aarav’s ₹6 Cr Total Borrowing',
      date: '2031-10-22',
      body: [
        'Aarav Ventures **Pvt. Ltd.** (PUC ₹5L + Free Reserves ₹2.00 Cr + Securities Premium ₹80L = **₹2.85 Cr**; ₹45L revaluation reserve excluded) is raising its Deccan Commercial Bank loan from **₹4 Cr to ₹6 Cr**.',
        'The **Shadow CFO** and client insist on convening an EGM for a **Sec. 180(1)(c) Special Resolution + MGT-14**, citing old notes claiming a public-company or 2× ceiling.',
        'Apply **MCA Exemption Notification GSR 464(E) (5 June 2015, as amended 13 June 2017)**: **Section 180 DOES NOT apply to a private company** (assuming no Sec. 92/137 default)! Side with the **Shadow CS** — **Board Resolution alone suffices** (`under180: false`, no MGT-14).',
      ],
      keyObjective:
        'Compute the **₹2.85 Cr** reference base, apply **GSR 464(E)**, overrule the CFO’s SR demand, and log a **Board Resolution (`under180: false`, no MGT-14)**.',
    },
    notice: {
      noticeDate: '2031-10-14',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm520b-n1',
          label: 'Company Status & Filing Hygiene',
          text: 'Aarav Ventures Private Limited has zero defaults in filing Financial Statements (Sec. 137) or Annual Returns (Sec. 92).',
          isDefective: false,
        },
        {
          id: 'm520b-n2',
          label: 'Draft Legal Opinion — DEFECT',
          text: 'Because ₹6.00 Cr exceeds Aarav’s ₹2.85 Cr net worth (and even 2× = ₹5.70 Cr), an EGM Special Resolution under Sec. 180(1)(c) and Form MGT-14 are legally mandatory.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'GSR 464(E) (05-06-2015 / 13-06-2017)',
          defectExplanation:
            'Defect! Under GSR 464(E) (5 June 2015, as amended 13 June 2017), Section 180 DOES NOT apply to a compliant private company at all — there is no SR requirement and no 2× cap! Board Resolution alone suffices.',
        },
        {
          id: 'm520b-n3',
          label: 'Note on Sec. 179(3)(d)',
          text: 'Borrowing still requires a Board Resolution passed at a duly convened Board Meeting under Sec. 179(3)(d) (not circulation).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm520b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm520b-cfo',
        role: 'CFO',
        name: 'Vikram Joshi (CFO)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Our loan is ₹6 Cr — above ₹2.85 Cr and even above ₹5.70 Cr! We MUST hold an EGM and pass a Sec. 180(1)(c) Special Resolution + file MGT-14.',
          legalPoint: 'Misapplies Sec. 180 to an exempt private company',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'GSR 464(E) (05-06-2015 / 13-06-2017)',
          csAdvice:
            'Overrule the CFO! GSR 464(E) (as amended 13 June 2017) completely exempts compliant private companies from Section 180 — Board Resolution alone suffices (no SR / no MGT-14).',
        },
      },
      {
        id: 'm520b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Confirm the GSR 464(E) private-company exemption: record a Board Resolution (`under180: false`), do NOT file MGT-14, and remind the Board to still pass it at a meeting u/s 179(3)(d).',
          legalPoint: 'Private-company exemption confirmed; Sec. 179(3)(d) still applies',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'GSR 464(E) & Sec. 179(3)(d)',
          csAdvice:
            'Sustain the CS! This is the exact rule that Department 3’s BM path now reflects.',
        },
      },
      {
        id: 'm520b-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm520b-d2',
        role: 'Director',
        name: 'Neha Shah',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
    ],
    resolution: {
      title: 'Board Approval — ₹6.00 Cr Loan (Pvt. Co. Exempt from Sec. 180 u/n GSR 464(E))',
      type: 'Board',
      text: 'RESOLVED at a duly convened Board Meeting u/s 179(3)(d) that the ₹6.00 Cr facility is approved by Board Resolution alone. Pursuant to MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), Section 180 does NOT apply to Aarav Ventures Private Limited (no SR or MGT-14 required).',
    },
    discussionItems: [
      {
        id: 'm520b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute 1× Net Worth Reference Base',
        section: 'Sec. 180(1)(c) Ref.',
        raisedBy: 'CFO',
        summary: '₹0.05 + ₹2.00 + ₹0.80 = ₹2.85 Cr (₹0.45 Cr revaluation excluded).',
      },
      {
        id: 'm520b-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Apply GSR 464(E) Private-Company Exemption',
        section: 'GSR 464(E) (05-06-2015 / 13-06-2017)',
        raisedBy: 'Company Secretary',
        summary: 'Sec. 180 does NOT apply to compliant private companies — Board Resolution suffices.',
      },
      {
        id: 'm520b-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Confirm No SR & No MGT-14',
        section: 'Sec. 117(3)(g) / GSR 464(E)',
        raisedBy: 'Company Secretary',
        summary: 'No EGM or Form MGT-14 required; aligns with Dept 3 BM path.',
      },
      {
        id: 'm520b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Retain Sec. 179(3)(d) Board Meeting Mandate',
        section: 'Sec. 179(3)(d)',
        raisedBy: 'Chairperson',
        summary: 'Borrowing still requires a Board Meeting resolution (not circulation).',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: '3/3 directors present. Apply GSR 464(E): Sec. 180 does NOT apply to Aarav Ventures Pvt. Ltd. — BR alone suffices.',
      citation: 'GSR 464(E) (5 June 2015, amended 13 June 2017)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'br_only_exempt',
      adjournmentOptions: [
        {
          id: 'br_only_exempt',
          label: 'Board Resolution only (Pvt. exempt: GSR 464(E)).',
          isCorrect: true,
          feedback: 'Correct — logged as `type: "board"`, `under180: false`; no MGT-14 added!',
        },
        {
          id: 'force_sr',
          label: 'Demand an EGM Special Resolution + Form MGT-14 anyway.',
          isCorrect: false,
          feedback: 'Wrong — GSR 464(E) exempts private companies from Sec. 180 entirely!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation:
        'Board Resolution alone suffices for Aarav Ventures Pvt. Ltd. under GSR 464(E) (as amended 13 June 2017).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm520b-min-1', label: 'GSR 464(E) (5 June 2015 / 13 June 2017) cited', keywords: ['464', '2015', '2017'], weight: 5, hint: 'Cite GSR 464(E) dated 5 June 2015 as amended 13 June 2017.' },
        { id: 'm520b-min-2', label: 'Sec. 180 does not apply to private company', keywords: ['not apply', 'exempt', 'private'], weight: 5, hint: 'Confirm Sec. 180 does not apply to a compliant private company.' },
        { id: 'm520b-min-3', label: 'Board Resolution alone suffices (no SR / MGT-14)', keywords: ['board resolution', 'no sr', 'mgt-14'], weight: 5, hint: 'State BR alone suffices with no SR or MGT-14 required.' },
        { id: 'm520b-min-4', label: 'Sec. 179(3)(d) & Sec. 92/137 hygiene noted', keywords: ['179', '92', '137'], weight: 5, hint: 'Note Sec. 179(3)(d) BM rule & no Sec. 92/137 filing default.' },
      ],
      modelMinutes:
        'At a duly convened Board Meeting (Sec. 179(3)(d)), the Board noted the ₹2.85 Cr 1× net worth base (excl. revaluation reserve) and overruled the CFO’s demand for a Special Resolution. Pursuant to MCA Notification GSR 464(E) dated 5 June 2015 (as amended by GSR 583(E), 13 June 2017), with no filing default u/s 92 or 137, Section 180 does not apply to a private company. Accordingly, a Board Resolution alone suffices (`under180: false`), with NO Special Resolution and NO Form MGT-14 required.',
    },
    citations: ['Private company exemption (VERIFIED)', 'GSR 464(E) (05-06-2015 / 13-06-2017)', 'Sec. 179(3)(d)'],
    consequences: {
      passNote: 'Compliant BR logged (`under180: false`, no MGT-14), aligned with Department 3’s BM path.',
      failNote: 'Misapplying Sec. 180 to an exempt private company triggers `180_breach` warning.',
    },
  },

  // ==========================================================
  // M5.20-C: CONSEQUENCE OF EXCESS BORROWING (SEC. 180(5))
  // ==========================================================
  {
    id: 'm520-excess-borrowing-180-5',
    moduleCode: 'M5.20',
    code: 'M5.20-C',
    title: 'Excess Borrowing Beyond SR Limit — Sec. 180(5) Reversal',
    subtitle: 'Sec. 180(5) · Debt beyond SR limit is invalid against company unless lender acted in good faith',
    meetingTypeId: 'gm_sec180_5_excess',
    meetingKindLabel: 'EGM',
    eventDate: '2031-10-29',
    meetingTime: '03:30 PM IST',
    venue: 'Registered Office — Auditorium, Mumbai (Public Co. Case)',
    calledBy: 'Statutory Auditor & CS — Breach Remediation',
    chairmanName: 'Ravi Mehta',
    sec180Audit: {
      kind: 'excess_borrowing_180_5',
      entityType: 'Public',
      paidUpCapitalCr: 2.0,
      freeReservesCr: 1.5,
      securitiesPremiumCr: 0.5,
      revaluationReserveExcludedCr: 0.8,
      existingDebtCr: 8.5,
      proposedOrDrawnDebtCr: 3.0,
      existingSrLimitCr: 10.0,
      expectedCeilingCr: 10.0,
      expectedExcessCr: 1.5,
      expectedResolutionType: 'special',
      expectedUnder180: true,
      mgt14Required: true,
      mgt14DueDate: '2031-11-28',
      expectedAction: 'flag_and_reverse_excess',
      promptLabel: 'Compute Excess Borrowing Beyond ₹10.00 Cr SR Limit (₹ Cr):',
      expectedInputCr: 1.5,
      explanation:
        'Approved SR cap = ₹10.00 Cr. Total borrowings drawn = ₹8.50 Cr + ₹3.00 Cr = ₹11.50 Cr → EXCESS = ₹1.50 Cr! Under Sec. 180(5), debt in excess of the limit is NOT valid or effectual against the company unless the lender proves it advanced the loan in good faith and without knowledge that the limit had been exceeded. Player must flag & reverse the ₹1.50 Cr excess (or pass a revised SR) and log `180_breach` if missed.',
    },
    briefing: {
      fromName: 'Engagement Partner Meera Iyer',
      fromTitle: 'Statutory Auditor (Public Co. Remediation)',
      subject: 'Audit Finding — ₹1.50 Cr Drawn Beyond Approved ₹10.00 Cr SR Cap',
      date: '2031-10-29',
      body: [
        'Members previously approved a **₹10.00 Cr** borrowing limit by Special Resolution under **Sec. 180(1)(c) & (2)**.',
        'Existing debt stood at **₹8.50 Cr**, yet the CFO drew an additional **₹3.00 Cr** tranche — pushing total debt to **₹11.50 Cr** (**₹1.50 Cr** above the SR cap!).',
        'Apply **Sec. 180(5)**: compute the **₹1.50 Cr excess**, **flag & reverse** the invalid excess tranche (noting the lender’s *good faith + without knowledge* proviso), and file **MGT-14** (due **28 Nov 2031**) if members pass a fresh remedial SR.',
      ],
      keyObjective:
        'Compute the **₹1.50 Cr excess**, flag & reverse under **Sec. 180(5)**, and log the `180_breach` risk if the excess is ignored.',
    },
    notice: {
      noticeDate: '2031-10-04',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm520c-n1',
          label: 'Existing SR Cap',
          text: 'Prior Special Resolution fixed maximum borrowing limit at ₹10.00 Cr under Sec. 180(2).',
          isDefective: false,
        },
        {
          id: 'm520c-n2',
          label: 'CFO Note — DEFECT (Sec. 180(5))',
          text: 'The extra ₹1.50 Cr drawn beyond ₹10.00 Cr (total ₹11.50 Cr) is automatically valid against the company and requires no reversal or shareholder action.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 180(5)',
          defectExplanation:
            'Defect! Under Sec. 180(5), debt incurred in excess of the limit imposed under Sec. 180(1)(c) is NOT valid or effectual against the company unless the lender proves it lent in good faith and without knowledge that the limit was exceeded.',
        },
        {
          id: 'm520c-n3',
          label: 'Remedial Action',
          text: 'Reverse/freeze the invalid ₹1.50 Cr excess immediately pending fresh specified-limit SR u/s 180(2) + MGT-14 (due 28 Nov 2031).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm520c-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm520c-cfo',
        role: 'CFO',
        name: 'Vikram Joshi (CFO)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'The bank already credited ₹3.00 Cr — just leave all ₹11.50 Cr on the books and ignore the ₹1.50 Cr breach until next year’s AGM!',
          legalPoint: 'Sec. 180(5) invalidity of excess borrowing',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 180(5)',
          csAdvice:
            'Overrule the CFO! Debt exceeding the ₹10.00 Cr SR cap by ₹1.50 Cr is invalid/ineffectual against the company u/s 180(5) unless the lender proves good faith without knowledge.',
        },
      },
      {
        id: 'm520c-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Flag and reverse the ₹1.50 Cr excess immediately, document the Sec. 180(5) lender good-faith exception, and file MGT-14 (by 28 Nov 2031) for any fresh SR ceiling.',
          legalPoint: 'Sec. 180(5) reversal & remedial MGT-14',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 180(5) & Sec. 117(3)(a)',
          csAdvice:
            'Sustain the CS to remediate the breach cleanly and protect the company.',
        },
      },
      {
        id: 'm520c-aud',
        role: 'Statutory Auditor',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
      {
        id: 'm520c-sh1',
        role: 'Shareholder',
        name: 'Meera Kapoor (Member)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Sec. 180(5) Remediation — Flag & Reverse ₹1.50 Cr Excess Beyond SR Cap',
      type: 'Special',
      text: 'RESOLVED AS A SPECIAL RESOLUTION u/s 180(1)(c), 180(2) & 180(5) that the ₹1.50 Cr borrowing exceeding the ₹10.00 Cr SR cap is flagged as invalid/ineffectual (subject to lender good-faith proviso) and directed to be reversed pending any revised specified ceiling filed on Form MGT-14.',
    },
    discussionItems: [
      {
        id: 'm520c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute Excess Beyond ₹10.00 Cr SR Cap',
        section: 'Sec. 180(1)(c)',
        raisedBy: 'Statutory Auditor',
        summary: '₹8.50 + ₹3.00 = ₹11.50 Cr → ₹1.50 Cr excess.',
      },
      {
        id: 'm520c-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Apply Sec. 180(5) Invalidity Rule',
        section: 'Sec. 180(5)',
        raisedBy: 'Company Secretary',
        summary: 'Invalid against company unless lender proves good faith without knowledge.',
      },
      {
        id: 'm520c-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Reverse Excess Tranche',
        section: 'Sec. 180(5)',
        raisedBy: 'Chairperson',
        summary: 'Direct reversal/segregation of ₹1.50 Cr excess immediately.',
      },
      {
        id: 'm520c-d4',
        itemNumber: 'Item 4',
        kind: 'Special',
        title: 'File Remedial MGT-14 (If New SR Passed)',
        section: 'Sec. 117(3)(a)',
        raisedBy: 'Company Secretary',
        summary: 'Due 28 Nov 2031 (30 days from EGM).',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Public company EGM quorum met. Excess ₹1.50 Cr must be flagged and reversed u/s 180(5).',
      citation: 'Sec. 180(5)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'reverse_excess',
      adjournmentOptions: [
        {
          id: 'reverse_excess',
          label: 'Flag & reverse ₹1.50 Cr excess u/s 180(5) (good-faith proviso).',
          isCorrect: true,
          feedback: 'Correct — excess flagged/reversed and remedial SR + MGT-14 recorded.',
        },
        {
          id: 'ignore_excess',
          label: 'Keep all ₹11.50 Cr on the books and ignore the ₹10.00 Cr SR cap.',
          isCorrect: false,
          feedback: 'Wrong — triggers `180_breach`!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Remedial Special Resolution directs reversal of the ₹1.50 Cr excess under Sec. 180(5); MGT-14 due 28 Nov 2031.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm520c-min-1', label: '₹1.50 Cr excess over ₹10 Cr SR cap computed', keywords: ['1.5', '1.50', '11.5', 'excess'], weight: 5, hint: 'Show ₹11.50 Cr drawn − ₹10.00 Cr SR cap = ₹1.50 Cr excess.' },
        { id: 'm520c-min-2', label: 'Sec. 180(5) invalidity & reversal cited', keywords: ['180(5)', 'invalid', 'reverse'], weight: 5, hint: 'State excess debt is invalid/ineffectual u/s 180(5) and must be reversed.' },
        { id: 'm520c-min-3', label: 'Lender good-faith exception noted', keywords: ['good faith', 'without knowledge', 'lender'], weight: 5, hint: 'Note the lender good-faith & without-knowledge proviso.' },
        { id: 'm520c-min-4', label: 'MGT-14 due date (28 Nov 2031) noted', keywords: ['mgt-14', '28 nov', '30 day'], weight: 5, hint: 'Note MGT-14 due within 30 days (28 Nov 2031) for the remedial SR.' },
      ],
      modelMinutes:
        'EGM noted that total borrowings of ₹11.50 Cr (₹8.50 Cr existing + ₹3.00 Cr drawn) exceeded the approved ₹10.00 Cr SR cap by ₹1.50 Cr. Under Sec. 180(5), the excess debt of ₹1.50 Cr is invalid and ineffectual against the company unless the lender proves it acted in good faith and without knowledge of the breach. Members directed immediate flagging and reversal of the ₹1.50 Cr excess, and authorised Form MGT-14 filing within 30 days (by 28 Nov 2031).',
    },
    citations: ['Sec. 180(5) (VERIFIED)', 'Sec. 180(1)(c) & (2) (VERIFIED)', 'Sec. 117(3)(a)'],
    consequences: {
      passNote: 'Remedial SR logged (`type: "special"`, `under180: true`) and MGT-14 added to `filings[]`.',
      failNote: 'Ignoring excess borrowing triggers compliance flag `180_breach`.',
    },
  },
];
