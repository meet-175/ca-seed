export type CaLevel = 'CA_INTER' | 'CA_FINAL' | 'BOTH';

export type ClauseCheckerCategory = 'caro' | 'ethics' | 'company';

export interface EvidenceSnippet {
  id: string;
  text: string;
}

export interface Option {
  id: string;
  text: string;
}

export interface ClauseCase {
  id: string;
  level: CaLevel;
  title: string;
  context: string;
  snippets: EvidenceSnippet[];
  verdictQuestion: string;
  verdictOptions: Option[];
  correctVerdictId: string;
  citationQuestion: string;
  citationOptions: Option[];
  correctCitationId: string;
  consequenceQuestion: string;
  consequenceOptions: Option[];
  correctConsequenceId: string;
  trapAlert: string;
  statutoryBasis: string;
}

export interface ClauseCaseOutcome {
  caseId: string;
  title: string;
  verdictCorrect: boolean;
  citationCorrect: boolean;
  consequenceCorrect: boolean;
  pointsEarned: number;
}

export interface ClauseCompletionResult {
  category: ClauseCheckerCategory;
  score: number;
  maxScore: number;
  casesCompleted: number;
  completedAt?: string;
}
