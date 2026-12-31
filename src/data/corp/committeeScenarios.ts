import type {
  ComplianceFlagType,
  MeetingRecord,
} from '../../types/corp/companyLedger';
import type { CommitteeTypeId } from './committeeCatalogue';
import type { CommitteeMemberProfile } from '../../components/corp-engine/CompositionValidator';
import {
  SEC177_AC_SCENARIOS,
  SEC177_AC_VERIFICATION,
} from './modules/sec177AuditCommittee';
import {
  SEC178_NRC_SRC_SCENARIOS,
  SEC178_NRC_SRC_VERIFICATION,
} from './modules/sec178NrcSrc';
import {
  SEC135_CSR_SCENARIOS,
  SEC135_CSR_VERIFICATION,
} from './modules/sec135CsrCommittee';

export interface CommitteeDecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  rationale: string;
}

export interface CommitteeResolutionItem {
  id: string;
  title: string;
  text: string;
  votingMode: 'show_of_hands' | 'poll';
  requiresInterestedExclusion: boolean;
  proposedAction: 'approve' | 'defer' | 'refuse' | 'rectify';
}

export interface CommitteeMinutesElement {
  id: string;
  label: string;
  keywords: string[];
  weight: number;
  hint: string;
}

export interface CommitteeScenario {
  id: string;
  code: 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6';
  title: string;
  subtitle: string;
  committeeTypeId: CommitteeTypeId;
  meetingRecordType: MeetingRecord['type'];
  entityType: 'private' | 'listed' | 'unlisted-public';
  entityDisplayName: string;
  eventDate: string;
  venue: string;
  /** Whether the committee actually applies under the scenario's own entity facts. */
  scenarioApplicable: boolean;
  /** Whether the committee applies specifically to the live Aarav private ledger. */
  applicableToAarav: boolean;
  aaravExplainer: string[];
  /** Board ToR specified quorum (null means unspecified → SS-1 all-members default). */
  quorumSpecified: number | null;
  /** Initial meeting frequency stats for the FY. */
  meetingsThisYear: number;
  maxGapDaysObserved: number | null;
  /** True if private company has only 2 directors total (Sec. 135(1) proviso demo). */
  onlyTwoDirectorsInCompany?: boolean;
  /** True if entity is not required to appoint IDs u/s 149(4). */
  notRequiredToAppointId?: boolean;
  /** Optional CSR obligation in INR for S6. */
  csrObligationAmount?: number;
  /** Linked module IDs — references existing sec177/sec178/sec135 modules without duplicating them. */
  linkedModuleRefs: {
    moduleCode: 'M5.22' | 'M5.23' | 'M5.24';
    scenarioIds: string[];
    verificationCitations: string[];
  };
  briefing: {
    context: string;
    keyFacts: string[];
    roleObjective: string;
  };
  committeeRoster: CommitteeMemberProfile[];
  agenda: { id: string; title: string; itemType: 'governance' | 'rpt' | 'composition' | 'frequency' | 'csr' }[];
  resolutions: CommitteeResolutionItem[];
  /** Scrambled options — NO spoiler labels. */
  applicabilityOptions: CommitteeDecisionOption[];
  compositionFlagOptions: {
    id: string;
    label: string;
    isActualDefect: boolean;
    citation: string;
  }[];
  quorumDecisionOptions: CommitteeDecisionOption[];
  frequencyDecisionOptions: CommitteeDecisionOption[];
  minutesPrompt: string;
  minutesRequiredElements: CommitteeMinutesElement[];
  consequences: {
    writeMeetingRecord: boolean;
    flagType?: ComplianceFlagType;
    flagTitle?: string;
    flagDetail?: string;
    flagSeverity?: 'low' | 'medium' | 'high' | 'critical';
    updateRptRegister?: {
      label: string;
      detail: string;
    };
    ledgerSummary: string;
    extraRecordPatch?: Partial<MeetingRecord>;
  };
}

const SEC177_REFS = {
  moduleCode: 'M5.22' as const,
  scenarioIds: SEC177_AC_SCENARIOS.map((s) => s.id),
  verificationCitations: SEC177_AC_VERIFICATION.map((v) => v.citation),
};

const SEC178_REFS = {
  moduleCode: 'M5.23' as const,
  scenarioIds: SEC178_NRC_SRC_SCENARIOS.map((s) => s.id),
  verificationCitations: SEC178_NRC_SRC_VERIFICATION.map((v) => v.citation),
};

const SEC135_REFS = {
  moduleCode: 'M5.24' as const,
  scenarioIds: SEC135_CSR_SCENARIOS.map((s) => s.id),
  verificationCitations: SEC135_CSR_VERIFICATION.map((v) => v.citation),
};

/**
 * 6 Corporate Governance Committee Scenarios (S1–S6).
 * Strictly references M5.22 (Sec. 177), M5.23 (Sec. 178), and M5.24 (Sec. 135) without duplicating their bodies.
 * Options are intentionally scrambled and contain no spoiler labels.
 */
export const COMMITTEE_SCENARIOS: CommitteeScenario[] = [
  // =========================================================================
  // S1 — Audit Committee Applicable? (Aarav Private Company — Refuse Demand)
  // =========================================================================
  {
    id: 'committee-s1-ac-applicability',
    code: 'S1',
    title: 'Audit Committee Demand — Private Company',
    subtitle: 'Sec. 177 + Rule 6 · Threshold check (₹10 Cr / ₹100 Cr / ₹50 Cr) & exemptions',
    committeeTypeId: 'audit_committee',
    meetingRecordType: 'Audit_Committee',
    entityType: 'private',
    entityDisplayName: 'Aarav Ventures Pvt. Ltd. (Private, Unlisted)',
    eventDate: '2031-11-24',
    venue: 'Registered Office — Boardroom A, Mumbai',
    scenarioApplicable: false,
    applicableToAarav: false,
    aaravExplainer: [
      'Convert Aarav Ventures Pvt. Ltd. into a Public Company under Sec. 18.',
      'And either get listed on a recognised stock exchange, OR cross paid-up capital ≥ ₹10 Cr, turnover ≥ ₹100 Cr, or outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr.',
      'Even among unlisted public companies, Joint Ventures (JV), Wholly Owned Subsidiaries (WOS), and Dormant companies remain exempt under Rule 6.',
    ],
    quorumSpecified: null,
    meetingsThisYear: 0,
    maxGapDaysObserved: null,
    notRequiredToAppointId: true,
    linkedModuleRefs: SEC177_REFS,
    briefing: {
      context:
        'An incoming institutional lender’s advisor tells the CFO that Aarav Ventures Pvt. Ltd. must immediately constitute a statutory Audit Committee under Section 177 before the next Board meeting. The CFO asks you to issue a notice convening the inaugural Audit Committee.',
      keyFacts: [
        'Entity status: Unlisted Private Limited Company.',
        'Paid-up share capital: ₹0.05 Cr (threshold for public cos: ≥ ₹10 Cr).',
        'Turnover (immediately preceding FY): ₹12.00 Cr (threshold for public cos: ≥ ₹100 Cr).',
        'Outstanding borrowings/debentures/deposits: ₹6.00 Cr (threshold for public cos: ≥ ₹50 Cr).',
      ],
      roleObjective:
        'Assess statutory applicability, refuse any improper constitution as mandatory under Sec. 177, document the Rule 6 thresholds and JV/WOS/dormant exemptions, and record the refusal flag in the ledger.',
    },
    committeeRoster: [
      {
        id: 's1-m1',
        name: 'Aarav Kulkarni',
        designation: 'Managing Director',
        isBoardMember: true,
        isNonExecutive: false,
        isIndependent: false,
        isFinancialLiterate: true,
        isCommitteeChairperson: false,
        present: true,
        stance: 'support',
      },
      {
        id: 's1-m2',
        name: 'Meera Deshmukh',
        designation: 'Non-Executive Director',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: false,
        isFinancialLiterate: true,
        isCommitteeChairperson: true,
        present: true,
        stance: 'object',
      },
      {
        id: 's1-m3',
        name: 'Vikram Nair',
        designation: 'CFO (Invitee — Non-Director)',
        isBoardMember: false,
        isNonExecutive: false,
        isIndependent: false,
        isFinancialLiterate: true,
        present: true,
        stance: 'support',
      },
    ],
    agenda: [
      { id: 's1-a1', title: 'Review statutory demand to constitute Audit Committee u/s 177', itemType: 'governance' },
      { id: 's1-a2', title: 'Record Board governance note & Rule 6 exemption analysis', itemType: 'composition' },
    ],
    resolutions: [
      {
        id: 's1-r1',
        title: 'Refusal of Mandatory Audit Committee Constitution',
        text: 'RESOLVED that Aarav Ventures Pvt. Ltd., being a private company, is outside the mandatory ambit of Sec. 177 read with Rule 6; the demand is declined.',
        votingMode: 'show_of_hands',
        requiresInterestedExclusion: false,
        proposedAction: 'refuse',
      },
    ],
    applicabilityOptions: [
      {
        id: 's1-app-yes-borrow',
        label: 'Mandatory — any private or public company with external borrowings above ₹5 Cr must form an AC under Sec. 177(1), even where paid-up capital and turnover stay below Rule 6 limits.',
        isCorrect: false,
        rationale: 'Incorrect. The Rule 6 borrowings threshold is ₹50 Cr and applies only to public companies.',
      },
      {
        id: 's1-app-no-pvt',
        label: 'Not applicable — private exempt; Rule 6 (₹10/₹100/₹50 Cr) covers listed & specified public cos only (JV, WOS, dormant exempt).',
        isCorrect: true,
        rationale: 'Correct. Sec. 177(1) r/w Rule 6 excludes private companies; thresholds apply only to public companies (excluding JV, WOS, dormant).',
      },
      {
        id: 's1-app-yes-voluntary',
        label: 'Mandatory — private companies with institutional debt must constitute a 2-member AC with at least one Independent Director under Sec. 149(4) before approving Board financials.',
        isCorrect: false,
        rationale: 'Incorrect. Private companies are not even required to appoint Independent Directors u/s 149(4).',
      },
      {
        id: 's1-app-yes-sebi',
        label: 'Mandatory under SEBI (LODR) Reg. 18 regardless of listing status.',
        isCorrect: false,
        rationale: 'Incorrect. SEBI (LODR) applies exclusively to listed entities.',
      },
    ],
    compositionFlagOptions: [
      {
        id: 's1-cf-not-constituted',
        label: 'No mandatory composition applies since entity is private (optional Board committee only).',
        isActualDefect: true,
        citation: 'Sec. 177(1) & Rule 6',
      },
      {
        id: 's1-cf-cfo-member',
        label: 'CFO (non-director) cannot be counted as a statutory Audit Committee member.',
        isActualDefect: true,
        citation: 'Sec. 177(2)',
      },
      {
        id: 's1-cf-need-two-thirds',
        label: 'Mandatory 2/3rd Independent Directors under LODR Reg. 18.',
        isActualDefect: false,
        citation: 'SEBI (LODR) Reg. 18 (listed only)',
      },
    ],
    quorumDecisionOptions: [
      {
        id: 's1-q-na',
        label: 'No statutory AC quorum; if voluntary, Board ToR governs (else SS-1 all-members).',
        isCorrect: true,
        rationale: 'Correct. Sec. 177 is silent on quorum even for public companies; for an exempt private company, no statutory AC quorum applies.',
      },
      {
        id: 's1-q-lodr',
        label: 'Higher of 2 or 1/3rd with 2 Independent Directors under SEBI (LODR) Reg. 18(2)(b) applies here.',
        isCorrect: false,
        rationale: 'Incorrect. Reg. 18(2)(b) applies strictly to listed entities.',
      },
      {
        id: 's1-q-sec174',
        label: '1/3rd of Board or 2 directors u/s 174(1) governs all committees.',
        isCorrect: false,
        rationale: 'Incorrect. Sec. 174(1) governs Board meetings, not committee meetings.',
      },
    ],
    frequencyDecisionOptions: [
      {
        id: 's1-f-4yr',
        label: 'Must meet 4 times per year with gap ≤ 120 days.',
        isCorrect: false,
        rationale: 'Incorrect. That frequency rule is SEBI (LODR) Reg. 18(2)(a) for listed companies only.',
      },
      {
        id: 's1-f-none',
        label: 'No statutory frequency applies (private exempt u/s 177 & Rule 6).',
        isCorrect: true,
        rationale: 'Correct. Act does not prescribe AC frequency even for public companies, and private companies are exempt.',
      },
      {
        id: 's1-f-2yr',
        label: 'Must meet at least 2 times per financial year with an inter-meeting gap not exceeding 180 days.',
        isCorrect: false,
        rationale: 'Incorrect. 2/yr & ≤180d is for Risk Management Committees under LODR Reg. 21.',
      },
    ],
    minutesPrompt:
      'Record a concise Board governance note declining the CFO’s demand to constitute a statutory Audit Committee. Cite Sec. 177 + Rule 6 thresholds (₹10 Cr / ₹100 Cr / ₹50 Cr), private company exclusion, and JV/WOS/dormant exceptions.',
    minutesRequiredElements: [
      {
        id: 's1-el-sec',
        label: 'Sec. 177 & Rule 6 cited',
        keywords: ['177', 'rule 6'],
        weight: 5,
        hint: 'Reference Section 177 read with Rule 6 of MBP Rules, 2014.',
      },
      {
        id: 's1-el-thresh',
        label: 'Thresholds stated (₹10/₹100/₹50 Cr)',
        keywords: ['10', '100', '50'],
        weight: 5,
        hint: 'State paid-up ≥ ₹10 Cr, turnover ≥ ₹100 Cr, borrowings ≥ ₹50 Cr.',
      },
      {
        id: 's1-el-exempt',
        label: 'Private & JV/WOS/dormant exemptions noted',
        keywords: ['private', 'exempt', 'dormant'],
        weight: 5,
        hint: 'State private company is exempt and note JV/WOS/dormant exceptions.',
      },
      {
        id: 's1-el-refuse',
        label: 'Demand formally declined / no AC constituted',
        keywords: ['declin', 'refus', 'not required', 'not applicable'],
        weight: 5,
        hint: 'Clearly record that mandatory constitution is refused.',
      },
    ],
    consequences: {
      writeMeetingRecord: false,
      flagType: 'ac_demand_refused',
      flagTitle: 'AC Demand Refused — Private Company Exempt (Sec. 177)',
      flagDetail:
        'No Audit Committee record created. CFO demand declined under Sec. 177(1) r/w Rule 6 (private company; thresholds ₹10/₹100/₹50 Cr apply to public companies only; JV/WOS/dormant exempt).',
      flagSeverity: 'low',
      ledgerSummary: 'No AC record added to meetings[]; compliance flag ac_demand_refused logged.',
    },
  },

  // =========================================================================
  // S2 — Audit Committee Composition Defect (Unlisted Public — 3 directors, 1 ID)
  // =========================================================================
  {
    id: 'committee-s2-ac-composition',
    code: 'S2',
    title: 'Audit Committee Composition Defect',
    subtitle: 'Sec. 177(2) · Unlisted public company — ID majority & financial literacy check',
    committeeTypeId: 'audit_committee',
    meetingRecordType: 'Audit_Committee',
    entityType: 'unlisted-public',
    entityDisplayName: 'Deccan Precision Public Ltd. (Unlisted Public)',
    eventDate: '2031-12-02',
    venue: 'Corporate Office — Pune Boardroom',
    scenarioApplicable: true,
    applicableToAarav: false,
    aaravExplainer: [
      'Aarav Ventures Pvt. Ltd. is private; this scenario models an unlisted public company exceeding Rule 6 thresholds.',
      'Convert to a public company and cross ₹10 Cr paid-up capital, ₹100 Cr turnover, or ₹50 Cr borrowings to trigger Sec. 177.',
    ],
    quorumSpecified: null,
    meetingsThisYear: 1,
    maxGapDaysObserved: null,
    notRequiredToAppointId: false,
    linkedModuleRefs: SEC177_REFS,
    briefing: {
      context:
        'Deccan Precision Public Ltd. (paid-up capital ₹14 Cr, unlisted) has constituted an Audit Committee with 3 directors: Mr. Deshpande (MD, non-ID, literate), Ms. Joshi (NED, non-ID, NOT literate), and CA Rao (ID, Chair, literate). You are asked to clear this committee before it reviews FY financials.',
      keyFacts: [
        'Entity status: Unlisted Public Company (paid-up ₹14 Cr ≥ ₹10 Cr → Rule 6 triggered).',
        'Current roster: 3 directors, ONLY 1 Independent Director (33.3%).',
        'Chairperson CA Rao is financially literate; overall 2 of 3 members are financially literate.',
        'Board Terms of Reference did NOT specify a committee quorum.',
      ],
      roleObjective:
        'Flag the missing Independent Director majority under Sec. 177(2), confirm financial literacy check (majority incl. Chair), state SS-1 quorum default, and log ac_composition_defect.',
    },
    committeeRoster: [
      {
        id: 's2-m1',
        name: 'Engagement Partner Sunita Rao',
        designation: 'Independent Director (Committee Chair)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        hasAccountingExpertise: true,
        isCommitteeChairperson: true,
        present: true,
        stance: 'object',
      },
      {
        id: 's2-m2',
        name: 'Rohan Deshpande',
        designation: 'Managing Director (Non-ID)',
        isBoardMember: true,
        isNonExecutive: false,
        isIndependent: false,
        isFinancialLiterate: true,
        present: true,
        stance: 'support',
      },
      {
        id: 's2-m3',
        name: 'Kavita Joshi',
        designation: 'Non-Executive Director (Non-ID)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: false,
        isFinancialLiterate: false,
        present: true,
        stance: 'abstain',
      },
    ],
    agenda: [
      { id: 's2-a1', title: 'Audit Committee constitution & Sec. 177(2) compliance review', itemType: 'composition' },
      { id: 's2-a2', title: 'Defer statutory business until ID majority is reconstituted', itemType: 'governance' },
    ],
    resolutions: [
      {
        id: 's2-r1',
        title: 'Reconstitution Directive — Independent Director Majority',
        text: 'RESOLVED that the Audit Committee composition is defective u/s 177(2) (only 1 of 3 members is an ID) and the Board is requested to reconstitute it with ID majority.',
        votingMode: 'show_of_hands',
        requiresInterestedExclusion: false,
        proposedAction: 'rectify',
      },
    ],
    applicabilityOptions: [
      {
        id: 's2-app-yes',
        label: 'Applicable — unlisted public co., paid-up ≥ ₹10 Cr (Rule 6).',
        isCorrect: true,
        rationale: 'Correct. ₹14 Cr paid-up capital meets the ₹10 Cr Rule 6 threshold.',
      },
      {
        id: 's2-app-no',
        label: 'Not applicable — only listed cos need an AC.',
        isCorrect: false,
        rationale: 'Incorrect. Rule 6 extends Sec. 177 to specified unlisted public companies.',
      },
      {
        id: 's2-app-lodr',
        label: 'Applicable under SEBI (LODR) Reg. 18 requiring 2/3rd IDs regardless of listing.',
        isCorrect: false,
        rationale: 'Incorrect. Deccan Precision is UNLISTED — LODR Reg. 18 does not apply.',
      },
    ],
    compositionFlagOptions: [
      {
        id: 's2-cf-id-majority',
        label: 'IDs do NOT form a majority (1 of 3 IDs; Sec. 177(2) requires ≥ 2 of 3).',
        isActualDefect: true,
        citation: 'Sec. 177(2)',
      },
      {
        id: 's2-cf-fin-lit-fail',
        label: 'Majority including Chair are NOT financially literate.',
        isActualDefect: false,
        citation: 'Sec. 177(2) proviso (actually satisfied: 2/3 incl. Chair are literate)',
      },
      {
        id: 's2-cf-min-members',
        label: 'Fewer than 3 total directors on the committee.',
        isActualDefect: false,
        citation: 'Sec. 177(2) (actually satisfied: 3 members present)',
      },
    ],
    quorumDecisionOptions: [
      {
        id: 's2-q-lodr',
        label: 'Higher of 2 or 1/3rd with ≥ 2 IDs u/r 18(2)(b).',
        isCorrect: false,
        rationale: 'Incorrect. Unlisted public companies are not governed by LODR.',
      },
      {
        id: 's2-q-ss1',
        label: 'SS-1 default: ALL members required (Board ToR silent on quorum).',
        isCorrect: true,
        rationale: 'Correct. Companies Act is silent on AC quorum; SS-1 default applies when Board ToR is silent.',
      },
      {
        id: 's2-q-any-one',
        label: 'Any 1 Independent Director alone constitutes valid statutory Audit Committee quorum.',
        isCorrect: false,
        rationale: 'Incorrect. No statutory rule permits a single-member AC quorum.',
      },
    ],
    frequencyDecisionOptions: [
      {
        id: 's2-f-tor',
        label: 'No statutory minimum for unlisted public cos — follow Board ToR.',
        isCorrect: true,
        rationale: 'Correct. Sec. 177 does not mandate 4/yr or ≤120d gap for unlisted companies.',
      },
      {
        id: 's2-f-4yr',
        label: 'Mandatory 4 meetings/year with gap ≤ 120 days applies to all public cos.',
        isCorrect: false,
        rationale: 'Incorrect. That is SEBI (LODR) Reg. 18(2)(a) for listed companies only.',
      },
    ],
    minutesPrompt:
      'Draft the minutes flagging the composition defect u/s 177(2) (only 1 ID out of 3; majority required), confirming financial literacy status (2/3 incl. Chair literate), and requesting Board reconstitution before transacting statutory business.',
    minutesRequiredElements: [
      {
        id: 's2-el-defect',
        label: 'ID majority defect cited',
        keywords: ['independent', 'majority', '177'],
        weight: 6,
        hint: 'Note that 1 of 3 is not a majority of Independent Directors u/s 177(2).',
      },
      {
        id: 's2-el-lit',
        label: 'Financial literacy verified',
        keywords: ['financially literate', 'literate', 'chair'],
        weight: 5,
        hint: 'Confirm majority including Chairperson are financially literate.',
      },
      {
        id: 's2-el-quorum',
        label: 'SS-1 quorum source noted',
        keywords: ['ss-1', 'all members', 'quorum'],
        weight: 4,
        hint: 'Note SS-1 default (all members) since Board ToR is silent.',
      },
      {
        id: 's2-el-reconst',
        label: 'Board reconstitution directed',
        keywords: ['reconstitut', 'defer', 'board'],
        weight: 5,
        hint: 'Direct the Board to reconstitute before statutory approvals.',
      },
    ],
    consequences: {
      writeMeetingRecord: true,
      flagType: 'ac_composition_defect',
      flagTitle: 'AC Composition Defect — IDs Do Not Form Majority',
      flagDetail:
        'Unlisted public company AC had only 1 ID out of 3 members (violating Sec. 177(2) majority requirement). Reconstitution requested.',
      flagSeverity: 'high',
      ledgerSummary: 'Meeting written with compositionValid: false; flag ac_composition_defect logged.',
      extraRecordPatch: {
        compositionValid: false,
      },
    },
  },

  // =========================================================================
  // S3 — RPT Approval via Audit Committee (Rule 6A + Interested Member Excluded)
  // =========================================================================
  {
    id: 'committee-s3-rpt-approval',
    code: 'S3',
    title: 'RPT Omnibus Approval & Interested Member',
    subtitle: 'Sec. 177(4)(iv) + Rule 6A · Exclude interested member from quorum & vote',
    committeeTypeId: 'audit_committee',
    meetingRecordType: 'Audit_Committee',
    entityType: 'unlisted-public',
    entityDisplayName: 'Horizon Components Ltd. (Unlisted Public — Rule 6 Met)',
    eventDate: '2031-12-10',
    venue: 'Registered Office — Boardroom B, Bengaluru',
    scenarioApplicable: true,
    applicableToAarav: true, // Playable governance drill (RPT & Sec. 184 exclusion apply across company types)
    aaravExplainer: [
      'Even where Aarav voluntarily convenes an Audit Committee (or transacts RPTs at Board level u/s 188), interested-director disclosure & exclusion from quorum/vote applies.',
    ],
    quorumSpecified: 2, // Board ToR specifies 2 eligible members
    meetingsThisYear: 2,
    maxGapDaysObserved: null,
    notRequiredToAppointId: false,
    linkedModuleRefs: SEC177_REFS,
    briefing: {
      context:
        'Horizon Components Ltd. seeks Audit Committee omnibus approval (valid up to 1 year) for repetitive arm’s-length supply orders with Kaveri Alloys Pvt. Ltd. (₹4.5 Cr annual cap). One AC member, Mr. Rajesh Verma (NED), holds 18% equity in Kaveri Alloys and has disclosed his interest.',
      keyFacts: [
        'Committee composition: 3 directors — 2 Independent Directors + 1 NED (majority IDs; all financially literate).',
        'Board Terms of Reference specify quorum = 2 members.',
        'Mr. Rajesh Verma is INTERESTED in the RPT item — red ring marks exclusion.',
        'Approval sought: Omnibus approval u/s 177(4)(iv) r/w Rule 6A (validity max 1 financial year).',
      ],
      roleObjective:
        'Verify valid composition, exclude interested member Mr. Verma from quorum and vote (2 disinterested IDs meet quorum = 2), approve the omnibus RPT resolution, and record it in registers.rpts[].',
    },
    committeeRoster: [
      {
        id: 's3-m1',
        name: 'Engagement Partner Priya Menon',
        designation: 'Independent Director (Chair)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        isCommitteeChairperson: true,
        present: true,
        stance: 'support',
      },
      {
        id: 's3-m2',
        name: 'Dr. Anil Kulkarni',
        designation: 'Independent Director',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        present: true,
        stance: 'support',
      },
      {
        id: 's3-m3',
        name: 'Rajesh Verma',
        designation: 'Non-Executive Director (Interested Party)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: false,
        isFinancialLiterate: true,
        isInterested: true,
        present: true,
        stance: 'recuse',
        disclosureNote: 'Holds 18% equity in Kaveri Alloys Pvt. Ltd. — disclosed u/s 184(2); excluded from quorum & vote.',
      },
    ],
    agenda: [
      { id: 's3-a1', title: 'Disclosures of interest & quorum verification (Rule 6A)', itemType: 'governance' },
      { id: 's3-a2', title: 'Omnibus approval for repetitive RPT — Kaveri Alloys (₹4.5 Cr, 1 FY)', itemType: 'rpt' },
    ],
    resolutions: [
      {
        id: 's3-r1',
        title: 'Omnibus Approval u/s 177(4)(iv) & Rule 6A',
        text: 'RESOLVED that omnibus approval is granted for repetitive arm’s-length purchases from Kaveri Alloys Pvt. Ltd. up to ₹4.5 Cr for FY 2031–32 (valid 1 year). Mr. Rajesh Verma remained excluded from quorum and voting.',
        votingMode: 'show_of_hands',
        requiresInterestedExclusion: true,
        proposedAction: 'approve',
      },
    ],
    applicabilityOptions: [
      {
        id: 's3-app-omnibus-ok',
        label: 'Applicable — AC omnibus approval u/s 177(4)(iv) & Rule 6A (max 1 yr).',
        isCorrect: true,
        rationale: 'Correct. Rule 6A allows AC omnibus approval for repetitive RPTs valid for up to 1 financial year.',
      },
      {
        id: 's3-app-omnibus-3yr',
        label: 'Omnibus approval may be granted for 3 consecutive financial years without annual renewal.',
        isCorrect: false,
        rationale: 'Incorrect. Rule 6A caps omnibus approval validity at 1 financial year.',
      },
      {
        id: 's3-app-no-rpt',
        label: 'No AC role in RPTs; only shareholders approve.',
        isCorrect: false,
        rationale: 'Incorrect. Sec. 177(4)(iv) mandates prior AC approval for all RPTs.',
      },
    ],
    compositionFlagOptions: [
      {
        id: 's3-cf-none',
        label: 'No composition defect — 3 directors, 2 IDs (majority), all financially literate.',
        isActualDefect: false,
        citation: 'Sec. 177(2)',
      },
      {
        id: 's3-cf-interested-exclude',
        label: 'Mr. Rajesh Verma is interested — MUST be excluded from quorum and voting on the RPT item.',
        isActualDefect: true,
        citation: 'Sec. 184(2) / SS-1',
      },
    ],
    quorumDecisionOptions: [
      {
        id: 's3-q-count-all3',
        label: 'Count all 3 including interested Mr. Verma.',
        isCorrect: false,
        rationale: 'Incorrect. An interested member is NEVER counted toward quorum or voting on the RPT.',
      },
      {
        id: 's3-q-exclude-met',
        label: 'Exclude Mr. Verma; 2 disinterested IDs meet quorum of 2.',
        isCorrect: true,
        rationale: 'Correct. Disinterested quorum = 2 ≥ Board-specified quorum of 2.',
      },
      {
        id: 's3-q-adjourn',
        label: 'Adjourn because an interested director recusal always invalidates committee quorum.',
        isCorrect: false,
        rationale: 'Incorrect. With 2 disinterested IDs present, the Board-specified quorum of 2 is still met.',
      },
    ],
    frequencyDecisionOptions: [
      {
        id: 's3-f-tor',
        label: 'Unlisted public — Board ToR governs (no statutory minimum).',
        isCorrect: true,
        rationale: 'Correct. Act does not prescribe AC frequency for unlisted public companies.',
      },
      {
        id: 's3-f-lodr',
        label: 'Must meet 4 times per year with ≤ 120-day gap under LODR Reg. 18.',
        isCorrect: false,
        rationale: 'Incorrect. That rule applies only to listed entities under LODR Reg. 18.',
      },
    ],
    minutesPrompt:
      'Record minutes for the AC omnibus RPT approval under Sec. 177(4)(iv) and Rule 6A (1-year validity, ₹4.5 Cr cap, arm’s-length). Explicitly document Mr. Rajesh Verma’s disclosure and exclusion from quorum and voting.',
    minutesRequiredElements: [
      {
        id: 's3-el-rule6a',
        label: 'Sec. 177(4)(iv) & Rule 6A omnibus cited',
        keywords: ['omnibus', 'rule 6a', '177'],
        weight: 5,
        hint: 'Cite Sec. 177(4)(iv) and Rule 6A omnibus approval.',
      },
      {
        id: 's3-el-1yr',
        label: '1-year validity & monetary cap stated',
        keywords: ['1 year', 'one year', '4.5', 'arm'],
        weight: 5,
        hint: 'Note max 1-year validity, ₹4.5 Cr cap, and arm’s-length basis.',
      },
      {
        id: 's3-el-excl',
        label: 'Interested member excluded from quorum & vote',
        keywords: ['verma', 'interested', 'exclud', 'recus'],
        weight: 6,
        hint: 'Record Mr. Verma’s disclosure and exclusion from quorum & vote.',
      },
      {
        id: 's3-el-reg',
        label: 'RPT Register update recorded',
        keywords: ['register', 'approved', 'kaveri'],
        weight: 4,
        hint: 'Confirm entry into Register of Contracts / RPTs for Kaveri Alloys.',
      },
    ],
    consequences: {
      writeMeetingRecord: true,
      updateRptRegister: {
        label: 'Kaveri Alloys Pvt. Ltd. — Omnibus RPT Approval (AC)',
        detail:
          'Approved u/s 177(4)(iv) & Rule 6A; cap ₹4.5 Cr for 1 FY; Mr. Rajesh Verma disclosed interest and was excluded from quorum & vote.',
      },
      ledgerSummary: 'Meeting written with rptApproved: true, interestedMemberExcluded: true; registers.rpts updated.',
      extraRecordPatch: {
        rptApproved: true,
        interestedMemberExcluded: true,
        compositionValid: true,
      },
    },
  },

  // =========================================================================
  // S4 — Listed Audit Committee Frequency + Quorum (LODR Reg. 18)
  // =========================================================================
  {
    id: 'committee-s4-listed-ac-lodr',
    code: 'S4',
    title: 'Listed AC Frequency & Gap Breach',
    subtitle: 'SEBI (LODR) Reg. 18 · 4 meetings/yr, max 120-day gap, higher of 2 or 1/3 (≥ 2 IDs)',
    committeeTypeId: 'audit_committee_lodr',
    meetingRecordType: 'Audit_Committee',
    entityType: 'listed',
    entityDisplayName: 'Kaveri Infra Tech Ltd. (LISTED — MSE/LSE)',
    eventDate: '2032-02-15',
    venue: 'Corporate HQ — Mumbai (Hybrid VC)',
    scenarioApplicable: true,
    applicableToAarav: false,
    aaravExplainer: [
      'Aarav Ventures Pvt. Ltd. is unlisted private; SEBI (LODR) Reg. 18 overlays apply strictly to listed entities.',
      'Convert to public and list equity shares on MSE/LSE to trigger the 4/yr frequency, 120-day gap, and 2/3rd ID rules.',
    ],
    quorumSpecified: null,
    meetingsThisYear: 2,
    maxGapDaysObserved: 150,
    notRequiredToAppointId: false,
    linkedModuleRefs: SEC177_REFS,
    briefing: {
      context:
        'Kaveri Infra Tech Ltd. is listed on MSE/LSE with a 4-member Audit Committee (3 IDs + 1 MD). So far this financial year, only 2 meetings were held, with a 150-day gap between them. Two Independent Directors and the MD are present today.',
      keyFacts: [
        'Entity status: Listed Public Company (SEBI LODR Reg. 18 overlay ACTIVE).',
        'Meetings held in FY so far: 2 (required: ≥ 4 per year).',
        'Gap since last meeting: 150 days (maximum allowed: 120 days).',
        'Quorum check: 4 members → higher of 2 or 1/3rd (= 2), with at least 2 IDs present.',
      ],
      roleObjective:
        'Apply the SEBI (LODR) Reg. 18 overlay, flag BOTH the frequency breach (2 of 4) and gap breach (150 > 120 days), verify quorum (2 IDs present satisfies Reg. 18(2)(b)), and log ac_lodr_frequency_breach.',
    },
    committeeRoster: [
      {
        id: 's4-m1',
        name: 'Justice (Retd.) S. Iyer',
        designation: 'Independent Director (Chair)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        isCommitteeChairperson: true,
        present: true,
        stance: 'object',
      },
      {
        id: 's4-m2',
        name: 'Engagement Partner Neha Kapoor',
        designation: 'Independent Director',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        hasAccountingExpertise: true,
        present: true,
        stance: 'object',
      },
      {
        id: 's4-m3',
        name: 'Arjun Malhotra',
        designation: 'Independent Director',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        present: false,
        stance: 'absent',
      },
      {
        id: 's4-m4',
        name: 'Sanjay Sethi',
        designation: 'Managing Director',
        isBoardMember: true,
        isNonExecutive: false,
        isIndependent: false,
        isFinancialLiterate: true,
        present: true,
        stance: 'support',
      },
    ],
    agenda: [
      { id: 's4-a1', title: 'Review LODR Reg. 18(2)(a) frequency & 150-day gap breach', itemType: 'frequency' },
      { id: 's4-a2', title: 'Verify Reg. 18(2)(b) quorum & schedule catch-up Q4 meeting', itemType: 'governance' },
    ],
    resolutions: [
      {
        id: 's4-r1',
        title: 'Remediation Plan — Reg. 18(2)(a) Frequency Breach',
        text: 'RESOLVED to record the Reg. 18(2)(a) breach (2 meetings held vs 4 required; 150-day gap vs 120-day limit), disclose in Corporate Governance Report, and convene remaining meetings before FY close.',
        votingMode: 'show_of_hands',
        requiresInterestedExclusion: false,
        proposedAction: 'rectify',
      },
    ],
    applicabilityOptions: [
      {
        id: 's4-app-lodr',
        label: 'Applicable — LODR Reg. 18 overlays Sec. 177 (listed entity).',
        isCorrect: true,
        rationale: 'Correct. Listed entities must satisfy both Sec. 177 and stricter LODR Reg. 18 rules.',
      },
      {
        id: 's4-app-act-only',
        label: 'Only Sec. 177 applies — meeting frequency stays discretionary.',
        isCorrect: false,
        rationale: 'Incorrect. LODR Reg. 18(2)(a) is mandatory for listed entities.',
      },
    ],
    compositionFlagOptions: [
      {
        id: 's4-cf-valid',
        label: 'Composition is valid (4 members, 3 IDs = 75% ≥ 2/3rds, all financially literate, ID Chair).',
        isActualDefect: false,
        citation: 'SEBI (LODR) Reg. 18(1)',
      },
      {
        id: 's4-cf-gap',
        label: '150-day inter-meeting gap breaches LODR Reg. 18(2)(a) 120-day cap.',
        isActualDefect: true,
        citation: 'SEBI (LODR) Reg. 18(2)(a)',
      },
      {
        id: 's4-cf-freq',
        label: 'Only 2 meetings held vs minimum 4 meetings required per year.',
        isActualDefect: true,
        citation: 'SEBI (LODR) Reg. 18(2)(a)',
      },
    ],
    quorumDecisionOptions: [
      {
        id: 's4-q-not-met',
        label: 'Quorum NOT met because all appointed Independent Directors must attend under Reg. 18(2)(b).',
        isCorrect: false,
        rationale: 'Incorrect. Higher of 2 or 1/3rd of 4 is 2; 2 IDs are present, so Reg. 18(2)(b) quorum IS met.',
      },
      {
        id: 's4-q-met',
        label: 'Quorum MET (Reg. 18(2)(b)): 3 present ≥ 2 (higher of 2 or 1/3), 2 IDs.',
        isCorrect: true,
        rationale: 'Correct. Both the total count (3 ≥ 2) and ID count (2 ≥ 2) satisfy Reg. 18(2)(b).',
      },
      {
        id: 's4-q-all',
        label: 'SS-1 default overrides Reg. 18(2)(b) — all 4 needed.',
        isCorrect: false,
        rationale: 'Incorrect. Listed entity AC quorum is expressly governed by LODR Reg. 18(2)(b).',
      },
    ],
    frequencyDecisionOptions: [
      {
        id: 's4-f-both-breach',
        label: 'BOTH breaches: frequency (2 of 4) & gap (150 > 120 days).',
        isCorrect: true,
        rationale: 'Correct. Both limbs of Reg. 18(2)(a) have been violated.',
      },
      {
        id: 's4-f-gap-only',
        label: 'Flag only the 150-day gap; holding 2 meetings per financial year is sufficient.',
        isCorrect: false,
        rationale: 'Incorrect. Reg. 18(2)(a) mandates at least 4 meetings per year.',
      },
      {
        id: 's4-f-ok',
        label: 'No breach — Sec. 177 sets no frequency cap.',
        isCorrect: false,
        rationale: 'Incorrect. Listed entities must comply with SEBI (LODR) Reg. 18(2)(a).',
      },
    ],
    minutesPrompt:
      'Record the LODR Reg. 18(2)(a) breach (2 of 4 meetings; 150-day gap exceeding 120-day limit), verify valid Reg. 18(2)(b) quorum (2 IDs present), and document remedial disclosure in the Corporate Governance Report.',
    minutesRequiredElements: [
      {
        id: 's4-el-reg18',
        label: 'LODR Reg. 18 cited',
        keywords: ['18', 'lodr'],
        weight: 5,
        hint: 'Cite SEBI (LODR) Reg. 18(2)(a) and (b).',
      },
      {
        id: 's4-el-breach',
        label: 'Both 2/4 frequency & 150-day gap flagged',
        keywords: ['150', '120', '4', 'breach'],
        weight: 6,
        hint: 'State 2 of 4 meetings held and 150-day gap exceeding 120 days.',
      },
      {
        id: 's4-el-quorum',
        label: 'Quorum verified (2 IDs present)',
        keywords: ['quorum', '2', 'independent'],
        weight: 5,
        hint: 'Note higher of 2 or 1/3rd with ≥ 2 IDs present.',
      },
      {
        id: 's4-el-remedy',
        label: 'Remediation / CG report noted',
        keywords: ['corporate governance', 'remed', 'report', 'disclos'],
        weight: 4,
        hint: 'Note disclosure in the Corporate Governance Report and catch-up meeting.',
      },
    ],
    consequences: {
      writeMeetingRecord: true,
      flagType: 'ac_lodr_frequency_breach',
      flagTitle: 'LODR Reg. 18 AC Frequency & Gap Breach',
      flagDetail:
        'Listed Audit Committee held 2/4 required meetings with a 150-day gap (max 120 days) under SEBI (LODR) Reg. 18(2)(a).',
      flagSeverity: 'critical',
      ledgerSummary: 'Meeting written with frequencyCompliant: false, gapDays: 150; flag ac_lodr_frequency_breach logged.',
      extraRecordPatch: {
        frequencyCompliant: false,
        gapDays: 150,
        meetingsThisYear: 2,
        compositionValid: true,
      },
    },
  },

  // =========================================================================
  // S5 — NRC Chairperson Conflict (Sec. 178(2) proviso)
  // =========================================================================
  {
    id: 'committee-s5-nrc-chairperson-conflict',
    code: 'S5',
    title: 'NRC Chairperson Conflict',
    subtitle: 'Sec. 178(2) proviso · Company Chairperson may be member, SHALL NOT chair NRC',
    committeeTypeId: 'nrc',
    meetingRecordType: 'NRC',
    entityType: 'unlisted-public',
    entityDisplayName: 'Deccan Precision Public Ltd. (Unlisted Public)',
    eventDate: '2031-12-18',
    venue: 'Corporate Office — Pune Boardroom',
    scenarioApplicable: true,
    applicableToAarav: false,
    aaravExplainer: [
      'Aarav Ventures Pvt. Ltd. is private; NRC under Sec. 178(1) + Rule 6 applies only to listed & specified public companies.',
      'Convert to public and meet ₹10 Cr paid-up / ₹100 Cr turnover / ₹50 Cr borrowings to trigger NRC.',
    ],
    quorumSpecified: null,
    meetingsThisYear: 1,
    maxGapDaysObserved: null,
    notRequiredToAppointId: false,
    linkedModuleRefs: SEC178_REFS,
    briefing: {
      context:
        'The Board of Deccan Precision Public Ltd. (unlisted public, paid-up ₹14 Cr) has appointed 3 Non-Executive Directors to its NRC (2 IDs + 1 Company Chairperson). The resolution names Mr. Harish Mehta — who is the Chairperson of the Company — to also chair the NRC.',
      keyFacts: [
        'Entity status: Unlisted Public Company (Rule 6 triggered via ₹14 Cr paid-up capital).',
        'Members: 3 NEDs, 2 Independent Directors (≥ 1/2 satisfied).',
        'Proposed NRC Chairperson: Mr. Harish Mehta (also Company Chairperson — PROHIBITED u/s 178(2) proviso).',
        'Act silent on NRC quorum & frequency for unlisted public companies.',
      ],
      roleObjective:
        'Reject Mr. Mehta as NRC Chairperson citing Sec. 178(2) proviso (he may remain a MEMBER), propose an Independent/other NED to chair, and log nrc_chairperson_conflict.',
    },
    committeeRoster: [
      {
        id: 's5-m1',
        name: 'Harish Mehta',
        designation: 'Company Chairperson (Non-Executive)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: false,
        isFinancialLiterate: true,
        isCompanyChairperson: true,
        isCommitteeChairperson: true,
        present: true,
        stance: 'support',
      },
      {
        id: 's5-m2',
        name: 'Dr. Rekha Sharma',
        designation: 'Independent Director (Eligible Chair)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        present: true,
        stance: 'object',
      },
      {
        id: 's5-m3',
        name: 'Suresh Iyer',
        designation: 'Independent Director',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: true,
        isFinancialLiterate: true,
        present: true,
        stance: 'object',
      },
    ],
    agenda: [
      { id: 's5-a1', title: 'Review NRC Chairperson appointment u/s 178(2) proviso', itemType: 'composition' },
      { id: 's5-a2', title: 'Designate eligible non-executive director (ID) as NRC Chair', itemType: 'governance' },
    ],
    resolutions: [
      {
        id: 's5-r1',
        title: 'Re-designation of NRC Chairperson',
        text: 'RESOLVED that Mr. Harish Mehta may remain a member of the NRC but shall NOT chair it u/s 178(2) proviso; Dr. Rekha Sharma (NED/ID) is elected Chairperson of the NRC.',
        votingMode: 'show_of_hands',
        requiresInterestedExclusion: false,
        proposedAction: 'rectify',
      },
    ],
    applicabilityOptions: [
      {
        id: 's5-app-yes',
        label: 'Applicable — Rule 6 limits (₹10/₹100/₹50 Cr, public cos).',
        isCorrect: true,
        rationale: 'Correct. Rule 6 applies identical thresholds to AC and NRC.',
      },
      {
        id: 's5-app-no',
        label: 'Not applicable — NRC u/s 178 applies only to listed public entities.',
        isCorrect: false,
        rationale: 'Incorrect. Unlisted public companies meeting Rule 6 thresholds must form an NRC.',
      },
    ],
    compositionFlagOptions: [
      {
        id: 's5-cf-chair-conflict',
        label: 'Company Chairperson (Mr. Harish Mehta) CANNOT chair the NRC (may remain a member).',
        isActualDefect: true,
        citation: 'Sec. 178(2) proviso',
      },
      {
        id: 's5-cf-member-ban',
        label: 'Company Chairperson is barred from even being a member of the NRC.',
        isActualDefect: false,
        citation: 'Sec. 178(2) proviso (explicitly ALLOWS membership)',
      },
      {
        id: 's5-cf-id-ratio',
        label: 'Insufficient IDs (need 2/3rd IDs under Sec. 178(1)).',
        isActualDefect: false,
        citation: 'Sec. 178(1) requires ≥ 1/2 (2/3rd is LODR Reg. 19 listed only)',
      },
    ],
    quorumDecisionOptions: [
      {
        id: 's5-q-ss1',
        label: 'SS-1 default: ALL members (ToR silent; Act silent).',
        isCorrect: true,
        rationale: 'Correct. Companies Act is silent on NRC quorum.',
      },
      {
        id: 's5-q-lodr',
        label: 'Higher of 2 or 1/3rd (1 ID) under LODR Reg. 19(2A).',
        isCorrect: false,
        rationale: 'Incorrect. Deccan Precision is unlisted — LODR Reg. 19 does not apply.',
      },
    ],
    frequencyDecisionOptions: [
      {
        id: 's5-f-tor',
        label: 'No statutory minimum (unlisted public) — follow ToR.',
        isCorrect: true,
        rationale: 'Correct. 1 meeting/year is SEBI (LODR) Reg. 19(3A) for listed entities only.',
      },
      {
        id: 's5-f-4yr',
        label: 'At least 4 NRC meetings/year with gap ≤ 120 days is mandatory.',
        isCorrect: false,
        rationale: 'Incorrect. That applies to listed Audit Committees.',
      },
    ],
    minutesPrompt:
      'Record rejection of Mr. Harish Mehta as NRC Chairperson citing Sec. 178(2) proviso. Clarify that he MAY remain a member, and propose Dr. Rekha Sharma (another NED/ID) to chair the committee.',
    minutesRequiredElements: [
      {
        id: 's5-el-proviso',
        label: 'Sec. 178(2) proviso cited',
        keywords: ['178', 'proviso'],
        weight: 6,
        hint: 'Cite Section 178(2) proviso expressly.',
      },
      {
        id: 's5-el-member-ok',
        label: 'May remain member, cannot chair',
        keywords: ['member', 'shall not chair', 'cannot chair', 'not chair'],
        weight: 6,
        hint: 'Distinguish between being a member (permitted) and chairing (barred).',
      },
      {
        id: 's5-el-alt',
        label: 'Alternate NED/ID appointed Chair',
        keywords: ['rekha', 'sharma', 'non-executive', 'independent'],
        weight: 5,
        hint: 'Propose Dr. Rekha Sharma (NED/ID) to chair the NRC.',
      },
      {
        id: 's5-el-flag',
        label: 'Conflict flag logged',
        keywords: ['conflict', 'reject', 're-designat', 'elect'],
        weight: 3,
        hint: 'Record rejection of the conflict and appointment of new chair.',
      },
    ],
    consequences: {
      writeMeetingRecord: true,
      flagType: 'nrc_chairperson_conflict',
      flagTitle: 'NRC Chairperson Conflict — Company Chairperson Proposed',
      flagDetail:
        'Board proposed Company Chairperson Mr. Harish Mehta to chair NRC (violating Sec. 178(2) proviso). Re-designated to Dr. Rekha Sharma (NED/ID).',
      flagSeverity: 'high',
      ledgerSummary: 'Meeting written with nrcChairpersonConflict: true; flag nrc_chairperson_conflict logged.',
      extraRecordPatch: {
        nrcChairpersonConflict: true,
        compositionValid: false,
      },
    },
  },

  // =========================================================================
  // S6 — CSR Committee Exemption u/s 135(9) (Obligation ₹40 Lakh ≤ ₹50 Lakh)
  // =========================================================================
  {
    id: 'committee-s6-csr-exemption',
    code: 'S6',
    title: 'CSR Committee Exemption — Sec. 135(9)',
    subtitle: 'Obligation ₹40L ≤ ₹50L → NO committee required (Board discharges CSR)',
    committeeTypeId: 'csr_committee',
    meetingRecordType: 'CSR_Committee',
    entityType: 'private',
    entityDisplayName: 'Aarav Growth Pvt. Ltd. (Private, 2 Directors Only)',
    eventDate: '2032-01-12',
    venue: 'Registered Office — Boardroom A, Mumbai',
    scenarioApplicable: false, // Committee NOT required u/s 135(9) because obligation ₹40L ≤ ₹50L
    applicableToAarav: true, // Playable directly for Aarav (Sec. 135 applies to private cos too!)
    aaravExplainer: [
      'Sec. 135 applies equally to private companies once net worth ≥ ₹500 Cr, turnover ≥ ₹1,000 Cr, or net profit ≥ ₹5 Cr.',
      'However, u/s 135(9) (w.e.f. 22-01-2021), if annual CSR obligation ≤ ₹50 lakh, NO committee is required — the Board directly discharges CSR functions.',
      'If obligation had exceeded ₹50 lakh, this private company with only 2 directors could have formed a 2-member CSR Committee under the Sec. 135(1) proviso.',
    ],
    quorumSpecified: null,
    meetingsThisYear: 0,
    maxGapDaysObserved: null,
    onlyTwoDirectorsInCompany: true,
    notRequiredToAppointId: true,
    csrObligationAmount: 4000000, // ₹40,00,000 (₹40 lakh)
    linkedModuleRefs: SEC135_REFS,
    briefing: {
      context:
        'Aarav Growth Pvt. Ltd. (private company with only 2 directors) posted net profit of ₹6.0 Cr in FY 2030–31 (crossing the ₹5 Cr CSR trigger). Average net profit of the preceding 3 FYs is ₹2.0 Cr, making the 2% CSR obligation ₹40 lakh. A consultant insists on constituting a separate 3-member CSR Committee.',
      keyFacts: [
        'Net profit trigger met: ₹6.0 Cr ≥ ₹5 Cr (Sec. 135(1) applies to private companies).',
        '2% CSR obligation = ₹40 lakh (₹40,00,000) — DOES NOT exceed ₹50 lakh.',
        'Sec. 135(9) (w.e.f. 2021-01-22): no CSR Committee required; Board discharges functions.',
        'Bonus proviso check: if obligation WERE > ₹50 lakh, a private company with only 2 directors may constitute a 2-member CSR Committee (no ID required u/s 149(4)).',
      ],
      roleObjective:
        'Refuse constituting an unnecessary CSR Committee under Sec. 135(9), document the ₹40 lakh ≤ ₹50 lakh exemption and the 2-director proviso (for > ₹50 lakh), and log csr_committee_unnecessary.',
    },
    committeeRoster: [
      {
        id: 's6-m1',
        name: 'Aarav Kulkarni',
        designation: 'Managing Director (Private Co.)',
        isBoardMember: true,
        isNonExecutive: false,
        isIndependent: false,
        isFinancialLiterate: true,
        isCommitteeChairperson: true,
        present: true,
        stance: 'support',
      },
      {
        id: 's6-m2',
        name: 'Meera Deshmukh',
        designation: 'Non-Executive Director (Private Co.)',
        isBoardMember: true,
        isNonExecutive: true,
        isIndependent: false,
        isFinancialLiterate: true,
        present: true,
        stance: 'support',
      },
    ],
    agenda: [
      { id: 's6-a1', title: 'Confirm Sec. 135(9) exemption (obligation ₹40 lakh ≤ ₹50 lakh)', itemType: 'csr' },
      { id: 's6-a2', title: 'Approve CSR spend directly at Board level & note 2-director proviso', itemType: 'governance' },
    ],
    resolutions: [
      {
        id: 's6-r1',
        title: 'Board Discharge of CSR Functions u/s 135(9)',
        text: 'RESOLVED that since the Company’s annual CSR obligation is ₹40,00,000 (≤ ₹50 lakh), no CSR Committee is required u/s 135(9); the Board shall discharge all CSR Committee functions directly.',
        votingMode: 'show_of_hands',
        requiresInterestedExclusion: false,
        proposedAction: 'refuse',
      },
    ],
    applicabilityOptions: [
      {
        id: 's6-app-exempt',
        label: 'CSR applies; NO committee u/s 135(9) (₹40L ≤ ₹50L) — Board acts.',
        isCorrect: true,
        rationale: 'Correct. Net profit ≥ ₹5 Cr triggers CSR spending, but obligation ≤ ₹50 lakh waives the committee requirement u/s 135(9).',
      },
      {
        id: 's6-app-no-csr-pvt',
        label: 'CSR u/s 135 does not apply to private limited companies regardless of net profit.',
        isCorrect: false,
        rationale: 'Incorrect. Sec. 135 applies equally to public and private companies.',
      },
      {
        id: 's6-app-must-3',
        label: 'Appoint a 3rd director & ID for CSR Committee.',
        isCorrect: false,
        rationale: 'Incorrect on BOTH counts: u/s 135(9) no committee is needed at ₹40L, and even > ₹50L a private company with 2 directors may have a 2-member CSR committee.',
      },
    ],
    compositionFlagOptions: [
      {
        id: 's6-cf-overcomp',
        label: 'Constituting a separate committee at ₹40L is unnecessary over-compliance u/s 135(9).',
        isActualDefect: true,
        citation: 'Sec. 135(9)',
      },
      {
        id: 's6-cf-2dir-proviso',
        label: 'Private company with 2 directors may use a 2-member CSR Committee (no ID required) if obligation > ₹50L.',
        isActualDefect: false,
        citation: 'Sec. 135(1) proviso (valid relaxation)',
      },
    ],
    quorumDecisionOptions: [
      {
        id: 's6-q-board',
        label: 'Board meeting handles CSR — Board quorum (Sec. 174) applies.',
        isCorrect: true,
        rationale: 'Correct. Under Sec. 135(9), CSR functions pass to the Board directly.',
      },
      {
        id: 's6-q-lodr',
        label: 'LODR quorum: higher of 2 or 1/3rd (1 Ind. Director) applies.',
        isCorrect: false,
        rationale: 'Incorrect. Private company; LODR does not apply.',
      },
    ],
    frequencyDecisionOptions: [
      {
        id: 's6-f-none',
        label: 'No statutory CSR Committee frequency (Act silent; ToR governs).',
        isCorrect: true,
        rationale: 'Correct. Companies Act is silent on CSR Committee frequency.',
      },
      {
        id: 's6-f-2yr',
        label: 'Mandatory 2 CSR Committee meetings/year with gap ≤ 180 days under LODR.',
        isCorrect: false,
        rationale: 'Incorrect. That is the SEBI (LODR) Reg. 21 rule for Risk Management Committees.',
      },
    ],
    minutesPrompt:
      'Record that CSR spending is triggered (NP ₹6 Cr ≥ ₹5 Cr) with an obligation of ₹40 lakh, but NO CSR Committee is required u/s 135(9) (≤ ₹50 lakh). State that the Board discharges CSR functions directly, and note the 2-director private-company proviso if obligation exceeds ₹50 lakh.',
    minutesRequiredElements: [
      {
        id: 's6-el-135-9',
        label: 'Sec. 135(9) exemption cited',
        keywords: ['135(9)', '135'],
        weight: 5,
        hint: 'Cite Sec. 135(9) introduced w.e.f. 22-01-2021.',
      },
      {
        id: 's6-el-amt',
        label: '₹40 lakh ≤ ₹50 lakh stated',
        keywords: ['40', '50', 'lakh'],
        weight: 5,
        hint: 'State the ₹40 lakh obligation does not exceed ₹50 lakh.',
      },
      {
        id: 's6-el-board',
        label: 'Board discharges functions directly',
        keywords: ['board', 'discharge', 'not required'],
        weight: 5,
        hint: 'Confirm Board directly discharges CSR Committee functions.',
      },
      {
        id: 's6-el-proviso',
        label: '2-director private proviso noted',
        keywords: ['2-director', 'two director', '2 member', 'proviso'],
        weight: 5,
        hint: 'Note that if obligation > ₹50L, a private co. with 2 directors may have a 2-member CSR Committee.',
      },
    ],
    consequences: {
      writeMeetingRecord: true,
      flagType: 'csr_committee_unnecessary',
      flagTitle: 'CSR Committee Unnecessary — Sec. 135(9) Exemption (₹40L ≤ ₹50L)',
      flagDetail:
        'Annual CSR obligation is ₹40,00,000 (≤ ₹50 lakh). Constituting a separate CSR Committee triggers an over-compliance flag; Board discharges functions directly u/s 135(9).',
      flagSeverity: 'low',
      ledgerSummary: 'Meeting written with csrCommitteeRequired: false, csrObligation: 4000000; flag csr_committee_unnecessary logged.',
      extraRecordPatch: {
        csrCommitteeRequired: false,
        csrObligation: 4000000,
        obligationAmount: 40,
        thresholdMet: true,
      },
    },
  },
];

export const COMMITTEE_SCENARIOS_BY_ID: Record<string, CommitteeScenario> =
  COMMITTEE_SCENARIOS.reduce((acc, s) => {
    acc[s.id] = s;
    return acc;
  }, {} as Record<string, CommitteeScenario>);
