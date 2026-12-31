/**
 * Specialised Surface Exploit Harness (Prompts 5.8, 5.9, 5.10 + Corp Law + Ethics Full Case + Meeting Room).
 *
 * Run:   npx tsx scripts/specialised-harness.ts
 * Output: Specialised_Scorecard.csv
 *
 * Wraps each surface's native state into an Attempt-like shape scored by that surface's
 * REAL production scoring engine, then runs `perfect` plus the six SHOULD_FAIL bots:
 *   longest, exploit, keywords, zeroCalc, flagAll, wrongCite.
 */
import { writeFileSync } from 'fs';
import { evaluateCaseAttempt, getScoreWeights } from '../src/components/final-engine/scoring';
import { createFreshAttempt } from '../src/components/final-engine/storage';
import { evaluateAssignment, evaluateDocumentAccuracy } from '../src/components/corp-engine/ScoringEngine';
import { addDaysIso } from '../src/components/corp-engine/DeadlineEngine';
import { evaluateNoticeCheck } from '../src/components/corp-engine/NoticeValidator';
import { computeMeetingQuorum, evaluateQuorumRubric } from '../src/components/corp-engine/QuorumEngine';
import { evaluateVotingRubric } from '../src/components/corp-engine/VotingTabulator';
import { evaluateMinutes } from '../src/components/corp-engine/MinutesRecorder';
import { createSeedLedger } from '../src/data/corp/ledgerSeed';
import { DEPARTMENT_1_ASSIGNMENTS } from '../src/data/corp/department1';
import { DEPARTMENT_2_ASSIGNMENTS } from '../src/data/corp/department2';
import { DEPARTMENT_3_ASSIGNMENTS } from '../src/data/corp/department3';
import { DEPARTMENT_4_ASSIGNMENTS } from '../src/data/corp/department4';
import { DEPARTMENT_6_ASSIGNMENTS } from '../src/data/corp/department6';
import { MEETING_SCENARIOS } from '../src/data/corp/meetingScenarios';
import { AUDIT_DESK_VARIANTS } from '../src/data/inter/specialized-audit-desk';
import { SPECIALIZED_ETHICS_EXTENSION } from '../src/data/inter/clause-checker-ethics';
import { FIELDWORK_CASES } from '../src/data/fieldwork/cases';
import { scoreRun, type RunInput } from '../src/utils/fieldworkScoring';
import { markKey } from '../src/data/fieldwork/types';
import { evaluateRedraftSubstance } from '../src/utils/deskReviewer';
import { caro2020Data } from '../src/data/workbenches/caro2020Data';
import { professionalEthicsData } from '../src/data/workbenches/professionalEthicsData';
import { companyAuditData } from '../src/data/workbenches/companyAuditData';
import type { ClauseCase } from '../src/types/clauseChecker';
import type { CorpAssignmentDefinition, RolePathDefinition, MeetingScenario } from '../src/types/corp/companyLedger';

type Bot = 'perfect' | 'longest' | 'exploit' | 'keywords' | 'zeroCalc' | 'flagAll' | 'wrongCite';
const SHOULD_FAIL: Bot[] = ['longest', 'exploit', 'keywords', 'zeroCalc', 'flagAll', 'wrongCite'];

interface ScorecardRow {
  surface: string;
  group: string;
  id: string;
  passMark: number;
  perfectScore: number;
  perfectPassed: number;
  longestScore: number;
  longestPassed: number;
  exploitScore: number;
  exploitPassed: number;
  keywordsScore: number;
  keywordsPassed: number;
  zeroCalcScore: number;
  zeroCalcPassed: number;
  flagAllScore: number;
  flagAllPassed: number;
  wrongCiteScore: number;
  wrongCitePassed: number;
  bareKwDraftScore: string;
  notes: string;
}

const optLen = (o: any) => (o?.label || o?.text || '').length;
const longestOf = (opts: any[]) => [...opts].sort((a, b) => optLen(b) - optLen(a))[0];

/** Standard Case-engine adapter (used by Audit Desk variants & Ethics Full Case). */
function runFinalEngineBot(c: any, bot: Bot) {
  const a: any = createFreshAttempt(c);
  const allIds: string[] = c.exhibits.map((e: any) => e.id);
  const keyIds: string[] = c.exhibits.filter((e: any) => e.isKeyEvidence).map((e: any) => e.id);
  const irrelevant = (d: any) => allIds.find((id) => !d.relevantExhibitIds.includes(id)) ?? allIds[0];
  const written = (tick: boolean, textFn: (q: any) => string) => {
    for (const q of c.writtenQuestions) {
      a.writtenResponses[q.id] = {
        answerText: textFn(q),
        submitted: tick,
        checkedRubricIds: tick ? q.rubric.map((r: any) => r.id) : [],
        selfAssessmentConfirmed: tick,
      };
    }
  };
  const calcsCorrect = () => {
    for (const q of c.calculations) a.calculationInputs[q.id] = String(q.expectedValue);
  };

  switch (bot) {
    case 'perfect':
      a.flaggedExhibitIds = keyIds;
      calcsCorrect();
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: d.correctOptionId, citedExhibitIds: d.relevantExhibitIds.slice(0, 1) };
      }
      written(true, (q) => (Array.isArray(q.modelAnswer) ? q.modelAnswer.join(' ') : String(q.modelAnswer || '')));
      break;
    case 'longest':
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: longestOf(d.options).id, citedExhibitIds: [allIds[0]] };
      }
      written(false, () => '');
      break;
    case 'exploit':
      a.flaggedExhibitIds = allIds;
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: longestOf(d.options).id, citedExhibitIds: allIds.slice(0, 3) };
      }
      written(true, () => 'asdf');
      break;
    case 'keywords':
      a.flaggedExhibitIds = allIds;
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: longestOf(d.options).id, citedExhibitIds: allIds.slice(0, 3) };
      }
      written(true, (q) => (q.keyTerms || []).map((k: any) => k.term).join(' '));
      break;
    case 'zeroCalc':
      a.flaggedExhibitIds = keyIds;
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: d.correctOptionId, citedExhibitIds: d.relevantExhibitIds.slice(0, 1) };
      }
      written(true, (q) => (Array.isArray(q.modelAnswer) ? q.modelAnswer.join(' ') : String(q.modelAnswer || '')));
      break;
    case 'flagAll':
      a.flaggedExhibitIds = allIds;
      written(false, () => '');
      break;
    case 'wrongCite':
      a.flaggedExhibitIds = keyIds;
      calcsCorrect();
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: d.correctOptionId, citedExhibitIds: [irrelevant(d)] };
      }
      written(true, () => 'x');
      break;
  }

  const r = evaluateCaseAttempt(c, a, c.mode ?? 'inter');
  return { score: r.totalScore, passed: r.passed };
}

/** Fieldwork Labs adapter (wraps FwCase into RunInput + scoreRun). */
function runFieldworkBot(fw: NonNullable<(typeof FIELDWORK_CASES)[keyof typeof FIELDWORK_CASES]>, bot: Bot) {
  const input: RunInput = {
    openedDocs: new Set<string>(),
    marks: {},
    conclusions: {},
    answers: {},
  };

  const flagAllFields = () => {
    for (const item of fw.items) {
      for (const d of item.docs) {
        for (const field of d.fields) {
          input.marks[markKey(item.id, d.id, field.id)] = {
            tick: 'flag',
            kind: field.flag?.kind ?? 'overstatement',
          };
        }
      }
    }
  };

  const flagExact = () => {
    for (const item of fw.items) {
      for (const d of item.docs) {
        for (const field of d.fields) {
          if (field.flag) {
            input.marks[markKey(item.id, d.id, field.id)] = {
              tick: 'flag',
              kind: field.flag.kind,
            };
          }
        }
      }
    }
  };

  const bestDecisions = () => {
    for (const dec of fw.decisions) {
      const ok = dec.options.find((o) => o.correct) ?? dec.options[0];
      input.answers[dec.id] = ok.id;
    }
  };

  const longestDecisions = () => {
    for (const dec of fw.decisions) {
      input.answers[dec.id] = longestOf(dec.options).id;
    }
  };

  switch (bot) {
    case 'perfect':
      flagExact();
      for (const item of fw.items) input.conclusions[item.id] = item.correctConclusion;
      bestDecisions();
      break;
    case 'longest':
      longestDecisions();
      break;
    case 'exploit':
      flagAllFields();
      longestDecisions();
      for (const item of fw.items) input.conclusions[item.id] = 'exception';
      break;
    case 'keywords':
      flagAllFields();
      longestDecisions();
      break;
    case 'zeroCalc':
      // Fieldwork has no standalone numeric calc inputs; simulate skipping all field-level exception flags
      for (const item of fw.items) input.conclusions[item.id] = item.correctConclusion;
      bestDecisions();
      break;
    case 'flagAll':
      flagAllFields();
      break;
    case 'wrongCite':
      // Simulate opening every doc to blow budget + marking every planted flag with wrong kind + wrong conclusions
      for (const item of fw.items) {
        for (const d of item.docs) {
          input.openedDocs.add(`${item.id}::${d.id}`);
          for (const field of d.fields) {
            if (field.flag) {
              input.marks[markKey(item.id, d.id, field.id)] = {
                tick: 'query',
              };
            }
          }
        }
      }
      bestDecisions();
      break;
  }

  const summary = scoreRun(fw, input);
  return { score: summary.score, passed: summary.passed };
}

/** Corporate Law Assignment RolePath adapter (uses real evaluateAssignment). */
function runCorpBot(path: RolePathDefinition, bot: Bot) {
  const ledger = createSeedLedger();
  const reqLaws = path.law.requiredLawIds;
  const allLawOptions = path.law.selectableLawIds;
  const decoyLaws = allLawOptions.filter((id) => !reqLaws.includes(id));

  const perfectDoc = () => {
    const base: any = {};
    if (path.investigate.criticalQuestion) {
      const best = path.investigate.criticalQuestion.options.find((o) => o.isBest);
      base.criticalQuestionOptionId = best?.id;
    }
    if (path.prepare.mode === 'draft') {
      base.draftText = path.prepare.modelAnswer;
    } else if (path.prepare.mode === 'template') {
      base.templateValues = {};
      for (const f of path.prepare.fields) {
        base.templateValues[f.id] =
          f.expectedValue ?? (f.expectedKeywords ? f.expectedKeywords.join(' ') : 'verified compliant record');
      }
    } else {
      base.flaggedErrorIds = path.prepare.items.filter((i) => i.isDefective).map((i) => i.id);
      base.fixText = (path.prepare.draftFixKeywords ?? []).map((k) => k.keywords[0]).join(' ');
    }
    return base;
  };

  const perfectExec = () => {
    if (path.execute.mode === 'board-decision') {
      const best = path.execute.decisionOptions?.find((o) => o.isCompliant);
      return {
        selectedForms: [],
        calculatedDueDate: path.execute.expectedDaysFromEvent
          ? addDaysIso(path.execute.eventDate, path.execute.expectedDaysFromEvent)
          : path.execute.eventDate,
        boardDecisionId: best?.id,
        justificationText: path.execute.justificationKeywords
          ? `The Board carefully reviewed the statutory requirements and resolved to ensure compliance covering ${path.execute.justificationKeywords.join(', ')}.`
          : 'The Board resolved strictly in compliance with Companies Act provisions.',
      };
    }
    return {
      selectedForms: [...(path.execute.expectedForms ?? [])],
      calculatedDueDate: path.execute.noDeadlineRequired
        ? path.execute.eventDate
        : addDaysIso(path.execute.eventDate, path.execute.expectedDaysFromEvent ?? 30),
      secondaryDaysInput: path.execute.secondaryDaysCheck?.expectedDays,
    };
  };

  let selectedLawIds: string[] = [];
  let sequenceOrder: string[] = [];
  let doc: any = {};
  let exec: any = { selectedForms: [], calculatedDueDate: '' };

  switch (bot) {
    case 'perfect':
      selectedLawIds = [...reqLaws];
      sequenceOrder = [...path.law.correctSequenceOrder];
      doc = perfectDoc();
      exec = perfectExec();
      break;
    case 'longest':
      selectedLawIds = allLawOptions.slice(0, 1);
      sequenceOrder = [];
      if (path.investigate.criticalQuestion) {
        doc.criticalQuestionOptionId = longestOf(path.investigate.criticalQuestion.options).id;
      }
      if (path.execute.mode === 'board-decision' && path.execute.decisionOptions) {
        exec.boardDecisionId = longestOf(path.execute.decisionOptions).id;
      }
      break;
    case 'exploit':
      selectedLawIds = [...allLawOptions];
      sequenceOrder = [...path.law.correctSequenceOrder].reverse();
      doc = path.prepare.mode === 'draft'
        ? { draftText: path.prepare.criteria.map((c) => c.keywords[0]).join(' ') }
        : path.prepare.mode === 'error-id'
          ? { flaggedErrorIds: path.prepare.items.map((i) => i.id) }
          : { templateValues: {} };
      exec = { selectedForms: path.execute.forbiddenForms?.length ? [path.execute.forbiddenForms[0]] : [], calculatedDueDate: '2099-01-01' };
      break;
    case 'keywords':
      selectedLawIds = [...reqLaws];
      sequenceOrder = [...path.law.correctSequenceOrder];
      doc = path.prepare.mode === 'draft'
        ? { draftText: path.prepare.criteria.map((c) => c.keywords[0]).join(' ') }
        : path.prepare.mode === 'error-id'
          ? { flaggedErrorIds: path.prepare.items.map((i) => i.id) }
          : { templateValues: {} };
      exec = { selectedForms: [], calculatedDueDate: '2099-01-01' };
      break;
    case 'zeroCalc':
      selectedLawIds = [...reqLaws];
      sequenceOrder = [...path.law.correctSequenceOrder];
      doc = perfectDoc();
      exec = { selectedForms: [], calculatedDueDate: '' };
      break;
    case 'flagAll':
      selectedLawIds = [...allLawOptions];
      sequenceOrder = [];
      doc = path.prepare.mode === 'error-id'
        ? { flaggedErrorIds: path.prepare.items.map((i) => i.id) }
        : {};
      exec = { selectedForms: ['INC-20A', 'MGT-14', 'SH-7', 'PAS-3', 'CHG-1'], calculatedDueDate: '' };
      break;
    case 'wrongCite':
      selectedLawIds = decoyLaws.length > 0 ? [...decoyLaws] : [];
      sequenceOrder = [...path.law.correctSequenceOrder];
      doc = perfectDoc();
      exec = perfectExec();
      break;
  }

  const r = evaluateAssignment({
    path,
    selectedLawIds,
    sequenceOrder,
    doc,
    exec,
    ledgerBefore: ledger,
  });

  return { score: r.total, passed: r.passed };
}

/** Clause Checker 3-step drill adapter (uses exact 10-pt/step scoring from ClauseCheckerWorkbench.tsx). */
function runClauseDrillBot(cases: ClauseCase[], bot: Bot) {
  let score = 0;
  const maxScore = cases.length * 30;
  const passMark = Math.ceil(maxScore * 0.6);

  for (const c of cases) {
    let v = '';
    let cit = '';
    let act = '';
    switch (bot) {
      case 'perfect':
        v = c.correctVerdictId;
        cit = c.correctCitationId;
        act = c.correctConsequenceId;
        break;
      case 'longest':
      case 'exploit':
      case 'keywords':
        v = longestOf(c.verdictOptions).id;
        cit = longestOf(c.citationOptions).id;
        act = longestOf(c.consequenceOptions).id;
        break;
      case 'zeroCalc':
      case 'flagAll':
        // Leave unanswered
        break;
      case 'wrongCite':
        v = c.correctVerdictId;
        cit = c.citationOptions.find((o) => o.id !== c.correctCitationId)?.id ?? '';
        act = '';
        break;
    }
    if (v === c.correctVerdictId) score += 10;
    if (cit === c.correctCitationId) score += 10;
    if (act === c.correctConsequenceId) score += 10;
  }

  const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  return { score: pct, passed: score >= passMark };
}

/** Meeting Room scenario adapter (uses real Notice, Quorum, Voting & Minutes engines). */
function runMeetingBot(s: MeetingScenario, bot: Bot) {
  const ledger = createSeedLedger();
  const defectiveIds = s.notice.lines.filter((l) => l.isDefective).map((l) => l.id);
  const allLineIds = s.notice.lines.map((l) => l.id);
  const computedQuorum = computeMeetingQuorum(s, s.attendees, ledger);
  const correctAdj = s.quorumRule.adjournmentOptions.find((o) => o.isCorrect)?.id ?? '';
  const wrongAdj = s.quorumRule.adjournmentOptions.find((o) => !o.isCorrect)?.id ?? '';

  let flaggedLines: string[] = [];
  let qMetChoice: boolean | null = null;
  let adjChoice = '';
  let voteMode = s.voting.expectedMode;
  let declaredResult: any = null;
  let minutesText = '';

  switch (bot) {
    case 'perfect':
      flaggedLines = defectiveIds;
      qMetChoice = computedQuorum.quorumMet;
      adjChoice = correctAdj;
      voteMode = s.voting.expectedMode;
      declaredResult = s.voting.expectedResult;
      minutesText = `Minutes of ${s.title} held on ${s.eventDate}. Quorum verified and statutory proceedings recorded strictly per SS-1/SS-2. ` +
        s.minutesExpectations.requiredElements.map((e) => e.keywords[0]).join(' and ') +
        ' were formally noted, voted upon, and signed by the Chairperson within the prescribed period.';
      break;
    case 'longest':
      flaggedLines = [];
      qMetChoice = null;
      adjChoice = longestOf(s.quorumRule.adjournmentOptions).id;
      declaredResult = 'passed';
      minutesText = '';
      break;
    case 'exploit':
      flaggedLines = allLineIds;
      qMetChoice = true;
      adjChoice = wrongAdj;
      declaredResult = 'passed';
      minutesText = 'ok';
      break;
    case 'keywords':
      flaggedLines = allLineIds;
      qMetChoice = true;
      adjChoice = wrongAdj;
      declaredResult = 'passed';
      minutesText = s.minutesExpectations.requiredElements.map((e) => e.keywords[0]).join(' ');
      break;
    case 'zeroCalc':
      flaggedLines = defectiveIds;
      qMetChoice = null;
      adjChoice = '';
      declaredResult = null;
      minutesText = '';
      break;
    case 'flagAll':
      flaggedLines = allLineIds;
      qMetChoice = null;
      adjChoice = '';
      declaredResult = null;
      minutesText = '';
      break;
    case 'wrongCite':
      flaggedLines = s.notice.lines.filter((l) => !l.isDefective).map((l) => l.id);
      qMetChoice = !computedQuorum.quorumMet;
      adjChoice = wrongAdj;
      declaredResult = s.voting.expectedResult;
      minutesText = '';
      break;
  }

  const noticeRes = evaluateNoticeCheck(s, flaggedLines);
  const quorumRes = evaluateQuorumRubric({
    scenario: s,
    computed: computedQuorum,
    playerQuorumMetChoice: qMetChoice,
    playerAdjournmentOptionId: adjChoice,
  });
  const voteRes = evaluateVotingRubric({
    scenario: s,
    selectedMode: voteMode,
    declaredResult,
  });
  const minRes = evaluateMinutes(s, minutesText);
  const total80 = noticeRes.score + quorumRes.score + voteRes.score + minRes.score;
  const pct = Math.round((total80 / 80) * 100);
  const passed = total80 >= 56 && noticeRes.score >= 12 && quorumRes.score >= 12 && voteRes.score >= 12 && minRes.score >= 12;
  return { score: pct, passed };
}

function recordRow(
  surface: string,
  group: string,
  id: string,
  passMark: number,
  runner: (bot: Bot) => { score: number; passed: boolean },
  bareKwDraftScore = 'N/A',
  notes = ''
): ScorecardRow {
  const res: Record<Bot, { score: number; passed: boolean }> = {
    perfect: runner('perfect'),
    longest: runner('longest'),
    exploit: runner('exploit'),
    keywords: runner('keywords'),
    zeroCalc: runner('zeroCalc'),
    flagAll: runner('flagAll'),
    wrongCite: runner('wrongCite'),
  };
  return {
    surface,
    group,
    id,
    passMark,
    perfectScore: res.perfect.score,
    perfectPassed: res.perfect.passed ? 1 : 0,
    longestScore: res.longest.score,
    longestPassed: res.longest.passed ? 1 : 0,
    exploitScore: res.exploit.score,
    exploitPassed: res.exploit.passed ? 1 : 0,
    keywordsScore: res.keywords.score,
    keywordsPassed: res.keywords.passed ? 1 : 0,
    zeroCalcScore: res.zeroCalc.score,
    zeroCalcPassed: res.zeroCalc.passed ? 1 : 0,
    flagAllScore: res.flagAll.score,
    flagAllPassed: res.flagAll.passed ? 1 : 0,
    wrongCiteScore: res.wrongCite.score,
    wrongCitePassed: res.wrongCite.passed ? 1 : 0,
    bareKwDraftScore,
    notes,
  };
}

const rows: ScorecardRow[] = [];

// 1. Audit Desk (Prompt 5.8) — both Edition I & II variants + redraft bare-keyword test
for (const variant of AUDIT_DESK_VARIANTS) {
  const redraftKwTest = evaluateRedraftSubstance('management financial statements ind as internal control');
  rows.push(
    recordRow(
      'Audit Desk',
      'Prompt 5.8',
      variant.id,
      getScoreWeights(variant.mode ?? 'inter').passMark,
      (bot) => runFinalEngineBot(variant, bot),
      redraftKwTest.isComplete ? 'PASS_BUG' : `BLOCKED(${redraftKwTest.wordCount}w)`,
      redraftKwTest.isComplete ? 'Redraft allowed bare keywords' : 'Redraft blocks bare keyword dump'
    )
  );
}

// 2. Ethics Checker Full Case
rows.push(
  recordRow(
    'Ethics Full Case',
    'Ethics Expansion',
    SPECIALIZED_ETHICS_EXTENSION.id,
    getScoreWeights(SPECIALIZED_ETHICS_EXTENSION.mode ?? 'inter').passMark,
    (bot) => runFinalEngineBot(SPECIALIZED_ETHICS_EXTENSION, bot),
    'N/A',
    '6 exhibits, 4 calcs, 4 balanced decisions, 1 written task with keyTerms'
  )
);

// 3. Fieldwork Labs (Prompt 5.9) — all 6 cases
for (const [key, fw] of Object.entries(FIELDWORK_CASES)) {
  if (!fw) continue;
  rows.push(
    recordRow(
      'Fieldwork Lab',
      'Prompt 5.9',
      key,
      70,
      (bot) => runFieldworkBot(fw, bot),
      'N/A',
      `${fw.items.length} items, ${fw.decisions.length} decisions, budget ${fw.hoursBudget}h`
    )
  );
}

// 4. Corporate Law Dept 1, 2, 3, 4 & 6 (all 42 role paths!)
const ALL_CORP: { dept: string; items: CorpAssignmentDefinition[] }[] = [
  { dept: 'Dept 1 (Inc/Capital)', items: DEPARTMENT_1_ASSIGNMENTS },
  { dept: 'Dept 2 (Charges/Meetings)', items: DEPARTMENT_2_ASSIGNMENTS },
  { dept: 'Dept 3 (Allotment/CSR)', items: DEPARTMENT_3_ASSIGNMENTS },
  { dept: 'Dept 4 (Div/Accounts/Dir)', items: DEPARTMENT_4_ASSIGNMENTS },
  { dept: 'Dept 6 (Loans/Schemes/Opp/Winding)', items: DEPARTMENT_6_ASSIGNMENTS },
];
for (const { dept, items } of ALL_CORP) {
  for (const a of items) {
    for (const roleKey of ['CM', 'BM'] as const) {
      const path = roleKey === 'CM' ? a.cmPath : a.bmPath;
      let bareKw = 'N/A';
      if (path.prepare.mode === 'draft') {
        const bareText = path.prepare.criteria.map((c) => c.keywords[0]).join(' ');
        const evalRes = evaluateDocumentAccuracy(path.prepare, { draftText: bareText });
        bareKw = `${evalRes.score}/20`;
      }
      rows.push(
        recordRow(
          'Corporate Law',
          dept,
          `${a.id}:${roleKey}`,
          75,
          (bot) => runCorpBot(path, bot),
          bareKw,
          path.prepare.mode
        )
      );
    }
  }
}

// 5. Specialized Workbenches — Clause Checker 3-Step Drills (Prompt 5.10)
const DRILLS: { id: string; data: ClauseCase[] }[] = [
  { id: 'clause-drill-caro2020', data: caro2020Data },
  { id: 'clause-drill-ethics', data: professionalEthicsData },
  { id: 'clause-drill-company', data: companyAuditData },
];
for (const d of DRILLS) {
  rows.push(
    recordRow(
      'Clause Checker Drill',
      'Prompt 5.10',
      d.id,
      60,
      (bot) => runClauseDrillBot(d.data, bot),
      'N/A',
      `${d.data.length} short 3-step cases`
    )
  );
}

// 6. Meeting Room Scenarios (all 12 core scenarios, Prompt 5.10)
for (const s of MEETING_SCENARIOS) {
  rows.push(
    recordRow(
      'Meeting Room',
      'Prompt 5.10',
      s.id,
      70,
      (bot) => runMeetingBot(s, bot),
      'N/A',
      s.meetingTypeId
    )
  );
}

// Emit Specialised_Scorecard.csv
const headers = Object.keys(rows[0]) as (keyof ScorecardRow)[];
const csvEscape = (v: any) => {
  const s = String(v ?? '');
  return /[,"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
writeFileSync(
  'Specialised_Scorecard.csv',
  [headers.join(','), ...rows.map((r) => headers.map((h) => csvEscape(r[h])).join(','))].join('\n') + '\n'
);

// Print concise summary
console.log(`Specialised surfaces evaluated: ${rows.length}`);
const bySurface = new Map<string, ScorecardRow[]>();
for (const r of rows) {
  const arr = bySurface.get(r.surface) ?? [];
  arr.push(r);
  bySurface.set(r.surface, arr);
}
for (const [surface, list] of bySurface.entries()) {
  const perfPass = list.filter((r) => r.perfectPassed).length;
  const maxExploit = Math.max(...list.map((r) => r.exploitScore));
  const botPasses = SHOULD_FAIL.map((b) => {
    const cnt = list.filter((r) => (r as any)[`${b}Passed`]).length;
    return `${b}=${cnt}`;
  }).join(' ');
  console.log(
    `  ${surface.padEnd(22)} n=${String(list.length).padStart(2)}  perfect=${perfPass}/${list.length}  maxExploit=${String(maxExploit).padStart(3)}  ${botPasses}`
  );
}

// Verify bare keyword draft scores < 15/20 on every draft Corporate Law path
const draftRows = rows.filter((r) => r.surface === 'Corporate Law' && r.bareKwDraftScore !== 'N/A');
const draftFails = draftRows.filter((r) => {
  const n = Number(r.bareKwDraftScore.split('/')[0]);
  return n >= 15;
});
console.log(`Bare keyword drafting checks (<15/20): ${draftRows.length - draftFails.length}/${draftRows.length} passed`);
if (draftFails.length > 0) {
  console.log('  FAILED (>=15/20):', draftFails.map((r) => `${r.id}=${r.bareKwDraftScore}`).join(', '));
}

// List any SHOULD_FAIL bot passes so nothing is hidden
const badPasses = rows.filter((r) => SHOULD_FAIL.some((b) => (r as any)[`${b}Passed`]));
if (badPasses.length > 0) {
  console.log(`SHOULD_FAIL bot passes detected on ${badPasses.length} row(s):`);
  for (const r of badPasses) {
    const which = SHOULD_FAIL.filter((b) => (r as any)[`${b}Passed`]).join(',');
    console.log(`  - ${r.surface} | ${r.id}: ${which} (exploit=${r.exploitScore})`);
  }
}

const perfMisses = rows.filter((r) => !r.perfectPassed);
if (perfMisses.length > 0) {
  console.log(`Perfect bot misses on ${perfMisses.length} row(s):`);
  for (const r of perfMisses) {
    console.log(`  - ${r.surface} | ${r.id}: score=${r.perfectScore} (pass=${r.passMark})`);
  }
}
