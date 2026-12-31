import { MISTAKE_TRACKER_STORAGE_KEY } from './cloudSync';
import {
  getClauseResults,
  getFirmCareerState,
  getSa330Result,
  listFilingAttempts,
  listSavedGames,
} from './saveManager';
import { loadLedger } from '../components/corp-engine/ledgerStorage';

export type MistakeSubject = 'audit' | 'law' | 'fm';

export interface MistakeEntry {
  id: string;
  subject: MistakeSubject;
  topicTag: string;
  title: string;
  detail: string;
  source: 'auto' | 'manual';
  severity: 'high' | 'medium' | 'low';
  recordedAtIso: string;
  reviewed: boolean;
}

export interface WeakTopicStat {
  subject: MistakeSubject;
  topicTag: string;
  missCount: number;
  activeMissCount: number;
  masteryPct: number;
  lastSeenIso: string;
}

interface PersistedMistakeStore {
  schemaVersion: 1;
  manualEntries: MistakeEntry[];
  reviewedAutoIds: string[];
  updatedAtIso: string;
}

const MAX_MANUAL_ENTRIES = 120;
const MAX_REVIEWED_IDS = 300;

function loadStore(): PersistedMistakeStore {
  try {
    const raw = localStorage.getItem(MISTAKE_TRACKER_STORAGE_KEY);
    if (!raw) {
      return {
        schemaVersion: 1,
        manualEntries: [],
        reviewedAutoIds: [],
        updatedAtIso: new Date().toISOString(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedMistakeStore>;
    return {
      schemaVersion: 1,
      manualEntries: Array.isArray(parsed.manualEntries)
        ? parsed.manualEntries.slice(0, MAX_MANUAL_ENTRIES)
        : [],
      reviewedAutoIds: Array.isArray(parsed.reviewedAutoIds)
        ? parsed.reviewedAutoIds.slice(0, MAX_REVIEWED_IDS)
        : [],
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : new Date().toISOString(),
    };
  } catch {
    return {
      schemaVersion: 1,
      manualEntries: [],
      reviewedAutoIds: [],
      updatedAtIso: new Date().toISOString(),
    };
  }
}

function saveStore(store: PersistedMistakeStore): void {
  try {
    localStorage.setItem(
      MISTAKE_TRACKER_STORAGE_KEY,
      JSON.stringify({
        ...store,
        manualEntries: store.manualEntries.slice(0, MAX_MANUAL_ENTRIES),
        reviewedAutoIds: store.reviewedAutoIds.slice(0, MAX_REVIEWED_IDS),
        updatedAtIso: new Date().toISOString(),
      })
    );
  } catch {
    // ignore storage quota errors
  }
}

function inferSaTopic(rawId: string, fallback = 'SA Standards'): string {
  const upper = rawId.toUpperCase();
  const saMatch = upper.match(/SA[-_ ]?(\d{3})/);
  if (saMatch) return `SA ${saMatch[1]}`;
  if (upper.includes('SQC')) return 'SQC 1';
  if (upper.includes('CARO')) return 'CARO 2020';
  if (upper.includes('ETHIC')) return 'Code of Ethics';
  if (upper.includes('COMPAN')) return 'Company Audit';
  if (upper.includes('SRE')) return 'SRE Review';
  if (upper.includes('SAE')) return 'SAE Assurance';
  if (upper.includes('SRS')) return 'SRS Services';
  return fallback;
}

/**
 * Derive real, actionable mistakes directly from the student's actual progress
 * across Audit & Ethics, Corporate Laws & Filing Desk, and FM Investor's Desk.
 */
function mineAutoMistakes(reviewedSet: Set<string>): MistakeEntry[] {
  const out: MistakeEntry[] = [];

  // 1. Audit & Ethics — Saved working paper games
  try {
    for (const slot of listSavedGames()) {
      const score = slot.state.compliance ?? slot.compliance ?? 100;
      const flags = slot.state.redPenTotal ?? slot.redPenTotal ?? 0;
      if (flags > 0 || score < 85) {
        const id = `auto-audit-save-${slot.id}`;
        out.push({
          id,
          subject: 'audit',
          topicTag: inferSaTopic(slot.gameId, 'SA 200–706 Desk'),
          title: `${slot.slotName} (${Math.round(score)}% compliance)`,
          detail:
            flags > 0
              ? `${flags} red-pen objection(s) raised across working papers. Revisit SA clauses and distractors before signing off.`
              : `Compliance score dipped below 85% target. Review open working papers for missed evidence.`,
          source: 'auto',
          severity: score < 60 || flags >= 3 ? 'high' : 'medium',
          recordedAtIso: slot.savedAt || new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
    }
  } catch {
    // ignore malformed saves
  }

  // 2. Audit & Ethics — Specialized SA client attempts (< 85%)
  try {
    const career = getFirmCareerState();
    for (const [clientId, result] of Object.entries(career.completedClients ?? {})) {
      const pct =
        result.maxScore > 0 ? Math.round((result.score / result.maxScore) * 100) : 100;
      if (pct < 85 || !result.passed || result.redPenTriggered) {
        const id = `auto-audit-client-${clientId}`;
        out.push({
          id,
          subject: 'audit',
          topicTag: inferSaTopic(clientId, result.auditType || 'SA Lab'),
          title: `${result.clientName || clientId} — ${pct}%`,
          detail:
            result.rippleDetail ||
            result.rippleHeadline ||
            `Scored ${result.score}/${result.maxScore}. Re-run this lab to strengthen recall on missed SA assertions.`,
          source: 'auto',
          severity: pct < 60 || result.redPenTriggered ? 'high' : 'medium',
          recordedAtIso: result.completedAt || new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
    }
  } catch {
    // ignore
  }

  // 3. Audit & Ethics — Clause Checkers (CARO, Ethics, Company Audit)
  try {
    const clauses = getClauseResults();
    for (const [category, res] of Object.entries(clauses)) {
      if (!res) continue;
      const pct = res.maxScore > 0 ? Math.round((res.score / res.maxScore) * 100) : 100;
      if (pct < 85) {
        const id = `auto-clause-${category}`;
        const label =
          category === 'caro'
            ? 'CARO 2020'
            : category === 'ethics'
              ? 'Code of Ethics'
              : 'Company Audit';
        out.push({
          id,
          subject: 'audit',
          topicTag: label,
          title: `${label} Clause Checker — ${pct}%`,
          detail: `Scored ${res.score}/${res.maxScore} across ${res.casesCompleted} tested case(s). Revisit missed statutory clauses.`,
          source: 'auto',
          severity: pct < 65 ? 'high' : 'medium',
          recordedAtIso: res.completedAt || new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
    }
  } catch {
    // ignore
  }

  // 4. Audit & Ethics — SA 330 Control Room
  try {
    const sa330 = getSa330Result();
    if (sa330 && sa330.score < 85) {
      const id = 'auto-sa330-control-room';
      out.push({
        id,
        subject: 'audit',
        topicTag: 'SA 330',
        title: `SA 330 Control Room — ${Math.round(sa330.score)}%`,
        detail: `Risk-response token allocation missed optimal coverage. Re-check High-RMM accounts before closing.`,
        source: 'auto',
        severity: sa330.score < 60 ? 'high' : 'medium',
        recordedAtIso: sa330.completedAt || new Date().toISOString(),
        reviewed: reviewedSet.has(id),
      });
    }
  } catch {
    // ignore
  }

  // 5. Corporate Laws — Overdue filings, penalties, and open compliance flags
  try {
    const ledger = loadLedger();
    for (const fl of ledger.complianceFlags ?? []) {
      if (fl.resolved) continue;
      const id = `auto-corp-flag-${fl.id}`;
      out.push({
        id,
        subject: 'law',
        topicTag: fl.linkedAssignment || 'Companies Act 2013',
        title: fl.title || `Open Compliance Breach (${fl.type ?? 'ROC'})`,
        detail:
          fl.detail ||
          (fl.overdueDays > 0
            ? `${fl.overdueDays} day(s) overdue. Resolve statutory default and check late-fee/penalty exposure.`
            : 'Unresolved statutory compliance flag on the company ledger.'),
        source: 'auto',
        severity: fl.severity === 'critical' || fl.overdueDays > 0 ? 'high' : 'medium',
        recordedAtIso: fl.createdAt || ledger.referenceDate || new Date().toISOString(),
        reviewed: reviewedSet.has(id),
      });
    }

    for (const f of ledger.filings ?? []) {
      if (f.status === 'overdue' || (f.penalty && f.penalty > 0)) {
        const id = `auto-corp-filing-${f.id}`;
        out.push({
          id,
          subject: 'law',
          topicTag: f.form || 'MCA V3 Form',
          title: `${f.form} — ${f.status === 'overdue' ? 'Overdue' : `₹${f.penalty} penalty`}`,
          detail: f.purpose || 'Check statutory timeline and attachment requirements for this form.',
          source: 'auto',
          severity: f.status === 'overdue' ? 'high' : 'medium',
          recordedAtIso: f.filedDate || f.dueDate || new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
    }
  } catch {
    // ignore
  }

  // 6. Corporate Laws — Filing Desk attempt scores (< 85)
  try {
    for (const att of listFilingAttempts()) {
      const score = Math.round(att.score?.total ?? 100);
      if (score < 85 || att.lateDays > 0 || att.warningsCount > 0) {
        const id = `auto-filing-attempt-${att.formId}`;
        out.push({
          id,
          subject: 'law',
          topicTag: att.formCode || att.formId.toUpperCase(),
          title: `Filing Desk: ${att.formCode} — ${score}/100`,
          detail:
            att.lateDays > 0
              ? `Filed ${att.lateDays} day(s) past due date with ${att.warningsCount} warning(s). Check statutory timeline & attachments.`
              : `Missed field validation, deadline rule, or required attachment (${att.warningsCount} warning(s)). Re-file cleanly to hit 85+.`,
          source: 'auto',
          severity: score < 60 || att.lateDays > 0 ? 'high' : 'medium',
          recordedAtIso: att.filedAt || new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
    }
  } catch {
    // ignore
  }

  // 7. FM Investor's Desk & AFM — Clean Book %, LP Satisfaction, Reputation
  try {
    const rawFm = localStorage.getItem('ca_practice_studio_fm_inter_v1');
    if (rawFm) {
      const fm = JSON.parse(rawFm) as {
        cleanBookPct?: number;
        lpSatisfaction?: number;
        reputation?: number;
        decisions?: Array<{ ticker?: string; action?: string; outcome?: string; returnPct?: number }>;
      };
      if (typeof fm.cleanBookPct === 'number' && fm.cleanBookPct < 85) {
        const id = 'auto-fm-clean-book';
        out.push({
          id,
          subject: 'fm',
          topicTag: 'Filing Reconciliation',
          title: `FM Clean Book % dipped to ${Math.round(fm.cleanBookPct)}%`,
          detail: 'Missed inflated Management Deck/Screener items or raised false discrepancy flags. Reconcile primary filings first.',
          source: 'auto',
          severity: fm.cleanBookPct < 65 ? 'high' : 'medium',
          recordedAtIso: new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
      if (typeof fm.lpSatisfaction === 'number' && fm.lpSatisfaction < 60) {
        const id = 'auto-fm-lp-sat';
        out.push({
          id,
          subject: 'fm',
          topicTag: 'Capital & LP Risk',
          title: `LP Satisfaction at ${Math.round(fm.lpSatisfaction)}/100`,
          detail: 'Low satisfaction risks capital redemption calls. Balance positive Margin of Safety buys with accurate STAY passes.',
          source: 'auto',
          severity: fm.lpSatisfaction < 35 ? 'high' : 'medium',
          recordedAtIso: new Date().toISOString(),
          reviewed: reviewedSet.has(id),
        });
      }
    }
  } catch {
    // ignore
  }

  return out;
}

export function getAllMistakes(): MistakeEntry[] {
  const store = loadStore();
  const reviewedSet = new Set(store.reviewedAutoIds);
  const auto = mineAutoMistakes(reviewedSet);
  const combined = [...store.manualEntries, ...auto];
  combined.sort((a, b) => {
    if (a.reviewed !== b.reviewed) return a.reviewed ? 1 : -1;
    const sevRank = { high: 0, medium: 1, low: 2 };
    if (sevRank[a.severity] !== sevRank[b.severity]) return sevRank[a.severity] - sevRank[b.severity];
    return b.recordedAtIso.localeCompare(a.recordedAtIso);
  });
  return combined;
}

export function getWeakTopics(entries: MistakeEntry[] = getAllMistakes()): WeakTopicStat[] {
  const map = new Map<
    string,
    { subject: MistakeSubject; topicTag: string; total: number; active: number; lastSeenIso: string }
  >();
  for (const e of entries) {
    const key = `${e.subject}::${e.topicTag}`;
    const existing = map.get(key) ?? {
      subject: e.subject,
      topicTag: e.topicTag,
      total: 0,
      active: 0,
      lastSeenIso: e.recordedAtIso,
    };
    existing.total += 1;
    if (!e.reviewed) existing.active += 1;
    if (e.recordedAtIso > existing.lastSeenIso) existing.lastSeenIso = e.recordedAtIso;
    map.set(key, existing);
  }
  return [...map.values()]
    .map((x) => {
      const reviewed = x.total - x.active;
      const masteryPct = x.total === 0 ? 100 : Math.round((reviewed / x.total) * 100);
      return {
        subject: x.subject,
        topicTag: x.topicTag,
        missCount: x.total,
        activeMissCount: x.active,
        masteryPct,
        lastSeenIso: x.lastSeenIso,
      };
    })
    .sort((a, b) => {
      if (a.activeMissCount !== b.activeMissCount) return b.activeMissCount - a.activeMissCount;
      return a.masteryPct - b.masteryPct;
    });
}

export function addManualMistake(input: {
  subject: MistakeSubject;
  topicTag: string;
  title: string;
  detail: string;
  severity?: 'high' | 'medium' | 'low';
}): MistakeEntry {
  const store = loadStore();
  const entry: MistakeEntry = {
    id: `man-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    subject: input.subject,
    topicTag: input.topicTag.trim().slice(0, 40) || 'General',
    title: input.title.trim().slice(0, 120),
    detail: input.detail.trim().slice(0, 400),
    source: 'manual',
    severity: input.severity ?? 'medium',
    recordedAtIso: new Date().toISOString(),
    reviewed: false,
  };
  store.manualEntries = [entry, ...store.manualEntries];
  saveStore(store);
  return entry;
}

export function toggleMistakeReviewed(entry: MistakeEntry): void {
  const store = loadStore();
  if (entry.source === 'manual') {
    store.manualEntries = store.manualEntries.map((m) =>
      m.id === entry.id ? { ...m, reviewed: !m.reviewed } : m
    );
  } else {
    const set = new Set(store.reviewedAutoIds);
    if (set.has(entry.id)) {
      set.delete(entry.id);
    } else {
      set.add(entry.id);
    }
    store.reviewedAutoIds = [...set];
  }
  saveStore(store);
}

export function deleteManualMistake(id: string): void {
  const store = loadStore();
  store.manualEntries = store.manualEntries.filter((m) => m.id !== id);
  saveStore(store);
}
