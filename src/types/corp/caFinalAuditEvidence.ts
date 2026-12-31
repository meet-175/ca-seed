import type {
  BillRecord,
  CompanyProfile,
  ExpectedRelation,
  FinancialInformation,
  FinancialLineItem,
  FinancialStatements,
  OtherEvidenceItem,
  PlayerFiledRelation,
  PlayerVisibleEvidence,
  RelationTargetOption,
  RelationType,
  ScoringRules,
  TargetKind,
  TestimonyRecord,
} from './auditEvidence';

export type CaFinalEvidenceCategory =
  | 'bill_issued'
  | 'bill_received'
  | 'testimony'
  | 'email'
  | 'confirmation'
  | 'legal_notice'
  | 'bank_advice'
  | 'stock_sheet'
  | 'physical_verification'
  | 'valuation_report'
  | 'management_representation'
  | 'register'
  | 'minutes'
  | 'agreement'
  | 'statutory_return'
  | 'missing_record'
  | 'forensic_report'
  | 'component_audit'
  | 'impairment_working'
  | 'cash_flow_forecast'
  | 'caro_working'
  | 'mca_filing'
  | 'gst_data'
  | 'journal_entry';

export type CaFinalTargetKind = TargetKind | 'legal_conclusion';

export type CaFinalEvidenceSufficiency =
  | 'SUFFICIENT_WITH_CORROBORATION'
  | 'INSUFFICIENT_RED_FLAG_ONLY'
  | 'INSUFFICIENT_MISSING_EXTERNAL';

export type CaFinalIssueNature =
  | 'ESTIMATE_BIAS_OR_JUDGEMENT'
  | 'INTENTIONAL_FRAUD_INDICATOR'
  | 'DISCLOSURE_OR_GOVERNANCE_BREACH'
  | 'CLASSIFICATION_MISSTATEMENT';

export type CaFinalThirdPartyWeight =
  | 'FORENSIC_IS_AID_NOT_CONCLUSIVE'
  | 'MR_NOT_SUBSTITUTE_SA580'
  | 'COMPONENT_NEEDS_EVALUATION_SA600'
  | 'CONCLUSIVE_STANDALONE_PROOF';

export type CaFinalReportingOutcome =
  | 'GC_MATERIAL_UNCERTAINTY_SA570'
  | 'EMPHASIS_OF_MATTER_SA706'
  | 'CARO_REPORTING_AND_MODIFIED_OPINION'
  | 'ESCALATE_SA240_AND_SUBSTANTIVE_TESTING'
  | 'IBC_AVOIDANCE_INDEPENDENT_INTENT';

export interface GroupEntityNode {
  entity_name: string;
  cin_or_id: string;
  relationship: 'Parent' | 'Subsidiary' | 'Associate' | 'Joint Venture' | 'Promoter Entity' | 'Intermediary SPV';
  holding_pct: number;
  jurisdiction: string;
  component_auditor: string;
  materiality_share_pct: number;
  intercompany_balance: number;
  notes: string;
}

export interface GroupStructure {
  group_name: string;
  ultimate_holding_entity: string;
  is_listed: boolean;
  consolidation_basis: string;
  entities: GroupEntityNode[];
  related_party_links_summary: string;
}

export interface KmpInfo {
  name: string;
  designation: string;
  pan_masked: string;
  appointed_on: string;
  disqualification_checked: string;
}

export interface CaFinalCompanyProfile extends CompanyProfile {
  net_worth: number;
  total_borrowings: number;
  listing_status: 'LISTED (MSE/LSE)' | 'UNLISTED PUBLIC' | 'LARGE PRIVATE (Ind AS)';
  kmp: KmpInfo[];
  audit_committee_chair: string;
  resolution_professional_or_counsel?: string;
}

export interface SegmentReportRow {
  segment: string;
  revenue_current: number;
  revenue_prior: number;
  result_current: number;
  assets_current: number;
  liabilities_current: number;
}

export interface CaFinalFinancialStatements extends FinancialStatements {
  segment_reporting: SegmentReportRow[];
  related_party_note: string;
  contingent_liabilities_note: string;
  going_concern_note: string;
  significant_accounting_policies: string[];
  ind_as_framework: string;
  net_worth_note: string;
  /** Optional negative net worth display item support */
  working_capital_current: number;
  working_capital_prior: number;
}

export interface ManualJournalEntryRow {
  je_id: string;
  date: string;
  posted_by: string;
  approved_by: string | null;
  debit_account: string;
  credit_account: string;
  amount: number;
  narration: string;
  timing_flag: 'PERIOD_END' | 'HOLIDAY' | 'POST_CLOSE' | 'ROUTINE';
}

export interface ImpairmentWorkingRow {
  asset_or_cgu: string;
  carrying_value: number;
  recoverable_amount_mgmt: number;
  discount_rate_pct: number;
  terminal_growth_pct: number;
  benchmark_rate_pct: number;
  status: string;
}

export interface CashFlowForecastRow {
  period: string;
  mgmt_projected_inflow: number;
  mgmt_projected_outflow: number;
  debt_service_due: number;
  headroom_mgmt: number;
  historical_accuracy_pct: number;
  assumptions_note: string;
}

export interface CaroWorkingRow {
  clause: string;
  requirement: string;
  management_position: string;
  auditor_preliminary_note: string;
}

export interface McaFilingRow {
  form_no: string;
  srn: string;
  filed_date: string;
  financial_year: string;
  summary: string;
  status: 'FILED' | 'DELAYED' | 'NOT_FILED' | 'DISCREPANCY';
}

export interface ForensicReportExtractRow {
  extract_id: string;
  author: string;
  date: string;
  observation: string;
  disclaimer: string;
}

export interface CaFinalFinancialInformation extends FinancialInformation {
  manual_journal_entries: ManualJournalEntryRow[];
  impairment_workings: ImpairmentWorkingRow[];
  cash_flow_forecast: CashFlowForecastRow[];
  caro_workings: CaroWorkingRow[];
  mca_filings: McaFilingRow[];
  forensic_report_extracts: ForensicReportExtractRow[];
  debtor_note_highlights?: string[];
  ebitda_bridge?: FinancialLineItem[];
}

export interface CaFinalOtherEvidenceItem extends Omit<OtherEvidenceItem, 'category'> {
  category: CaFinalEvidenceCategory;
}

export interface CaFinalPlayerVisibleEvidence extends Omit<PlayerVisibleEvidence, 'category'> {
  category: CaFinalEvidenceCategory;
}

export interface CaFinalRelationTargetOption extends Omit<RelationTargetOption, 'target_kind'> {
  target_kind: CaFinalTargetKind;
}

export interface CaFinalExpectedRelation extends Omit<ExpectedRelation, 'target_kind'> {
  target_kind: CaFinalTargetKind;
}

export interface CaFinalJudgementExpectation {
  evidence_sufficiency: CaFinalEvidenceSufficiency;
  issue_nature: CaFinalIssueNature;
  third_party_weight: CaFinalThirdPartyWeight;
  reporting_outcome: CaFinalReportingOutcome;
  partner_judgement_note: string;
  distinguishing_rule: string;
}

export interface CaFinalHiddenAnswerKey {
  case_id: string;
  case_title: string;
  fraud_hypothesis: string;
  legal_conclusion: string;
  red_flag: string;
  primary_assertion: string;
  correct_relations: CaFinalExpectedRelation[];
  minimum_sufficient_evidence: string[];
  corroboration_pairs: Array<[string, string]>;
  distractors: string[];
  missing_evidence_ids: string[];
  legal_rationale: Array<{
    citation: string;
    principle: string;
    note?: string;
  }>;
  expected_judgement: CaFinalJudgementExpectation;
  scoring_weights: {
    correct_relations: number;
    corroboration_chains: number;
    red_flag_and_hypothesis: number;
    legal_conclusion: number;
    judgement_layer: number;
    legal_rationale: number;
    false_positive_penalty_per_distractor: number;
    conclusive_shortcut_penalty: number;
    max_volume_ratio_before_cap: number;
  };
  corroboration_reminder: string;
  hidden_statutory_notes?: string[];
}

export interface CaFinalAuditEvidenceCasePack {
  case_id: string;
  case_number: number;
  level: 'CA_FINAL';
  random_seed: string;
  case_hint_title: string;
  judgement_theme: string;
  allow_additional_evidence: boolean;
  company_profile: CaFinalCompanyProfile;
  group_structure: GroupStructure;
  financial_statements: CaFinalFinancialStatements;
  financial_information: CaFinalFinancialInformation;
  bills_issued: BillRecord[];
  bills_received: BillRecord[];
  testimonies: TestimonyRecord[];
  other_evidence: CaFinalOtherEvidenceItem[];
  player_visible_evidence: CaFinalPlayerVisibleEvidence[];
  target_options: CaFinalRelationTargetOption[];
  red_flag_choices: Array<{ id: string; label: string }>;
  fraud_hypothesis_choices: Array<{ id: string; label: string }>;
  legal_conclusion_choices: Array<{ id: string; label: string }>;
  hidden_answer_key: CaFinalHiddenAnswerKey;
  scoring_rules: ScoringRules;
}

export interface CaFinalPlayerFiledRelation extends Omit<PlayerFiledRelation, 'target_kind'> {
  target_kind: CaFinalTargetKind;
}

export interface CaFinalPlayerSubmission {
  relations: CaFinalPlayerFiledRelation[];
  selected_red_flag_id: string;
  selected_fraud_hypothesis_id: string;
  selected_legal_conclusion_id: string;
  evidence_sufficiency: CaFinalEvidenceSufficiency | '';
  issue_nature: CaFinalIssueNature | '';
  third_party_weight: CaFinalThirdPartyWeight | '';
  reporting_outcome: CaFinalReportingOutcome | '';
  concluding_rationale: string;
  treats_red_flag_as_conclusive_without_corroboration?: boolean;
  treats_forensic_report_as_conclusive?: boolean;
}

export interface CaFinalEvaluatedRelationResult {
  filed: CaFinalPlayerFiledRelation;
  verdict:
    | 'EXACT_MATCH'
    | 'PARTIAL_MATCH'
    | 'DISTRACTOR_FALSE_POSITIVE'
    | 'DISTRACTOR_CORRECTLY_FLAGGED'
    | 'UNSCORED_NOISE';
  points_awarded: number;
  feedback: string;
}

export interface CaFinalJudgementCheck {
  dimension: 'Evidence Sufficiency' | 'Nature of Issue' | 'Forensic / MR / Component Weight' | 'Reporting Outcome';
  selected: string;
  expected: string;
  matched: boolean;
  points_awarded: number;
  max_points: number;
  feedback: string;
}

export interface CaFinalEvaluationReport {
  case_id: string;
  random_seed: string;
  total_score: number;
  max_score: number;
  percentage: number;
  grade: string;
  breakdown: {
    correct_relations: number;
    corroboration_chains: number;
    red_flag_and_hypothesis: number;
    legal_conclusion: number;
    judgement_layer: number;
    legal_rationale: number;
    false_positive_penalty: number;
    conclusive_shortcut_penalty: number;
    volume_penalty: number;
  };
  judgement_checks: CaFinalJudgementCheck[];
  corroboration_met: boolean;
  sufficient_set_covered: boolean;
  single_doc_overreliance: boolean;
  matched_relations: CaFinalEvaluatedRelationResult[];
  missed_relations: CaFinalExpectedRelation[];
  false_positives: CaFinalEvaluatedRelationResult[];
  feedback_summary: string[];
  answer_key: CaFinalHiddenAnswerKey;
}

export interface CaFinalWitnessTemplate {
  role: string;
  org_type: 'internal' | 'vendor' | 'customer' | 'component_auditor' | 'forensic' | 'audit_committee' | 'whistleblower' | 'legal';
  stance: 'CORROBORATING' | 'CONTRADICTING' | 'EVASIVE' | 'DISTRACTOR';
  reliability: 'HIGH' | 'MEDIUM' | 'LOW' | 'EVASIVE' | 'DISTRACTOR';
  statement_template: string;
}

export interface CaFinalCaseTemplate {
  case_id: string;
  case_number: number;
  short_title: string;
  judgement_theme: string;
  industry: string;
  is_listed: boolean;
  negative_net_worth?: boolean;
  hsn_sales: string;
  sales_desc: string;
  hsn_purchase: string;
  purchase_desc: string;
  primary_expense_ledger: string;
  secondary_ledger: string;
  ind_as_focus: string;
  anomaly_family:
    | 'revenue_cutoff_indas115'
    | 'rpt_circular_intermediary'
    | 'impairment_estimate'
    | 'ibc_avoidance'
    | 'going_concern_sa570'
    | 'caro_fraud_override'
    | 'group_audit_sa600'
    | 'forensic_limits_sa580'
    | 'governance_disqualification_csr';
  red_flag_statement: string;
  fraud_hypothesis: string;
  legal_conclusion: string;
  plausible_distractor_red_flags: string[];
  plausible_distractor_hypotheses: string[];
  plausible_distractor_conclusions: string[];
  primary_assertion: string;
  target_nodes: Array<{
    target_id: string;
    target_kind: CaFinalTargetKind;
    label: string;
    detail: string;
  }>;
  core_evidence_specs: Array<{
    slot: 'CORE_A' | 'CORE_B' | 'CORR_1' | 'CORR_2' | 'THIRD_PARTY' | 'MISSING_1' | 'MISSING_2';
    category: CaFinalEvidenceCategory;
    title: string;
    source_role: string;
    summary_template: string;
    requires_request?: boolean;
  }>;
  witness_templates: CaFinalWitnessTemplate[];
  legal_citations: Array<{
    citation: string;
    principle: string;
    note?: string;
  }>;
  expected_judgement: CaFinalJudgementExpectation;
  rationale_keywords: string[];
  allow_additional_evidence: boolean;
  gst_rate_sales: number;
  gst_rate_purchase: number;
  is_goods_sales: boolean;
  is_goods_purchase: boolean;
  relation_type_override?: RelationType;
  hidden_statutory_notes?: string[];
}
