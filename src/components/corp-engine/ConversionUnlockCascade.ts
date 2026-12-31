import type {
  CompanyLedger,
  CorpRole,
  FilingRecord,
  LedgerMutation,
  MeetingRecord,
  RegisterEntry,
} from '../../types/corp/companyLedger';
import { SEC14_SCENARIO_META } from '../../data/corp/sec14Conversion';
import {
  resolveCommitteeApplicability,
  type CommitteeApplicability,
} from '../../data/corp/committeeApplicabilityResolver';

export const DEPT4_ASSIGNMENT_IDS = [
  'd4-a1-dividend',
  'd4-a2-accounts-audit',
  'd4-a3-directors',
] as const;

export const PA1_SCENARIO_IDS = [
  'pa1-s1-aarav-expansion',
  'pa1-s2-vindhya-public',
  'pa1-s3-investor-cap-mix',
] as const;

export interface CascadeMetricSnapshot {
  isPublic: boolean;
  paidUpCr: number;
  turnoverCr: number;
  borrowingsCr: number;
  activeDirectorsCount: number;
  membersRegisterCount: number;
  listed: boolean;
}

export interface CascadeModuleItem {
  id: string;
  title: string;
  citation: string;
  category: 'unlocked' | 'threshold_gated' | 'locked';
  statusLabel: string;
  detail: string;
  nextThreshold?: string;
  verifyFlag?: string;
}

export interface ConversionUnlockCascadeResult {
  metrics: CascadeMetricSnapshot;
  items: CascadeModuleItem[];
  ac: { unlocked: boolean } & CommitteeApplicability;
  nrc: { unlocked: boolean } & CommitteeApplicability;
  sec139Rotation: { applicable: boolean };
  unlockedCount: number;
  thresholdGatedCount: number;
  verifyCount: number;
}

function addDaysIso(isoDate: string, days: number): string {
  const base = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(base.getTime())) return isoDate;
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

export function isDept4Completed(ledger: CompanyLedger): boolean {
  const passedIds = new Set(
    ledger.roleHistory.filter((r) => r.score.passed).map((r) => r.assignmentId)
  );
  if (passedIds.has('d4-a3-directors')) return true;
  return DEPT4_ASSIGNMENT_IDS.every((id) => passedIds.has(id));
}

export function isPa1Completed(ledger: CompanyLedger): boolean {
  if ((ledger.capital.triage ?? []).some((t) => t.passed)) return true;
  return ledger.roleHistory.some(
    (r) =>
      r.score.passed &&
      PA1_SCENARIO_IDS.includes(r.assignmentId as (typeof PA1_SCENARIO_IDS)[number])
  );
}

export function isConversionTriggerUnlocked(ledger: CompanyLedger): boolean {
  if (ledger.identity.type === 'Public') return true;
  return isDept4Completed(ledger) || isPa1Completed(ledger);
}

export function getConversionTriggerReason(ledger: CompanyLedger): string | null {
  if (ledger.identity.type === 'Public') return 'Converted to Public Company under Sec. 14';
  if (isDept4Completed(ledger)) return 'Department 4 (Directors) completed';
  if (isPa1Completed(ledger)) return 'Chapter III PA1 (Route Triage) completed';
  return null;
}

export function shouldPromptConversionModal(
  assignmentId: string,
  ledger: CompanyLedger
): boolean {
  if (ledger.identity.type === 'Public') return false;
  if (assignmentId === 'd4-a3-directors') return true;
  if (PA1_SCENARIO_IDS.includes(assignmentId as (typeof PA1_SCENARIO_IDS)[number])) {
    return true;
  }
  return false;
}

export function computeConvertedCin(cin: string): string {
  if (!cin || cin === 'PENDING-ALLOTMENT') {
    return 'U72900MH2021PLC0DEMO';
  }
  const upper = cin.trim().toUpperCase();
  if (upper.length === 20 && upper.includes('PTC')) {
    return upper.replace('PTC', 'PLC');
  }
  return 'U72900MH2021PLC0DEMO';
}

export function computeDeterministicInc27Srn(eventDate: string, cin: string): string {
  const seed = `${eventDate}|${cin}|INC-27`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  const num = String(1000 + Math.abs(hash)).slice(0, 4);
  return `DEMO${num}`;
}

export function computeBorrowingsRupees(ledger: CompanyLedger): number {
  const chargeSum = (ledger.registers.chargeRecords ?? [])
    .filter((c) => c.status !== 'satisfied')
    .reduce((sum, c) => sum + (Number.isFinite(c.amount) ? c.amount : 0), 0);
  const debentureSum = (ledger.capital.debentures ?? []).reduce(
    (sum, d) => sum + (Number.isFinite(d.amount) ? d.amount : 0),
    0
  );
  const depositSum = (ledger.registers.deposits ?? [])
    .filter((d) => d.status === 'active')
    .reduce((sum, d) => sum + (Number.isFinite(d.amount) ? d.amount : 0), 0);
  return chargeSum + debentureSum + depositSum;
}

export function evaluateConversionUnlockCascade(
  ledger: CompanyLedger
): ConversionUnlockCascadeResult {
  const isPublic = ledger.identity.type === 'Public';
  const listed = Boolean(ledger.identity.listed);
  const paidUpCr = Number((ledger.constitution.paidUpCapital / 1e7).toFixed(2));
  const turnoverCr = Number((ledger.financials.pnl.revenue / 1e7).toFixed(2));
  const borrowingsCr = Number((computeBorrowingsRupees(ledger) / 1e7).toFixed(2));
  const activeDirectorsCount = ledger.directors.filter((d) => d.status === 'Active').length;
  const membersRegisterCount = ledger.registers.members.length;

  const acResolved = resolveCommitteeApplicability('AC', ledger);
  const nrcResolved = resolveCommitteeApplicability('NRC', ledger);
  const meetsRule6 = acResolved.applicable;
  const meetsWomanDirRule = listed || paidUpCr >= 100 || turnoverCr >= 300;
  const meetsRotationRule = listed || paidUpCr >= 10 || borrowingsCr >= 50;

  const formatGap = (gap?: { metric: string; current: number; required: number }) =>
    gap ? `Closest gap — ${gap.metric}: ${gap.current} / ${gap.required}` : undefined;

  const items: CascadeModuleItem[] = [
    {
      id: 'ch3-pa3-pa10',
      title: 'Chapter III · PA3–PA10 Public Capital Routes',
      citation: 'Sec. 23–40',
      category: isPublic ? 'unlocked' : 'locked',
      statusLabel: isPublic ? 'UNLOCKED' : 'LOCKED (Pvt)',
      detail: isPublic
        ? 'Prospectus, deemed prospectus, shelf prospectus, RHP, minimum subscription (Sec. 39), and listing permission (Sec. 40) routes are now unlocked.'
        : 'Public-offer workbenches stay locked while identity.type === "Pvt". Convert under Sec. 14 to unlock.',
    },
    {
      id: 'sec180-board-restrictions',
      title: 'Sec. 180 Restrictions on Board Powers',
      citation: 'Sec. 180(1)',
      category: isPublic ? 'unlocked' : 'locked',
      statusLabel: isPublic ? 'ACTIVE (Mandatory)' : 'EXEMPT (GSR 464(E))',
      detail: isPublic
        ? 'GSR 464(E) exemption ceased on conversion. Special Resolution is mandatory unconditionally for undertaking disposal, borrowing above limits, and director debt remission.'
        : 'Private companies are exempt from Sec. 180 under GSR 464(E) while filing status remains compliant.',
    },
    {
      id: 'sec43-47-capital-voting',
      title: 'Sec. 43 & Sec. 47 Capital / Voting Standards',
      citation: 'Sec. 43 & Sec. 47',
      category: isPublic ? 'unlocked' : 'locked',
      statusLabel: isPublic ? 'ACTIVE (Mandatory)' : 'EXEMPT (GSR 464(E))',
      detail: isPublic
        ? 'Public-company share capital and proportional equity voting rules now apply in full without private Article opt-outs.'
        : 'Private company may modify Sec. 43/47 applicability via Articles under GSR 464(E).',
    },
    {
      id: 'sec3-sec149-minimums',
      title: 'Minimum 7 Members & 3 Directors',
      citation: 'Sec. 3(1)(a) & Sec. 149(1)(a)',
      category: isPublic ? 'unlocked' : 'locked',
      statusLabel: isPublic ? 'ACTIVE (Check Count)' : 'Pvt Floor (2 / 2)',
      detail: isPublic
        ? `Current ledger: ${activeDirectorsCount} active director(s) (need ≥ 3), ${membersRegisterCount} member register entry/entries (need ≥ 7 actual shareholders).`
        : 'Private company minimum is 2 members and 2 directors.',
    },
    {
      id: 'sec177-audit-committee',
      title: 'Sec. 177 Audit Committee (Rule 6)',
      citation: 'Sec. 177 & Rule 6',
      category: acResolved.applicable ? 'unlocked' : 'threshold_gated',
      statusLabel: acResolved.applicable ? 'TRIGGERED' : 'THRESHOLD-GATED',
      detail: acResolved.reason,
      nextThreshold: acResolved.applicable
        ? undefined
        : formatGap(acResolved.thresholdGap) ??
          'Paid-up ≥ ₹10 Cr OR Turnover ≥ ₹100 Cr OR Borrowings ≥ ₹50 Cr',
    },
    {
      id: 'sec178-nrc',
      title: 'Sec. 178 Nomination & Remuneration Committee',
      citation: 'Sec. 178 & Rule 6',
      category: nrcResolved.applicable ? 'unlocked' : 'threshold_gated',
      statusLabel: nrcResolved.applicable ? 'TRIGGERED' : 'THRESHOLD-GATED',
      detail: nrcResolved.reason,
      nextThreshold: nrcResolved.applicable
        ? undefined
        : formatGap(nrcResolved.thresholdGap) ??
          'Paid-up ≥ ₹10 Cr OR Turnover ≥ ₹100 Cr OR Borrowings ≥ ₹50 Cr',
    },
    {
      id: 'sec149-4-id',
      title: 'Sec. 149(4) Independent Directors',
      citation: 'Sec. 149(4) & Rule 4',
      category: isPublic && meetsRule6 ? 'unlocked' : 'threshold_gated',
      statusLabel: isPublic && meetsRule6 ? 'TRIGGERED' : 'BELOW THRESHOLD',
      detail:
        isPublic && meetsRule6
          ? 'Unlisted public company meets Rule 4 threshold — minimum 2 Independent Directors required.'
          : 'Verify exemption/applicability for unlisted public companies below thresholds.',
      nextThreshold:
        isPublic && meetsRule6
          ? undefined
          : formatGap(acResolved.thresholdGap) ??
            'Paid-up ≥ ₹10 Cr OR Turnover ≥ ₹100 Cr OR Borrowings ≥ ₹50 Cr',
      verifyFlag: 'Confirm Sec. 149(4) ID applicability for public company below thresholds',
    },
    {
      id: 'sec149-1-woman',
      title: 'Sec. 149(1) Woman Director',
      citation: 'Sec. 149(1) & Rule 3',
      category: isPublic && meetsWomanDirRule ? 'unlocked' : 'threshold_gated',
      statusLabel: isPublic && meetsWomanDirRule ? 'TRIGGERED' : 'BELOW THRESHOLD',
      detail:
        isPublic && meetsWomanDirRule
          ? 'Meets Rule 3 threshold — at least one woman director is mandatory.'
          : 'Not triggered until listed or paid-up ≥ ₹100 Cr / turnover ≥ ₹300 Cr.',
      nextThreshold: 'Paid-up ≥ ₹100 Cr OR Turnover ≥ ₹300 Cr (or Listed)',
      verifyFlag: 'Confirm Sec. 149(1) woman director threshold applicability',
    },
    {
      id: 'sec139-2-rotation',
      title: 'Sec. 139(2) Auditor Rotation',
      citation: 'Sec. 139(2) & Rule 5',
      category: isPublic && meetsRotationRule ? 'unlocked' : 'threshold_gated',
      statusLabel: isPublic && meetsRotationRule ? 'TRIGGERED' : 'BELOW THRESHOLD',
      detail:
        isPublic && meetsRotationRule
          ? 'Meets Rule 5 threshold — statutory auditor rotation terms (5 yr individual / 10 yr firm) apply.'
          : 'Check once paid-up capital reaches ₹10 Cr or public borrowings reach ₹50 Cr.',
      nextThreshold: 'Paid-up ≥ ₹10 Cr OR Borrowings ≥ ₹50 Cr',
      verifyFlag: 'Confirm Sec. 139(2) auditor rotation paid-up ≥ ₹10 Cr threshold',
    },
    {
      id: 'sec165-check',
      title: 'Sec. 165 Directorships & Statutory Meeting Check',
      citation: 'Sec. 165',
      category: isPublic ? 'unlocked' : 'locked',
      statusLabel: isPublic ? 'CHECK REQUIRED' : 'LOCKED (Pvt)',
      detail:
        'Each director’s 10-public-company cap applies immediately. Legacy statutory meeting retroactive date (original INC-20A vs conversion date) requires manual verification.',
      verifyFlag: 'Confirm Sec. 165 statutory meeting retroactive applicability',
    },
  ];

  return {
    metrics: {
      isPublic,
      paidUpCr,
      turnoverCr,
      borrowingsCr,
      activeDirectorsCount,
      membersRegisterCount,
      listed,
    },
    items,
    ac: { unlocked: acResolved.applicable, ...acResolved },
    nrc: { unlocked: nrcResolved.applicable, ...nrcResolved },
    sec139Rotation: { applicable: isPublic && meetsRotationRule },
    unlockedCount: items.filter((i) => i.category === 'unlocked').length,
    thresholdGatedCount: items.filter((i) => i.category === 'threshold_gated').length,
    verifyCount: items.filter((i) => Boolean(i.verifyFlag)).length,
  };
}

export function buildSec14ConversionMutations(
  ledger: CompanyLedger,
  params: {
    actorRole: CorpRole;
    eventDate: string;
    decisionScore: number;
    passedCount: number;
  }
): {
  mutations: LedgerMutation[];
  srn: string;
  convertedCin: string;
  dueDate: string;
} {
  const { actorRole, eventDate, decisionScore, passedCount } = params;
  const convertedCin = computeConvertedCin(ledger.identity.cin);
  const srn = computeDeterministicInc27Srn(eventDate, convertedCin);
  const dueDate = addDaysIso(eventDate, 60);
  const mgt14DueDate = addDaysIso(eventDate, 30);
  const conversionRef = 'INC-27:PENDING';
  const removedRestrictions = [
    'Share transfer restriction clause (Sec. 2(68)(i))',
    '200-member limit clause (Sec. 2(68)(ii))',
    'Prohibition on public invitation to subscribe (Sec. 2(68)(iii))',
  ];

  const egmMeeting: MeetingRecord = {
    id: `mtg-sec14-egm-${eventDate}`,
    type: 'EGM',
    date: eventDate,
    noticeDays: 21,
    noticeValid: true,
    agenda: [
      'Consider and approve conversion from Private Limited to Public Limited under Sec. 14(1)',
      'Adopt altered Articles of Association deleting Sec. 2(68) private-company restrictions',
      'Approve alteration of MOA Name Clause to "Aarav Technologies Limited"',
    ],
    quorumMet: true,
    status: 'Concluded',
    scenarioId: SEC14_SCENARIO_META.id,
    resolutions: [
      {
        id: `res-sec14-sr-${eventDate}`,
        title: 'Special Resolution — Conversion to Public Company (Sec. 14(1))',
        type: 'Special',
        declaredType: 'special',
        text: 'RESOLVED THAT pursuant to Sec. 14(1) and Rule 33 of the Companies (Incorporation) Rules, 2014, the company be converted into a Public Limited Company named "Aarav Technologies Limited" and its Articles be altered by deleting all Sec. 2(68) restrictions.',
        status: 'Approved',
        passedDate: eventDate,
        proposedByRole: actorRole,
        valid: true,
      },
    ],
    minutes: `EGM concluded on ${eventDate}. Special Resolution under Sec. 14(1) passed approving conversion to Aarav Technologies Limited (${convertedCin}). INC-27 (60d u/r 33(1)) & MGT-14 (30d u/s 117(3)) queued as due in Filing Desk.`,
  };

  const inc27Filing: FilingRecord = {
    id: `filing-inc27-${eventDate}`,
    form: 'INC-27',
    purpose: 'Conversion of Private Company into Public Company (Sec. 14 / Rule 33(1))',
    eventDate,
    dueDate,
    status: 'due',
    penalty: 0,
    fee: 2000,
    linkedAssignment: SEC14_SCENARIO_META.id,
    relatedModuleId: 'sec14-conversion',
    relatedEventData: {
      srDate: eventDate,
      boardDate: eventDate,
      alteredAOA: true,
      alteredMOA: true,
    },
    dueDateSource: 'RULE',
    attachments: [
      'Certified true copy of Special Resolution (Sec. 14(1))',
      'Minutes of Extraordinary General Meeting',
      'Altered Memorandum & Articles of Association (Sec. 2(68) deleted)',
    ],
    notes:
      'Queued as due from Sec. 14 Conversion Workbench. Complete in MCA Filing Desk to record SRN. Private-to-Public conversion files within 60 days of passing Special Resolution under Rule 33(1), Companies (Incorporation) Rules, 2014 (contrast 15 days post RD order for Public-to-Private under Rule 41).',
  };

  const mgt14Filing: FilingRecord = {
    id: `filing-mgt14-sec14-${eventDate}`,
    form: 'MGT-14',
    purpose: 'Special Resolution for Sec. 14(1) Conversion (Sec. 117(3) — no private-company exemption)',
    eventDate,
    dueDate: mgt14DueDate,
    status: 'due',
    penalty: 0,
    linkedAssignment: SEC14_SCENARIO_META.id,
    relatedModuleId: 'sec14-conversion',
    relatedEventData: {
      srDate: eventDate,
      resolutionType: 'special',
      section: '14(1)',
    },
    dueDateSource: 'ACT',
    attachments: [
      'Certified true copy of Special Resolution (Sec. 14(1))',
      'Explanatory statement under Sec. 102',
    ],
    notes:
      'Special resolutions require MGT-14 within 30 days under Sec. 117(3) — GSR 464(E) exemption applies only to Sec. 179(3) board resolutions, not special resolutions.',
  };

  const regSuffix = `${eventDate} · ${conversionRef}`;
  const memberRegEntry: RegisterEntry = {
    id: `reg-mem-sec14-${eventDate}`,
    label: 'Sec. 14 Conversion — Public Company Status',
    date: eventDate,
    detail: `Entity updated to Aarav Technologies Limited (${convertedCin}). 200-member cap deleted (${regSuffix}). Verify minimum 7 active members under Sec. 3(1)(a).`,
    status: 'Current',
  };
  const directorRegEntry: RegisterEntry = {
    id: `reg-dir-sec14-${eventDate}`,
    label: 'Sec. 14 Conversion — Board Governance Update',
    date: eventDate,
    detail: `Public-company floor (min 3 directors, Sec. 149(1)(a)) and Sec. 165 10-public-seat cap active (${regSuffix}).`,
    status: 'Current',
  };
  const chargeRegEntry: RegisterEntry = {
    id: `reg-chg-sec14-${eventDate}`,
    label: 'Sec. 14 Conversion — Name & CIN Endorsement',
    date: eventDate,
    detail: `Existing charges endorsed with updated public name "Aarav Technologies Limited" and CIN ${convertedCin} (${regSuffix}).`,
    status: 'Current',
  };

  const inc27Flag = {
    id: `flag-inc27-due-${eventDate}`,
    type: 'inc27_not_filed' as const,
    severity: 'high' as const,
    source: 'ROC' as const,
    title: 'INC-27 Conversion Filing Due (Rule 33(1) — 60 days)',
    detail: `File Form INC-27 in the MCA Filing Desk by ${dueDate} (60 days from SR ${eventDate} under Rule 33(1)) to complete conversion.`,
    overdueDays: 0,
    linkedAssignment: SEC14_SCENARIO_META.id,
    resolved: false,
    createdAt: new Date().toISOString(),
  };

  const mutation: LedgerMutation = {
    actorRole,
    assignmentId: SEC14_SCENARIO_META.id,
    action: 'Sec. 14 Conversion Executed — INC-27 & MGT-14 Due',
    detail: `Converted Aarav Technologies Private Limited to Aarav Technologies Limited (${convertedCin}) with ${passedCount}/10 decisions correct (score ${decisionScore}%). INC-27 (due ${dueDate}) and MGT-14 (due ${mgt14DueDate}) queued as due.`,
    patch: (current) => ({
      identity: {
        ...current.identity,
        type: 'Public',
        name: 'Aarav Technologies Limited',
        cin: convertedCin,
        conversionDate: eventDate,
        conversionRef,
      },
      constitution: {
        ...current.constitution,
        moa: {
          ...current.constitution.moa,
          nameClause: 'Aarav Technologies Limited',
        },
        aoa: {
          ...current.constitution.aoa,
          privateCompanyRestrictions: false,
          transferRestrictionClause:
            'Deleted pursuant to Sec. 14(1) Special Resolution (shares freely transferable, Sec. 58).',
          memberLimitClause:
            'Deleted pursuant to Sec. 14(1) Special Resolution (200-member cap removed).',
          publicInvitationBanClause:
            'Deleted pursuant to Sec. 14(1) Special Resolution (public offer routes unlocked).',
          removedPrivateRestrictions: removedRestrictions,
          filedForm: 'INC-27',
        },
      },
      registers: {
        ...current.registers,
        members: [...current.registers.members, memberRegEntry],
        directors: [...current.registers.directors, directorRegEntry],
        charges: [...current.registers.charges, chargeRegEntry],
      },
      meetings: [...current.meetings, egmMeeting],
      filings: [
        ...current.filings.filter(
          (f) => f.id !== inc27Filing.id && f.id !== mgt14Filing.id
        ),
        inc27Filing,
        mgt14Filing,
      ],
      complianceFlags: [
        ...current.complianceFlags.filter((fl) => fl.id !== inc27Flag.id),
        inc27Flag,
      ],
    }),
  };

  return {
    mutations: [mutation],
    srn,
    convertedCin,
    dueDate,
  };
}
