export const INITIAL_TIME_TOKENS = 50;
export const DAILY_REFILL_AMOUNT = 15;
export const TROPHY_BONUS_TOKENS = 5;
export const TIME_TOKENS_KEY = 'ca_studio_time_tokens_v1';
export const TIME_TOKENS_EVENT = 'ca-time-tokens-changed';
const BADGE_UNLOCKED_EVENT = 'ca-practice-badge-unlocked';

export interface SeniorUnlockedNote {
  id: string;
  title: string;
  body: string;
  moduleLabel: string;
  cost: number;
  unlockedAt: string;
}

export interface SeniorMentorState {
  balance: number;
  totalEarned: number;
  totalSpent: number;
  consultCount: number;
  lastDailyClaim: string | null; // YYYY-MM-DD
  unlockedHints: Record<string, SeniorUnlockedNote>;
  visitedModules: string[];
  lastBonusToast?: { amount: number; reason: string; at: number };
}

export interface SeniorHintTier {
  id: string;
  tierLabel: string;
  title: string;
  cost: number;
  body: string;
}

export interface SeniorTopicConsult {
  id: string;
  label: string;
  cost: number;
  title: string;
  body: string;
}

export interface ModuleMentorBriefing {
  moduleKey: string;
  moduleLabel: string;
  seniorMood: string;
  greeting: string;
  tiers: SeniorHintTier[];
  topics: SeniorTopicConsult[];
}

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultState(): SeniorMentorState {
  return {
    balance: INITIAL_TIME_TOKENS,
    totalEarned: INITIAL_TIME_TOKENS,
    totalSpent: 0,
    consultCount: 0,
    lastDailyClaim: null,
    unlockedHints: {},
    visitedModules: [],
  };
}

let listenerRegistered = false;

export function ensureMentorBadgeListener(): void {
  if (listenerRegistered || typeof window === 'undefined') return;
  listenerRegistered = true;
  window.addEventListener(BADGE_UNLOCKED_EVENT, (evt: Event) => {
    const detail = (evt as CustomEvent<{ badgeIds?: string[] }>).detail;
    const count = Array.isArray(detail?.badgeIds) ? detail.badgeIds.length : 0;
    if (count > 0) {
      awardBonusTokens(
        count * TROPHY_BONUS_TOKENS,
        count === 1 ? 'New trophy unlocked' : `${count} trophies unlocked`
      );
    }
  });
}

function emitState(state: SeniorMentorState): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(TIME_TOKENS_EVENT, { detail: state }));
  }
}

export function getMentorState(): SeniorMentorState {
  ensureMentorBadgeListener();
  try {
    const raw = localStorage.getItem(TIME_TOKENS_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<SeniorMentorState>;
    return {
      balance: typeof parsed.balance === 'number' && Number.isFinite(parsed.balance)
        ? Math.max(0, Math.floor(parsed.balance))
        : INITIAL_TIME_TOKENS,
      totalEarned: typeof parsed.totalEarned === 'number' ? Math.max(INITIAL_TIME_TOKENS, Math.floor(parsed.totalEarned)) : INITIAL_TIME_TOKENS,
      totalSpent: typeof parsed.totalSpent === 'number' ? Math.max(0, Math.floor(parsed.totalSpent)) : 0,
      consultCount: typeof parsed.consultCount === 'number' ? Math.max(0, Math.floor(parsed.consultCount)) : 0,
      lastDailyClaim: typeof parsed.lastDailyClaim === 'string' ? parsed.lastDailyClaim : null,
      unlockedHints: parsed.unlockedHints && typeof parsed.unlockedHints === 'object' ? parsed.unlockedHints : {},
      visitedModules: Array.isArray(parsed.visitedModules)
        ? parsed.visitedModules.filter((v): v is string => typeof v === 'string')
        : [],
    };
  } catch {
    return defaultState();
  }
}

function saveMentorState(state: SeniorMentorState): void {
  try {
    localStorage.setItem(TIME_TOKENS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors
  }
  emitState(state);
}

export function canClaimDailyRefill(state?: SeniorMentorState): boolean {
  const s = state ?? getMentorState();
  return s.lastDailyClaim !== todayKey();
}

export function claimDailyRefill(): {
  ok: boolean;
  added: number;
  state: SeniorMentorState;
} {
  const state = getMentorState();
  const today = todayKey();
  if (state.lastDailyClaim === today) {
    return { ok: false, added: 0, state };
  }
  const next: SeniorMentorState = {
    ...state,
    balance: state.balance + DAILY_REFILL_AMOUNT,
    totalEarned: state.totalEarned + DAILY_REFILL_AMOUNT,
    lastDailyClaim: today,
    lastBonusToast: {
      amount: DAILY_REFILL_AMOUNT,
      reason: 'Daily Tea Break refill',
      at: Date.now(),
    },
  };
  saveMentorState(next);
  return { ok: true, added: DAILY_REFILL_AMOUNT, state: next };
}

export function awardBonusTokens(amount: number, reason: string): SeniorMentorState {
  const state = getMentorState();
  const safeAmount = Math.max(0, Math.floor(amount));
  if (safeAmount === 0) return state;
  const next: SeniorMentorState = {
    ...state,
    balance: state.balance + safeAmount,
    totalEarned: state.totalEarned + safeAmount,
    lastBonusToast: {
      amount: safeAmount,
      reason,
      at: Date.now(),
    },
  };
  saveMentorState(next);
  return next;
}

export function unlockSeniorHint(params: {
  hintId: string;
  cost: number;
  title: string;
  body: string;
  moduleLabel: string;
}): {
  ok: boolean;
  alreadyUnlocked: boolean;
  reason?: string;
  note?: SeniorUnlockedNote;
  state: SeniorMentorState;
} {
  const state = getMentorState();
  const existing = state.unlockedHints[params.hintId];
  if (existing) {
    return { ok: true, alreadyUnlocked: true, note: existing, state };
  }
  const cost = Math.max(0, Math.floor(params.cost));
  if (state.balance < cost) {
    return {
      ok: false,
      alreadyUnlocked: false,
      reason: `Need ${cost} Time Tokens (you have ${state.balance}). Claim your Daily Tea Break or unlock a trophy for +${TROPHY_BONUS_TOKENS}.`,
      state,
    };
  }
  const note: SeniorUnlockedNote = {
    id: params.hintId,
    title: params.title,
    body: params.body,
    moduleLabel: params.moduleLabel,
    cost,
    unlockedAt: new Date().toISOString(),
  };
  const next: SeniorMentorState = {
    ...state,
    balance: state.balance - cost,
    totalSpent: state.totalSpent + cost,
    consultCount: state.consultCount + 1,
    unlockedHints: {
      ...state.unlockedHints,
      [params.hintId]: note,
    },
  };
  saveMentorState(next);
  return { ok: true, alreadyUnlocked: false, note, state: next };
}

export function recordModuleVisit(moduleKey: string): SeniorMentorState {
  const state = getMentorState();
  if (state.visitedModules.includes(moduleKey)) {
    return state;
  }
  const next: SeniorMentorState = {
    ...state,
    visitedModules: [...state.visitedModules, moduleKey],
  };
  saveMentorState(next);
  return next;
}

export function getRecentNotes(state?: SeniorMentorState, limit = 8): SeniorUnlockedNote[] {
  const s = state ?? getMentorState();
  return Object.values(s.unlockedHints)
    .sort((a, b) => (a.unlockedAt < b.unlockedAt ? 1 : -1))
    .slice(0, limit);
}

const DEFAULT_TOPICS = (moduleKey: string, traps: string, refs: string, strategy: string): SeniorTopicConsult[] => [
  {
    id: `${moduleKey}:topic-traps`,
    label: 'Red-Flag Traps',
    cost: 4,
    title: 'Common Traps Reviewers Catch First',
    body: traps,
  },
  {
    id: `${moduleKey}:topic-refs`,
    label: 'Sections & Formulas',
    cost: 4,
    title: 'Quick Statutory & Formula Sheet',
    body: refs,
  },
  {
    id: `${moduleKey}:topic-time`,
    label: 'Time Strategy',
    cost: 4,
    title: 'How to Pace This Module',
    body: strategy,
  },
];

export function resolveModuleBriefing(params: {
  activeScreen: string;
  activeClientId?: string;
  activeClauseCategory?: string;
}): ModuleMentorBriefing {
  const { activeScreen, activeClientId, activeClauseCategory } = params;

  if (activeScreen === 'desk') {
    return {
      moduleKey: 'desk',
      moduleLabel: 'Statutory Audit Desk',
      seniorMood: 'Reviewing your working papers',
      greeting: 'Close your engagement file cleanly: establish materiality first, verify assertions before conclusions, and match your opinion wording to unresolved misstatements.',
      tiers: [
        {
          id: 'desk:t1',
          tierLabel: 'Quick Nudge',
          title: 'Working-Paper Triage',
          cost: 3,
          body: 'Separate facts that are merely immaterial timing differences from pervasive misstatements or scope limitations. Check every footnote and ledger attachment before locking your opinion.',
        },
        {
          id: 'desk:t2',
          tierLabel: 'Senior Checklist',
          title: 'SA 200–706 Sign-Off Pass',
          cost: 6,
          body: '1) Verify SA 320 materiality benchmark & performance materiality. 2) Cross-check SA 500/505 external confirmations against book balances. 3) Reconcile SA 540 estimates & related parties (SA 550). 4) Confirm SA 570 going concern triggers. 5) Pick Unmodified, Qualified, Adverse, or Disclaimer strictly on Material vs. Pervasive.',
        },
        {
          id: 'desk:t3',
          tierLabel: 'Partner-Ready Breakdown',
          title: 'Opinion & Emphasis Matrix',
          cost: 10,
          body: 'Use Emphasis of Matter (SA 706) ONLY when a matter is adequately disclosed and NOT a misstatement. Material + Not Pervasive = Qualified (SA 705). Material + Pervasive with sufficient evidence = Adverse. Unable to obtain sufficient evidence + Pervasive = Disclaimer. Never forget the 18-digit UDIN deadline (within 60 days of signing).',
        },
      ],
      topics: DEFAULT_TOPICS(
        'desk',
        'Do not confuse a disclosure issue adequately shown in notes (EoM) with a misstatement (Qualified/Adverse). Also watch management refusal to send bank confirmations — that is a scope limitation.',
        'SA 315 (Risk), SA 320 (Materiality), SA 330 (Responses), SA 501 (Inventory), SA 505 (Confirmations), SA 560 (Subsequent Events), SA 570 (Going Concern), SA 705/706 (Modified Opinions & EoM).',
        'Spend the first 30% reading all exhibits and flagging numeric mismatches, 45% verifying SA citations and documentation, and 25% reviewing the final opinion rationale.'
      ),
    };
  }

  if (activeScreen === 'sa330') {
    return {
      moduleKey: 'sa330',
      moduleLabel: 'SA 330 · Control Room',
      seniorMood: 'Checking your test-of-controls mix',
      greeting: 'Balance Nature, Timing, and Extent under SA 330. Never rely on controls alone when inherent risk is significant.',
      tiers: [
        {
          id: 'sa330:t1',
          tierLabel: 'Quick Nudge',
          title: 'RMM vs. Procedure Mix',
          cost: 3,
          body: 'Higher Risk of Material Misstatement demands stronger substantive evidence — closer to year-end, larger sample extent, and inspection/reperformance over inquiry alone.',
        },
        {
          id: 'sa330:t2',
          tierLabel: 'Senior Checklist',
          title: 'Control Reliance Rules',
          cost: 6,
          body: '1) Inquiry alone is NEVER sufficient to test operating effectiveness. 2) If a control fails, evaluate compensating controls before expanding substantive testing. 3) Always pair significant risks with substantive procedures (tests of details where appropriate). 4) Reserve time tokens for high-exposure assertions.',
        },
        {
          id: 'sa330:t3',
          tierLabel: 'Partner-Ready Breakdown',
          title: 'Optimal Risk-Budget Blueprint',
          cost: 10,
          body: 'Prioritize assertions carrying fraud presumption (revenue recognition & management override under SA 240). Spend heavier tokens on external confirmation, cut-off testing, and reperformance on material balances; keep analytical procedures for lower-risk predictable payroll/rent accounts.',
        },
      ],
      topics: DEFAULT_TOPICS(
        'sa330',
        'Over-relying on inquiry or prior-year control testing without checking ITGCs or changes in key personnel triggers automatic review notes.',
        'SA 315 (Control Environment & RMM), SA 330 (ToC vs. Substantive), SA 520 (Substantive Analytical Procedures), SA 530 (Sampling).',
        'Map high-risk assertions first, allocate 65% of your action budget to them, and keep a reserve slot for year-end roll-forward tests.'
      ),
    };
  }

  if (activeScreen === 'clause-checker') {
    const label = activeClauseCategory === 'ethics'
      ? 'Ethics Clause Checker'
      : activeClauseCategory === 'company'
        ? 'Companies Act Clause Checker'
        : 'CARO 2020 Clause Checker';
    return {
      moduleKey: `clause-${activeClauseCategory ?? 'caro'}`,
      moduleLabel: label,
      seniorMood: 'Verifying schedules & statutory limits',
      greeting: 'Read the exact threshold, time window, and schedule before tapping Compliant vs. Non-Compliant. One missed exception changes the clause.',
      tiers: [
        {
          id: `clause-${activeClauseCategory ?? 'caro'}:t1`,
          tierLabel: 'Quick Nudge',
          title: 'Threshold Scan',
          cost: 3,
          body: 'Look for qualifying exemptions (paid-up capital, turnover, borrowings, small/OPC status), exact day counts (e.g., 6 months arrears, 30 days filing, 60 days UDIN), and Schedule I vs. Schedule II distinctions.',
        },
        {
          id: `clause-${activeClauseCategory ?? 'caro'}:t2`,
          tierLabel: 'Senior Checklist',
          title: 'Precision Verification Pass',
          cost: 6,
          body: activeClauseCategory === 'ethics'
            ? 'Check First Schedule (generally Council/Board of Discipline — e.g., contingent/percentage fees under Clause 10 Part I First Schedule, advertising/soliciting) vs. Second Schedule (Disciplinary Committee — e.g., gross negligence, confidentiality breach, failing to disclose material facts).'
            : activeClauseCategory === 'company'
              ? 'Verify Sec. 139–148 appointment, rotation, casual vacancy (30 days), disqualifications under Sec. 141(3), and Sec. 143(12) fraud reporting thresholds (₹1 crore to Central Government in ADT-4).'
              : 'Verify CARO 2020 applicability first, then check clause 3(i) PPE & title deeds, 3(ii) working capital > ₹5 cr, 3(iii) loans/guarantees, 3(vii) undisputed statutory dues > 6 months, and 3(xi) fraud reporting.',
        },
        {
          id: `clause-${activeClauseCategory ?? 'caro'}:t3`,
          tierLabel: 'Partner-Ready Breakdown',
          title: 'High-Frequency Citation Matrix',
          cost: 10,
          body: 'Always justify conclusions in 3 steps: (1) Fact trigger in the exhibit, (2) Exact statutory clause/section + quantitative threshold, (3) Reporting consequence (adverse remark in CARO, ADT-4 filing, resignation in ADT-3, or disciplinary misconduct classification). Remember mandatory 18-digit UDIN within 60 days.',
        },
      ],
      topics: DEFAULT_TOPICS(
        `clause-${activeClauseCategory ?? 'caro'}`,
        'Classic exam trap: swapping First Schedule vs. Second Schedule in ethics questions, or ignoring ₹5 crore working capital limits and disputed vs. undisputed statutory dues in CARO 2020.',
        'CA Act 1949 (First & Second Schedules), Companies Act 2013 (Secs. 139–148, 185, 186), CARO 2020 Clauses 3(i)–3(xxi), UDIN (18 digits, 60 days).',
        'Lock in obvious threshold violations first to build confidence, then re-read borderline items for exemptions or carve-outs.'
      ),
    };
  }

  if (activeScreen === 'ca-final') {
    return {
      moduleKey: 'ca-final',
      moduleLabel: 'CA Final Command Center',
      seniorMood: 'Overseeing partner-level files',
      greeting: 'Think like a signing partner: weigh group materiality, component auditors (SA 600), ethics threats, and regulatory exposure simultaneously.',
      tiers: [
        {
          id: 'ca-final:t1',
          tierLabel: 'Quick Nudge',
          title: 'Partner Risk Triage',
          cost: 3,
          body: 'Tackle the highest Global Audit Risk files first — unresolved cash confirmations, bank/NBFC provisioning gaps, and independence breaches escalate fastest.',
        },
        {
          id: 'ca-final:t2',
          tierLabel: 'Senior Checklist',
          title: 'EQCR Pre-Sign Review',
          cost: 6,
          body: 'Check: (1) SQC 1 / SA 220 engagement partner review notes cleared; (2) SA 240 fraud triggers & management override tested; (3) SA 600/610/620 reliance documented; (4) Direct independent confirmation sent without management interference.',
        },
        {
          id: 'ca-final:t3',
          tierLabel: 'Partner-Ready Breakdown',
          title: 'Multi-Engagement Priority Playbook',
          cost: 10,
          body: 'Sequence high-penalty regulatory files (Bank/NBFC/Forensic) before routine filings. Never allow a client to route external confirmations through their own email or courier. Document written communication to Those Charged With Governance (SA 260/265) for every material deficiency.',
        },
      ],
      topics: DEFAULT_TOPICS(
        'ca-final',
        'Accepting management-prepared balance confirmations or letting client deadlines override EQCR sign-off destroys audit quality standing.',
        'SQC 1, SA 220, SA 240, SA 260/265, SA 505, SA 570, SA 600/610/620, Sec. 143(12) ADT-4.',
        'Complete fraud and cash-confirmation cases first for maximum risk reduction before opening multi-client busy season runs.'
      ),
    };
  }

  if (activeScreen === 'specialized') {
    const isCorp = activeClientId === 'corp-affairs';
    const isFieldwork = activeClientId?.startsWith('fw-');
    const isCase = activeClientId?.startsWith('case-');

    if (isCorp) {
      return {
        moduleKey: 'corp-affairs',
        moduleLabel: 'Corporate Affairs & Boardroom',
        seniorMood: 'Reviewing filings & board minutes',
        greeting: 'Check statutory timelines, quorum, ordinary vs. special resolution thresholds, and related-party disclosures before locking any filing or minute.',
        tiers: [
          {
            id: 'corp:t1',
            tierLabel: 'Quick Nudge',
            title: 'Resolution & Notice Check',
            cost: 3,
            body: 'Verify clear notice days (7 days for Board Meeting, 21 clear days for General Meeting), quorum rules, and whether interested directors stayed out of voting.',
          },
          {
            id: 'corp:t2',
            tierLabel: 'Senior Checklist',
            title: 'Companies Act Compliance Pass',
            cost: 6,
            body: '1) Incorporation: SPICe+, INC-20A (180 days), Sec. 10A. 2) Share Capital: PAS-3 allotment, SH-7, Sec. 62 rights/ESOP. 3) Charges: CHG-1 within 30 days (+ extensions). 4) Meetings: Sec. 173 (4 BM/yr, max 120-day gap), MGT-14 within 30 days for special resolutions.',
          },
          {
            id: 'corp:t3',
            tierLabel: 'Partner-Ready Breakdown',
            title: 'Boardroom Trap Defuser',
            cost: 10,
            body: 'Always distinguish obsolete 1956 Act provisions (like mandatory Statutory Meeting!) from Companies Act, 2013 requirements. Verify Sec. 165 directorship caps (max 20 total / 10 public), Sec. 184(2) interest disclosure, and Sec. 188 arm’s-length ordinary-course exemptions.',
          },
        ],
        topics: DEFAULT_TOPICS(
          'corp-affairs',
          'Watch out for fake statutory demands (e.g., Statutory Meeting under old Act), missing MGT-14 filings, and counting interested directors toward quorum.',
          'Secs. 4, 10A, 42, 62, 77 (Charges), 101–122 (GM), 165, 173–174 (BM), 184, 185, 186, 188.',
          'Match the transaction type to the exact form & day count first, then verify whether board approval alone suffices or a special resolution is required.'
        ),
      };
    }

    if (isFieldwork || isCase) {
      return {
        moduleKey: `sp-${activeClientId}`,
        moduleLabel: isCase ? 'Forensic Fraud Investigation' : 'Verification Desk Lab',
        seniorMood: 'Inspecting source vouchers & logs',
        greeting: isCase
          ? 'Follow the cash trail, not the spreadsheet. Compare independent third-party records directly against the ledger.'
          : 'Aim for zero false positives: flag genuine exceptions with their exact SA taxonomy and leave valid supporting documents untouched.',
        tiers: [
          {
            id: `sp-${activeClientId}:t1`,
            tierLabel: 'Quick Nudge',
            title: 'Exception Screening Clue',
            cost: 3,
            body: 'Cross-check dates (period cut-off), serial numbers (gaps or duplicates), approval signatures (missing or after-the-fact), and exact counterparty names/bank accounts.',
          },
          {
            id: `sp-${activeClientId}:t2`,
            tierLabel: 'Senior Checklist',
            title: 'Four-Point Evidence Check',
            cost: 6,
            body: '1) Occurrence/Existence: does an independent external doc back it? 2) Completeness: any unrecorded liabilities or omitted slips? 3) Accuracy/Valuation: tax/freight/discount math and FX rates. 4) Cut-off: right side of 31 March?',
          },
          {
            id: `sp-${activeClientId}:t3`,
            tierLabel: 'Partner-Ready Breakdown',
            title: 'Clean-Sweep Methodology',
            cost: 10,
            body: 'Tag anomalies in two passes: Pass 1 checks hard math, dates, and duplicates; Pass 2 checks authority, related-party bank accounts, ghost employees, and altered PDFs. Only flag items where documentary evidence clearly contradicts an assertion — that protects your zero-false-positive bonus and budget.',
          },
        ],
        topics: DEFAULT_TOPICS(
          `sp-${activeClientId}`,
          'Flagging clean items costs precision points, while missing a date cut-off shift (31 March vs 1 April) costs your Clean Sweep.',
          'SA 230 (Documentation), SA 500 (Audit Evidence), SA 501 (Inventory), SA 505 (Confirmations), SA 530 (Sampling).',
          'Scan every line item once cleanly, shortlist suspects, and verify each suspect against its linked source attachment before submitting.'
        ),
      };
    }

    return {
      moduleKey: `sp-${activeClientId ?? 'default'}`,
      moduleLabel: 'Specialized Audit Workbench',
      seniorMood: 'Standing by for review',
      greeting: 'Read the regulatory framework specific to this engagement before making any materiality or reporting call.',
      tiers: [
        {
          id: `sp-${activeClientId ?? 'default'}:t1`,
          tierLabel: 'Quick Nudge',
          title: 'Scope & Statute Reminder',
          cost: 3,
          body: 'Anchor every conclusion to the client’s specific regulator (RBI/IRDAI/MCA/Charity Commissioner) rather than generic corporate rules.',
        },
        {
          id: `sp-${activeClientId ?? 'default'}:t2`,
          tierLabel: 'Senior Checklist',
          title: 'Key Focus Areas',
          cost: 6,
          body: 'Verify classification & provisioning norms, statutory reserve transfers, internal control weaknesses, and any non-compliances requiring separate annexure reporting.',
        },
        {
          id: `sp-${activeClientId ?? 'default'}:t3`,
          tierLabel: 'Partner-Ready Breakdown',
          title: 'Structured Review Approach',
          cost: 10,
          body: 'Document every exception as: (1) Area & Reference, (2) Quantified Financial Impact, (3) Applicable Standard/Direction, (4) Recommended Adjustment or Modification. Keep your audit risk low by escalating fraud indicators immediately.',
        },
      ],
      topics: DEFAULT_TOPICS(
        `sp-${activeClientId ?? 'default'}`,
        'Applying standard corporate audit assumptions to banks, NBFCs, NGOs, or forensic mandates leads to missed sector-specific misstatements.',
        'SA 240, SA 250, SA 315, SA 540, SA 570, and sector directions (e.g., RBI IRAC norms, Form 10B/10BB where applicable).',
        'Lock in mandatory sector disclosures first, then dive into high-value sample exceptions.'
      ),
    };
  }

  if (activeScreen === 'fm-inter') {
    return {
      moduleKey: 'fm-inter',
      moduleLabel: 'CA Inter FM · Investor’s Desk',
      seniorMood: 'Sanity-checking your ratios & NPV',
      greeting: 'State your cash-flow convention up front (tax shield, depreciation, salvage, working capital release) so every valuation memo defends cleanly.',
      tiers: [
        {
          id: 'fm-inter:t1',
          tierLabel: 'Quick Nudge',
          title: 'Formula Sanity Check',
          cost: 3,
          body: 'Double-check whether the discount rate is post-tax (matching post-tax cash flows), verify preference dividend tax rules, and remember working capital comes back at terminal year.',
        },
        {
          id: 'fm-inter:t2',
          tierLabel: 'Senior Checklist',
          title: 'Capital & WACC Walkthrough',
          cost: 6,
          body: '1) Kd = I(1 − t) adjusted for flotation/redemption. 2) Ke = D1/P0 + g (DDM) or Rf + β(Rm − Rf) (CAPM). 3) Market-value weights beat book-value weights when given. 4) For NPV, include incremental cash flows only — ignore sunk costs and allocated overheads.',
        },
        {
          id: 'fm-inter:t3',
          tierLabel: 'Partner-Ready Breakdown',
          title: 'Leverages & Dividend Playbook',
          cost: 10,
          body: 'Link DOL = Contribution/EBIT, DFL = EBIT/(EBIT − Int − PD/(1−t)), and DCL = DOL × DFL to earnings volatility. Compare Walter & Gordon (r vs Ke) against MM irrelevance assumptions. In Working Capital, compute Net Operating Cycle = RM + WIP + FG + Debtors − Creditors days cleanly.',
        },
      ],
      topics: DEFAULT_TOPICS(
        'fm-inter',
        'Using D0 instead of D1 = D0(1+g), forgetting depreciation tax shield on incremental capex, or mixing book weights when market values are available.',
        'WACC, NPV/IRR/PI, DOL/DFL/DCL, Walter/Gordon/MM models, Operating Cycle & EOQ (Standard Exam Formula conventions).',
        'Write inputs & cash-flow timeline first before computing ratios so sign errors pop out immediately.'
      ),
    };
  }

  if (activeScreen === 'fm-final-advisory') {
    return {
      moduleKey: 'fm-final-advisory',
      moduleLabel: 'CA Final AFM · Advisory Desk',
      seniorMood: 'Stress-testing your advisory mandate',
      greeting: 'Balance quantitative pricing with governance, ethics, and client relationship impact — every cycle counts toward firm economics and promotions.',
      tiers: [
        {
          id: 'fm-final:t1',
          tierLabel: 'Quick Nudge',
          title: 'Mandate & Cycle Triage',
          cost: 3,
          body: 'Watch your 6 action slots per cycle: resolve expiring client mandates before accepting low-margin work, and check compliance flags before advancing the cycle.',
        },
        {
          id: 'fm-final:t2',
          tierLabel: 'Senior Checklist',
          title: 'AFM Core Pricing Checklist',
          cost: 6,
          body: '1) Derivatives: check basis, hedge ratio, and MTM margin calls. 2) Forex: compare Forward vs. Money Market Hedge using covered interest parity. 3) Valuation/M&A: match FCFF↔WACC and FCFE↔Ke, separate synergy value from swap-ratio dilution. 4) Risk: verify VaR confidence level & time scaling (√t).',
        },
        {
          id: 'fm-final:t3',
          tierLabel: 'Partner-Ready Breakdown',
          title: 'Cycle-End Economics & Ethics Guide',
          cost: 10,
          body: 'Protect capital adequacy and team morale — burnout events compound across cycles. In adversarial client challenges, refuse aggressive assumptions that distort valuation fairness; regulatory penalties hit far harder than one lost retainer. Prioritize repeat-client relationships with strong risk-adjusted fees.',
        },
      ],
      topics: DEFAULT_TOPICS(
        'fm-final-advisory',
        'Discounting FCFF at Ke instead of WACC, inverting spot/forward FX quotes (bid vs. ask), or advancing a cycle with unreviewed regulatory compliance flags.',
        'BSOPM / Binomial, Futures Hedge Ratio, Covered Interest Parity, FCFF/FCFE, Swap Ratio & EPS Accretion, VaR (Z·σ·√t), Beta Unlever/Relever.',
        'Reserve 1–2 action slots per cycle for senior review and ethics checks before closing the cycle into your Post-Mortem Report.'
      ),
    };
  }

  // studio / home default
  return {
    moduleKey: activeScreen === 'home' ? 'home' : 'studio',
    moduleLabel: activeScreen === 'home' ? 'Audit Hub' : 'Chartered Seed Studio',
    seniorMood: 'Ready to brief you',
    greeting: 'Welcome to the firm. You start with 50 Studio Time Tokens — spend them with me inside any module for quick nudges, checklists, or partner-ready breakdowns.',
    tiers: [
      {
        id: 'studio:t1',
        tierLabel: 'Quick Nudge',
        title: 'Best Starting Order',
        cost: 3,
        body: 'Begin on CA Inter with The Audit Desk (full statutory simulation), then knock out Vouching & Stock Verification Labs before trying Clause Checker drills and FM Investor’s Desk.',
      },
      {
        id: 'studio:t2',
        tierLabel: 'Senior Checklist',
        title: 'Token & Trophy Strategy',
        cost: 6,
        body: 'You earn +5 Studio Time Tokens for EVERY trophy you unlock (50 total in the Trophy Room), plus +15 tokens once per day from the Daily Tea Break button right here. Unlocked briefings stay saved free forever.',
      },
      {
        id: 'studio:t3',
        tierLabel: 'Partner-Ready Breakdown',
        title: 'CA Inter → CA Final Study Track',
        cost: 10,
        body: 'Master concepts in three loops: (1) Practice the free Audit Desk & FM Investor’s Desk to build muscle memory, (2) Switch to CA Final when comfortable with materiality & standards to tackle Forensic Cases & AFM mandates, (3) Export a JSON backup from the header periodically so your local progress stays safe.',
      },
    ],
    topics: DEFAULT_TOPICS(
      'studio',
      'Skipping straight to CA Final fraud cases without warming up on SA 330 and Clause Checker slows down your Clean Sweep rate.',
      '50 Trophies across Career (13), Field work (11), Real-life cases (6), Corporate Affairs (12), and FM & AFM (8). Every trophy grants +5 Tokens.',
      'Use your active level switcher (CA Inter / CA Final) to stay focused on one exam syllabus per session, and call me anytime from the bottom-right pill.'
    ),
  };
}
