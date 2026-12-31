import type {
  CompanyLedger,
  VerificationStatus,
} from '../../types/corp/companyLedger';
import { SEC177_AC_VERIFICATION } from './modules/sec177AuditCommittee';
import { SEC178_NRC_SRC_VERIFICATION } from './modules/sec178NrcSrc';
import { SEC135_CSR_VERIFICATION } from './modules/sec135CsrCommittee';

export type CommitteeTypeId =
  | 'audit_committee'
  | 'nrc'
  | 'src'
  | 'csr_committee'
  | 'audit_committee_lodr'
  | 'nrc_lodr'
  | 'src_lodr'
  | 'rmc_lodr'
  | 'id_separate_meeting';

export type CommitteeLayer = 'companies_act' | 'sebi_lodr' | 'schedule_iv';

export interface CommitteeType {
  id: CommitteeTypeId;
  name: string;
  shortName: string;
  layer: CommitteeLayer;
  governingSection: string;
  applicability: string;
  composition: string;
  quorumRule: string;
  frequencyRule: string;
  chairpersonRule: string;
  lodrOverlay: string | null;
  applicableToPrivate: boolean;
  applicableToListed: boolean;
  effectiveFrom: string;
  status: VerificationStatus;
  /** Notes for VERIFY items or important statutory caveats */
  verificationNote?: string;
  /** Linked verification entries reused directly from existing section modules (no duplication). */
  sourceModuleRefs?: {
    moduleCode: string;
    citation: string;
    status: VerificationStatus;
    effectiveFrom: string;
  }[];
  /** Thresholds expressed in ₹ Cr / count for automated applicability checking. */
  thresholds?: {
    paidUpCapitalCr?: number;
    turnoverCr?: number;
    borrowingsCr?: number;
    netWorthCr?: number;
    netProfitCr?: number;
    securityHolders?: number;
    csrObligationExemptLakhs?: number;
  };
  /** Statutory exemptions noted under the rule. */
  exemptions?: string[];
  /** Default minimum members (subject to statutory provisos). */
  minMembers: number;
  /** Required minimum meeting frequency for listed overlay (null if Act/LODR silent). */
  minMeetingsPerYear: number | null;
  /** Maximum permitted gap in days between consecutive meetings (null if silent). */
  maxGapDays: number | null;
}

/**
 * Verified catalogue of Companies Act, 2013 Board committees, SEBI (LODR) overlays (listed only),
 * and the Schedule IV Independent Directors' separate meeting.
 * References existing module verification exports directly rather than duplicating text.
 */
export const COMMITTEE_CATALOGUE: CommitteeType[] = [
  // =========================================================================
  // 1. COMPANIES ACT, 2013 LAYER
  // =========================================================================
  {
    id: 'audit_committee',
    name: 'Audit Committee',
    shortName: 'Audit Committee (Act)',
    layer: 'companies_act',
    governingSection: 'Sec. 177 + MBP Rules, 2014 Rule 6',
    applicability:
      'Every listed public company, plus unlisted public companies with paid-up share capital ≥ ₹10 Cr, OR turnover ≥ ₹100 Cr, OR aggregate outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr. Not applicable to private companies.',
    composition:
      'Minimum 3 directors; independent directors forming a majority. Majority of members including the Chairperson must be able to read and understand financial statements.',
    quorumRule:
      'Companies Act silent on committee quorum. Under SS-1 default, presence of ALL members is required unless the Board has specified a quorum in the Terms of Reference.',
    frequencyRule:
      'Companies Act silent on meeting frequency for unlisted companies. Follow Board Terms of Reference.',
    chairpersonRule:
      'Chairperson must be able to read and understand financial statements (Sec. 177(2) proviso). Under LODR overlay (listed only), Chairperson must be an Independent Director.',
    lodrOverlay: 'SEBI (LODR) Reg. 18 (listed entities only — see audit_committee_lodr).',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verificationNote:
      'Sec. 177 & Rule 6 thresholds are VERIFIED; the exact SS-1 paragraph number for the "all members" default committee quorum when Board is silent is marked VERIFY.',
    sourceModuleRefs: SEC177_AC_VERIFICATION.map((v) => ({
      moduleCode: 'M5.22',
      citation: v.citation,
      status: v.status,
      effectiveFrom: v.effectiveFrom,
    })),
    thresholds: { paidUpCapitalCr: 10, turnoverCr: 100, borrowingsCr: 50 },
    exemptions: ['Private companies', 'Joint Ventures (JV)', 'Wholly Owned Subsidiaries (WOS)', 'Dormant companies'],
    minMembers: 3,
    minMeetingsPerYear: null,
    maxGapDays: null,
  },
  {
    id: 'nrc',
    name: 'Nomination & Remuneration Committee',
    shortName: 'NRC (Act)',
    layer: 'companies_act',
    governingSection: 'Sec. 178(1)–(4) + MBP Rules, 2014 Rule 6',
    applicability:
      'Same thresholds as Audit Committee: listed public companies + unlisted public companies with paid-up share capital ≥ ₹10 Cr, OR turnover ≥ ₹100 Cr, OR aggregate outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr. Not applicable to private companies.',
    composition:
      'Minimum 3 non-executive directors, out of which not less than one-half (50%) shall be independent directors.',
    quorumRule:
      'Companies Act silent on committee quorum. SS-1 default requires all members if Board has not specified a quorum.',
    frequencyRule:
      'Companies Act silent on meeting frequency for unlisted companies. Follow Board Terms of Reference.',
    chairpersonRule:
      'The Chairperson of the company (executive or non-executive) may be appointed as a member of the NRC, but SHALL NOT chair the Committee (Sec. 178(2) proviso).',
    lodrOverlay: 'SEBI (LODR) Reg. 19 (listed entities only — see nrc_lodr).',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verificationNote:
      'Sec. 178(1)–(4) & Rule 6 are VERIFIED; exact SS-1 paragraph reference for the unlisted committee quorum default is marked VERIFY.',
    sourceModuleRefs: SEC178_NRC_SRC_VERIFICATION.filter((v) =>
      v.id.includes('1-5') || v.id.includes('rule6') || v.id.includes('freq-quorum')
    ).map((v) => ({
      moduleCode: 'M5.23',
      citation: v.citation,
      status: v.status,
      effectiveFrom: v.effectiveFrom,
    })),
    thresholds: { paidUpCapitalCr: 10, turnoverCr: 100, borrowingsCr: 50 },
    exemptions: ['Private companies', 'Joint Ventures (JV)', 'Wholly Owned Subsidiaries (WOS)', 'Dormant companies'],
    minMembers: 3,
    minMeetingsPerYear: null,
    maxGapDays: null,
  },
  {
    id: 'src',
    name: 'Stakeholders Relationship Committee',
    shortName: 'SRC (Act)',
    layer: 'companies_act',
    governingSection: 'Sec. 178(5)–(7)',
    applicability:
      'Any company (public OR private) having MORE than 1,000 shareholders, debenture-holders, deposit-holders, and any other security holders at any time during a financial year.',
    composition:
      'Minimum members not specified by Sec. 178(5) (Board determines composition, typically ≥ 3 directors), with a Non-Executive Director as Chairperson.',
    quorumRule:
      'Companies Act silent on committee quorum. SS-1 default requires all members if Board has not specified a quorum.',
    frequencyRule:
      'Companies Act silent on meeting frequency for unlisted companies. Follow Board Terms of Reference.',
    chairpersonRule: 'Chairperson MUST be a Non-Executive Director (Sec. 178(5)).',
    lodrOverlay: 'SEBI (LODR) Reg. 20 (listed entities only — see src_lodr).',
    applicableToPrivate: true,
    applicableToListed: true,
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    sourceModuleRefs: SEC178_NRC_SRC_VERIFICATION.filter((v) =>
      v.id.includes('1-5') || v.id.includes('freq-quorum')
    ).map((v) => ({
      moduleCode: 'M5.23',
      citation: v.citation,
      status: v.status,
      effectiveFrom: v.effectiveFrom,
    })),
    thresholds: { securityHolders: 1000 },
    exemptions: ['Companies with ≤ 1,000 total shareholders, debenture-holders, deposit-holders & other security holders throughout the FY'],
    minMembers: 2,
    minMeetingsPerYear: null,
    maxGapDays: null,
  },
  {
    id: 'csr_committee',
    name: 'Corporate Social Responsibility (CSR) Committee',
    shortName: 'CSR Committee',
    layer: 'companies_act',
    governingSection: 'Sec. 135(1), 135(3), 135(9) + CSR Rules, 2014',
    applicability:
      'Every company (public OR private) having net worth ≥ ₹500 Cr, OR turnover ≥ ₹1,000 Cr, OR net profit ≥ ₹5 Cr during the immediately preceding financial year. Exemption u/s 135(9): if annual CSR obligation u/s 135(5) ≤ ₹50 lakh, NO committee is required — the Board discharges its functions.',
    composition:
      '3 or more directors, at least 1 independent director. Proviso: unlisted public or private companies not required to appoint an ID u/s 149(4) may have ≥ 2 directors; a private company with only 2 directors may constitute a 2-member CSR Committee.',
    quorumRule:
      'Companies Act silent on committee quorum. SS-1 default requires all members if Board has not specified a quorum.',
    frequencyRule:
      'Companies Act silent on meeting frequency. Follow Board Terms of Reference.',
    chairpersonRule: 'No statutory restriction on Chairperson beyond being a member director.',
    lodrOverlay: null,
    applicableToPrivate: true,
    applicableToListed: true,
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    sourceModuleRefs: SEC135_CSR_VERIFICATION.map((v) => ({
      moduleCode: 'M5.24',
      citation: v.citation,
      status: v.status,
      effectiveFrom: v.effectiveFrom,
    })),
    thresholds: {
      netWorthCr: 500,
      turnoverCr: 1000,
      netProfitCr: 5,
      csrObligationExemptLakhs: 50,
    },
    exemptions: ['Annual CSR obligation ≤ ₹50 lakh u/s 135(9) (w.e.f. 2021-01-22) — Board directly discharges CSR functions'],
    minMembers: 3,
    minMeetingsPerYear: null,
    maxGapDays: null,
  },

  // =========================================================================
  // 2. SEBI (LODR) REGULATIONS, 2015 OVERLAY — LISTED ENTITIES ONLY
  // =========================================================================
  {
    id: 'audit_committee_lodr',
    name: 'Audit Committee (SEBI LODR Overlay)',
    shortName: 'Audit Committee (LODR)',
    layer: 'sebi_lodr',
    governingSection: 'SEBI (LODR) Reg. 18 (listed entities only)',
    applicability: 'Listed entities only (overlays Sec. 177 + Rule 6).',
    composition:
      'Minimum 3 directors as members; at least 2/3rds of members shall be Independent Directors (all financially literate; ≥ 1 with accounting/related financial management expertise).',
    quorumRule:
      'Higher of 2 members OR 1/3rd of members of the Audit Committee, with at least 2 Independent Directors present (Reg. 18(2)(b)).',
    frequencyRule:
      'At least 4 meetings in a year, with a gap of not more than 120 days between two consecutive meetings (Reg. 18(2)(a)).',
    chairpersonRule: 'Chairperson shall be an Independent Director and shall be present at AGM.',
    lodrOverlay: 'Primary listed overlay over Companies Act Sec. 177.',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2015-12-01',
    status: 'VERIFIED',
    sourceModuleRefs: SEC177_AC_VERIFICATION.filter((v) => v.id === 'v-sec177-freq-120').map((v) => ({
      moduleCode: 'M5.22',
      citation: v.citation,
      status: v.status,
      effectiveFrom: v.effectiveFrom,
    })),
    minMembers: 3,
    minMeetingsPerYear: 4,
    maxGapDays: 120,
  },
  {
    id: 'nrc_lodr',
    name: 'Nomination & Remuneration Committee (SEBI LODR Overlay)',
    shortName: 'NRC (LODR)',
    layer: 'sebi_lodr',
    governingSection: 'SEBI (LODR) Reg. 19 (listed entities only)',
    applicability: 'Listed entities only (overlays Sec. 178(1)–(4)).',
    composition:
      'Minimum 3 directors; all non-executive directors; at least 2/3rds of members shall be Independent Directors (amendment w.e.f. 2022-01-01).',
    quorumRule:
      'Higher of 2 members OR 1/3rd of members, including at least 1 Independent Director (Reg. 19(2A)).',
    frequencyRule: 'At least 1 meeting in a financial year (Reg. 19(3A)).',
    chairpersonRule:
      'Chairperson shall be an Independent Director. Company Chairperson may be a member but SHALL NOT chair the NRC.',
    lodrOverlay: 'Primary listed overlay over Companies Act Sec. 178(1)–(4).',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2015-12-01',
    status: 'VERIFIED',
    minMembers: 3,
    minMeetingsPerYear: 1,
    maxGapDays: null,
  },
  {
    id: 'src_lodr',
    name: 'Stakeholders Relationship Committee (SEBI LODR Overlay)',
    shortName: 'SRC (LODR)',
    layer: 'sebi_lodr',
    governingSection: 'SEBI (LODR) Reg. 20 (listed entities only)',
    applicability: 'Listed entities only (overlays Sec. 178(5)–(7)).',
    composition: 'Minimum 3 directors, including at least 1 Independent Director (Reg. 20(2A)).',
    quorumRule:
      'LODR Reg. 20 does NOT prescribe a specific SRC quorum — verify whether Board ToR / SS-1 all-members default applies.',
    frequencyRule: 'At least 1 meeting in a financial year (Reg. 20(3A)).',
    chairpersonRule: 'Chairperson shall be a Non-Executive Director (Reg. 20(2)).',
    lodrOverlay: 'Primary listed overlay over Companies Act Sec. 178(5)–(7).',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2015-12-01',
    status: 'VERIFY',
    verificationNote:
      'LODR Reg. 20 does not prescribe an explicit numeric SRC quorum — SS-1 / Board ToR default requires verification.',
    minMembers: 3,
    minMeetingsPerYear: 1,
    maxGapDays: null,
  },
  {
    id: 'rmc_lodr',
    name: 'Risk Management Committee',
    shortName: 'Risk Mgmt Committee',
    layer: 'sebi_lodr',
    governingSection: 'SEBI (LODR) Reg. 21 (NOT a Companies Act committee)',
    applicability:
      'Top 1,000 listed entities determined on the basis of market capitalisation, AND high value debt listed entities (HVDLEs). Not mandated by the Companies Act, 2013.',
    composition:
      'Minimum 3 members; majority of members shall consist of Board members; at least 1 Independent Director.',
    quorumRule:
      'Higher of 2 members OR 1/3rd of members, including at least 1 member of the Board of Directors (Reg. 21(3B)).',
    frequencyRule:
      'At least 2 meetings in a year, with a gap of not more than 180 days between two consecutive meetings (Reg. 21(3A) & (3C)).',
    chairpersonRule:
      'Chairperson shall be a member of the Board of Directors; senior executives may be members of the committee.',
    lodrOverlay: 'Pure SEBI (LODR) committee — no Companies Act counterpart.',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2015-12-01',
    status: 'VERIFIED',
    minMembers: 3,
    minMeetingsPerYear: 2,
    maxGapDays: 180,
  },

  // =========================================================================
  // 3. SCHEDULE IV — INDEPENDENT DIRECTORS' SEPARATE MEETING
  // =========================================================================
  {
    id: 'id_separate_meeting',
    name: "Independent Directors' Separate Meeting",
    shortName: 'ID Separate Meeting',
    layer: 'schedule_iv',
    governingSection: 'Companies Act, 2013 — Schedule IV, Clause VII',
    applicability:
      'All companies that have appointed Independent Directors (listed public companies and prescribed public companies under Sec. 149(4)). Not applicable to private companies.',
    composition:
      'Independent Directors ONLY — held WITHOUT the attendance of non-independent directors and members of management.',
    quorumRule:
      'No separate numeric quorum prescribed in Schedule IV; all Independent Directors shall strive to be present.',
    frequencyRule: 'At least 1 separate meeting in a financial year.',
    chairpersonRule: 'Chaired by one of the Independent Directors (no non-ID or management allowed).',
    lodrOverlay: 'Also mirrored in SEBI (LODR) Reg. 25(3)–(4) for listed entities.',
    applicableToPrivate: false,
    applicableToListed: true,
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    minMembers: 1,
    minMeetingsPerYear: 1,
    maxGapDays: null,
  },
];

export const COMMITTEE_CATALOGUE_BY_ID: Record<CommitteeTypeId, CommitteeType> =
  COMMITTEE_CATALOGUE.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<CommitteeTypeId, CommitteeType>);

export interface ApplicabilityCheckResult {
  committeeTypeId: CommitteeTypeId;
  applicable: boolean;
  reasons: string[];
  whatWouldMakeItApplicable: string[];
  securityHolderCount: number;
  isListed: boolean;
  entityType: 'Pvt' | 'Public';
}

/**
 * Evaluates whether a catalogue committee applies to the live company ledger.
 * Cross-checks debentures length & shareholdings for SRC >1,000 security holder threshold.
 */
export function evaluateCommitteeApplicability(
  committeeTypeId: CommitteeTypeId,
  ledger: CompanyLedger
): ApplicabilityCheckResult {
  const entry = COMMITTEE_CATALOGUE_BY_ID[committeeTypeId];
  const entityType = ledger.identity.type;
  const isListed = Boolean(ledger.identity.listed);
  const paidUpCr = ledger.constitution.paidUpCapital / 1e7;
  const turnoverCr = ledger.financials.pnl.revenue / 1e7;
  const borrowingsCr =
    ((ledger.registers.chargeRecords?.reduce((sum, c) => sum + (c.amount || 0), 0) ?? 0) +
      (ledger.capital.debentures?.reduce((sum, d) => sum + (d.amount || 0), 0) ?? 0) +
      (ledger.registers.deposits?.reduce((sum, d) => sum + (d.amount || 0), 0) ?? 0)) /
    1e7;
  const netWorthCr = ledger.financials.balanceSheet.netWorth / 1e7;
  const netProfitCr = ledger.financials.pnl.netProfit / 1e7;

  // Approximate security holders = distinct shareholders + debenture records + deposit records
  const securityHolderCount =
    (ledger.capital.capTable?.length ?? 0) +
    (ledger.capital.debentures?.length ?? 0) +
    (ledger.registers.deposits?.length ?? 0);

  const reasons: string[] = [];
  const whatWouldMakeItApplicable: string[] = [];

  if (entry.layer === 'sebi_lodr') {
    if (!isListed) {
      reasons.push(
        `${ledger.identity.name} is an unlisted ${entityType === 'Pvt' ? 'private' : 'public'} company — SEBI (LODR) applies only to listed entities.`
      );
      whatWouldMakeItApplicable.push(
        'Convert to a public company and list equity shares (or specified debt securities) on a recognised stock exchange.',
        committeeTypeId === 'rmc_lodr'
          ? 'Rank in top 1,000 listed entities by market capitalisation or qualify as a high value debt listed entity (HVDLE).'
          : 'Comply with the respective LODR frequency, composition, and quorum overlays once listed.'
      );
      return { committeeTypeId, applicable: false, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
    }
    reasons.push(`Entity is listed — ${entry.governingSection} applies.`);
    return { committeeTypeId, applicable: true, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
  }

  if (committeeTypeId === 'audit_committee' || committeeTypeId === 'nrc') {
    if (entityType === 'Pvt') {
      reasons.push(
        `${ledger.identity.name} is a Private Company — ${entry.shortName} under Rule 6 applies only to listed public and prescribed public companies.`
      );
      whatWouldMakeItApplicable.push(
        'Convert into a Public Company (Sec. 18), AND either:',
        'Get listed on a recognised stock exchange, OR',
        'Reach paid-up share capital ≥ ₹10 Cr, turnover ≥ ₹100 Cr, or outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr.'
      );
      return { committeeTypeId, applicable: false, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
    }
    const metPaidUp = paidUpCr >= 10;
    const metTurnover = turnoverCr >= 100;
    const metBorrowings = borrowingsCr >= 50;
    const applicable = isListed || metPaidUp || metTurnover || metBorrowings;
    if (applicable) {
      if (isListed) reasons.push('Listed public company.');
      if (metPaidUp) reasons.push(`Paid-up capital ₹${paidUpCr.toFixed(2)} Cr ≥ ₹10 Cr.`);
      if (metTurnover) reasons.push(`Turnover ₹${turnoverCr.toFixed(2)} Cr ≥ ₹100 Cr.`);
      if (metBorrowings) reasons.push(`Borrowings/debentures/deposits ₹${borrowingsCr.toFixed(2)} Cr ≥ ₹50 Cr.`);
    } else {
      reasons.push(
        `Public company thresholds not met (Paid-up ₹${paidUpCr.toFixed(2)} Cr < ₹10 Cr; Turnover ₹${turnoverCr.toFixed(2)} Cr < ₹100 Cr; Borrowings ₹${borrowingsCr.toFixed(2)} Cr < ₹50 Cr).`
      );
      whatWouldMakeItApplicable.push(
        'Paid-up share capital ≥ ₹10 Cr, OR turnover ≥ ₹100 Cr, OR outstanding loans/borrowings/debentures/deposits ≥ ₹50 Cr, OR list on a stock exchange.'
      );
    }
    return { committeeTypeId, applicable, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
  }

  if (committeeTypeId === 'src') {
    const applicable = securityHolderCount > 1000;
    if (applicable) {
      reasons.push(
        `Total security holders (${securityHolderCount}) exceed 1,000 (incl. ${ledger.capital.debentures?.length ?? 0} debenture record(s)) — Sec. 178(5) applies to BOTH public and private companies.`
      );
    } else {
      reasons.push(
        `Total security holders (${securityHolderCount}, incl. ${ledger.capital.debentures?.length ?? 0} debenture record(s)) ≤ 1,000.`
      );
      whatWouldMakeItApplicable.push(
        'Cross 1,000 combined shareholders, debenture-holders, deposit-holders, or other security holders at any time during the FY (private companies are NOT exempt).'
      );
    }
    return { committeeTypeId, applicable, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
  }

  if (committeeTypeId === 'csr_committee') {
    const metNW = netWorthCr >= 500;
    const metTO = turnoverCr >= 1000;
    const metNP = netProfitCr >= 5;
    const applicable = metNW || metTO || metNP;
    if (applicable) {
      if (metNW) reasons.push(`Net worth ₹${netWorthCr.toFixed(2)} Cr ≥ ₹500 Cr.`);
      if (metTO) reasons.push(`Turnover ₹${turnoverCr.toFixed(2)} Cr ≥ ₹1,000 Cr.`);
      if (metNP) reasons.push(`Net profit ₹${netProfitCr.toFixed(2)} Cr ≥ ₹5 Cr.`);
      reasons.push('Note Sec. 135(9): if annual CSR obligation ≤ ₹50 lakh, no committee is required (Board discharges CSR).');
    } else {
      reasons.push(
        `CSR thresholds not met (NW ₹${netWorthCr.toFixed(2)} Cr < ₹500 Cr; TO ₹${turnoverCr.toFixed(2)} Cr < ₹1,000 Cr; NP ₹${netProfitCr.toFixed(2)} Cr < ₹5 Cr).`
      );
      whatWouldMakeItApplicable.push(
        'Net worth ≥ ₹500 Cr, OR turnover ≥ ₹1,000 Cr, OR net profit ≥ ₹5 Cr in the immediately preceding FY (AND annual CSR obligation > ₹50 lakh for committee constitution u/s 135(9)).'
      );
    }
    return { committeeTypeId, applicable, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
  }

  // id_separate_meeting
  const hasIDs = ledger.directors.some((d) => d.appointmentType === 'Independent' && d.status === 'Active');
  if (entityType === 'Pvt' && !hasIDs) {
    reasons.push('Private company without Independent Directors — Schedule IV separate meeting not applicable.');
    whatWouldMakeItApplicable.push('Convert to a public company meeting Sec. 149(4) / Rule 4 thresholds or list equity shares.');
    return { committeeTypeId, applicable: false, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
  }
  reasons.push('Company has Independent Directors — at least 1 separate meeting per FY required under Schedule IV Clause VII.');
  return { committeeTypeId, applicable: hasIDs, reasons, whatWouldMakeItApplicable, securityHolderCount, isListed, entityType };
}
