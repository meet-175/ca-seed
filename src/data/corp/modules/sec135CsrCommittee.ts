import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec135VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.24 — Section 135: CSR Committee.
 */
export const SEC135_CSR_VERIFICATION: Sec135VerificationEntry[] = [
  {
    id: 'v-sec135-1-thresholds',
    citation: 'Sec. 135(1) thresholds',
    ruleTitle: 'CSR Committee Thresholds & Composition (3+ Directors, ≥1 ID)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Every company having net worth ≥ ₹500 Cr, OR turnover ≥ ₹1,000 Cr, OR net profit ≥ ₹5 Cr during the immediately preceding financial year shall constitute a Corporate Social Responsibility Committee of the Board consisting of 3 or more directors, out of which at least 1 shall be an independent director (unlisted/private companies not required to appoint ID may constitute CSR Committee with 2+ directors). Under Sec. 135(5), minimum annual CSR spend = 2% of average net profits of the 3 immediately preceding FYs.',
    sourceVerification:
      'Companies Act, 2013 Sec. 135(1) & 135(5) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-sec135-9-50l',
    citation: 'Sec. 135(9) ₹50 lakh',
    ruleTitle: 'Sec. 135(9) Exemption — Annual CSR Obligation ≤ ₹50 Lakh',
    status: 'VERIFIED',
    effectiveFrom: '2021-01-22',
    note: 'Inserted by the Companies (Amendment) Act, 2020 (notified w.e.f. 22 January 2021): where the amount to be spent by a company under Sec. 135(5) DOES NOT EXCEED ₹50 lakh, the requirement for constitution of a CSR Committee does NOT apply, and the functions of such committee shall be discharged by the Board of Directors of the company.',
    sourceVerification:
      'Companies Act, 2013 Sec. 135(9) (w.e.f. 22-01-2021).',
  },
  {
    id: 'v-sec135-freq-quorum',
    citation: 'CSR Frequency & Quorum',
    ruleTitle: 'Act Silent on Frequency & Quorum — SS-1 / Board ToR Default',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'The Companies Act, 2013 is silent on CSR Committee meeting frequency and quorum. Frequency and quorum follow the Board’s Terms of Reference (ToR) and ICSI SS-1 — if the Board has not specified a quorum, the presence of ALL committee members is required.',
    sourceVerification:
      'Companies Act, 2013 Sec. 135 & ICSI SS-1.',
  },
  {
    id: 'v-sec135-zczp-2026',
    citation: 'CSR Rules & Sch. VII (2026)',
    ruleTitle: 'ZCZP Instruments on Social Stock Exchange (Up to 10% Cap, eff. 27 May 2026)',
    status: 'VERIFIED',
    effectiveFrom: '2026-05-27',
    note: 'Notified 27 May 2026: companies may fulfil up to 10% of their mandatory annual CSR obligation by subscribing to Zero Coupon Zero Principal (ZCZP) instruments issued by eligible NPOs listed on the Social Stock Exchange (SSE), covered under the updated Schedule VII entry.',
    sourceVerification:
      'CSR Policy Amendment Rules & updated Schedule VII entry (notified 27 May 2026).',
  },
];

/**
 * Module M5.24 — Section 135: CSR Committee (2 playable scenarios)
 * Ledger writes: meetings[] with type: 'CSR_Committee', thresholdMet, obligationAmount (in ₹ lakhs).
 */
export const SEC135_CSR_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.24-A: THRESHOLD CHECK (CSR COMMITTEE REQUIRED)
  // ==========================================================
  {
    id: 'm524-csr-threshold-check',
    moduleCode: 'M5.24',
    code: 'M5.24-A',
    title: 'CSR Threshold Check — Committee Required (Sec. 135(1))',
    subtitle: 'NW ₹500 Cr / TO ₹1,000 Cr / NP ₹5 Cr · 3+ directors (≥1 ID); 2% spend = ₹120 lakh',
    meetingTypeId: 'csr_threshold_check',
    meetingKindLabel: 'CSR_Committee',
    eventDate: '2032-01-09',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'CFO — FY 2031–32 CSR Committee Constitution Review',
    chairmanName: 'Ravi Mehta',
    csrAudit: {
      kind: 'threshold_check',
      netWorthCr: 520,
      turnoverCr: 1050,
      netProfitCr: 65,
      avg3YrProfitCr: 60,
      obligationAmountLakhs: 120,
      expectedThresholdMet: true,
      expectedAction: 'committee_required',
      promptLabel: 'Compute 2% Annual CSR Obligation (₹ Lakh) on ₹60 Cr Avg Net Profit:',
      expectedNumericAnswer: 120,
      explanation:
        'Company breaches Sec. 135(1) thresholds (Net Worth ₹520 Cr ≥ ₹500 Cr, Turnover ₹1,050 Cr ≥ ₹1,000 Cr, Net Profit ₹65 Cr ≥ ₹5 Cr). Under Sec. 135(5), 2% × ₹60 Cr (3-yr avg) = ₹1.20 Cr = ₹120 lakh (> ₹50 lakh, so Sec. 135(9) exemption does NOT apply). A CSR Committee of 3+ directors (with at least 1 Independent Director) IS REQUIRED!',
    },
    briefing: {
      fromName: 'Vikram Joshi',
      fromTitle: 'CFO',
      subject: 'CSR Applicability — Net Worth ₹520 Cr, Turnover ₹1,050 Cr, Avg Profit ₹60 Cr',
      date: '2032-01-09',
      body: [
        'For the immediately preceding FY, this company crossed all three **Sec. 135(1)** benchmarks (**Net Worth ≥ ₹500 Cr**, **Turnover ≥ ₹1,000 Cr**, **Net Profit ≥ ₹5 Cr**).',
        'Its 3-year average net profit is **₹60 Cr** — compute the **Sec. 135(5) 2% CSR obligation** in **₹ lakh** (`60 × 2% = ₹1.20 Cr = 120 lakh`).',
        'Since **₹120 lakh > ₹50 lakh**, the **Sec. 135(9)** exemption does NOT apply. Select **`Committee Required (3+ Directors, ≥1 ID)`**! Note (eff. **27 May 2026**): up to **10%** (₹12 lakh) may go into **ZCZP instruments** on the **Social Stock Exchange** under the updated **Schedule VII** entry.',
      ],
      keyObjective:
        'Compute **₹120 lakh** obligation (`Sec. 135(5)`), confirm **Sec. 135(1)** thresholds are met, and constitute a **3+ director CSR Committee (≥1 ID)**.',
    },
    notice: {
      noticeDate: '2032-01-02',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm524a-n1',
          label: 'Sec. 135(1) Financials',
          text: 'Preceding FY: Net Worth ₹520 Cr (≥ ₹500 Cr), Turnover ₹1,050 Cr (≥ ₹1,000 Cr), Net Profit ₹65 Cr (≥ ₹5 Cr). 3-year avg profit = ₹60 Cr.',
          isDefective: false,
        },
        {
          id: 'm524a-n2',
          label: 'Draft Note — DEFECT (Sec. 135(1))',
          text: 'Propose constituting a 2-member CSR Committee with zero Independent Directors and relying on Sec. 135(9) despite ₹120 lakh obligation.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 135(1) & 135(9)',
          defectExplanation:
            'Defect! Sec. 135(1) mandates 3+ directors including at least 1 Independent Director, and Sec. 135(9) applies ONLY when the 2% obligation is ≤ ₹50 lakh (here it is ₹120 lakh)!',
        },
        {
          id: 'm524a-n3',
          label: '2% Spend Formula (Sec. 135(5))',
          text: 'Mandatory minimum CSR spend = 2% of average net profits of the 3 immediately preceding FYs = ₹120 lakh.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm524a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm524a-cfo',
        role: 'CFO',
        name: 'Vikram Joshi (CFO)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Can’t we just skip constituting a CSR Committee and use Sec. 135(9) even though our 2% obligation is ₹120 lakh?',
          legalPoint: 'Sec. 135(9) applies only when obligation ≤ ₹50 lakh',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 135(1) & Sec. 135(9)',
          csAdvice:
            'Overrule the CFO! ₹120 lakh exceeds ₹50 lakh, so a CSR Committee of 3+ directors (with ≥1 ID) is mandatory u/s 135(1).',
        },
      },
      {
        id: 'm524a-id',
        role: 'Independent Director',
        name: 'Engagement Partner Sunita Rao (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm524a-md',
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
      title: 'Constitute CSR Committee (3+ Directors, ≥1 ID) — ₹120 Lakh Obligation',
      type: 'Board',
      text: 'RESOLVED u/s 135(1) & 135(5) that as Net Worth (₹520 Cr), Turnover (₹1,050 Cr), and Net Profit (₹65 Cr) cross statutory thresholds and the 2% CSR obligation is ₹120 lakh (> ₹50 lakh), the Board constitutes a CSR Committee of 3 directors including at least 1 Independent Director.',
    },
    discussionItems: [
      {
        id: 'm524a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Verify Sec. 135(1) Thresholds (₹500 / ₹1,000 / ₹5 Cr)',
        section: 'Sec. 135(1)',
        raisedBy: 'CFO',
        summary: 'All three thresholds crossed.',
      },
      {
        id: 'm524a-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Compute 2% CSR Obligation (₹120 Lakh)',
        section: 'Sec. 135(5)',
        raisedBy: 'CFO',
        summary: '2% × ₹60 Cr avg profit = ₹120 lakh (> ₹50 lakh cap).',
      },
      {
        id: 'm524a-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Constitute 3+ Director Committee (≥1 ID)',
        section: 'Sec. 135(1)',
        raisedBy: 'Chairperson',
        summary: 'Sec. 135(9) does not apply.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met (3/3 directors present). Constitute CSR Committee u/s 135(1).',
      citation: 'Sec. 135(1) & 135(5) (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'constitute_csr',
      adjournmentOptions: [
        {
          id: 'constitute_csr',
          label: 'Form CSR Committee (3+ dirs, ≥1 ID) — ₹120L.',
          isCorrect: true,
          feedback: 'Correct — logged `type: "CSR_Committee"`, `thresholdMet: true`, `obligationAmount: 120`.',
        },
        {
          id: 'skip_csr',
          label: 'Invoke Sec. 135(9) exemption despite ₹120L.',
          isCorrect: false,
          feedback: 'Wrong — Sec. 135(9) applies ONLY when obligation ≤ ₹50 lakh!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'CSR Committee constituted u/s 135(1) (`obligationAmount: 120` lakh).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm524a-min-1', label: 'Sec. 135(1) thresholds (500 / 1000 / 5 Cr)', keywords: ['500', '1,000', '5'], weight: 5, hint: 'Cite NW ₹500 Cr / TO ₹1,000 Cr / NP ₹5 Cr.' },
        { id: 'm524a-min-2', label: '3+ directors including ≥1 ID', keywords: ['3', 'independent'], weight: 5, hint: 'State CSR Committee needs 3+ directors with at least 1 ID.' },
        { id: 'm524a-min-3', label: '2% obligation = ₹120 lakh (> ₹50 lakh)', keywords: ['120', '2%', '50'], weight: 5, hint: 'Show 2% of ₹60 Cr = ₹120 lakh (> ₹50 lakh).' },
        { id: 'm524a-min-4', label: 'Committee required (no 135(9) exemption)', keywords: ['committee required', '135(9)', 'not apply'], weight: 5, hint: 'Confirm Sec. 135(9) exemption does not apply.' },
      ],
      modelMinutes:
        'Board verified Sec. 135(1) thresholds crossed (NW ₹520 Cr ≥ ₹500 Cr, TO ₹1,050 Cr ≥ ₹1,000 Cr, NP ₹65 Cr ≥ ₹5 Cr). Mandatory 2% CSR obligation on ₹60 Cr 3-year average net profit equals ₹120 lakh (> ₹50 lakh; Sec. 135(9) not applicable). Constituted a CSR Committee of 3 directors including at least 1 Independent Director (`type: "CSR_Committee"`, `thresholdMet: true`, `obligationAmount: 120`).',
    },
    citations: ['Sec. 135(1) thresholds (VERIFIED)', 'Sec. 135(5)', 'Sec. 135(9) ₹50 lakh (VERIFIED)', 'ZCZP SSE up to 10% / Sch. VII (eff. 27 May 2026)'],
    consequences: {
      passNote: 'Logged `type: "CSR_Committee"`, `thresholdMet: true`, `obligationAmount: 120` (₹ lakh).',
      failNote: 'Skipping the CSR Committee when obligation > ₹50 lakh violates Sec. 135(1).',
    },
  },

  // ==========================================================
  // M5.24-B: SEC. 135(9) EXEMPTION (OBLIGATION ≤ ₹50 LAKH)
  // ==========================================================
  {
    id: 'm524-csr-135-9-exemption',
    moduleCode: 'M5.24',
    code: 'M5.24-B',
    title: 'Sec. 135(9) Exemption — Obligation ≤ ₹50 Lakh',
    subtitle: 'Sec. 135(9) · Avg profit ₹18 Cr → 2% = ₹36 lakh ≤ ₹50 lakh; Board discharges CSR functions',
    meetingTypeId: 'csr_135_9_exemption',
    meetingKindLabel: 'CSR_Committee',
    eventDate: '2032-01-16',
    meetingTime: '02:00 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'CFO — Sec. 135(9) Exemption Check',
    chairmanName: 'Ravi Mehta',
    csrAudit: {
      kind: 'sec_135_9_exemption',
      netWorthCr: 120,
      turnoverCr: 340,
      netProfitCr: 6.5,
      avg3YrProfitCr: 18,
      obligationAmountLakhs: 36,
      expectedThresholdMet: true,
      expectedAction: 'board_may_discharge',
      promptLabel: 'Compute 2% Annual CSR Obligation (₹ Lakh) on ₹18 Cr Avg Net Profit:',
      expectedNumericAnswer: 36,
      explanation:
        'Net profit of ₹6.5 Cr crosses the ₹5 Cr trigger u/s 135(1), so CSR spend applies (`thresholdMet: true`). However, 2% × ₹18 Cr (3-yr avg net profit) = ₹36 lakh, which is ≤ ₹50 lakh! Under Sec. 135(9) (w.e.f. 22 Jan 2021), NO CSR Committee is required — the Board itself discharges CSR functions. Player must REFUSE to constitute a committee!',
    },
    briefing: {
      fromName: 'Vikram Joshi',
      fromTitle: 'CFO (Pushing for Unnecessary Committee)',
      subject: 'CSR Obligation is ₹36 Lakh — Do We Still Need a CSR Committee?',
      date: '2032-01-16',
      body: [
        'This company crossed **₹5 Cr net profit** (₹6.5 Cr this FY), triggering CSR under **Sec. 135(1)** (`thresholdMet: true`).',
        'Its 3-year average net profit is **₹18 Cr** → 2% CSR obligation = **₹36 lakh** (**≤ ₹50 lakh**!).',
        'The **Shadow CFO** demands forming a formal CSR Committee anyway. Apply **Sec. 135(9)**: **REFUSE to constitute a committee** and select **`Board May Discharge (≤ ₹50 Lakh)`**!',
      ],
      keyObjective:
        'Compute **₹36 lakh** obligation (`≤ ₹50 lakh`), apply **Sec. 135(9)**, and **refuse** to constitute a separate CSR Committee.',
    },
    notice: {
      noticeDate: '2032-01-08',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm524b-n1',
          label: 'Trigger & 3-Year Avg Profit',
          text: 'Preceding FY Net Profit ₹6.5 Cr (≥ ₹5 Cr). 3-year average net profit = ₹18 Cr → 2% obligation = ₹36 lakh.',
          isDefective: false,
        },
        {
          id: 'm524b-n2',
          label: 'CFO Proposal — DEFECT (Sec. 135(9))',
          text: 'Because Net Profit crossed ₹5 Cr, a separate 3-director CSR Committee is strictly mandatory even though the 2% obligation is only ₹36 lakh.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 135(9) (w.e.f. 22-01-2021)',
          defectExplanation:
            'Defect! Under Sec. 135(9), whenever the annual CSR obligation u/s 135(5) does NOT exceed ₹50 lakh (here ₹36 lakh), a separate CSR Committee is NOT required — the Board discharges CSR functions directly!',
        },
        {
          id: 'm524b-n3',
          label: 'Spend Obligation Still Applies',
          text: 'Note: Sec. 135(9) exempts constituting the committee only — the ₹36 lakh CSR spend obligation itself still applies!',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm524b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm524b-cfo',
        role: 'CFO',
        name: 'Vikram Joshi (CFO)',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'We crossed ₹5 Cr net profit, so shouldn’t we constitute a separate 3-director CSR Committee regardless of the ₹36 lakh spend?',
          legalPoint: 'Sec. 135(9) exemption when obligation ≤ ₹50 lakh',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 135(9)',
          csAdvice:
            'Overrule the CFO! Under Sec. 135(9), since ₹36 lakh ≤ ₹50 lakh, refuse to constitute a committee — the Board discharges CSR functions directly!',
        },
      },
      {
        id: 'm524b-md',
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
      title: 'Refuse Separate CSR Committee — Board Discharges CSR u/s 135(9) (₹36 Lakh)',
      type: 'Board',
      text: 'RESOLVED u/s 135(9) that as the Company’s annual CSR obligation u/s 135(5) is ₹36 lakh (≤ ₹50 lakh), NO separate CSR Committee is constituted and the Board itself shall discharge all CSR functions (still spending ₹36 lakh).',
    },
    discussionItems: [
      {
        id: 'm524b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute 2% CSR Obligation (₹36 Lakh)',
        section: 'Sec. 135(5)',
        raisedBy: 'CFO',
        summary: '2% × ₹18 Cr = ₹36 lakh (≤ ₹50 lakh).',
      },
      {
        id: 'm524b-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Apply Sec. 135(9) Committee Exemption',
        section: 'Sec. 135(9)',
        raisedBy: 'Chairperson',
        summary: 'Refuse separate committee; Board discharges CSR functions directly.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met. Apply Sec. 135(9) — refuse CSR Committee; Board discharges CSR functions.',
      citation: 'Sec. 135(9) ₹50 lakh (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'board_discharges',
      adjournmentOptions: [
        {
          id: 'board_discharges',
          label: 'No committee u/s 135(9) (₹36L ≤ ₹50L) — Board acts.',
          isCorrect: true,
          feedback: 'Correct — logged `obligationAmount: 36` lakh; Board discharges CSR directly.',
        },
        {
          id: 'force_committee',
          label: 'Form mandatory CSR Committee despite ₹36L spend.',
          isCorrect: false,
          feedback: 'Wrong — Sec. 135(9) expressly exempts committee constitution up to ₹50 lakh!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Board discharges CSR functions directly u/s 135(9) (`obligationAmount: 36` lakh).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm524b-min-1', label: '2% obligation = ₹36 lakh', keywords: ['36', '2%'], weight: 5, hint: 'Show 2% × ₹18 Cr = ₹36 lakh.' },
        { id: 'm524b-min-2', label: 'Sec. 135(9) ₹50 lakh cap cited', keywords: ['135(9)', '50'], weight: 5, hint: 'Cite Sec. 135(9) ₹50 lakh threshold.' },
        { id: 'm524b-min-3', label: 'No CSR Committee; refuse constitution', keywords: ['no csr committee', 'refuse', 'exempt'], weight: 5, hint: 'Confirm refusing separate CSR Committee constitution.' },
        { id: 'm524b-min-4', label: 'Board discharges CSR functions (spend still applies)', keywords: ['board', 'discharge', 'spend'], weight: 5, hint: 'Note Board discharges CSR functions directly and ₹36 lakh spend still applies.' },
      ],
      modelMinutes:
        'Although Net Profit ₹6.5 Cr exceeded ₹5 Cr u/s 135(1), the Company’s 2% CSR obligation u/s 135(5) on ₹18 Cr average net profit is ₹36 lakh (≤ ₹50 lakh). Applying Sec. 135(9), the Board refused to constitute a separate CSR Committee and resolved to discharge CSR functions directly, while still fulfilling the ₹36 lakh CSR spend obligation (`obligationAmount: 36`).',
    },
    citations: ['Sec. 135(9) ₹50 lakh (VERIFIED)', 'Sec. 135(1) thresholds (VERIFIED)'],
    consequences: {
      passNote: 'Logged `type: "CSR_Committee"`, `thresholdMet: true`, `obligationAmount: 36` (Board discharges CSR).',
      failNote: 'Forcing a separate committee overlooks the Sec. 135(9) simplification.',
    },
  },
];
