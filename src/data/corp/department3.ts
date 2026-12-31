import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  LedgerMutation,
  RoleRecord,
} from '../../types/corp/companyLedger';
import {
  addDaysIso,
  calculateChargeFilingDueDate,
  calculateDpt3DueDate,
  calculateDrraAmount,
  calculateDrraDueDate,
  calculateDrrAmount,
} from '../../components/corp-engine/DeadlineEngine';

function buildRoleRecord(
  assignmentId: string,
  role: 'CM' | 'BM',
  summary: string,
  score: RoleRecord['score'],
  crossRoleNote: string
): RoleRecord {
  return {
    assignmentId,
    role,
    completedAt: new Date().toISOString(),
    score,
    summary,
    outcome: score.passed ? 'compliant' : score.total >= 50 ? 'defect_carried' : 'failed',
    crossRoleNote,
  };
}

function upsertRoleHistory(existing: RoleRecord[], record: RoleRecord): RoleRecord[] {
  const filtered = existing.filter(
    (r) => !(r.assignmentId === record.assignmentId && r.role === record.role)
  );
  return [...filtered, record];
}

function getOtherRoleRecord(ledger: CompanyLedger, assignmentId: string, currentRole: 'CM' | 'BM') {
  const other = currentRole === 'CM' ? 'BM' : 'CM';
  return ledger.roleHistory.find((r) => r.assignmentId === assignmentId && r.role === other);
}

export const DEPARTMENT_3_ASSIGNMENTS: CorpAssignmentDefinition[] = [
  // ==========================================================
  // ASSIGNMENT 3.1 — CREATION OF CHARGE ON BANK LOAN (Sec 77 + CHG-1)
  // ==========================================================
  {
    id: 'ddc-3-1',
    department: 'Debentures, Deposits & Charges',
    code: '3.1',
    title: 'Creation of Charge on Bank Loan (₹4 Cr)',
    subtitle: 'Sec. 77 CHG-1 registration, 30-day window, void-against-liquidator & Sec. 180 Pvt. Co. exemption (GSR 464(E))',
    eventDate: '2027-10-15',
    estimatedMinutes: 18,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Deccan Commercial Bank ₹4 Cr Term Loan — Complete Security Formalities',
        date: '2027-10-15',
        body: [
          'Deccan Commercial Bank has sanctioned a ₹4,00,00,000 term loan secured against our Coimbatore factory and plant machinery. The loan agreement and hypothecation deed are signed today (15 October 2027).',
          'Confirm the asset is currently unencumbered against the Register of Charges, draft the Board Resolution authorising borrowing and charge creation plus CHG-1 particulars, and submit CHG-1 within the statutory 30-day window.',
        ],
        keyTask:
          'Verify Coimbatore factory is unencumbered, identify Sec. 77/78/Rule 3 duties and Sec. 77(3) consequences, draft BR + CHG-1 essentials, and file CHG-1 within 30 days.',
      },
      investigate: {
        brief: 'Inspect the Deccan Commercial Bank sanction summary and verify the existing Register of Charges.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'ddc-3-1', 'CM');
          const active = (ledger.registers.chargeRecords ?? []).filter((c) => c.status === 'active').length;
          return `Active charge records on file: ${active}.${other ? ` BM completed 3.1 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}` : ''}`;
        },
        exhibits: [
          {
            id: 'ex-31-cm-1',
            title: 'Deccan Commercial Bank Term Loan Sanction & Security Brief',
            category: 'Bank Facility Document',
            date: '2027-10-15',
            summary: '₹4 Cr secured term loan against Coimbatore factory & machinery (unencumbered).',
            highlightFlag: 'info',
            table: {
              columns: ['Particular', 'Detail'],
              rows: [
                ['Charge Holder', 'Deccan Commercial Bank Limited'],
                ['Loan Amount Secured', '₹4,00,00,000 (₹4 Cr)'],
                ['Type of Charge', 'Fixed Charge (Immovable Factory + Plant & Machinery)'],
                ['Location / Asset', 'Coimbatore Manufacturing & Server Facility'],
                ['Existing Encumbrance on Factory', 'None (unencumbered today)'],
                ['Date of Creation', '15 October 2027'],
                ['Repayment Terms', '60 monthly instalments post 6-month moratorium'],
              ],
            },
            body: [
              'If the company fails to file CHG-1 within 30 days, the charge-holder may apply under Sec. 78 / Rule 3 proviso (the 14-day period under Sec. 78 is the Registrar’s notice period to the company, not a charge-holder deadline). Also check the consequence against liquidator and creditors under Sec. 77(3).',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL statutory provisions and filing forms governing creation and registration of a bank loan charge.',
        requiredLawIds: ['d3-sec-77-1', 'd3-sec-77-3', 'd3-rule-3-chg', 'd3-sec-78', 'd3-form-chg1-4-5'],
        selectableLawIds: [
          'd3-sec-77-1',
          'd3-sec-77-3',
          'd3-rule-3-chg',
          'd3-sec-78',
          'd3-form-chg1-4-5',
          'd3-decoy-chg-9',
          'd3-decoy-chg-2-3',
          'd3-decoy-sec-79',
          'd3-decoy-sec-185',
        ],
        rationale:
          'Sec. 77(1) (30 + 30 + 60 days post-2019: 30d normal + 30d additional fee + further 60d ad valorem fee = 120d max; vs pre-2019: 300d), Sec. 77(3) (void against liquidator & creditors), Rule 3 Registration of Charges Rules, Sec. 78 (14 days is the Registrar’s notice period to the company after charge-holder applies), and Form CHG-1 (create/modify non-debenture) govern bank-loan charge creation. CHG-9 is for debentures, CHG-2/CHG-3/CHG-5 are ROC certificates, Sec. 79 covers acquired charged property, and Sec. 185 covers loans to directors.',
        sequencePrompt: 'Order the charge creation & registration workflow from earliest to latest:',
        sequenceSteps: [
          { id: 'cg4', label: 'Enter charge in Register of Charges (CHG-7) & retain ROC certificate' },
          { id: 'cg2', label: 'Execute loan agreement & deed creating fixed charge on factory' },
          { id: 'cg1', label: 'Pass Board Resolution authorising borrowing & security creation' },
          { id: 'cg3', label: 'File Form CHG-1 with ROC within 30 days of charge creation' },
        ],
        correctSequenceOrder: ['cg1', 'cg2', 'cg3', 'cg4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution & CHG-1 Essentials (Deccan Commercial Bank ₹4 Cr Loan)',
        instructions:
          'Draft (a) the Board Resolution authorising the ₹4 Cr borrowing and fixed charge creation over the Coimbatore factory and machinery, and (b) key CHG-1 particulars (charge holder, amount secured, creation date, asset description, repayment terms).',
        placeholder:
          'RESOLVED THAT the Company be authorised to borrow ₹4,00,00,000 from Deccan Commercial Bank... CHG-1 Particulars:...',
        suggestedMinWords: 60,
        criteria: [
          { id: 'c-31-br', label: 'Board Resolution referencing Deccan Commercial Bank loan agreement', keywords: ['resolved', 'deccan', 'loan agreement', '4 cr', '4,00,00,000'], weight: 4, feedbackHint: 'Reference the Deccan Commercial Bank ₹4 Cr loan agreement in formal resolution wording.' },
          { id: 'c-31-fix', label: 'Specifies fixed charge on Coimbatore factory & machinery', keywords: ['fixed charge', 'coimbatore', 'factory', 'machinery'], weight: 5, feedbackHint: 'State the fixed charge over the Coimbatore factory and machinery.' },
          { id: 'c-31-chg1', label: 'CHG-1 essentials (amount, creation date, repayment terms)', keywords: ['chg-1', '15 oct', '2027-10-15', 'repayment', '60'], weight: 5, feedbackHint: 'Include CHG-1 creation date, amount secured, and repayment terms.' },
          { id: 'c-31-reg', label: 'Notes 30-day filing & Sec. 77(3) void-against-liquidator consequence', keywords: ['30 day', '77', 'liquidator', 'creditor', 'void'], weight: 6, feedbackHint: 'Cite 30-day registration and Sec. 77(3) consequence if unregistered.' },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to the Deccan Commercial Bank loan agreement dated 15 October 2027, the Company be authorised to borrow ₹4,00,00,000 and create a fixed charge over the Coimbatore factory and plant & machinery, and authorised signatories be empowered to file Form CHG-1 within 30 days. CHG-1 ESSENTIALS: Charge Holder: Deccan Commercial Bank Limited; Amount Secured: ₹4,00,00,000; Date of Creation: 15 October 2027; Asset Description: Coimbatore immovable factory + plant & machinery (previously unencumbered); Repayment: 60 monthly instalments post 6-month moratorium. Note: Non-registration renders the charge void against the liquidator and creditors under Sec. 77(3).',
      },
      execute: {
        mode: 'filing',
        title: 'File Form CHG-1 & Verify 30-Day / Post-2019 Extended Window',
        instructions:
          'Select the charge creation filing form for the Deccan Commercial Bank term loan created on 15 October 2027, calculate the exact 30-day normal filing deadline, and enter the post-2019 maximum total window in days under Sec. 77(1) (30 + 30 + 60 = 120 days; pre-2019 charges had 300 days).',
        eventLabel: 'Charge Creation Date (Deccan Commercial Bank Loan Agreement)',
        eventDate: '2027-10-15',
        formOptions: [
          { code: 'CHG-1', label: 'CHG-1 — Creation or Modification of Charge (Other than Debentures)' },
          { code: 'CHG-9', label: 'CHG-9 — Charge Securing Debentures', isTrap: true, trapReason: 'CHG-9 is exclusively for charges securing debentures, NOT bank term loans.' },
          { code: 'CHG-2', label: 'CHG-2 — Certificate of Registration Issued by ROC', isTrap: true, trapReason: 'CHG-2 is the certificate issued BY the Registrar, not a form filed by the company.' },
          { code: 'CHG-4', label: 'CHG-4 — Intimation of Satisfaction of Charge', isTrap: true, trapReason: 'CHG-4 is for satisfaction (full repayment) of a charge, NOT creation.' },
        ],
        expectedForms: ['CHG-1'],
        forbiddenForms: ['CHG-9', 'CHG-2', 'CHG-4'],
        expectedDaysFromEvent: 30,
        secondaryDaysCheck: {
          label: 'Post-2019 max CHG-1 window in days (30 + 30 + 60 days; pre-2019 was 300d)',
          expectedDays: 120,
          hint: 'Under amended Sec. 77(1), CHG-1 allows 30 days normal + 30 days with additional fee + further 60 days with ad valorem fee = 120 days total max (pre-2019 charges kept 300 days).',
        },
        deadlineExplanation:
          `CHG-1 normal 30-day deadline: ${calculateChargeFilingDueDate('2027-10-15', false)}. Post-2019 window is 30 + 30 + 60 days: +30d additional fee (${calculateChargeFilingDueDate('2027-10-15', true, false, false)}), further +60d ad valorem fee (${calculateChargeFilingDueDate('2027-10-15', true, false, true)} — 120 days total max; pre-2019 charges used 300 days).`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Clean charge registration. Fixed charge on the Coimbatore factory is logged in registers.charges, CHG-1 is filed on time, and Sec. 77(3) exposure is avoided.',
        failSummary:
          'Charge registration defect flagged. An unregistered charge is void against the liquidator and creditors under Sec. 77(3).',
        crossRoleHandoff:
          'Deccan Commercial Bank ₹4 Cr fixed charge added to registers.chargeRecords and CHG-1 logged in filings.',
        applyMutations: ({ score }) => {
          const due = calculateChargeFilingDueDate('2027-10-15', false);
          const late = score.deadlineAccuracy < 11;
          const rec = buildRoleRecord(
            'ddc-3-1',
            'CM',
            score.passed
              ? 'Deccan Commercial Bank ₹4 Cr fixed charge registered via CHG-1 within 30 days.'
              : 'Deccan Commercial Bank ₹4 Cr charge filed late / with defect flag.',
            score,
            score.passed
              ? 'CM logged active Deccan Commercial Bank ₹4 Cr fixed charge & CHG-1 filing.'
              : 'CM raised late_charge_filing flag on Deccan Commercial Bank ₹4 Cr loan.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'ddc-3-1',
              action: 'Charge Created — Deccan Commercial Bank ₹4 Cr Term Loan (CHG-1)',
              detail: `Fixed charge on Coimbatore factory & machinery. CHG-1 due ${due}. Status: ${late ? 'Late' : 'On Time'}.`,
              patch: (curr) => ({
                registers: {
                  ...curr.registers,
                  charges: [
                    ...curr.registers.charges.filter((r) => r.id !== 'reg-chg-hdfc'),
                    {
                      id: 'reg-chg-hdfc',
                      label: 'Deccan Commercial Bank — Term Loan (₹4 Cr Fixed Charge)',
                      date: '2027-10-15',
                      detail: 'Coimbatore factory & plant/machinery (CHG-1).',
                      status: late ? 'Flagged' : 'Current',
                    },
                  ],
                  chargeRecords: [
                    ...(curr.registers.chargeRecords ?? []).filter((c) => c.id !== 'chg-hdfc-4cr'),
                    {
                      id: 'chg-hdfc-4cr',
                      chargeHolder: 'Deccan Commercial Bank Limited',
                      amount: 40000000,
                      type: 'fixed',
                      assetDescription: 'Coimbatore factory & plant/machinery',
                      createdDate: '2027-10-15',
                      createdForm: 'CHG-1',
                      status: 'active',
                      filingDeadline: due,
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'ddc-3-1' || f.form !== 'CHG-1'),
                  {
                    id: 'fil-d3-chg1-hdfc',
                    form: 'CHG-1',
                    purpose: 'Creation of Fixed Charge — Deccan Commercial Bank ₹4 Cr Loan',
                    eventDate: '2027-10-15',
                    dueDate: due,
                    filedDate: late ? undefined : '2027-11-05',
                    status: late ? 'overdue' : 'filed',
                    penalty: late ? 5000 : 0,
                    linkedAssignment: 'ddc-3-1',
                  },
                ],
                complianceFlags: late
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: `flag-31-late-${Date.now()}`,
                        type: 'late_charge_filing',
                        severity: 'critical',
                        source: 'CM',
                        title: 'Late CHG-1 Charge Filing (Deccan Commercial Bank ₹4 Cr)',
                        detail: 'Missed 30-day Sec. 77(1) registration window; charge exposed under Sec. 77(3) until registered with additional fee.',
                        overdueDays: 7,
                        linkedAssignment: 'ddc-3-1',
                        sourceAssignment: 'ddc-3-1',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Board Sign-Off Requested: Deccan Commercial Bank ₹4 Cr Term Loan Agreement',
        date: '2027-10-15',
        body: [
          'The Deccan Commercial Bank ₹4 Cr term loan agreement is ready for director signature today. Please pass the Board Resolution approving it.',
          'Someone on the team asked whether Section 180(1)(c) requires a shareholder Special Resolution because ₹4 Cr exceeds paid-up capital + free reserves + securities premium (₹2.85 Cr). Apply MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017): does Section 180 apply to a private company?',
        ],
        keyTask:
          'Confirm that under GSR 464(E) (5 June 2015, amended 13 June 2017), Section 180 does NOT apply to a private company — a Board Resolution alone is sufficient regardless of borrowing amount — and note Sec. 180 applies only if Aarav converts to a public company.',
      },
      investigate: {
        brief: 'Check Aarav’s entity status (Private Ltd) and filing compliance u/s 92/137 in the Company Ledger before evaluating Section 180(1)(c) as a decoy.',
        ledgerNote: (ledger) => {
          const base = ledger.constitution.paidUpCapital + ledger.capital.reserves + ledger.capital.premiumAccount;
          return `Entity: ${ledger.identity.type} Ltd. Under GSR 464(E) (5 June 2015, amended 13 June 2017), Section 180 does NOT apply to a private company (no SR needed regardless of amount). For reference only (if Aarav converts to a public company), the 1× base (PUC + FR + SP) would be ₹${base.toLocaleString('en-IN')} (₹2.85 Cr, excluding ₹45L revaluation reserve).`;
        },
        exhibits: [
          {
            id: 'ex-31-bm-1',
            title: 'Section 180 Applicability Check — Private Company Exemption (GSR 464(E))',
            category: 'Board Briefing',
            date: '2027-10-15',
            summary: 'Section 180 does NOT apply to a private company — Board Resolution alone is sufficient.',
            highlightFlag: 'ok',
            table: {
              columns: ['Item', 'Position for Aarav Pvt. Ltd.'],
              rows: [
                ['Entity Type', 'Private Limited Company (no default u/s 92/137)'],
                ['Governing Notification', 'GSR 464(E) dated 5 June 2015 (amended 13 June 2017)'],
                ['Section 180(1)(c) Applicability', 'DOES NOT APPLY to private companies (decoy here)'],
                ['Proposed Deccan Commercial Bank Term Loan', '₹4,00,00,000 (₹4.00 Cr)'],
                ['Approval Required', 'Board Resolution alone (NO SR / NO MGT-14)'],
                ['Public-Conversion Reference (1× PUC+FR+SP)', '₹2.85 Cr (excl. ₹45L revaluation reserve) — applies ONLY if converted to Public'],
              ],
            },
            body: [
              'Governance rule: Under MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), Section 180 does not apply to a private company (assuming no default in filing financial statements u/s 137 or annual returns u/s 92). No Special Resolution is required regardless of borrowing amount. Keep Section 180(1)(c) in mind as the rule when Aarav converts to a public company.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the governing reference to confirm the private-company exemption from Section 180 (decoy for Aarav Pvt. Ltd.; MGT-14 is NOT required).',
        requiredLawIds: ['d3-sec-180-1c'],
        selectableLawIds: [
          'd3-sec-180-1c',
          'd2-form-mgt14',
          'd3-decoy-sec-180-1a',
          'd3-decoy-sec-185',
          'd2-sec-188',
          'd2-sec-42',
        ],
        rationale:
          'Under MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), Section 180 does not apply to a private company — Board Resolution alone is sufficient regardless of amount, and no Special Resolution or Form MGT-14 is required. Section 180(1)(c) is kept here as a decoy for Aarav Pvt. Ltd. and as the rule that will apply if Aarav converts to a public company.',
        sequencePrompt: 'Order the Board borrowing approval sequence:',
        sequenceSteps: [
          { id: 'bb3', label: 'Pass Board Resolution approving ₹4 Cr loan (NO SR / NO MGT-14; CHG-1 still due in 30 days)' },
          { id: 'bb1', label: 'Verify Aarav is a private company with no filing default u/s 92/137' },
          { id: 'bb2', label: 'Apply GSR 464(E): Section 180 does not apply to a private company (rule applies upon public conversion)' },
        ],
        correctSequenceOrder: ['bb1', 'bb2', 'bb3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Sec. 180 Exempt (Private Company, GSR 464(E))',
        instructions:
          'Draft the Board Resolution approving the ₹4 Cr Deccan Commercial Bank term loan, citing MCA Notification GSR 464(E) (5 June 2015, amended 13 June 2017), confirming Section 180 does not apply to a private company so a Board Resolution alone is sufficient (no SR / no MGT-14), and noting Section 180 applies only if Aarav converts to a public company.',
        placeholder:
          'RESOLVED THAT noting MCA Notification GSR 464(E), Section 180 does not apply to a private company...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'bm31-gsr', label: 'Cites GSR 464(E) & Sec. 180 private-company exemption', keywords: ['180', '464', 'exempt', 'private'], weight: 6, feedbackHint: 'Cite Section 180 and MCA Notification GSR 464(E) (5 June 2015, amended 13 June 2017).' },
          { id: 'bm31-br', label: 'States Board Resolution alone is sufficient (no SR / no MGT-14)', keywords: ['board resolution', 'no sr', 'no special resolution', 'sufficient', 'mgt-14'], weight: 6, feedbackHint: 'Confirm a Board Resolution alone suffices — no SR or MGT-14 is required.' },
          { id: 'bm31-loan', label: 'Approves ₹4 Cr Deccan Commercial Bank term loan', keywords: ['deccan', '4 cr', '4,00,00,000', 'loan'], weight: 4, feedbackHint: 'Explicitly approve the ₹4 Cr Deccan Commercial Bank term loan.' },
          { id: 'bm31-pub', label: 'Notes Sec. 180 applies only upon conversion to a public company', keywords: ['public', 'convert', 'conversion'], weight: 4, feedbackHint: 'Note that Sec. 180(1)(c) will apply only if Aarav converts to a public company.' },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), and noting there is no default in filing financial statements under Section 137 or annual returns under Section 92, Section 180 of the Companies Act, 2013 does not apply to a private company. Accordingly, a Board Resolution alone is sufficient and NO Special Resolution or Form MGT-14 is required regardless of borrowing amount. The Board hereby approves the ₹4,00,00,000 Deccan Commercial Bank term loan (subject to CHG-1 charge registration within 30 days). Section 180(1)(c) will apply only if the Company converts into a public company (where the 1× base of ₹2.85 Cr, excluding the ₹45L revaluation reserve, would govern).',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Sec. 180 Private-Company Exemption (No SR Required)',
        instructions: 'Vote on approving the ₹4 Cr Deccan Commercial Bank loan applying GSR 464(E) to Aarav Ventures Pvt. Ltd.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2027-10-15',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['180', '464', 'private', 'exempt', 'board'],
        getCorrectOptionId: (ledger) =>
          ledger.identity.type === 'Public' ? 'opt-public-sr' : 'opt-private-exemption',
        decisionOptions: [
          {
            id: 'opt-private-exemption',
            label: 'Approve via Board Resolution Alone (Sec. 180 Does Not Apply to Private Company)',
            description: 'Apply GSR 464(E) (5 June 2015, amended 13 June 2017): Board Resolution alone suffices regardless of borrowing amount — no SR or MGT-14 needed.',
            isCompliant: true,
            feedback: 'Exact legal finding: Section 180 does not apply to a private company — Board resolution alone is sufficient. Sec. 180 is a decoy here and applies only when Aarav converts to public.',
          },
          {
            id: 'opt-public-sr',
            label: 'Require a Sec. 180(1)(c) Special Resolution & MGT-14 (₹4 Cr > ₹2.85 Cr Base)',
            description: 'Apply the public-company borrowing limit of 1× paid-up capital, free reserves, and securities premium; pass a Special Resolution and file MGT-14.',
            isCompliant: false,
            feedback: 'Incorrect law for a private company: under GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), Section 180 does not apply to a private company. No SR is needed regardless of amount — that rule applies only when Aarav converts to public.',
          },
        ],
        deadlineExplanation: 'No MGT-14 is due because Section 180 does not apply to a private company (Board Resolution alone suffices). Form CHG-1 for charge creation is still due within 30 days.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Accurate private-company governance! Section 180 does not apply to a private company under GSR 464(E) — Board resolution alone is sufficient regardless of amount.',
        failSummary:
          'Remember GSR 464(E) (5 June 2015, amended 13 June 2017): Section 180 does not apply to a private company. Board resolution alone suffices; Sec. 180 applies only when Aarav converts to public.',
        crossRoleHandoff:
          'Board approved ₹4 Cr via BR alone (Sec. 180 exempt under GSR 464(E)). Keep Sec. 180 ready as the rule when Aarav converts to a public company.',
        applyMutations: ({ ledger, score, doc, exec }) => {
          const isPublic = ledger.identity.type === 'Public';
          const expectedId = isPublic ? 'opt-public-sr' : 'opt-private-exemption';
          const wrongDecision = exec.boardDecisionId !== expectedId;
          const rec = buildRoleRecord(
            'ddc-3-1',
            'BM',
            `Sec. 180 ${isPublic ? 'public-company SR' : 'GSR 464(E) exemption'} check logged (${score.total}/100).`,
            score,
            wrongDecision
              ? isPublic
                ? 'BM missed Sec. 180(1)(c) SR requirement after conversion to Public company.'
                : 'BM erroneously demanded Sec. 180(1)(c) SR for a private company — review GSR 464(E).'
              : isPublic
                ? 'BM correctly required Sec. 180(1)(c) SR + MGT-14 for the converted Public company.'
                : 'BM confirmed Section 180 does not apply to a private company — Board resolution alone is sufficient.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'ddc-3-1',
              action: isPublic
                ? 'Board Borrowing Approval — Public Company Sec. 180(1)(c) Check'
                : 'Board Borrowing Approval — Private Company Exempt from Sec. 180 (GSR 464(E))',
              detail: wrongDecision
                ? isPublic
                  ? 'Bypassed Sec. 180(1)(c) SR on a converted Public company; GSR 464(E) no longer applies.'
                  : 'Demanded unnecessary SR under Sec. 180(1)(c); GSR 464(E) exempts private companies completely.'
                : isPublic
                  ? 'Required Sec. 180(1)(c) Special Resolution + MGT-14 before borrowing ₹4 Cr (above ₹2.85 Cr base).'
                  : 'Approved ₹4 Cr Deccan Commercial Bank loan via Board Resolution alone (Sec. 180 does not apply to a private company; no SR / no MGT-14).',
              patch: (curr) => ({
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-bor-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-10-15',
                    agenda: ['Approve Deccan Commercial Bank ₹4 Cr Loan (Sec. 180 Not Applicable — GSR 464(E))'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-bor-${Date.now()}`,
                        title: isPublic
                          ? 'Board Review — Deccan Commercial Bank ₹4 Cr Loan (Public Co. Sec. 180(1)(c) SR Required)'
                          : 'Board Approval — Deccan Commercial Bank ₹4 Cr Loan (Pvt. Co. Exempt u/s 180, BR Alone)',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: wrongDecision ? 'Deferred' : 'Approved',
                        passedDate: '2027-10-15',
                        proposedByRole: 'BM',
                        notes: exec.justificationText,
                      },
                    ],
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 3.2 — MODIFICATION & SATISFACTION OF CHARGE (CHG-1 & CHG-4)
  // ==========================================================
  {
    id: 'ddc-3-2',
    department: 'Debentures, Deposits & Charges',
    code: '3.2',
    title: 'Modification & Satisfaction of Charges',
    subtitle: 'Deccan Commercial Bank ₹4 Cr → ₹6 Cr enhancement (CHG-1), Sahyadri Commercial Bank ₹1 Cr closure (CHG-4) & Sec. 180 Pvt. Co. exemption (GSR 464(E))',
    eventDate: '2027-11-20',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Deccan Commercial Bank Loan Enhanced to ₹6 Cr & Sahyadri Commercial Bank ₹1 Cr Fully Repaid',
        date: '2027-11-20',
        body: [
          'Two charge events occurred today (20 November 2027): (1) Deccan Commercial Bank enhanced our existing Coimbatore factory facility from ₹4 Cr to ₹6 Cr (same charge holder, same asset — modification). (2) Our smaller ₹1 Cr equipment loan from Sahyadri Commercial Bank is fully repaid (satisfaction).',
          'Draft both Board Resolutions and the NOC request covering letter to Sahyadri Commercial Bank, and file CHG-1 (modification of non-debenture charge) and CHG-4 (satisfaction of charge) within 30 days. Remember: CHG-5 is the ROC’s certificate of satisfaction — the company does NOT file CHG-5.',
        ],
        keyTask:
          'Identify both charge IDs on the ledger, verify 30-day filing duties under Sec. 77/82, draft BRs + NOC request letter, and file CHG-1 + CHG-4 within 30 days.',
      },
      investigate: {
        brief: 'Inspect existing charge records for Deccan Commercial Bank and Sahyadri Commercial Bank.',
        ledgerNote: (ledger) => {
          const charges = ledger.registers.chargeRecords ?? [];
          return `Charge records on ledger: ${charges.length} (${charges.map((c) => `${c.chargeHolder} ₹${(c.amount / 1e7).toFixed(1)}Cr [${c.status}]`).join(', ') || 'none'}).`;
        },
        exhibits: [
          {
            id: 'ex-32-cm-1',
            title: 'Bank Letters — Deccan Commercial Bank Enhancement & Sahyadri Commercial Bank Closure',
            category: 'Bank Correspondence',
            date: '2027-11-20',
            summary: 'One modification (CHG-1) and one full satisfaction (CHG-4); CHG-5 is ROC certificate.',
            highlightFlag: 'info',
            table: {
              columns: ['Bank', 'Charge ID', 'Event', 'Amount Change', 'Form'],
              rows: [
                ['Deccan Commercial Bank Ltd.', 'chg-hdfc-4cr', 'Modification of Charge', '₹4 Cr → ₹6 Cr (same factory)', 'CHG-1 (30d)'],
                ['Sahyadri Commercial Bank Ltd.', 'chg-icici-1cr', 'Satisfaction (Full Repayment)', '₹1 Cr → ₹0 (closed)', 'CHG-4 (30d)'],
              ],
            },
            body: [
              'Practice note: Request a No Objection Certificate (NOC) / letter of satisfaction from Sahyadri Commercial Bank to attach to Form CHG-4 so ROC issues the Certificate of Registration of Satisfaction in Form CHG-5.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL provisions and forms governing charge modification, satisfaction, and register updates.',
        requiredLawIds: ['d3-sec-77-1', 'd3-sec-80-82', 'd3-form-chg1-4-5'],
        selectableLawIds: [
          'd3-sec-77-1',
          'd3-sec-80-82',
          'd3-form-chg1-4-5',
          'd3-decoy-sec-79',
          'd3-decoy-chg-2-3',
          'd3-decoy-chg-9',
        ],
        rationale:
          'Sec. 77, Sec. 80/82/85, and the Registration of Charges Rules govern these events within 30 days: CHG-1 covers creation OR modification (non-debentures), CHG-4 covers satisfaction, and CHG-5 is the ROC’s certificate of satisfaction (not filed by company). CHG-2/CHG-3 are ROC certificates and CHG-9 is for debentures.',
        sequencePrompt: 'Order the modification & satisfaction workflow:',
        sequenceSteps: [
          { id: 'ms3', label: 'Update Register of Charges (CHG-7) & retain ROC certificate (CHG-5)' },
          { id: 'ms1', label: 'Pass Board Resolutions & obtain Deccan Commercial Bank enhancement deed + Sahyadri Commercial Bank NOC' },
          { id: 'ms2', label: 'File CHG-1 (modification) & CHG-4 (satisfaction) within 30 days' },
        ],
        correctSequenceOrder: ['ms1', 'ms2', 'ms3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft BRs (Modification + Satisfaction) & NOC Request Letter',
        instructions:
          'Draft (a) the Board Resolution approving the Deccan Commercial Bank ₹4 Cr → ₹6 Cr modification (CHG-1), (b) the Board Resolution noting Sahyadri Commercial Bank ₹1 Cr full repayment/satisfaction (CHG-4), and (c) brief NOC request letter wording to Sahyadri Commercial Bank.',
        placeholder:
          'BR 1 (Deccan Commercial Bank Modification): RESOLVED THAT... CHG-1... BR 2 (Sahyadri Commercial Bank Satisfaction): RESOLVED THAT... CHG-4... NOC Request:...',
        suggestedMinWords: 55,
        criteria: [
          { id: 'c-32-mod', label: 'Deccan Commercial Bank modification ₹4 Cr → ₹6 Cr & CHG-1', keywords: ['deccan', '6 cr', '6,00,00,000', 'modif', 'chg-1'], weight: 6, feedbackHint: 'Cover Deccan Commercial Bank ₹4 Cr → ₹6 Cr charge modification and Form CHG-1.' },
          { id: 'c-32-sat', label: 'Sahyadri Commercial Bank ₹1 Cr full repayment satisfaction & CHG-4', keywords: ['sahyadri', '1 cr', 'satisf', 'repaid', 'chg-4'], weight: 6, feedbackHint: 'Cover Sahyadri Commercial Bank ₹1 Cr full repayment satisfaction and Form CHG-4.' },
          { id: 'c-32-noc', label: 'NOC request to charge holder', keywords: ['noc', 'no objection', 'closure'], weight: 4, feedbackHint: 'Draft covering letter requesting No Objection Certificate (NOC).' },
          { id: 'c-32-30d', label: 'States 30-day filing deadline', keywords: ['30 day', '20 dec', '2027-12-20'], weight: 4, feedbackHint: 'State the 30-day filing deadline from 20 November 2027.' },
        ],
        modelAnswer:
          'BR 1 (MODIFICATION): RESOLVED THAT the enhancement of Deccan Commercial Bank’s existing charge from ₹4 Cr to ₹6 Cr over the Coimbatore factory be approved and Form CHG-1 be filed within 30 days. BR 2 (SATISFACTION): RESOLVED THAT full repayment of the ₹1 Cr Sahyadri Commercial Bank equipment loan be noted and Form CHG-4 be filed within 30 days (awaiting ROC certificate in Form CHG-5). NOC LETTER: Dear Sahyadri Commercial Bank, following full repayment on 20 Nov 2027, kindly issue a No Objection Certificate confirming satisfaction of the charge so CHG-4 may be filed.',
      },
      execute: {
        mode: 'filing',
        title: 'File CHG-1 (Modification) & CHG-4 (Satisfaction) Within 30 Days',
        instructions:
          'Select the modification form (CHG-1) and satisfaction form (CHG-4), and calculate the 30-day deadline from 20 November 2027. Do NOT select CHG-5 (ROC certificate) or CHG-9 (debentures).',
        eventLabel: 'Modification & Repayment Date',
        eventDate: '2027-11-20',
        formOptions: [
          { code: 'CHG-1', label: 'CHG-1 — Creation or Modification of Charge (Non-Debentures)' },
          { code: 'CHG-4', label: 'CHG-4 — Intimation of Satisfaction of Charge' },
          { code: 'CHG-5', label: 'CHG-5 — Certificate of Satisfaction Issued by ROC', isTrap: true, trapReason: 'CHG-5 is issued BY the Registrar after satisfaction is registered — the company does NOT file CHG-5.' },
          { code: 'CHG-9', label: 'CHG-9 — Charge Securing Debentures', isTrap: true, trapReason: 'CHG-9 is exclusively for charges securing debentures.' },
        ],
        expectedForms: ['CHG-1', 'CHG-4'],
        forbiddenForms: ['CHG-5', 'CHG-9'],
        expectedDaysFromEvent: 30,
        deadlineExplanation:
          `Both CHG-1 (Deccan Commercial Bank modification) and CHG-4 (Sahyadri Commercial Bank satisfaction) are due within 30 days (20 Nov 2027 → ${calculateChargeFilingDueDate('2027-11-20', false)}). ROC issues CHG-5 certificate upon registering CHG-4.`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Clean register hygiene with exact CHG mapping. Deccan Commercial Bank charge is modified via CHG-1 to ₹6 Cr and Sahyadri Commercial Bank ₹1 Cr charge is closed via CHG-4.',
        failSummary:
          'Ensure CHG-1 (modification) and CHG-4 (satisfaction) are selected — CHG-5 is only the ROC’s certificate of satisfaction.',
        crossRoleHandoff:
          'registers.chargeRecords updated: Deccan Commercial Bank active/modified at ₹6 Cr (CHG-1), Sahyadri Commercial Bank satisfied (CHG-4).',
        applyMutations: ({ score }) => {
          const due = calculateChargeFilingDueDate('2027-11-20', false);
          const rec = buildRoleRecord(
            'ddc-3-2',
            'CM',
            score.passed
              ? 'Deccan Commercial Bank charge modified to ₹6 Cr (CHG-1) & Sahyadri Commercial Bank ₹1 Cr satisfied (CHG-4).'
              : 'Charge modification/satisfaction logged with defect flag.',
            score,
            'registers.chargeRecords reflects Deccan Commercial Bank ₹6 Cr modified (CHG-1) & Sahyadri Commercial Bank ₹1 Cr satisfied (CHG-4).'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'ddc-3-2',
              action: 'Charges Modified (Deccan Commercial Bank ₹6 Cr · CHG-1) & Satisfied (Sahyadri Commercial Bank ₹1 Cr · CHG-4)',
              detail: `Filed CHG-1 & CHG-4 (due ${due}). ROC issues CHG-5 certificate.`,
              patch: (curr) => ({
                registers: {
                  ...curr.registers,
                  charges: [
                    ...curr.registers.charges.filter(
                      (r) => r.id !== 'reg-chg-hdfc' && r.id !== 'reg-chg-icici-init'
                    ),
                    {
                      id: 'reg-chg-hdfc',
                      label: 'Deccan Commercial Bank — Term Loan (₹6 Cr Modified)',
                      date: '2027-11-20',
                      detail: 'Enhanced from ₹4 Cr to ₹6 Cr (CHG-1).',
                      status: 'Current',
                    },
                    {
                      id: 'reg-chg-icici-init',
                      label: 'Sahyadri Commercial Bank — Equipment Facility (₹1 Cr Satisfied)',
                      date: '2027-11-20',
                      detail: 'Fully repaid & closed (CHG-4; ROC certificate CHG-5).',
                      status: 'Current',
                    },
                  ],
                  chargeRecords: (curr.registers.chargeRecords ?? []).map((c) => {
                    if (c.id === 'chg-hdfc-4cr') {
                      return { ...c, amount: 60000000, modifiedForm: 'CHG-1' as const, status: 'modified' as const, filingDeadline: due };
                    }
                    if (c.id === 'chg-icici-1cr') {
                      return { ...c, satisfiedForm: 'CHG-4' as const, status: 'satisfied' as const, filingDeadline: due };
                    }
                    return c;
                  }),
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'ddc-3-2'),
                  {
                    id: 'fil-d3-chg1-hdfc-mod',
                    form: 'CHG-1',
                    purpose: 'Modification of Charge — Deccan Commercial Bank ₹4 Cr → ₹6 Cr',
                    eventDate: '2027-11-20',
                    dueDate: due,
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-12-05' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 2500,
                    linkedAssignment: 'ddc-3-2',
                  },
                  {
                    id: 'fil-d3-chg4-icici-sat',
                    form: 'CHG-4',
                    purpose: 'Satisfaction of Charge — Sahyadri Commercial Bank ₹1 Cr Loan',
                    eventDate: '2027-11-20',
                    dueDate: due,
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-12-05' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 2500,
                    linkedAssignment: 'ddc-3-2',
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Board Approval: Deccan Commercial Bank ₹4 Cr → ₹6 Cr Enhancement — Does Sec. 180(1)(c) Apply to Pvt. Co.?',
        date: '2027-11-20',
        body: [
          'Deccan Commercial Bank is enhancing the existing loan from ₹4 Cr to ₹6 Cr (modification filed on CHG-1). For a private company, apply MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017).',
          'Section 180 DOES NOT apply to a private company (assuming no default u/s 92/137)! Therefore a Board Resolution alone suffices for the ₹6 Cr enhancement — NO Special Resolution and NO MGT-14 are required.',
        ],
        keyTask:
          'Confirm Section 180 does not apply to a private company under GSR 464(E) (5 June 2015, amended 13 June 2017), approve the ₹6 Cr enhancement by Board Resolution alone (no SR / no MGT-14), and authorise Form CHG-1 within 30 days.',
      },
      investigate: {
        brief: 'Verify whether the ₹6 Cr Deccan Commercial Bank enhancement requires a Sec. 180(1)(c) Special Resolution for Aarav Ventures Pvt. Ltd. (check entity type & filing compliance).',
        ledgerNote: (ledger) => {
          const base = ledger.constitution.paidUpCapital + ledger.capital.reserves + ledger.capital.premiumAccount;
          return `Entity: ${ledger.identity.type} Ltd. Under GSR 464(E) (5 June 2015, amended 13 June 2017), Section 180 does NOT apply to a private company — Board Resolution alone suffices even at ₹6.00 Cr. (If Aarav converts to a public company, the 1× base would be ₹${(base / 1e7).toFixed(2)} Cr.)`;
        },
        exhibits: [
          {
            id: 'ex-32-bm-1',
            title: '₹6 Cr Enhancement — Private Company Sec. 180 Exemption (GSR 464(E))',
            category: 'Board Briefing',
            date: '2027-11-20',
            summary: 'No SR or MGT-14 required for Aarav Pvt. Ltd. — Board Resolution alone suffices; file CHG-1 within 30 days.',
            highlightFlag: 'ok',
            body: [
              '1. Under MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), Section 180 does NOT apply to a private company (assuming no default u/s 92/137).',
              '2. Enhancing Deccan Commercial Bank from ₹4 Cr → ₹6 Cr therefore requires only a Board Resolution — no Special Resolution and no Form MGT-14 regardless of amount.',
              '3. Form CHG-1 MUST still be filed within 30 days of charge modification (and CHG-4 for Sahyadri Commercial Bank ₹1 Cr satisfaction). Section 180(1)(c) applies only if Aarav converts to a public company.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the legal provisions confirming the private-company exemption from Sec. 180 and the charge modification form (MGT-14 is NOT required).',
        requiredLawIds: ['d3-sec-180-1c', 'd3-form-chg1-4-5'],
        selectableLawIds: [
          'd3-sec-180-1c',
          'd2-form-mgt14',
          'd3-form-chg1-4-5',
          'd3-decoy-sec-180-1a',
          'd3-decoy-sec-185',
        ],
        rationale:
          'Under GSR 464(E) (5 June 2015, amended 13 June 2017), Section 180 does not apply to a private company — Board Resolution alone suffices for the ₹6 Cr enhancement (no SR or MGT-14). Charge modification itself is still filed in Form CHG-1 within 30 days. Sec. 180(1)(c) applies only when Aarav converts to a public company.',
        sequencePrompt: 'Order the Board enhancement check:',
        sequenceSteps: [
          { id: 'bm32c', label: 'Execute enhancement & file Form CHG-1 within 30 days (no MGT-14)' },
          { id: 'bm32a', label: 'Confirm Pvt. Co. status & no default u/s 92/137 → apply GSR 464(E)' },
          { id: 'bm32b', label: 'Pass Board Resolution alone approving ₹4 Cr → ₹6 Cr enhancement' },
        ],
        correctSequenceOrder: ['bm32a', 'bm32b', 'bm32c'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — ₹6 Cr Enhancement (Pvt. Co. Exempt u/s 180)',
        instructions:
          'Draft the Board Resolution approving the ₹4 Cr → ₹6 Cr Deccan Commercial Bank enhancement, citing GSR 464(E) to confirm Section 180 does not apply to a private company (no SR / no MGT-14), and authorising Form CHG-1 within 30 days.',
        placeholder:
          'RESOLVED THAT pursuant to MCA Notification GSR 464(E), Section 180 does not apply to a private company...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'bm32-res', label: 'Formal BR citing modification ₹4 Cr → ₹6 Cr', keywords: ['resolved', 'deccan', '6 cr', 'modif'], weight: 5, feedbackHint: 'Address the Deccan Commercial Bank ₹4 Cr → ₹6 Cr modification.' },
          { id: 'bm32-ex', label: 'Applies GSR 464(E) — Sec. 180 not applicable; no SR / MGT-14', keywords: ['180', '464', 'private', 'exempt', 'no sr'], weight: 9, feedbackHint: 'Confirm GSR 464(E) exempts private companies from Sec. 180 (no SR or MGT-14).' },
          { id: 'bm32-chg', label: 'Authorises CHG-1 filing within 30 days', keywords: ['chg-1', '30 day', 'file'], weight: 6, feedbackHint: 'Authorise modification filing in Form CHG-1 within 30 days.' },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to MCA Notification GSR 464(E) dated 5 June 2015 (as amended 13 June 2017), Section 180 does not apply to a private company (no default u/s 92/137). Accordingly, the enhancement of the Deccan Commercial Bank facility from ₹4 Cr to ₹6 Cr is approved by Board Resolution alone without any Special Resolution or Form MGT-14. The Board authorises filing Form CHG-1 within 30 days of charge modification (noting Sec. 180(1)(c) applies only upon conversion to a public company).',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — ₹6 Cr Enhancement (No SR Needed for Pvt. Co.)',
        instructions: 'Select the compliant governance decision and enter the exact Form CHG-1 charge modification deadline (30 days from 20 Nov 2027).',
        eventLabel: 'Charge Modification Date',
        eventDate: '2027-11-20',
        expectedDaysFromEvent: 30,
        requireJustification: true,
        justificationKeywords: ['180', '464', 'private', 'exempt', 'board'],
        decisionOptions: [
          {
            id: 'verify-cap-approve',
            label: 'Approve via Board Resolution Alone (Pvt. Co. Exempt from Sec. 180 — GSR 464(E))',
            description: 'Apply GSR 464(E) (5 June 2015, amended 13 June 2017): no SR or MGT-14 needed; file CHG-1 only.',
            isCompliant: true,
            feedback: 'Exact law! Under GSR 464(E), Sec. 180 does NOT apply to a private company — Board Resolution alone suffices (CHG-1 still filed within 30 days).',
          },
          {
            id: 'ignore-sr-check',
            label: 'Require Unnecessary Special Resolution + MGT-14 for Pvt. Co.',
            description: 'Apply public-company Sec. 180(1)(c) ceiling to Aarav Ventures Pvt. Ltd.',
            isCompliant: false,
            feedback: 'Incorrect: GSR 464(E) (5 June 2015, amended 13 June 2017) exempts private companies from Sec. 180 entirely.',
          },
        ],
        deadlineExplanation: `No MGT-14 is required for a private company under GSR 464(E). Form CHG-1 for charge modification is due within 30 days (${addDaysIso('2027-11-20', 30)}).`,
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary: 'Spot-on private-company governance! Under GSR 464(E), Section 180 does not apply to a private company — Board Resolution alone suffices even at ₹6 Cr, with only CHG-1 filed.',
        failSummary: 'Remember GSR 464(E) (5 June 2015, amended 13 June 2017): Section 180 does not apply to a private company — it applies only if Aarav converts to public.',
        crossRoleHandoff: 'Board approved ₹6 Cr enhancement via BR alone (Sec. 180 exempt); Form CHG-1 tracked within 30 days.',
        applyMutations: ({ score, doc, exec }) => {
          const compliant = exec.boardDecisionId === 'verify-cap-approve';
          const chg1Due = addDaysIso('2027-11-20', 30);
          const rec = buildRoleRecord(
            'ddc-3-2',
            'BM',
            `Board ₹6 Cr enhancement & GSR 464(E) check logged (${score.total}/100).`,
            score,
            compliant
              ? 'BM approved ₹6 Cr enhancement via BR alone (Pvt. Co. exempt from Sec. 180) & queued CHG-1.'
              : 'BM erroneously demanded unnecessary Sec. 180 SR + MGT-14 for an exempt private company.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'ddc-3-2',
              action: 'Board Modification Resolution Recorded (Pvt. Co. Exempt from Sec. 180)',
              detail: compliant
                ? `Approved ₹6 Cr enhancement via BR alone; CHG-1 due ${chg1Due} (no MGT-14). Score: ${score.total}/100.`
                : 'Demanded unnecessary SR/MGT-14 despite GSR 464(E) private-company exemption.',
              patch: (curr) => ({
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-mod-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-11-20',
                    agenda: ['Deccan Commercial Bank ₹6 Cr enhancement (BR alone — Sec. 180 exempt u/s GSR 464(E)) & Sahyadri Commercial Bank ₹1 Cr satisfaction'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-mod-${Date.now()}`,
                        title: 'Board Resolution — Deccan Commercial Bank ₹6 Cr Enhancement (Pvt. Co. Exempt from Sec. 180)',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: compliant ? 'Approved' : 'Deferred',
                        passedDate: '2027-11-20',
                        proposedByRole: 'BM',
                        notes: exec.justificationText,
                      },
                    ],
                  },
                ],
                filings: curr.filings.filter((f) => f.id !== 'fil-d3-mgt14-180'),
                complianceFlags: curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 3.3 — SECURED NON-CONVERTIBLE DEBENTURES (Sec 42(2) + Sec 71 + Rule 18 + CHG-9)
  // ==========================================================
  {
    id: 'ddc-3-3',
    department: 'Debentures, Deposits & Charges',
    code: '3.3',
    title: 'Secured Non-Convertible Debentures (₹2 Cr)',
    subtitle: 'Sec. 42(2) SR (not 71(1)), DRR 10% (₹20L), trustee scope & CHG-9/MGT-14/PAS-3',
    eventDate: '2027-12-01',
    estimatedMinutes: 18,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Raise ₹2 Cr via Secured NCDs (Private Placement to HNIs)',
        date: '2027-12-01',
        body: [
          'The Board wants to raise ₹2,00,00,000 through secured Non-Convertible Debentures (10.5% coupon, 3-year tenure) offered via private placement to 12 HNIs.',
          'Remember: Sec. 71(1) proviso requires SR ONLY for convertible debentures — for NCD private placement, the SR comes from Sec. 42(2)! Create DRR at 10% (₹20L; post-Aug 2019 Rule 18 for unlisted/private companies), appoint an independent trustee (best practice), and file MGT-14 (30d), CHG-9 (30d — debenture charge, NOT CHG-1), and PAS-3 (15d).',
        ],
        keyTask:
          'Confirm Sec. 42(2) + Sec. 71 + Rule 18 compliance, compute 10% DRR (₹20L), draft SR + deed/DRR notes, and track MGT-14 (30d), CHG-9 (30d), and PAS-3 (15d).',
      },
      investigate: {
        brief: 'Inspect the NCD term sheet and reserve availability for DRR.',
        exhibits: [
          {
            id: 'ex-33-cm-1',
            title: 'Series A Secured NCD Term Sheet',
            category: 'Debenture File',
            date: '2027-12-01',
            summary: '₹2 Cr secured NCDs, 10.5% coupon, 3-year redemption, 12 HNI investors.',
            highlightFlag: 'info',
            table: {
              columns: ['Parameter', 'Detail'],
              rows: [
                ['Series', 'NCD Series A (2027–2030)'],
                ['Issue Size', '₹2,00,00,000 (200 NCDs of ₹1,00,000)'],
                ['Coupon & Redemption', '10.5% p.a. · Redeems 01 Dec 2030'],
                ['Offer Mode', 'Private placement to 12 HNIs (NOT public)'],
                ['Security & Charge Form', 'Pari-passu charge on movable assets · Form CHG-9'],
                ['DRR Target (Post-Aug 2019)', '10% = ₹20,00,000 (listed/NBFC/HFC exempt)'],
              ],
            },
            body: [
              'Exam-critical distinctions: (1) Sec. 71(1) proviso requires SR ONLY for convertible debentures; NCD private-placement SR comes from Sec. 42(2) ("securities" includes debentures under Sec. 2(81)). (2) Debenture charges use Form CHG-9 (NOT CHG-1). (3) Post-Aug 2019 Rule 18 DRR for unlisted/private companies is 10% (not old 25%).',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL provisions and forms governing a private placement of secured NCDs.',
        requiredLawIds: ['d2-sec-42', 'd3-sec-71-1', 'd3-sec-71-5', 'd3-rule-18-scd', 'd3-decoy-chg-9', 'd2-form-mgt14', 'd2-form-pas3'],
        selectableLawIds: [
          'd2-sec-42',
          'd3-sec-71-1',
          'd3-sec-71-5',
          'd3-rule-18-scd',
          'd3-decoy-chg-9',
          'd2-form-mgt14',
          'd2-form-pas3',
          'd3-decoy-sec-55',
          'd3-decoy-sec-69',
          'd3-decoy-sec-185',
        ],
        rationale:
          'Sec. 42(2) supplies the Special Resolution for private placement of NCDs (Sec. 71(1) proviso SR is only for convertible debentures); Sec. 71(5) covers trustee triggers (public / >500 members); Rule 18 mandates 10% DRR for unlisted/private cos (post-2019); Form CHG-9 registers debenture charges (30d); MGT-14 (SR, 30d); PAS-3 (allotment, 15d).',
        sequencePrompt: 'Order the secured NCD issuance workflow:',
        sequenceSteps: [
          { id: 'nc4', label: 'File CHG-9 (30d) for debenture charge & PAS-3 (15d) for allotment; maintain register' },
          { id: 'nc1', label: 'Confirm zero default (Sec. 71(10)) & earmark 10% DRR (₹20L) from profits' },
          { id: 'nc2', label: 'Pass Sec. 42(2) Special Resolution & file MGT-14 within 30 days' },
          { id: 'nc3', label: 'Appoint independent trustee, execute trust deed & allot NCDs' },
        ],
        correctSequenceOrder: ['nc1', 'nc2', 'nc3', 'nc4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft SR (Sec. 42(2)), Trust Deed Essentials & 10% DRR Note (₹2 Cr NCDs)',
        instructions:
          'Draft (a) the Special Resolution citing Sec. 42(2) (read with Sec. 71(1) mechanics — noting Sec. 71(1) SR applies only to convertible debentures), (b) debenture trust deed essentials, and (c) 10% DRR note (₹20L), citing MGT-14, CHG-9, and PAS-3.',
        placeholder:
          'RESOLVED THAT pursuant to Section 42(2) read with Section 71, approval be accorded by Special Resolution to issue ₹2 Cr secured NCDs...',
        suggestedMinWords: 60,
        criteria: [
          { id: 'c-33-sr', label: 'Special Resolution citing Sec. 42(2) (read with Sec. 71) for ₹2 Cr NCDs', keywords: ['special resolution', '42', '2 cr', '10.5', '2030'], weight: 5, feedbackHint: 'Cite Sec. 42(2) for the NCD private placement SR, ₹2 Cr, 10.5%, and 2030 redemption.' },
          { id: 'c-33-drr', label: 'DRR creation note (10% = ₹20L)', keywords: ['drr', '10%', '20', 'redemption reserve'], weight: 5, feedbackHint: 'Compute the post-2019 10% DRR (₹20L) transfer note.' },
          { id: 'c-33-tr', label: 'Trustee distinction & trust deed essentials', keywords: ['trustee', 'trust deed', 'public', 'private'], weight: 5, feedbackHint: 'Note trustee requirement (>500/public vs small private placement) and trust deed.' },
          { id: 'c-33-fil', label: 'Mentions MGT-14, CHG-9 & PAS-3 filings', keywords: ['mgt-14', 'chg-9', 'pas-3'], weight: 5, feedbackHint: 'Include MGT-14 (SR), CHG-9 (debenture charge), and PAS-3 (allotment).' },
        ],
        modelAnswer:
          'SPECIAL RESOLUTION (Sec. 42(2) read with Sec. 71(1) mechanics — noting Sec. 71(1) proviso SR applies only to convertible debentures): Approve private placement of 200 secured NCDs (Series A, ₹2 Cr, 10.5% coupon, redeemable 01 Dec 2030) to 12 HNIs. DRR NOTE: Earmark ₹20,00,000 (10% of ₹2 Cr per post-Aug 2019 Rule 18 for unlisted/private companies) out of profits available for dividend. TRUST DEED & TRUSTEE: Independent debenture trustee appointed as best practice (mandatory under Sec. 71(5) for public offers / >500 members). Filings: MGT-14 (30d), CHG-9 (30d), PAS-3 (15d).',
      },
      execute: {
        mode: 'filing',
        title: 'File MGT-14, CHG-9 & PAS-3 for Secured NCD Issue',
        instructions:
          'Select all three required filings for the secured NCD private placement allotted on 01 December 2027 (use CHG-9, NOT CHG-1!), calculate the 15-day PAS-3 deadline, and enter the post-2019 DRR percentage for unlisted/private companies.',
        eventLabel: 'NCD Allotment Date',
        eventDate: '2027-12-01',
        formOptions: [
          { code: 'MGT-14', label: 'MGT-14 — Special Resolution (30 days)' },
          { code: 'CHG-9', label: 'CHG-9 — Charge Securing Debentures (30 days)' },
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment (15 days)' },
          { code: 'CHG-1', label: 'CHG-1 — Non-Debenture Charge', isTrap: true, trapReason: 'Debenture charges MUST be filed in Form CHG-9, NOT CHG-1.' },
          { code: 'DPT-3', label: 'DPT-3 — Annual Return of Deposits', isTrap: true, trapReason: 'DPT-3 is for deposits, NOT secured debentures.' },
        ],
        expectedForms: ['MGT-14', 'CHG-9', 'PAS-3'],
        forbiddenForms: ['CHG-1', 'DPT-3'],
        expectedDaysFromEvent: 15,
        secondaryDaysCheck: {
          label: 'Post-2019 DRR percentage for unlisted/private companies (Rule 18)',
          expectedDays: 10,
          hint: 'Post-August 2019 Rule 18 mandates 10% DRR for unlisted/private companies (old rate was 25%).',
        },
        deadlineExplanation:
          `PAS-3 due ${addDaysIso('2027-12-01', 15)} (15d); MGT-14 & CHG-9 due ${addDaysIso('2027-12-01', 30)} (30d). DRR target = ₹${calculateDrrAmount(20000000, 10).toLocaleString('en-IN')} (10% post-Aug 2019 Rule 18).`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary: 'Secured NCD package executed cleanly with 10% DRR (₹20L), Sec. 42(2) SR, trustee, MGT-14, CHG-9, and PAS-3 logged.',
        failSummary: 'Check: debenture charges use CHG-9 (not CHG-1), DRR is 10% (₹20L), and SR comes from Sec. 42(2).',
        crossRoleHandoff: 'capital.debentures updated with Series A ₹2 Cr NCDs (10% DRR recorded).',
        applyMutations: ({ score }) => {
          const drrAmt = calculateDrrAmount(20000000, 10);
          const missingDrr = !score.passed;
          const rec = buildRoleRecord(
            'ddc-3-3',
            'CM',
            score.passed
              ? '₹2 Cr secured NCDs issued with 10% DRR (₹20L) & MGT-14/CHG-9/PAS-3.'
              : 'NCD issue logged with missing_drr review flag.',
            score,
            'capital.debentures holds Series A ₹2 Cr secured NCDs (CHG-9).'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'ddc-3-3',
              action: 'Secured NCDs Issued (Series A · ₹2 Cr · CHG-9)',
              detail: `DRR: ₹${drrAmt.toLocaleString('en-IN')} (10% post-2019 Rule 18). MGT-14, CHG-9, PAS-3 queued.`,
              patch: (curr) => ({
                capital: {
                  ...curr.capital,
                  debentures: [
                    ...(curr.capital.debentures ?? []).filter((d) => d.id !== 'deb-series-a'),
                    {
                      id: 'deb-series-a',
                      series: 'Series A (10.5% Secured NCD)',
                      amount: 20000000,
                      couponPct: 10.5,
                      secured: true,
                      trustee: 'Catalyst Independent Trustees Ltd.',
                      drrCreated: !missingDrr,
                      drrPct: 10,
                      drrAmount: missingDrr ? 0 : drrAmt,
                      redemptionDate: '2030-12-01',
                      status: 'issued',
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'ddc-3-3'),
                  {
                    id: 'fil-d3-mgt14-ncd',
                    form: 'MGT-14',
                    purpose: 'SR (Sec. 42(2)) — Private Placement of ₹2 Cr Secured NCDs',
                    eventDate: '2027-12-01',
                    dueDate: addDaysIso('2027-12-01', 30),
                    filedDate: '2027-12-10',
                    status: 'filed',
                    penalty: 0,
                    linkedAssignment: 'ddc-3-3',
                  },
                  {
                    id: 'fil-d3-chg9-ncd',
                    form: 'CHG-9',
                    purpose: 'Charge Securing Series A NCDs (Form CHG-9)',
                    eventDate: '2027-12-01',
                    dueDate: addDaysIso('2027-12-01', 30),
                    filedDate: '2027-12-10',
                    status: 'filed',
                    penalty: 0,
                    linkedAssignment: 'ddc-3-3',
                  },
                  {
                    id: 'fil-d3-pas3-ncd',
                    form: 'PAS-3',
                    purpose: 'Return of Allotment — ₹2 Cr NCDs',
                    eventDate: '2027-12-01',
                    dueDate: addDaysIso('2027-12-01', 15),
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-12-10' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 2000,
                    linkedAssignment: 'ddc-3-3',
                  },
                ],
                complianceFlags: missingDrr
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: `flag-33-drr-${Date.now()}`,
                        type: 'missing_drr',
                        severity: 'high',
                        source: 'CM',
                        title: 'Missing DRR on Series A NCDs (₹20L)',
                        detail: '10% DRR transfer (Rule 18, post-Aug 2019) not confirmed prior to NCD issuance.',
                        overdueDays: 0,
                        linkedAssignment: 'ddc-3-3',
                        sourceAssignment: 'ddc-3-3',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Board Approval: Series A NCDs & Proposed Debenture Trustee',
        date: '2027-12-01',
        body: [
          'The CFO has nominated "Verma Advisory Trustees LLP" (a firm in which the CFO’s spouse is a partner) as Debenture Trustee for the ₹2 Cr secured NCDs, and asks to defer the 10% DRR (₹20L) creation until next year.',
          'Scrutinize the Sec. 42(2) SR citation (remember: Sec. 71(1) proviso SR is only for convertible debentures!), 10% DRR timing, Sec. 71(10) default status, and trustee conflict of interest before approving.',
        ],
        keyTask:
          'Cite Sec. 42(2) SR (read with Sec. 71(1) mechanics), verify 10% DRR (₹20L) parked before issue, check zero defaults under Sec. 71(10), reject the conflicted related-party trustee, and draft the Board Resolution.',
      },
      investigate: {
        brief: 'Inspect the trustee conflict disclosure and DRR status before voting.',
        exhibits: [
          {
            id: 'ex-33-bm-1',
            title: 'Trustee Conflict & DRR Readiness Memo',
            category: 'Board Briefing',
            date: '2027-12-01',
            summary: 'Proposed trustee is linked to CFO; 10% DRR (₹20L) transfer pending.',
            highlightFlag: 'critical',
            body: [
              '1. Proposed Trustee: Verma Advisory Trustees LLP — CFO Nikhil Verma’s spouse holds 40% profit share (conflict of interest under Sec. 184 / RPT angle).',
              '2. Alternative Independent Trustee: Catalyst Independent Trustees Ltd. (arm’s-length, unrelated).',
              '3. Prior Defaults (Sec. 71(10)): None. DRR: 10% = ₹20L (post-Aug 2019 Rule 18 for unlisted/private companies). SR citation: Sec. 42(2) private placement (NOT Sec. 71(1) convertible-debenture proviso).',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the provisions governing NCD private-placement SR, DRR, trustee scope, default history, and conflict disclosure.',
        requiredLawIds: ['d2-sec-42', 'd3-rule-18-scd', 'd3-sec-71-5', 'd3-sec-71-10', 'd2-sec-184'],
        selectableLawIds: [
          'd2-sec-42',
          'd3-sec-71-1',
          'd3-rule-18-scd',
          'd3-sec-71-5',
          'd3-sec-71-10',
          'd2-sec-184',
          'd3-decoy-sec-55',
          'd3-decoy-sec-69',
        ],
        rationale:
          'Sec. 42(2) supplies the SR for private placement of NCDs (Sec. 71(1) proviso SR applies only to convertible debentures); Rule 18 sets 10% DRR for unlisted/private companies; Sec. 71(5) covers trustee triggers (public / >500); Sec. 71(10) enforces repayment/interest discipline; Sec. 184 requires disclosing & recusing from related-party trustee conflicts.',
        sequencePrompt: 'Order the Board oversight steps for the NCD proposal:',
        sequenceSteps: [
          { id: 'bn33c', label: 'Approve NCD issue (Sec. 42(2) SR) with independent trustee & ₹20L DRR parked' },
          { id: 'bn33a', label: 'Reject conflicted related-party trustee (Verma Advisory) under Sec. 184' },
          { id: 'bn33b', label: 'Verify zero default (Sec. 71(10)) & confirm 10% DRR (₹20L) earmarked' },
        ],
        correctSequenceOrder: ['bn33a', 'bn33b', 'bn33c'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Independent Trustee, 10% DRR & Sec. 42(2) SR',
        instructions:
          'Draft the Board Resolution approving the ₹2 Cr NCD issue subject to Sec. 42(2) SR (read with Sec. 71(1) mechanics — noting non-convertible status), parking 10% DRR (₹20L), and rejecting the CFO’s related-party trustee in favour of an independent trustee.',
        placeholder:
          'RESOLVED THAT the proposal to appoint Verma Advisory Trustees LLP be rejected... subject to Special Resolution under Section 42(2)...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm33-tr', label: 'Rejects related-party trustee & selects independent trustee', keywords: ['reject', 'verma', 'independent', 'trustee'], weight: 7, feedbackHint: 'Reject Verma Advisory Trustees LLP and appoint an independent trustee.' },
          { id: 'bm33-drr', label: 'Confirms DRR 10% (₹20L) & zero default (Sec. 71(10))', keywords: ['drr', '20', '10%', 'default', '71'], weight: 7, feedbackHint: 'Require ₹20L (10%) DRR and confirm no defaults under Sec. 71(10).' },
          { id: 'bm33-sr', label: 'References Sec. 42(2) SR & Sec. 184 disclosure', keywords: ['42', 'special resolution', '184', 'resolved'], weight: 6, feedbackHint: 'Cite Sec. 42(2) SR (not convertible-only Sec. 71(1)) and Sec. 184 conflict disclosure.' },
        ],
        modelAnswer:
          'RESOLVED THAT citing conflict of interest disclosed under Sec. 184, the nomination of Verma Advisory Trustees LLP (CFO spouse firm) is rejected and Catalyst Independent Trustees Ltd. is appointed. RESOLVED FURTHER THAT confirming zero defaults under Sec. 71(10) and earmarking ₹20L DRR (10% post-Aug 2019 Rule 18), the Board approves the ₹2 Cr secured NCD private placement subject to Special Resolution under Sec. 42(2) (read with Sec. 71(1) mechanics; SR under Sec. 71(1) proviso applies only to convertible debentures).',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Debenture Trustee & 10% DRR',
        instructions: 'Vote on the debenture trustee & DRR condition.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2027-12-01',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['trustee', 'conflict', 'independent', 'drr', '20'],
        decisionOptions: [
          {
            id: 'independent-trustee-drr',
            label: 'Reject Related-Party Trustee; Appoint Independent Trustee & Confirm 10% DRR (₹20L)',
            description: 'Log Sec. 184 conflict, appoint Catalyst Independent Trustees Ltd., and require ₹20L DRR.',
            isCompliant: true,
            feedback: 'Strong governance: prevents conflicted oversight of secured debenture holders and applies accurate 10% DRR.',
          },
          {
            id: 'accept-cfo-trustee',
            label: 'Approve CFO’s Spouse Firm as Trustee & Defer DRR',
            description: 'Proceed quickly to save trustee onboarding time.',
            isCompliant: false,
            feedback: 'Non-compliant governance: conflicted trustee compromises debenture-holder protection.',
          },
        ],
        deadlineExplanation: 'Trustee independence and 10% DRR (₹20L) confirmation precede closing the NCD issuance.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary: 'Excellent conflict management and crisp distinction between Sec. 42(2) SR and convertible-only Sec. 71(1) SR.',
        failSummary: 'Conflicted trustee appointments compromise debenture-holder safeguards.',
        crossRoleHandoff: 'RPT conflict logged in registers.rpts; independent trustee recorded on Series A NCDs.',
        applyMutations: ({ score, exec }) => {
          const rec = buildRoleRecord(
            'ddc-3-3',
            'BM',
            `Board NCD trustee & 10% DRR governance recorded (${score.total}/100).`,
            score,
            'Independent trustee confirmed; CFO spouse LLP conflict logged in registers.rpts.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'ddc-3-3',
              action: 'Board NCD Trustee & Conflict Recorded',
              detail: 'Rejected Verma Advisory Trustees LLP; appointed Catalyst Independent Trustees Ltd.',
              patch: (curr) => ({
                registers: {
                  ...curr.registers,
                  rpts: [
                    ...curr.registers.rpts.filter((r) => r.id !== 'rpt-33-trustee'),
                    {
                      id: 'rpt-33-trustee',
                      label: 'Rejected RPT — Verma Advisory Trustees LLP (CFO Spouse Firm)',
                      date: '2027-12-01',
                      detail: 'Board rejected related-party trustee nomination under Sec. 184/188 scrutiny.',
                      status: 'Current',
                    },
                  ],
                },
                capital: {
                  ...curr.capital,
                  debentures: (curr.capital.debentures ?? []).map((d) =>
                    d.id === 'deb-series-a'
                      ? { ...d, trustee: exec.boardDecisionId === 'independent-trustee-drr' ? 'Catalyst Independent Trustees Ltd.' : 'CONFLICTED — Verma Advisory LLP' }
                      : d
                  ),
                },
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 3.4 — MEMBER DEPOSITS (Sec 73 + Deposits Rules — DRRA 20%, Insurance Omitted)
  // ==========================================================
  {
    id: 'ddc-3-4',
    department: 'Debentures, Deposits & Charges',
    code: '3.4',
    title: 'Acceptance of Deposits from Members (₹50L)',
    subtitle: 'Sec. 73 member-only (100% cap), OR, circular, DRRA 20% (₹10L) & DPT-3 (30 June)',
    eventDate: '2028-01-10',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Accept ₹50L Deposits from 10 Members (9% p.a., 2 Years)',
        date: '2028-01-10',
        body: [
          'The Board wishes to accept ₹50,00,000 total deposits (₹5L each) from 10 existing equity shareholders at 9% p.a. for 2 years starting 10 January 2028.',
          'Confirm all 10 are on the Register of Members, ₹50L sits within the 100% relaxed private-company cap (₹2.85 Cr = PUC + FR + SP), and zero defaults exist. Draft the 15-day notice/circular, Ordinary Resolution, and 20% DRRA computation (₹10,00,000 by 30 April — note deposit insurance was omitted w.e.f. 15.08.2018), and schedule Form DPT-3 by 30 June.',
        ],
        keyTask:
          'Verify member-only status & 100% cap (₹2.85 Cr), draft circular/OR/20% DRRA workpaper (no deposit insurance!), log deposits in registers.deposits, and schedule DPT-3 by 30 June 2028.',
      },
      investigate: {
        brief: 'Verify the 10 depositors against registers.members and check the 100% cap and 20% DRRA math.',
        exhibits: [
          {
            id: 'ex-34-cm-1',
            title: 'Proposed Member Deposit Schedule',
            category: 'Treasury Brief',
            date: '2028-01-09',
            summary: '10 existing members × ₹5L = ₹50L @ 9% p.a. for 2 years (within ₹2.85 Cr 100% cap).',
            highlightFlag: 'info',
            table: {
              columns: ['Metric', 'Detail'],
              rows: [
                ['Depositors', '10 existing shareholders (all on Register of Members)'],
                ['Amount vs 100% Cap', '₹50,00,000 vs ₹2,85,00,000 cap (within limit)'],
                ['Interest Rate / Tenure', '9% p.a. (market rate 9%) · 2 years (due 10 Jan 2030)'],
                ['Prior Deposit Defaults', 'None'],
                ['DRRA (Sec. 73(2)(c))', '20% = ₹10,00,000 by 30 April (w.e.f. 15.08.2018)'],
                ['Deposit Insurance', 'Omitted w.e.f. 15.08.2018 — NOT required'],
              ],
            },
            body: [
              'Reminder: Private companies may accept deposits ONLY from members (Sec. 73(1)), capped at 100% of PUC + FR + SP under the relaxed private-company route (NOT "no cap"). Deposit insurance was omitted in 2018 — do NOT treat it as an active requirement.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL active provisions and returns governing member deposits accepted by a private company (avoid the omitted decoy!).',
        requiredLawIds: ['d3-sec-73-1', 'd3-sec-73-2b', 'd3-sec-73-2c', 'd3-rule-5-dpt3'],
        selectableLawIds: [
          'd3-sec-73-1',
          'd3-sec-73-2b',
          'd3-sec-73-2c',
          'd3-sec-73-2h',
          'd3-rule-5-dpt3',
          'd3-decoy-sec-180-1a',
          'd3-decoy-sec-69',
          'd3-decoy-sec-42',
        ],
        rationale:
          'Sec. 73(1) (members only; 100% cap), Sec. 73(2)(a)–(b) (OR & circular), Sec. 73(2)(c) (20% DRRA w.e.f. 15.08.2018), and Rule 5/16 (DPT-3 by 30 June, info as on 31 March) govern member deposits. Deposit insurance (Sec. 73(2)(d)/(h)) was OMITTED w.e.f. 15.08.2018 and is a decoy.',
        sequencePrompt: 'Order the member deposit compliance workflow:',
        sequenceSteps: [
          { id: 'dp4', label: 'File annual Return of Deposits (DPT-3) on or before 30 June' },
          { id: 'dp2', label: 'Obtain Ordinary Resolution & issue circular/notice showing financial position' },
          { id: 'dp1', label: 'Verify all 10 depositors are members, within ₹2.85 Cr 100% cap & zero defaults' },
          { id: 'dp3', label: 'Accept deposits & schedule 20% DRRA transfer (₹10L) by 30 April' },
        ],
        correctSequenceOrder: ['dp1', 'dp2', 'dp3', 'dp4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Member Circular/Notice, Ordinary Resolution & 20% DRRA Note',
        instructions:
          'Draft concise statutory excerpts covering: (a) 15-day notice/circular to members showing financial position, (b) Ordinary Resolution approving ₹50L deposits at 9% (within ₹2.85 Cr 100% cap), (c) 20% DRRA calculation (₹10,00,000 by 30 April), and (d) DPT-3 by 30 June.',
        placeholder:
          'NOTICE / CIRCULAR... ORDINARY RESOLUTION (Sec. 73)... DRRA 20% = ₹10,00,000... DPT-3 due 30 June 2028...',
        suggestedMinWords: 55,
        criteria: [
          { id: 'c-34-or', label: 'Ordinary Resolution & member circular/notice', keywords: ['ordinary resolution', 'circular', 'notice', 'member', '73'], weight: 5, feedbackHint: 'Include Ordinary Resolution and circular/notice to members.' },
          { id: 'c-34-cap', label: 'Notes member-only rule & 100% cap (₹2.85 Cr)', keywords: ['100%', '2.85', 'cap', 'only'], weight: 5, feedbackHint: 'Confirm ₹50L sits within the ₹2.85 Cr (100%) private-company cap.' },
          { id: 'c-34-drra', label: 'DRRA computation (20% = ₹10,00,000, by 30 April)', keywords: ['drra', '20%', '10,00,000', '30 april'], weight: 5, feedbackHint: 'Compute DRRA at 20% (₹10L) effective 15.08.2018 and note 30 April deadline.' },
          { id: 'c-34-dpt', label: 'Mentions DPT-3 annual return by 30 June', keywords: ['dpt-3', '30 june'], weight: 5, feedbackHint: 'Schedule DPT-3 annual return by 30 June.' },
        ],
        modelAnswer:
          'NOTICE & CIRCULAR TO MEMBERS: Proposal to accept ₹50L deposits (within ₹2.85 Cr 100% private-company cap) from 10 members @ 9% p.a. for 2 years, showing financial position and zero defaults. ORDINARY RESOLUTION (Sec. 73(2)(b)): Approved acceptance from members only. DRRA (Sec. 73(2)(c)): Transfer 20% of maturing deposits = ₹10,00,000 into separate scheduled-bank DRRA on or before 30 April. DPT-3 filed on or before 30 June 2028 (info as on 31 March 2028). Note: Deposit insurance was omitted w.e.f. 15.08.2018.',
      },
      execute: {
        mode: 'filing',
        title: 'Schedule DPT-3 Annual Return (30 June 2028) & Verify 20% DRRA',
        instructions:
          'Select the annual deposit return form and enter its exact due date following FY 2027-28 (30 June 2028). Also enter the statutory DRRA percentage effective 15.08.2018 (Sec. 73(2)(c)).',
        eventLabel: 'Deposit Acceptance Date (Reference for 30 June 2028 Return)',
        eventDate: '2028-01-10',
        formOptions: [
          { code: 'DPT-3', label: 'DPT-3 — Annual Return of Deposits' },
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment', isTrap: true, trapReason: 'PAS-3 is for allotment of securities, NOT deposits.' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration' },
          { code: 'MGT-14', label: 'MGT-14 — Special Resolution' },
        ],
        expectedForms: ['DPT-3'],
        forbiddenForms: ['PAS-3', 'CHG-1', 'MGT-14'],
        expectedDaysFromEvent: 172, // 2028-01-10 + 172 days = 2028-06-30 (2028 is leap year!)
        secondaryDaysCheck: {
          label: 'DRRA transfer percentage under amended Sec. 73(2)(c) (w.e.f. 15.08.2018)',
          expectedDays: 20,
          hint: 'Companies (Amendment) Act, 2017 raised DRRA from 15% to 20% effective 15.08.2018.',
        },
        deadlineExplanation:
          `DPT-3 due on ${calculateDpt3DueDate(2028)} (30 June following FY 2027-28 end, info as on 31 March). DRRA = ₹${calculateDrraAmount(5000000, 20).toLocaleString('en-IN')} (20%) by ${calculateDrraDueDate(2029)}. Deposit insurance omitted w.e.f. 15.08.2018.`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary: 'Member deposits logged cleanly with 20% DRRA (₹10L) and DPT-3 queued for 30 June 2028.',
        failSummary: 'Check member-only rule (100% cap), 20% DRRA calculation, omission of deposit insurance, or DPT-3 deadline.',
        crossRoleHandoff: '10 member deposits added to registers.deposits; DPT-3 queued for 30 June 2028.',
        applyMutations: ({ score }) => {
          const drraAmt = calculateDrraAmount(5000000, 20);
          const rec = buildRoleRecord(
            'ddc-3-4',
            'CM',
            score.passed
              ? '₹50L member deposits accepted (20% DRRA = ₹10L) & DPT-3 scheduled for 30 June 2028.'
              : 'Member deposits logged with missing_drra review flag.',
            score,
            'registers.deposits updated with 10 member entries (₹50L @ 9%, 20% DRRA).'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'ddc-3-4',
              action: 'Member Deposits Logged (10 Members · ₹50L @ 9% · 20% DRRA)',
              detail: `DRRA ₹${drraAmt.toLocaleString('en-IN')} (20% w.e.f. 15.08.2018); DPT-3 due 30 Jun 2028.`,
              patch: (curr) => ({
                registers: {
                  ...curr.registers,
                  deposits: [
                    ...(curr.registers.deposits ?? []).filter((d) => !d.id.startsWith('dep-m-')),
                    {
                      id: 'dep-m-batch',
                      depositor: '10 Existing Equity Shareholders (incl. CFO Cousin)',
                      isMember: true,
                      amount: 5000000,
                      interestRatePct: 9,
                      dateAccepted: '2028-01-10',
                      dueDate: '2030-01-10',
                      insured: false,
                      drraTransferAmount: score.passed ? drraAmt : 0,
                      drraTransferDate: score.passed ? '2029-04-30' : undefined,
                      status: 'active',
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'ddc-3-4'),
                  {
                    id: 'fil-d3-dpt3',
                    form: 'DPT-3',
                    purpose: 'Annual Return of Deposits (FY 2027-28)',
                    eventDate: '2028-03-31',
                    dueDate: '2028-06-30',
                    status: 'pending',
                    penalty: 0,
                    linkedAssignment: 'ddc-3-4',
                  },
                ],
                complianceFlags: !score.passed
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: `flag-34-drra-${Date.now()}`,
                        type: 'missing_drra',
                        severity: 'high',
                        source: 'CM',
                        title: 'Missing 20% DRRA Check on Member Deposits (₹10L)',
                        detail: 'Confirm 20% DRRA transfer (Sec. 73(2)(c) w.e.f. 15.08.2018) on ₹50L member deposits.',
                        overdueDays: 0,
                        linkedAssignment: 'ddc-3-4',
                        sourceAssignment: 'ddc-3-4',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Board Approval: ₹50L Member Deposits (CFO Cousin Included)',
        date: '2028-01-10',
        body: [
          'One of the 10 depositing members is my cousin (an existing shareholder holding 200 shares). Verify whether the deposit is permitted (member status + within ₹2.85 Cr 100% cap) and check whether the 9% interest rate is at arm’s length vs market bank rate (9%).',
          'Approve at arm’s length (9%) with RPT disclosure — reject any preferential 12% rate request.',
        ],
        keyTask:
          'Verify CFO cousin is an existing member, evaluate 9% vs 12% arm’s-length rate (RPT angle), draft BR approving deposits with OR & 20% DRRA (₹10L), and vote compliantly.',
      },
      investigate: {
        brief: 'Compare the member deposit rate against prevailing market deposit rate.',
        exhibits: [
          {
            id: 'ex-34-bm-1',
            title: 'Arm’s-Length Interest Rate Benchmark',
            category: 'Board Briefing',
            date: '2028-01-10',
            summary: 'Market rate 9% p.a. · CFO cousin requested 12% p.a. side letter.',
            highlightFlag: 'warning',
            body: [
              '1. CFO’s cousin is an existing member (permitted under Sec. 73(1); ₹50L within ₹2.85 Cr 100% cap).',
              '2. Prevailing market rate: 9% p.a. Accepting at 9% is arm’s length; paying 12% confers a preferential related-party benefit.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the active provisions governing member deposit eligibility and RPT scrutiny (avoid the omitted deposit-insurance decoy!).',
        requiredLawIds: ['d3-sec-73-1', 'd3-sec-73-2c', 'd2-sec-188'],
        selectableLawIds: ['d3-sec-73-1', 'd3-sec-73-2c', 'd3-sec-73-2h', 'd2-sec-188', 'd3-decoy-sec-185', 'd3-decoy-sec-69'],
        rationale:
          'Sec. 73(1) confirms member-only eligibility (100% cap); Sec. 73(2)(c) mandates 20% DRRA; Sec. 188 governs related-party benefit if interest exceeds arm’s length (12% vs 9%). Deposit insurance (Sec. 73(2)(d)/(h)) was omitted w.e.f. 15.08.2018.',
        sequencePrompt: 'Order the Board review of the member deposits:',
        sequenceSteps: [
          { id: 'bm34c', label: 'Approve ₹50L deposits at 9% arm’s-length rate & log RPT disclosure' },
          { id: 'bm34a', label: 'Confirm all depositors (incl. CFO cousin) are existing members & within 100% cap' },
          { id: 'bm34b', label: 'Benchmark rate (9% market vs 12% request) for related-party benefit' },
        ],
        correctSequenceOrder: ['bm34a', 'bm34b', 'bm34c'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Member Deposits & RPT Rate Cap',
        instructions:
          'Draft the Board Resolution approving ₹50L member deposits subject to OR and 20% DRRA (₹10L), strictly capping the CFO cousin’s deposit at the arm’s-length 9% rate (rejecting 12%).',
        placeholder:
          'RESOLVED THAT subject to Ordinary Resolution under Section 73 and 20% DRRA, ₹50L deposits from 10 members be approved strictly at 9% p.a. arm’s-length rate...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm34-or', label: 'Cites Sec. 73, OR & 20% DRRA (₹10L)', keywords: ['73', 'ordinary resolution', 'drra', '20%'], weight: 7, feedbackHint: 'Reference Sec. 73, OR, and 20% DRRA (₹10L).' },
          { id: 'bm34-rpt', label: 'Discloses CFO cousin RPT & approves strictly at 9% arm’s length', keywords: ['9%', 'cousin', 'arm', 'related party', 'rpt'], weight: 8, feedbackHint: 'Flag CFO cousin RPT and enforce 9% arm’s-length rate.' },
          { id: 'bm34-res', label: 'Rejects preferential 12% rate', keywords: ['12%', 'reject', 'not'], weight: 5, feedbackHint: 'Reject the 12% preferential rate.' },
        ],
        modelAnswer:
          'RESOLVED THAT subject to Ordinary Resolution under Section 73 and 20% DRRA compliance (₹10L by 30 April), the Board approves accepting ₹50L deposits from 10 existing members (within the ₹2.85 Cr 100% cap) strictly at 9% p.a. (arm’s length). The CFO’s cousin is flagged as a related party and the requested 12% preferential rate is rejected.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Member Deposit Rate & RPT',
        instructions: 'Vote on the interest rate terms for the CFO’s cousin’s deposit.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2028-01-10',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['9%', 'arm', 'member', '73', 'rpt'],
        decisionOptions: [
          {
            id: 'approve-9pct-rpt',
            label: 'Approve Member Deposits at 9% Arm’s-Length Rate (Flag RPT)',
            description: 'Accept member deposit at 9% matching market rate and reject 12% preferential benefit.',
            isCompliant: true,
            feedback: 'Balanced governance: verifies membership and removes preferential related-party leakage.',
          },
          {
            id: 'approve-12pct',
            label: 'Approve 12% Preferential Rate for CFO’s Cousin',
            description: 'Pay 300 bps above market without escalation.',
            isCompliant: false,
            feedback: 'Non-compliant: confers an unapproved related-party benefit above arm’s length.',
          },
        ],
        deadlineExplanation: 'Board approval precedes acceptance of member deposits.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary: 'Well-calibrated RPT oversight on the member deposit interest rate.',
        failSummary: 'Approving above-market interest to a related party breaches arm’s-length governance.',
        crossRoleHandoff: 'RPT register entry logged for CFO cousin deposit at 9% arm’s-length rate.',
        applyMutations: ({ score }) => {
          const rec = buildRoleRecord(
            'ddc-3-4',
            'BM',
            `Board approved member deposits at 9% arm’s length (${score.total}/100).`,
            score,
            'RPT entry recorded for CFO cousin deposit (9% arm’s length).'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'ddc-3-4',
              action: 'Board Member Deposit RPT Logged',
              detail: 'Approved ₹50L deposits at 9% arm’s length; 12% rejected.',
              patch: (curr) => ({
                registers: {
                  ...curr.registers,
                  rpts: [
                    ...curr.registers.rpts.filter((r) => r.id !== 'rpt-34-dep'),
                    {
                      id: 'rpt-34-dep',
                      label: 'Sec. 188 RPT — Member Deposit (CFO Cousin @ 9% Arm’s Length)',
                      date: '2028-01-10',
                      detail: 'Approved strictly at 9% market rate; 12% side-letter rejected.',
                      status: 'Current',
                    },
                  ],
                },
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 3.5 — PROHIBITED DEPOSITS & CONTRAVENTION (Sec 73/74/76A)
  // ==========================================================
  {
    id: 'ddc-3-5',
    department: 'Debentures, Deposits & Charges',
    code: '3.5',
    title: 'Prohibited Deposit Trap — Non-Member Supplier (₹30L)',
    subtitle: 'Sec. 73(1) trap, Rule 2 substance test, Sec. 74/76A penal exposure & refusal protocol',
    eventDate: '2028-02-05',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Process ₹30L "Deposit" from Supplier Kaveri Traders',
        date: '2028-02-05',
        body: [
          'One of our regular packaging suppliers, Kaveri Traders, is willing to park ₹30,00,000 with us for 18 months at 10% interest as a "friendly deposit" to help working capital.',
          'Check registers.members immediately, determine whether a private company may accept this deposit, draft a rejection letter + Board note explaining Sec. 73(1) / Sec. 76A exposure, and decide whether ANY deposit form should be filed.',
        ],
        keyTask:
          'Verify Kaveri Traders is NOT a member, refuse the prohibited deposit (do NOT file DPT-3/loan form for an illegal receipt), and draft the rejection letter + Board escalation note.',
      },
      investigate: {
        brief: 'Cross-check Kaveri Traders against registers.members and Rule 2 deposit exclusions.',
        exhibits: [
          {
            id: 'ex-35-cm-1',
            title: 'Supplier Offer & Member Register Check',
            category: 'Red-Flag Audit',
            date: '2028-02-05',
            summary: 'Kaveri Traders is NOT on Register of Members; cash loan disguised as deposit.',
            highlightFlag: 'critical',
            body: [
              '1. Register of Members check: Kaveri Traders does NOT hold any shares in Aarav Technologies Pvt. Ltd.',
              '2. Substance check (Rule 2(1)(c)): ₹30L cash advance repayable with 10% interest after 18 months is NOT a 365-day advance for goods — it is a "deposit" from a non-member.',
              '3. Exposure: Sec. 76A imposes minimum ₹1 Cr or 2× deposit (whichever lower), up to ₹10 Cr penalty; officer in default: imprisonment up to 7 years, OR fine ₹25L–₹2 Cr, OR both.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL provisions identifying why this ₹30L receipt is prohibited and its penal consequences.',
        requiredLawIds: ['d3-sec-73-1', 'd3-rule-2-dep', 'd3-sec-74', 'd3-sec-76a'],
        selectableLawIds: [
          'd3-sec-73-1',
          'd3-rule-2-dep',
          'd3-sec-74',
          'd3-sec-76a',
          'd3-decoy-sec-42',
          'd3-decoy-sec-185',
        ],
        rationale:
          'Sec. 73(1) restricts private companies to member deposits only (100% cap); Rule 2(1)(c) catches disguised non-member lending as a deposit; Sec. 74 & Sec. 76A impose repayment, fine, and imprisonment penalties.',
        sequencePrompt: 'Order the prohibited-deposit refusal workflow:',
        sequenceSteps: [
          { id: 'pr3', label: 'Issue written rejection letter & log zero prohibited receipts (do NOT accept/file)' },
          { id: 'pr1', label: 'Check Register of Members — confirm Kaveri Traders is NOT a member' },
          { id: 'pr2', label: 'Test Rule 2(1)(c) substance & escalate Sec. 73(1)/76A risk note to Board' },
        ],
        correctSequenceOrder: ['pr1', 'pr2', 'pr3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Rejection Letter (Kaveri Traders) & Board Escalation Note',
        instructions:
          'Draft (a) the polite statutory rejection letter to Kaveri Traders citing Sec. 73(1) and (b) a concise Board Note explaining why accepting ₹30L exposes the company and officers under Sec. 74 / Sec. 76A.',
        placeholder:
          'Dear Kaveri Traders, we regret we cannot accept ₹30L as a deposit under Section 73(1)... Board Note:...',
        suggestedMinWords: 50,
        criteria: [
          { id: 'c-35-rej', label: 'Refuses ₹30L deposit clearly (non-member)', keywords: ['refus', 'reject', 'cannot accept', 'not a member', 'non-member'], weight: 6, feedbackHint: 'Politely but unequivocally refuse the ₹30L deposit from the non-member.' },
          { id: 'c-35-73', label: 'Cites Sec. 73(1) & Rule 2 substance', keywords: ['73', 'rule 2', 'member'], weight: 6, feedbackHint: 'Cite Sec. 73(1) member-only restriction and Rule 2 deposit definition.' },
          { id: 'c-35-76a', label: 'Escalates Sec. 74 / Sec. 76A penalty & imprisonment risk', keywords: ['76a', '74', 'penalt', 'imprisonment', 'prosecution'], weight: 5, feedbackHint: 'Explain Sec. 74 / Sec. 76A penalty and imprisonment risk to the Board.' },
          { id: 'c-35-no', label: 'Confirms NO deposit form filed / no deposit accepted', keywords: ['no deposit', 'not file', 'do not file', 'unchanged'], weight: 3, feedbackHint: 'Confirm no deposit form is filed and money is refused.' },
        ],
        modelAnswer:
          'REJECTION LETTER: Dear Kaveri Traders, as a private company, Aarav Technologies Pvt. Ltd. is barred by Section 73(1) from accepting deposits from non-members. We must respectfully decline the ₹30L offer. BOARD NOTE: Under Rule 2(1)(c), calling it a friendly loan does not exclude it from "deposit". Accepting it triggers Sec. 74 / Sec. 76A penalties (company: min ₹1 Cr or twice deposit, whichever lower, up to ₹10 Cr; officer in default: imprisonment up to 7 years, or fine ₹25L–₹2 Cr, or both). No form is filed.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Compliance Action — Refuse or Accept ₹30L Offer',
        instructions: 'Confirm the proper compliance action on Kaveri Traders’ ₹30L offer (do NOT file any deposit form for a prohibited receipt).',
        eventLabel: 'Supplier Offer Date',
        eventDate: '2028-02-05',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['73', 'non-member', 'refus', '76a', 'prohibit'],
        decisionOptions: [
          {
            id: 'refuse-deposit',
            label: 'Refuse Deposit & Escalate Legal Note to Board (No Form Filed)',
            description: 'Decline ₹30L strictly; keep registers.deposits unchanged.',
            isCompliant: true,
            feedback: 'Spot-on judgment: refused the Sec. 73(1) trap cleanly with zero unlawful receipt.',
          },
          {
            id: 'accept-deposit',
            label: 'Accept ₹30L as Friendly Loan / Deposit & Log It',
            description: 'Record under deposits or disguise as a working-capital deposit.',
            isCompliant: false,
            feedback: 'Severe breach: triggers prohibited_deposit flag and Sec. 76A prosecution exposure!',
          },
        ],
        deadlineExplanation: 'No filing is permitted or due when a prohibited deposit is properly refused.',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary: 'Trap avoided! Refusing the non-member deposit saved the company and officers from Sec. 76A liability.',
        failSummary: 'CRITICAL: Accepting a non-member deposit violates Sec. 73(1) and triggers a prohibited_deposit flag.',
        crossRoleHandoff: 'registers.deposits unchanged (clean) if refused; prohibited_deposit flag raised if accepted.',
        applyMutations: ({ score, exec }) => {
          const accepted = exec.boardDecisionId === 'accept-deposit';
          const rec = buildRoleRecord(
            'ddc-3-5',
            'CM',
            accepted
              ? 'CRITICAL: Prohibited non-member deposit accidentally accepted.'
              : 'Correctly refused prohibited ₹30L non-member deposit from Kaveri Traders.',
            score,
            accepted ? 'ALERT: prohibited_deposit flag logged!' : 'Clean refusal — registers.deposits unchanged.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'ddc-3-5',
              action: accepted ? 'Prohibited Deposit Accepted (Sec. 73 Breach!)' : 'Prohibited Non-Member Deposit Refused',
              detail: accepted
                ? 'Kaveri Traders ₹30L accepted in breach of Sec. 73(1) — Sec. 76A risk!'
                : 'Refused ₹30L from non-member Kaveri Traders; no form filed.',
              patch: (curr) => ({
                registers: accepted
                  ? {
                      ...curr.registers,
                      deposits: [
                        ...(curr.registers.deposits ?? []),
                        {
                          id: `dep-proh-${Date.now()}`,
                          depositor: 'Kaveri Traders (NON-MEMBER SUPPLIER)',
                          isMember: false,
                          amount: 3000000,
                          interestRatePct: 10,
                          dateAccepted: '2028-02-05',
                          dueDate: '2029-08-05',
                          insured: false,
                          drraTransferAmount: 0,
                          status: 'prohibited',
                        },
                      ],
                    }
                  : curr.registers,
                complianceFlags: accepted
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: `flag-35-proh-${Date.now()}`,
                        type: 'prohibited_deposit',
                        severity: 'critical',
                        source: 'CM',
                        title: 'PROHIBITED DEPOSIT ACCEPTED — Kaveri Traders (₹30L)',
                        detail: 'Non-member deposit breaches Sec. 73(1) — immediate Sec. 74/76A exposure!',
                        overdueDays: 0,
                        linkedAssignment: 'ddc-3-5',
                        sourceAssignment: 'ddc-3-5',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Managing Promoter',
        subject: 'Board Decision: Kaveri Traders ₹30L Deposit Offer',
        date: '2028-02-05',
        body: [
          'Kaveri Traders (non-member supplier) offered ₹30L repayable with 10% interest in 18 months. Someone suggested simply calling it a "loan" to bypass Sec. 73.',
          'Refuse the deposit clearly, document why renaming it a "loan" fails the Rule 2 substance test, and note the ONLY compliant cure if Kaveri wants to invest later (separate share-allotment capital transaction FIRST).',
        ],
        keyTask:
          'Refuse the non-member deposit under Sec. 73(1), reject relabelling as a loan, draft the Board rejection resolution (noting fresh share-allotment path if desired later), and log the study red flag.',
      },
      investigate: {
        brief: 'Examine the relabelling suggestion against Rule 2(1)(c) and Sec. 76A.',
        exhibits: [
          {
            id: 'ex-35-bm-1',
            title: 'Legal Counsel Red-Flag Advisory',
            category: 'Board Briefing',
            date: '2028-02-05',
            summary: 'Relabelling a non-member deposit as a "loan" does not cure Sec. 73(1).',
            highlightFlag: 'critical',
            body: [
              '1. Substance over label: Rule 2(1)(c) defines "deposit" to include loans from non-exempt persons (suppliers outside 365-day trade advances).',
              '2. Compliant alternative: Allot equity shares FIRST via a fresh capital transaction (making Kaveri a member under Sec. 42/62), and only AFTER membership consider a separate member deposit.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the prohibition, definition, and penal sections governing this Board refusal.',
        requiredLawIds: ['d3-sec-73-1', 'd3-rule-2-dep', 'd3-sec-76a'],
        selectableLawIds: ['d3-sec-73-1', 'd3-rule-2-dep', 'd3-sec-76a', 'd3-decoy-sec-185', 'd3-decoy-sec-69'],
        rationale:
          'Sec. 73(1) prohibits non-member deposits; Rule 2(1)(c) defeats "loan" relabelling; Sec. 76A penalises both the company and officers in default.',
        sequencePrompt: 'Order the Board governance response:',
        sequenceSteps: [
          { id: 'bp35c', label: 'Record formal rejection resolution (& note separate share-allotment path if desired later)' },
          { id: 'bp35a', label: 'Reject relabelling as "loan" using Rule 2(1)(c) substance test' },
          { id: 'bp35b', label: 'Quantify Sec. 76A prosecution risk to officers in default' },
        ],
        correctSequenceOrder: ['bp35a', 'bp35b', 'bp35c'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Reject Non-Member Deposit',
        instructions:
          'Draft the Board Resolution rejecting Kaveri Traders’ ₹30L deposit, stating why calling it a "loan" violates Rule 2(1)(c) / Sec. 73(1), noting Sec. 76A risk, and identifying the separate share-allotment option if pursued later.',
        placeholder:
          'RESOLVED THAT the proposed ₹30,00,000 deposit/loan from non-member supplier Kaveri Traders be rejected under Section 73(1)...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm35-rej', label: 'Rejects ₹30L deposit from Kaveri Traders', keywords: ['reject', 'refus', 'kaveri', '30'], weight: 6, feedbackHint: 'Explicitly reject the ₹30L deposit from Kaveri Traders.' },
          { id: 'bm35-sub', label: 'Notes Rule 2 substance over "loan" label & Sec. 73(1)', keywords: ['73', 'rule 2', 'loan', 'substance', 'non-member'], weight: 7, feedbackHint: 'Explain why calling it a "loan" fails under Rule 2(1)(c).' },
          { id: 'bm35-alt', label: 'Notes Sec. 76A risk & separate share-allotment cure path', keywords: ['76a', 'share', 'member', 'fresh', 'separate'], weight: 7, feedbackHint: 'Cite Sec. 76A risk and separate share-allotment path before any deposit.' },
        ],
        modelAnswer:
          'RESOLVED THAT the Board hereby rejects the ₹30,00,000 offer from non-member supplier Kaveri Traders pursuant to Sec. 73(1). Calling it a "loan" does not cure prohibition under Rule 2(1)(c), and acceptance exposes directors/officers to Sec. 76A prosecution. Any future engagement requires a separate share-allotment capital transaction first to admit Kaveri as a member.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Prohibited Supplier Deposit',
        instructions: 'Vote on Kaveri Traders’ ₹30L offer.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2028-02-05',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['73', 'reject', 'rule 2', '76a', 'member'],
        decisionOptions: [
          {
            id: 'reject-kaveri',
            label: 'Reject Deposit Formally (Log Fresh Share-Allotment Path Only as Separate Option)',
            description: 'Keep registers.deposits clean and protect directors from Sec. 76A liability.',
            isCompliant: true,
            feedback: 'Exemplary governance: refused the Sec. 73(1) trap cleanly.',
          },
          {
            id: 'relabel-as-loan',
            label: 'Accept & Relabel as "Friendly Working-Capital Loan"',
            description: 'Call it a loan in the books to avoid Sec. 73.',
            isCompliant: false,
            feedback: 'Severe breach: Rule 2(1)(c) looks through labels and triggers Sec. 76A prosecution!',
          },
        ],
        deadlineExplanation: 'No filing arises when a prohibited deposit is rejected.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary: 'Strong board backbone. Rejected a disguised non-member deposit despite working-capital temptation.',
        failSummary: 'Relabelling a non-member deposit as a loan exposes officers to Sec. 76A liability.',
        crossRoleHandoff: 'Board rejection logged; study red-flag note added to complianceFlags.',
        applyMutations: ({ score, doc, exec }) => {
          const accepted = exec.boardDecisionId === 'relabel-as-loan';
          const rec = buildRoleRecord(
            'ddc-3-5',
            'BM',
            accepted
              ? 'Board erroneously relabelled non-member deposit as loan!'
              : 'Board formally rejected Kaveri Traders non-member deposit.',
            score,
            'Board logged Sec. 73(1)/76A study flag; deposits register remains clean if rejected.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'ddc-3-5',
              action: accepted ? 'Board Relabelled Prohibited Deposit' : 'Board Rejected Prohibited Deposit',
              detail: 'Kaveri Traders ₹30L — Sec. 73(1)/76A governance trap recorded.',
              patch: (curr) => ({
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-proh-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2028-02-05',
                    agenda: ['Kaveri Traders ₹30L deposit offer (Sec. 73(1) trap)'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-proh-${Date.now()}`,
                        title: 'Rejection of Non-Member Deposit (Kaveri Traders)',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: accepted ? 'Rejected' : 'Approved',
                        passedDate: '2028-02-05',
                        proposedByRole: 'BM',
                        notes: exec.justificationText,
                      },
                    ],
                  },
                ],
                complianceFlags: [
                  ...curr.complianceFlags,
                  {
                    id: `flag-35-study-${Date.now()}`,
                    type: 'prohibited_deposit',
                    severity: accepted ? 'critical' : 'low',
                    source: 'BM',
                    title: accepted
                      ? 'CRITICAL: Relabelled Non-Member Deposit (Sec. 76A)'
                      : 'Audit Study Note — Sec. 73(1) Trap Avoided (Kaveri Traders)',
                    detail: accepted
                      ? 'Relabelling as a loan does not bypass Rule 2(1)(c) or Sec. 76A.'
                      : 'Board properly rejected ₹30L non-member deposit; registers.deposits remains clean.',
                    overdueDays: 0,
                    linkedAssignment: 'ddc-3-5',
                    sourceAssignment: 'ddc-3-5',
                    resolved: !accepted,
                    createdAt: new Date().toISOString(),
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },
];
