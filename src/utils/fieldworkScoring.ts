import type { SpecializedAuditResult } from '../types/careerHub';
import {
  Conclusion,
  FlagKind,
  FwCase,
  FwFlag,
  MarkMap,
  markKey,
} from '../data/fieldwork/types';

export const HOURS_PER_DOC = 0.5;

export interface RunInput {
  openedDocs: Set<string>;
  marks: MarkMap;
  conclusions: Record<string, Conclusion>;
  answers: Record<string, string>;
}

export type FlagStatus =
  | 'exact'
  | 'right_field_wrong_kind'
  | 'queried'
  | 'missed';

export interface FlagOutcome {
  itemId: string;
  itemCode: string;
  itemTitle: string;
  docId: string;
  docTitle: string;
  fieldId: string;
  fieldLabel: string;
  fieldValue: string;
  flag: FwFlag;
  status: FlagStatus;
  chosenKind?: FlagKind;
}

export interface FalsePositive {
  itemId: string;
  itemCode: string;
  docTitle: string;
  fieldLabel: string;
  fieldValue: string;
  chosenKind?: FlagKind;
}

export interface ConclusionOutcome {
  itemId: string;
  itemCode: string;
  itemTitle: string;
  expected: Conclusion;
  chosen?: Conclusion;
  correct: boolean;
  managerNote: string;
  saRef: string;
}

export interface DecisionOutcome {
  decisionId: string;
  prompt: string;
  saRef: string;
  chosenOptionId?: string;
  chosenLabel?: string;
  correctOptionLabel: string;
  correct: boolean;
  explanation: string;
}

export interface RunSummary {
  score: number;
  maxScore: number;
  passed: boolean;
  hoursUsed: number;
  hoursBudget: number;
  withinBudget: boolean;
  overBudgetHours: number;
  flagOutcomes: FlagOutcome[];
  exactFlags: number;
  partialFlags: number;
  missedFlags: number;
  totalFlags: number;
  falsePositives: FalsePositive[];
  conclusionOutcomes: ConclusionOutcome[];
  conclusionsRight: number;
  totalItems: number;
  decisionOutcomes: DecisionOutcome[];
  decisionsRight: number;
  totalDecisions: number;
  isCleanSweep: boolean;
  redPenTriggered: boolean;
}

export function computeHoursUsed(
  caseData: FwCase,
  openedDocs: Set<string>
): number {
  let billableDocs = 0;
  for (const item of caseData.items) {
    item.docs.forEach((d, idx) => {
      const isFree = d.opensFree ?? idx === 0;
      const key = `${item.id}::${d.id}`;
      if (!isFree && openedDocs.has(key)) {
        billableDocs += 1;
      }
    });
  }
  return billableDocs * HOURS_PER_DOC;
}

export function scoreRun(caseData: FwCase, input: RunInput): RunSummary {
  const flagOutcomes: FlagOutcome[] = [];
  const falsePositives: FalsePositive[] = [];

  for (const item of caseData.items) {
    for (const d of item.docs) {
      for (const field of d.fields) {
        const key = markKey(item.id, d.id, field.id);
        const mark = input.marks[key];

        if (field.flag) {
          let status: FlagStatus = 'missed';
          if (mark?.tick === 'flag') {
            status =
              mark.kind === field.flag.kind ? 'exact' : 'right_field_wrong_kind';
          } else if (mark?.tick === 'query') {
            status = 'queried';
          }
          flagOutcomes.push({
            itemId: item.id,
            itemCode: item.code,
            itemTitle: item.title,
            docId: d.id,
            docTitle: d.title,
            fieldId: field.id,
            fieldLabel: field.label,
            fieldValue: field.value,
            flag: field.flag,
            status,
            chosenKind: mark?.kind,
          });
        } else if (mark?.tick === 'flag') {
          falsePositives.push({
            itemId: item.id,
            itemCode: item.code,
            docTitle: d.title,
            fieldLabel: field.label,
            fieldValue: field.value,
            chosenKind: mark.kind,
          });
        }
      }
    }
  }

  const totalFlags = flagOutcomes.length;
  const exactFlags = flagOutcomes.filter((o) => o.status === 'exact').length;
  const partialFlags = flagOutcomes.filter(
    (o) => o.status === 'right_field_wrong_kind' || o.status === 'queried'
  ).length;
  const missedFlags = flagOutcomes.filter((o) => o.status === 'missed').length;

  const conclusionOutcomes: ConclusionOutcome[] = caseData.items.map((item) => {
    const chosen = input.conclusions[item.id];
    return {
      itemId: item.id,
      itemCode: item.code,
      itemTitle: item.title,
      expected: item.correctConclusion,
      chosen,
      correct: chosen === item.correctConclusion,
      managerNote: item.managerNote,
      saRef: item.saRef,
    };
  });
  const conclusionsRight = conclusionOutcomes.filter((c) => c.correct).length;
  const totalItems = caseData.items.length;

  const decisionOutcomes: DecisionOutcome[] = caseData.decisions.map((dec) => {
    const chosenId = input.answers[dec.id];
    const chosenOpt = dec.options.find((o) => o.id === chosenId);
    const correctOpt = dec.options.find((o) => o.correct) ?? dec.options[0];
    return {
      decisionId: dec.id,
      prompt: dec.prompt,
      saRef: dec.saRef,
      chosenOptionId: chosenId,
      chosenLabel: chosenOpt?.label,
      correctOptionLabel: correctOpt.label,
      correct: Boolean(chosenOpt?.correct),
      explanation: chosenOpt?.explanation ?? correctOpt.explanation,
    };
  });
  const decisionsRight = decisionOutcomes.filter((d) => d.correct).length;
  const totalDecisions = caseData.decisions.length;

  // Weighted scoring out of 100:
  // 50 pts: Field-level exception detection (exact = 1.0, right field wrong kind = 0.65, queried = 0.3)
  // 25 pts: Item-level audit conclusions
  // 20 pts: Manager / partner reporting decisions
  //  5 pts: Budget discipline
  const flagRaw = flagOutcomes.reduce((acc, o) => {
    if (o.status === 'exact') return acc + 1;
    if (o.status === 'right_field_wrong_kind') return acc + 0.65;
    if (o.status === 'queried') return acc + 0.3;
    return acc;
  }, 0);
  const flagPrecision =
    totalFlags + falsePositives.length > 0
      ? totalFlags / (totalFlags + falsePositives.length)
      : 1;
  const flagScore =
    totalFlags > 0 ? (flagRaw / totalFlags) * flagPrecision * 50 : 50;
  const conclusionScore =
    totalItems > 0 ? (conclusionsRight / totalItems) * 25 : 25;
  const decisionScore =
    totalDecisions > 0 ? (decisionsRight / totalDecisions) * 20 : 20;

  const hoursUsed = computeHoursUsed(caseData, input.openedDocs);
  const overBudgetHours = Math.max(0, Number((hoursUsed - caseData.hoursBudget).toFixed(1)));
  const withinBudget = overBudgetHours <= 0;
  const budgetScore = withinBudget
    ? 5
    : Math.max(0, 5 - Math.ceil(overBudgetHours * 2) * 1.5);

  const falsePositivePenalty = Math.min(20, falsePositives.length * 3);

  const score = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        flagScore + conclusionScore + decisionScore + budgetScore - falsePositivePenalty
      )
    )
  );

  const caughtAtLeastHalf =
    totalFlags === 0 || exactFlags + partialFlags >= Math.ceil(totalFlags / 2);
  const passed = score >= 70 && caughtAtLeastHalf;

  const isCleanSweep =
    exactFlags === totalFlags &&
    falsePositives.length === 0 &&
    conclusionsRight === totalItems &&
    decisionsRight === totalDecisions &&
    withinBudget;

  const redPenTriggered = !passed || missedFlags >= Math.ceil(totalFlags * 0.5);

  return {
    score,
    maxScore: 100,
    passed,
    hoursUsed,
    hoursBudget: caseData.hoursBudget,
    withinBudget,
    overBudgetHours,
    flagOutcomes,
    exactFlags,
    partialFlags,
    missedFlags,
    totalFlags,
    falsePositives,
    conclusionOutcomes,
    conclusionsRight,
    totalItems,
    decisionOutcomes,
    decisionsRight,
    totalDecisions,
    isCleanSweep,
    redPenTriggered,
  };
}

export function toAuditResult(
  caseData: FwCase,
  summary: RunSummary
): SpecializedAuditResult {
  const riskDelta = summary.isCleanSweep
    ? -6
    : summary.passed
      ? -3
      : summary.score >= 50
        ? 4
        : 8;

  const localAuditRisk = Math.max(5, Math.min(95, 100 - summary.score));

  const rippleHeadline = summary.isCleanSweep
    ? `Clean Sweep at ${caseData.clientName}: every planted misstatement caught within budget.`
    : summary.passed
      ? `${caseData.title} signed off (${summary.score}/100) with ${summary.exactFlags}/${summary.totalFlags} exact exception matches.`
      : `Peer Review Flag on ${caseData.title}: ${summary.missedFlags} planted exception${summary.missedFlags === 1 ? '' : 's'} missed.`;

  const rippleDetail = `${summary.conclusionsRight}/${summary.totalItems} item conclusions and ${summary.decisionsRight}/${summary.totalDecisions} reporting calls aligned with ${caseData.standards.join(', ')}. Hours used: ${summary.hoursUsed.toFixed(1)}h / ${summary.hoursBudget.toFixed(1)}h.`;

  return {
    clientId: caseData.clientId,
    clientName: caseData.clientName,
    auditType: caseData.auditType,
    score: summary.score,
    maxScore: summary.maxScore,
    passed: summary.passed,
    riskDelta,
    localAuditRisk,
    redPenTriggered: summary.redPenTriggered,
    rippleHeadline,
    rippleDetail,
    completedAt: new Date().toISOString(),
  };
}
