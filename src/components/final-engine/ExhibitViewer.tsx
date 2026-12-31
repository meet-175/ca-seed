import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  FileText,
  Flag,
  Mail,
  Paperclip,
  Search,
  StickyNote,
  Table2,
} from 'lucide-react';
import type {
  CaseEngineMode,
  CaseExhibit,
  DocumentExhibit,
  EmailExhibit,
  TableColumn,
  TableExhibit,
} from '../../data/final/types';
import { readLocalStorageJson, writeLocalStorageJson } from './storage';

export interface ExhibitViewerProps {
  exhibits: CaseExhibit[];
  /** Optional controlled flags. Omit to use standalone drop-in state. */
  flaggedExhibitIds?: string[];
  /** Optional controlled notes. Omit to use standalone drop-in state. */
  exhibitNotes?: Record<string, string>;
  onToggleFlag?: (exhibitId: string) => void;
  onUpdateNote?: (exhibitId: string, note: string) => void;
  /** Optional localStorage key when dropped standalone into an existing workbench. */
  storageKey?: string;
  /** Optional observer callback fired when flags or notes change in standalone or controlled mode. */
  onChange?: (state: { flaggedExhibitIds: string[]; exhibitNotes: Record<string, string> }) => void;
  mode?: CaseEngineMode;
  readOnly?: boolean;
  initialExhibitId?: string;
}

type KindFilter = 'all' | 'document' | 'email' | 'table' | 'flagged';

function formatTableCell(value: string | number, column: TableColumn): string {
  if (typeof value === 'number') {
    if (column.type === 'currency') {
      return `₹${value.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }
    if (column.type === 'percent') {
      return `${value.toFixed(1)}%`;
    }
    return value.toLocaleString('en-IN');
  }
  return String(value);
}

const ROWS_PER_PAGE = 50;

const SortableFilterableTable: React.FC<{ exhibit: TableExhibit }> = ({ exhibit }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);

  const filterableColumns = useMemo(
    () => exhibit.columns.filter((c) => c.filterable),
    [exhibit.columns]
  );

  const filterOptionsByColumn = useMemo(() => {
    const options: Record<string, string[]> = {};
    for (const col of filterableColumns) {
      const unique = Array.from(
        new Set(exhibit.rows.map((row) => String(row[col.key] ?? '')))
      ).filter(Boolean);
      options[col.key] = unique.sort((a, b) => a.localeCompare(b));
    }
    return options;
  }, [exhibit.rows, filterableColumns]);

  const filteredAndSortedRows = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    const filtered = exhibit.rows.filter((row) => {
      for (const [colKey, filterVal] of Object.entries(columnFilters)) {
        if (filterVal && String(row[colKey] ?? '') !== filterVal) {
          return false;
        }
      }
      if (!query) return true;
      return exhibit.columns.some((col) =>
        String(row[col.key] ?? '')
          .toLowerCase()
          .includes(query)
      );
    });

    if (!sortKey) return filtered;

    const targetCol = exhibit.columns.find((c) => c.key === sortKey);
    return [...filtered].sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      let cmp = 0;

      if (typeof va === 'number' && typeof vb === 'number') {
        cmp = va - vb;
      } else if (targetCol?.type === 'date') {
        cmp = String(va ?? '').localeCompare(String(vb ?? ''));
      } else {
        cmp = String(va ?? '').localeCompare(String(vb ?? ''), undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }

      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [exhibit.rows, exhibit.columns, searchTerm, columnFilters, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSortedRows.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = useMemo(() => {
    if (filteredAndSortedRows.length <= ROWS_PER_PAGE) return filteredAndSortedRows;
    const start = (safePage - 1) * ROWS_PER_PAGE;
    return filteredAndSortedRows.slice(start, start + ROWS_PER_PAGE);
  }, [filteredAndSortedRows, safePage]);

  const handleSort = (key: string) => {
    setPage(1);
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir('asc');
      return;
    }
    if (sortDir === 'asc') {
      setSortDir('desc');
      return;
    }
    setSortKey(null);
  };

  return (
    <div className="space-y-4">
      {exhibit.unitNote && (
        <p className="text-xs font-mono text-slate-400">{exhibit.unitNote}</p>
      )}

      {/* Search & Column Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder="Filter table rows..."
            aria-label={`Search rows in ${exhibit.title}`}
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-800 rounded-md focus:outline-none focus:border-sky-400"
          />
        </div>

        {filterableColumns.map((col) => (
          <div key={col.key} className="sm:w-48 shrink-0">
            <select
              value={columnFilters[col.key] ?? ''}
              onChange={(e) => {
                setColumnFilters((prev) => ({
                  ...prev,
                  [col.key]: e.target.value,
                }));
                setPage(1);
              }}
              aria-label={`Filter by ${col.label}`}
              className="w-full min-h-[40px] px-3 py-2 text-xs text-slate-100 bg-slate-950 border border-slate-800 rounded-md focus:outline-none focus:border-sky-400"
            >
              <option value="">All {col.label}</option>
              {(filterOptionsByColumn[col.key] ?? []).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Scrollable Data Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/90 text-slate-300">
              {exhibit.columns.map((col) => {
                const isSorted = sortKey === col.key;
                const alignRight =
                  col.align === 'right' ||
                  col.type === 'number' ||
                  col.type === 'currency' ||
                  col.type === 'percent';

                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={`px-3 py-2.5 font-semibold whitespace-nowrap ${
                      alignRight ? 'text-right' : 'text-left'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className={`inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                        alignRight ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <span>{col.label}</span>
                      {isSorted ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                        ) : (
                          <ArrowDown className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 text-slate-500 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {filteredAndSortedRows.length === 0 ? (
              <tr>
                <td
                  colSpan={exhibit.columns.length}
                  className="px-4 py-6 text-center text-slate-400"
                >
                  No ledger rows match the current filter.
                </td>
              </tr>
            ) : (
              visibleRows.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="hover:bg-slate-900/60 transition-colors"
                >
                  {exhibit.columns.map((col) => {
                    const alignRight =
                      col.align === 'right' ||
                      col.type === 'number' ||
                      col.type === 'currency' ||
                      col.type === 'percent';
                    const isNumeric =
                      col.type === 'number' ||
                      col.type === 'currency' ||
                      col.type === 'percent' ||
                      col.type === 'date';

                    return (
                      <td
                        key={col.key}
                        className={`px-3 py-2.5 text-slate-200 whitespace-nowrap ${
                          alignRight ? 'text-right' : 'text-left'
                        } ${isNumeric ? 'font-mono tabular-nums' : ''}`}
                      >
                        {formatTableCell(row[col.key] ?? '', col)}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono tabular-nums">
        <span>
          {filteredAndSortedRows.length > ROWS_PER_PAGE
            ? `Showing ${(safePage - 1) * ROWS_PER_PAGE + 1}–${Math.min(
                safePage * ROWS_PER_PAGE,
                filteredAndSortedRows.length
              )} of ${filteredAndSortedRows.length} matching rows (${exhibit.rows.length} total)`
            : `Showing ${filteredAndSortedRows.length} of ${exhibit.rows.length} rows`}
        </span>
        <div className="flex items-center gap-3">
          {sortKey && (
            <span>
              Sorted by {exhibit.columns.find((c) => c.key === sortKey)?.label} ({sortDir})
            </span>
          )}
          {totalPages > 1 && (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded border border-slate-700 bg-slate-900 text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-800"
              >
                Prev
              </button>
              <span className="px-1.5 text-slate-300">
                Page {safePage}/{totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 rounded border border-slate-700 bg-slate-900 text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-slate-800"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {exhibit.footnote && (
        <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800">
          {exhibit.footnote}
        </p>
      )}
    </div>
  );
};

const DocumentBody: React.FC<{ exhibit: DocumentExhibit }> = ({ exhibit }) => (
  <div className="space-y-5">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs">
      <div>
        <div className="text-slate-400">Issued By</div>
        <div className="text-slate-100 font-medium mt-0.5">{exhibit.issuer}</div>
      </div>
      <div>
        <div className="text-slate-400">Document Reference</div>
        <div className="text-slate-100 font-mono tabular-nums mt-0.5">
          {exhibit.referenceNo}
        </div>
      </div>
    </div>

    <div className="space-y-5">
      {exhibit.sections.map((section) => (
        <div key={section.heading} className="space-y-2">
          <h4 className="text-sm font-semibold text-slate-100">{section.heading}</h4>
          {section.paragraphs.map((para, idx) => (
            <p key={idx} className="text-sm text-slate-300 leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      ))}
    </div>

    {exhibit.footerNote && (
      <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
        {exhibit.footerNote}
      </div>
    )}
  </div>
);

const EmailBody: React.FC<{ exhibit: EmailExhibit }> = ({ exhibit }) => (
  <div className="space-y-4">
    <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
      <span className="text-slate-400">Subject: </span>
      <span className="text-slate-100 font-semibold">{exhibit.subject}</span>
    </div>

    <div className="space-y-4">
      {exhibit.thread.map((msg) => (
        <div
          key={msg.id}
          className="rounded-lg border border-slate-800 bg-slate-950 overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/70 space-y-1 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-slate-100">{msg.from}</span>
              <span className="font-mono text-slate-400 tabular-nums">
                {msg.timestamp}
              </span>
            </div>
            <div className="text-slate-400">
              To: <span className="text-slate-300">{msg.to}</span>
              {msg.cc ? (
                <>
                  {' '}
                  · Cc: <span className="text-slate-300">{msg.cc}</span>
                </>
              ) : null}
            </div>
          </div>
          <div className="p-4 space-y-3 text-sm text-slate-200 leading-relaxed">
            {msg.body.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {msg.attachmentLabel && (
              <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-sky-300">
                <Paperclip className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Attachment: {msg.attachmentLabel}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

function getKindIcon(kind: CaseExhibit['kind']) {
  if (kind === 'email') return Mail;
  if (kind === 'table') return Table2;
  return FileText;
}

function getKindLabel(kind: CaseExhibit['kind']): string {
  if (kind === 'email') return 'Email';
  if (kind === 'table') return 'Table';
  return 'Document';
}

export const ExhibitViewer: React.FC<ExhibitViewerProps> = ({
  exhibits,
  flaggedExhibitIds: controlledFlagged,
  exhibitNotes: controlledNotes,
  onToggleFlag,
  onUpdateNote,
  storageKey,
  onChange,
  mode = 'final',
  readOnly = false,
  initialExhibitId,
}) => {
  const [internalState, setInternalState] = useState<{
    flaggedExhibitIds: string[];
    exhibitNotes: Record<string, string>;
  }>(() => {
    if (!storageKey) {
      return { flaggedExhibitIds: [], exhibitNotes: {} };
    }
    const saved = readLocalStorageJson<{
      flaggedExhibitIds?: string[];
      exhibitNotes?: Record<string, string>;
    }>(storageKey, {}).value;
    return {
      flaggedExhibitIds: Array.isArray(saved.flaggedExhibitIds)
        ? saved.flaggedExhibitIds
        : [],
      exhibitNotes:
        saved.exhibitNotes && typeof saved.exhibitNotes === 'object'
          ? saved.exhibitNotes
          : {},
    };
  });

  useEffect(() => {
    if (
      (controlledFlagged !== undefined && controlledNotes !== undefined) ||
      !storageKey
    ) {
      return;
    }
    writeLocalStorageJson(storageKey, internalState);
  }, [controlledFlagged, controlledNotes, internalState, storageKey]);

  const flaggedExhibitIds = controlledFlagged ?? internalState.flaggedExhibitIds;
  const exhibitNotes = controlledNotes ?? internalState.exhibitNotes;
  const isInter = mode === 'inter';

  const handleFlagToggle = (exhibitId: string) => {
    if (readOnly) return;
    onToggleFlag?.(exhibitId);
    if (controlledFlagged === undefined || onChange) {
      const exists = flaggedExhibitIds.includes(exhibitId);
      const nextFlagged = exists
        ? flaggedExhibitIds.filter((id) => id !== exhibitId)
        : [...flaggedExhibitIds, exhibitId];
      if (controlledFlagged === undefined) {
        setInternalState((prev) => ({ ...prev, flaggedExhibitIds: nextFlagged }));
      }
      onChange?.({
        flaggedExhibitIds: nextFlagged,
        exhibitNotes,
      });
    }
  };

  const handleNoteChange = (exhibitId: string, note: string) => {
    if (readOnly) return;
    onUpdateNote?.(exhibitId, note);
    if (controlledNotes === undefined || onChange) {
      const nextNotes = { ...exhibitNotes, [exhibitId]: note };
      if (controlledNotes === undefined) {
        setInternalState((prev) => ({ ...prev, exhibitNotes: nextNotes }));
      }
      onChange?.({
        flaggedExhibitIds,
        exhibitNotes: nextNotes,
      });
    }
  };

  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [listQuery, setListQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(
    initialExhibitId ?? exhibits[0]?.id ?? ''
  );

  const flaggedSet = useMemo(() => new Set(flaggedExhibitIds), [flaggedExhibitIds]);

  const filteredExhibits = useMemo(() => {
    const q = listQuery.trim().toLowerCase();
    return exhibits.filter((ex) => {
      if (kindFilter === 'flagged' && !flaggedSet.has(ex.id)) return false;
      if (
        kindFilter !== 'all' &&
        kindFilter !== 'flagged' &&
        ex.kind !== kindFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        ex.code.toLowerCase().includes(q) ||
        ex.title.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.summary.toLowerCase().includes(q)
      );
    });
  }, [exhibits, kindFilter, listQuery, flaggedSet]);

  const activeExhibit = useMemo(() => {
    return (
      exhibits.find((e) => e.id === activeId) ??
      filteredExhibits[0] ??
      exhibits[0] ??
      null
    );
  }, [exhibits, filteredExhibits, activeId]);

  const filterButtons: { id: KindFilter; label: string }[] = [
    { id: 'all', label: `All (${exhibits.length})` },
    {
      id: 'document',
      label: `Docs (${exhibits.filter((e) => e.kind === 'document').length})`,
    },
    {
      id: 'email',
      label: `Emails (${exhibits.filter((e) => e.kind === 'email').length})`,
    },
    {
      id: 'table',
      label: `Tables (${exhibits.filter((e) => e.kind === 'table').length})`,
    },
    { id: 'flagged', label: `Flagged (${flaggedExhibitIds.length})` },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Exhibit Index Column */}
      <aside className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="p-4 border-b border-slate-800 space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={listQuery}
              onChange={(e) => setListQuery(e.target.value)}
              placeholder="Search exhibits..."
              aria-label="Search exhibits"
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-800 rounded-md focus:outline-none focus:border-sky-400"
            />
          </div>

          <div
            className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800"
            role="tablist"
            aria-label="Filter exhibits by type"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={kindFilter === btn.id}
                onClick={() => setKindFilter(btn.id)}
                className={`px-2.5 py-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  kindFilter === btn.id
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-800/80 max-h-[320px] lg:max-h-[600px] overflow-y-auto">
          {filteredExhibits.length === 0 ? (
            <div className="p-5 text-xs text-slate-400 text-center">
              No exhibits match this filter.
            </div>
          ) : (
            filteredExhibits.map((ex) => {
              const Icon = getKindIcon(ex.kind);
              const isSelected = activeExhibit?.id === ex.id;
              const isFlagged = flaggedSet.has(ex.id);
              const hasNote = Boolean(exhibitNotes[ex.id]?.trim());

              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setActiveId(ex.id)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400 ${
                    isSelected ? 'bg-slate-800/80' : 'hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Icon className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                      <span className="text-slate-200 font-semibold">{ex.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{getKindLabel(ex.kind)}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono">
                      {hasNote && (
                        <span className="text-slate-400" title="Has private note">
                          Note
                        </span>
                      )}
                      {isFlagged && (
                        <span className="text-amber-400 font-semibold">Flagged</span>
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-medium text-slate-100 mt-1.5 leading-snug">
                    {ex.title}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {ex.summary}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Active Exhibit Reader & Private Notes */}
      <section className="lg:col-span-8 rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        {!activeExhibit ? (
          <div className="p-8 text-sm text-slate-400 text-center">
            Select an exhibit to inspect its contents.
          </div>
        ) : (
          <>
            {/* Exhibit Reader Header */}
            <div className="p-5 border-b border-slate-800 bg-slate-950/60 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
                  <span className="text-sky-300 font-semibold">{activeExhibit.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{getKindLabel(activeExhibit.kind)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeExhibit.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeExhibit.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-white leading-snug">
                  {activeExhibit.title}
                </h3>
              </div>

              <button
                type="button"
                disabled={readOnly}
                onClick={() => handleFlagToggle(activeExhibit.id)}
                className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  flaggedSet.has(activeExhibit.id)
                    ? 'bg-amber-400/15 border-amber-400 text-amber-300 hover:bg-amber-400/25'
                    : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-slate-500'
                } ${readOnly ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <Flag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {flaggedSet.has(activeExhibit.id)
                    ? isInter
                      ? 'Flagged as Important'
                      : 'Flagged as Evidence'
                    : isInter
                      ? 'Flag as Important'
                      : 'Flag as Evidence'}
                </span>
              </button>
            </div>

            {/* Exhibit Body */}
            <div className="p-5">
              {activeExhibit.kind === 'document' && (
                <DocumentBody exhibit={activeExhibit} />
              )}
              {activeExhibit.kind === 'email' && (
                <EmailBody exhibit={activeExhibit} />
              )}
              {activeExhibit.kind === 'table' && (
                <SortableFilterableTable
                  key={activeExhibit.id}
                  exhibit={activeExhibit}
                />
              )}
            </div>

            {/* Private Auditor Notes */}
            <div className="p-5 border-t border-slate-800 bg-slate-950/50 space-y-2">
              <label
                htmlFor={`exhibit-note-${activeExhibit.id}`}
                className="flex items-center justify-between text-xs font-semibold text-slate-300"
              >
                <span className="inline-flex items-center gap-2">
                  <StickyNote className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>
                    {isInter
                      ? `Your Working Notes (${activeExhibit.code})`
                      : `Private Audit Working Notes (${activeExhibit.code})`}
                  </span>
                </span>
                <span className="font-normal text-slate-500">
                  Saved automatically to browser storage
                </span>
              </label>
              <textarea
                id={`exhibit-note-${activeExhibit.id}`}
                rows={3}
                disabled={readOnly}
                value={exhibitNotes[activeExhibit.id] ?? ''}
                onChange={(e) => handleNoteChange(activeExhibit.id, e.target.value)}
                placeholder={
                  isInter
                    ? 'Jot down key numbers, mismatches, or audit rules from this document...'
                    : 'Record key figures, discrepancies, or SA references from this exhibit...'
                }
                className="w-full p-3 text-sm text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-800 rounded-md focus:outline-none focus:border-sky-400 disabled:opacity-60"
              />
            </div>
          </>
        )}
      </section>
    </div>
  );
};
