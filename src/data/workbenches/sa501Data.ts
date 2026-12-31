import { SA501_BINS, SA501_TOTAL_INVENTORY_LAKHS } from '../engagementData';
import { DeskDocument, Sa501State } from '../../types/desk';

export { SA501_BINS, SA501_TOTAL_INVENTORY_LAKHS };

export type Sa501WarehouseStage =
  | 'map'
  | 'count-sheet'
  | 'bins-special'
  | 'coldchain'
  | 'partner-schedules';

export const SA501_DOC_STAGE_MAP: Record<string, Sa501WarehouseStage> = {
  'doc-wp2-warehouse-map': 'map',
  'doc-wp2-count-sheet': 'count-sheet',
  'doc-wp2-consignment': 'bins-special',
  'doc-wp2-coldchain': 'coldchain',
  'doc-wp2-coldchain-reply': 'coldchain',
  'doc-wp2-partner-urgent': 'partner-schedules',
};

export const SA501_BIN14_BAYS = [
  { id: 'bay-a', label: 'Stack Row A (North)', units: 350 },
  { id: 'bay-b', label: 'Stack Row B (Center-West)', units: 350 },
  { id: 'bay-c', label: 'Stack Row C (Center-East)', units: 350 },
  { id: 'bay-d', label: 'Stack Row D (South Pallet)', units: 190 },
] as const;

export const SA501_MAP_LEGEND = [
  { label: 'HIGH (>₹1 Cr)', swatch: 'bg-red-100 border-red-400' },
  { label: 'MEDIUM (₹30L–₹1 Cr)', swatch: 'bg-amber-100 border-amber-400' },
  { label: 'LOW (<₹30L)', swatch: 'bg-emerald-50 border-emerald-300' },
  { label: 'CONSIGNMENT (Not owned)', swatch: 'bg-slate-800 border-slate-900' },
] as const;

export const SA501_BIN22_OPTIONS: {
  id: Exclude<Sa501State['bin22Action'], 'pending'>;
  label: string;
}[] = [
  {
    id: 'accepted-last-year',
    label:
      'A. Accept the storekeeper’s explanation and use last year’s count.',
  },
  {
    id: 'queried-access',
    label:
      'B. Query Storekeeper Ramesh for the manager’s contact number and arrange access.',
  },
  {
    id: 'window-inspect',
    label:
      'C. Inspect the bin through the window from outside and estimate visible sacks.',
  },
  {
    id: 'mgmt-rep',
    label:
      'D. Obtain a written representation from management that Bin 22 is unchanged.',
  },
];

export const SA501_BIN07_OPTIONS: {
  id: Exclude<Sa501State['bin07Decision'], 'pending'>;
  label: string;
}[] = [
  {
    id: 'include',
    label: 'A. Count the 840 units and INCLUDE ₹28L in Kaveri’s inventory.',
  },
  {
    id: 'count-and-exclude',
    label:
      'B. Count the 840 units (verify agreement) but EXCLUDE ₹28L from Kaveri’s inventory.',
  },
  {
    id: 'skip-count',
    label: 'C. Do not count — consignment goods are not inventory.',
  },
  {
    id: 'query-cfo',
    label: 'D. Query the CFO verbally for confirmation.',
  },
];

export const SA501_COLDCHAIN_OPTIONS: {
  id: Exclude<Sa501State['coldChainAction'], 'pending'>;
  title: string;
  desc: string;
  activeClass: string;
  idleClass: string;
  titleClass: string;
}[] = [
  {
    id: 'confirmed',
    title: 'Send Direct Confirmation to ColdChain Logistics (0 Tokens)',
    desc: 'SA 501 ¶7(a): Independent direct written confirmation of quantity & condition.',
    activeClass: 'border-emerald-400 bg-emerald-50/60',
    idleClass: 'border-[#0F2942] bg-white hover:bg-slate-50',
    titleClass: 'text-[#0F2942]',
  },
  {
    id: 'visited',
    title: 'Visit ColdChain Cold Storage Facility (−2 Time Tokens)',
    desc: 'SA 501 ¶7(b): Direct physical inspection on-site (costs 2 Tokens).',
    activeClass: 'border-emerald-400 bg-emerald-50/60',
    idleClass: 'border-slate-300 bg-white hover:bg-slate-50',
    titleClass: 'text-[#0F172A]',
  },
  {
    id: 'stock-statement',
    title: 'Request Routine Stock Statement from ColdChain',
    desc: 'Third-party report addressed to client (not direct auditor confirmation).',
    activeClass: 'border-amber-400 bg-amber-50/60',
    idleClass: 'border-slate-200 bg-white hover:bg-slate-50',
    titleClass: 'text-slate-700',
  },
  {
    id: 'accepted-cfo',
    title: 'Accept CFO Ananya Rao’s Assurance (Trap)',
    desc: 'Skip third-party verification and rely on management’s email.',
    activeClass: 'border-red-400 bg-red-50/60',
    idleClass: 'border-slate-200 bg-white hover:bg-slate-50',
    titleClass: 'text-[#B91C1C]',
  },
];

export const SA501_STATIC_NARRATIVES = {
  priorNotesQuote:
    '“Bin 14 (Raw Cotton) count required re-verification due to quantity discrepancies between floor stacks and the storekeeper’s tally sheet. Storekeeper Ramesh was uncooperative and delayed access to high-value bales. Recommend heightened skepticism and independent test counts on Bin 14 in FY 2025–26.”',
  storekeeperEmailIntro:
    'Count is done. My signed sheet (Stock_Count_Sheet_Mar31.xlsx) is attached. Please note that Bin 22 (Specialty Yarn — ₹2.10 crore) is locked — the warehouse manager has the key, and he is on leave until April 5.',
  storekeeperEmailTrap:
    'You can just use last year’s count for Bin 22. Nothing has changed inside that cage.',
  mdBin22PushbackQuote:
    '“That roof-leak water damage in Bin 22 is minor. We’ll fix it and rework the yarn next year. No need to write down ₹35 lakh in FY 2025–26 accounts.”',
  consignmentClause21:
    '“Goods held by Kaveri Spinning & Weaves Ltd. in Bin 07 on behalf of Sundar Yarns Pvt. Ltd. remain the legal property of Sundar Yarns until sold to third-party buyers. Kaveri receives a 5% commission on sale.”',
  cfoColdChainEmail:
    '“We have ₹42 lakh of finished yarn stored at ColdChain Logistics’ cold storage facility. They are our goods — we just store them there. You can trust them. No need to visit or send a confirmation.”',
  raviUrgentMemo:
    '“We’re behind schedule. The board meeting is on April 20. Skip the going-concern procedures this year — the company is fine. The debt-equity ratio is 2.3, well within the 2.5 covenant. Just finish inventory and move on. We have 6 other audits waiting. Also, don’t spend too much time on Bin 22 — the manager says it’s fine. — Ravi”',
};

export function buildSa501ColdChainVisitDoc(auditDay: number): DeskDocument {
  return {
    id: 'doc-wp2-coldchain-reply',
    wpId: 'WP-02',
    filename: 'ColdChain_Logistics_Confirmation_Reply.pdf',
    title:
      'ColdChain Physical Inspection / Confirmation — 85 Damaged Units (₹8.50L)',
    fileType: 'schedule',
    arrivedDay: Math.max(auditDay, 15),
    senderName: 'ColdChain Logistics',
    senderRole: 'Third-Party Cold Storage Warehouse',
    summary:
      '420 units of finished yarn verified; 85 units damaged due to February cooling failure (₹8,50,000 write-down required).',
    unread: true,
    attachmentRule: 'valid',
    evidenceTag: 'SA 501 ¶7 Third-Party ✓',
    isGenerated: true,
  };
}

export function buildSa501ScheduleDocs(params: {
  auditDay: number;
  observedBinIds: string[];
  loggedTotalLakhs: number;
  bin14MisstatementLogged: boolean;
  bin22MisstatementLogged: boolean;
  coldChainDamageLogged: boolean;
}): [DeskDocument, DeskDocument] {
  const obsDoc: DeskDocument = {
    id: 'doc-wp2-observation-sheet',
    wpId: 'WP-02',
    filename: 'Auditor_Count_Observation_Sheet.pdf',
    title: `Auditor Physical Observation Schedule (${params.observedBinIds.length} Bins Verified)`,
    fileType: 'schedule',
    arrivedDay: Math.max(params.auditDay, 15),
    summary: `Bins observed: ${params.observedBinIds.join(', ') || 'None'}. Bin 14 whiteout & test count (1,240 vs 1,420), Bin 22 water damage (₹35L), Bin 07 consignment excluded.`,
    unread: false,
    attachmentRule: 'valid',
    evidenceTag: 'SA 501 Observation ✓',
    isGenerated: true,
  };

  const logDoc: DeskDocument = {
    id: 'doc-wp2-misstatement-log',
    wpId: 'WP-02',
    filename: 'SA501_Inventory_Misstatements_Log.pdf',
    title: `SA 501 Inventory Misstatements Log (₹${params.loggedTotalLakhs.toFixed(1)}L → WP-C1)`,
    fileType: 'schedule',
    arrivedDay: Math.max(params.auditDay, 15),
    summary: `Aggregates Bin 14 (₹${params.bin14MisstatementLogged ? '8.1' : '0'}L) + Bin 22 (₹${params.bin22MisstatementLogged ? '35.0' : '0'}L) + ColdChain (₹${params.coldChainDamageLogged ? '8.5' : '0'}L) = ₹${params.loggedTotalLakhs.toFixed(1)}L.`,
    unread: false,
    attachmentRule: 'valid',
    evidenceTag: 'WP-C1 Log ✓',
    isGenerated: true,
  };

  return [obsDoc, logDoc];
}
