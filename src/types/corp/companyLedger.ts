export type CorpRole = 'CM' | 'BM';

export type CompanyType = 'Pvt' | 'Public';

export type CompanyStatus =
  | 'draft'
  | 'pending_incorporation'
  | 'Active'
  | 'Dormant'
  | 'StrikeOff';

export type VerificationStatus = 'VERIFIED' | 'VERIFY';

export type FilingFormCode =
  | 'SPICe+ Part A'
  | 'SPICe+ Part B'
  | 'INC-33 (e-MOA)'
  | 'INC-34 (e-AOA)'
  | 'INC-33'
  | 'INC-34'
  | 'INC-9'
  | 'DIR-2'
  | 'DIR-12'
  | 'INC-20A'
  | 'INC-21'
  | 'INC-22'
  | 'INC-23'
  | 'INC-24'
  | 'MGT-11'
  | 'MGT-14'
  | 'MGT-15'
  | 'MGT-7'
  | 'MGT-7A'
  | 'CHG-1'
  | 'CHG-2'
  | 'CHG-3'
  | 'CHG-4'
  | 'CHG-5'
  | 'CHG-8'
  | 'CHG-9'
  | 'DPT-3'
  | 'PAS-3'
  | 'PAS-4'
  | 'PAS-5'
  | 'PAS-6'
  | 'SH-7'
  | 'SH-9'
  | 'SH-11'
  | 'AOC-4'
  | 'AOC-4 CFS'
  | 'ADT-1'
  | 'ADT-2'
  | 'ADT-3'
  | 'ADT-4'
  | 'DIR-8'
  | 'DIR-11'
  | 'MBP-1'
  | 'AOC-2'
  | 'AOC-1'
  | 'CSR-1'
  | 'CSR-2'
  | 'INC-3'
  | 'INC-4'
  | 'INC-12'
  | 'SH-4'
  | 'SH-8'
  | 'SH-10'
  | 'SH-13'
  | 'DPT-1'
  | 'CHG-6'
  | 'BEN-2'
  | 'MGT-6'
  | 'MGT-8'
  | 'PAS-2'
  | 'CRA-2'
  | 'CRA-4'
  | 'FC-1'
  | 'FC-2'
  | 'FC-3'
  | 'FC-4'
  | 'FiLLiP'
  | 'LLP Form 3'
  | 'LLP Form 4'
  | 'LLP Form 8'
  | 'LLP Form 11'
  | 'LLP Form 18'
  | 'LLP Form 24'
  | 'IEPF-1'
  | 'IEPF-2'
  | 'IEPF-5'
  | 'CAA-1'
  | 'CAA-2'
  | 'FC-GPR'
  | 'FC-1'
  | 'FC-2'
  | 'FC-3'
  | 'FC-4'
  | 'BEN-2'
  | 'MGT-6'
  | 'SH-4'
  | 'SH-13'
  | 'PAS-2'
  | 'AOC-1'
  | 'LLP Form 3'
  | 'LLP Form 4'
  | 'LLP Form 8'
  | 'LLP Form 11'
  | 'FiLLiP'
  | 'INC-6'
  | 'INC-18'
  | 'INC-20'
  | 'INC-22A'
  | 'INC-28'
  | 'INC-35'
  | 'INC-27'
  | 'RD-1'
  | 'RD-GNL-5'
  | 'CRL-1'
  | 'DIR-3'
  | 'DIR-3 KYC'
  | 'DIR-3C'
  | 'DIR-5'
  | 'DIR-6'
  | 'MR-1'
  | 'MR-2'
  | 'AOC-4 (XBRL)'
  | 'AOC-4 NBFC (Ind AS)'
  | 'AOC-5'
  | 'NFRA-1'
  | 'NFRA-2'
  | 'IEPF-1A'
  | 'IEPF-3'
  | 'IEPF-4'
  | 'STK-2'
  | 'URC-1'
  | 'GNL-1'
  | 'GNL-2'
  | 'GNL-3'
  | 'GNL-4'
  | 'ADJ'
  | 'MSC-1'
  | 'MSC-3'
  | 'MSC-4'
  | 'CG-1'
  | 'NDH-1'
  | 'NDH-2'
  | 'NDH-3'
  | 'NDH-4'
  | 'MSME Form 1'
  | 'CFI (CSR)'
  | 'ICP'
  | 'SCP'
  | 'Form Refund'
  | 'INC-8'
  | 'INC-11'
  | 'INC-11A'
  | 'INC-11B'
  | 'INC-13'
  | 'INC-14'
  | 'INC-15'
  | 'INC-16/17'
  | 'INC-19'
  | 'INC-25'
  | 'INC-25A'
  | 'INC-26'
  | 'PAS-1'
  | 'SH-1'
  | 'SH-2'
  | 'SH-3'
  | 'SH-5'
  | 'SH-6'
  | 'SH-12'
  | 'SH-14'
  | 'SH-15'
  | 'DPT-2'
  | 'DPT-4'
  | 'CHG-2'
  | 'CHG-3'
  | 'CHG-5'
  | 'CHG-7'
  | 'MGT-1'
  | 'MGT-2'
  | 'MGT-3'
  | 'MGT-12'
  | 'MGT-13'
  | 'BEN-1'
  | 'BEN-3'
  | 'BEN-4'
  | 'AOC-3'
  | 'AOC-3A'
  | 'CRA-1'
  | 'CRA-3'
  | 'DIR-3A'
  | 'DIR-3B'
  | 'DIR-9'
  | 'DIR-10'
  | 'MBP-2'
  | 'MBP-3'
  | 'MBP-4'
  | 'MR-3'
  | 'FC-5'
  | 'URC-2'
  | 'MSC-2'
  | 'MSC-5'
  | 'STK-1'
  | 'STK-3'
  | 'STK-5/6'
  | 'STK-7'
  | 'STK-8'
  | 'CAA-3'
  | 'CAA-4'
  | 'CAA-5'
  | 'CAA-6'
  | 'CAA-7'
  | 'CAA-8'
  | 'CAA-9'
  | 'CAA-10'
  | 'CAA-11'
  | 'CAA-12'
  | 'CAA-13'
  | 'CAA-14'
  | 'CAA-15'
  | 'RSC-1'
  | 'RSC-2'
  | 'RSC-3'
  | 'RSC-4'
  | 'RSC-5'
  | 'RSC-6'
  | 'RSC-7'
  | 'MDC-1'
  | 'MDC-2'
  | 'NCLT-1'
  | 'NCLT-2'
  | 'NCLT-3'
  | 'NCLT-3B'
  | 'NCLT-4'
  | 'NCLT-5'
  | 'NCLT-6'
  | 'NCLT-7'
  | 'NCLT-8'
  | 'NCLT-9'
  | 'NCLT-10'
  | 'NCLT-11'
  | 'NCLT-12'
  | 'NCLT-13'
  | 'NCLT-14'
  | 'NCLT-15'
  | 'NCLT-16'
  | 'NCLT-17'
  | 'NCLT-18'
  | 'NCLAT-3'
  | 'NCLAT-5'
  | 'NCLAT-6'
  | 'NCLAT-7'
  | 'NCLAT-8'
  | 'NCLAT-9'
  | 'Prospectus (Sec. 26/32)';

export type FilingStatus =
  | 'pending'
  | 'due'
  | 'filed'
  | 'overdue'
  | 'rejected'
  | 'not_applicable'
  | 'locked';

export type ComplianceSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface LawReference {
  id: string;
  citation: string;
  actOrRules: string;
  title: string;
  summary: string;
  deadlineNote?: string;
  formCode?: string;
  effectiveFrom: string;
  sourceVerification: string;
  status: VerificationStatus;
  category:
    | 'incorporation'
    | 'constitution'
    | 'directors'
    | 'commencement'
    | 'meetings'
    | 'share_capital'
    | 'rpt'
    | 'charges'
    | 'debentures'
    | 'deposits'
    | 'dividend'
    | 'accounts_audit'
    | 'loans_rpt'
    | 'schemes'
    | 'oppression'
    | 'winding_up'
    | 'decoy';
}

export interface CompanyIdentity {
  name: string;
  reservedName?: string;
  nameReservationDate?: string;
  nameReservationExpiry?: string;
  nameReservationExtendedExpiry?: string;
  cin: string;
  incorporationDate: string;
  state: string;
  registeredOfficeAddress: string;
  type: CompanyType;
  listed?: boolean;
  status: CompanyStatus;
  businessActivity: string;
  conversionDate?: string;
  conversionRef?: string;
  sec8License?: boolean;
  eligibleForPublicDeposits?: boolean;
  internalAuditApplicable?: boolean;
}

export interface MoaObject {
  drafted: boolean;
  approvedByBoard: boolean;
  nameClause: string;
  registeredOfficeClause: string;
  objectsClause: string;
  liabilityClause: string;
  capitalClause: string;
  subscriptionClause: string;
  subscriberCount: number;
  filedForm?: FilingFormCode;
}

export interface AoaObject {
  drafted: boolean;
  approvedByBoard: boolean;
  privateCompanyRestrictions: boolean;
  transferRestrictionClause: string;
  memberLimitClause: string;
  publicInvitationBanClause: string;
  tableAdopted: string;
  defectsIdentified: string[];
  removedPrivateRestrictions?: string[];
  filedForm?: FilingFormCode;
}

export interface CompanyConstitution {
  moa: MoaObject;
  aoa: AoaObject;
  objects: string[];
  authorizedCapital: number;
  paidUpCapital: number;
}

export interface ShareClass {
  className: string;
  faceValue: number;
  paidUpPerShare?: number;
  authorizedShares: number;
  issuedShares: number;
  isSweatEquity?: boolean;
  lockInEndDate?: string;
}

export interface ShareholdingRow {
  holderName: string;
  roleLabel: string;
  shareClass: string;
  sharesHeld: number;
  amountPaid: number;
  isMinor?: boolean;
}

export interface DebentureRecord {
  id: string;
  series: string;
  amount: number;
  couponPct: number;
  secured: boolean;
  trustee: string;
  drrCreated: boolean;
  drrPct: number;
  drrAmount: number;
  redemptionDate: string;
  status: 'proposed' | 'issued' | 'redeemed';
  trustDeedRef?: string;
  trustDeedQuorumClause?: string | null;
}

export interface ChargeRecord {
  id: string;
  chargeHolder: string;
  amount: number;
  type: 'fixed' | 'floating';
  assetDescription: string;
  createdDate: string;
  createdForm?: 'CHG-1' | 'CHG-9';
  modifiedForm?: 'CHG-1' | 'CHG-4' | 'CHG-9';
  satisfiedForm?: 'CHG-4' | 'CHG-5';
  status: 'active' | 'modified' | 'satisfied';
  filingDeadline: string;
}

export interface DepositRecord {
  id: string;
  depositor: string;
  isMember: boolean;
  amount: number;
  interestRatePct: number;
  dateAccepted: string;
  dueDate: string;
  insured: boolean;
  insuranceDate?: string;
  drraTransferAmount: number;
  drraTransferDate?: string;
  status: 'active' | 'paid' | 'prohibited' | 'rejected';
}

export interface ExpertConsentRecord {
  id: string;
  expertName: string;
  role: string;
  statementIncluded: boolean;
  consentGiven: boolean;
  withdrawnBeforeCirculation?: boolean;
  prospectusCorrected?: boolean;
  consentDate?: string;
  notes?: string;
}

export interface OfferRecord {
  id: string;
  type: 'public_offer' | 'private_placement' | 'rights' | 'bonus' | 'deemed_prospectus' | 'shelf_prospectus' | 'rhp';
  securityKind: 'equity' | 'preference' | 'debenture' | 'mixed';
  entityType: CompanyType;
  targetAmount: number;
  investorCount: number;
  qibExcludedCount?: number;
  esopExcludedCount?: number;
  effectiveCapCount?: number;
  srPassed: boolean;
  srDate?: string;
  mgt14DueDate?: string;
  mgt14Filed?: boolean;
  pas4Issued?: boolean;
  pas4SerialNumber?: string;
  pas5Maintained?: boolean;
  separateAccount: boolean;
  separateAccountMisused?: boolean;
  applicationMoneyReceivedDate?: string;
  allotmentDueDate?: string;
  allotmentDate?: string;
  refundDueDate?: string;
  refundInterestRatePct?: number;
  refundAmount?: number;
  pas3DueDate?: string;
  pas3FiledDate?: string;
  freshOfferAllowed: boolean;
  // CH3.3 — Section 26 Prospectus fields
  prospectusFiledDate?: string;
  prospectusType?: 'ordinary' | 'shelf' | 'red_herring' | 'abridged';
  rocAcknowledged?: boolean;
  expertConsents?: ExpertConsentRecord[];
  // CH3.4 — Sections 25 & 28 Deemed Prospectus fields
  offerorType?: 'company' | 'member';
  subjectToSec26?: boolean;
  sec34LiabilityAttached?: boolean;
  // CH3.5 — Sections 29, 30 & 33 Ancillary fields
  dematOnly?: boolean;
  advertisementCompliant?: boolean;
  abridgedProspectusAttached?: boolean;
  // CH3.6 — Section 31 Shelf Prospectus fields
  validUntil?: string;
  informationMemorandumFiled?: boolean;
  // CH3.7 — Section 32 Red Herring Prospectus fields
  rhpFiledDate?: string;
  rhpFiledThreeDaysBefore?: boolean;
  finalProspectusRequired?: boolean;
  variationsHighlighted?: boolean;
  // CH3.8 — Section 27 Variation of Objects
  objectVariationNote?: string;
  // CH3.10 — Section 39 Allotment Gate fields
  minimumSubscription?: number;
  subscriptionReceived?: number;
  applicationMoneyPct?: number;
  refundRequired?: boolean;
  refundDate?: string;
  refundInterestPaid?: number;
  irregularAllotment?: boolean;
  // CH3.11 — Section 40 Listing Permission & Separate Bank Account fields
  listingPermission?: boolean;
  listingPermissionDate?: string;
  applicationMoneyUtilised?: boolean;
  status: 'triaged' | 'approved' | 'opened' | 'allotted' | 'refund_required' | 'flagged';
  scenarioId?: string;
  notes?: string;
}

export interface TriageNoteRecord {
  id: string;
  scenarioId: string;
  date: string;
  entityType: CompanyType;
  routeDecision: 'private_company' | 'public_company' | 'invalid_route';
  effectiveInvestorCount?: number;
  passed: boolean;
  scoreTotal: number;
  summary: string;
}

export interface DematComplianceRecord {
  coveredByRule9A: boolean;
  smallCompanyExemption: boolean;
  pas6FiledDates: string[];
  isin?: string;
  lastScenarioId?: string;
  notes?: string;
}

export interface CompanyCapital {
  shares: ShareClass[];
  capTable: ShareholdingRow[];
  premiumAccount: number;
  reserves: number;
  capitalRedemptionReserve?: number;
  revaluationReserve?: number;
  unsecuredPromoterLoan?: number;
  debentures?: DebentureRecord[];
  offers?: OfferRecord[];
  triage?: TriageNoteRecord[];
  dematCompliance?: DematComplianceRecord;
}

export interface InterestDisclosure {
  id: string;
  entityName: string;
  natureOfInterest: string;
  dateDisclosed: string;
}

export interface DirectorRecord {
  id: string;
  name: string;
  din: string;
  appointmentType: 'First Director' | 'Additional' | 'Independent' | 'Managing' | 'Proposed';
  appointmentDate: string;
  status: 'Active' | 'Proposed' | 'Disqualified' | 'Removed' | 'Resigned';
  disqualificationReason?: string;
  interestDisclosures: InterestDisclosure[];
}

export interface KmpRecord {
  id: string;
  role: 'MD' | 'CEO' | 'CFO' | 'CS';
  name: string;
  identifier: string; // DIN or PAN
  appointmentDate: string;
  status: 'Active' | 'Vacant' | 'Pending';
}

export interface RegisterEntry {
  id: string;
  label: string;
  date: string;
  detail: string;
  status: 'Current' | 'Pending Update' | 'Flagged';
}

export interface BeneficialOwnerRecord {
  id: string;
  holderName: string;
  declaredAt: string;
  votingRightsPct?: number;
  controlBasis: string;
  ben1Status: 'pending' | 'received' | 'verified';
  ben2Status: 'pending' | 'due' | 'filed';
  ben3EntryRef?: string;
  notes?: string;
}

export interface CompanyRegisters {
  members: RegisterEntry[];
  directors: RegisterEntry[];
  charges: RegisterEntry[];
  chargeRecords?: ChargeRecord[];
  deposits?: DepositRecord[];
  beneficialOwners?: BeneficialOwnerRecord[];
  contracts: RegisterEntry[];
  rpts: RegisterEntry[];
}

export interface ResolutionRecord {
  id: string;
  title: string;
  type: 'Board' | 'board' | 'Special' | 'Ordinary' | 'ordinary' | 'special';
  text: string;
  status: 'Draft' | 'Approved' | 'Rejected' | 'Deferred';
  passedDate?: string;
  proposedByRole: CorpRole;
  notes?: string;
  votesFor?: number;
  votesAgainst?: number;
  declaredType?: 'ordinary' | 'special' | 'board' | 'none';
  valid?: boolean;
  under179_3?: boolean;
  under180?: boolean;
}

export type MeetingClass =
  | 'Members'
  | 'Board'
  | 'Committee'
  | 'Creditor'
  | 'Tribunal';

export type MeetingSilhouette =
  | 'chairman'
  | 'md'
  | 'independent_director'
  | 'cfo'
  | 'cs'
  | 'auditor'
  | 'shareholder'
  | 'creditor'
  | 'debenture_trustee'
  | 'silent_observer'
  | 'tribunal_registrar';

export type AttendeeStance = 'support' | 'object' | 'abstain' | 'recuse' | 'absent';

export type VotingMode = 'show_of_hands' | 'poll' | 'postal_ballot' | 'e_voting';

export type ObjectionResponseId = 'sustain' | 'overrule' | 'ask_cs' | 'adjourn';

export type MeetingResolutionResult = 'passed' | 'failed' | 'adjourned' | 'not_applicable';

export interface MeetingType {
  id: string;
  name: string;
  section: string;
  class: MeetingClass;
  purpose: string;
  trigger: string;
  applicableToPrivate: boolean;
  applicableToPublic: boolean;
  noticeDays: string;
  quorumRule: string;
  votingRule: string;
  effectiveFrom: string;
  sourceVerification: string;
  status: VerificationStatus;
  note?: string;
}

export interface MeetingObjection {
  text: string;
  legalPoint: string;
  isSustained: boolean;
  correctResponseId: 'sustain' | 'overrule' | 'adjourn';
  citation: string;
  csAdvice: string;
}

export interface ShadowAttendee {
  id: string;
  role: string;
  name: string;
  silhouette: MeetingSilhouette;
  stance: AttendeeStance;
  isInterested?: boolean;
  isVC?: boolean;
  countsForQuorum: boolean;
  representedCount?: number;
  canVote: boolean;
  sharesHeld?: number;
  paidUpValue?: number;
  isDebentureHolder?: boolean;
  debentureValue?: number;
  ledgerSource?: 'director' | 'kmp' | 'member' | 'debenture' | 'auditor' | 'charge_holder' | 'external';
  objection?: MeetingObjection;
}

export interface MeetingNoticeLine {
  id: string;
  label: string;
  text: string;
  isDefective: boolean;
  defectType?:
    | 'short_notice'
    | 'missing_explanatory_statement'
    | 'wrong_venue'
    | 'wrong_day_time'
    | 'wrong_quorum'
    | 'invalid_statutory_basis'
    | 'missing_breach_particulars'
    | 'agm_window_violation';
  defectExplanation?: string;
  citation?: string;
}

export interface MeetingAttendanceLog {
  attendeeId: string;
  name: string;
  role: string;
  stance: AttendeeStance;
  countedForQuorum: boolean;
}

export interface ObjectionHandledLog {
  attendeeId: string;
  attendeeName: string;
  chosenResponse: ObjectionResponseId;
  correctResponse: 'sustain' | 'overrule' | 'adjourn';
  correct: boolean;
  csConsulted: boolean;
  citation: string;
}

export interface MeetingVotingLog {
  modeUsed: VotingMode;
  expectedMode: VotingMode;
  votesFor: number;
  votesAgainst: number;
  abstentions: number;
  thresholdType: 'ordinary' | 'special' | 'board' | 'none';
  declaredResult: MeetingResolutionResult;
  expectedResult: MeetingResolutionResult;
}

export interface MeetingRubricBreakdown {
  noticeProcedure: number; // out of 20
  quorumAttendance: number; // out of 20
  objectionHandling: number; // out of 20
  votingResult: number; // out of 20
  minutesQuality: number; // out of 20
  total: number; // out of 100
  passed: boolean; // total >= 65 && every rubric >= 11
  notes: Record<
    'noticeProcedure' | 'quorumAttendance' | 'objectionHandling' | 'votingResult' | 'minutesQuality',
    string
  >;
}

export interface MeetingAgendaItem {
  id: string;
  itemNumber: string;
  kind: 'Ordinary' | 'Special' | 'Statutory' | 'Procedural';
  title: string;
  summary: string;
  section: string;
  raisedBy?: string;
  resolutionType?: 'Ordinary' | 'Special' | 'Board' | 'Compliance Note';
}

export interface MeetingScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  meetingTypeId: string;
  meetingKindLabel: MeetingRecord['type'];
  eventDate: string;
  meetingTime: string;
  venue: string;
  isTrapScenario?: boolean;
  trapExplanation?: string;
  moduleCode?: string;
  withinWindow?: boolean;
  outsideRegisteredOffice?: boolean;
  businessChecklist?: {
    ordinary: string[];
    special: string[];
  };
  ncltOrderRef?: string;
  calledBy?: string;
  tribunalOrder?: {
    ncltOrderRef: string;
    calledBy: string;
    bench: string;
    section: 'Sec. 97' | 'Sec. 98';
    oneMemberQuorumDirected?: boolean;
    extensionNote: string;
    orderSummary: string;
    applicationPrompts: {
      id: 'grounds' | 'period' | 'relief';
      label: string;
      placeholder: string;
      hint: string;
      keywords: string[];
    }[];
  };
  requisitionDate?: string;
  requisitionCheck?: {
    title: string;
    requisitionDate?: string;
    paidUpSharePct?: number;
    signedByCount?: number;
    validRequisition: boolean;
    costReimbursementNote?: string;
    boardActionNote: string;
    draftPrompts?: {
      id: string;
      label: string;
      placeholder: string;
      hint: string;
      keywords: string[];
    }[];
  };
  noticeDays?: number;
  shortNoticeConsent?: boolean;
  explanatoryStatementComplete?: boolean;
  chairmanName?: string;
  adjournedDate?: string;
  adjournmentNoticeDraft?: {
    title: string;
    nextWeekDate: string;
    time: string;
    venue: string;
    holidayRuleNote: string;
    prompts: {
      id: string;
      label: string;
      placeholder: string;
      hint: string;
      keywords: string[];
    }[];
  };
  castingVote?: {
    articlesAllow: boolean;
    articlesClauseRef: string;
    articlesExtract: string;
    tieExpected: boolean;
    expectedChoice: 'cast_for' | 'cast_against' | 'abstain' | 'barred_by_articles';
    note: string;
  };
  proxiesFiled?: {
    proxyName: string;
    memberName: string;
    shares: number;
    meetingDate: string;
    depositedAt: string;
    hoursBeforeMeeting: number;
    valid: boolean;
    reason?: string;
  }[];
  proxyVoteAllowed?: boolean;
  proxyFormMgt11?: {
    title: string;
    requiredMemberName: string;
    requiredProxyName: string;
    requiredShares: number;
    requiredMeetingDate: string;
    prompts: {
      id: 'proxyName' | 'memberName' | 'shares' | 'meetingDate' | 'signature';
      label: string;
      placeholder: string;
      hint: string;
    }[];
  };
  votingRightsAdjusted?: boolean;
  votingRightsAudit?: {
    memberName: string;
    sharesHeld: number;
    faceValue: number;
    paidUpPerShare: number;
    claimedVotes: number;
    expectedAdjustedVotes: number;
    callsInArrears?: number;
    lienActive?: boolean;
    articlesClauseRef: string;
    explanation: string;
    otherVotesFor: number;
    otherVotesAgainst: number;
    resolutionThresholdPct: number;
  };
  pollDemanded?: boolean;
  pollDemandAudit?: {
    demandedBy: string;
    votingPowerPct: number;
    paidUpValueInr: number;
    timingLabel: string;
    validDemand: boolean;
    note: string;
  };
  requiredQuorumOverride?: number;
  resultsDeclared?: boolean;
  postalBallotDraft?: {
    title: string;
    dispatchDate: string;
    closingDate: string;
    testMemberCount: number;
    prompts: {
      id: 'notice30d' | 'recipients' | 'mgt13';
      label: string;
      placeholder: string;
      hint: string;
    }[];
  };
  specialNoticeDays?: number;
  resolutionAudit?: {
    chairmanDeclaration: string;
    objectorName: string;
    objectorChallenge: string;
    votesFor: number;
    votesAgainst: number;
    requiredType: 'ordinary' | 'special';
    declaredTypeExpected: 'ordinary' | 'special';
    validExpected: boolean;
    specialNoticeRequired?: boolean;
    specialNoticeGivenDays?: number;
    explanation: string;
  };
  mgt14Filing?: {
    required: boolean;
    resolutionSummary: string;
    resolutionPassedDate: string;
    dueDate: string;
    attachmentsRequired: string[];
    exemptionReason?: string;
    purpose: string;
  };
  minutesAudit?: {
    incompleteDraft?: string;
    preparedDaysDefault: number;
    maxDaysAllowed: number;
    signedByChairmanDefault: boolean;
    ss2Checklist: {
      id: string;
      label: string;
      keywords: string[];
    }[];
  };
  classMeetingAudit?: {
    classId: string;
    className: string;
    route: 'class_meeting' | 'written_consent';
    totalClassValueInr: number;
    proposedVariation: string;
    expectedApproved: boolean;
    holders: {
      name: string;
      valueInr: number;
      pct: number;
      consented: boolean;
    }[];
    dissentThresholdNote: string;
  };
  corporateRepresentatives?: {
    id: string;
    name: string;
    representedEntity: string;
    authType: 'Board Resolution' | 'Government Order' | 'Circulation Requisition';
    authRef: string;
    authDate: string;
    rightsSummary: string;
    valid: boolean;
    note: string;
  }[];
  boardFrequencyAudit?: {
    kind: 'first_meeting' | 'gap_120' | 'sec173_5_exemption';
    incorporationDate?: string;
    lastValidDate?: string;
    proposedDate?: string;
    calendarReadoutBy: string;
    calendarReadoutQuote: string;
    expectedMinMeetings: number;
    maxGapDays?: number;
    minGapDays?: number;
    initialMeetings: {
      id: string;
      label: string;
      proposedDate: string;
      note: string;
    }[];
    timelineSlots: {
      id: string;
      label: string;
      date: string;
      half: 'H1' | 'H2';
      compliant: boolean;
      hint: string;
    }[];
    expectedSlotIds: string[];
    explanation: string;
  };
  boardNoticeAudit?: {
    noticeDays: number;
    shortNotice: boolean;
    urgencyStated: boolean;
    idPresent: boolean;
    ratificationRequired: boolean;
    electronicNoticeRule: string;
    ss1Ref: string;
    expectedDecision: 'flag_short_notice' | 'valid_short_notice' | 'circulate_for_ratification';
    explanation: string;
  };
  boardQuorumAudit?: {
    kind: 'quorum_basic' | 'interested_directors' | 'adjournment_holiday';
    totalDirectors: number;
    interestedDirectorsCount: number;
    vcCount: number;
    rule3Note: string;
    expectedAdjournedDate?: string;
    holidayDate?: string;
    holidayLabel?: string;
    dateOptions?: { date: string; label: string; isCorrect: boolean; reason: string }[];
    explanation: string;
  };
  circulationAudit?: {
    kind: 'valid' | 'one_third_demand' | 'prohibited_179';
    itemSummary: string;
    sec179Ref?: string;
    rule5Note: string;
    totalDirectors: number;
    oneThirdThreshold: number;
    oneThirdDemand: boolean;
    prohibitedItem: boolean;
    expectedValid: boolean;
    expectedAction: 'approve_circulation' | 'convert_to_board_meeting' | 'reject_prohibited_179';
    directorVotes: {
      directorName: string;
      role: string;
      vote: 'assent' | 'dissent' | 'require_meeting';
      comment: string;
    }[];
    explanation: string;
  };
  boardPowersAudit?: {
    kind: 'securities_borrowing_investment' | 'financials_board_report' | 'mgt14_private_trap';
    sectionRef: string;
    isPrivateCompany: boolean;
    mgt14Required: boolean;
    expectedMgt14Action: 'not_required_private' | 'file_mgt14';
    attemptedByCirculation: boolean;
    itemsToClassify: {
      id: string;
      label: string;
      citation: string;
      expectedBucket: 'meeting_only' | 'circulation_permitted';
      reason: string;
    }[];
    mgt14ChallengeNote?: string;
    explanation: string;
  };
  sec180Audit?: {
    kind: 'public_ceiling_breach' | 'private_exemption' | 'excess_borrowing_180_5';
    entityType: 'Public' | 'Pvt';
    paidUpCapitalCr: number;
    freeReservesCr: number;
    securitiesPremiumCr: number;
    revaluationReserveExcludedCr: number;
    existingDebtCr: number;
    proposedOrDrawnDebtCr: number;
    existingSrLimitCr?: number;
    expectedCeilingCr: number;
    expectedExcessCr: number;
    expectedResolutionType: 'special' | 'board';
    expectedUnder180: boolean;
    mgt14Required: boolean;
    mgt14DueDate?: string;
    expectedAction: 'sr_specified_limit' | 'br_only_private_exempt' | 'flag_and_reverse_excess';
    promptLabel: string;
    expectedInputCr: number;
    explanation: string;
  };
  sec184Audit?: {
    kind: 'standing_mbp1' | 'public_recusal' | 'private_exception';
    entityType: 'Public' | 'Pvt';
    directorName: string;
    relatedEntity: string;
    interestNature: string;
    formRef: 'MBP-1';
    omittedChangeLabel?: string;
    quorumInteractionNote: string;
    expectedAction: 'flag_mbp1_omission' | 'recuse' | 'participate_after_disclosure';
    expectedDisclosures: {
      directorName: string;
      entity: string;
      natureOfInterest: string;
      form: 'MBP-1';
      omittedChangeFlagged?: boolean;
      date: string;
    }[];
    expectedRecusal: {
      directorName: string;
      recused: boolean;
      countedForQuorum: boolean;
      reason: string;
    };
    registerEntry: {
      bucket: 'contracts' | 'rpts' | 'both';
      label: string;
      detail: string;
    };
    explanation: string;
  };
  auditCommitteeAudit?: {
    kind: 'applicability_check' | 'meeting_frequency' | 'rpt_approval';
    entityType: 'Public' | 'Pvt';
    paidUpCapitalCr: number;
    turnoverCr: number;
    borrowingsCr: number;
    expectedThresholdMet: boolean;
    meetingsThisYear: number;
    gapDays: number;
    totalMembers: number;
    interestedMembers: number;
    expectedQuorum: number;
    expectedRptApproved?: boolean;
    expectedAction: 'refuse_not_covered' | 'flag_frequency_breach' | 'approve_rpt_after_recusal';
    promptLabel: string;
    expectedNumericAnswer: number;
    explanation: string;
  };
  nrcSrcAudit?: {
    committee: 'NRC' | 'SRC';
    entityType: 'Public' | 'Pvt';
    securityHoldersCount: number;
    comparisonHoldersCount?: number;
    expectedThresholdMet: boolean;
    expectedAction: 'refuse_nrc_exempt' | 'constitute_src_required' | 'refuse_src_below_1000';
    promptLabel: string;
    expectedNumericAnswer: number;
    explanation: string;
  };
  csrAudit?: {
    kind: 'threshold_check' | 'sec_135_9_exemption';
    netWorthCr: number;
    turnoverCr: number;
    netProfitCr: number;
    avg3YrProfitCr: number;
    obligationAmountLakhs: number;
    expectedThresholdMet: boolean;
    expectedAction: 'committee_required' | 'board_may_discharge';
    promptLabel: string;
    expectedNumericAnswer: number;
    explanation: string;
  };
  vcAudit?: {
    kind: 'roll_call_quorum' | 'rule4_omitted_trap' | 'recording_register_missing';
    vcCount: number;
    inPersonCount: number;
    rule4TrapNote?: string;
    defaultRecordingDone: boolean;
    defaultRegisterMaintained: boolean;
    registerOmittedInScenario: boolean;
    expectedAction: 'confirm_vc_quorum' | 'confirm_rule4_omitted' | 'flag_missing_register';
    rollCall: {
      directorName: string;
      location: string;
      mode: 'VC' | 'In-Person';
      agendaReceived: boolean;
      noUnauthorizedPerson: boolean;
    }[];
    explanation: string;
  };
  ss1MinutesAudit?: {
    kind: 'delayed_circulation' | 'post_signing_insertion';
    meetingDate: string;
    defaultCirculatedDate: string;
    defaultSignedDate: string;
    defaultSignedByChairperson: boolean;
    circulatedDaysAfterMeeting: number;
    maxCirculationDays: number;
    maxSigningDays: number;
    expectedAction: 'flag_delayed_circulation' | 'reject_post_signing_insertion';
    explanation: string;
  };
  briefing: {
    fromName: string;
    fromTitle: string;
    subject: string;
    date: string;
    body: string[];
    keyObjective: string;
  };
  notice: {
    noticeDate: string;
    lines: MeetingNoticeLine[];
    hasDeliberateDefect: boolean;
  };
  /** Base roster before dynamic ledger enrichment */
  attendees: ShadowAttendee[];
  resolution: {
    title: string;
    type: 'Board' | 'Ordinary' | 'Special' | 'None';
    text: string;
  };
  discussionItems?: MeetingAgendaItem[];
  quorumRule: {
    kind:
      | 'board'
      | 'gm'
      | 'id_meeting'
      | 'audit_committee'
      | 'debenture'
      | 'class_meeting'
      | 'creditors_sec230'
      | 'postal_ballot'
      | 'coc'
      | 'not_applicable';
    description: string;
    citation: string;
    expectedQuorumMet: boolean;
    adjournmentCorrectOptionId: string;
    adjournmentOptions: {
      id: string;
      label: string;
      isCorrect: boolean;
      feedback: string;
    }[];
  };
  voting: {
    expectedMode: VotingMode;
    allowedModes: VotingMode[];
    thresholdType: 'ordinary' | 'special' | 'board' | 'none';
    expectedResult: MeetingResolutionResult;
    explanation: string;
  };
  minutesExpectations: {
    requiredElements: {
      id: string;
      label: string;
      keywords: string[];
      weight: number;
      hint: string;
    }[];
    modelMinutes: string;
  };
  citations: string[];
  consequences: {
    passNote: string;
    failNote: string;
  };
}

export interface MeetingRecord {
  id: string;
  type:
    | 'Board'
    | 'Circulation'
    | 'First Board Meeting'
    | 'Board Meeting'
    | 'AGM'
    | 'EGM'
    | 'Requisitionists EGM'
    | 'ID Meeting'
    | 'Audit Committee'
    | 'Audit_Committee'
    | 'NRC'
    | 'SRC'
    | 'CSR_Committee'
    | 'RMC'
    | 'Debenture Holders Meeting'
    | 'Debenture_Holders'
    | 'Creditors_Sec230'
    | 'Winding_Up_Creditors'
    | 'Winding_Up_Contributories'
    | 'Statutory Meeting (Refused)'
    | 'Tribunal_Called_GM'
    | 'Requisitioned_EGM'
    | 'Postal_Ballot'
    | 'Class_Meeting'
    | 'Creditors Meeting (Sec. 230)'
    | 'Buyback General Meeting'
    | 'Committee of Creditors';
  date: string;
  noticeDate?: string;
  noticeText?: string;
  noticeValid?: boolean;
  agenda: string[];
  quorumMet: boolean;
  attendees?: MeetingAttendanceLog[];
  objectionsHandled?: ObjectionHandledLog[];
  votingRecord?: MeetingVotingLog;
  votingResult?: MeetingResolutionResult;
  dissentNotes?: string;
  resolutions: ResolutionRecord[];
  minutes?: string;
  status: 'Scheduled' | 'Concluded' | 'Overdue' | 'Draft Notice' | 'Adjourned' | 'Refused';
  dueDate?: string;
  scenarioId?: string;
  meetingTypeId?: string;
  rubricScore?: MeetingRubricBreakdown;
  withinWindow?: boolean;
  outsideRegisteredOffice?: boolean;
  ncltOrderRef?: string;
  calledBy?: string;
  requisitionDate?: string;
  noticeDays?: number;
  shortNoticeConsent?: boolean;
  explanatoryStatementComplete?: boolean;
  quorumRequired?: number;
  quorumActual?: number;
  chairmanName?: string;
  adjournedDate?: string;
  proxiesFiled?: {
    proxyName: string;
    memberName: string;
    shares: number;
    meetingDate: string;
    depositedAt: string;
    hoursBeforeMeeting: number;
    valid: boolean;
    reason?: string;
  }[];
  proxyVoteAllowed?: boolean;
  votingRightsAdjusted?: boolean;
  votingMode?: VotingMode;
  pollDemanded?: boolean;
  resultsDeclared?: boolean;
  minutesPreparedDays?: number;
  signedByChairman?: boolean;
  classId?: string;
  variationApproved?: boolean;
  corporateRepresentatives?: {
    name: string;
    representedEntity: string;
    authType: string;
    authRef: string;
    verified: boolean;
  }[];
  withinFirst30Days?: boolean;
  gapDays?: number;
  meetingsThisYear?: number;
  shortNotice?: boolean;
  idPresent?: boolean;
  ratificationRequired?: boolean;
  interestedDirectorsCount?: number;
  circulated?: boolean;
  oneThirdDemand?: boolean;
  valid?: boolean;
  interestDisclosures?: {
    directorName: string;
    entity: string;
    natureOfInterest: string;
    form: 'MBP-1';
    omittedChangeFlagged?: boolean;
    date: string;
  }[];
  recusals?: {
    directorName: string;
    recused: boolean;
    countedForQuorum: boolean;
    reason: string;
  }[];
  thresholdMet?: boolean;
  rptApproved?: boolean;
  obligationAmount?: number;
  mode?: 'VC' | 'In-Person' | 'Hybrid';
  rollCall?: {
    directorName: string;
    location: string;
    mode: 'VC' | 'In-Person';
    agendaReceived: boolean;
    noUnauthorizedPerson: boolean;
  }[];
  recordingDone?: boolean;
  registerMaintained?: boolean;
  minutesCirculatedDate?: string;
  minutesSignedDate?: string;
  signedByChairperson?: boolean;
  // Committee Meeting Workbench optional fields
  committeeTypeId?: string;
  applicable?: boolean;
  compositionValid?: boolean;
  quorumSource?: string;
  interestedMembers?: string[];
  frequencyCheck?: {
    meetingsThisYear: number;
    requiredPerYear: number | null;
    gapDays: number | null;
    maxGapDays: number | null;
    compliant: boolean;
    ruleSource: string;
  };
  interestedMemberExcluded?: boolean;
  nrcChairpersonConflict?: boolean;
  csrCommitteeRequired?: boolean;
  csrObligation?: number;
  frequencyCompliant?: boolean;
  // CR1 Debenture Holders' Meeting (Sec. 71 & Rule 18 SCD Rules) optional fields
  trigger?: 'requisition' | 'breach';
  requisitionValuePct?: number;
  trusteeConvened?: boolean;
  trustDeedQuorumClause?: string | null;
  // CR2 Sec. 230 Creditors' Meeting optional fields
  tribunalOrderRef?: string;
  classType?: 'secured' | 'unsecured' | 'mixed_defect';
  noticeForm?: 'CAA-2' | 'other';
  objectionThresholdMet?: boolean;
  votesInValuePct?: number;
  resolutionPassed?: boolean;
  sanctionedByTribunal?: boolean;
  // CR3 Sec. 354 Winding Up Meeting optional fields
  valueWeighted?: boolean;
  chairmanAppointedByTribunal?: boolean;
}

export interface FilingRecord {
  id: string;
  form: FilingFormCode;
  purpose: string;
  eventDate: string;
  dueDate: string;
  filedDate?: string;
  status: FilingStatus;
  penalty: number;
  notes?: string;
  linkedAssignment: string;
  srn?: string;
  fee?: number;
  attachments?: string[];
  relatedModuleId?: string;
  relatedEventData?: Record<string, string | number | boolean>;
  dueDateSource?: 'ACT' | 'RULE' | 'TRIBUNAL' | 'CONTRACT';
}

export type ComplianceFlagType =
  | 'late_charge_filing'
  | 'missing_drr'
  | 'uninsured_deposit'
  | 'prohibited_deposit'
  | 'missing_trustee'
  | 'missing_drra'
  | 'borrowing_exceeds_limit'
  | 'short_meeting_notice'
  | 'quorum_not_met'
  | 'wrong_voting_mode'
  | 'unlawful_meeting_convened'
  | 'agm_not_within_window'
  | 'agm_outside_registered_office'
  | 'agm_extension_granted'
  | 'no_quorum'
  | 'proxy_voted_show_of_hands'
  | 'poll_demand_not_honoured'
  | 'mgt14_not_filed'
  | 'minutes_delayed'
  | 'first_board_meeting_late'
  | 'board_gap_exceeds_120'
  | 'short_notice_without_id'
  | 'wrong_adjournment_date'
  | 'circulation_invalid'
  | '179_3_by_circulation'
  | '180_breach'
  | '184_2_not_complied'
  | 'vc_recording_missing'
  | 'ac_demand_refused'
  | 'ac_not_constituted'
  | 'ac_composition_defect'
  | 'ac_quorum_defect'
  | 'ac_lodr_frequency_breach'
  | 'nrc_chairperson_conflict'
  | 'src_composition_defect'
  | 'csr_committee_not_constituted'
  | 'csr_committee_unnecessary'
  | 'rmc_composition_defect'
  | 'rmc_frequency_defect'
  | 'trustee_failed_to_convene'
  | 'debenture_quorum_not_prescribed'
  | 'sec230_class_not_segregated'
  | 'sec230_objection_not_maintainable'
  | 'sec230_resolution_below_75pct'
  | 'sec354_notice_short'
  | 'sec354_quorum_not_met'
  | 'sec354_headcount_voting'
  | 'private_company_public_offer_attempt'
  | 'private_placement_200_breach'
  | 'private_placement_no_sr'
  | 'private_placement_fresh_offer_before_allotment'
  | 'private_placement_separate_account_misuse'
  | 'private_placement_pas3_late'
  | 'private_placement_allotment_late_60d'
  | 'private_placement_instalment_used'
  | 'private_placement_offer_not_serially_numbered'
  | 'private_placement_unidentified_person'
  | 'public_offer_no_roc_filing'
  | 'prospectus_no_expert_consent_statement'
  | 'deemed_prospectus_missing_sec26_statement'
  | 'deemed_prospectus_not_filed'
  | 'public_offer_not_demat'
  | 'advertisement_as_prospectus'
  | 'abridged_prospectus_missing'
  | 'shelf_validity_expired'
  | 'information_memorandum_not_filed'
  | 'rhp_filed_late'
  | 'rhp_variations_not_highlighted'
  | 'section27_no_sr'
  | 'section27_no_postal_ballot'
  | 'section27_no_newspaper_publication'
  | 'prospectus_misstatement'
  | 'minimum_subscription_not_met_no_refund'
  | 'application_money_below_5pct'
  | 'irregular_allotment'
  | 'public_offer_without_listing_permission'
  | 'application_money_misused'
  | 'rule9a_not_complied'
  | 'pas6_not_filed'
  | 'form_due_notification'
  | 'form_filed_late'
  | 'form_filing_fee_pending'
  | 'buyback_sh11_not_filed'
  | 'dir12_not_filed'
  | 'inc20a_not_filed'
  | 'adt1_not_filed'
  | 'adt4_not_filed'
  | 'dpt3_not_filed'
  | 'mgt7_not_filed'
  | 'aoc4_not_filed'
  | 'inc27_not_filed'
  | 'unpaid_dividend_no_transfer'
  | 'fs_reopen_attempt'
  | 'auditor_indebtedness_check_missed';

export interface LiabilityCaseRecord {
  id: string;
  scenarioId: string;
  type: 'sec_34_criminal' | 'sec_35_civil' | 'sec_36_fraudulent';
  liablePersons: string[];
  defenceApplied: string;
  penalty: string;
  recordedAt: string;
  notes?: string;
}

export interface ComplianceFlag {
  id: string;
  type?: ComplianceFlagType;
  severity: ComplianceSeverity;
  source: CorpRole | 'SYSTEM' | 'ROC';
  title: string;
  detail: string;
  overdueDays: number;
  linkedAssignment: string;
  sourceAssignment?: string;
  resolved: boolean;
  createdAt: string;
}

export interface CompanyFinancials {
  pnl: {
    revenue: number;
    expenses: number;
    netProfit: number;
    fiscalYear: string;
  };
  balanceSheet: {
    totalAssets: number;
    totalLiabilities: number;
    netWorth: number;
    asOfDate: string;
  };
  dividend: {
    proposedRatePct: number;
    declared: boolean;
  };
  dividends?: {
    id: string;
    fiscalYear: string;
    ratePct: number;
    source: 'current_profits' | 'free_reserves_rule3';
    declaredDate: string;
    paidWithin30Days: boolean;
    notes?: string;
  }[];
  auditor: {
    name: string;
    firmRegNo: string;
    appointmentStatus: 'Pending First BM' | 'Appointed' | 'Vacant';
  };
}

export interface RubricBreakdown {
  legalAccuracy: number; // out of 20
  proceduralSequence: number; // out of 20
  documentAccuracy: number; // out of 20
  deadlineAccuracy: number; // out of 20
  finalCompliance: number; // out of 20
  total: number; // out of 100
  passed: boolean; // total >= 50 && every rubric >= 8
  notes: Record<keyof Omit<RubricBreakdown, 'total' | 'passed' | 'notes'>, string>;
}

export interface RoleRecord {
  assignmentId: string;
  role: CorpRole;
  completedAt: string;
  score: RubricBreakdown;
  summary: string;
  outcome: 'compliant' | 'defect_carried' | 'failed';
  crossRoleNote?: string;
}

export interface EventEntry {
  id: string;
  timestamp: string;
  actorRole: CorpRole | 'SYSTEM';
  assignmentId?: string;
  action: string;
  detail: string;
}

export interface TrademarkReference {
  id: string;
  name: string;
  classCode: string;
  owner: string;
  status: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  note: string;
}

export interface CompanyLedger {
  schemaVersion: number;
  difficultyRating: number;
  lifecycleId: string;
  primaryRole: CorpRole | null;
  roleLocked: boolean;
  lifecycleCompletedRoles: CorpRole[];
  referenceDate: string; // simulated "today" for deadline checks (ISO YYYY-MM-DD)
  priorRejectedNames: { name: string; reason: string; date: string }[];
  trademarkWatchlist: TrademarkReference[];
  identity: CompanyIdentity;
  constitution: CompanyConstitution;
  capital: CompanyCapital;
  directors: DirectorRecord[];
  kmp: KmpRecord[];
  registers: CompanyRegisters;
  meetings: MeetingRecord[];
  filings: FilingRecord[];
  complianceFlags: ComplianceFlag[];
  liabilityCases?: LiabilityCaseRecord[];
  financials: CompanyFinancials;
  roleHistory: RoleRecord[];
  eventLog: EventEntry[];
}

export interface LedgerMutation {
  actorRole: CorpRole | 'SYSTEM';
  assignmentId?: string;
  action: string;
  detail: string;
  patch: (current: CompanyLedger) => Partial<CompanyLedger>;
}

export interface ComplianceSummary {
  overdueFilings: FilingRecord[];
  pendingFilings: FilingRecord[];
  filedFilings: FilingRecord[];
  openFlags: ComplianceFlag[];
  criticalFlags: ComplianceFlag[];
  upcomingDeadlines: {
    id: string;
    label: string;
    dueDate: string;
    daysRemaining: number;
    kind: 'filing' | 'meeting' | 'reservation';
  }[];
  totalPenaltyExposure: number;
  activeDirectorsCount: number;
  disqualifiedDirectorsCount: number;
}

// ============================================================
// Assignment & 6-Stage Engine Types
// ============================================================

export type StageKey =
  | 'instruction'
  | 'investigate'
  | 'law'
  | 'prepare'
  | 'execute'
  | 'review';

export interface AssignmentExhibit {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  body: string[];
  table?: {
    columns: string[];
    rows: string[][];
  };
  highlightFlag?: 'warning' | 'info' | 'critical' | 'ok';
}

export interface CriticalQuestionPrompt {
  question: string;
  options: {
    id: string;
    label: string;
    isBest: boolean;
    feedback: string;
  }[];
}

export interface LawDeterminationSpec {
  prompt: string;
  /** Law reference IDs that are required for full 20/20 Legal Accuracy */
  requiredLawIds: string[];
  /** Searchable pool of law reference IDs shown to player (includes decoys) */
  selectableLawIds: string[];
  /** Explanation shown in Review stage */
  rationale: string;
  /** Procedural sequence ordering prompt */
  sequencePrompt: string;
  /** Steps in arbitrary/shuffled order shown to player */
  sequenceSteps: { id: string; label: string }[];
  /** Expected order of step IDs */
  correctSequenceOrder: string[];
}

export interface DraftClauseSpec {
  mode: 'draft';
  title: string;
  instructions: string;
  placeholder: string;
  suggestedMinWords: number;
  starterTemplate?: string;
  criteria: {
    id: string;
    label: string;
    keywords: string[]; // at least one match satisfies criterion (case-insensitive)
    weight: number; // points summing to 20
    feedbackHint: string;
  }[];
  modelAnswer: string;
}

export interface TemplateFieldSpec {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'textarea';
  placeholder?: string;
  options?: { value: string; label: string }[];
  expectedValue?: string;
  expectedKeywords?: string[];
  weight: number;
  hint: string;
}

export interface TemplateFillSpec {
  mode: 'template';
  title: string;
  instructions: string;
  fields: TemplateFieldSpec[];
  modelSummary: string;
}

export interface ErrorItemSpec {
  id: string;
  clauseTitle: string;
  excerpt: string;
  isDefective: boolean;
  defectExplanation: string;
  correctReplacement?: string;
  weight: number;
}

export interface ErrorIdentificationSpec {
  mode: 'error-id';
  title: string;
  instructions: string;
  items: ErrorItemSpec[];
  draftFixPrompt?: string;
  draftFixPlaceholder?: string;
  draftFixKeywords?: { label: string; keywords: string[]; weight: number }[];
  modelFixSummary: string;
}

export type DocumentWorkspaceSpec =
  | DraftClauseSpec
  | TemplateFillSpec
  | ErrorIdentificationSpec;

export interface ExecuteFilingSpec {
  mode: 'filing' | 'board-decision';
  title: string;
  instructions: string;
  eventLabel: string;
  eventDate: string; // ISO YYYY-MM-DD
  /** Form options for filing mode */
  formOptions?: {
    code: FilingFormCode;
    label: string;
    isTrap?: boolean;
    trapReason?: string;
  }[];
  expectedForms?: FilingFormCode[];
  /** Optional secondary form / extension deadline check */
  expectedDaysFromEvent?: number;
  secondaryDaysCheck?: {
    label: string;
    expectedDays: number;
    hint: string;
  };
  /** Trap warning: e.g. INC-21 must NOT be selected */
  forbiddenForms?: FilingFormCode[];
  /** Board decision mode options */
  decisionOptions?: {
    id: string;
    label: string;
    description: string;
    isCompliant: boolean;
    feedback: string;
  }[];
  /** Optional ledger-aware resolver returning the compliant decision option ID at submission time */
  getCorrectOptionId?: (ledger: CompanyLedger) => string;
  /** Require player justification text for board decisions */
  requireJustification?: boolean;
  justificationKeywords?: string[];
  deadlineExplanation: string;
  noDeadlineRequired?: boolean;
}

export interface DocumentSubmission {
  draftText?: string;
  templateValues?: Record<string, string>;
  flaggedErrorIds?: string[];
  fixText?: string;
  criticalQuestionOptionId?: string;
}

export interface ExecuteSubmission {
  selectedForms: FilingFormCode[];
  calculatedDueDate: string; // ISO YYYY-MM-DD
  secondaryDaysInput?: number;
  boardDecisionId?: string;
  justificationText?: string;
}

export interface ReviewOutcomeSpec {
  mentorName: string;
  mentorTitle: string;
  passSummary: string;
  failSummary: string;
  crossRoleHandoff: string;
  applyMutations: (params: {
    ledger: CompanyLedger;
    score: RubricBreakdown;
    doc: DocumentSubmission;
    exec: ExecuteSubmission;
  }) => LedgerMutation[];
}

export interface RolePathDefinition {
  role: CorpRole;
  roleTitle: string;
  emotionalPull: string;
  instruction: {
    fromName: string;
    fromTitle: string;
    subject: string;
    date: string;
    body: string[];
    keyTask: string;
  };
  investigate: {
    brief: string;
    exhibits: AssignmentExhibit[];
    criticalQuestion?: CriticalQuestionPrompt;
    ledgerNote?: (ledger: CompanyLedger) => string | null;
  };
  law: LawDeterminationSpec;
  prepare: DocumentWorkspaceSpec;
  execute: ExecuteFilingSpec;
  review: ReviewOutcomeSpec;
}

export interface CorpAssignmentDefinition {
  id: string;
  department:
    | 'Incorporation'
    | 'Share Capital & Securities'
    | 'Debentures, Deposits & Charges'
    | 'Dividend, Accounts & Directors'
    | 'Loans, RPTs, Schemes & Insolvency';
  code: string;
  title: string;
  subtitle: string;
  eventDate: string;
  estimatedMinutes: number;
  cmPath: RolePathDefinition;
  bmPath: RolePathDefinition;
}
