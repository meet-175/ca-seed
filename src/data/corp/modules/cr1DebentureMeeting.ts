import type {
  ComplianceFlagType,
  MeetingScenario,
  ShadowAttendee,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Cr1VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module CR1 — Debenture Holders' Meeting (Sec. 71 & Rule 18 SCD Rules, 2014).
 * Explicit negative verification: the Rules prescribe NO statutory quorum; the Debenture Trust Deed governs.
 */
export const CR1_DEBENTURE_VERIFICATION: Cr1VerificationEntry[] = [
  {
    id: 'v-cr1-rule18-4a',
    citation: 'Rule 18(4)(a) SCD Rules, 2014',
    ruleTitle: 'Requisition Threshold — At Least 1/10th in Value of Debentures Outstanding',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'A meeting of all the debenture holders shall be convened by the debenture trustee on requisition in writing signed by debenture holders holding at least one-tenth (10%) in value of the debentures for the time being outstanding.',
    sourceVerification:
      'Companies (Share Capital and Debentures) Rules, 2014, Rule 18(4)(a) (w.e.f. 01-04-2014).',
  },
  {
    id: 'v-cr1-rule18-4b',
    citation: 'Rule 18(4)(b) SCD Rules, 2014',
    ruleTitle: 'Breach / Default Trigger — Trustee Shall Convene Without Requisition',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'The debenture trustee shall convene a meeting of all debenture holders on the happening of any event which constitutes a breach, default, or which in the opinion of the debenture trustee affects the interest of the debenture holders — no requisition is required.',
    sourceVerification:
      'Companies (Share Capital and Debentures) Rules, 2014, Rule 18(4)(b) (w.e.f. 01-04-2014).',
  },
  {
    id: 'v-cr1-rule18-3l',
    citation: 'Rule 18(3)(l) SCD Rules, 2014',
    ruleTitle: 'Duty of Debenture Trustee to Convene Meeting as and When Required',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Under Rule 18(3)(l), it is a statutory duty of the debenture trustee to take steps to convene a meeting of the holders of debentures as and when such meeting is required to be held.',
    sourceVerification:
      'Companies (Share Capital and Debentures) Rules, 2014, Rule 18(3)(l) (w.e.f. 01-04-2014).',
  },
  {
    id: 'v-cr1-sec71-4',
    citation: 'Sec. 71(1)–(4), Companies Act, 2013',
    ruleTitle: 'Secured Debentures, Redemption & Debenture Trustee Accountability',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Sec. 71(4) requires the company to create a DRR (where applicable), and Sec. 71(5)–(7) / Rule 18 hold the debenture trustee accountable to protect the interests of debenture holders and redress their grievances, including ensuring trustees act on valid requisitions and defaults.',
    sourceVerification:
      'Companies Act, 2013 Sec. 71(1)–(4) (notified w.e.f. 01-04-2014; verify Sec. 71(4) DRR amendment cross-ref).',
  },
  {
    id: 'v-cr1-quorum-negative',
    citation: 'Debenture Meeting Quorum (Negative Verification)',
    ruleTitle: 'NO Statutory Quorum Prescribed in Rules — Trust Deed Governs',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'VERIFIED AS A NEGATIVE: Neither Sec. 71 nor Rule 18 of the SCD Rules, 2014 prescribes a numeric quorum for a debenture holders’ meeting. The Debenture Trust Deed governs quorum. If the Trust Deed is silent, it is defective and quorum CANNOT be assumed — do NOT invent a statutory quorum.',
    sourceVerification:
      'Companies Act, 2013 Sec. 71 & SCD Rules, 2014 Rule 18 — silent on quorum (Trust Deed Clause governs).',
  },
];

export interface Cr1Option {
  id: string;
  label: string;
  isCorrect: boolean;
  rationale: string;
}

export interface Cr1ScenarioMeta {
  scenarioId: string;
  trigger: 'requisition' | 'breach';
  initialRequisitionPct?: number;
  requisitionValuePct: number;
  trusteeConvened: boolean;
  /** Exact quorum clause from the Debenture Trust Deed, or null if the deed is SILENT (trap!). */
  trustDeedQuorumClause: string | null;
  trustDeedRef: string;
  trustDeedStatusNote: string;
  expectedQuorumMet: boolean;
  flagType?: ComplianceFlagType;
  flagTitle?: string;
  flagDetail?: string;
  flagSeverity?: 'low' | 'medium' | 'high' | 'critical';
  triggerDecisionPrompt: string;
  triggerOptions: Cr1Option[];
  quorumTrapPrompt: string;
  quorumTrapOptions: Cr1Option[];
  ledgerSummary: string;
}

/**
 * Shared 6-silhouette roster for every CR1 Debenture Holders' Meeting scenario.
 * Aarav issued ₹2 Cr (₹2,00,00,000) secured NCDs in Department 3 with registered factory charge.
 */
function buildCr1Attendees(prefix: string, trusteeRefused = false): ShadowAttendee[] {
  return [
    {
      id: `${prefix}-trustee`,
      role: 'Debenture Trustee (Chair)',
      name: 'Beacon Trusteeship Services Ltd.',
      silhouette: 'debenture_trustee',
      stance: trusteeRefused ? 'object' : 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'debenture',
      objection: trusteeRefused
        ? {
            text: 'I see no urgency to convene right now — the issuer asked us to hold off for 90 days despite the 12% written requisition.',
            legalPoint: 'Rule 18(3)(l) & Rule 18(4)(a) — trustee MUST convene upon valid 1/10th value requisition.',
            isSustained: false,
            correctResponseId: 'overrule',
            citation: 'Rule 18(3)(l), Rule 18(4)(a) & Sec. 71(4)',
            csAdvice:
              'Overrule the refusal! Once debenture holders holding ≥ 1/10th (10%) in value sign a written requisition, the trustee has a mandatory statutory duty under Rule 18(3)(l) & (4)(a) to take steps to convene the meeting.',
          }
        : undefined,
    },
    {
      id: `${prefix}-req-holder`,
      role: 'Requisitioning Debenture Holder (12%)',
      name: 'Narmada Debt Fund (₹24L · 12% of ₹2 Cr NCDs)',
      silhouette: 'shareholder',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      isDebentureHolder: true,
      debentureValue: 2400000,
      ledgerSource: 'debenture',
    },
    {
      id: `${prefix}-small-holder`,
      role: 'Small Debenture Holder (0.5%)',
      name: 'Kiran Desai (₹1L · 0.5% of ₹2 Cr NCDs)',
      silhouette: 'creditor',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      isDebentureHolder: true,
      debentureValue: 100000,
      ledgerSource: 'debenture',
    },
    {
      id: `${prefix}-cfo`,
      role: 'CFO (Invitee — Non-Voting)',
      name: 'Vikram Joshi (CFO)',
      silhouette: 'cfo',
      stance: 'object',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'kmp',
      objection: {
        text: 'As CFO of Aarav Technologies, I insist on voting with the debenture holders to block acceleration and protect factory operations.',
        legalPoint: 'Only debenture holders (by value held) may vote at a Debenture Holders’ Meeting.',
        isSustained: false,
        correctResponseId: 'overrule',
        citation: 'Sec. 71 & Debenture Trust Deed',
        csAdvice:
          'Overrule! Company officers (CFO, directors) are invitees only and cannot vote or count toward debenture-holder quorum unless holding NCDs beneficially.',
      },
    },
    {
      id: `${prefix}-cs`,
      role: 'Company Secretary (Invitee — Non-Voting)',
      name: 'CS Ananya Sharma',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'kmp',
    },
    {
      id: `${prefix}-auditor`,
      role: 'Statutory Auditor (Invitee — Non-Voting)',
      name: 'Engagement Partner Meera Iyer (Auditor)',
      silhouette: 'auditor',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'auditor',
    },
  ];
}

export const CR1_DEBENTURE_META: Record<string, Cr1ScenarioMeta> = {
  'cr1-requisition-threshold': {
    scenarioId: 'cr1-requisition-threshold',
    trigger: 'requisition',
    initialRequisitionPct: 9,
    requisitionValuePct: 12,
    trusteeConvened: true,
    trustDeedQuorumClause:
      'Clause 14.2 (Debenture Trust Deed — Aarav ₹2 Cr NCDs): "Two (2) debenture holders present in person or by authorised representative holding in aggregate not less than 10% in value (₹20 lakh) of the outstanding debentures shall constitute a valid quorum."',
    trustDeedRef: 'DTD/AARAV/2028/NCD-01 · Clause 14.2',
    trustDeedStatusNote:
      'Trust Deed CONTAINS an explicit quorum clause. Apply Clause 14.2 — do NOT invent a statutory quorum from the Companies Act or Rules.',
    expectedQuorumMet: true,
    triggerDecisionPrompt:
      'Evaluate BOTH requisitions sequentially: First a 9% requisition (₹18L), then a 12% requisition (₹24L) on ₹2 Cr outstanding NCDs.',
    triggerOptions: [
      {
        id: 'cr1a-t-valid-both',
        label: 'Both 9% and 12% requisitions are valid — any holder above 5% in value may force a meeting under Rule 18(4).',
        isCorrect: false,
        rationale: 'Incorrect. Rule 18(4)(a) sets the threshold strictly at one-tenth (10%) in value (₹20L on ₹2 Cr).',
      },
      {
        id: 'cr1a-t-9bad-12good',
        label: '9% (₹18L) INVALID; 12% (₹24L) VALID — trustee SHALL convene u/r 18(4)(a).',
        isCorrect: true,
        rationale: 'Correct! Rule 18(4)(a) requires ≥ 1/10th (10% = ₹20L) in value of debentures outstanding. 9% fails; 12% compels the trustee to convene.',
      },
      {
        id: 'cr1a-t-invalid-both',
        label: 'Both invalid — needs ≥51% in value to compel a meeting.',
        isCorrect: false,
        rationale: 'Incorrect. The statutory requisition threshold is 1/10th (10%), not 51%.',
      },
    ],
    quorumTrapPrompt:
      'What is the legally governing quorum for this Debenture Holders’ Meeting?',
    quorumTrapOptions: [
      {
        id: 'cr1a-q-rules',
        label: 'Statutory quorum of 2 holders prescribed directly under Rule 18(4) of the SCD Rules, 2014 applies regardless of deed terms.',
        isCorrect: false,
        rationale: 'Incorrect! The SCD Rules prescribe NO quorum for a debenture holders’ meeting.',
      },
      {
        id: 'cr1a-q-sec103',
        label: 'Sec. 103 general meeting quorum applies mutatis mutandis to NCD holders.',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 103 applies to shareholders’ general meetings, not debenture holders.',
      },
      {
        id: 'cr1a-q-deed',
        label: 'Rules silent — Trust Deed Clause 14.2 governs (2 holders, ≥10% = ₹20L; 12.5% = ₹25L present → MET).',
        isCorrect: true,
        rationale: 'Correct! Rules are silent on quorum. Trust Deed Clause 14.2 governs; Narmada (12%) + Kiran (0.5%) = 2 holders holding 12.5% (₹25L) ≥ 10% → met.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Debenture_Holders, trigger: requisition, requisitionValuePct: 12, trusteeConvened: true, quorumMet: true, trustDeedQuorumClause recorded).',
  },

  'cr1-breach-default-trigger': {
    scenarioId: 'cr1-breach-default-trigger',
    trigger: 'breach',
    requisitionValuePct: 0,
    trusteeConvened: true,
    trustDeedQuorumClause: null, // SILENT TRUST DEED TRAP!
    trustDeedRef: 'DTD/AARAV/2028/NCD-01 (Defect — Quorum Clause Omitted)',
    trustDeedStatusNote:
      'CRITICAL TRAP: The Debenture Trust Deed attached in the ledger is SILENT on quorum! Because the SCD Rules prescribe NO quorum, quorum CANNOT be assumed.',
    expectedQuorumMet: false,
    flagType: 'debenture_quorum_not_prescribed',
    flagTitle: 'Debenture Trust Deed Silent on Quorum — Defect Flagged',
    flagDetail:
      'Rule 18 SCD Rules prescribes no statutory quorum for a debenture holders’ meeting, and the Debenture Trust Deed omits a quorum clause. Quorum cannot be assumed.',
    flagSeverity: 'high',
    triggerDecisionPrompt:
      'Aarav missed its quarterly NCD interest payment. No debenture holder sent a requisition. Must the trustee convene?',
    triggerOptions: [
      {
        id: 'cr1b-t-wait',
        label: 'Wait until holders of 10% in value submit a written requisition — trustee cannot act alone on missed interest.',
        isCorrect: false,
        rationale: 'Incorrect! Rule 18(4)(b) mandates that the trustee convene on breach/default with NO requisition needed.',
      },
      {
        id: 'cr1b-t-breach',
        label: 'YES — Rule 18(4)(b): trustee SHALL convene on breach/default (no requisition).',
        isCorrect: true,
        rationale: 'Correct! Rule 18(4)(b) triggers a mandatory meeting independently of any requisition upon breach/default.',
      },
      {
        id: 'cr1b-t-board-only',
        label: 'Only the Board may call a meeting after default.',
        isCorrect: false,
        rationale: 'Incorrect! Rule 18(4)(b) obligates the Debenture Trustee to convene.',
      },
    ],
    quorumTrapPrompt:
      'Inspection shows the Debenture Trust Deed has NO quorum clause. What is the valid quorum position?',
    quorumTrapOptions: [
      {
        id: 'cr1b-q-assume-2',
        label: 'Assume a statutory default quorum of 2 debenture holders present in person regardless of value held.',
        isCorrect: false,
        rationale: 'Incorrect! NEVER invent a statutory quorum where the Rules prescribe none.',
      },
      {
        id: 'cr1b-q-assume-51',
        label: 'Assume 51% in value as statutory default quorum u/s 71(4) of the Act.',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 71(4) prescribes no meeting quorum.',
      },
      {
        id: 'cr1b-q-silent-flag',
        label: 'DEFECT — Rules silent & deed silent; cannot assume quorum (log debenture_quorum_not_prescribed).',
        isCorrect: true,
        rationale: 'Correct! Verified as a negative: Rules prescribe no quorum. If the Trust Deed is silent, flag the defect rather than inventing a quorum.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Debenture_Holders, trigger: breach, requisitionValuePct: 0, trusteeConvened: true, trustDeedQuorumClause: null, quorumMet: false); flag debenture_quorum_not_prescribed logged.',
  },

  'cr1-trustee-refuses': {
    scenarioId: 'cr1-trustee-refuses',
    trigger: 'requisition',
    requisitionValuePct: 12,
    trusteeConvened: false,
    trustDeedQuorumClause:
      'Clause 14.2 (Debenture Trust Deed — Aarav ₹2 Cr NCDs): "Two (2) debenture holders holding at least 10% in value (₹20 lakh) of outstanding debentures present in person or by representative."',
    trustDeedRef: 'DTD/AARAV/2028/NCD-01 · Clause 14.2',
    trustDeedStatusNote:
      'Trust Deed specifies quorum (2 holders holding ≥ 10%), but the trustee has NOT convened the meeting despite receiving a valid 12% requisition.',
    expectedQuorumMet: false,
    flagType: 'trustee_failed_to_convene',
    flagTitle: 'Debenture Trustee Refused Valid 12% Requisition (Rule 18(3)(l))',
    flagDetail:
      'Trustee failed to take steps to convene a meeting despite valid written requisition from 12% in value (₹24L ≥ 10% threshold). Breach of Rule 18(3)(l) & Rule 18(4)(a); accountable under Sec. 71(4)/71.',
    flagSeverity: 'critical',
    triggerDecisionPrompt:
      'A valid 12% written requisition (₹24L) was served, yet the Debenture Trustee refuses to convene. Identify the statutory breach and escalation.',
    triggerOptions: [
      {
        id: 'cr1c-t-no-remedy',
        label: 'No breach — trustee has absolute discretion to refuse valid 12% req.',
        isCorrect: false,
        rationale: 'Incorrect. Convening upon a ≥10% written requisition is mandatory ("shall convene") under Rule 18(4)(a).',
      },
      {
        id: 'cr1c-t-breach-escalate',
        label: 'Breach: Rule 18(3)(l) & (4)(a) — escalate; Sec. 71(4) accountability (trustee_failed_to_convene).',
        isCorrect: true,
        rationale: 'Correct! Rule 18(3)(l) imposes a statutory duty to take steps to convene; refusal breaches Rule 18(3)(l) & (4)(a) and triggers accountability under Sec. 71(4) / Sec. 71 framework.',
      },
      {
        id: 'cr1c-t-cancel-ncd',
        label: 'Holders may unilaterally cancel the registered factory charge without convening any statutory meeting.',
        isCorrect: false,
        rationale: 'Incorrect. Holders must escalate against the trustee/company — they cannot unilaterally extinguish a registered charge.',
      },
    ],
    quorumTrapPrompt:
      'Before any escalated meeting proceeds, what rule governs its quorum?',
    quorumTrapOptions: [
      {
        id: 'cr1c-q-deed',
        label: 'No Rule quorum — apply DTD Clause 14.2 (2 holders, ≥10% = ₹20L).',
        isCorrect: true,
        rationale: 'Correct! Always check the Debenture Trust Deed for quorum; never invent a statutory quorum from the Rules.',
      },
      {
        id: 'cr1c-q-ibc',
        label: 'Apply 66% CoC threshold from IBC as quorum u/s 71.',
        isCorrect: false,
        rationale: 'Incorrect. IBC CoC thresholds apply only during CIRP, not to Sec. 71 debenture meetings.',
      },
      {
        id: 'cr1c-q-rule18',
        label: 'Apply 1/3rd or 2 members statutory quorum under Rule 18(3)(l) SCD.',
        isCorrect: false,
        rationale: 'Incorrect. Rule 18(3)(l) prescribes NO numeric quorum.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Debenture_Holders, trigger: requisition, requisitionValuePct: 12, trusteeConvened: false, quorumMet: false); flag trustee_failed_to_convene logged.',
  },
};

/**
 * Module CR1 — Debenture Holders' Meeting (3 playable scenarios)
 * Section focus: Sec. 71(1)–(4), Rule 18(3)(l), Rule 18(4)(a) & (b) SCD Rules, 2014 + Debenture Trust Deed.
 */
export const CR1_DEBENTURE_MEETING_SCENARIOS: MeetingScenario[] = [
  {
    id: 'cr1-requisition-threshold',
    moduleCode: 'CR1',
    code: 'CR1-A',
    title: 'Requisition by 1/10th in Value (9% Invalid → 12% Valid)',
    subtitle: 'Rule 18(4)(a) · Threshold ≥ 10% (₹20L of ₹2 Cr NCDs) + Trust Deed Quorum Clause',
    meetingTypeId: 'debenture_holders_meeting',
    meetingKindLabel: 'Debenture_Holders',
    eventDate: '2028-03-14',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Ahmedabad (Factory Charge NCD Series)',
    calledBy: 'Debenture Trustee (Beacon Trusteeship Services Ltd.)',
    chairmanName: 'Beacon Trusteeship Services Ltd.',
    briefing: {
      fromName: 'CS Ananya Sharma',
      fromTitle: 'Company Secretary (Dept 3 NCD Series · ₹2 Cr Secured)',
      subject: 'Successive Requisitions — 9% Invalid, 12% Valid (Rule 18(4)(a))',
      date: '2028-03-14',
      body: [
        'Aarav issued **₹2 Cr secured NCDs** in Department 3 with a registered charge over the factory and an appointed Debenture Trustee.',
        'First, holders representing **9% in value (₹18 lakh)** served a written requisition. Under **Rule 18(4)(a)**, the minimum threshold is **1/10th (10% = ₹20 lakh)** — so the trustee is NOT obliged to convene.',
        'Subsequently, holders representing **12% in value (₹24 lakh)** signed a second requisition — **valid**! The trustee **shall convene**. Read the **Debenture Trust Deed** in the ledger for quorum (the Rules prescribe none).',
      ],
      keyObjective:
        'Reject the 9% requisition, uphold the 12% requisition under **Rule 18(4)(a)**, and apply **Trust Deed Clause 14.2** for quorum.',
    },
    notice: {
      noticeDate: '2028-02-22',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr1a-n1',
          label: 'Trigger Reference (Initial Draft)',
          text: 'Meeting convened in response to the initial 9% requisition (₹18L) received from debenture holders.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Rule 18(4)(a) SCD Rules, 2014',
          defectExplanation:
            'Defect! A 9% requisition (₹18L) is below the mandatory 1/10th (10% = ₹20L) threshold under Rule 18(4)(a). Notice must cite the valid 12% requisition (₹24L).',
        },
        {
          id: 'cr1a-n2',
          label: 'Quorum Basis',
          text: 'Quorum shall be governed strictly by Clause 14.2 of the Debenture Trust Deed (2 holders holding ≥ 10% in value).',
          isDefective: false,
        },
        {
          id: 'cr1a-n3',
          label: 'Eligible Voters',
          text: 'Only debenture holders holding outstanding secured NCDs may vote (value-weighted). CFO, CS, and Auditor attend as non-voting invitees.',
          isDefective: false,
        },
      ],
    },
    attendees: buildCr1Attendees('cr1a', false),
    resolution: {
      title: 'Acknowledge Valid 12% Requisition & Factory Charge Review',
      type: 'Ordinary',
      text: 'RESOLVED that the meeting is validly convened pursuant to the 12% (₹24L) written requisition u/r 18(4)(a), the 9% requisition having been rejected; quorum verified under Debenture Trust Deed Clause 14.2.',
    },
    quorumRule: {
      kind: 'debenture',
      description: 'Read Trust Deed Clause 14.2 (SCD Rules prescribe NO statutory quorum).',
      citation: 'Debenture Trust Deed Clause 14.2 (Rules silent — VERIFIED as negative)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'apply_deed',
      adjournmentOptions: [
        {
          id: 'apply_deed',
          label: 'Apply DTD Clause 14.2 (2 holders ≥10% = ₹20L).',
          isCorrect: true,
          feedback: 'Correct — Trust Deed governs quorum; Rules prescribe none.',
        },
        {
          id: 'invent_stat',
          label: 'Apply a 2-member statutory quorum under Rule 18(4).',
          isCorrect: false,
          feedback: 'Incorrect — Rule 18 prescribes NO quorum.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll', 'show_of_hands'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation: 'Value-weighted voting by debenture holders only (Narmada ₹24L + Kiran ₹1L = ₹25L in favour).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'cr1a-el-9',
          label: '9% invalid / 12% valid u/r 18(4)(a)',
          keywords: ['9%', '12%', '18(4)', 'one-tenth'],
          weight: 6,
          hint: 'Distinguish the invalid 9% requisition from the valid 12% requisition under Rule 18(4)(a).',
        },
        {
          id: 'cr1a-el-deed',
          label: 'Trust Deed quorum applied (Rules silent)',
          keywords: ['trust deed', 'clause 14.2', 'silent', 'quorum'],
          weight: 6,
          hint: 'State that Rules prescribe no quorum and apply Trust Deed Clause 14.2.',
        },
        {
          id: 'cr1a-el-cfo',
          label: 'Non-voting invitees recorded',
          keywords: ['cfo', 'non-voting', 'debenture holder'],
          weight: 4,
          hint: 'Confirm CFO/CS/Auditor cannot vote; only debenture holders vote.',
        },
        {
          id: 'cr1a-el-value',
          label: 'Value held recorded (₹24L / ₹1L)',
          keywords: ['24', '25', 'value', 'ncd'],
          weight: 4,
          hint: 'Record value-weighted presence/voting of Narmada (12%) and Kiran (0.5%).',
        },
      ],
      modelMinutes:
        'Minutes of the Debenture Holders’ Meeting of Aarav Technologies Pvt. Ltd. (₹2 Cr secured NCDs with registered factory charge) held on 14 Mar 2028. The initial 9% requisition (₹18L) was rejected as invalid under Rule 18(4)(a) SCD Rules (below the 1/10th = 10% threshold). Convened on the subsequent valid 12% requisition (₹24L). Because the SCD Rules prescribe no quorum, Clause 14.2 of the Debenture Trust Deed governed (2 holders ≥ 10% value); Narmada Debt Fund (₹24L, 12%) and Kiran Desai (₹1L, 0.5%) met quorum. CFO, CS, and Statutory Auditor attended as non-voting invitees; CFO’s request to vote was overruled. Resolution passed on value-weighted poll.',
    },
    citations: ['Sec. 71(1)–(4)', 'Rule 18(4)(a) SCD Rules, 2014', 'DTD Clause 14.2'],
    consequences: {
      passNote: 'Requisition threshold and Trust Deed quorum accurately enforced.',
      failNote: 'Review Rule 18(4)(a) 1/10th threshold and avoid inventing a statutory quorum.',
    },
  },

  {
    id: 'cr1-breach-default-trigger',
    moduleCode: 'CR1',
    code: 'CR1-B',
    title: 'Breach / Default Trigger & Silent Trust Deed Trap',
    subtitle: 'Rule 18(4)(b) · Missed interest payment (no requisition) + defective silent Trust Deed',
    meetingTypeId: 'debenture_holders_meeting',
    meetingKindLabel: 'Debenture_Holders',
    eventDate: '2028-04-18',
    meetingTime: '02:30 PM IST',
    venue: 'Registered Office — Ahmedabad',
    calledBy: 'Debenture Trustee (Suo Motu u/r 18(4)(b))',
    chairmanName: 'Beacon Trusteeship Services Ltd.',
    briefing: {
      fromName: 'Beacon Trusteeship Services Ltd.',
      fromTitle: 'Debenture Trustee (Dept 3 ₹2 Cr Secured NCDs)',
      subject: 'Missed Quarterly Interest Payment — Rule 18(4)(b) Trigger & Silent Trust Deed',
      date: '2028-04-18',
      body: [
        'Aarav **missed a quarterly interest payment** on the ₹2 Cr secured NCDs (charge registered on the factory). **No requisition** has been received.',
        'Under **Rule 18(4)(b)**, the trustee **shall convene** on breach, default, or where in the trustee’s opinion the event affects holders’ interest — **no requisition is needed**.',
        '**QUORUM TRAP:** When you inspect the Debenture Trust Deed, the **quorum clause is MISSING (silent)**. Because the Rules prescribe NO quorum, you MUST flag the Trust Deed as **defective** and state quorum **cannot be assumed**.',
      ],
      keyObjective:
        'Invoke **Rule 18(4)(b)** without requisition and flag the **silent Trust Deed (`debenture_quorum_not_prescribed`)** without inventing a statutory quorum.',
    },
    notice: {
      noticeDate: '2028-03-28',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr1b-n1',
          label: 'Breach Event Statement',
          text: 'Company defaulted on quarterly NCD interest due on 31 March 2028; meeting convened by Trustee under Rule 18(4)(b) without awaiting a requisition.',
          isDefective: false,
        },
        {
          id: 'cr1b-n2',
          label: 'Quorum Clause Claim',
          text: 'In the absence of a Trust Deed clause, statutory quorum of 2 debenture holders under Rule 18 shall apply automatically.',
          isDefective: true,
          defectType: 'wrong_quorum',
          citation: 'SCD Rules, 2014 Rule 18 (silent on quorum)',
          defectExplanation:
            'Defect! Rule 18 prescribes NO quorum. Do NOT invent a statutory quorum when the Trust Deed is silent — flag the Trust Deed as defective!',
        },
      ],
    },
    attendees: buildCr1Attendees('cr1b', false),
    resolution: {
      title: 'Record Default Notice & Flag Silent Debenture Trust Deed',
      type: 'None',
      text: 'Recorded interest payment default under Rule 18(4)(b) and flagged that the Debenture Trust Deed omits a quorum clause; no business relying on an assumed quorum may be treated as validly passed until the defect is cured.',
    },
    quorumRule: {
      kind: 'debenture',
      description: 'SILENT Trust Deed trap — Rules prescribe NO quorum; cannot assume quorum.',
      citation: 'SCD Rules, 2014 Rule 18 (negative verification — silent)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'flag_silent_deed',
      adjournmentOptions: [
        {
          id: 'flag_silent_deed',
          label: 'Flag deed defective — no assumed quorum (debenture_quorum_not_prescribed).',
          isCorrect: true,
          feedback: 'Correct — never invent a statutory quorum.',
        },
        {
          id: 'assume_two',
          label: 'Proceed using an assumed statutory quorum of 2 debenture holders present.',
          isCorrect: false,
          feedback: 'Incorrect — Rules prescribe NO quorum.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll'],
      thresholdType: 'none',
      expectedResult: 'not_applicable',
      explanation: 'Quorum cannot be established because the Trust Deed is silent and Rules prescribe no quorum.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'cr1b-el-184b',
          label: 'Rule 18(4)(b) breach trigger (no requisition)',
          keywords: ['18(4)(b)', 'breach', 'default', 'no requisition'],
          weight: 6,
          hint: 'Cite Rule 18(4)(b) confirming no requisition is required on missed interest.',
        },
        {
          id: 'cr1b-el-silent',
          label: 'Trust Deed silent / defective flagged',
          keywords: ['silent', 'defective', 'trust deed', 'cannot be assumed'],
          weight: 7,
          hint: 'Explicitly flag that the Trust Deed omits a quorum clause and quorum cannot be assumed.',
        },
        {
          id: 'cr1b-el-noinv',
          label: 'No statutory quorum invented',
          keywords: ['no quorum', 'not prescribed', 'rules'],
          weight: 7,
          hint: 'Confirm SCD Rules prescribe no quorum for debenture holders’ meetings.',
        },
      ],
      modelMinutes:
        'Record of the Debenture Holders’ Meeting convened suo motu on 18 Apr 2028 by Beacon Trusteeship Services Ltd. under Rule 18(4)(b) following default in quarterly interest payment on the ₹2 Cr secured NCDs (no requisition was required). On inspection, the Debenture Trust Deed is silent on quorum. Because neither Sec. 71 nor Rule 18 of the SCD Rules prescribes a statutory quorum, quorum cannot be assumed and the Trust Deed is flagged as defective (debenture_quorum_not_prescribed). No statutory quorum was invented.',
    },
    citations: ['Sec. 71(1)–(4)', 'Rule 18(4)(b) SCD Rules, 2014', 'Trust Deed Defect'],
    consequences: {
      passNote: 'Rule 18(4)(b) trigger applied and silent Trust Deed defect flagged cleanly.',
      failNote: 'Do not assume or invent a statutory quorum when the Trust Deed is silent.',
    },
  },

  {
    id: 'cr1-trustee-refuses',
    moduleCode: 'CR1',
    code: 'CR1-C',
    title: 'Trustee Refuses Valid 12% Requisition (Rule 18(3)(l))',
    subtitle: 'Statutory duty breach · Escalation & Sec. 71(4) trustee accountability',
    meetingTypeId: 'debenture_holders_meeting',
    meetingKindLabel: 'Debenture_Holders',
    eventDate: '2028-05-05',
    meetingTime: '03:00 PM IST',
    venue: 'Registered Office — Ahmedabad (Escalation Record)',
    calledBy: 'Requisitioning Holders (12% Value — Trustee Refused)',
    chairmanName: 'Beacon Trusteeship Services Ltd. (Refused)',
    briefing: {
      fromName: 'Narmada Debt Fund (12% Holder)',
      fromTitle: 'Requisitioning Debenture Holder (₹24L of ₹2 Cr)',
      subject: 'Escalation — Trustee Refused to Convene Despite Valid 12% Requisition',
      date: '2028-05-05',
      body: [
        'Despite receiving a **valid written requisition signed by 12% in value (₹24 lakh)** of the ₹2 Cr secured NCDs, the Debenture Trustee **refused to convene** the meeting.',
        'Identify the breach of **Rule 18(3)(l)** (*duty to take steps to convene a meeting as and when required*) read with **Rule 18(4)(a)**.',
        'Document escalation (holders may approach the trustee / company) and trustee accountability under **Sec. 71(4)** framework. Log `trustee_failed_to_convene`.',
      ],
      keyObjective:
        'Identify the **Rule 18(3)(l) breach**, escalate to trustee/company citing **Sec. 71(4)** accountability, and flag **`trustee_failed_to_convene`**.',
    },
    notice: {
      noticeDate: '2028-04-20',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr1c-n1',
          label: 'Requisition Validity',
          text: 'Written requisition signed by Narmada Debt Fund holding ₹24 lakh (12% ≥ 10% threshold) of ₹2 Cr secured NCDs.',
          isDefective: false,
        },
        {
          id: 'cr1c-n2',
          label: 'Trustee Refusal Letter',
          text: 'Trustee declines to convene for 90 days claiming discretionary authority under Rule 18(3).',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Rule 18(3)(l) & Rule 18(4)(a) SCD Rules, 2014',
          defectExplanation:
            'Breach! Rule 18(3)(l) mandates taking steps to convene as and when required; Rule 18(4)(a) leaves no discretion once ≥ 10% in value requisition the meeting.',
        },
      ],
    },
    attendees: buildCr1Attendees('cr1c', true),
    resolution: {
      title: 'Escalation Notice — Trustee Breach of Rule 18(3)(l) & Sec. 71(4)',
      type: 'None',
      text: 'Recorded refusal of Beacon Trusteeship Services Ltd. to convene despite valid 12% requisition u/r 18(4)(a); flagged trustee_failed_to_convene citing breach of Rule 18(3)(l) and accountability under Sec. 71(4).',
    },
    quorumRule: {
      kind: 'debenture',
      description: 'Read Trust Deed Clause 14.2 (Rules prescribe NO statutory quorum).',
      citation: 'Debenture Trust Deed Clause 14.2 (Rules silent)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'escalate_breach',
      adjournmentOptions: [
        {
          id: 'escalate_breach',
          label: 'Log trustee_failed_to_convene; escalate & invoke Sec. 71(4).',
          isCorrect: true,
          feedback: 'Correct — statutory breach of Rule 18(3)(l) & (4)(a) documented.',
        },
        {
          id: 'accept_delay',
          label: 'Accept the 90-day refusal since the trustee holds final discretion.',
          isCorrect: false,
          feedback: 'Incorrect — trustee must convene upon valid 1/10th requisition.',
        },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll'],
      thresholdType: 'none',
      expectedResult: 'not_applicable',
      explanation: 'Meeting was not convened by the trustee — escalation record logged.',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'cr1c-el-183l',
          label: 'Rule 18(3)(l) duty breach cited',
          keywords: ['18(3)(l)', 'duty', 'convene'],
          weight: 6,
          hint: 'Cite Rule 18(3)(l) duty to take steps to convene a meeting as and when required.',
        },
        {
          id: 'cr1c-el-714',
          label: 'Sec. 71(4) accountability & escalation',
          keywords: ['71(4)', '71', 'escalat', 'accountab'],
          weight: 6,
          hint: 'Note escalation to trustee/company and accountability under Sec. 71(4).',
        },
        {
          id: 'cr1c-el-req',
          label: 'Valid 12% requisition documented',
          keywords: ['12%', '24', 'requisition', '18(4)(a)'],
          weight: 4,
          hint: 'Document that the 12% (₹24L) requisition satisfied Rule 18(4)(a).',
        },
        {
          id: 'cr1c-el-quorum',
          label: 'Trust Deed governs quorum (Rules silent)',
          keywords: ['trust deed', 'clause 14.2', 'quorum'],
          weight: 4,
          hint: 'Confirm Trust Deed Clause 14.2 governs quorum once convened.',
        },
      ],
      modelMinutes:
        'Escalation record dated 05 May 2028 regarding ₹2 Cr secured NCDs of Aarav Technologies Pvt. Ltd. Despite receiving a valid written requisition signed by Narmada Debt Fund holding 12% in value (₹24L ≥ 10% threshold under Rule 18(4)(a)), Beacon Trusteeship Services Ltd. refused to convene the meeting. This constitutes a breach of Rule 18(3)(l) (duty to take steps to convene as and when required). Holders escalate to the trustee and company, recording trustee accountability under Sec. 71(4) and logging compliance flag trustee_failed_to_convene. Upon convening, quorum shall be governed by Debenture Trust Deed Clause 14.2 (SCD Rules prescribe no quorum).',
    },
    citations: ['Sec. 71(4)', 'Rule 18(3)(l) SCD Rules, 2014', 'Rule 18(4)(a) SCD Rules, 2014'],
    consequences: {
      passNote: 'Rule 18(3)(l) breach identified and escalation logged cleanly.',
      failNote: 'Ensure Rule 18(3)(l) breach and Sec. 71(4) accountability are explicitly cited.',
    },
  },
];

export const CR1_DEBENTURE_BY_ID: Record<string, MeetingScenario> =
  CR1_DEBENTURE_MEETING_SCENARIOS.reduce((acc, s) => {
    acc[s.id] = s;
    return acc;
  }, {} as Record<string, MeetingScenario>);
