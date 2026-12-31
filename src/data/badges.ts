export type BadgeGroup = 'Career' | 'Field work' | 'Real-life cases' | 'Corporate Affairs' | 'FM & AFM';
export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export type BadgeIconName =
  | 'award'
  | 'shield'
  | 'flame'
  | 'eye'
  | 'clock'
  | 'check'
  | 'sparkles'
  | 'landmark'
  | 'receipt'
  | 'package'
  | 'users'
  | 'search'
  | 'crown'
  | 'book';

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  group: BadgeGroup;
  tier: BadgeTier;
  icon: BadgeIconName;
}

export const BADGES: readonly BadgeDef[] = [
  // Career (10)
  {
    id: 'first-signoff',
    name: 'First Sign-Off',
    description: 'Pass your first specialized audit engagement or fieldwork lab.',
    group: 'Career',
    tier: 'bronze',
    icon: 'check',
  },
  {
    id: 'five-files',
    name: 'Senior Article',
    description: 'Sign off 5 distinct engagements across Deshmukh & Associates.',
    group: 'Career',
    tier: 'bronze',
    icon: 'book',
  },
  {
    id: 'ten-files',
    name: 'Audit Manager',
    description: 'Sign off 10 distinct engagements with passing review grades.',
    group: 'Career',
    tier: 'silver',
    icon: 'award',
  },
  {
    id: 'twenty-files',
    name: 'Engagement Partner',
    description: 'Sign off 20 distinct engagements across CA Inter and CA Final.',
    group: 'Career',
    tier: 'gold',
    icon: 'crown',
  },
  {
    id: 'clean-standing',
    name: 'Clean EQCR Standing',
    description: 'Hold Global Firm Audit Risk at 10 or below with at least 3 passed files.',
    group: 'Career',
    tier: 'silver',
    icon: 'shield',
  },
  {
    id: 'busy-season-survivor',
    name: 'April 15 Survivor',
    description: 'Pass the Busy Season Command Center managing 4 concurrent audits.',
    group: 'Career',
    tier: 'gold',
    icon: 'flame',
  },
  {
    id: 'high-distinction',
    name: '95+ Distinction',
    description: 'Score 95 or higher on any audit workbench or fieldwork case.',
    group: 'Career',
    tier: 'silver',
    icon: 'sparkles',
  },
  {
    id: 'perfect-score',
    name: 'Flawless Working Paper',
    description: 'Achieve a 100/100 score on any engagement.',
    group: 'Career',
    tier: 'gold',
    icon: 'crown',
  },
  {
    id: 'ethics-guardian',
    name: 'Guardian of Independence',
    description: 'Pass The Ethics Tribunal under the ICAI Code of Ethics.',
    group: 'Career',
    tier: 'silver',
    icon: 'shield',
  },
  {
    id: 'persistence-pays',
    name: 'Peer Review Turnaround',
    description: 'Replay a previously attempted engagement and improve your best score.',
    group: 'Career',
    tier: 'bronze',
    icon: 'award',
  },

  // Field work (9)
  {
    id: 'fw-vouching-pass',
    name: 'Voucher Detective',
    description: 'Sign off The Vouching Desk at Sahyadri Auto Components.',
    group: 'Field work',
    tier: 'bronze',
    icon: 'receipt',
  },
  {
    id: 'fw-stock-pass',
    name: 'Warehouse Hawk',
    description: 'Sign off the Stock Count and Cut-off Lab at Ganga Agro-Foods.',
    group: 'Field work',
    tier: 'bronze',
    icon: 'package',
  },
  {
    id: 'fw-bank-pass',
    name: 'Reconciliation Tracer',
    description: 'Sign off Bank Reconciliation Trace at Rajhans Exports.',
    group: 'Field work',
    tier: 'bronze',
    icon: 'landmark',
  },
  {
    id: 'fw-payroll-pass',
    name: 'Ghost Buster',
    description: 'Sign off The Payroll Ghost Hunt at Orbit Contact Centres.',
    group: 'Field work',
    tier: 'bronze',
    icon: 'users',
  },
  {
    id: 'fw-all-four',
    name: 'Fieldwork Specialist',
    description: 'Pass all four CA Inter Verification Desk labs (Vouching, Stock, Bank, Payroll).',
    group: 'Field work',
    tier: 'gold',
    icon: 'award',
  },
  {
    id: 'fw-zero-false-positives',
    name: 'Surgical Skepticism',
    description: 'Pass a Verification Desk case with zero false-positive flags.',
    group: 'Field work',
    tier: 'silver',
    icon: 'eye',
  },
  {
    id: 'fw-under-budget',
    name: 'Time-Budget Pro',
    description: 'Pass a Verification Desk case strictly within the audit hours budget.',
    group: 'Field work',
    tier: 'silver',
    icon: 'clock',
  },
  {
    id: 'fw-exact-classifier',
    name: 'Exact SA Taxonomy',
    description: 'Catch every planted exception with its exact category in any fieldwork lab.',
    group: 'Field work',
    tier: 'gold',
    icon: 'sparkles',
  },
  {
    id: 'fw-clean-sweep',
    name: 'Clean Sweep Working File',
    description: 'Achieve a 100% clean sweep (all flags exact, 0 false positives, all calls right, within budget).',
    group: 'Field work',
    tier: 'platinum',
    icon: 'crown',
  },

  // Real-life cases (4)
  {
    id: 'case-phantom-pass',
    name: 'Direct Confirmation Enforcer',
    description: 'Expose the fabricated cash balances in The Phantom Balance.',
    group: 'Real-life cases',
    tier: 'gold',
    icon: 'search',
  },
  {
    id: 'case-escrow-pass',
    name: 'Escrow Piercer',
    description: 'Uncover the non-existent trustee balances in The Obliging Escrow.',
    group: 'Real-life cases',
    tier: 'gold',
    icon: 'search',
  },
  {
    id: 'case-both-real',
    name: 'Forensic Hall of Fame',
    description: 'Pass both real-life-inspired CA Final fraud cases (Phantom Balance & Obliging Escrow).',
    group: 'Real-life cases',
    tier: 'platinum',
    icon: 'crown',
  },
  {
    id: 'case-real-clean-sweep',
    name: 'Zero-Escape Investigator',
    description: 'Achieve a Clean Sweep on either The Phantom Balance or The Obliging Escrow.',
    group: 'Real-life cases',
    tier: 'platinum',
    icon: 'flame',
  },

  // Corporate Affairs (10)
  {
    id: 'corp-role-locked',
    name: 'Governance Oath',
    description: 'Select your first role (Compliance Manager or Board Member) on Aarav Technologies’ Company Ledger.',
    group: 'Corporate Affairs',
    tier: 'bronze',
    icon: 'shield',
  },
  {
    id: 'corp-d1-pass',
    name: 'Incorporation Counsel',
    description: 'Pass all 4 Department 1 (Incorporation) assignments at the 7/10 standard.',
    group: 'Corporate Affairs',
    tier: 'bronze',
    icon: 'book',
  },
  {
    id: 'corp-d2-pass',
    name: 'Capital Architect',
    description: 'Pass all 5 Department 2 (Share Capital & Securities) assignments.',
    group: 'Corporate Affairs',
    tier: 'silver',
    icon: 'sparkles',
  },
  {
    id: 'corp-d3-pass',
    name: 'Treasury & Charges Guard',
    description: 'Pass all 5 Department 3 (Debentures, Deposits & Charges) assignments.',
    group: 'Corporate Affairs',
    tier: 'silver',
    icon: 'landmark',
  },
  {
    id: 'corp-meeting-first',
    name: 'First Gavel',
    description: 'Complete and save a passing Shadow Meeting Room scenario to ledger.meetings.',
    group: 'Corporate Affairs',
    tier: 'bronze',
    icon: 'award',
  },
  {
    id: 'corp-statutory-trap',
    name: 'Sec. 165 Trap Spotter',
    description: 'Catch and formally refuse the invalid Statutory Meeting demand (M7) with a passing grade.',
    group: 'Corporate Affairs',
    tier: 'gold',
    icon: 'eye',
  },
  {
    id: 'corp-shadow-master',
    name: 'Boardroom Virtuoso',
    description: 'Pass all 7 Shadow Meeting Room scenarios in Department 5.',
    group: 'Corporate Affairs',
    tier: 'gold',
    icon: 'crown',
  },
  {
    id: 'corp-dual-role',
    name: 'Both Sides of the Table',
    description: 'Complete assignments on the shared Company Ledger as BOTH Compliance Manager and Board Member.',
    group: 'Corporate Affairs',
    tier: 'gold',
    icon: 'users',
  },
  {
    id: 'corp-high-distinction',
    name: 'Honours Standard (85+)',
    description: 'Score 85/100 or higher on any Corporate Affairs assignment or Shadow Meeting Room scenario.',
    group: 'Corporate Affairs',
    tier: 'silver',
    icon: 'sparkles',
  },
  {
    id: 'corp-clean-governance',
    name: 'Model Corporate Citizen',
    description: 'Pass all live Corporate Affairs departments (Depts 1, 2, 3 & 5 Shadow Meeting Room).',
    group: 'Corporate Affairs',
    tier: 'platinum',
    icon: 'crown',
  },
  {
    id: 'corp-filing-starter',
    name: 'First Filing Sign-Off',
    description: 'Pass your first Corporate Affairs governance or filing assignment.',
    group: 'Corporate Affairs',
    tier: 'bronze',
    icon: 'receipt',
  },
  {
    id: 'corp-three-meetings',
    name: 'Minutes Specialist',
    description: 'Pass 3 distinct Shadow Meeting Room scenarios on the Company Ledger.',
    group: 'Corporate Affairs',
    tier: 'silver',
    icon: 'users',
  },

  // Career — Senior Mentor & Time Tokens (+3 → 13 total)
  {
    id: 'career-senior-first',
    name: 'First Cabin Briefing',
    description: 'Consult Senior Manager Raghav Sen using Studio Time Tokens.',
    group: 'Career',
    tier: 'bronze',
    icon: 'users',
  },
  {
    id: 'career-senior-regular',
    name: 'Senior’s Trusted Article',
    description: 'Unlock 10 briefings or topic consults with Raghav Sen across modules.',
    group: 'Career',
    tier: 'silver',
    icon: 'sparkles',
  },
  {
    id: 'career-token-hoarder',
    name: 'Time-Token Reserve',
    description: 'Hold 100 or more Studio Time Tokens in your wallet at once.',
    group: 'Career',
    tier: 'gold',
    icon: 'clock',
  },

  // Field work (+2 → 11 total)
  {
    id: 'fw-two-labs',
    name: 'Dual Lab Verifier',
    description: 'Pass any 2 CA Inter Verification Desk fieldwork labs.',
    group: 'Field work',
    tier: 'silver',
    icon: 'check',
  },
  {
    id: 'fw-speed-audit',
    name: 'Crisp Evidence Trail',
    description: 'Pass a fieldwork lab both within budget and with zero false positives.',
    group: 'Field work',
    tier: 'gold',
    icon: 'flame',
  },

  // Real-life cases (+2 → 6 total)
  {
    id: 'case-forensic-ace',
    name: 'Skepticism Benchmark',
    description: 'Score 90 or higher on any real-life-inspired CA Final fraud case.',
    group: 'Real-life cases',
    tier: 'gold',
    icon: 'eye',
  },
  {
    id: 'case-all-final-3',
    name: 'CA Final Case Veteran',
    description: 'Pass both fraud cases plus the Busy Season Command Center.',
    group: 'Real-life cases',
    tier: 'platinum',
    icon: 'shield',
  },

  // FM & AFM (8)
  {
    id: 'fm-inter-opened',
    name: 'Investor’s Desk Orientation',
    description: 'Open the CA Inter Financial Management Investor’s Desk.',
    group: 'FM & AFM',
    tier: 'bronze',
    icon: 'landmark',
  },
  {
    id: 'fm-inter-first-memo',
    name: 'First Valuation Memo',
    description: 'Complete your first graded CA Inter FM investor memo.',
    group: 'FM & AFM',
    tier: 'bronze',
    icon: 'receipt',
  },
  {
    id: 'fm-inter-five-memos',
    name: 'Capital Analyst',
    description: 'Complete 5 or more CA Inter FM investor memos.',
    group: 'FM & AFM',
    tier: 'silver',
    icon: 'award',
  },
  {
    id: 'fm-inter-l3',
    name: 'Senior FM Associate',
    description: 'Reach career level 3 or higher on the CA Inter FM Desk.',
    group: 'FM & AFM',
    tier: 'gold',
    icon: 'sparkles',
  },
  {
    id: 'fm-final-opened',
    name: 'Advisory Mandate Desk',
    description: 'Open the CA Final Advanced Financial Management Advisory Desk.',
    group: 'FM & AFM',
    tier: 'bronze',
    icon: 'book',
  },
  {
    id: 'fm-final-first-mandate',
    name: 'First Client Mandate',
    description: 'Complete your first CA Final AFM client advisory mandate.',
    group: 'FM & AFM',
    tier: 'silver',
    icon: 'check',
  },
  {
    id: 'fm-final-five-mandates',
    name: 'Deal Desk Director',
    description: 'Complete 5 or more CA Final AFM client advisory mandates.',
    group: 'FM & AFM',
    tier: 'gold',
    icon: 'crown',
  },
  {
    id: 'fm-dual-master',
    name: 'Full-Stack Finance Desk',
    description: 'Explore both the CA Inter FM Desk and the CA Final AFM Advisory Desk.',
    group: 'FM & AFM',
    tier: 'platinum',
    icon: 'crown',
  },
] as const;

export const BADGE_BY_ID: Record<string, BadgeDef> = Object.fromEntries(
  BADGES.map((b) => [b.id, b])
);
