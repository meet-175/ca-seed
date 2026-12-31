export type EvidenceCategory =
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
  | 'missing_record';

export type RelationType =
  | 'SUPPORTS'
  | 'CONTRADICTS'
  | 'CORROBORATES'
  | 'DISTRACTOR'
  | 'MISSING'
  | 'CHAIN';

export type TargetKind =
  | 'transaction'
  | 'ledger_account'
  | 'audit_assertion'
  | 'red_flag'
  | 'fraud_hypothesis';

export interface DirectorInfo {
  name: string;
  din: string;
  designation: string;
  appointedOn: string;
  isIndependent?: boolean;
}

export interface CompanyProfile {
  name: string;
  cin: string;
  pan: string;
  gstin: string;
  state: string;
  stateCode: string;
  city: string;
  industry: string;
  incorporation_date: string;
  authorised_capital: number;
  paid_up_capital: number;
  directors: DirectorInfo[];
  auditors: {
    firm_name: string;
    frn: string;
    engagement_partner: string;
    membership_no: string;
    appointed_fy: string;
  };
  financial_year: string;
  audit_anchor_date: string;
  turnover: number;
  employee_count: number;
  prior_year_turnover: number;
}

export interface BillRecord {
  bill_id: string;
  bill_type: 'ISSUED' | 'RECEIVED';
  date: string;
  party_name: string;
  gstin: string;
  invoice_number: string;
  hsn_sac: string;
  description: string;
  taxable_value: number;
  gst_rate: number;
  gst: number;
  total: number;
  payment_status: 'PAID' | 'PARTIALLY_PAID' | 'UNPAID';
  paid_amount: number;
  eway_bill_number: string | null;
  ledger_posting: string;
  is_goods: boolean;
  /** Internal metadata stripped before UI display in player-visible views */
  _meta?: {
    tag: 'core' | 'corroborating' | 'distractor' | 'routine';
    note?: string;
  };
}

export interface FinancialLineItem {
  code: string;
  label: string;
  current_year: number;
  prior_year: number;
  note_ref?: string;
}

export interface TrialBalanceRow {
  account_code: string;
  account_name: string;
  category: 'Asset' | 'Liability' | 'Equity' | 'Income' | 'Expense';
  debit: number;
  credit: number;
}

export interface LedgerEntry {
  date: string;
  voucher_no: string;
  particulars: string;
  debit: number;
  credit: number;
  balance: number;
  ref_id?: string;
}

export interface KeyLedger {
  account_code: string;
  account_name: string;
  opening_balance: number;
  opening_type: 'Dr' | 'Cr';
  entries: LedgerEntry[];
  closing_balance: number;
  closing_type: 'Dr' | 'Cr';
}

export interface FinancialStatements {
  currency: 'INR';
  financial_year: string;
  prior_year: string;
  balance_sheet: {
    equity_and_liabilities: FinancialLineItem[];
    assets: FinancialLineItem[];
    total_equity_and_liabilities: number;
    total_assets: number;
    prior_total_equity_and_liabilities: number;
    prior_total_assets: number;
    balanced: boolean;
  };
  statement_of_profit_and_loss: {
    revenue: FinancialLineItem[];
    expenses: FinancialLineItem[];
    total_revenue: number;
    total_expenses: number;
    profit_before_tax: number;
    tax_expense: number;
    profit_after_tax: number;
    prior_total_revenue: number;
    prior_total_expenses: number;
    prior_profit_after_tax: number;
  };
  cash_flow_statement: {
    operating_activities: FinancialLineItem[];
    investing_activities: FinancialLineItem[];
    financing_activities: FinancialLineItem[];
    net_cash_from_operating: number;
    net_cash_from_investing: number;
    net_cash_from_financing: number;
    net_change_in_cash: number;
    opening_cash: number;
    closing_cash: number;
    reconciled: boolean;
  };
  notes_to_accounts: Array<{
    note_no: string;
    title: string;
    details: string;
  }>;
  trial_balance: {
    rows: TrialBalanceRow[];
    total_debit: number;
    total_credit: number;
    balanced: boolean;
  };
  key_ledgers: KeyLedger[];
}

export interface RegisterEntry {
  [key: string]: string | number | boolean | null;
}

export interface FinancialInformation {
  sales_register: {
    total_taxable: number;
    total_gst: number;
    total_invoice_value: number;
    invoice_count: number;
    reconciles_to_issued_bills: boolean;
    entries: Array<{
      date: string;
      bill_id: string;
      invoice_number: string;
      customer: string;
      gstin: string;
      taxable_value: number;
      gst: number;
      total: number;
      eway_bill: string | null;
      ledger_account: string;
    }>;
  };
  purchase_register: {
    total_taxable: number;
    total_gst: number;
    total_invoice_value: number;
    invoice_count: number;
    reconciles_to_received_bills: boolean;
    entries: Array<{
      date: string;
      bill_id: string;
      invoice_number: string;
      vendor: string;
      gstin: string;
      taxable_value: number;
      gst: number;
      total: number;
      itc_claimed: number;
      ledger_account: string;
    }>;
  };
  bank_statements: Array<{
    account_name: string;
    bank_name: string;
    account_number: string;
    opening_balance: number;
    closing_balance: number;
    transactions: Array<{
      date: string;
      ref_no: string;
      narration: string;
      withdrawal: number;
      deposit: number;
      balance: number;
    }>;
  }>;
  gst_returns: Array<{
    period: string;
    gstr1_taxable: number;
    gstr1_output_tax: number;
    gstr3b_taxable: number;
    gstr3b_output_tax: number;
    gstr2b_itc: number;
    gstr3b_itc_claimed: number;
    variance_note: string;
  }>;
  tds_pf_esi_challans: Array<{
    challan_id: string;
    statute: 'TDS (Income-tax Act, 2025)' | 'EPF' | 'ESI';
    period: string;
    due_date: string;
    deposit_date: string | null;
    amount_due: number;
    amount_paid: number;
    status: 'PAID_ON_TIME' | 'LATE' | 'SHORT_PAID' | 'UNPAID';
    reference: string;
  }>;
  payroll_register: Array<{
    month: string;
    headcount: number;
    gross_salary: number;
    pf_deducted: number;
    esi_deducted: number;
    tds_deducted: number;
    net_pay: number;
    bank_disbursed: number;
  }>;
  inventory_records: Array<{
    sku: string;
    item_name: string;
    unit: string;
    opening_qty: number;
    inward_qty: number;
    outward_qty: number;
    book_closing_qty: number;
    physical_qty: number;
    unit_cost: number;
    book_value: number;
    ageing_bucket: '0-90 days' | '91-180 days' | '181-365 days' | '>365 days';
  }>;
  fixed_asset_register: Array<{
    asset_id: string;
    description: string;
    block: string;
    acquisition_date: string;
    gross_cost: number;
    useful_life_years: number;
    depreciation_rate_pct: number;
    accumulated_dep: number;
    net_block: number;
    capitalisation_doc: string;
  }>;
  debtor_ageing: Array<{
    party: string;
    gstin: string;
    total_due: number;
    b_0_30: number;
    b_31_90: number;
    b_91_180: number;
    b_over_180: number;
    confirmation_status: string;
  }>;
  creditor_ageing: Array<{
    party: string;
    gstin: string;
    total_due: number;
    b_0_30: number;
    b_31_90: number;
    b_91_180: number;
    b_over_180: number;
    statement_status: string;
  }>;
  related_party_register: Array<{
    entry_id: string;
    party_name: string;
    relationship: string;
    section_ref: string;
    nature_of_tx: string;
    amount: number;
    arm_length_basis: string;
    board_approval_ref: string;
    disclosed_in_mbp4: boolean;
  }>;
  board_committee_minutes: Array<{
    meeting_id: string;
    body: 'Board of Directors' | 'Audit Committee' | 'CSR Committee' | 'AGM' | 'EGM';
    date: string;
    agenda_summary: string;
    resolution_no: string;
    extract: string;
  }>;
  agreements: Array<{
    agreement_id: string;
    title: string;
    counterparty: string;
    effective_date: string;
    expiry_date: string;
    key_terms: string;
    value_limit: number;
    status: 'EXECUTED' | 'EXPIRED' | 'DRAFT_UNSIGNED' | 'MISSING';
  }>;
}

export interface TestimonyRecord {
  witness_id: string;
  name: string;
  role: string;
  organisation: string;
  date: string;
  statement: string;
  reliability_flag: 'HIGH' | 'MEDIUM' | 'LOW' | 'EVASIVE' | 'DISTRACTOR';
  stance: 'CORROBORATING' | 'CONTRADICTING' | 'EVASIVE' | 'DISTRACTOR';
}

export interface PlayerTestimonyRecord {
  witness_id: string;
  name: string;
  role: string;
  organisation: string;
  date: string;
  statement: string;
}

export interface OtherEvidenceItem {
  evidence_id: string;
  category: EvidenceCategory;
  title: string;
  date: string;
  source: string;
  summary: string;
  reference_no: string;
  amount?: number;
  requires_request?: boolean;
  _role?: 'core' | 'corroborating' | 'missing' | 'distractor';
}

export interface PlayerVisibleEvidence {
  evidence_id: string;
  category: EvidenceCategory;
  title: string;
  date: string;
  source: string;
  summary: string;
  reference_no: string;
  amount?: number;
  tab_hint: 'bills_issued' | 'bills_received' | 'testimonies' | 'other_evidence' | 'registers' | 'financials';
  requires_request?: boolean;
}

export interface RelationTargetOption {
  target_id: string;
  target_kind: TargetKind;
  label: string;
  detail: string;
}

export interface ExpectedRelation {
  relation_id: string;
  source_ids: string[];
  target_id: string;
  target_kind: TargetKind;
  target_label: string;
  relation_type: RelationType;
  weight: number;
  is_critical: boolean;
  explanation: string;
}

export interface HiddenAnswerKey {
  case_id: string;
  case_title: string;
  fraud_hypothesis: string;
  red_flag: string;
  primary_assertion: string;
  correct_relations: ExpectedRelation[];
  minimum_sufficient_evidence: string[];
  corroboration_pairs: Array<[string, string]>;
  distractors: string[];
  missing_evidence_ids: string[];
  legal_rationale: Array<{
    citation: string;
    principle: string;
    note?: string;
  }>;
  scoring_weights: {
    correct_relations: number;
    corroboration_chains: number;
    red_flag_identification: number;
    fraud_hypothesis_identification: number;
    legal_rationale: number;
    false_positive_penalty_per_distractor: number;
    max_volume_ratio_before_cap: number;
  };
  corroboration_reminder: string;
}

export interface ScoringRules {
  max_score: number;
  dimensions: Array<{ key: string; label: string; max_points: number; description: string }>;
  false_positive_rule: string;
  corroboration_rule: string;
  evidence_request_policy: string;
}

export interface AuditEvidenceCasePack {
  case_id: string;
  case_number: number;
  random_seed: string;
  case_hint_title: string;
  allow_additional_evidence: boolean;
  company_profile: CompanyProfile;
  financial_statements: FinancialStatements;
  financial_information: FinancialInformation;
  bills_issued: BillRecord[];
  bills_received: BillRecord[];
  testimonies: TestimonyRecord[];
  other_evidence: OtherEvidenceItem[];
  player_visible_evidence: PlayerVisibleEvidence[];
  target_options: RelationTargetOption[];
  red_flag_choices: Array<{ id: string; label: string }>;
  fraud_hypothesis_choices: Array<{ id: string; label: string }>;
  hidden_answer_key: HiddenAnswerKey;
  scoring_rules: ScoringRules;
}

export interface PlayerFiledRelation {
  id: string;
  source_ids: string[];
  target_id: string;
  target_kind: TargetKind;
  target_label: string;
  relation_type: RelationType;
  reason: string;
  created_at: string;
}

export interface PlayerSubmission {
  relations: PlayerFiledRelation[];
  selected_red_flag_id: string;
  selected_fraud_hypothesis_id: string;
  concluding_rationale: string;
  treats_red_flag_as_conclusive_without_corroboration?: boolean;
}

export interface EvaluatedRelationResult {
  filed: PlayerFiledRelation;
  verdict: 'EXACT_MATCH' | 'PARTIAL_MATCH' | 'DISTRACTOR_FALSE_POSITIVE' | 'DISTRACTOR_CORRECTLY_FLAGGED' | 'UNSCORED_NOISE';
  points_awarded: number;
  feedback: string;
}

export interface EvaluationReport {
  case_id: string;
  random_seed: string;
  total_score: number;
  max_score: number;
  percentage: number;
  grade: string;
  breakdown: {
    correct_relations: number;
    corroboration_chains: number;
    red_flag_identification: number;
    fraud_hypothesis_identification: number;
    legal_rationale: number;
    false_positive_penalty: number;
    volume_penalty: number;
  };
  corroboration_met: boolean;
  sufficient_set_covered: boolean;
  matched_relations: EvaluatedRelationResult[];
  missed_relations: ExpectedRelation[];
  false_positives: EvaluatedRelationResult[];
  feedback_summary: string[];
  answer_key: HiddenAnswerKey;
}

export interface CaseMetricPattern {
  label: string;
  metric_a_name: string;
  metric_a_prior: number;
  metric_a_curr: number;
  metric_a_unit: string;
  metric_b_name: string;
  metric_b_prior: number;
  metric_b_curr: number;
  metric_b_unit: string;
}

export interface CaseTemplate {
  case_id: string;
  case_number: number;
  short_title: string;
  industry: string;
  hsn_sales: string;
  sales_desc: string;
  hsn_purchase: string;
  purchase_desc: string;
  primary_expense_ledger: string;
  secondary_ledger: string;
  anomaly_type:
    | 'revenue_inflation'
    | 'expense_omission'
    | 'cash_skimming'
    | 'gst_mismatch'
    | 'inventory_anomaly'
    | 'payroll_statutory'
    | 'rpt_governance'
    | 'fixed_asset_dep'
    | 'unconfirmed_balance'
    | 'csr_director_compliance'
    | 'export_import_docs'
    | 'contingent_interest';
  red_flag_statement: string;
  fraud_hypothesis: string;
  plausible_distractor_red_flags: string[];
  plausible_distractor_hypotheses: string[];
  primary_assertion: string;
  target_nodes: Array<{
    target_id: string;
    target_kind: TargetKind;
    label: string;
    detail: string;
  }>;
  core_evidence_specs: Array<{
    slot: 'CORE_A' | 'CORE_B' | 'CORR_1' | 'CORR_2' | 'MISSING_1' | 'MISSING_2';
    category: EvidenceCategory;
    title: string;
    source_role: string;
    summary_template: string;
    requires_request?: boolean;
  }>;
  witness_templates: Array<{
    role: string;
    org_type: 'internal' | 'vendor' | 'customer' | 'advisor';
    stance: 'CORROBORATING' | 'CONTRADICTING' | 'EVASIVE' | 'DISTRACTOR';
    reliability: 'HIGH' | 'MEDIUM' | 'LOW' | 'EVASIVE' | 'DISTRACTOR';
    statement_template: string;
  }>;
  legal_citations: Array<{
    citation: string;
    principle: string;
    note?: string;
  }>;
  rationale_keywords: string[];
  metric_pattern: {
    a_name: string;
    a_growth_pct: [number, number];
    b_name: string;
    b_growth_pct: [number, number];
  };
  allow_additional_evidence: boolean;
  gst_rate_sales: number;
  gst_rate_purchase: number;
  is_goods_sales: boolean;
  is_goods_purchase: boolean;
}
