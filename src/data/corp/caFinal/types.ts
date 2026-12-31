import type { SecWiseModule, SecWiseOption } from '../secwise/types';

export interface DeepCaseExhibit {
  id: string;
  code: string;
  title: string;
  source: string;
  date: string;
  tag: 'Financials' | 'MCA V3' | 'Minutes' | 'Agreement' | 'Notice' | 'Email' | 'Bank' | 'Order';
  body: string;
  contradictionHint: string;
}

export interface DeepCaseCalculator {
  id: string;
  title: string;
  prompt: string;
  formulaHint: string;
  unit: string;
  expectedValue: number;
  tolerance?: number;
  citation: string;
  explanation: string;
}

export interface DeepCaseDraftingTask {
  id: string;
  title: string;
  documentType: string;
  prompt: string;
  templatePrompt: string;
  requiredKeywords: string[];
  modelExcerpt: string;
  citation: string;
}

export interface DeepCaseAdversarialChallenge {
  id: string;
  challenger: string;
  pushbackQuote: string;
  prompt: string;
  options: SecWiseOption[];
}

export interface DeepCaseFilingItem {
  formCode: string;
  purpose: string;
  dueDateRule: string;
  penaltyExposure: string;
  section: string;
}

export interface DeepCaseLandmarkCase {
  caseName: string;
  forum: string;
  principle: string;
  examTakeaway: string;
}

export interface DeepCaseModule extends SecWiseModule {
  estimatedMinutes: number;
  companyProfile: {
    name: string;
    entityType: string;
    cin: string;
    paidUpCapital: string;
    turnover: string;
    borrowings: string;
    listingStatus: string;
    primaryMechanic: string;
  };
  crossLinks: {
    companiesActChapters: string[];
    alliedLaws: string[];
  };
  exhibits: DeepCaseExhibit[];
  calculators: DeepCaseCalculator[];
  draftingTask: DeepCaseDraftingTask;
  adversarialChallenge: DeepCaseAdversarialChallenge;
  filingCascade: DeepCaseFilingItem[];
  landmarkDebrief: DeepCaseLandmarkCase[];
}

export type DeepCaseModuleInput = Omit<
  DeepCaseModule,
  'chapter' | 'effectiveFrom' | 'lawRefIds' | 'entityContext' | 'verifyFlags' | 'ledgerMutations'
>;

export function makeDeepDecision(params: {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  correct: [label: string, citation: string, feedback: string];
  distractors: [
    [label: string, citation: string, feedback: string],
    [label: string, citation: string, feedback: string],
    [label: string, citation: string, feedback: string],
  ];
  isHandoffCheck?: boolean;
  verifyNote?: string;
}) {
  return {
    id: params.id,
    prompt: params.prompt,
    caseContext: params.caseContext,
    requiredCitations: params.requiredCitations,
    isHandoffCheck: params.isHandoffCheck,
    hasVerify: Boolean(params.verifyNote),
    verifyNote: params.verifyNote,
    options: [
      { id: 'a', label: params.correct[0], isCorrect: true, citation: params.correct[1], feedback: params.correct[2] },
      { id: 'b', label: params.distractors[0][0], isCorrect: false, citation: params.distractors[0][1], feedback: params.distractors[0][2] },
      { id: 'c', label: params.distractors[1][0], isCorrect: false, citation: params.distractors[1][1], feedback: params.distractors[1][2] },
      { id: 'd', label: params.distractors[2][0], isCorrect: false, citation: params.distractors[2][1], feedback: params.distractors[2][2] },
    ],
  };
}
