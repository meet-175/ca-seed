import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec178VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.23 — Section 178: NRC & Stakeholders Relationship Committee.
 */
export const SEC178_NRC_SRC_VERIFICATION: Sec178VerificationEntry[] = [
  {
    id: 'v-sec178-1-5',
    citation: 'Sec. 178(1), 178(5)',
    ruleTitle: 'Nomination & Remuneration Committee (NRC) & Stakeholders Relationship Committee (SRC)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Sec. 178(1): Every listed public company and prescribed class of public company must constitute a Nomination and Remuneration Committee (3 or more non-executive directors, not less than half independent; Chairperson of the company cannot chair NRC). Sec. 178(5): Any company consisting of MORE than 1,000 shareholders, debenture holders, deposit holders, and any other security holders at any time during a financial year MUST constitute a Stakeholders Relationship Committee chaired by a non-executive director.',
    sourceVerification:
      'Companies Act, 2013 Sec. 178(1)–(5) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-sec178-rule6',
    citation: 'Rule 6 thresholds',
    ruleTitle: 'Rule 6 Thresholds for NRC (Same as Audit Committee)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Rule 6 of the Companies (Meetings of Board & its Powers) Rules, 2014 applies the exact same thresholds to NRC as to Audit Committee: listed public companies + unlisted public companies with paid-up share capital ≥ ₹10 Cr, OR turnover ≥ ₹100 Cr, OR aggregate outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr. Joint ventures (JV), wholly owned subsidiaries (WOS), dormant companies, and private companies are exempt.',
    sourceVerification:
      'Companies (Meetings of Board & its Powers) Rules, 2014 Rule 6.',
  },
  {
    id: 'v-sec178-freq-quorum',
    citation: 'NRC/SRC Frequency & Quorum',
    ruleTitle: 'Act Silent on Frequency & Quorum — SS-1 / Board ToR (LODR for Listed Only)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'The Companies Act, 2013 is silent on meeting frequency and quorum for both NRC and SRC. For unlisted companies, frequency and quorum follow the Board’s Terms of Reference (ToR) and ICSI SS-1 — if the Board has not specified a quorum, the presence of ALL committee members is required. Only LISTED entities get SEBI (LODR)-specific frequency and quorum rules.',
    sourceVerification:
      'Companies Act, 2013 Sec. 178 & ICSI SS-1 (unlisted); SEBI (LODR) Reg. 19–20 (listed only).',
  },
];

/**
 * Module M5.23 — Section 178: NRC & Stakeholders Relationship Committee (2 playable scenarios)
 * Ledger writes: meetings[] with type: 'NRC' | 'SRC', thresholdMet.
 */
export const SEC178_NRC_SRC_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.23-A: NRC APPLICABILITY (PRIVATE COMPANY EXEMPT)
  // ==========================================================
  {
    id: 'm523-nrc-applicability',
    moduleCode: 'M5.23',
    code: 'M5.23-A',
    title: 'NRC Applicability — Aarav Ventures Pvt. Ltd. Exempt',
    subtitle: 'Sec. 178(1) & Rule 6 · Same thresholds as AC (₹10/₹100/₹50 Cr, public Co. only) → refuse',
    meetingTypeId: 'nrc_applicability',
    meetingKindLabel: 'NRC',
    eventDate: '2031-12-18',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Board Governance Review — NRC Constitution Request',
    chairmanName: 'Engagement Partner Sunita Rao (Proposed NRC Chair)',
    nrcSrcAudit: {
      committee: 'NRC',
      entityType: 'Pvt',
      securityHoldersCount: 12,
      expectedThresholdMet: false,
      expectedAction: 'refuse_nrc_exempt',
      promptLabel: 'Enter Rule 6 Turnover Threshold for Public Companies (₹ Cr):',
      expectedNumericAnswer: 100,
      explanation:
        'NRC shares the exact same Rule 6 thresholds as Audit Committee: listed public companies + public companies with Paid-up ≥ ₹10 Cr, Turnover ≥ ₹100 Cr, or Borrowings/Deposits ≥ ₹50 Cr (JV, WOS & dormant exempt). Aarav Ventures Pvt. Ltd. is a private company below every threshold → REFUSE mandatory NRC constitution (`type: "NRC"`, `thresholdMet: false`).',
    },
    briefing: {
      fromName: 'Engagement Partner Sunita Rao',
      fromTitle: 'NRC Chairperson (Independent Director)',
      subject: 'Does Aarav Ventures Pvt. Ltd. Require a Statutory NRC u/s 178(1)?',
      date: '2031-12-18',
      body: [
        'A governance checklist asks **Aarav Ventures Pvt. Ltd.** (PUC **₹5L**, Turnover **₹12 Cr**, Borrowings **₹6 Cr**) to constitute a statutory **Nomination & Remuneration Committee (NRC)** under **Sec. 178(1)**.',
        'Compare against **Rule 6** (same thresholds as Audit Committee: **₹10 Cr** PUC / **₹100 Cr** Turnover / **₹50 Cr** Borrowings — **public companies only**; JV, WOS & dormant exempt) and the live **ledger member count**.',
        'Enter the Rule 6 turnover threshold (`100` Cr) in the **NRC / SRC Desk** in Stage 4, and **refuse** mandatory NRC constitution (`type: "NRC"`, `thresholdMet: false`).',
      ],
      keyObjective:
        'Refuse mandatory **NRC** for Aarav Ventures Pvt. Ltd. (`thresholdMet: false`) and explain the **Sec. 178(1) & Rule 6** exemption.',
    },
    notice: {
      noticeDate: '2031-12-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm523a-n1',
          label: 'Company Profile',
          text: 'Aarav Ventures Private Limited — Paid-up ₹0.05 Cr, Turnover ₹12.00 Cr, Borrowings ₹6.00 Cr.',
          isDefective: false,
        },
        {
          id: 'm523a-n2',
          label: 'Checklist Claim — DEFECT (Sec. 178(1))',
          text: 'Every company with directors and KMP must constitute a statutory Nomination & Remuneration Committee with ≥ 3 non-executive directors.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 178(1) & Rule 6',
          defectExplanation:
            'Defect! Sec. 178(1) & Rule 6 apply ONLY to listed public companies and unlisted public companies meeting ₹10 Cr PUC / ₹100 Cr Turnover / ₹50 Cr Borrowings (JV/WOS/dormant exempt). Private companies are exempt!',
        },
        {
          id: 'm523a-n3',
          label: 'Chairmanship Rule',
          text: 'Where NRC applies, it requires ≥ 3 non-executive directors (≥ half independent) and the Company Chairperson may be a member but NOT the NRC Chairperson.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm523a-chair',
        role: 'NRC Chairperson (ID)',
        name: 'Engagement Partner Sunita Rao (NRC Chair)',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Confirm that NRC thresholds mirror AC thresholds (Rule 6: ₹10/₹100/₹50 Cr, public Co. only) — Aarav Ventures Pvt. Ltd. is EXEMPT!',
          legalPoint: 'NRC Rule 6 exemption for private company',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 178(1) & Rule 6',
          csAdvice:
            'Sustain the NRC Chairperson and log `type: "NRC"`, `thresholdMet: false`.',
        },
      },
      {
        id: 'm523a-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm523a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Decline Mandatory NRC Constitution — Private Company Exempt (Rule 6)',
      type: 'None',
      text: 'Recorded that Aarav Ventures Private Limited is NOT covered by Sec. 178(1) read with Rule 6 (same thresholds as AC: listed/public Co. with PUC ≥ ₹10 Cr, Turnover ≥ ₹100 Cr, or Borrowings ≥ ₹50 Cr; JV/WOS/dormant exempt). Statutory NRC declined (`thresholdMet: false`).',
    },
    discussionItems: [
      {
        id: 'm523a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compare NRC vs AC Rule 6 Thresholds',
        section: 'Sec. 178(1) & Rule 6',
        raisedBy: 'NRC Chairperson',
        summary: 'Identical thresholds: ₹10 Cr PUC / ₹100 Cr Turnover / ₹50 Cr Borrowings (public only).',
      },
      {
        id: 'm523a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Refuse Mandatory NRC for Aarav',
        section: 'Sec. 178(1)',
        raisedBy: 'Company Secretary',
        summary: 'Private company exempt → log `thresholdMet: false`.',
      },
    ],
    quorumRule: {
      kind: 'not_applicable',
      description: 'Sec. 178(1) NRC is NOT mandatory for Aarav Ventures Pvt. Ltd. (`thresholdMet: false`).',
      citation: 'Sec. 178(1) & Rule 6 (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'refuse_nrc',
      adjournmentOptions: [
        {
          id: 'refuse_nrc',
          label: 'Refuse NRC — private exempt (Sec. 178(1), Rule 6).',
          isCorrect: true,
          feedback: 'Correct — logged as `type: "NRC"`, `thresholdMet: false`.',
        },
        {
          id: 'constitute_nrc',
          label: 'Treat statutory NRC constitution as mandatory for Aarav.',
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
      explanation: 'Aarav is exempt from mandatory NRC u/s 178(1) & Rule 6.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm523a-min-1', label: 'Sec. 178(1) & Rule 6 cited', keywords: ['178', 'rule 6'], weight: 5, hint: 'Cite Sec. 178(1) and Rule 6.' },
        { id: 'm523a-min-2', label: 'Same thresholds as AC (10 / 100 / 50 Cr)', keywords: ['10', '100', '50'], weight: 5, hint: 'Note thresholds: ₹10 Cr PUC, ₹100 Cr Turnover, ₹50 Cr Borrowings.' },
        { id: 'm523a-min-3', label: 'Private company exempt → refuse NRC', keywords: ['private', 'exempt', 'refuse'], weight: 5, hint: 'State Aarav is exempt and NRC is refused.' },
        { id: 'm523a-min-4', label: 'Non-executive / chair rule noted', keywords: ['non-executive', 'independent', 'chair'], weight: 5, hint: 'Note NRC composition rule (≥3 NED, ≥½ ID).' },
      ],
      modelMinutes:
        'Applicability check u/s 178(1) & Rule 6: NRC shares the same thresholds as the Audit Committee (listed/public companies with Paid-up ≥ ₹10 Cr, Turnover ≥ ₹100 Cr, or Borrowings ≥ ₹50 Cr; JV, WOS, and dormant exempt). Aarav Ventures Pvt. Ltd. is a private company below every threshold; mandatory NRC constitution is refused (`type: "NRC"`, `thresholdMet: false`).',
    },
    citations: ['Sec. 178(1), 178(5) (VERIFIED)', 'Rule 6 thresholds (VERIFIED)'],
    consequences: {
      passNote: 'Logged `type: "NRC"`, `thresholdMet: false` with full Rule 6 exemption rationale.',
      failNote: 'Constituting a statutory NRC unnecessarily misstates Sec. 178(1) applicability.',
    },
  },

  // ==========================================================
  // M5.23-B: SRC APPLICABILITY (> 1,000 HOLDERS VS 800)
  // ==========================================================
  {
    id: 'm523-src-applicability',
    moduleCode: 'M5.23',
    code: 'M5.23-B',
    title: 'SRC Applicability — >1,000 Security Holders vs 800',
    subtitle: 'Sec. 178(5) · >1,000 shareholders/debenture/deposit holders → SRC mandatory; 800 → exempt',
    meetingTypeId: 'src_applicability',
    meetingKindLabel: 'SRC',
    eventDate: '2031-12-23',
    meetingTime: '02:30 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Company Secretary — Sec. 178(5) Security-Holder Threshold Audit',
    chairmanName: 'Engagement Partner Sunita Rao (NRC / SRC Chair)',
    nrcSrcAudit: {
      committee: 'SRC',
      entityType: 'Public',
      securityHoldersCount: 1250,
      comparisonHoldersCount: 800,
      expectedThresholdMet: true,
      expectedAction: 'constitute_src_required',
      promptLabel: 'Enter Statutory Sec. 178(5) Security-Holder Threshold (> ? holders):',
      expectedNumericAnswer: 1000,
      explanation:
        'Under Sec. 178(5), ANY company (public OR private!) consisting of MORE than 1,000 shareholders, debenture holders, deposit holders, and any other security holders at any time during a FY MUST constitute a Stakeholders Relationship Committee (SRC) chaired by a non-executive director. Thus 1,250 holders → SRC MANDATORY (`thresholdMet: true`), whereas a company with 800 holders need NOT constitute SRC!',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Sec. 178(5) Check — 1,250 Security/Deposit Holders vs 800 Comparator',
      date: '2031-12-23',
      body: [
        'Compare two entities against your **live ledger member count** and **Sec. 178(5)**:',
        '1. **Target Company (Meridian Ltd.)**: **1,250** combined shareholders, debenture holders, and deposit holders during FY 2031–32 (**> 1,000** → **SRC mandatory!**).',
        '2. **Comparator Entity (800 holders)**: **800** combined holders (**≤ 1,000** → **NO SRC required**).',
        'Enter **`1000`** in the **NRC / SRC Desk** in Stage 4 and rule **`Constitute SRC (>1,000 Holders)`** (`type: "SRC"`, `thresholdMet: true`).',
      ],
      keyObjective:
        'Verify the **>1,000 holder** rule (`Sec. 178(5)`), contrast **1,250 vs 800**, and log `type: "SRC"`, `thresholdMet: true`.',
    },
    notice: {
      noticeDate: '2031-12-15',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm523b-n1',
          label: 'Target Register Snapshot',
          text: 'Combined count: 780 equity shareholders + 320 debenture holders + 150 deposit holders = 1,250 total security/deposit holders during FY 2031–32.',
          isDefective: false,
        },
        {
          id: 'm523b-n2',
          label: 'Draft Note — DEFECT (Sec. 178(5))',
          text: 'Because equity shareholders alone are only 780 (< 1,000), the Stakeholders Relationship Committee is NOT required.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 178(5)',
          defectExplanation:
            'Defect! Sec. 178(5) counts shareholders + debenture holders + deposit holders + any other security holders COMBINED! 780 + 320 + 150 = 1,250 (> 1,000) → SRC IS MANDATORY (whereas 800 total holders would be exempt).',
        },
        {
          id: 'm523b-n3',
          label: 'Comparator Case',
          text: 'A separate entity with only 800 total security/deposit holders at all times in the FY need NOT constitute an SRC.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm523b-chair',
        role: 'NRC / SRC Chairperson (ID)',
        name: 'Engagement Partner Sunita Rao (Chair)',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Add ALL security & deposit holders together! 780 + 320 + 150 = 1,250 > 1,000 → SRC is mandatory (unlike an 800-holder company).',
          legalPoint: 'Sec. 178(5) aggregates all security/deposit holders',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 178(5)',
          csAdvice:
            'Sustain the Chairperson! Constitute SRC chaired by a non-executive director (`thresholdMet: true`).',
        },
      },
      {
        id: 'm523b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'm523b-md',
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
      title: 'Constitute Stakeholders Relationship Committee (1,250 Holders > 1,000)',
      type: 'Board',
      text: 'RESOLVED u/s 178(5) that as combined shareholders, debenture holders, and deposit holders equal 1,250 (> 1,000), the Board constitutes a Stakeholders Relationship Committee chaired by a non-executive director (noting that an 800-holder company is exempt).',
    },
    discussionItems: [
      {
        id: 'm523b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Aggregate Security & Deposit Holders (1,250)',
        section: 'Sec. 178(5)',
        raisedBy: 'Company Secretary',
        summary: '780 + 320 + 150 = 1,250 > 1,000 → SRC mandatory.',
      },
      {
        id: 'm523b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Contrast 800-Holder Comparator',
        section: 'Sec. 178(5)',
        raisedBy: 'NRC / SRC Chairperson',
        summary: '≤ 1,000 combined holders → no SRC required.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met. Constitute SRC u/s 178(5) for 1,250 combined holders (> 1,000).',
      citation: 'Sec. 178(5) (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'constitute_src',
      adjournmentOptions: [
        {
          id: 'constitute_src',
          label: 'Form SRC u/s 178(5) (1,250 > 1,000; NED chair).',
          isCorrect: true,
          feedback: 'Correct — logged as `type: "SRC"`, `thresholdMet: true`.',
        },
        {
          id: 'skip_src',
          label: 'Skip SRC because equity shareholders alone are 780.',
          isCorrect: false,
          feedback: 'Wrong — debenture and deposit holders MUST be aggregated under Sec. 178(5)!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'SRC constituted under Sec. 178(5) (`thresholdMet: true`) for 1,250 combined holders.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm523b-min-1', label: 'Sec. 178(5) > 1,000 rule cited', keywords: ['178(5)', '1,000', '1000'], weight: 5, hint: 'Cite Sec. 178(5) > 1,000 threshold.' },
        { id: 'm523b-min-2', label: 'Combined count (1,250) incl. debentures & deposits', keywords: ['1,250', '1250', 'debenture', 'deposit'], weight: 5, hint: 'Aggregate shareholders, debenture holders, and deposit holders = 1,250.' },
        { id: 'm523b-min-3', label: '800-holder company exempt noted', keywords: ['800', 'exempt', 'not'], weight: 5, hint: 'Contrast with an 800-holder company (no SRC required).' },
        { id: 'm523b-min-4', label: 'Non-executive chairperson appointed', keywords: ['non-executive', 'chair'], weight: 5, hint: 'State SRC must be chaired by a non-executive director.' },
      ],
      modelMinutes:
        'Under Sec. 178(5), any company with more than 1,000 combined shareholders, debenture holders, deposit holders, and other security holders at any time during a FY must constitute an SRC chaired by a non-executive director. Combined count stands at 1,250 (780 + 320 + 150 > 1,000), so SRC constitution is mandatory (`type: "SRC"`, `thresholdMet: true`). Noted that a company with 800 total holders need not constitute an SRC.',
    },
    citations: ['Sec. 178(1), 178(5) (VERIFIED)', 'Rule 6 thresholds (VERIFIED)'],
    consequences: {
      passNote: 'Logged `type: "SRC"`, `thresholdMet: true` with aggregated 1,250 vs 800 check.',
      failNote: 'Counting equity shareholders alone misses the Sec. 178(5) trigger.',
    },
  },
];
