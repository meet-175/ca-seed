import type { CompanyLedger } from '../../types/corp/companyLedger';
import type { LedgerRegisterSource } from '../../types/filing/formSchema';

/** Add calendar days to an ISO YYYY-MM-DD date string safely in UTC. */
export function addDaysIso(isoDate: string, days: number): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** Signed difference (b - a) in whole calendar days between ISO dates. */
export function diffDaysIso(fromIso: string, toIso: string): number {
  if (
    !fromIso ||
    !toIso ||
    !/^\d{4}-\d{2}-\d{2}$/.test(fromIso) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(toIso)
  ) {
    return 0;
  }
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = toIso.split('-').map(Number);
  const msPerDay = 86_400_000;
  const a = Date.UTC(y1, m1 - 1, d1);
  const b = Date.UTC(y2, m2 - 1, d2);
  return Math.round((b - a) / msPerDay);
}

/**
 * Generate a deterministic 8-character dummy SRN (e.g., "DEMO1234", "COOL5678")
 * derived purely from CIN + formId + timestamp — 1 character short for privacy.
 */
const DUMMY_SRN_PREFIXES = ['DEMO', 'COOL', 'POWR', 'SEED', 'GAME', 'PLAY', 'STAR', 'HERO'];

export function generateDeterministicSrn(
  cin: string,
  formId: string,
  timestampIso: string
): string {
  const input = `${cin.trim().toUpperCase()}|${formId.trim().toUpperCase()}|${timestampIso.trim()}`;
  // FNV-1a 32-bit hash
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const positive = Math.abs(hash >>> 0);
  const prefix = DUMMY_SRN_PREFIXES[positive % DUMMY_SRN_PREFIXES.length];
  const fourDigits = String(1000 + (positive % 9000));
  return `${prefix}${fourDigits}`;
}

export function formatInr(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

/** Format an ISO date cleanly for display (e.g., 15 Apr 2027). */
export function formatDisplayDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || 'Not set';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Small company check under Sec. 2(85): paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr.
 * Note: Public companies can never be small companies.
 */
export function isLedgerSmallCompany(ledger: CompanyLedger): boolean {
  if (ledger.identity.type !== 'Pvt') return false;
  const paidUp = ledger.constitution.paidUpCapital ?? 0;
  const turnover = ledger.financials.pnl.revenue ?? 0;
  return paidUp <= 100_000_000 && turnover <= 1_000_000_000;
}

export interface LedgerAttachmentOption {
  id: string;
  label: string;
  detail: string;
  date: string;
  source: LedgerRegisterSource;
}

/** Pulls selectable ledger documents/records for Step 3 attachment pickers. */
export function extractLedgerAttachmentOptions(
  ledger: CompanyLedger,
  source: LedgerRegisterSource
): LedgerAttachmentOption[] {
  const today = ledger.referenceDate || '2027-04-01';
  switch (source) {
    case 'identity':
      return [
        {
          id: 'ledger-identity-profile',
          label: `Company Master Sheet — ${ledger.identity.name}`,
          detail: `CIN: ${ledger.identity.cin || 'Pending'} · ${ledger.identity.state} · ${ledger.identity.type}`,
          date: ledger.identity.incorporationDate || today,
          source,
        },
        {
          id: 'ledger-reg-office-proof',
          label: `Registered Office Proof — ${ledger.identity.registeredOfficeAddress.slice(0, 42)}`,
          detail: 'Utility bill / lease NOC linked to Registered Office record',
          date: ledger.identity.incorporationDate || today,
          source,
        },
      ];
    case 'constitution':
      return [
        {
          id: 'ledger-moa-inc33',
          label: `e-MOA (INC-33) — ${ledger.constitution.moa.drafted ? 'Drafted' : 'Draft Pending'}`,
          detail: `Authorised Capital: ${formatInr(ledger.constitution.authorizedCapital)} · Subscribers: ${ledger.constitution.moa.subscriberCount}`,
          date: ledger.identity.incorporationDate || today,
          source,
        },
        {
          id: 'ledger-aoa-inc34',
          label: `e-AOA (INC-34) — ${ledger.constitution.aoa.tableAdopted || 'Table F'}`,
          detail: ledger.constitution.aoa.privateCompanyRestrictions
            ? 'Private company restrictions included'
            : 'Public / custom articles',
          date: ledger.identity.incorporationDate || today,
          source,
        },
      ];
    case 'directors':
      return ledger.directors.length > 0
        ? ledger.directors.map((d) => ({
            id: `ledger-dir-${d.id}`,
            label: `DIR-2 Consent / Profile — ${d.name} (DIN ${d.din || 'Applied'})`,
            detail: `${d.appointmentType} · ${d.status}`,
            date: d.appointmentDate || today,
            source,
          }))
        : [
            {
              id: 'ledger-dir-subscriber-decl',
              label: 'INC-9 Subscriber & First Director Declaration',
              detail: 'Auto-linked declaration from incorporation dossier',
              date: today,
              source,
            },
          ];
    case 'members':
      return ledger.registers.members.length > 0
        ? ledger.registers.members.map((m) => ({
            id: `ledger-mem-${m.id}`,
            label: `Register of Members Extract — ${m.label}`,
            detail: m.detail,
            date: m.date || today,
            source,
          }))
        : ledger.capital.capTable.map((row, idx) => ({
            id: `ledger-cap-${idx}`,
            label: `List of Allottees / Cap Table — ${row.holderName}`,
            detail: `${row.sharesHeld.toLocaleString('en-IN')} ${row.shareClass} shares · Paid ${formatInr(row.amountPaid)}`,
            date: ledger.identity.incorporationDate || today,
            source,
          }));
    case 'capital':
      return [
        {
          id: 'ledger-allottees-schedule',
          label: `List of Allottees Schedule (${ledger.capital.capTable.length} holder(s))`,
          detail: `Paid-up capital: ${formatInr(ledger.constitution.paidUpCapital)} · Premium: ${formatInr(ledger.capital.premiumAccount)}`,
          date: today,
          source,
        },
        ...(ledger.capital.offers ?? []).map((o) => ({
          id: `ledger-offer-${o.id}`,
          label: `Offer Dossier — ${o.type.replace(/_/g, ' ')} (${formatInr(o.targetAmount)})`,
          detail: `Status: ${o.status} · Allotment: ${o.allotmentDate ?? 'Pending'}`,
          date: o.allotmentDate || o.srDate || today,
          source,
        })),
      ];
    case 'charges':
      return [
        ...(ledger.registers.chargeRecords ?? []).map((c) => ({
          id: `ledger-charge-${c.id}`,
          label: `Charge Instrument — ${c.chargeHolder} (${formatInr(c.amount)})`,
          detail: `${c.type} charge on ${c.assetDescription}`,
          date: c.createdDate || today,
          source,
        })),
        ...ledger.registers.charges.map((entry) => ({
          id: `ledger-charge-reg-${entry.id}`,
          label: `Charge Register — ${entry.label}`,
          detail: entry.detail,
          date: entry.date || today,
          source,
        })),
        {
          id: 'ledger-board-sanction-charge',
          label: 'Sanction Letter & Board Resolution (Sec. 179(3))',
          detail: 'Certified extract approving creation/modification of charge',
          date: today,
          source,
        },
      ];
    case 'meetings':
      return ledger.meetings.length > 0
        ? ledger.meetings.slice(0, 6).map((m) => ({
            id: `ledger-mtg-${m.id}`,
            label: `${m.type} Resolution Extract — ${m.date}`,
            detail: m.agenda.slice(0, 2).join('; ') || `Status: ${m.status}`,
            date: m.date || today,
            source,
          }))
        : [
            {
              id: 'ledger-mtg-default-br',
              label: 'Certified Board Resolution — Allotment / Charge / Filing',
              detail: 'Linked to company meetings ledger',
              date: today,
              source,
            },
          ];
    case 'contracts':
      return ledger.registers.contracts.length > 0
        ? ledger.registers.contracts.map((c) => ({
            id: `ledger-contract-${c.id}`,
            label: `Contract / Instrument — ${c.label}`,
            detail: c.detail,
            date: c.date || today,
            source,
          }))
        : [
            {
              id: 'ledger-contract-default',
              label: 'Executed Loan / Allotment Contract Copy',
              detail: 'Linked from Register of Contracts (MBP-4)',
              date: today,
              source,
            },
          ];
    case 'filings':
      return ledger.filings.map((f) => ({
        id: `ledger-filing-${f.id}`,
        label: `${f.form} — ${f.purpose}`,
        detail: `Status: ${f.status} · Due: ${f.dueDate}`,
        date: f.filedDate || f.eventDate || today,
        source,
      }));
    case 'financials':
      return [
        {
          id: 'ledger-fin-bs',
          label: `Balance Sheet Extract (${ledger.financials.pnl.fiscalYear})`,
          detail: `Assets: ${formatInr(ledger.financials.balanceSheet.totalAssets)} · Net Worth: ${formatInr(ledger.financials.balanceSheet.netWorth)}`,
          date: ledger.financials.balanceSheet.asOfDate || today,
          source,
        },
      ];
    case 'deposits':
      return (ledger.registers.deposits ?? []).map((d) => ({
        id: `ledger-dep-${d.id}`,
        label: `Deposit Record — ${d.depositor} (${formatInr(d.amount)})`,
        detail: `${d.isMember ? 'Member' : 'Non-member'} · ${d.status}`,
        date: d.dateAccepted || today,
        source,
      }));
    case 'rpts':
      return ledger.registers.rpts.map((r) => ({
        id: `ledger-rpt-${r.id}`,
        label: `RPT Register — ${r.label}`,
        detail: r.detail,
        date: r.date || today,
        source,
      }));
    case 'offers':
      return (ledger.capital.offers ?? []).map((o) => ({
        id: `ledger-off-${o.id}`,
        label: `${o.type.replace(/_/g, ' ')} — ${formatInr(o.targetAmount)}`,
        detail: `Status: ${o.status} · Investors: ${o.investorCount}`,
        date: o.allotmentDate || o.srDate || today,
        source,
      }));
    case 'kmp':
      return ledger.kmp.map((k) => ({
        id: `ledger-kmp-${k.id}`,
        label: `${k.role} — ${k.name} (${k.identifier})`,
        detail: `Status: ${k.status}`,
        date: k.appointmentDate || today,
        source,
      }));
    case 'resolutions':
      return ledger.meetings.flatMap((m) =>
        m.resolutions.map((r) => ({
          id: `ledger-res-${r.id}`,
          label: `${r.type} Resolution — ${r.title}`,
          detail: r.text.slice(0, 72),
          date: r.passedDate || m.date || today,
          source,
        }))
      );
    default:
      return [];
  }
}

/** Ensures a fallback option is always available for required attachment pickers in practice mode. */
export function getAttachmentOptionsWithFallback(
  ledger: CompanyLedger,
  source: LedgerRegisterSource,
  sampleLabel?: string
): LedgerAttachmentOption[] {
  const real = extractLedgerAttachmentOptions(ledger, source);
  if (real.length > 0) return real;
  return [
    {
      id: `ledger-sample-${source}`,
      label: sampleLabel || `Certified ${source.toUpperCase()} Extract`,
      detail: 'Auto-staged practice record linked to company ledger',
      date: ledger.referenceDate || '2027-04-01',
      source,
    },
  ];
}
