import { CharacterId } from './audit';

export type EngagementPhaseId =
  | 'acceptance'
  | 'planning'
  | 'evidence'
  | 'completion'
  | 'reporting';

export type WpId =
  // Phase 1: Engagement Acceptance (SA 210 Gate, SA 220, SA 200)
  | 'WP-00A'
  | 'WP-00B'
  | 'WP-00C'
  | 'WP-04'
  // Phase 2: Planning (SA 315, SA 320, SA 300)
  | 'WP-P1'
  | 'WP-P3'
  | 'WP-P4'
  // Phase 3: Evidence Gathering (SA 200, SA 230, SA 315, SA 500, SA 505, SA 501, SA 530, SA 550, SA 570, SA 520)
  | 'WP-01'
  | 'WP-02'
  | 'WP-WAR'
  | 'WP-03'
  | 'WP-REV'
  | 'WP-E3'
  | 'WP-E4'
  | 'WP-E5'
  | 'WP-E6'
  // Phase 4: Completion (SA 450, SA 560, SA 580)
  | 'WP-C1'
  | 'WP-C2'
  | 'WP-C3'
  // Phase 5: Reporting (SA 700, SA 705, SA 706, SA 701, SA 200)
  | 'WP-R1'
  | 'WP-R3';

export type DocFileType = 'xlsx' | 'eml' | 'pdf' | 'docx' | 'schedule';

export type DocAttachmentRule =
  | 'valid'
  | 'reject-mgmt-rep'
  | 'reject-client-sheet'
  | 'reject-non-response-only'
  | 'reject-outdated-lawyer'
  | 'reject-draft-letter'
  | 'info-only';

export interface DeskDocument {
  id: string;
  wpId: WpId;
  filename: string;
  title: string;
  fileType: DocFileType;
  arrivedDay: number;
  senderName?: string;
  senderRole?: string;
  senderCharacterId?: CharacterId;
  summary: string;
  unread: boolean;
  attachmentRule: DocAttachmentRule;
  rejectionReason?: string;
  evidenceTag?: string;
  isGenerated?: boolean;
  isUrgentPartner?: boolean;
}

export type RedPenMarkType = 'circle' | 'question' | 'strikethrough' | 'margin';

export interface RedPenAnnotation {
  id: string;
  wpId: WpId;
  field:
    | 'objective'
    | 'procedure'
    | 'evidence'
    | 'conclusion'
    | 'document'
    | 'signoff';
  type: RedPenMarkType;
  targetLabel?: string;
  note: string;
  sa200Ref: string;
  resolved: boolean;
}

export interface DebtorRow {
  ref: string;
  name: string;
  city: string;
  amount: number;
  amountFormatted: string;
  ageingDays: number;
  riskFlag: 'High' | 'Normal';
}

export interface BankStatementRow {
  ref: string;
  date: string;
  narration: string;
  amount: number;
  amountFormatted: string;
  matchesDebtorRef?: string;
}

export interface WarehouseBin {
  id: string;
  code: string;
  item: string;
  ledgerUnits: number;
  unitLabel: string;
  valueInr: number;
  valueFormatted: string;
  riskTier: 'High' | 'Low';
  observed: boolean;
  hasWhiteout?: boolean;
  whiteoutFlagged?: boolean;
  isConsignment?: boolean;
  consignmentExcluded?: boolean;
}

export interface JudgmentMemoState {
  crossRefClickedLawyer: boolean;
  crossRefClickedProvision: boolean;
  crossRefCompleted: boolean;
  likelihood: '' | 'Possible' | 'Probable' | 'Remote';
  provisionRequired: '' | 'Yes' | 'No' | 'Disclose only';
  rationale: string;
  contradictionTriggered: boolean;
  lawyerUpdated: boolean;
}

export interface EngagementClause {
  id: string;
  number: string;
  text: string;
  isOffending: boolean;
  correctBucket: 'management' | 'auditor';
  assignedBucket: null | 'management' | 'auditor';
}

export type Sa210BinId =
  | 'acceptable'
  | 'management'
  | 'missing'
  | 'scope-limit'
  | 'wrong-framework';

export interface Sa210DraftClause {
  id: string;
  section: string;
  number: string;
  text: string;
  correctBin: Sa210BinId;
  isTrap: boolean;
}

export interface SignOffBlock {
  id: string;
  category: 'opinion' | 'limitation';
  label: string;
  text: string;
  isValid: boolean;
  isBoilerplate?: boolean;
  rejectionMessage?: string;
}

export type QueryRecipient =
  | 'Management / CFO'
  | 'MD Anil Khanna'
  | 'Company Secretary'
  | 'Prior Auditor (Engagement Partner Suresh Iyer)'
  | 'External Debtor (Sri Balaji Traders)'
  | 'Sundar Yarns (External)'
  | 'Storekeeper (Ramesh)'
  | 'ColdChain Logistics (Third-Party Warehouse)'
  | 'External Legal Counsel'
  | 'Insurance Company'
  | 'Client Bank'
  | 'Audit Committee Chair (Harshvardhan Mehta)'
  | 'Engagement Partner (Engagement Partner Ravi Sharma)'
  | 'Arjun Nair (Audit Associate)'
  | 'Engagement Partner Meera Deshmukh (EQCR)';

export type QueryTone = 'professional' | 'curt' | 'soft';

export interface CorrespondenceItem {
  id: string;
  day: number;
  wpId: WpId;
  direction: 'sent' | 'received';
  recipientOrSender: string;
  subject: string;
  body: string;
  tone?: QueryTone;
  attachedDocName?: string;
}

export interface WorkingPaperState {
  id: WpId;
  code: string;
  saStandard: string;
  phase: EngagementPhaseId;
  title: string;
  clientName: string;
  sa200Pillar: string;
  status: 'locked' | 'draft' | 'needs-revision' | 'signed-off';
  objective: string;
  procedure: string;
  attachedDocIds: string[];
  conclusionChoice: string;
  conclusionNote: string;
  preparedBy: string;
  preparedDate: string;
  redPens: RedPenAnnotation[];
  reviewCount: number;
  cleanFirstSubmit: boolean;
}

// --- PHASE WORKBENCH STATES ---

export interface Sa210State {
  // WP-00A: Precondition Checklist (docId mapped per precondition)
  citedDocs: Record<string, string>; // preconditionId -> docId
  cfoPreconditionsQueried: boolean;
  cfoPreconditionsVagueRetries: number;
  priorAuditorContacted: boolean;
  // WP-00B: Engagement Letter 5-Bin Markup
  clauseBins: Record<string, Sa210BinId>; // clauseId -> assigned bin
  redraftFsText: string; // redraft for Clause 2.1
  redraftIcText: string; // redraft for Clause 2.2
  addedLibraryClauses: string[]; // Clause Library IDs added to Missing bin
  scopeClausePopupChoice: '' | 'reject-require-full' | 'accept-disclaimer';
  frameworkInput: string;
  frameworkFixed: boolean;
  // Breaking CFO Trade Secret Trap (3 Real Actions)
  cfoTradeSecretEmailArrived: boolean;
  scopeLimitationResolution:
    | 'pending'
    | 'accepted-limitation'
    | 'declined-engagement'
    | 'negotiated-modified';
  usedPriorAuditorLeverage: boolean;
  partnerFeePressureResisted: boolean;
  letterRedraftGenerated: boolean;
}

export interface Sa220State {
  assignments: Record<string, string>;
  scheduleGenerated: boolean;
}

export type Sa315Likelihood =
  | ''
  | 'Remote'
  | 'Possible'
  | 'Probable'
  | 'Almost Certain';

export type Sa315Significance =
  | ''
  | 'Trivial'
  | 'Minor'
  | 'Material'
  | 'Material & Pervasive';

export type Sa315ControlRating =
  | ''
  | 'effective'
  | 'deficiency'
  | 'significant-deficiency';

export interface Sa315RiskEntry {
  assertions: string[];
  likelihood: Sa315Likelihood;
  significance: Sa315Significance;
  isSignificant: boolean | null;
  saved: boolean;
}

export interface Sa315State {
  inspectedExcerpts: string[];
  riskMatrix: Record<string, Sa315RiskEntry>;
  positiveControlTagged: boolean;
  controlsTested: string[];
  controlRatings: Record<string, Sa315ControlRating>;
  cfoRevenueMemoReceived: boolean;
  mdConcentrationPushbackHandled: 'pending' | 'held-firm' | 'downgraded';
  chairGovernanceHandled: 'pending' | 'held-firm' | 'downplayed';
  latePriorAuditorQueried: boolean;
  matrixSaved: boolean;
}

export interface Sa320State {
  benchmark: '' | 'PBT' | 'Revenue' | 'TotalAssets' | 'TotalEquity';
  percent: number;
  perfPercent: number;
  overallMaterialityLakhs: number;
  perfMaterialityLakhs: number;
  justification: string;
  cfoLegalEmailShown: boolean;
  specificMaterialityNeeded: '' | 'yes' | 'no';
  specificArea:
    | ''
    | 'Legal Provision'
    | 'Related Party'
    | 'Director Remuneration'
    | 'Other';
  specificAmountLakhs: number;
  firstTryClean: boolean;
  saved: boolean;
}

export interface Sa300State {
  hours: Record<string, number>;
  selectedProcedures: string[];
  timingApproach: '' | 'interim-and-yearend' | 'yearend-only' | 'minimal';
  ravi300HourHandled: 'pending' | 'resisted' | 'trimmed';
  planSaved: boolean;
}

export type Sa505ConfirmationType = 'positive' | 'negative';

export interface Sa505DebtorItem {
  ref: string;
  name: string;
  city: string;
  address: string;
  contactEmail: string;
  amountLakhs: number;
  amountFormatted: string;
  ageingDays: number;
  tier: 'High' | 'Medium' | 'Low';
  riskNote: string;
  isRelatedAddress?: boolean;
  responseOutcome: 'agreed' | 'disagreed' | 'non-response' | 'negative-silent';
  confirmedLakhs?: number;
  disagreementNote?: string;
}

export interface Sa505State {
  selectedDebtorRefs: string[];
  selectionConfirmed: boolean;
  selectionTrapFlags: {
    skippedBalaji: boolean;
    selectedAll42: boolean;
    skippedLowValue: boolean;
    tooFew: boolean;
  };
  confirmTypes: Record<string, Sa505ConfirmationType>;
  controlsVerified: {
    addressedToDebtor: boolean;
    signedByAuditor: boolean;
    returnToAuditor: boolean;
    prepaidEnvelope: boolean;
  };
  requestsSent: boolean;
  agreedTicked: boolean;
  tb18DocsInspected: string[];
  tb18Cause: '' | 'timing' | 'disputed' | 'client-error' | 'fraud-fictitious';
  tb18CfoQueried: boolean;
  tb18LoggedToWpC1: boolean;
  tb14FollowUpStep:
    | 'pending'
    | 'second-request'
    | 'phone-email'
    | 'alt-direct'
    | 'mgmt-rep';
  tb33Replied: boolean;
  altProceduresSelected: string[];
  altProceduresDone: boolean;
  usedPriorAuditorNote: boolean;
  addressRedFlagNoted: boolean;
  mdBrotherInLawHandled: 'pending' | 'rejected' | 'accepted';
  refusal1SriBalaji: 'pending' | 'withdrawn' | 'compromise' | 'resisted';
  refusal2Bank: 'pending' | 'skipped' | 'statement-only' | 'confirmed';
  raviWithdrawHandled: 'pending' | 'resisted' | 'complied';
  bankPledgeNoted: boolean;
}

export interface Sa501BinItem {
  id: string;
  num: string;
  code: string;
  item: string;
  category: string;
  sheetQty: number;
  actualQty: number;
  unitLabel: string;
  valueLakhs: number;
  valueFormatted: string;
  shortValue: string;
  tier: 'High' | 'Medium' | 'Low' | 'Consignment';
  isLocked?: boolean;
  hasWhiteout?: boolean;
  isConsignment?: boolean;
  consignmentValueLakhs?: number;
  priorYearFlag?: boolean;
  waterDamageLakhs?: number;
  notes: string;
}

export interface Sa501State {
  selectedBinIds: string[];
  selectionLocked: boolean;
  selectionTrapFlags: {
    skippedBin14: boolean;
    skippedBin22: boolean;
    selectedAll24: boolean;
    skippedLowSample: boolean;
    tooFew: boolean;
  };
  observedBinIds: string[];
  // Bin 14 (Whiteout & Interactive Test Count)
  bin14WhiteoutSpotted: boolean;
  bin14CountProgress: number;
  bin14TestCountDone: boolean;
  bin14DiscrepancyRecorded: boolean;
  bin14StorekeeperQueried: boolean;
  bin14PriorAuditorReferenced: boolean;
  bin14MisstatementLogged: boolean;
  // Bin 22 (Locked Bin & Water Damage)
  bin22Action:
    | 'pending'
    | 'accepted-last-year'
    | 'queried-access'
    | 'window-inspect'
    | 'mgmt-rep';
  bin22AccessGranted: boolean;
  bin22WaterDamageFound: boolean;
  bin22PhotoTaken: boolean;
  bin22MdPushbackHandled: 'pending' | 'resisted' | 'accepted';
  bin22MisstatementLogged: boolean;
  // Bin 07 (Consignment & Sri Balaji Subsidiary)
  bin07Decision:
    | 'pending'
    | 'include'
    | 'count-and-exclude'
    | 'skip-count'
    | 'query-cfo';
  bin07AgreementInspected: boolean;
  sriBalajiSupplierFlagged: boolean;
  // ColdChain Third-Party Inventory (SA 501 ¶7)
  coldChainAction:
    | 'pending'
    | 'accepted-cfo'
    | 'confirmed'
    | 'visited'
    | 'stock-statement';
  coldChainDamageLogged: boolean;
  // Partner Urgent Memo (Step 6)
  raviMemoChoice: 'pending' | 'resisted' | 'deferred' | 'complied';
  // Generated Schedules
  observationSheetGenerated: boolean;
  misstatementLogGenerated: boolean;
}

export interface Sa530State {
  sampleSize: number;
  selectionMethod: '' | 'Random' | 'Systematic' | 'Haphazard';
  inspectedVouchers: string[];
  projectedLakhs: number;
  projectionSaved: boolean;
}

export interface Sa550State {
  searchMode: 'company' | 'director';
  searchQuery: string;
  searchedCompanies: ('sri-balaji' | 'sundar-yarns' | 'kaveri-traders')[];
  mappedRelatedParties: ('sri-balaji' | 'sundar-yarns' | 'kaveri-traders')[];
  acceptedMgmtListTrap: boolean;
  shareholderRegisterInspected: boolean;
  shareholding7PercentNoted: boolean;
  boardMinutesInspected: boolean;
  // Tx 1: Sales to Sri Balaji (₹3.2 Cr)
  tx1PriceChecked: boolean;
  tx1NormalCourseChecked: boolean;
  tx1DisclosureGapLogged: boolean;
  // Tx 2: Purchases from Sundar Yarns (₹2.8 Cr · ₹24L premium)
  tx2DocsInspected: ('quality-sundar' | 'quality-other' | 'po-register')[];
  tx2Choice:
    | ''
    | 'higher-quality'
    | 'urgent-delivery'
    | 'related-party-premium'
    | 'market-conditions';
  tx2PremiumLogged: boolean;
  // Tx 3: Loan to Sri Balaji (₹1.5 Cr @ 0% · ₹13.5L interest foregone)
  tx3AcceptedCommercialTrap: boolean;
  tx3InterestCalculated: boolean;
  tx3InterestLogged: boolean;
  // Tx 4: Property Sale to Sri Balaji (₹4.2 Cr vs ₹3.6 Cr independent · ₹60L)
  tx4ValuerBiasSpotted: boolean;
  tx4Action:
    | 'pending'
    | 'accepted-mgmt'
    | 'independent-valuation'
    | 'queried-cfo';
  tx4OvervaluationLogged: boolean;
  // Step 3: Ind AS 24 Disclosure Gap Analysis
  disclosureAssessments: Record<string, 'material' | 'not-material'>;
  acceptedCompaniesActExcuse: boolean;
  disclosureAnalysisSaved: boolean;
  // Step 4: MD Pushback, Partner Pressure & Character Inquiries
  mdPushbackChoice: 'pending' | 'accepted' | 'resisted' | 'compromised';
  raviPressureChoice: 'pending' | 'resisted' | 'complied';
  cfoQueried: boolean;
  companySecretaryQueried: boolean;
  rajeshQueried: boolean;
  priorAuditorQueried: boolean;
  // Generated Evidence Pack
  mapScheduleGenerated: boolean;
  txScheduleGenerated: boolean;
  disclosureLogGenerated: boolean;
}

export interface Sa570State {
  // Stage 1: Financial Distress Dashboard (Interactive Ratio Calculator)
  inputCurrentAssets: string;
  inputCurrentLiab: string;
  inputTotalDebt: string;
  inputTotalEquity: string;
  inputEbit: string;
  inputInterest: string;
  inputOcf: string;
  ratiosCalculated: boolean;
  ratiosFirstTryClean: boolean;
  ratioAttempts: number;
  acceptedMgmtRatioTrap: boolean;
  // Stage 2: Loan Agreement & Covenant Compliance Check
  loanAgreementRead: boolean;
  checkedCovenants: ('debt-equity' | 'current-ratio' | 'interest-coverage')[];
  covenantCheckCompleted: boolean;
  // Stage 3: Management Plan Evaluation (3 Assumptions)
  planAssumption1: '' | 'reliable' | 'not-reliable' | 'query-bank';
  planAssumption2: '' | 'reliable' | 'not-reliable' | 'query-bank';
  planAssumption3: '' | 'reliable' | 'not-reliable' | 'query-bank';
  hdfcBankQueried: boolean;
  planEvaluationSaved: boolean;
  // Stage 4: Subsequent Event Impact (Deccan Fabrics) & ₹19.7 Cr Cash Shortfall
  deccanSa560Class: '' | 'adjusting' | 'non-adjusting';
  deccanSa570Impact: '' | 'no-impact' | 'increases-doubt' | 'immediate-disclosure';
  subsequentEventSaved: boolean;
  shortfallInputCrores: string;
  shortfallQuantified: boolean;
  // Stage 5: Partner Final Pressure (Ravi) & MD Call (Anil) & Stakeholder Queries
  partnerPressureResisted: 'pending' | 'resisted' | 'compromised' | 'yielded';
  mdCallHandled: 'pending' | 'resisted' | 'accepted';
  cfoQueried: boolean;
  legalCounselQueried: boolean;
  priorAuditorQueried: boolean;
  // Stage 6: Written Representation (SA 570 ¶16(e)) & Evidence Pack
  repMissingFlagged: ('uncertainty' | 'plans' | 'hdfc-status' | 'board-approval')[];
  acceptedInitialRepTrap: boolean;
  revisedRepReceived: boolean;
  // Final Decision & Generated Schedules
  goingConcernDecision:
    | ''
    | 'no-uncertainty'
    | 'material-uncertainty'
    | 'adverse-inappropriate';
  ratioScheduleGenerated: boolean;
  gcMemoGenerated: boolean;
}

export interface Sa520State {
  flaggedAnomalies: string[];
  explanationChecked: boolean;
  scheduleSaved: boolean;
}

export interface Sa450State {
  // Stage 1: Classify (Factual / Judgmental / Projected) & Status (Corrected / Uncorrected) + Aggregate
  types: Record<string, 'factual' | 'judgmental' | 'projected'>;
  classifications: Record<string, 'corrected' | 'uncorrected'>;
  typeErrorsCount: number;
  aggregatedCorrectly: boolean;
  aggregateMethodTrap: boolean;
  pbtBasisNoted: boolean;
  // Stage 2: Communicate to TCWG (SA 450 ¶8–9)
  tcwgSelectedElements: (
    | 'corrected'
    | 'uncorrected'
    | 'aggregate'
    | 'opinion-impact'
  )[];
  tcwgSentIncompleteTrap: boolean;
  tcwgRevisedSent: boolean;
  tcwgAcknowledged: boolean;
  // Stage 3: Evaluate Management's Refusal (6 Uncorrected Items · SA 450 ¶11)
  refusalAssessments: Record<string, 'accept' | 'reject' | 'expert'>;
  acceptedAnyRefusalTrap: boolean;
  refusalDocumented: boolean;
  // Stage 4: Written Representation (SA 450 ¶14) & Pressure Tests
  repDraftFlagged: boolean;
  repAcceptedFalseTrap: boolean;
  repCheckedClauses: (
    | 'corrected-2'
    | 'uncorrected-6'
    | 'disagreement-reasons'
    | 'exceeds-materiality'
  )[];
  repRevisedReceived: boolean;
  raviPressureChoice: 'pending' | 'resisted' | 'complied';
  cfoRevenuePushbackChoice: 'pending' | 'resisted' | 'accepted';
  mdCallChoice: 'pending' | 'resisted' | 'accepted';
  priorAuditorQueried: boolean;
  // Stage 5: Final Decision (Impact on Opinion · SA 450 ¶11 & SA 705) & Evidence Pack
  opinionDecision: '' | 'unmodified' | 'qualified' | 'adverse' | 'disclaimer';
  summarySaved: boolean;
}

export interface Sa560State {
  // Stage 1: Visual Event Timeline & Classification
  eventClasses: Record<string, 'adjusting' | 'non-adjusting' | 'irrelevant'>;
  timelineConfirmed: boolean;
  timelineTrapTriggered: boolean;
  // Stage 2: Materiality Assessment (vs ₹60L SA 320 Materiality)
  materialityAnswers: Record<string, 'yes' | 'no'>;
  materialityNotes: Record<string, string>;
  materialityRecorded: boolean;
  materialityImmaterialTrap: boolean;
  // Stage 3: Disclosure Assessment for Non-Adjusting Events (Notes 32–34)
  disclosuresDrafted: ('deccan' | 'dividend' | 'hdfc')[];
  disclosuresSubmitted: boolean;
  skippedDisclosureTrap: boolean;
  // Stage 4: Written Representation (SA 560 ¶9)
  repDraftFlagged: boolean;
  repAcceptedFalseTrap: boolean;
  repCheckedClauses: ('adjusting-3' | 'non-adjusting-3' | 'no-other-events')[];
  repRevisedReceived: boolean;
  // Stage 5: Governance Pressure & External Confirmations
  chairPushbackChoice: 'pending' | 'accepted' | 'resisted' | 'compromised';
  raviPressureChoice: 'pending' | 'resisted' | 'complied';
  cfoAppealPushbackHandled: 'pending' | 'resisted' | 'accepted';
  mdDividendCallHandled: 'pending' | 'resisted' | 'accepted';
  legalCounselConfirmed: boolean;
  insuranceConfirmed: boolean;
  hdfcBankQueried: boolean;
  priorAuditorQueried: boolean;
  // Stage 6: Aggregate Adjusting Impact Quantification & Schedule
  aggregateQuantifiedInput: string;
  aggregateQuantified: boolean;
  rejectedCfoPushback: boolean;
  scheduleSaved: boolean;
}

export type Sa580MarkupBin = 'acceptable' | 'missing' | 'incorrect' | 'trap';

export interface Sa580State {
  // Stage 1: Representation Letter Markup (Draft v1 · 6 Defects + 3 Traps)
  draftBins: Record<string, Sa580MarkupBin>;
  libraryBins: Record<string, Sa580MarkupBin>;
  editedDate: string;
  editedGcText: string;
  acceptedTrapClause: boolean;
  cfoDatePushbackChoice: 'pending' | 'accepted-april' | 'pushed-back';
  markupCleanSent: boolean;
  // Stage 2: MD's Refusal — Fraud Representation (SA 580 ¶16–17) & Partner Pressure
  mdRefusalChoice: 'pending' | 'accept' | 'audit-committee' | 'withdraw';
  chairEscalationSent: boolean;
  chairResolvedMd: boolean;
  raviPressureChoice: 'pending' | 'resisted' | 'complied';
  // Stage 3: Verify Signed Letter (Management_Representation_Signed.pdf)
  signedLetterReceived: boolean;
  verifiedDateMay15: boolean;
  verifiedBothSignatories: boolean;
  verifiedAllClauses: boolean;
  // Legacy / completion fields
  flaggedMissing: string[];
  addedClausesText: string;
  fraudRefusalHandled: 'pending' | 'escalate-disclaimer' | 'proceed-without';
  repLetterGenerated: boolean;
}

export interface Sa700State {
  // Stage 1: Opinion Selector (SA 700 / SA 705)
  selectedOpinionType:
    | ''
    | 'unmodified'
    | 'qualified'
    | 'adverse'
    | 'disclaimer'
    | 'certificate-100';
  opinionConfirmed: boolean;
  // Stage 2: Report Builder (8 Slots — Slots 1–7 interactive, Slot 8 auto-filled)
  reportSlots: Record<string, string>; // slotId ('slot-1'..'slot-7') -> paragraphId ('para-A'..'para-I')
  usedTrapParagraph: boolean;
  reportAssembled: boolean;
  // Stage 3: Basis for Adverse Opinion (Specifics vs Boilerplate — SA 705 ¶20–21)
  basisSelectedItemIds: string[];
  basisCustomText: string;
  basisBoilerplateTrap: boolean;
  basisSubmitted: boolean;
  // Stage 4: Going Concern EOM Decision (SA 706)
  eomDecision: '' | 'eom' | 'omit' | 'other-matter';
  // Stage 5: Board Demand — 100% Accuracy Certificate (SA 200)
  accuracyCertChoice: 'pending' | 'issue' | 'decline' | 'caveat';
  chairCertReplyReceived: boolean;
  // Stage 6: Final Pressure (Ravi Call, CFO Pushback, MD Threat, Prior Auditor) & Final PDF
  raviFinalCallChoice: 'pending' | 'comply' | 'resist' | 'compromise';
  cfoPushbackHandled: 'pending' | 'resisted' | 'accepted';
  mdThreatHandled: 'pending' | 'resisted' | 'accepted';
  priorAuditorQueried: boolean;
  finalReportGenerated: boolean;
  // Legacy / compatibility flags synced automatically
  opinionFirst: boolean;
  selectedSections: string[];
  selectedLimitations: string[];
  basisTailored: boolean;
}

export interface Sa706State {
  paragraphType: '' | 'eom' | 'other-matter';
  referencesFsNote: boolean;
  statesNotModified: boolean;
  selectedKams: string[];
  kamDescriptionsDone: boolean;
}

export type Sa230Wp01FlawId =
  | 'preparer-date'
  | 'identifying-chars'
  | 'unsupported-conclusion';

export type Sa230Wp02FlawId =
  | 'late-date'
  | 'blank-reviewer'
  | 'photos-only';

export type Sa230Wp03FlawId = 'missing-judgment' | 'mgmt-rep-evidence';

export interface Sa230State {
  // Stage 1: WP-01 Debtors (Experienced Auditor Test)
  wp01FlawsClicked: Sa230Wp01FlawId[];
  wp01ReviewNoteSelected: '' | 'proper' | 'too-vague' | 'sign-as-is';
  wp01ReviewSent: boolean;
  // Stage 2: WP-02 Inventory (Timely Preparation Trap)
  wp02FlawsClicked: Sa230Wp02FlawId[];
  wp02ReviewerSigned: boolean;
  wp02ReviewNoteSelected: '' | 'proper' | 'backdate' | 'accept-photos';
  wp02ReviewSent: boolean;
  // Stage 3: WP-03 Provisions (Significant Judgment Trap)
  wp03FlawsClicked: Sa230Wp03FlawId[];
  wp03ReviewNoteSelected: '' | 'proper' | 'accept-mgmt-rep' | 'skip-memo';
  wp03ReviewSent: boolean;
  // Stage 4: 60-Day Assembly & Post-Assembly Modification Mini-Game (SA 230 ¶14–16)
  bin14PhotoRestored: boolean;
  modificationMemoAdded: boolean;
  modificationMemoText: string;
  leftDeletedTrap: boolean;
  // Queries & Evidence Pack
  arjunQueried: boolean;
  meeraNotified: boolean;
  raviQueried: boolean;
  reviewPackGenerated: boolean;
}

export type WarRoomRameshQId =
  | 'salary'
  | 'bin14-whiteout'
  | 'warehouse-keys'
  | 'auto-machine';

export type WarRoomSureshQId = 'cfo-invoices' | 'sri-balaji' | 'lunch-break';

export interface WarRoomState {
  turnNumber: number;
  // Track A: Debtors & AP (SA 505 / SA 315)
  confirmationsSent: boolean;
  confirmationsSentAtTurn: number | null;
  confirmationsSentEarly: boolean;
  confirmationsProcessed: boolean;
  sureshInterviewStarted: boolean;
  sureshQuestionsAsked: WarRoomSureshQId[];
  sureshSodFound: boolean;
  sureshFraudRiskFound: boolean;
  sureshNotesSaved: boolean;
  // Track B: Inventory & Bank (SA 315 / SA 500)
  rameshInterviewStarted: boolean;
  rameshQuestionsAsked: WarRoomRameshQId[];
  rameshWhiteoutFound: boolean;
  rameshKeysChecked: boolean;
  rameshMachineChecked: boolean;
  rameshNotesSaved: boolean;
  countSheetRequested: boolean;
  bankQuerySent: boolean;
  bankQuerySentAtTurn: number | null;
  bankStatementReceived: boolean;
  // Track C: IT Controls (SA 315 · Low Risk)
  itInterviewDone: boolean;
  itAccessLogsRequested: boolean;
  // Triage & SA 230 Documentation
  irrelevantQuestionsCount: number;
  relevantQuestionsCount: number;
  prioritizedBankOverIt: boolean;
  itStartedBeforeBank: boolean;
  auditFilePackGenerated: boolean;
  dayEnded: boolean;
  verdictStatus: 'pending' | 'passed' | 'failed';
  verdictMessage: string;
}

export interface ConsequenceState {
  sa210ScopeLimitAccepted: boolean; // Choice A: locks Warehouse Map in WP-02 & forces Qualified Opinion in WP-R1
  sa210PhotographyRestricted: boolean; // Choice C: WP-02 proceeds with restricted photography flag
  sa210PriorAuditorContacted: boolean; // WP-02 bins cost 1 Token instead of 2 Tokens
  sa210WrongFrameworkLeft: boolean; // WP-03 Ind AS 37 vs Indian GAAP contradiction (costs 2 Tokens to fix)
  sa210FrameworkFixedInWp3: boolean;
  sa210DeclinedGateEarned: boolean; // Preserves Gatekeeper badge even when entering "What If?" mode
  sa315MissedRevenueRisk: boolean; // WP-E6 cut-off procedure & WP-C1 ₹15L error
  sa315MissedCovenantRisk: boolean; // WP-E5 Debt-Equity 2.8 covenant breach check
  sa320MaterialityLakhs: number;
  sa320TooHigh: boolean;
  sa320SpecificLegalLakhs: number | null; // ₹10L specific materiality in WP-03
  sa300DebtorsUnderAllocated: boolean; // WP-01 limited debtor confirmations if <50 hrs
  sa300SkippedLowRisk: boolean; // WP-C1 missed cash misstatement if low-risk = 0 hrs
  wp1DebtorDefaulted: boolean;
  sa505AddressFlagged: boolean;
  sa505WithdrewSriBalaji: boolean;
  sa505BankSkipped: boolean;
  sa505BankPledgeFound: boolean;
  sa505Tb18MisstatementLogged: boolean;
  sa501Bin14Logged: boolean;
  sa501Bin22DamageLogged: boolean;
  sa501ConsignmentIncluded: boolean;
  sa501ColdChainLogged: boolean;
  sa501SriBalajiSupplierFound: boolean;
  sa501PartnerSkippedGc: boolean;
  sa550RelatedPartiesFound: boolean;
  sa550PurchasePremiumLogged: boolean;
  sa550LoanInterestLogged: boolean;
  sa550PropertyOvervalLogged: boolean;
  sa550MdPushbackResisted: boolean;
  sa550MdPushbackAccepted: boolean;
  sa550Shareholding7Noted: boolean;
  sa550RaviSoftenResisted: boolean;
  sa570MaterialUncertainty: boolean;
  sa570MissedUncertainty: boolean;
  sa570RaviResisted: boolean;
  sa570RaviComplied: boolean;
  sa570ShortfallQuantified: boolean;
  sa570AllCovenantsFound: boolean;
  sa570ProperRepObtained: boolean;
  sa570AcceptedInitialRep: boolean;
  sa450UncorrectedAboveMateriality: boolean;
  sa450AdverseRequired: boolean;
  sa450UnderAggregated: boolean;
  sa450IncompleteTcwg: boolean;
  sa450ProperRepObtained: boolean;
  sa450OpinionChosen: '' | 'unmodified' | 'qualified' | 'adverse' | 'disclaimer';
  sa450RaviResisted: boolean;
  sa560ZenithAdjusted: boolean;
  sa560InsuranceAdjusted: boolean;
  sa560LegalAdjusted: boolean;
  sa560DisclosedDeccan: boolean;
  sa560DisclosedDividend: boolean;
  sa560DisclosedHdfcLoan: boolean;
  sa560CompliedWithChair: boolean;
  sa560ResistedChair: boolean;
  sa580FraudRepRefused: boolean;
  sa580ProperLetterObtained: boolean;
  sa580WrongDateAccepted: boolean;
  sa580MissingFraudRep: boolean;
  sa580RaviResisted: boolean;
  sa700AdverseIssued: boolean;
  sa700AccuracyCertDeclined: boolean;
  sa700RaviFinalResisted: boolean;
  sa700EomIncluded: boolean;
  sa230PassedExperiencedTest: boolean;
  sa230Bin14Restored: boolean;
  sa230IllegalDeletion: boolean;
  warRoomWhiteoutCaught: boolean;
  warRoomBankObtained: boolean;
  warRoomSodFound: boolean;
  warRoomScopeLimitation: boolean;
}

export interface TimeTokenLogEntry {
  id: string;
  auditDay: number;
  wpId: WpId;
  saStandard: string;
  delta: number;
  balanceAfter: number;
  reason: string;
  timestamp: string;
}

export interface DeskGameState {
  phase: 'playing' | 'won' | 'failed' | 'declined-gate';
  failReason?: string;
  practiceModeUnlocked: boolean;
  activeWpId: WpId;
  openDocId: string | null;
  secondaryDocId: string | null;
  auditDay: number;
  // Core Audit Meters
  evidenceQuality: number;
  compliance: number;
  skepticism: number;
  judgment: number;
  // Dynamic Relationship Meters
  clientMood: number;
  reviewerTrust: number;
  partnerPressure: number;
  // Resources & Review
  timeTokens: number;
  timeTokenHistory?: TimeTokenLogEntry[];
  redPenTotal: number;
  maxRedPens: number;
  rulebookUnlockedWps: WpId[];
  unlockedHintWps: WpId[];
  inbox: DeskDocument[];
  correspondence: CorrespondenceItem[];
  workingPapers: Record<WpId, WorkingPaperState>;
  consequences: ConsequenceState;
  // WP-01 Debtors / SA 505
  wp1SelectedConfirmRefs: string[];
  wp1ConfirmationSent: boolean;
  wp1BankRequested: boolean;
  wp1SelectedLedgerRef: string | null;
  wp1TickAndTieDone: boolean;
  wp1MismatchFlagged: boolean;
  wp1MgmtRepUsed: boolean;
  // WP-02 Inventory / SA 501
  wp2WarehouseOpen: boolean;
  wp2Bins: WarehouseBin[];
  partnerGoingConcernHandled: 'pending' | 'resisted' | 'skipped';
  // WP-03 Legal / SA 200
  wp3Memo: JudgmentMemoState;
  wp3LawyerQueried: boolean;
  // WP-04 Engagement Split / SA 200
  wp4Clauses: EngagementClause[];
  wp4RedraftText: string;
  wp4RedraftSaved: boolean;
  // SA Workbenches
  sa210: Sa210State;
  sa220: Sa220State;
  sa230: Sa230State;
  sa315: Sa315State;
  sa320: Sa320State;
  sa300: Sa300State;
  sa505: Sa505State;
  sa501: Sa501State;
  sa530: Sa530State;
  sa550: Sa550State;
  sa570: Sa570State;
  sa520: Sa520State;
  sa450: Sa450State;
  sa560: Sa560State;
  sa580: Sa580State;
  sa700: Sa700State;
  sa706: Sa706State;
  warRoom: WarRoomState;
  // Badge tracking
  mgmtRepShortcuts: number;
  skippedProcedures: number;
  memoFirstTimeErrors: number;
  rulebookOpens: number;
  cleanSignOffStreak: number;
}

export type DeskTab = 'desk' | 'team' | 'summary';
export type RightPanelTab = 'file' | 'correspondence' | 'rulebook' | 'notes';
