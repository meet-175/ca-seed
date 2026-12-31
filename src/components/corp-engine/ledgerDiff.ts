import type { CompanyLedger, CorpRole } from '../../types/corp/companyLedger';

export interface LedgerDiffItem {
  category:
    | 'Identity'
    | 'Capital'
    | 'Directors & KMP'
    | 'Filings'
    | 'Compliance Flags'
    | 'Registers'
    | 'Meetings'
    | 'Role History';
  label: string;
  before: string;
  after: string;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface LedgerDiffBatch {
  id: string;
  timestamp: string;
  actorRole: CorpRole | 'SYSTEM';
  assignmentId?: string;
  headline: string;
  items: LedgerDiffItem[];
}

function fmtInr(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`;
}

export function computeLedgerDiff(
  before: CompanyLedger,
  after: CompanyLedger,
  meta: {
    actorRole: CorpRole | 'SYSTEM';
    assignmentId?: string;
    headline: string;
  }
): LedgerDiffBatch {
  const items: LedgerDiffItem[] = [];

  // Identity
  if (before.identity.status !== after.identity.status) {
    items.push({
      category: 'Identity',
      label: 'Company Status',
      before: before.identity.status,
      after: after.identity.status,
      impact: after.identity.status === 'Active' ? 'positive' : 'neutral',
    });
  }
  if (before.identity.name !== after.identity.name) {
    items.push({
      category: 'Identity',
      label: 'Registered Name',
      before: before.identity.name,
      after: after.identity.name,
      impact: 'neutral',
    });
  }
  if (before.identity.registeredOfficeAddress !== after.identity.registeredOfficeAddress) {
    items.push({
      category: 'Identity',
      label: 'Registered Office',
      before: before.identity.registeredOfficeAddress,
      after: after.identity.registeredOfficeAddress,
      impact: 'neutral',
    });
  }

  // Capital & Reserves
  if (before.constitution.authorizedCapital !== after.constitution.authorizedCapital) {
    items.push({
      category: 'Capital',
      label: 'Authorized Capital',
      before: fmtInr(before.constitution.authorizedCapital),
      after: fmtInr(after.constitution.authorizedCapital),
      impact: 'neutral',
    });
  }
  if (before.constitution.paidUpCapital !== after.constitution.paidUpCapital) {
    items.push({
      category: 'Capital',
      label: 'Paid-Up Capital',
      before: fmtInr(before.constitution.paidUpCapital),
      after: fmtInr(after.constitution.paidUpCapital),
      impact: 'positive',
    });
  }
  if (before.capital.reserves !== after.capital.reserves) {
    items.push({
      category: 'Capital',
      label: 'Free Reserves',
      before: fmtInr(before.capital.reserves),
      after: fmtInr(after.capital.reserves),
      impact: after.capital.reserves >= before.capital.reserves ? 'positive' : 'neutral',
    });
  }
  if (before.capital.premiumAccount !== after.capital.premiumAccount) {
    items.push({
      category: 'Capital',
      label: 'Securities Premium',
      before: fmtInr(before.capital.premiumAccount),
      after: fmtInr(after.capital.premiumAccount),
      impact: 'neutral',
    });
  }

  // Filings
  const beforeFilings = new Map(before.filings.map((f) => [f.id, f]));
  for (const f of after.filings) {
    const prev = beforeFilings.get(f.id);
    if (!prev) {
      items.push({
        category: 'Filings',
        label: `Form ${f.form} (${f.purpose})`,
        before: 'Not recorded',
        after: `${f.status.toUpperCase()}${f.penalty > 0 ? ` · Penalty ${fmtInr(f.penalty)}` : ''}`,
        impact: f.status === 'filed' ? 'positive' : f.status === 'overdue' ? 'negative' : 'neutral',
      });
    } else if (prev.status !== f.status || prev.penalty !== f.penalty) {
      items.push({
        category: 'Filings',
        label: `Form ${f.form}`,
        before: `${prev.status}${prev.penalty > 0 ? ` (${fmtInr(prev.penalty)})` : ''}`,
        after: `${f.status}${f.penalty > 0 ? ` (${fmtInr(f.penalty)})` : ''}`,
        impact: f.status === 'filed' ? 'positive' : f.status === 'overdue' ? 'negative' : 'neutral',
      });
    }
  }

  // Compliance Flags
  const beforeFlags = new Map(before.complianceFlags.map((fl) => [fl.id, fl]));
  for (const fl of after.complianceFlags) {
    const prev = beforeFlags.get(fl.id);
    if (!prev) {
      items.push({
        category: 'Compliance Flags',
        label: fl.title,
        before: 'None',
        after: fl.resolved ? 'Resolved' : `OPEN (${fl.severity})`,
        impact: fl.resolved ? 'positive' : 'negative',
      });
    } else if (prev.resolved !== fl.resolved) {
      items.push({
        category: 'Compliance Flags',
        label: fl.title,
        before: prev.resolved ? 'Resolved' : 'OPEN',
        after: fl.resolved ? 'Resolved' : 'OPEN',
        impact: fl.resolved ? 'positive' : 'negative',
      });
    }
  }

  // Directors & KMP
  const beforeDirs = new Map(before.directors.map((d) => [d.id, d]));
  for (const d of after.directors) {
    const prev = beforeDirs.get(d.id);
    if (!prev) {
      items.push({
        category: 'Directors & KMP',
        label: `Director: ${d.name}`,
        before: 'Not on Board',
        after: `${d.appointmentType} (${d.status})`,
        impact: d.status === 'Active' ? 'positive' : 'negative',
      });
    } else if (prev.status !== d.status || prev.interestDisclosures.length !== d.interestDisclosures.length) {
      items.push({
        category: 'Directors & KMP',
        label: `Director: ${d.name}`,
        before: `${prev.status} · ${prev.interestDisclosures.length} MBP-1`,
        after: `${d.status} · ${d.interestDisclosures.length} MBP-1`,
        impact: d.status === 'Disqualified' ? 'negative' : 'neutral',
      });
    }
  }

  // Registers count diffs
  const regKeys: (keyof CompanyLedger['registers'])[] = ['members', 'directors', 'charges', 'contracts', 'rpts'];
  for (const k of regKeys) {
    const bArr = before.registers[k];
    const aArr = after.registers[k];
    if (Array.isArray(bArr) && Array.isArray(aArr) && bArr.length !== aArr.length) {
      items.push({
        category: 'Registers',
        label: `${k.toUpperCase()} Register Entries`,
        before: `${bArr.length} entry(ies)`,
        after: `${aArr.length} entry(ies)`,
        impact: 'neutral',
      });
    }
  }

  // Meetings
  if (after.meetings.length !== before.meetings.length) {
    const latest = after.meetings[after.meetings.length - 1];
    items.push({
      category: 'Meetings',
      label: latest ? `${latest.type} (${latest.date})` : 'Meetings Recorded',
      before: `${before.meetings.length} meeting(s)`,
      after: `${after.meetings.length} meeting(s)${latest ? ` · ${latest.status}` : ''}`,
      impact: latest?.status === 'Concluded' ? 'positive' : 'neutral',
    });
  }

  // Role History
  const beforeHistLen = before.roleHistory.length;
  const afterHistLen = after.roleHistory.length;
  if (afterHistLen !== beforeHistLen) {
    const last = after.roleHistory[after.roleHistory.length - 1];
    items.push({
      category: 'Role History',
      label: last ? `${last.assignmentId} (${last.role})` : 'Role History',
      before: `${beforeHistLen} completed`,
      after: last
        ? `${afterHistLen} completed · ${last.score.total}/100 (${last.outcome})`
        : `${afterHistLen} completed`,
      impact: last?.score.passed ? 'positive' : 'negative',
    });
  }

  return {
    id: `diff-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    actorRole: meta.actorRole,
    assignmentId: meta.assignmentId,
    headline: meta.headline,
    items,
  };
}
