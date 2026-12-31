import React, { Suspense, lazy, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  RotateCcw,
  Scale,
  XCircle,
} from 'lucide-react';
import {
  CaLevel,
  ClauseCaseOutcome,
  ClauseCheckerCategory,
  ClauseCompletionResult,
  Option,
} from '../../types/clauseChecker';
import { caro2020Data } from '../../data/workbenches/caro2020Data';
import { professionalEthicsData } from '../../data/workbenches/professionalEthicsData';
import { companyAuditData } from '../../data/workbenches/companyAuditData';
import { getSavedLevelPreference } from '../../utils/saveManager';

const CaroExtendedPanel = lazy(() =>
  import('../CaroExtendedPanel').then((m) => ({
    default: m.CaroExtendedPanel,
  }))
);

const CompanyAuditExtendedPanel = lazy(() =>
  import('../CompanyAuditExtendedPanel').then((m) => ({
    default: m.CompanyAuditExtendedPanel,
  }))
);

const EthicsExtendedPanel = lazy(() =>
  import('../EthicsExtendedPanel').then((m) => ({
    default: m.EthicsExtendedPanel,
  }))
);

export type { ClauseCompletionResult };

interface ClauseCheckerWorkbenchProps {
  onComplete: (result: ClauseCompletionResult) => void;
  onReturnHome?: () => void;
  category?: ClauseCheckerCategory;
  examLevel?: CaLevel;
}

const CATEGORY_META: Record<
  ClauseCheckerCategory,
  { title: string; subtitle: string; paperLabel: string }
> = {
  caro: {
    title: 'CARO 2020 — Clause Checker',
    subtitle: 'Verdict, Exact Sub-Clause Citation & Reporting Action',
    paperLabel: 'Companies (Auditor’s Report) Order, 2020',
  },
  ethics: {
    title: 'Professional Ethics — Misconduct Checker',
    subtitle: 'CA Act 1949 Schedules, Council Guidelines & Sec. 141 Disqualifications',
    paperLabel: 'CA Final Paper 3 · First & Second Schedules',
  },
  company: {
    title: 'Company Audit — Statutory Compliance Checker',
    subtitle: 'Companies Act 2013 Auditor Rotation, Appointment & Sec. 144 Limits',
    paperLabel: 'Companies Act, 2013 (Sec. 139–144)',
  },
};

const STEP_LABELS: { step: 1 | 2 | 3 | 4; label: string }[] = [
  { step: 1, label: 'Verdict' },
  { step: 2, label: 'Citation' },
  { step: 3, label: 'Action' },
  { step: 4, label: 'Debrief' },
];

function formatLevelText(level: CaLevel): string {
  if (level === 'CA_FINAL') return 'CA Final';
  if (level === 'CA_INTER') return 'CA Inter';
  return 'CA Inter & Final';
}

const ClauseCheckerWorkbench: React.FC<ClauseCheckerWorkbenchProps> = ({
  onComplete,
  onReturnHome,
  category = 'caro',
  examLevel: examLevelProp,
}) => {
  const examLevel: CaLevel = useMemo(() => {
    if (examLevelProp) return examLevelProp;
    const saved = getSavedLevelPreference();
    return saved === 'CA_FINAL' ? 'CA_FINAL' : saved === 'CA_INTER' ? 'CA_INTER' : 'CA_INTER';
  }, [examLevelProp]);
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [caroMode, setCaroMode] = useState<'drill' | 'extended'>('drill');
  const [companyMode, setCompanyMode] = useState<'drill' | 'extended'>('drill');
  const [ethicsMode, setEthicsMode] = useState<'drill' | 'extended'>('drill');
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [stepResults, setStepResults] = useState<{
    verdict: boolean;
    citation: boolean;
    consequence: boolean;
  }>({ verdict: false, citation: false, consequence: false });
  const [outcomes, setOutcomes] = useState<ClauseCaseOutcome[]>([]);

  const dataset = useMemo(() => {
    const raw =
      category === 'ethics'
        ? professionalEthicsData
        : category === 'company'
          ? companyAuditData
          : caro2020Data;

    if (examLevel === 'BOTH') return raw;
    const filtered = raw.filter(
      (c) => c.level === examLevel || c.level === 'BOTH'
    );
    return filtered.length > 0 ? filtered : raw;
  }, [category, examLevel]);

  const meta = CATEGORY_META[category];
  const maxScore = dataset.length * 30;
  const currentCase = dataset[currentCaseIndex] ?? dataset[0];

  const correctOptionId =
    step === 1
      ? currentCase.correctVerdictId
      : step === 2
        ? currentCase.correctCitationId
        : step === 3
          ? currentCase.correctConsequenceId
          : null;

  const handleOptionSelect = (id: string) => {
    if (isAnswered) return;
    setSelectedOption(id);
  };

  const handleSubmitStep = () => {
    if (!selectedOption || isAnswered || !correctOptionId) return;
    const isCorrect = selectedOption === correctOptionId;
    setIsAnswered(true);

    if (isCorrect) {
      setScore((s) => s + 10);
    }

    setStepResults((prev) => ({
      ...prev,
      verdict: step === 1 ? isCorrect : prev.verdict,
      citation: step === 2 ? isCorrect : prev.citation,
      consequence: step === 3 ? isCorrect : prev.consequence,
    }));
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep((step + 1) as 1 | 2 | 3);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      const pointsEarned =
        (stepResults.verdict ? 10 : 0) +
        (stepResults.citation ? 10 : 0) +
        (stepResults.consequence ? 10 : 0);

      setOutcomes((prev) => [
        ...prev,
        {
          caseId: currentCase.id,
          title: currentCase.title,
          verdictCorrect: stepResults.verdict,
          citationCorrect: stepResults.citation,
          consequenceCorrect: stepResults.consequence,
          pointsEarned,
        },
      ]);
      setStep(4);
    }
  };

  const handleNextCase = () => {
    if (currentCaseIndex < dataset.length - 1) {
      setCurrentCaseIndex((prev) => prev + 1);
      setStep(1);
      setSelectedOption(null);
      setIsAnswered(false);
      setStepResults({ verdict: false, citation: false, consequence: false });
    } else {
      setIsCompleted(true);
      onComplete({
        category,
        score,
        maxScore,
        casesCompleted: dataset.length,
        completedAt: new Date().toISOString(),
      });
    }
  };

  const handleRetry = () => {
    setCurrentCaseIndex(0);
    setStep(1);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCompleted(false);
    setStepResults({ verdict: false, citation: false, consequence: false });
    setOutcomes([]);
  };

  const getOptionState = (optId: string) => {
    if (!isAnswered) {
      return selectedOption === optId ? 'selected' : 'idle';
    }
    if (optId === correctOptionId) {
      return 'correct';
    }
    if (optId === selectedOption) {
      return 'wrong';
    }
    return 'muted';
  };

  const getOptionButtonClass = (optId: string) => {
    const state = getOptionState(optId);
    if (state === 'selected') {
      return 'bg-[#0F2942]/[0.06] border-[#0F2942] text-[#0F172A] ring-1 ring-[#0F2942]';
    }
    if (state === 'correct') {
      return 'bg-emerald-50 border-emerald-600 text-emerald-950';
    }
    if (state === 'wrong') {
      return 'bg-red-50 border-[#B91C1C] text-red-950';
    }
    if (state === 'muted') {
      return 'bg-slate-50 border-slate-200 text-slate-400';
    }
    return 'bg-white border-slate-300 hover:border-[#0F2942]/60 hover:bg-slate-50/70 text-[#0F172A]';
  };

  const renderOptions = (options: Option[], grid = false) => (
    <div
      className={
        grid ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-2.5'
      }
    >
      {options.map((opt) => {
        const optionState = getOptionState(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleOptionSelect(opt.id)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-lg border text-left text-sm transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] ${getOptionButtonClass(opt.id)}`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="leading-relaxed font-medium">{opt.text}</span>
              {optionState === 'correct' && (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#047857] shrink-0">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Correct Answer</span>
                </span>
              )}
              {optionState === 'wrong' && (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#B91C1C] shrink-0">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Your Pick</span>
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="audit-lab-root min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {onReturnHome && (
              <button
                type="button"
                onClick={onReturnHome}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2942] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Hub</span>
              </button>
            )}
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942] truncate">
              {meta.title}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono tabular-nums shrink-0">
            <span className="text-slate-500 hidden sm:inline">
              {formatLevelText(currentCase.level)}
            </span>
            <span className="font-semibold text-[#0F2942]">
              Score {score}/{maxScore}
            </span>
          </div>
        </div>
      </header>

      {/* CARO 2020 Integrated Company Case Files Switcher (strictly for category === 'caro') */}
      {category === 'caro' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                CARO 2020 — Clause Checker Workbench
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Written Task 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setCaroMode('drill')}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  caroMode === 'drill'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                3-Step Clause Drill (6 Cases)
              </button>
              <button
                type="button"
                onClick={() => setCaroMode('extended')}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  caroMode === 'extended'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                10 Company Case Files &amp; Drafting Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {category === 'caro' && caroMode === 'extended' ? (
        <Suspense
          fallback={
            <div className="p-8 text-center text-sm text-slate-500">
              Loading 10 CARO 2020 Company Case Files...
            </div>
          }
        >
          <CaroExtendedPanel
            slotKey="caro"
            onBackToDrill={() => setCaroMode('drill')}
            onReturnHome={onReturnHome}
          />
        </Suspense>
      ) : (
      <>
      {/* Company Audit Statutory Compliance Case Switcher (strictly for category === 'company') */}
      {category === 'company' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                Company Audit — Statutory Compliance Checker
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Written Task 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setCompanyMode('drill')}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  companyMode === 'drill'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                3-Step Compliance Drill (3 Cases)
              </button>
              <button
                type="button"
                onClick={() => setCompanyMode('extended')}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  companyMode === 'extended'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Statutory Dossier &amp; Opinion Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {category === 'company' && companyMode === 'extended' ? (
        <Suspense
          fallback={
            <div className="p-8 text-center text-sm text-slate-500">
              Loading Company Audit Compliance Dossier...
            </div>
          }
        >
          <CompanyAuditExtendedPanel
            slotKey="company"
            onBackToDrill={() => setCompanyMode('drill')}
            onReturnHome={onReturnHome}
          />
        </Suspense>
      ) : (
      <>
      {/* Professional Ethics Full Case Switcher (strictly for category === 'ethics') */}
      {category === 'ethics' && (
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
              <span className="font-semibold text-[#0F2942]">
                Professional Ethics — Misconduct &amp; Independence Workbench
              </span>
              <span className="text-slate-300">|</span>
              <span>
                42m Plan: Briefing 3m · Docs 8m · Risk 4m · Testing 12m · Discussion 3m · Written Task 8m · Debrief 4m
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setEthicsMode('drill')}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  ethicsMode === 'drill'
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                3-Step Misconduct Drill ({professionalEthicsData.length} Cases)
              </button>
              <button
                type="button"
                onClick={() => setEthicsMode('extended')}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  ethicsMode === 'extended'
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                Full Ethics Case &amp; Opinion Pack (42m)
              </button>
            </div>
          </div>
        </div>
      )}

      {category === 'ethics' && ethicsMode === 'extended' ? (
        <Suspense
          fallback={
            <div className="p-8 text-center text-sm text-slate-500">
              Loading Professional Ethics Full Case Dossier...
            </div>
          }
        >
          <EthicsExtendedPanel
            slotKey="ethics"
            onBackToDrill={() => setEthicsMode('drill')}
            onReturnHome={onReturnHome}
          />
        </Suspense>
      ) : (
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 min-w-0">
        {isCompleted ? (
          <section className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#0F766E]">
                  {meta.paperLabel} · Session Complete
                </p>
                <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                  {meta.title} — Final Scorecard
                </h1>
                <p className="text-sm text-slate-600">
                  Completed {dataset.length} statutory case studies. Your latest result has been saved to this browser.
                </p>
              </div>
              <div className="text-left sm:text-right font-mono tabular-nums">
                <p className="text-xs text-slate-500">Total Score</p>
                <p className="text-3xl font-bold text-[#0F2942]">
                  {score}
                  <span className="text-lg font-normal text-slate-400">
                    /{maxScore}
                  </span>
                </p>
                <p className="text-xs font-semibold text-[#047857] mt-0.5">
                  {Math.round((score / Math.max(1, maxScore)) * 100)}% Accuracy
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-mono text-[11px]">
                    <th className="py-3 px-4 sm:px-6 font-semibold">Case</th>
                    <th className="py-3 px-3 font-semibold text-center">Verdict</th>
                    <th className="py-3 px-3 font-semibold text-center">Citation</th>
                    <th className="py-3 px-3 font-semibold text-center">Action</th>
                    <th className="py-3 px-4 sm:px-6 font-semibold text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {outcomes.map((row) => (
                    <tr key={row.caseId} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 sm:px-6 font-medium text-[#0F172A]">
                        {row.title}
                      </td>
                      <td className="py-3 px-3 text-center font-mono">
                        {row.verdictCorrect ? (
                          <span className="text-[#047857] font-semibold">Pass</span>
                        ) : (
                          <span className="text-[#B91C1C] font-semibold">Miss</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center font-mono">
                        {row.citationCorrect ? (
                          <span className="text-[#047857] font-semibold">Pass</span>
                        ) : (
                          <span className="text-[#B91C1C] font-semibold">Miss</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center font-mono">
                        {row.consequenceCorrect ? (
                          <span className="text-[#047857] font-semibold">Pass</span>
                        ) : (
                          <span className="text-[#B91C1C] font-semibold">Miss</span>
                        )}
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-right font-mono tabular-nums font-semibold text-[#0F2942]">
                        {row.pointsEarned}/30
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-5 sm:px-8 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retry All Cases</span>
              </button>
              {onReturnHome && (
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Return to Simulation Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs min-w-0">
            {/* Case Header */}
            <div className="px-5 sm:px-6 py-4 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-slate-500">
                  <span className="text-[#0F766E] font-semibold">
                    {formatLevelText(currentCase.level)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.paperLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Case {currentCaseIndex + 1} of {dataset.length}
                  </span>
                </div>
                <h1 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F2942] mt-1">
                  {currentCase.title}
                </h1>
              </div>

              <div className="text-left sm:text-right font-mono tabular-nums">
                <p className="text-[11px] text-slate-500">Running Score</p>
                <p className="text-lg font-semibold text-[#0F2942]">
                  {score}{' '}
                  <span className="text-sm font-normal text-slate-400">
                    / {maxScore}
                  </span>
                </p>
              </div>
            </div>

            {/* Evidence Dossier */}
            <div className="px-5 sm:px-6 py-5 bg-[#F8FAFC] border-b border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Scale className="w-3.5 h-3.5 text-[#0F2942] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[#0F172A]">
                  {currentCase.context}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-mono font-semibold text-slate-500">
                  Audit Evidence Snippets
                </p>
                {currentCase.snippets.map((snippet, index) => (
                  <div
                    key={snippet.id}
                    className="flex items-start gap-2.5 bg-white px-3.5 py-3 rounded-md border border-slate-200 text-sm text-[#0F172A] leading-relaxed"
                  >
                    <FileText
                      className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="min-w-0">
                      <span className="font-mono text-xs text-slate-400 mr-1.5">
                        E{index + 1}.
                      </span>
                      {snippet.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stepper + Interactive Stage */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* 4-Stage Stepper */}
              <div
                aria-label="Case progress"
                className="grid grid-cols-4 gap-2 border-b border-slate-200 pb-4"
              >
                {STEP_LABELS.map((item) => {
                  const isActive = step === item.step;
                  const isPast = step > item.step;
                  return (
                    <div
                      key={item.step}
                      className={`flex items-center gap-2 text-xs font-medium ${
                        isActive
                          ? 'text-[#0F2942] font-semibold'
                          : isPast
                            ? 'text-[#047857]'
                            : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold shrink-0 ${
                          isActive
                            ? 'bg-[#0F2942] text-white'
                            : isPast
                              ? 'bg-emerald-100 text-[#047857]'
                              : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isPast ? '✓' : item.step}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Active Step Body */}
              <div className="min-h-[210px] space-y-4">
                {step === 1 && (
                  <>
                    <h2 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                      1. {currentCase.verdictQuestion}
                    </h2>
                    {renderOptions(currentCase.verdictOptions, true)}
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                      2. {currentCase.citationQuestion}
                    </h2>
                    {renderOptions(currentCase.citationOptions)}
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                      3. {currentCase.consequenceQuestion}
                    </h2>
                    {renderOptions(currentCase.consequenceOptions)}
                  </>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg border border-amber-300 bg-amber-50/70 space-y-1.5">
                      <h3 className="text-sm font-semibold text-[#92400E] flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>ICAI Exam Trap Alert</span>
                      </h3>
                      <p className="text-sm text-amber-950 leading-relaxed">
                        {currentCase.trapAlert}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg border border-slate-200 bg-[#F8FAFC] space-y-1.5">
                      <h3 className="text-sm font-semibold text-[#0F2942] flex items-center gap-2">
                        <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Statutory Basis</span>
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {currentCase.statutoryBasis}
                      </p>
                    </div>
                  </div>
                )}

                {isAnswered && step < 4 && (
                  <div
                    role="status"
                    className={`px-3.5 py-2.5 rounded-md border text-xs sm:text-sm font-medium flex items-center gap-2 ${
                      selectedOption === correctOptionId
                        ? 'bg-emerald-50 border-emerald-200 text-[#065F46]'
                        : 'bg-red-50 border-red-200 text-[#991B1B]'
                    }`}
                  >
                    {selectedOption === correctOptionId ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Correct (+10 points). Proceed to the next step.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          Not quite — the correct statutory answer is highlighted in green above.
                        </span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <p className="text-xs text-slate-500 font-mono">
                  {step < 4
                    ? '10 pts per accurate statutory judgment'
                    : 'Review the statutory basis before moving on'}
                </p>

                {step < 4 ? (
                  !isAnswered ? (
                    <button
                      type="button"
                      onClick={handleSubmitStep}
                      disabled={!selectedOption}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Submit Answer</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={handleNextCase}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#047857] rounded-md hover:bg-[#065f46] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {currentCaseIndex === dataset.length - 1
                        ? 'Finish Workbench'
                        : 'Next Case'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
      )}
      </>
      )}
      </>
      )}
    </div>
  );
};

export default ClauseCheckerWorkbench;
