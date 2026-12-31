import type { AgendaItem } from '../../data/boardroom/types';
import type {
  ComputedMeetingVoteResult,
  LegalValidityVerdict,
} from './legalChecks';

export const FILING_DESK_HANDOFF_STORAGE_KEY = 'ca_boardroom_filing_handoff_v1';
export const OPEN_FILING_DESK_EVENT = 'boardroom:open-filing-desk';

export type FilingTriggerCondition =
  | 'always'
  | 'on_passed'
  | 'on_failed'
  | 'on_special_resolution'
  | 'on_ordinary_resolution';

export interface FilingRuleSpec {
  id: string;
  /** Matching Filing Desk entry key (e.g., 'mgt-14', 'adt-1', 'chg-1'). */
  filingDeskEntryId: string;
  formCode: string;
  title: string;
  authority: string;
  trigger: FilingTriggerCondition;
  /** Number of calendar days from meetingDate; statutory limit must be marked VERIFY in statutoryBasis. */
  dueInDays: number;
  /** Explicit due-window description (e.g., "Within 30 days of passing"). */
  dueWindowLabel: string;
  /** Statutory section/rule basis (uncertain timelines marked VERIFY). */
  statutoryBasis: string;
  /** Prefilled fictional form field overrides/templates for Filing Desk. */
  prefillDefaults?: Record<string, string>;
}

export interface FilingDeskHandoffPayload {
  entryId: string;
  formCode: string;
  title: string;
  authority: string;
  sourceScenarioId: string;
  sourceAgendaId: string;
  companyName: string;
  cinOrRegNo: string;
  meetingType: string;
  meetingDate: string;
  dueDate: string;
  dueWindowLabel: string;
  resolutionPassed: boolean;
  legalVerdict: LegalValidityVerdict;
  draftedResolution: string;
  draftedMinute: string;
  fields: Record<string, string>;
  createdAt: string;
}

export interface GeneratedFilingItem {
  id: string;
  filingDeskEntryId: string;
  formCode: string;
  title: string;
  authority: string;
  meetingDate: string;
  dueDate: string;
  dueWindowLabel: string;
  statutoryBasis: string;
  blockedByVoidVerdict: boolean;
  cautionMessage?: string;
  prefillPayload: FilingDeskHandoffPayload;
}

/**
 * Pure UTC ISO date addition (`YYYY-MM-DD` + N days -> `YYYY-MM-DD`)
 * avoiding local-timezone DST drift.
 */
export function computeDueDateIso(
  meetingDateIso: string,
  dueInDays: number
): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(meetingDateIso.trim());
  if (!match) {
    return meetingDateIso;
  }
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const utc = new Date(Date.UTC(year, month, day));
  utc.setUTCDate(utc.getUTCDate() + Math.max(0, Math.round(dueInDays)));
  return utc.toISOString().slice(0, 10);
}

function matchesTrigger(
  rule: FilingRuleSpec,
  agenda: AgendaItem,
  passed: boolean
): boolean {
  if (rule.trigger === 'always') return true;
  if (rule.trigger === 'on_passed') return passed;
  if (rule.trigger === 'on_failed') return !passed;
  if (rule.trigger === 'on_special_resolution') {
    return passed && agenda.resolutionType === 'special';
  }
  if (rule.trigger === 'on_ordinary_resolution') {
    return passed && agenda.resolutionType === 'ordinary';
  }
  return false;
}

export interface GenerateFilingsInput {
  scenarioId: string;
  companyName: string;
  cinOrRegNo: string;
  meetingType: string;
  meetingDate: string;
  agendaItem: AgendaItem;
  voteResult: ComputedMeetingVoteResult;
  draftedResolution: string;
  draftedMinute: string;
  filingRules: FilingRuleSpec[];
}

export function generateFilingsFromOutcome(
  input: GenerateFilingsInput
): GeneratedFilingItem[] {
  const {
    scenarioId,
    companyName,
    cinOrRegNo,
    meetingType,
    meetingDate,
    agendaItem,
    voteResult,
    draftedResolution,
    draftedMinute,
    filingRules,
  } = input;

  const verdict = voteResult.legalValidity.verdict;
  const applicableRules = filingRules.filter((rule) =>
    matchesTrigger(rule, agendaItem, voteResult.passed)
  );

  // Always provide a Minutes Book / Internal Register record if no external form triggered
  const effectiveRules: FilingRuleSpec[] =
    applicableRules.length > 0
      ? applicableRules
      : [
          {
            id: `reg-minutes-${agendaItem.id}`,
            filingDeskEntryId: 'statutory-minutes-register',
            formCode: 'MINUTES-REG',
            title: 'Statutory Minutes Book Entry & Index',
            authority: 'Internal Secretarial Register',
            trigger: 'always',
            dueInDays: 30,
            dueWindowLabel: 'Within 30 days of meeting conclusion',
            statutoryBasis:
              'Section 118, Companies Act, 2013 & SS-1 / SS-2',
          },
        ];

  return effectiveRules.map((rule) => {
    const dueDate = computeDueDateIso(meetingDate, rule.dueInDays);
    const blockedByVoidVerdict =
      verdict === 'void' && rule.formCode !== 'MINUTES-REG';

    const cautionMessage =
      verdict === 'void'
        ? blockedByVoidVerdict
          ? 'HOLD FILING: Resolution is legally VOID. Record outcome in minutes only and re-convene validly before filing statutory forms.'
          : 'Record outcome as VOID / Not Carried in the Minutes Register per Section 118.'
        : verdict === 'challengeable'
          ? 'CAUTION: Resolution is legally CHALLENGEABLE due to procedural/disclosure defects. Cure notice or explanatory statement defect before filing.'
          : undefined;

    const prefillPayload: FilingDeskHandoffPayload = {
      entryId: rule.filingDeskEntryId,
      formCode: rule.formCode,
      title: rule.title,
      authority: rule.authority,
      sourceScenarioId: scenarioId,
      sourceAgendaId: agendaItem.id,
      companyName,
      cinOrRegNo,
      meetingType,
      meetingDate,
      dueDate,
      dueWindowLabel: rule.dueWindowLabel,
      resolutionPassed: voteResult.passed,
      legalVerdict: verdict,
      draftedResolution,
      draftedMinute,
      fields: {
        entityName: companyName,
        cin: cinOrRegNo,
        meetingType,
        dateOfMeeting: meetingDate,
        statutoryDueDate: dueDate,
        resolutionTitle: agendaItem.title,
        resolutionType: agendaItem.resolutionType.toUpperCase(),
        votingOutcome: `${voteResult.passed ? 'CARRIED' : 'FAILED'} (${voteResult.yesCount} Yes / ${voteResult.noCount} No / ${voteResult.abstainCount} Abstain; ${voteResult.yesWeightPct.toFixed(1)}% weight)`,
        legalValidityVerdict: verdict.toUpperCase(),
        resolutionText: draftedResolution,
        minutesExtract: draftedMinute,
        ...(rule.prefillDefaults ?? {}),
      },
      createdAt: new Date().toISOString(),
    };

    return {
      id: rule.id,
      filingDeskEntryId: rule.filingDeskEntryId,
      formCode: rule.formCode,
      title: rule.title,
      authority: rule.authority,
      meetingDate,
      dueDate,
      dueWindowLabel: rule.dueWindowLabel,
      statutoryBasis: rule.statutoryBasis,
      blockedByVoidVerdict,
      cautionMessage,
      prefillPayload,
    };
  });
}

export function saveFilingDeskHandoff(
  payload: FilingDeskHandoffPayload
): boolean {
  try {
    window.localStorage.setItem(
      FILING_DESK_HANDOFF_STORAGE_KEY,
      JSON.stringify(payload)
    );
    window.dispatchEvent(
      new CustomEvent(OPEN_FILING_DESK_EVENT, { detail: payload })
    );
    return true;
  } catch {
    return false;
  }
}

export function readFilingDeskHandoff(): FilingDeskHandoffPayload | null {
  try {
    const raw = window.localStorage.getItem(FILING_DESK_HANDOFF_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as FilingDeskHandoffPayload;
  } catch {
    return null;
  }
}

export function clearFilingDeskHandoff(): void {
  try {
    window.localStorage.removeItem(FILING_DESK_HANDOFF_STORAGE_KEY);
  } catch {
    // Ignore storage unavailability
  }
}
