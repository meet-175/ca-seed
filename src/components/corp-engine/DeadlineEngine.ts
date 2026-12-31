import type { CompanyLedger, ExecuteFilingSpec, ExecuteSubmission } from '../../types/corp/companyLedger';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';

/** Parse ISO YYYY-MM-DD safely in UTC to avoid timezone off-by-one bugs */
export function parseIsoDate(iso: string): Date | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function formatIsoDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(eventDateIso: string, days: number): string {
  const parsed = parseIsoDate(eventDateIso);
  if (!parsed) return eventDateIso;
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return formatIsoDate(parsed);
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const from = parseIsoDate(fromIso);
  const to = parseIsoDate(toIso);
  if (!from || !to) return 0;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((to.getTime() - from.getTime()) / msPerDay);
}

export function formatDisplayDate(iso?: string): string {
  if (!iso || iso === 'PENDING') return 'Pending';
  const parsed = parseIsoDate(iso);
  if (!parsed) return iso;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export interface DeadlineEvaluation {
  score: number; // 0 to 20
  formsCorrect: boolean;
  trapTriggered: boolean;
  dueDateCorrect: boolean;
  secondaryCheckCorrect: boolean;
  expectedDueDate: string | null;
  dayDifference: number | null;
  feedback: string;
}

export function evaluateDeadlineAndExecution(
  spec: ExecuteFilingSpec,
  submission: ExecuteSubmission,
  ledger?: CompanyLedger
): DeadlineEvaluation {
  if (spec.mode === 'board-decision') {
    const chosen = spec.decisionOptions?.find((o) => o.id === submission.boardDecisionId);
    const hasJustification = (submission.justificationText ?? '').trim().length >= 40;
    const kwHits = (spec.justificationKeywords ?? []).filter((kw) =>
      (submission.justificationText ?? '').toLowerCase().includes(kw.toLowerCase())
    );
    const kwRatio =
      spec.justificationKeywords && spec.justificationKeywords.length > 0
        ? kwHits.length / spec.justificationKeywords.length
        : 1;

    if (!chosen) {
      return {
        score: 0,
        formsCorrect: false,
        trapTriggered: false,
        dueDateCorrect: false,
        secondaryCheckCorrect: false,
        expectedDueDate: spec.expectedDaysFromEvent
          ? addDaysIso(spec.eventDate, spec.expectedDaysFromEvent)
          : null,
        dayDifference: null,
        feedback: 'No board decision was recorded.',
      };
    }

    const isOptionCompliant =
      spec.getCorrectOptionId && ledger
        ? chosen.id === spec.getCorrectOptionId(ledger)
        : chosen.isCompliant;

    let score = 0;
    if (isOptionCompliant) {
      score += 11;
    } else {
      score += 0;
    }

    if (spec.requireJustification) {
      if (hasJustification) {
        score += Math.round(5 * kwRatio);
      }
    } else {
      score += 5;
    }

    let dueDateCorrect = true;
    let expectedDueDate: string | null = null;
    let dayDifference: number | null = null;

    if (spec.expectedDaysFromEvent !== undefined && !spec.noDeadlineRequired) {
      expectedDueDate = addDaysIso(spec.eventDate, spec.expectedDaysFromEvent);
      if (submission.calculatedDueDate) {
        dayDifference = diffDaysIso(expectedDueDate, submission.calculatedDueDate);
        dueDateCorrect = dayDifference === 0;
        if (dueDateCorrect) score += 4;
        else if (!CORP_DIFFICULTY_PROFILE.strictExactDeadline && Math.abs(dayDifference) <= 2) score += 2;
      } else {
        dueDateCorrect = false;
      }
    } else {
      score += 4;
    }

    score = Math.max(0, Math.min(20, score));
    const contextualFeedback =
      spec.getCorrectOptionId && ledger && isOptionCompliant !== chosen.isCompliant
        ? isOptionCompliant
          ? 'Correct under the current company type on the ledger: after conversion to Public, Sec. 180(1)(c) applies and requires a Special Resolution + MGT-14.'
          : 'Incorrect under the current company type on the ledger: after conversion to Public, GSR 464(E) no longer exempts the company — Sec. 180(1)(c) SR + MGT-14 is required.'
        : chosen.feedback;
    return {
      score,
      formsCorrect: isOptionCompliant,
      trapTriggered: !isOptionCompliant,
      dueDateCorrect,
      secondaryCheckCorrect: true,
      expectedDueDate,
      dayDifference,
      feedback: contextualFeedback + (dueDateCorrect ? '' : ` Expected statutory date: ${formatDisplayDate(expectedDueDate ?? undefined)}.`),
    };
  }

  // Filing mode
  const selected = new Set(submission.selectedForms);
  const expected = spec.expectedForms ?? [];
  const forbidden = spec.forbiddenForms ?? [];

  const trapTriggered = forbidden.some((f) => selected.has(f));
  const matchedExpected = expected.filter((f) => selected.has(f)).length;
  const extraNonExpected = submission.selectedForms.filter((f) => !expected.includes(f)).length;

  let formPoints = 0;
  if (expected.length > 0) {
    formPoints = Math.round((matchedExpected / expected.length) * 10) - extraNonExpected * 4;
    if (trapTriggered) formPoints = 0;
    formPoints = Math.max(0, formPoints);
  } else {
    formPoints = 10;
  }

  let dueDateCorrect = true;
  let expectedDueDate: string | null = null;
  let dayDifference: number | null = null;
  let datePoints = 0;

  if (spec.expectedDaysFromEvent !== undefined && !spec.noDeadlineRequired) {
    expectedDueDate = addDaysIso(spec.eventDate, spec.expectedDaysFromEvent);
    if (submission.calculatedDueDate) {
      dayDifference = diffDaysIso(expectedDueDate, submission.calculatedDueDate);
      dueDateCorrect = dayDifference === 0;
      if (dueDateCorrect) {
        datePoints = spec.secondaryDaysCheck ? 6 : 10;
      } else if (!CORP_DIFFICULTY_PROFILE.strictExactDeadline && Math.abs(dayDifference) <= 1) {
        datePoints = spec.secondaryDaysCheck ? 3 : 5;
      } else if (Math.abs(dayDifference) <= 2) {
        datePoints = 2;
      }
    } else {
      dueDateCorrect = false;
      datePoints = 0;
    }
  } else {
    datePoints = spec.secondaryDaysCheck ? 6 : 10;
  }

  let secondaryCheckCorrect = true;
  let secondaryPoints = 0;
  if (spec.secondaryDaysCheck) {
    secondaryCheckCorrect =
      Number(submission.secondaryDaysInput) === spec.secondaryDaysCheck.expectedDays;
    secondaryPoints = secondaryCheckCorrect ? 4 : 0;
  }

  const totalScore = Math.max(0, Math.min(20, formPoints + datePoints + secondaryPoints));
  const formsCorrect = matchedExpected === expected.length && extraNonExpected === 0 && !trapTriggered;

  const notes: string[] = [];
  if (trapTriggered) {
    const traps = forbidden.filter((f) => selected.has(f)).join(', ');
    notes.push(`Trap form selected (${traps}) — inapplicable under current Companies Act.`);
  } else if (!formsCorrect) {
    notes.push(`Expected form(s): ${expected.join(' + ')}.`);
  } else {
    notes.push(`Correct form selection (${expected.join(' + ')}).`);
  }

  if (expectedDueDate) {
    if (dueDateCorrect) {
      notes.push(`Due date exact (${formatDisplayDate(expectedDueDate)}).`);
    } else {
      notes.push(
        `Due date mismatch — expected ${formatDisplayDate(expectedDueDate)} (${spec.expectedDaysFromEvent} days from ${formatDisplayDate(spec.eventDate)}).`
      );
    }
  }

  if (spec.secondaryDaysCheck) {
    notes.push(
      secondaryCheckCorrect
        ? `Extension check correct (${spec.secondaryDaysCheck.expectedDays} days).`
        : `Extension check incorrect — expected ${spec.secondaryDaysCheck.expectedDays} days.`
    );
  }

  return {
    score: totalScore,
    formsCorrect,
    trapTriggered,
    dueDateCorrect,
    secondaryCheckCorrect,
    expectedDueDate,
    dayDifference,
    feedback: notes.join(' '),
  };
}

// ============================================================
// Department 2 Small Domain Helpers (Share Capital & Securities)
// ============================================================

/**
 * Computes listed-company bonus issue completion deadline from Board approval date
 * under SEBI (ICDR) Reg. 295(1): 15 days where no shareholder approval is required,
 * or 2 months (~60 days) where shareholder approval is required.
 * (Note: Under Companies Act Sec. 63 / Rule 14, there is no 60/180-day completion cap —
 * only non-withdrawal post-Board announcement. The old 6-month AGM rule was abolished in 2018.)
 */
export function calculateBonusIssueDueDate(
  boardMeetingDateIso: string,
  requiresShareholderApproval = false
): string {
  return addDaysIso(boardMeetingDateIso, requiresShareholderApproval ? 60 : 15);
}

/**
 * Computes Capital Redemption Reserve (CRR) transfer on buy-back out of free
 * reserves or securities premium. Sec. 69(1) mandates 100% of nominal value.
 */
export function calculateBuybackCrrTransfer(nominalValueBoughtBack: number): number {
  return Math.max(0, Math.round(nominalValueBoughtBack));
}

/**
 * Computes sweat equity lock-in expiry date from allotment date (ISO YYYY-MM-DD).
 * Rule 8(3), SCD Rules 2014 mandates 3 years for unlisted companies.
 */
export function calculateSweatEquityLockInEnd(
  allotmentDateIso: string,
  years = 3
): string {
  const parsed = parseIsoDate(allotmentDateIso);
  if (!parsed) return allotmentDateIso;
  parsed.setUTCFullYear(parsed.getUTCFullYear() + years);
  return formatIsoDate(parsed);
}

// ============================================================
// Department 3 Small Domain Helpers (Debentures, Deposits & Charges)
// ============================================================

/**
 * CHG-1 (create/modify non-debenture), CHG-9 (debentures), and CHG-4 (satisfaction):
 * Post-2019 Sec. 77(1) window: 30 + 30 + 60 days (30 days normal, +30 days with additional fee = 60d,
 * +further 60 days with ad valorem fee = 120d max). Pre-2019 charges had 300 days.
 */
export function calculateChargeFilingDueDate(
  eventDateIso: string,
  extended = false,
  pre2019 = false,
  adValorem = false
): string {
  if (!extended) return addDaysIso(eventDateIso, 30);
  if (pre2019) return addDaysIso(eventDateIso, 300);
  return addDaysIso(eventDateIso, adValorem ? 120 : 60);
}

/** DPT-3 annual return due date: 30 June following the end of the financial year (info as on 31 March). */
export function calculateDpt3DueDate(fyEndYear: number): string {
  return `${fyEndYear}-06-30`;
}

/** @deprecated Deposit insurance under Sec. 73(2)(d) was omitted w.e.f. 15.08.2018. Retained for legacy compatibility. */
export function calculateDepositInsuranceDueDate(acceptedDateIso: string): string {
  return addDaysIso(acceptedDateIso, 30);
}

/** DRR computation: 10% for unlisted/private companies (Rule 18 post-Aug 2019 amendment; listed/NBFC/HFC exempt). */
export function calculateDrrAmount(debentureValue: number, ratePct = 10): number {
  return Math.round((Math.max(0, debentureValue) * ratePct) / 100);
}

/** DRRA computation: 20% of deposits maturing in the following FY (Sec. 73(2)(c) w.e.f. 15.08.2018). */
export function calculateDrraAmount(maturingDeposits: number, ratePct = 20): number {
  return Math.round((Math.max(0, maturingDeposits) * ratePct) / 100);
}

/** DRRA deposit deadline: 30 April each financial year (Sec. 73(2)(c)). */
export function calculateDrraDueDate(year: number): string {
  return `${year}-04-30`;
}
