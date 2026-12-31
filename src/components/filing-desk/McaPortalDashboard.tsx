import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Landmark,
  Layers,
  Lock,
  Repeat,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  CompanyLedger,
  FilingRecord,
  LedgerMutation,
} from '../../types/corp/companyLedger';
import {
  FORM_CATEGORIES,
  type FormAttemptRecord,
  type FormCatalogEntry,
  type FormCategory,
  type FormSchema,
} from '../../types/filing/formSchema';
import {
  FORM_CATALOGUE,
  getLatestLedgerFilingForForm,
} from '../../data/filing/formCatalogue';
import {
  getCachedFormSchema,
  hasFormSchemaLoader,
  loadFormSchema,
} from '../../data/filing/formSchemas';
import { getFormGuide, toFilingGuideData } from '../../data/filing/formGuides';
import { getSandboxConfig } from '../../data/filing/sandboxConfigs';
import { listFilingAttempts } from '../../utils/saveManager';
import { useCorpRole } from '../corp-engine/RoleContext';
import { FilingDueRail } from './FilingDueRail';
import { FormBuilder } from './FormBuilder';
import { FormCard, type DerivedCardStatus } from './FormCard';
import { FormReceipt } from './FormReceipt';
import { FilingGuide } from './FilingGuide';
import { LegacyFormsDrawer } from './LegacyFormsDrawer';
import { MockPortal } from './MockPortal';

export interface McaPortalDashboardProps {
  ledger: CompanyLedger;
  initialFormId?: string;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onBackToCommandCentre: () => void;
}

type SegmentFilter =
  | 'all'
  | 'e-forms'
  | 'physical'
  | 'restructuring'
  | 'tribunal';

type StatusFilter = 'all' | 'playable' | 'due_overdue' | 'filed' | 'verify';

const SEGMENT_TABS: Array<{ id: SegmentFilter; label: string }> = [
  { id: 'all', label: 'All Forms' },
  { id: 'e-forms', label: 'MCA V3 e-Forms' },
  { id: 'physical', label: 'Physical & Registers' },
  { id: 'restructuring', label: 'Mergers & Reduction (CAA/RSC)' },
  { id: 'tribunal', label: 'Tribunal (NCLT/NCLAT)' },
];

function normalizeSearchText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function matchesSegment(entry: FormCatalogEntry, segment: SegmentFilter): boolean {
  if (segment === 'all') return true;
  if (segment === 'e-forms') {
    return (entry.mode === 'e-form' || !entry.mode) && entry.category !== 'Tribunal (NCLT/NCLAT)';
  }
  if (segment === 'physical') {
    return entry.mode === 'physical';
  }
  if (segment === 'restructuring') {
    return entry.category === 'Mergers & Reduction';
  }
  if (segment === 'tribunal') {
    return entry.category === 'Tribunal (NCLT/NCLAT)' || entry.mode === 'tribunal';
  }
  return true;
}

function matchesSearch(entry: FormCatalogEntry, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const qNorm = normalizeSearchText(q);
  const qCompact = q.replace(/[^a-z0-9]+/g, '');
  const haystackRaw = [
    entry.id,
    entry.formCode,
    entry.shortTitle,
    entry.title,
    entry.section,
    entry.rulesRef,
    entry.purpose,
    entry.category,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (haystackRaw.includes(q)) return true;

  const haystackNorm = normalizeSearchText(haystackRaw);
  if (qNorm && haystackNorm.includes(qNorm)) return true;

  // Allow compact queries like "msme1" -> "MSME Form 1" or "buyback" -> "buy-back"
  const haystackCompact = haystackRaw.replace(/[^a-z0-9]+/g, '');
  if (qCompact && haystackCompact.includes(qCompact)) return true;

  // Handle "msme-1" matching "msme form 1" / "msme-form-1"
  const tokens = qNorm.split(' ').filter(Boolean);
  if (tokens.length > 1 && tokens.every((tok) => haystackNorm.includes(tok))) {
    return true;
  }

  return false;
}

export const McaPortalDashboard: React.FC<McaPortalDashboardProps> = ({
  ledger,
  initialFormId,
  onCommitMutations,
  onBackToCommandCentre,
}) => {
  const { currentRole, switchRoleReplay } = useCorpRole();
  const role = currentRole ?? 'CM';

  const [selectedSegment, setSelectedSegment] = useState<SegmentFilter>('all');
  const [selectedCategory, setSelectedCategory] = useState<FormCategory | 'ALL'>('ALL');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(
    () => Object.fromEntries(FORM_CATEGORIES.map((c) => [c, false]))
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [activeBuilderFormId, setActiveBuilderFormId] = useState<string | null>(() =>
    initialFormId && hasFormSchemaLoader(initialFormId) ? initialFormId : null
  );
  const [loadedSchema, setLoadedSchema] = useState<FormSchema | null>(() =>
    initialFormId ? getCachedFormSchema(initialFormId) : null
  );
  const [loadingSchemaId, setLoadingSchemaId] = useState<string | null>(() =>
    initialFormId && hasFormSchemaLoader(initialFormId) && !getCachedFormSchema(initialFormId)
      ? initialFormId
      : null
  );
  const [schemaLoadError, setSchemaLoadError] = useState<string | null>(null);

  const [guideEntry, setGuideEntry] = useState<FormCatalogEntry | null>(null);
  const [mockSandboxEntry, setMockSandboxEntry] = useState<FormCatalogEntry | null>(null);
  const [lockedEntry, setLockedEntry] = useState<{
    entry: FormCatalogEntry;
    reason: string;
  } | null>(null);
  const [comingSoonEntry, setComingSoonEntry] = useState<FormCatalogEntry | null>(() => {
    if (!initialFormId || hasFormSchemaLoader(initialFormId)) return null;
    return FORM_CATALOGUE.find((e) => e.id === initialFormId) ?? null;
  });
  const [receiptState, setReceiptState] = useState<{
    entry: FormCatalogEntry;
    record: FilingRecord;
    attempt?: FormAttemptRecord;
  } | null>(null);
  const [attemptsRevision, setAttemptsRevision] = useState(0);
  const [, setGuideCacheRev] = useState(0);

  const loadRequestIdRef = useRef(0);

  const openFormBuilder = useCallback((formId: string) => {
    const entry = FORM_CATALOGUE.find((e) => e.id === formId);
    if (!entry) return;

    if (!hasFormSchemaLoader(formId)) {
      setComingSoonEntry(entry);
      return;
    }

    setSchemaLoadError(null);
    setActiveBuilderFormId(formId);

    const cached = getCachedFormSchema(formId);
    if (cached) {
      setLoadedSchema(cached);
      setLoadingSchemaId(null);
      return;
    }

    setLoadedSchema(null);
    setLoadingSchemaId(formId);
    const reqId = ++loadRequestIdRef.current;

    void loadFormSchema(formId)
      .then((schema) => {
        if (loadRequestIdRef.current !== reqId) return;
        setLoadingSchemaId(null);
        if (schema) {
          setLoadedSchema(schema);
        } else {
          setActiveBuilderFormId(null);
          setComingSoonEntry(entry);
        }
      })
      .catch((err) => {
        if (loadRequestIdRef.current !== reqId) return;
        setLoadingSchemaId(null);
        setSchemaLoadError(
          `Could not load ${entry.formCode} schema module. ${err instanceof Error ? err.message : 'Please try again.'}`
        );
      });
  }, []);

  useEffect(() => {
    if (initialFormId && hasFormSchemaLoader(initialFormId)) {
      openFormBuilder(initialFormId);
    }
  }, [initialFormId, openFormBuilder]);

  useEffect(() => {
    if (!guideEntry) return;
    if (hasFormSchemaLoader(guideEntry.id) && !getCachedFormSchema(guideEntry.id)) {
      void loadFormSchema(guideEntry.id).then((loaded) => {
        if (loaded) setGuideCacheRev((r) => r + 1);
      });
    }
  }, [guideEntry]);

  const attempts = useMemo(() => {
    void attemptsRevision;
    return listFilingAttempts();
  }, [attemptsRevision]);

  const enrichedEntries = useMemo(() => {
    return FORM_CATALOGUE.map((entry) => {
      const applicability = entry.applicabilityRule.check(ledger);
      const ledgerRecord = getLatestLedgerFilingForForm(ledger, entry);
      const isFiled = ledgerRecord?.status === 'filed';
      const isOverdue = ledgerRecord?.status === 'overdue';
      const isDue = ledgerRecord?.status === 'due' || ledgerRecord?.status === 'pending';
      return {
        entry,
        applicability,
        ledgerRecord,
        isFiled,
        isOverdue,
        isDue,
      };
    });
  }, [ledger]);

  const segmentCounts = useMemo<Record<SegmentFilter, number>>(() => {
    return {
      all: enrichedEntries.length,
      'e-forms': enrichedEntries.filter((e) => matchesSegment(e.entry, 'e-forms')).length,
      physical: enrichedEntries.filter((e) => matchesSegment(e.entry, 'physical')).length,
      restructuring: enrichedEntries.filter((e) => matchesSegment(e.entry, 'restructuring')).length,
      tribunal: enrichedEntries.filter((e) => matchesSegment(e.entry, 'tribunal')).length,
    };
  }, [enrichedEntries]);

  const counts = useMemo(() => {
    return {
      total: enrichedEntries.length,
      playable: enrichedEntries.filter((e) => e.entry.hasBuilderSchema).length,
      filed: enrichedEntries.filter((e) => e.isFiled).length,
      openDue: enrichedEntries.filter((e) => e.isDue || e.isOverdue).length,
      verify: enrichedEntries.filter((e) => e.entry.status === 'VERIFY').length,
    };
  }, [enrichedEntries]);

  const filteredEntries = useMemo(() => {
    return enrichedEntries.filter(({ entry, isFiled, isDue, isOverdue }) => {
      if (!matchesSegment(entry, selectedSegment)) return false;
      if (selectedCategory !== 'ALL' && entry.category !== selectedCategory) return false;
      if (statusFilter === 'playable' && !entry.hasBuilderSchema) return false;
      if (statusFilter === 'filed' && !isFiled) return false;
      if (statusFilter === 'due_overdue' && !isDue && !isOverdue) return false;
      if (statusFilter === 'verify' && entry.status !== 'VERIFY') return false;
      return matchesSearch(entry, searchQuery);
    });
  }, [enrichedEntries, selectedCategory, selectedSegment, searchQuery, statusFilter]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<FormCategory, typeof filteredEntries>();
    for (const cat of FORM_CATEGORIES) {
      const items = filteredEntries.filter((item) => item.entry.category === cat);
      if (items.length > 0) map.set(cat, items);
    }
    return map;
  }, [filteredEntries]);

  const handleCardSelect = (entry: FormCatalogEntry, status: DerivedCardStatus) => {
    if (status === 'locked') {
      const res = entry.applicabilityRule.check(ledger);
      setLockedEntry({
        entry,
        reason: res.lockedReason || 'Not applicable for the current company profile.',
      });
      return;
    }

    if (status === 'filed') {
      const record = getLatestLedgerFilingForForm(ledger, entry);
      if (record) {
        const matchedAttempt = attempts.find(
          (a) => a.srn === record.srn || a.formId === entry.id
        );
        setReceiptState({ entry, record, attempt: matchedAttempt });
        return;
      }
    }

    if (entry.hasBuilderSchema) {
      openFormBuilder(entry.id);
      return;
    }

    setComingSoonEntry(entry);
  };

  const activeCatalogEntry = activeBuilderFormId
    ? FORM_CATALOGUE.find((e) => e.id === activeBuilderFormId) ?? null
    : null;

  const activeSchema =
    activeBuilderFormId && loadedSchema?.formId === activeBuilderFormId
      ? loadedSchema
      : activeBuilderFormId
        ? getCachedFormSchema(activeBuilderFormId)
        : null;

  if (activeBuilderFormId && activeCatalogEntry) {
    if (schemaLoadError && !activeSchema) {
      return (
        <div className="rounded-2xl border border-red-500/40 bg-slate-900 p-6 text-slate-100 space-y-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-white">
                Failed to load {activeCatalogEntry.formCode}
              </h2>
              <p className="text-sm text-red-200">{schemaLoadError}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openFormBuilder(activeCatalogEntry.id)}
              className="inline-flex min-h-[38px] items-center rounded-lg bg-amber-400 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-300 cursor-pointer"
            >
              Retry Load
            </button>
            <button
              type="button"
              onClick={() => {
                setSchemaLoadError(null);
                setActiveBuilderFormId(null);
                setLoadingSchemaId(null);
              }}
              className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-600 px-4 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              Back to Filing Desk
            </button>
          </div>
        </div>
      );
    }

    return (
      <FormBuilder
        schema={activeSchema}
        loading={Boolean(loadingSchemaId === activeBuilderFormId && !activeSchema)}
        catalogEntry={activeCatalogEntry}
        ledger={ledger}
        role={role}
        existingRecord={getLatestLedgerFilingForForm(ledger, activeCatalogEntry)}
        onCommitMutations={onCommitMutations}
        onClose={() => {
          loadRequestIdRef.current += 1;
          setLoadingSchemaId(null);
          setSchemaLoadError(null);
          setActiveBuilderFormId(null);
        }}
        onSubmitted={() => {
          setAttemptsRevision((r) => r + 1);
        }}
      />
    );
  }

  return (
    <div className="space-y-5 text-slate-100">
      {/* Persistent Non-Official Simulation Banner */}
      <div
        role="banner"
        className="rounded-xl border border-amber-400/50 bg-amber-500/20 px-4 py-2 text-center text-xs font-mono font-bold tracking-wide text-amber-100"
      >
        PRACTICE SIMULATION ONLY — NOT AN OFFICIAL MCA, SEBI, IBBI, OR ICAI PORTAL
      </div>

      {/* MCA V3 Portal Header (No Login — Uses Ledger Identity Directly) */}
      <div className="rounded-2xl border border-slate-700/80 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <button
                type="button"
                onClick={onBackToCommandCentre}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-900 px-3 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Command Centre</span>
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-0.5 text-xs font-semibold text-amber-200">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>MCA V3 Filing Desk (Practice Portal)</span>
              </span>
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-white">
              {ledger.identity.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
              <span className="font-mono text-slate-100">
                CIN: {ledger.identity.cin || 'Pending'}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  ledger.identity.status === 'Active'
                    ? 'font-semibold text-emerald-400'
                    : 'font-semibold text-amber-300'
                }
              >
                {ledger.identity.status}
              </span>
              <span aria-hidden="true">·</span>
              <span>{ledger.financials.pnl.fiscalYear}</span>
              <span aria-hidden="true">·</span>
              <span className={role === 'CM' ? 'text-amber-300' : 'text-sky-300'}>
                {role === 'CM' ? 'Compliance Manager' : 'Board Member'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={switchRoleReplay}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-sky-400/50 bg-sky-500/15 px-3.5 text-sm font-semibold text-sky-200 hover:bg-sky-500/25 cursor-pointer"
            >
              <Repeat className="h-4 w-4" aria-hidden="true" />
              <span>Role: {role} (Switch)</span>
            </button>
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm">
              <span className="text-slate-400">Catalogue</span>
              <strong className="font-mono text-white">{counts.total}</strong>
              <span className="text-slate-600">|</span>
              <span className="text-sky-300">Playable</span>
              <strong className="font-mono text-sky-200">{counts.playable}</strong>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-300">Filed</span>
              <strong className="font-mono text-emerald-200">{counts.filed}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Top Segmented Filter Pill Bar */}
      <nav
        aria-label="Filing Desk form type filter"
        className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900 p-2"
      >
        {SEGMENT_TABS.map((tab) => {
          const active = selectedSegment === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`segment-filter-${tab.id}`}
              aria-pressed={active}
              onClick={() => {
                setSelectedSegment(tab.id);
                setSelectedCategory('ALL');
              }}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-xs ${
                  active
                    ? 'bg-slate-950/15 text-slate-950'
                    : 'bg-slate-900 text-slate-300'
                }`}
              >
                {segmentCounts[tab.id]}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Main Split Layout: Collapsible Left Sidebar + Form Catalogue Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[270px_1fr]">
        {/* Left Sidebar */}
        <aside className="space-y-4">
          <div className="rounded-xl border border-slate-700/80 bg-slate-900 p-3">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setSelectedSegment('all');
              }}
              className={`mb-2 flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'ALL' && selectedSegment === 'all'
                  ? 'bg-amber-500/20 text-amber-200'
                  : 'text-slate-200 hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2">
                <Layers className="h-4 w-4" aria-hidden="true" />
                All Categories
              </span>
              <span className="font-mono text-xs text-slate-300">{counts.total}</span>
            </button>

            <div className="space-y-1">
              {FORM_CATEGORIES.map((category) => {
                const catEntries = enrichedEntries.filter(
                  (e) => e.entry.category === category
                );
                const isOpen = expandedCategories[category];
                const isSelected = selectedCategory === category;
                return (
                  <div key={category} className="rounded-lg border border-transparent">
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCategories((prev) => ({
                            ...prev,
                            [category]: !prev[category],
                          }))
                        }
                        className="rounded p-1.5 text-slate-400 hover:text-white cursor-pointer"
                        aria-label={`Toggle ${category}`}
                      >
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(category);
                          setSelectedSegment('all');
                        }}
                        className={`flex flex-1 items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-slate-800 text-white'
                            : 'text-slate-200 hover:bg-slate-800/70 hover:text-white'
                        }`}
                      >
                        <span>{category}</span>
                        <span className="font-mono text-xs text-slate-400">
                          {catEntries.length}
                        </span>
                      </button>
                    </div>
                    {isOpen && (
                      <ul className="ml-6 mt-1 space-y-0.5 border-l border-slate-700 pl-2.5 pb-1">
                        {catEntries.map(({ entry }) => (
                          <li key={entry.id}>
                            <button
                              type="button"
                              onClick={() => {
                                if (entry.hasBuilderSchema) {
                                  openFormBuilder(entry.id);
                                } else {
                                  setGuideEntry(entry);
                                }
                              }}
                              className="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-xs text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
                            >
                              <span className="truncate">{entry.formCode}</span>
                              {entry.hasBuilderSchema && (
                                <Sparkles
                                  className="h-3 w-3 shrink-0 text-amber-300"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filing Due Rail Widget */}
          <FilingDueRail
            filings={ledger.filings}
            referenceDate={ledger.referenceDate}
            onOpenFiling={(_record, entry) => {
              if (!entry) return;
              if (entry.hasBuilderSchema) {
                openFormBuilder(entry.id);
              } else {
                setComingSoonEntry(entry);
              }
            }}
          />
        </aside>

        {/* Main Content Area */}
        <div className="space-y-4">
          {/* Instant Search + Status Filter Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-900 p-3.5">
            <div className="relative min-w-[240px] flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                data-testid="filing-desk-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search code (INC-28, MSME-1, CAA-7, NCLT-9), section (186, 248, 455), or keyword (strike off, dormant, nidhi, buyback)..."
                className="w-full rounded-lg border border-slate-600 bg-slate-950 py-2.5 pl-10 pr-9 text-sm text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All (${counts.total})`],
                  ['playable', `Playable (${counts.playable})`],
                  ['due_overdue', `Due / Overdue (${counts.openDue})`],
                  ['filed', `Filed (${counts.filed})`],
                  ['verify', `VERIFY (${counts.verify})`],
                ] as [StatusFilter, string][]
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setStatusFilter(mode)}
                  className={`min-h-[34px] rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === mode
                      ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                      : 'border-slate-700 bg-slate-950 text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Collapsible Superseded & Omitted Forms (2021–2026 Exam Traps) Drawer */}
          <LegacyFormsDrawer onJumpToForm={openFormBuilder} />

          {/* Interactive Builders Summary Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-500/35 bg-sky-950/35 px-4 py-3 text-sm text-sky-100">
            <span>
              <strong>{counts.playable} Interactive Form Builders Ready:</strong> Loaded dynamically on demand (~10ms per batch chunk) with deterministic SRN receipts, statutory validators, and Filing Guides.
            </span>
            <span className="font-mono text-xs text-sky-200">
              Showing {filteredEntries.length} of {counts.total}
            </span>
          </div>

          {/* Form Grid Grouped by Category */}
          {groupedByCategory.size === 0 ? (
            <div className="rounded-xl border border-slate-700 bg-slate-900 p-10 text-center space-y-3">
              <p className="text-sm text-slate-300">
                No forms matched your current search or filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSegment('all');
                  setSelectedCategory('ALL');
                  setStatusFilter('all');
                }}
                className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-600 px-4 text-sm font-semibold text-slate-100 hover:bg-slate-800 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {Array.from(groupedByCategory.entries()).map(([category, items]) => (
                <section key={category} className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
                    <h2 className="text-base font-semibold text-white">{category}</h2>
                    <span className="font-mono text-xs text-slate-300">
                      {items.length} form{items.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map(({ entry, ledgerRecord, applicability }) => (
                      <FormCard
                        key={entry.id}
                        entry={entry}
                        ledgerRecord={ledgerRecord}
                        applicability={applicability}
                        referenceDate={ledger.referenceDate}
                        onSelect={handleCardSelect}
                        onOpenGuide={(e) => setGuideEntry(e)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filing Guide Modal */}
      {guideEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Guide for ${guideEntry.formCode}`}
        >
          <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#F8FAFC] text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F2942] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>{guideEntry.formCode} — Step-by-Step Filing Guide</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const target = guideEntry;
                    setGuideEntry(null);
                    setMockSandboxEntry(target);
                  }}
                  className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                >
                  6-Step Sandbox
                </button>
                <button
                  type="button"
                  onClick={() => setGuideEntry(null)}
                  className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                  aria-label="Close guide modal"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilingGuide
                guide={toFilingGuideData(
                  getCachedFormSchema(guideEntry.id)?.guide ?? getFormGuide(guideEntry),
                  guideEntry
                )}
                onStartPractice={() => {
                  const target = guideEntry;
                  setGuideEntry(null);
                  if (target.hasBuilderSchema) {
                    openFormBuilder(target.id);
                  } else {
                    setMockSandboxEntry(target);
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* MockPortal Sandbox Modal */}
      {mockSandboxEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Practice Sandbox for ${mockSandboxEntry.formCode}`}
        >
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#F8FAFC] text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between bg-[#0F2942] px-5 py-3 text-white">
              <span className="text-sm font-semibold">
                Practice Walkthrough Sandbox — {mockSandboxEntry.formCode}
              </span>
              <button
                type="button"
                onClick={() => setMockSandboxEntry(null)}
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Close sandbox"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <MockPortal
                guide={toFilingGuideData(
                  getFormGuide(mockSandboxEntry),
                  mockSandboxEntry
                )}
                onExitToGuide={() => {
                  const target = mockSandboxEntry;
                  setMockSandboxEntry(null);
                  setGuideEntry(target);
                }}
                onMockFiled={(srn) => {
                  const cfg = getSandboxConfig(mockSandboxEntry.formCode);
                  const flagType = cfg?.clearsComplianceFlag;
                  const targetCode = mockSandboxEntry.formCode.trim().toLowerCase();
                  const filedDate = ledger.referenceDate || '2028-03-20';
                  onCommitMutations([
                    {
                      actorRole: role,
                      assignmentId: mockSandboxEntry.relatedModules?.[0],
                      action: `Completed ${mockSandboxEntry.formCode} sandbox walkthrough`,
                      detail: `Simulated SRN ${srn} generated (practice portal only)${flagType ? `; cleared ${flagType}` : ''}.`,
                      patch: (current) => {
                        let flipped = false;
                        const nextFilings = current.filings.map((f) => {
                          const matchesForm = f.form.trim().toLowerCase() === targetCode;
                          const isOpen =
                            f.status === 'due' || f.status === 'pending' || f.status === 'overdue';
                          if (matchesForm && isOpen && !flipped) {
                            flipped = true;
                            return {
                              ...f,
                              status: 'filed' as const,
                              filedDate,
                              srn,
                            };
                          }
                          return f;
                        });
                        return {
                          filings: nextFilings,
                          identity:
                            mockSandboxEntry.id === 'inc-27'
                              ? { ...current.identity, conversionRef: `INC-27:${srn}` }
                              : current.identity,
                          complianceFlags: flagType
                            ? current.complianceFlags.map((fl) =>
                                fl.type === flagType ? { ...fl, resolved: true } : fl
                              )
                            : current.complianceFlags,
                        };
                      },
                    },
                  ]);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Locked Form Explainer Modal */}
      {lockedEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Why ${lockedEntry.entry.formCode} is locked`}
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-600 bg-slate-900 p-6 text-slate-100 shadow-2xl">
            <div className="flex items-center gap-2.5 text-slate-100">
              <Lock className="h-5 w-5 text-slate-300" aria-hidden="true" />
              <h3 className="text-base font-semibold">
                {lockedEntry.entry.formCode} — Currently Locked
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              {lockedEntry.reason}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Rule basis: {lockedEntry.entry.section} ({lockedEntry.entry.rulesRef})
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = lockedEntry.entry;
                  setLockedEntry(null);
                  setGuideEntry(target);
                }}
                className="min-h-[38px] rounded-lg border border-slate-600 px-4 text-sm font-semibold text-slate-100 hover:bg-slate-800 cursor-pointer"
              >
                Read Guide
              </button>
              <button
                type="button"
                onClick={() => setLockedEntry(null)}
                className="min-h-[38px] rounded-lg bg-amber-400 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-300 cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Catalogued Preview Modal */}
      {comingSoonEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${comingSoonEntry.formCode} preview`}
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-600 bg-slate-900 p-6 text-slate-100 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded bg-slate-800 px-2.5 py-0.5 font-mono text-sm font-bold text-amber-300">
                  {comingSoonEntry.formCode}
                </span>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {comingSoonEntry.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setComingSoonEntry(null)}
                className="rounded-lg p-1 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 rounded-lg border border-sky-500/35 bg-sky-500/10 px-3.5 py-2.5 text-sm text-sky-100">
              <strong>Catalogued — builder coming in next batch.</strong> You can inspect the legal basis, due dates, attachments, and exam guide right now.
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-200">
              <p>
                <strong className="text-white">Section:</strong>{' '}
                {comingSoonEntry.section} · {comingSoonEntry.rulesRef}
              </p>
              <p>
                <strong className="text-white">Due Date Rule:</strong>{' '}
                {comingSoonEntry.dueDateRule.summary}
              </p>
              <p>
                <strong className="text-white">Key Attachments:</strong>{' '}
                {comingSoonEntry.attachmentsRequired.join(', ')}
              </p>
              {comingSoonEntry.verifyFlagNote && (
                <p className="rounded border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                  {comingSoonEntry.verifyFlagNote}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const target = comingSoonEntry;
                  setComingSoonEntry(null);
                  setMockSandboxEntry(target);
                }}
                className="min-h-[38px] rounded-lg border border-slate-600 px-4 text-sm font-semibold text-slate-100 hover:bg-slate-800 cursor-pointer"
              >
                Open Walkthrough
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = comingSoonEntry;
                  setComingSoonEntry(null);
                  setGuideEntry(target);
                }}
                className="min-h-[38px] rounded-lg bg-amber-400 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-300 cursor-pointer"
              >
                Open Filing Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filed Form Receipt Modal */}
      {receiptState && (
        <FormReceipt
          open
          companyName={ledger.identity.name}
          cin={ledger.identity.cin}
          formCode={receiptState.entry.formCode}
          formTitle={receiptState.entry.title}
          filingRecord={receiptState.record}
          attempt={receiptState.attempt}
          onClose={() => setReceiptState(null)}
          onBackToDashboard={() => setReceiptState(null)}
          onOpenGuide={() => {
            const target = receiptState.entry;
            setReceiptState(null);
            setGuideEntry(target);
          }}
        />
      )}
    </div>
  );
};

export default McaPortalDashboard;
