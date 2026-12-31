import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Cloud,
  CloudOff,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import type { CloudSyncState } from '../utils/cloudSync';
import {
  type MistakeEntry,
  type MistakeSubject,
  addManualMistake,
  deleteManualMistake,
  getAllMistakes,
  getWeakTopics,
  toggleMistakeReviewed,
} from '../utils/mistakeTracker';

export interface MistakeReviewModalProps {
  open: boolean;
  onClose: () => void;
  syncState?: CloudSyncState;
  onSyncNow?: () => void;
  onMistakesChanged?: (activeCount: number) => void;
}

type SubjectFilter = 'all' | MistakeSubject;

const SUBJECT_META: Record<
  MistakeSubject,
  { label: string; shortLabel: string; accentClass: string; badgeClass: string }
> = {
  audit: {
    label: 'Audit & Ethics',
    shortLabel: 'Audit',
    accentClass: 'text-amber-600 dark:text-amber-400',
    badgeClass: 'border-amber-300/70 bg-amber-50 text-amber-800',
  },
  law: {
    label: 'Corporate Laws',
    shortLabel: 'Law & MCA',
    accentClass: 'text-teal-700 dark:text-teal-400',
    badgeClass: 'border-teal-300/70 bg-teal-50 text-teal-800',
  },
  fm: {
    label: 'FM & AFM Desk',
    shortLabel: 'FM Desk',
    accentClass: 'text-indigo-700 dark:text-indigo-400',
    badgeClass: 'border-indigo-300/70 bg-indigo-50 text-indigo-800',
  },
};

const SEVERITY_STYLES: Record<MistakeEntry['severity'], { dot: string; label: string }> = {
  high: { dot: 'bg-rose-500', label: 'High Priority' },
  medium: { dot: 'bg-amber-500', label: 'Review' },
  low: { dot: 'bg-slate-400', label: 'Note' },
};

function formatSyncTime(iso: string | null): string {
  if (!iso) return 'Not synced yet';
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return 'Synced';
    return dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Synced';
  }
}

export const MistakeReviewModal: React.FC<MistakeReviewModalProps> = ({
  open,
  onClose,
  syncState,
  onSyncNow,
  onMistakesChanged,
}) => {
  const [filter, setFilter] = useState<SubjectFilter>('all');
  const [hideMastered, setHideMastered] = useState<boolean>(false);
  const [revision, setRevision] = useState<number>(0);

  // Manual logger state
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [formSubject, setFormSubject] = useState<MistakeSubject>('audit');
  const [formTopic, setFormTopic] = useState<string>('');
  const [formTitle, setFormTitle] = useState<string>('');
  const [formDetail, setFormDetail] = useState<string>('');
  const [formSeverity, setFormSeverity] = useState<MistakeEntry['severity']>('medium');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const allMistakes = useMemo(() => {
    void revision;
    return getAllMistakes();
  }, [revision, open]);

  const activeTotal = useMemo(
    () => allMistakes.filter((m) => !m.reviewed).length,
    [allMistakes]
  );

  useEffect(() => {
    onMistakesChanged?.(activeTotal);
  }, [activeTotal, onMistakesChanged]);

  const filteredMistakes = useMemo(() => {
    return allMistakes.filter((entry) => {
      if (filter !== 'all' && entry.subject !== filter) return false;
      if (hideMastered && entry.reviewed) return false;
      return true;
    });
  }, [allMistakes, filter, hideMastered]);

  const weakTopics = useMemo(() => {
    const scope = filter === 'all' ? allMistakes : allMistakes.filter((m) => m.subject === filter);
    return getWeakTopics(scope).slice(0, 6);
  }, [allMistakes, filter]);

  const counts = useMemo(
    () => ({
      all: allMistakes.length,
      audit: allMistakes.filter((m) => m.subject === 'audit').length,
      law: allMistakes.filter((m) => m.subject === 'law').length,
      fm: allMistakes.filter((m) => m.subject === 'fm').length,
      mastered: allMistakes.filter((m) => m.reviewed).length,
    }),
    [allMistakes]
  );

  if (!open) return null;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setFormError('Please enter a short headline for the mistake or concept.');
      return;
    }
    addManualMistake({
      subject: formSubject,
      topicTag: formTopic.trim() || (formSubject === 'audit' ? 'SA Revision' : formSubject === 'law' ? 'Companies Act' : 'FM Concept'),
      title: formTitle.trim(),
      detail: formDetail.trim() || 'Revisit working paper clause and exam adjustment before next attempt.',
      severity: formSeverity,
    });
    setFormTitle('');
    setFormTopic('');
    setFormDetail('');
    setFormError(null);
    setShowAddForm(false);
    setRevision((n) => n + 1);
  };

  const handleToggleReviewed = (entry: MistakeEntry) => {
    toggleMistakeReviewed(entry);
    setRevision((n) => n + 1);
  };

  const handleDeleteManual = (id: string) => {
    deleteManualMistake(id);
    setRevision((n) => n + 1);
  };

  const tabs: Array<{ key: SubjectFilter; label: string; count: number }> = [
    { key: 'all', label: 'All Subjects', count: counts.all },
    { key: 'audit', label: 'Audit & Ethics', count: counts.audit },
    { key: 'law', label: 'Corporate Laws', count: counts.law },
    { key: 'fm', label: 'FM Desk', count: counts.fm },
  ];

  const isSyncing = syncState?.status === 'syncing';
  const isOffline = syncState?.status === 'offline';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mistake Review and Weak-SA Tracker"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="rounded-2xl border shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--hairline)',
          color: 'var(--ink)',
        }}
      >
        {/* Header */}
        <div
          className="surface-glass px-5 sm:px-6 py-4 border-b flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--hairline-subtle)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl border border-amber-500/35 bg-amber-500/12 text-amber-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                className="font-editorial text-lg sm:text-xl font-semibold truncate"
                style={{ color: 'var(--ink)' }}
              >
                Mistake Review &amp; Weak-SA Tracker
              </h2>
              <p
                className="text-xs font-mono tabular-nums"
                style={{ color: 'var(--ink-muted)' }}
              >
                {activeTotal} active item{activeTotal === 1 ? '' : 's'} · {counts.mastered} mastered across all 3 subjects
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="btn-premium-primary inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Log Mistake</span>
              <span className="sm:hidden">Log</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Mistake Review"
              className="min-w-[38px] min-h-[38px] p-2 rounded-lg border flex items-center justify-center transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--hairline)',
                color: 'var(--ink-muted)',
              }}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Controls Bar */}
        <div
          className="px-5 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--hairline-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by subject">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap tabular-nums border ${
                    active ? 'segmented-active border-transparent' : 'segmented-idle border-transparent hover:opacity-90'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none" style={{ color: 'var(--ink-muted)' }}>
            <input
              type="checkbox"
              checked={hideMastered}
              onChange={(e) => setHideMastered(e.target.checked)}
              className="rounded border-slate-400 accent-amber-600 cursor-pointer"
            />
            <span>Hide mastered</span>
          </label>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {/* Manual Log Form */}
          {showAddForm && (
            <form
              onSubmit={handleAddSubmit}
              className="rounded-xl border p-4 space-y-3"
              style={{
                backgroundColor: 'var(--surface-raised, var(--surface))',
                borderColor: 'var(--hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--ink)' }}>
                  Log a Concept or Mistake Note
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-xs hover:underline cursor-pointer"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>Subject</span>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value as MistakeSubject)}
                    className="w-full rounded-lg border px-2.5 py-2 text-xs bg-transparent"
                    style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  >
                    <option value="audit" className="text-slate-900">Audit &amp; Ethics</option>
                    <option value="law" className="text-slate-900">Corporate Laws &amp; MCA</option>
                    <option value="fm" className="text-slate-900">FM &amp; AFM Desk</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>SA / Section Tag</span>
                  <input
                    type="text"
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    placeholder="e.g. SA 505, Sec 139, NPV"
                    maxLength={40}
                    className="w-full rounded-lg border px-2.5 py-2 text-xs bg-transparent"
                    style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>Priority</span>
                  <select
                    value={formSeverity}
                    onChange={(e) => setFormSeverity(e.target.value as MistakeEntry['severity'])}
                    className="w-full rounded-lg border px-2.5 py-2 text-xs bg-transparent"
                    style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                  >
                    <option value="high" className="text-slate-900">High Priority</option>
                    <option value="medium" className="text-slate-900">Review</option>
                    <option value="low" className="text-slate-900">Quick Note</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>Headline</span>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => {
                    setFormTitle(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="What tripped you up?"
                  maxLength={120}
                  className="w-full rounded-lg border px-2.5 py-2 text-xs bg-transparent"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>Revision Note (optional)</span>
                <textarea
                  value={formDetail}
                  onChange={(e) => setFormDetail(e.target.value)}
                  placeholder="Write the right rule, adjustment, or filing deadline to remember..."
                  rows={2}
                  maxLength={400}
                  className="w-full rounded-lg border px-2.5 py-2 text-xs bg-transparent resize-none"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
                />
              </label>

              {formError && (
                <p role="alert" className="text-xs text-rose-600 font-medium">
                  {formError}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="btn-premium-primary px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Save to Mistake Log
                </button>
              </div>
            </form>
          )}

          {/* Weak Topics & Mastery Bars */}
          {weakTopics.length > 0 && (
            <section aria-label="Weak Topics and SA Mastery" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Weak Topics &amp; Mastery Focus
                </h3>
                <span className="text-[11px] font-mono tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  Weakest first
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {weakTopics.map((topic) => {
                  const barColor =
                    topic.masteryPct >= 80
                      ? 'bg-emerald-500'
                      : topic.masteryPct >= 40
                        ? 'bg-amber-500'
                        : 'bg-rose-500';
                  return (
                    <div
                      key={`${topic.subject}::${topic.topicTag}`}
                      className="rounded-xl border p-3 space-y-2"
                      style={{ borderColor: 'var(--hairline-subtle)' }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                            {topic.topicTag}
                          </p>
                          <p className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                            {SUBJECT_META[topic.subject].shortLabel}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono font-semibold tabular-nums shrink-0" style={{ color: 'var(--ink)' }}>
                          {topic.masteryPct}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200/60 dark:bg-slate-700/60 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${barColor}`}
                          style={{ width: `${Math.max(4, topic.masteryPct)}%` }}
                        />
                      </div>
                      <p className="text-[10px] font-mono tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                        {topic.activeMissCount} active · {topic.missCount} logged
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Mistake Entries */}
          <section aria-label="Logged Mistakes" className="space-y-2.5">
            {filteredMistakes.length === 0 ? (
              <div
                className="rounded-2xl border border-dashed p-8 text-center space-y-2"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-emerald-500/12 text-emerald-600 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {hideMastered && counts.all > 0
                    ? 'All visible mistakes are marked mastered.'
                    : 'Clean working papers so far.'}
                </p>
                <p className="text-xs max-w-md mx-auto" style={{ color: 'var(--ink-muted)' }}>
                  Mistakes from Audit &amp; Ethics, Corporate Laws &amp; MCA filings, and the FM Desk appear here automatically—or log your own revision notes anytime.
                </p>
              </div>
            ) : (
              filteredMistakes.map((entry) => {
                const sev = SEVERITY_STYLES[entry.severity];
                const subj = SUBJECT_META[entry.subject];
                return (
                  <article
                    key={entry.id}
                    className={`rounded-xl border p-4 transition-opacity ${
                      entry.reviewed ? 'opacity-65' : ''
                    }`}
                    style={{ borderColor: 'var(--hairline-subtle)' }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                          <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--ink)' }}>
                            <span className={`w-2 h-2 rounded-full ${sev.dot}`} aria-hidden="true" />
                            {sev.label}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded border font-semibold ${subj.badgeClass}`}>
                            {entry.topicTag}
                          </span>
                          <span style={{ color: 'var(--ink-muted)' }}>
                            {subj.shortLabel} · {entry.source === 'auto' ? 'Auto-detected' : 'Personal note'}
                          </span>
                        </div>

                        <h4
                          className={`text-sm font-semibold ${entry.reviewed ? 'line-through' : ''}`}
                          style={{ color: 'var(--ink)' }}
                        >
                          {entry.title}
                        </h4>
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                          {entry.detail}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleReviewed(entry)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            entry.reviewed
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : 'hover:border-emerald-400'
                          }`}
                          style={
                            entry.reviewed
                              ? undefined
                              : { borderColor: 'var(--hairline)', color: 'var(--ink)' }
                          }
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{entry.reviewed ? 'Mastered' : 'Mark Mastered'}</span>
                        </button>

                        {entry.source === 'manual' && (
                          <button
                            type="button"
                            onClick={() => handleDeleteManual(entry.id)}
                            aria-label="Delete personal mistake note"
                            className="p-1.5 rounded-lg border text-slate-400 hover:text-rose-600 hover:border-rose-300 transition-colors cursor-pointer"
                            style={{ borderColor: 'var(--hairline-subtle)' }}
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </div>

        {/* Footer Cloud Sync Strip */}
        <div
          className="px-5 sm:px-6 py-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ borderColor: 'var(--hairline-subtle)' }}
        >
          <div className="flex items-center gap-2 min-w-0" style={{ color: 'var(--ink-muted)' }}>
            {isOffline ? (
              <CloudOff className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
            ) : (
              <Cloud
                className={`w-3.5 h-3.5 shrink-0 ${
                  syncState?.status === 'error'
                    ? 'text-rose-600'
                    : syncState?.status === 'synced'
                      ? 'text-emerald-600'
                      : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
            )}
            <span className="truncate font-mono tabular-nums text-[11px]">
              {isSyncing
                ? 'Syncing notes & progress to cloud...'
                : isOffline
                  ? 'Offline — saved on this device'
                  : syncState?.status === 'error'
                    ? syncState.lastError || 'Sync paused — saved locally'
                    : `Cloud synced · ${formatSyncTime(syncState?.lastSyncedAtIso ?? null)}`}
            </span>
          </div>

          {onSyncNow && (
            <button
              type="button"
              disabled={isSyncing}
              onClick={onSyncNow}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer disabled:opacity-50 whitespace-nowrap"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink)' }}
            >
              <RefreshCw
                className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
