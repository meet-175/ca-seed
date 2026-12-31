import type {
  CompanyLedger,
  ComplianceSummary,
  LedgerMutation,
} from '../../types/corp/companyLedger';
import { CORP_LEDGER_SCHEMA_VERSION, createSeedLedger } from '../../data/corp/ledgerSeed';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';
import { diffDaysIso } from './DeadlineEngine';
import {
  sanitizeDummyCin,
  sanitizeDummyDin,
  sanitizeDummyPan,
  sanitizeDummySrn,
  sanitizeLegacyTextTokens,
} from '../../utils/dummyIdSanitizer';

const STORAGE_KEY = 'corp_affairs_company_ledger_v1';

export function applyLedgerMutation(
  ledger: CompanyLedger,
  mutation: LedgerMutation
): CompanyLedger {
  const partial = mutation.patch(ledger);
  const nowIso = new Date().toISOString();
  const nextEvent = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: nowIso,
    actorRole: mutation.actorRole,
    assignmentId: mutation.assignmentId,
    action: mutation.action,
    detail: mutation.detail,
  };

  return {
    ...ledger,
    ...partial,
    schemaVersion: CORP_LEDGER_SCHEMA_VERSION,
    eventLog: [nextEvent, ...(partial.eventLog ?? ledger.eventLog)],
  };
}

export function migrateLedgerIfNeeded(raw: unknown): CompanyLedger {
  if (!raw || typeof raw !== 'object') {
    return createSeedLedger();
  }
  const candidate = raw as Partial<CompanyLedger>;
  if (
    (candidate.schemaVersion === CORP_LEDGER_SCHEMA_VERSION ||
      candidate.schemaVersion === 2 ||
      candidate.schemaVersion === 1) &&
    candidate.identity &&
    candidate.constitution &&
    candidate.capital &&
    Array.isArray(candidate.directors) &&
    Array.isArray(candidate.filings) &&
    Array.isArray(candidate.complianceFlags)
  ) {
    const seed = createSeedLedger();
    const migratedIdentity = {
      ...seed.identity,
      ...candidate.identity,
      cin: sanitizeDummyCin(candidate.identity.cin),
      conversionRef: candidate.identity.conversionRef
        ? sanitizeLegacyTextTokens(candidate.identity.conversionRef)
        : candidate.identity.conversionRef,
    };
    const migratedDirectors = candidate.directors.map((d) => ({
      ...d,
      din: sanitizeDummyDin(d.din),
    }));
    const migratedKmp = (Array.isArray(candidate.kmp) ? candidate.kmp : seed.kmp).map((k) => ({
      ...k,
      identifier: sanitizeDummyPan(k.identifier),
    }));
    const migratedFilings = candidate.filings.map((f) => ({
      ...f,
      srn: f.srn ? sanitizeDummySrn(f.srn) : f.srn,
      notes: f.notes ? sanitizeLegacyTextTokens(f.notes) : f.notes,
    }));
    const migratedFlags = candidate.complianceFlags.map((fl) => ({
      ...fl,
      title: fl.title ? sanitizeLegacyTextTokens(fl.title) : fl.title,
    }));
    const migratedEvents = (Array.isArray(candidate.eventLog) ? candidate.eventLog : seed.eventLog).map(
      (ev) => ({
        ...ev,
        action: ev.action ? sanitizeLegacyTextTokens(ev.action) : ev.action,
        detail: ev.detail ? sanitizeLegacyTextTokens(ev.detail) : ev.detail,
      })
    );
    return {
      ...seed,
      ...candidate,
      schemaVersion: CORP_LEDGER_SCHEMA_VERSION,
      difficultyRating: CORP_DIFFICULTY_PROFILE.rating,
      identity: migratedIdentity,
      directors: migratedDirectors,
      filings: migratedFilings,
      complianceFlags: migratedFlags,
      capital: {
        ...seed.capital,
        ...candidate.capital,
        debentures: Array.isArray(candidate.capital.debentures)
          ? candidate.capital.debentures
          : [],
      },
      registers: {
        ...seed.registers,
        ...(candidate.registers ?? {}),
        chargeRecords: Array.isArray(candidate.registers?.chargeRecords)
          ? candidate.registers.chargeRecords
          : [],
        deposits: Array.isArray(candidate.registers?.deposits)
          ? candidate.registers.deposits
          : [],
      },
      lifecycleCompletedRoles: Array.isArray(candidate.lifecycleCompletedRoles)
        ? candidate.lifecycleCompletedRoles
        : [],
      roleHistory: Array.isArray(candidate.roleHistory) ? candidate.roleHistory : [],
      eventLog: migratedEvents,
      meetings: Array.isArray(candidate.meetings) ? candidate.meetings : [],
      kmp: migratedKmp,
      priorRejectedNames: Array.isArray(candidate.priorRejectedNames)
        ? candidate.priorRejectedNames
        : seed.priorRejectedNames,
      trademarkWatchlist: Array.isArray(candidate.trademarkWatchlist)
        ? candidate.trademarkWatchlist
        : seed.trademarkWatchlist,
    };
  }

  // Fallback migration: preserve identity/history if recognizable, otherwise reset cleanly
  const seed = createSeedLedger();
  if (candidate.identity?.name) {
    return {
      ...seed,
      difficultyRating: CORP_DIFFICULTY_PROFILE.rating,
      identity: { ...seed.identity, ...candidate.identity },
      eventLog: [
        {
          id: `evt-mig-${Date.now()}`,
          timestamp: new Date().toISOString(),
          actorRole: 'SYSTEM',
          action: 'Ledger Schema Migrated',
          detail: `Migrated stored ledger to schema v${CORP_LEDGER_SCHEMA_VERSION} (difficulty ${CORP_DIFFICULTY_PROFILE.rating}/10).`,
        },
        ...(Array.isArray(candidate.eventLog) ? candidate.eventLog : []),
      ],
    };
  }
  return seed;
}

export function saveLedger(ledger: CompanyLedger): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ledger));
    return true;
  } catch {
    return false;
  }
}

export function loadLedger(): CompanyLedger {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedLedger();
    return migrateLedgerIfNeeded(JSON.parse(raw));
  } catch {
    return createSeedLedger();
  }
}

export function resetLedger(): CompanyLedger {
  const fresh = createSeedLedger();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // ignore storage quota errors
  }
  return fresh;
}

export function getComplianceSummary(ledger: CompanyLedger): ComplianceSummary {
  const refDate = ledger.referenceDate;

  const overdueFilings = ledger.filings.filter((f) => {
    if (f.status === 'filed' || f.status === 'not_applicable') return false;
    if (f.status === 'overdue') return true;
    return diffDaysIso(refDate, f.dueDate) < 0;
  });

  const pendingFilings = ledger.filings.filter(
    (f) => f.status === 'pending' && !overdueFilings.some((o) => o.id === f.id)
  );

  const filedFilings = ledger.filings.filter((f) => f.status === 'filed');

  const openFlags = ledger.complianceFlags.filter((fl) => !fl.resolved);
  const criticalFlags = openFlags.filter(
    (fl) => fl.severity === 'critical' || fl.overdueDays > 0
  );

  const upcomingDeadlines: ComplianceSummary['upcomingDeadlines'] = [];

  for (const f of [...overdueFilings, ...pendingFilings]) {
    upcomingDeadlines.push({
      id: `dl-fil-${f.id}`,
      label: `${f.form} — ${f.purpose}`,
      dueDate: f.dueDate,
      daysRemaining: diffDaysIso(refDate, f.dueDate),
      kind: 'filing',
    });
  }

  for (const m of ledger.meetings) {
    if (m.status !== 'Concluded' && m.dueDate) {
      upcomingDeadlines.push({
        id: `dl-mtg-${m.id}`,
        label: `${m.type} (${m.status})`,
        dueDate: m.dueDate,
        daysRemaining: diffDaysIso(refDate, m.dueDate),
        kind: 'meeting',
      });
    }
  }

  if (ledger.identity.nameReservationExpiry && ledger.identity.status !== 'Active') {
    upcomingDeadlines.push({
      id: 'dl-name-res',
      label: `Name Reservation Expiry (${ledger.identity.reservedName ?? 'Proposed'})`,
      dueDate: ledger.identity.nameReservationExpiry,
      daysRemaining: diffDaysIso(refDate, ledger.identity.nameReservationExpiry),
      kind: 'reservation',
    });
  }

  upcomingDeadlines.sort((a, b) => a.daysRemaining - b.daysRemaining);

  const totalPenaltyExposure = ledger.filings.reduce((sum, f) => sum + (f.penalty || 0), 0);
  const activeDirectorsCount = ledger.directors.filter((d) => d.status === 'Active').length;
  const disqualifiedDirectorsCount = ledger.directors.filter(
    (d) => d.status === 'Disqualified' || d.status === 'Removed'
  ).length;

  return {
    overdueFilings,
    pendingFilings,
    filedFilings,
    openFlags,
    criticalFlags,
    upcomingDeadlines,
    totalPenaltyExposure,
    activeDirectorsCount,
    disqualifiedDirectorsCount,
  };
}
