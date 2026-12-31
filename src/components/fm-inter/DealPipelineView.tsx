/**
 * 400-Company Deal Pipeline Screener (`fmInter`).
 *
 * Paginated strictly at 20 issuers per page for instant rendering on desktop
 * and mobile. Filters by sector, cap-bucket, factor tag, turnaround/loss-making
 * (public FY26 PAT < 0), and live search. Only public upfront data is shown —
 * hidden quality ratings, outcome odds, and buried audit flags stay locked.
 */

import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, Search, SlidersHorizontal } from 'lucide-react';
import type { CapBucket, CompanyRecord, FactorTag } from '../../types/fmInter/core';
import {
  filterCompanies,
  getAllSectors,
  type CompanyFilterOptions,
} from '../../data/fmInter/companyRegistry';

export const PIPELINE_PAGE_SIZE = 20;

export interface DealPipelineViewProps {
  selectedCompanyId?: string;
  heldCompanyIds?: readonly string[];
  curatedPipelineIds?: readonly string[];
  onSelectCompany: (company: CompanyRecord) => void;
}

const ALL_CAP_BUCKETS: ReadonlyArray<CapBucket | 'ALL'> = ['ALL', 'LARGE', 'MID', 'SMALL'];
const ALL_FACTOR_TAGS: ReadonlyArray<FactorTag | 'ALL'> = [
  'ALL',
  'CYCLICAL',
  'RATE_SENSITIVE',
  'EXPORT',
  'LEVERAGED',
  'SMALL_CAP',
  'DEFENSIVE',
];

const fmtNum = (n: number, d = 0): string =>
  Number.isFinite(n)
    ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
    : '—';

export const DealPipelineView: React.FC<DealPipelineViewProps> = ({
  selectedCompanyId,
  heldCompanyIds = [],
  curatedPipelineIds = [],
  onSelectCompany,
}) => {
  const sectors = useMemo(() => getAllSectors(), []);
  const heldSet = useMemo(() => new Set(heldCompanyIds), [heldCompanyIds]);
  const curatedSet = useMemo(() => new Set(curatedPipelineIds), [curatedPipelineIds]);

  const [query, setQuery] = useState('');
  const [sector, setSector] = useState<string>('ALL');
  const [capBucket, setCapBucket] = useState<CapBucket | 'ALL'>('ALL');
  const [factorTag, setFactorTag] = useState<FactorTag | 'ALL'>('ALL');
  const [turnaroundOnly, setTurnaroundOnly] = useState(false);
  const [curatedOnly, setCuratedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<NonNullable<CompanyFilterOptions['sortBy']>>('id');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const base = filterCompanies({
      query,
      sector,
      capBucket,
      factorTag,
      lossMakingOnly: turnaroundOnly,
      sortBy,
    });
    if (curatedOnly && curatedSet.size > 0) {
      return base.filter((c) => curatedSet.has(c.id));
    }
    return base;
  }, [query, sector, capBucket, factorTag, turnaroundOnly, curatedOnly, curatedSet, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PIPELINE_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PIPELINE_PAGE_SIZE;
  const pageItems = filtered.slice(pageStart, pageStart + PIPELINE_PAGE_SIZE);

  const resetPage = () => setPage(1);

  const clearFilters = () => {
    setQuery('');
    setSector('ALL');
    setCapBucket('ALL');
    setFactorTag('ALL');
    setTurnaroundOnly(false);
    setCuratedOnly(false);
    setSortBy('id');
    setPage(1);
  };

  const hasActiveFilter =
    query.trim() !== '' ||
    sector !== 'ALL' ||
    capBucket !== 'ALL' ||
    factorTag !== 'ALL' ||
    turnaroundOnly ||
    curatedOnly;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Indian Equity &amp; Credit Universe
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            400-Company Deal Pipeline
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <Lock className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
          <span>Hidden quality &amp; audit flags locked until primary filings are reconciled</span>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="relative md:col-span-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
              placeholder="Search ticker, name, ID, or sector..."
              className="w-full pl-9 pr-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:border-amber-700"
            />
          </div>

          <select
            value={sector}
            onChange={(e) => {
              setSector(e.target.value);
              resetPage();
            }}
            aria-label="Filter by sector"
            className="md:col-span-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-sm"
          >
            <option value="ALL">All Sectors ({sectors.length})</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={capBucket}
            onChange={(e) => {
              setCapBucket(e.target.value as CapBucket | 'ALL');
              resetPage();
            }}
            aria-label="Filter by cap bucket"
            className="md:col-span-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-sm"
          >
            {ALL_CAP_BUCKETS.map((b) => (
              <option key={b} value={b}>
                {b === 'ALL' ? 'All Caps' : `${b} Cap`}
              </option>
            ))}
          </select>

          <select
            value={factorTag}
            onChange={(e) => {
              setFactorTag(e.target.value as FactorTag | 'ALL');
              resetPage();
            }}
            aria-label="Filter by factor tag"
            className="md:col-span-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-sm"
          >
            {ALL_FACTOR_TAGS.map((tag) => (
              <option key={tag} value={tag}>
                {tag === 'ALL' ? 'All Factor Tags' : tag.replace(/_/g, ' ')}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={turnaroundOnly}
                onChange={(e) => {
                  setTurnaroundOnly(e.target.checked);
                  resetPage();
                }}
                className="accent-amber-700"
              />
              Turnaround / Loss-making only (FY26 PAT &lt; 0)
            </label>

            {curatedSet.size > 0 && (
              <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={curatedOnly}
                  onChange={(e) => {
                    setCuratedOnly(e.target.checked);
                    resetPage();
                  }}
                  className="accent-amber-700"
                />
                Curated desk pipeline ({curatedSet.size})
              </label>
            )}

            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-amber-800 dark:text-amber-400 underline font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as NonNullable<CompanyFilterOptions['sortBy']>);
                resetPage();
              }}
              aria-label="Sort companies"
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 text-xs"
            >
              <option value="id">Sort: ID (FM-001 → FM-400)</option>
              <option value="marketCapDesc">Sort: Market Cap (High → Low)</option>
              <option value="marketCapAsc">Sort: Market Cap (Low → High)</option>
              <option value="liquidityDesc">Sort: Liquidity (High → Low)</option>
              <option value="nameAsc">Sort: Name (A → Z)</option>
            </select>
            <span className="font-mono text-slate-500 tabular-nums ml-1">
              {filtered.length} match{filtered.length === 1 ? '' : 'es'}
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400 bg-slate-50/40 dark:bg-slate-900/20">
              <th className="py-2.5 pl-6 pr-3 font-semibold">Issuer</th>
              <th className="py-2.5 px-3 font-semibold">Factors (Public)</th>
              <th className="py-2.5 px-3 font-semibold text-right">Mkt Cap (Cr)</th>
              <th className="py-2.5 px-3 font-semibold text-right">CMP</th>
              <th className="py-2.5 px-3 font-semibold text-right">Rev FY26</th>
              <th className="py-2.5 px-3 font-semibold text-right">D/E</th>
              <th className="py-2.5 px-3 font-semibold text-right">CFO / PAT</th>
              <th className="py-2.5 px-3 font-semibold text-right">Liq.</th>
              <th className="py-2.5 px-3 font-semibold text-right">Quality</th>
              <th className="py-2.5 pl-3 pr-6 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-10 text-center text-sm text-slate-500">
                  No companies match the active filters.
                </td>
              </tr>
            ) : (
              pageItems.map((c) => {
                const latest = c.financials3Y[2];
                const de = latest.equity > 0 ? latest.totalDebt / latest.equity : null;
                const cfoPat = latest.pat !== 0 ? (latest.cfo / latest.pat) * 100 : null;
                const isSelected = c.id === selectedCompanyId;
                const isHeld = heldSet.has(c.id);
                const isLoss = latest.pat < 0;

                return (
                  <tr
                    key={c.id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-amber-50/70 dark:bg-amber-950/25'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <td className="py-3 pl-6 pr-3">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                          {c.ticker}
                        </span>
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {c.name}
                        </span>
                        {isHeld && (
                          <span className="text-[10px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
                            · Held
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {c.id} · {c.sector} · {c.capBucket}
                        {isLoss ? ' · Loss-making' : ''}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                      {c.factorTags.join(' · ')}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      {fmtNum(c.marketCapCr, 0)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      ₹{fmtNum(latest.sharePrice, 1)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      {fmtNum(latest.revenue, 0)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums">
                      {de !== null ? `${de.toFixed(2)}x` : '—'}
                    </td>
                    <td
                      className={`py-3 px-3 text-right font-mono tabular-nums ${
                        cfoPat !== null && cfoPat < 60
                          ? 'text-rose-700 dark:text-rose-400 font-semibold'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {cfoPat !== null ? `${Math.round(cfoPat)}%` : 'NM'}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                      {c.liquidityScore}
                    </td>
                    <td className="py-3 px-3 text-right text-[11px] text-slate-400 font-mono">
                      <span className="inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" /> Locked
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-6 text-right">
                      <button
                        type="button"
                        data-guide-target={c.ticker === 'BPREBEAR' ? 'fm-open-bprebear' : undefined}
                        onClick={() => onSelectCompany(c)}
                        className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 hover:text-amber-900 dark:hover:border-amber-500 dark:hover:text-amber-300 cursor-pointer whitespace-nowrap"
                      >
                        {isSelected ? 'Open' : 'Inspect'}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
        {pageItems.length === 0 ? (
          <p className="py-10 px-5 text-center text-sm text-slate-500">
            No companies match the active filters.
          </p>
        ) : (
          pageItems.map((c) => {
            const latest = c.financials3Y[2];
            const de = latest.equity > 0 ? latest.totalDebt / latest.equity : null;
            return (
              <div key={c.id} className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                      {c.ticker} · {c.capBucket}
                      {heldSet.has(c.id) ? ' · HELD' : ''}
                    </div>
                    <div className="font-semibold text-sm">{c.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {c.sector} · {c.factorTags.slice(0, 2).join(' · ')}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-guide-target={c.ticker === 'BPREBEAR' ? 'fm-open-bprebear-mobile' : undefined}
                    onClick={() => onSelectCompany(c)}
                    className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    Inspect
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2 text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400 pt-1">
                  <div>
                    <span className="block font-sans text-[10px] text-slate-400">MCap</span>
                    ₹{fmtNum(c.marketCapCr, 0)}
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] text-slate-400">CMP</span>
                    ₹{fmtNum(latest.sharePrice, 0)}
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] text-slate-400">D/E</span>
                    {de !== null ? `${de.toFixed(1)}x` : '—'}
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] text-slate-400">Quality</span>
                    Locked
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      <div className="px-5 sm:px-6 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
        <span className="font-mono tabular-nums">
          Showing {filtered.length === 0 ? 0 : pageStart + 1}–
          {Math.min(filtered.length, pageStart + PIPELINE_PAGE_SIZE)} of {filtered.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Prev
          </button>
          <span className="font-mono tabular-nums px-1">
            Page {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DealPipelineView;
