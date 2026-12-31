import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  LedgerMutation,
  RoleRecord,
} from '../../types/corp/companyLedger';
import { addDaysIso } from '../../components/corp-engine/DeadlineEngine';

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
  return [...existing.filter((r) => !(r.assignmentId === record.assignmentId && r.role === record.role)), record];
}

function getOtherRoleRecord(ledger: CompanyLedger, assignmentId: string, currentRole: 'CM' | 'BM') {
  const other = currentRole === 'CM' ? 'BM' : 'CM';
  return ledger.roleHistory.find((r) => r.assignmentId === assignmentId && r.role === other);
}

/**
 * Prompt 5.3 — Dividend, Accounts & Audit, Directors (3 areas × 2 roles = 6 paths)
 */
export const DEPARTMENT_4_ASSIGNMENTS: CorpAssignmentDefinition[] = [
  // 4.1 DIVIDEND (Sec. 123–127)
  {
    id: 'd4-a1-dividend',
    department: 'Dividend, Accounts & Directors',
    code: '4.1',
    title: 'Dividend Declaration, Revaluation Trap & Unpaid Account',
    subtitle: 'Sec. 123(1)/(4), Sec. 124 (UBA & IEPF) & Sec. 127 (30-day payout penalty)',
    eventDate: '2028-09-20',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Ring-fence eligible profits and stop illegal payouts',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Final Dividend Declaration — Separate Bank Deposit & Unpaid Dividend Compliance',
        date: '2028-09-20',
        body: [
          'At the AGM on 20 September 2028, members approved a 12% final dividend. Management asked whether a ₹40 L land revaluation surplus may supplement distributable profits and requested the exact post-AGM bank-deposit and unpaid-dividend timeline.',
          'Draft a compliant operative compliance clause excluding revaluation reserves, confirming the 5-day separate bank deposit, 30-day payment window, and 7-day Unpaid Dividend Account transfer u/s 124.',
        ],
        keyTask: 'Exclude revaluation reserves, sequence Sec. 123–124 steps, draft operative dividend clause, and verify the 30-day payment window.',
      },
      investigate: {
        brief: 'Inspect the profit appropriation schedule and revaluation reserve extract.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'd4-a1-dividend', 'CM');
          return `Free reserves: ₹${ledger.capital.reserves.toLocaleString('en-IN')}; Revaluation reserve: ₹${(ledger.capital.revaluationReserve ?? 0).toLocaleString('en-IN')}.${other ? ` BM note: ${other.crossRoleNote ?? other.summary}` : ''}`;
        },
        exhibits: [
          {
            id: 'ex-d41-cm-1',
            title: 'Distributable Profits & Reserve Statement (FY 2027–28)',
            category: 'Financial Statement Extract',
            date: '2028-09-20',
            summary: 'Current-year PAT ₹62 L; free reserves ₹48 L; revaluation reserve ₹40 L (ineligible).',
            highlightFlag: 'warning',
            body: [
              'Proposed final dividend payout totals ₹36 L (12% on ₹3 Cr paid-up equity share capital).',
              'Note: Revaluation reserve of ₹40 L reflects unrealised upward appraisal of land and CANNOT be used for dividend declaration under Sec. 123(1).',
            ],
          },
        ],
        criticalQuestion: {
          question: 'Which reserve source is strictly barred from funding a dividend under Sec. 123(1)?',
          options: [
            { id: 'cq-d41-a', label: 'Current-year profits after providing depreciation under Schedule II.', isBest: false, feedback: 'Eligible primary source u/s 123(1)(a).' },
            { id: 'cq-d41-b', label: 'Revaluation reserve / unrealised gains arising from upward asset appraisal.', isBest: true, feedback: 'Correct — Sec. 123(1) expressly prohibits paying dividend out of unrealised/revaluation reserves.' },
            { id: 'cq-d41-c', label: 'Undistributed accumulated profits of previous financial years.', isBest: false, feedback: 'Eligible subject to Rule 3 if drawing from reserves.' },
          ],
        },
      },
      law: {
        prompt: 'Select all statutory provisions governing dividend sources, deposit/payout deadlines, and unpaid dividend transfer.',
        requiredLawIds: ['d4-sec-123-1', 'd4-sec-123-4', 'd4-sec-124'],
        selectableLawIds: ['d4-sec-123-1', 'd4-sec-123-4', 'd4-sec-124', 'd4-decoy-sec-128-3yr'],
        rationale: 'Sec. 123(1) excludes revaluation reserves; Sec. 123(4) & 127 set 5-day bank deposit and 30-day payout; Sec. 124 transfers unpaid amounts within 7 days after 30 days (and IEPF after 7 years).',
        sequencePrompt: 'Order the statutory dividend compliance timeline from declaration to IEPF.',
        sequenceSteps: [
          { id: 's1', label: 'Verify eligible profits excluding revaluation reserve (Sec. 123(1))' },
          { id: 's2', label: 'Deposit full dividend into separate scheduled bank account within 5 days (Sec. 123(4))' },
          { id: 's3', label: 'Pay declared dividend / post warrants within 30 days (Sec. 127)' },
          { id: 's4', label: 'Transfer unpaid balance to Unpaid Dividend Account within 7 days (Sec. 124(1))' },
        ],
        correctSequenceOrder: ['s1', 's2', 's3', 's4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Dividend Declaration & Payout Compliance Resolution',
        instructions: 'Write complete operative statutory clauses (not bare keyword lists). Cover eligible profits, revaluation reserve exclusion, 5-day separate bank deposit, 30-day payment window, and 7-day Unpaid Dividend Account transfer.',
        placeholder: 'RESOLVED THAT pursuant to Section 123 of the Companies Act, 2013...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'Eligible profit source & revaluation exclusion (Sec. 123(1))', keywords: ['revaluation', '123', 'profit'], weight: 5, feedbackHint: 'Exclude revaluation reserve and cite Sec. 123(1).' },
          { id: 'c2', label: 'Separate bank account deposit within 5 days', keywords: ['5 day', 'separate', 'bank account'], weight: 5, feedbackHint: 'State deposit within 5 days into a separate scheduled bank account.' },
          { id: 'c3', label: '30-day payout / Sec. 127 penalty', keywords: ['30 day', '127', 'pay'], weight: 5, feedbackHint: 'Confirm payout within 30 days to avoid 18% interest u/s 127.' },
          { id: 'c4', label: 'Unpaid Dividend Account & IEPF (Sec. 124)', keywords: ['unpaid', '124', 'iepf'], weight: 5, feedbackHint: 'Reference transfer to Unpaid Dividend Account within 7 days and IEPF after 7 years.' },
        ],
        modelAnswer: 'RESOLVED THAT pursuant to Section 123(1) of the Companies Act, 2013, the final dividend of ₹36,00,000 shall be paid strictly out of current-year distributable profits after depreciation, excluding any revaluation reserve. Pursuant to Section 123(4), the entire amount shall be deposited in a separate scheduled bank account within 5 days of declaration. Payment shall be dispatched within 30 days under Section 127 to prevent 18% p.a. interest, and any remaining balance shall be transferred to the Unpaid Dividend Account within 7 days thereafter under Section 124, with amounts unclaimed for 7 years transferred to IEPF.',
      },
      execute: {
        mode: 'filing',
        title: 'Confirm Statutory Dividend Payout Deadline & IEPF Form',
        instructions: 'Select Form IEPF-5 (applicable to claimant refunds from IEPF) and calculate the 30-day dividend payment deadline from the AGM date (20 September 2028).',
        eventLabel: 'AGM Dividend Declaration Date',
        eventDate: '2028-09-20',
        formOptions: [
          { code: 'IEPF-5', label: 'IEPF-5 — Unclaimed Dividend / IEPF Reference Tracker' },
          { code: 'CHG-1', label: 'CHG-1 — Registration of Charge (Trap)', isTrap: true, trapReason: 'CHG-1 is strictly for charges, not dividend.' },
        ],
        expectedForms: ['IEPF-5'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Sec. 127 requires dividend payment within 30 days of declaration (20 October 2028).',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Lead Compliance Partner',
        passSummary: 'Dividend source ring-fencing, 5-day bank deposit, 30-day payout, and Sec. 124 unpaid-account timeline locked cleanly.',
        failSummary: 'Dividend compliance gaps remain — check revaluation reserve exclusion and Sec. 123(4)/127 deadlines.',
        crossRoleHandoff: 'CM verified distributable profits and recorded the 30-day dividend payout timeline on the ledger.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d4-a1-dividend', 'CM', `Dividend compliance reviewed (${score.total}/100).`, score, 'Sec. 123/124/127 verified.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd4-a1-dividend',
            action: 'Dividend Declaration Logged',
            detail: 'Verified distributable profits (revaluation reserve excluded) and 30-day Sec. 127 payout tracker.',
            patch: (cur) => ({
              financials: { ...cur.financials, dividend: { proposedRatePct: 12, declared: score.passed } },
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d41-iepf'),
                {
                  id: 'fl-d41-iepf',
                  form: 'IEPF-5',
                  purpose: 'Dividend payout & unpaid dividend compliance tracker (Sec. 123–124)',
                  eventDate: '2028-09-20',
                  dueDate: addDaysIso('2028-09-20', 30),
                  status: score.passed ? 'filed' : 'pending',
                  penalty: score.passed ? 0 : 18000,
                  linkedAssignment: 'd4-a1-dividend',
                },
              ],
              roleHistory: upsertRoleHistory(cur.roleHistory, rec),
            }),
          }];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Protect directors from personal Sec. 127 criminal/interest exposure',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman of the Board',
        subject: 'Board Decision: Interim Dividend Pressure & Liquidity Check',
        date: '2028-09-20',
        body: [
          'A promoter proposes raising dividend above the AGM-recommended rate using revaluation surplus and delaying payment to conserve working capital for 60 days.',
          'Draft a clear Board dissent/approval minute and choose the compliant governance decision.',
        ],
        keyTask: 'Reject revaluation-backed dividend and 60-day payout deferral; protect Board from Sec. 127 exposure.',
      },
      investigate: {
        brief: 'Evaluate cash availability against the proposed dividend obligation.',
        exhibits: [
          {
            id: 'ex-d41-bm-1',
            title: 'Board Cash Flow & Dividend Proposal Note',
            category: 'Board Agenda Paper',
            date: '2028-09-20',
            summary: 'Free cash covers ₹36 L dividend; promoter wants ₹50 L payout paid in 60 days.',
            highlightFlag: 'critical',
            body: [
              'Paying dividend after 30 days triggers Sec. 127: directors knowingly party to default face imprisonment up to 2 years, fine ≥ ₹1,000/day, and company pays 18% p.a. simple interest.',
              'Shareholders cannot force a higher final dividend than recommended by the Board.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Identify the statutory sections barring excess/revaluation dividend and delayed payouts.',
        requiredLawIds: ['d4-sec-123-1', 'd4-sec-123-4'],
        selectableLawIds: ['d4-sec-123-1', 'd4-sec-123-4', 'd4-sec-124', 'd4-decoy-sec-128-3yr'],
        rationale: 'Sec. 123(1) restricts distributable sources and Sec. 123(4)/127 enforce 5-day bank deposit and 30-day payment.',
        sequencePrompt: 'Sequence the Board’s fiduciary check on dividend.',
        sequenceSteps: [
          { id: 'b1', label: 'Reject revaluation reserve as a dividend source' },
          { id: 'b2', label: 'Confirm free cash flow covers the full 5-day separate deposit' },
          { id: 'b3', label: 'Approve payout strictly within 30 days to avoid Sec. 127 default' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Governance Minute on Dividend Ceiling & Timely Payout',
        instructions: 'Draft complete Board minute clauses declining the revaluation-funded ₹50 L payout and enforcing the 30-day Sec. 127 window.',
        placeholder: 'The Board noted that pursuant to Section 123...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Reject revaluation reserve (Sec. 123)', keywords: ['revaluation', '123', 'reject'], weight: 7, feedbackHint: 'Reject using revaluation reserve u/s 123(1).' },
          { id: 'c2', label: 'Enforce 5-day deposit & 30-day payment', keywords: ['5 day', '30 day', 'separate'], weight: 7, feedbackHint: 'Mandate 5-day separate bank deposit and 30-day payout.' },
          { id: 'c3', label: 'Warn on Sec. 127 director liability & 18% interest', keywords: ['127', '18%', 'liability'], weight: 6, feedbackHint: 'Cite Sec. 127 18% interest and personal director exposure.' },
        ],
        modelAnswer: 'The Board resolved to reject the proposal to fund an enhanced dividend from revaluation reserves under Section 123(1) of the Companies Act, 2013. The Board further instructed management to deposit the approved dividend in a separate scheduled bank account within 5 days and ensure full payment within 30 days, noting that any delay triggers 18% p.a. simple interest and personal director liability under Section 127.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Dividend Proposal',
        instructions: 'Choose the legally compliant Board resolution.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2028-09-20',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d41-ok', label: 'Approve ₹36 L out of eligible profits only; enforce 5-day deposit & 30-day payout', description: 'Excludes revaluation reserve and eliminates Sec. 127 default risk.', isCompliant: true, feedback: 'Compliant — protects both the company and directors.' },
          { id: 'bd-d41-bad', label: 'Use ₹40 L revaluation reserve and defer payout by 60 days', description: 'Violates Sec. 123(1) and triggers Sec. 127 liability.', isCompliant: false, feedback: 'Non-compliant — unlawful source and delayed payment.' },
        ],
        deadlineExplanation: 'No ROC filing due immediately for dividend declaration; payout deadline is 30 days u/s 127.',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Board Governance Advisor',
        passSummary: 'Board blocked unlawful revaluation dividend and protected directors from Sec. 127 liability.',
        failSummary: 'Board exposed directors to Sec. 127 penal and interest liability.',
        crossRoleHandoff: 'BM capped dividend to eligible profits and mandated timely 30-day payout.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d4-a1-dividend', 'BM', `Board dividend governance vote (${score.total}/100).`, score, 'Revaluation reserve blocked; Sec. 127 respected.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd4-a1-dividend',
            action: 'Board Dividend Decision Recorded',
            detail: score.passed ? 'Blocked revaluation-backed payout and mandated 30-day payment.' : 'Defective dividend decision flagged.',
            patch: (cur) => ({
              roleHistory: upsertRoleHistory(cur.roleHistory, rec),
              complianceFlags: score.passed
                ? cur.complianceFlags
                : [
                    ...cur.complianceFlags,
                    {
                      id: `fl-d41-bm-${Date.now()}`,
                      severity: 'high',
                      source: 'BM',
                      title: 'Sec. 123/127 Dividend Compliance Risk',
                      detail: 'Board approved non-compliant dividend source or payout deferral.',
                      overdueDays: 0,
                      linkedAssignment: 'd4-a1-dividend',
                      resolved: false,
                      createdAt: new Date().toISOString(),
                    },
                  ],
            }),
          }];
        },
      },
    },
  },

  // 4.2 ACCOUNTS & AUDIT (Sec. 128–148)
  {
    id: 'd4-a2-accounts-audit',
    department: 'Dividend, Accounts & Directors',
    code: '4.2',
    title: 'Annual Financial Statements, AOC-4 & Auditor ADT-1/ADT-3',
    subtitle: 'Sec. 137(1) 30-day AOC-4, Sec. 139(1) 15-day ADT-1 & Sec. 140(2) 30-day ADT-3',
    eventDate: '2028-09-28',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Close AGM filings cleanly with zero late-fee exposure',
      instruction: {
        fromName: 'Meera Nair',
        fromTitle: 'Company Secretary',
        subject: 'Post-AGM Accounts & Statutory Auditor Filing Pack',
        date: '2028-09-28',
        body: [
          'The AGM on 28 September 2028 adopted audited financial statements and appointed new statutory auditors after the prior auditor resigned.',
          'Draft the operative filing-compliance clause covering AOC-4 (30 days), ADT-1 (15 days), ADT-3 (30 days by resigning auditor), and the 8-year books retention mandate u/s 128(5).',
        ],
        keyTask: 'Select Sec. 137/139/140 provisions, sequence filings, draft operative clause, and file AOC-4 within 30 days.',
      },
      investigate: {
        brief: 'Review the AGM conclusion note and auditor resignation letter.',
        exhibits: [
          {
            id: 'ex-d42-cm-1',
            title: 'AGM Adoption & Auditor Change Extract',
            category: 'Statutory Register Note',
            date: '2028-09-28',
            summary: 'FS adopted 28 Sep 2028; outgoing auditor resigned 10 Sep 2028; new firm appointed 28 Sep 2028.',
            highlightFlag: 'info',
            body: [
              'Books of account must be preserved for 8 immediately preceding financial years (Sec. 128(5)) — not 3 years.',
              'ADT-1 due within 15 days (13 Oct 2028); AOC-4 due within 30 days (28 Oct 2028); outgoing auditor must file ADT-3 within 30 days of resignation.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select all applicable statutory rules for AOC-4, ADT-1, and ADT-3 filings.',
        requiredLawIds: ['d4-sec-137', 'd4-sec-139-1', 'd4-sec-140-2'],
        selectableLawIds: ['d4-sec-137', 'd4-sec-139-1', 'd4-sec-140-2', 'd4-decoy-sec-128-3yr'],
        rationale: 'Sec. 137(1) governs AOC-4 (30d), Sec. 139(1) governs ADT-1 (15d; no annual ratification post-2017 Amendment), and Sec. 140(2) governs ADT-3 (30d).',
        sequencePrompt: 'Order the accounts and auditor change filings chronologically.',
        sequenceSteps: [
          { id: 'a1', label: 'Outgoing auditor files Form ADT-3 within 30 days of resignation (Sec. 140(2))' },
          { id: 'a2', label: 'Company files Form ADT-1 for new auditor within 15 days of AGM (Sec. 139(1))' },
          { id: 'a3', label: 'Company files adopted FS in Form AOC-4 within 30 days of AGM (Sec. 137(1))' },
        ],
        correctSequenceOrder: ['a1', 'a2', 'a3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Post-AGM Accounts & Auditor Filing Compliance Clause',
        instructions: 'Write complete statutory clauses covering AOC-4, ADT-1, ADT-3, and 8-year books retention.',
        placeholder: 'RESOLVED THAT pursuant to Sections 137, 139, and 140...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'AOC-4 within 30 days (Sec. 137)', keywords: ['aoc-4', '30 day', '137'], weight: 5, feedbackHint: 'Include Form AOC-4 within 30 days of AGM u/s 137.' },
          { id: 'c2', label: 'ADT-1 within 15 days (Sec. 139)', keywords: ['adt-1', '15 day', '139'], weight: 5, feedbackHint: 'Include Form ADT-1 within 15 days of appointment u/s 139.' },
          { id: 'c3', label: 'ADT-3 within 30 days (Sec. 140(2))', keywords: ['adt-3', 'resign', '140'], weight: 5, feedbackHint: 'Note outgoing auditor ADT-3 within 30 days u/s 140(2).' },
          { id: 'c4', label: '8-year books preservation (Sec. 128(5))', keywords: ['8', 'eight', '128', 'books'], weight: 5, feedbackHint: 'Confirm 8-year preservation of books u/s 128(5).' },
        ],
        modelAnswer: 'RESOLVED THAT pursuant to Section 137(1) of the Companies Act, 2013, the company shall file the adopted financial statements in Form AOC-4 within 30 days of the AGM. Under Section 139(1), Form ADT-1 for the appointed statutory auditor shall be filed within 15 days of the AGM, while confirming that the resigning auditor files Form ADT-3 within 30 days under Section 140(2). All books of account shall be preserved for at least 8 financial years under Section 128(5).',
      },
      execute: {
        mode: 'filing',
        title: 'File Post-AGM Form AOC-4 & ADT-1',
        instructions: 'Select AOC-4 and ADT-1 and enter the 30-day AOC-4 statutory due date from 28 September 2028.',
        eventLabel: 'AGM Date',
        eventDate: '2028-09-28',
        formOptions: [
          { code: 'AOC-4', label: 'AOC-4 — Financial Statements (30 days from AGM)' },
          { code: 'ADT-1', label: 'ADT-1 — Appointment of Auditor (15 days from AGM)' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration (Trap)', isTrap: true, trapReason: 'Not an accounts/audit filing.' },
        ],
        expectedForms: ['AOC-4', 'ADT-1'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Form AOC-4 is due within 30 days of the AGM (28 October 2028); ADT-1 is due within 15 days.',
      },
      review: {
        mentorName: 'Engagement Partner Harish Menon',
        mentorTitle: 'Statutory Audit Advisor',
        passSummary: 'AOC-4, ADT-1, ADT-3 tracking, and 8-year retention mandate recorded accurately.',
        failSummary: 'Missed key filing form or deadline under Sec. 137/139/140.',
        crossRoleHandoff: 'CM filed AOC-4 and ADT-1 and verified outgoing auditor ADT-3 tracking.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d4-a2-accounts-audit', 'CM', `Accounts & audit filings processed (${score.total}/100).`, score, 'AOC-4 & ADT-1 logged.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd4-a2-accounts-audit',
            action: 'AOC-4 & ADT-1 Recorded',
            detail: 'Logged post-AGM financial statement and auditor appointment filings on ledger.',
            patch: (cur) => ({
              financials: {
                ...cur.financials,
                auditor: { ...cur.financials.auditor, appointmentStatus: score.passed ? 'Appointed' : 'Vacant' },
              },
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d42-aoc4' && f.id !== 'fl-d42-adt1'),
                { id: 'fl-d42-aoc4', form: 'AOC-4', purpose: 'Annual Financial Statements (Sec. 137)', eventDate: '2028-09-28', dueDate: addDaysIso('2028-09-28', 30), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd4-a2-accounts-audit' },
                { id: 'fl-d42-adt1', form: 'ADT-1', purpose: 'Auditor Appointment (Sec. 139(1))', eventDate: '2028-09-28', dueDate: addDaysIso('2028-09-28', 15), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd4-a2-accounts-audit' },
              ],
              roleHistory: upsertRoleHistory(cur.roleHistory, rec),
            }),
          }];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Ensure audit independence and reject shortcuts on books preservation',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman',
        subject: 'Board Review: Purging Old Vouchers & Skipping ADT-3 Follow-Up',
        date: '2028-09-28',
        body: [
          'Management proposes deleting accounting records older than 3 years to save cloud storage and ignoring whether the resigning auditor filed ADT-3.',
          'Draft a firm Board directive and select the compliant governance decision.',
        ],
        keyTask: 'Enforce 8-year books retention u/s 128(5) and verify Sec. 140(2) ADT-3 resignation filing.',
      },
      investigate: {
        brief: 'Inspect the storage cost-cutting memo and outgoing auditor note.',
        exhibits: [
          {
            id: 'ex-d42-bm-1',
            title: 'IT Retention & Auditor Handover Memo',
            category: 'Board Note',
            date: '2028-09-28',
            summary: 'Proposal to purge FY22–FY24 ledgers violates Sec. 128(5) 8-year preservation mandate.',
            highlightFlag: 'warning',
            body: ['Deleting books before 8 financial years exposes officers in default to fines up to ₹5 L u/s 128(6).'],
          },
        ],
      },
      law: {
        prompt: 'Select the statutes covering AOC-4 adoption and ADT-3 resignation reporting.',
        requiredLawIds: ['d4-sec-137', 'd4-sec-140-2'],
        selectableLawIds: ['d4-sec-137', 'd4-sec-139-1', 'd4-sec-140-2', 'd4-decoy-sec-128-3yr'],
        rationale: 'Sec. 137 requires filing adopted FS in AOC-4 and Sec. 140(2) mandates ADT-3 upon auditor resignation.',
        sequencePrompt: 'Order the Board’s audit governance checks.',
        sequenceSteps: [
          { id: 'b1', label: 'Reject 3-year ledger deletion; enforce 8-FY retention (Sec. 128(5))' },
          { id: 'b2', label: 'Confirm outgoing auditor filed Form ADT-3 stating resignation reasons' },
          { id: 'b3', label: 'Monitor AOC-4 & ADT-1 submission deadlines post-AGM' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Directive on Records Retention & Auditor Resignation',
        instructions: 'Write complete operative clauses blocking 3-year deletion and tracking ADT-3 / AOC-4.',
        placeholder: 'The Board hereby directs management to preserve...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Preserve books for 8 financial years (Sec. 128(5))', keywords: ['8', 'eight', 'books', '128'], weight: 7, feedbackHint: 'Mandate 8 financial years preservation u/s 128(5).' },
          { id: 'c2', label: 'Obtain ADT-3 confirmation (Sec. 140(2))', keywords: ['adt-3', 'resign', '140'], weight: 7, feedbackHint: 'Verify outgoing auditor Form ADT-3 filing.' },
          { id: 'c3', label: 'Monitor AOC-4 & ADT-1 filing', keywords: ['aoc-4', 'adt-1', '30 day'], weight: 6, feedbackHint: 'Track post-AGM AOC-4 & ADT-1 deadlines.' },
        ],
        modelAnswer: 'The Board hereby directs management to preserve all books of account and vouchers for at least 8 immediately preceding financial years under Section 128(5) of the Companies Act, 2013, and strictly prohibits 3-year deletion. Management shall obtain confirmation that the resigning auditor filed Form ADT-3 within 30 days under Section 140(2), and ensure Form ADT-1 and Form AOC-4 are filed within statutory timelines.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Records Retention & Audit Filing',
        instructions: 'Pick the legally compliant action.',
        eventLabel: 'Board Date',
        eventDate: '2028-09-28',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d42-ok', label: 'Mandate 8-FY preservation and track ADT-3, ADT-1 & AOC-4', description: 'Complies fully with Sec. 128(5), 137, 139, and 140(2).', isCompliant: true, feedback: 'Compliant Board oversight.' },
          { id: 'bd-d42-bad', label: 'Approve 3-year purge to save storage cost', description: 'Violates Sec. 128(5).', isCompliant: false, feedback: 'Non-compliant — unlawful destruction of books.' },
        ],
        deadlineExplanation: 'Board directive takes immediate effect.',
      },
      review: {
        mentorName: 'Engagement Partner Harish Menon',
        mentorTitle: 'Board Audit Committee Advisor',
        passSummary: 'Board enforced 8-year records retention and full auditor handover compliance.',
        failSummary: 'Board allowed non-compliant deletion or ignored ADT-3 tracking.',
        crossRoleHandoff: 'BM blocked 3-year record purge and requested ADT-3 confirmation.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d4-a2-accounts-audit', 'BM', `Board audit oversight recorded (${score.total}/100).`, score, '8-FY retention enforced.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd4-a2-accounts-audit',
            action: 'Board Records Retention Directive',
            detail: 'Directed 8-FY books retention (Sec. 128(5)) and ADT-3/AOC-4 oversight.',
            patch: (cur) => ({ roleHistory: upsertRoleHistory(cur.roleHistory, rec) }),
          }];
        },
      },
    },
  },

  // 4.3 DIRECTORS (Sec. 149–172)
  {
    id: 'd4-a3-directors',
    department: 'Dividend, Accounts & Directors',
    code: '4.3',
    title: 'Director Disqualification (Sec. 164(2)), Duties & Resignation',
    subtitle: 'Sec. 164(2) DIR-8 check, Sec. 166 fiduciary duties & Sec. 168 DIR-12/DIR-11',
    eventDate: '2028-10-10',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Screen board appointments before a disqualified director taints filings',
      instruction: {
        fromName: 'Ananya Desai',
        fromTitle: 'Managing Director',
        subject: 'Director Resignation & Candidate Disqualification Screening',
        date: '2028-10-10',
        body: [
          'Director K. Malhotra resigned effective 10 October 2028, and a replacement candidate sits on a company that defaulted on AOC-4 & MGT-7 for 3 consecutive financial years.',
          'Draft an operative compliance note enforcing Sec. 164(2) DIR-8 disqualification screening, Sec. 166 duties, and 30-day DIR-12 filing on resignation.',
        ],
        keyTask: 'Apply Sec. 164(2), 166 & 168; draft screening clause; and file DIR-12 within 30 days.',
      },
      investigate: {
        brief: 'Inspect candidate DIR-8 history and resignation notice.',
        exhibits: [
          {
            id: 'ex-d43-cm-1',
            title: 'Candidate Directorship & Resignation File',
            category: 'Board Registry Extract',
            date: '2028-10-10',
            summary: 'Candidate’s other company failed to file FS/AR for FY25, FY26, FY27 (3 consecutive FYs).',
            highlightFlag: 'critical',
            body: [
              'Under Sec. 164(2)(a), any director of a defaulting company is disqualified from re-appointment or appointment in any other company for 5 years.',
              'Company must file Form DIR-12 within 30 days of receiving resignation notice (Sec. 168(1)).',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select all applicable statutory sections for disqualification, duties, and resignation.',
        requiredLawIds: ['d4-sec-164-2', 'd4-sec-166', 'd4-sec-168'],
        selectableLawIds: ['d4-sec-164-2', 'd4-sec-166', 'd4-sec-168', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 164(2) imposes 5-year disqualification; Sec. 166 codifies fiduciary duties; Sec. 168 governs DIR-12/DIR-11 resignation filing.',
        sequencePrompt: 'Order the director resignation and screening workflow.',
        sequenceSteps: [
          { id: 'd1', label: 'Take note of signed resignation letter received on 10 Oct 2028' },
          { id: 'd2', label: 'File Form DIR-12 with ROC within 30 days (Sec. 168(1))' },
          { id: 'd3', label: 'Screen replacement candidate via Form DIR-8 for Sec. 164(2) default' },
        ],
        correctSequenceOrder: ['d1', 'd2', 'd3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Director Resignation & Sec. 164(2) Screening Clause',
        instructions: 'Write complete operative statutory clauses rejecting the disqualified candidate and authorizing DIR-12 filing.',
        placeholder: 'RESOLVED THAT pursuant to Sections 164(2), 166, and 168...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'Sec. 164(2) 5-year disqualification bar', keywords: ['164', '5 year', 'disqualif'], weight: 6, feedbackHint: 'Cite 5-year disqualification u/s 164(2).' },
          { id: 'c2', label: 'DIR-8 declaration screening', keywords: ['dir-8', 'declaration', 'default'], weight: 4, feedbackHint: 'Require Form DIR-8 screening before appointment.' },
          { id: 'c3', label: 'Sec. 166 fiduciary duties', keywords: ['166', 'good faith', 'duties'], weight: 5, feedbackHint: 'Note statutory fiduciary duties u/s 166.' },
          { id: 'c4', label: 'DIR-12 within 30 days (Sec. 168)', keywords: ['dir-12', '30 day', '168'], weight: 5, feedbackHint: 'Authorize Form DIR-12 within 30 days u/s 168.' },
        ],
        modelAnswer: 'RESOLVED THAT pursuant to Section 168(1) of the Companies Act, 2013, the company hereby records the resignation and authorizes filing Form DIR-12 within 30 days (with optional DIR-11 by the director). The proposed replacement candidate is held ineligible for 5 years under Section 164(2) following Form DIR-8 screening revealing 3 consecutive years of filing default, and all directors are reminded of their good-faith fiduciary duties under Section 166.',
      },
      execute: {
        mode: 'filing',
        title: 'File Form DIR-12 for Director Resignation',
        instructions: 'Select DIR-12 and calculate the 30-day due date from 10 October 2028.',
        eventLabel: 'Resignation Notice Receipt Date',
        eventDate: '2028-10-10',
        formOptions: [
          { code: 'DIR-12', label: 'DIR-12 — Notice of Director Resignation (30 days)' },
          { code: 'DIR-8', label: 'DIR-8 — Intimation by Director (Non-ROC attachment)' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration (Trap)', isTrap: true, trapReason: 'Not a director filing.' },
        ],
        expectedForms: ['DIR-12'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Sec. 168(1) requires Form DIR-12 within 30 days of resignation notice (09 November 2028).',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Board Secretarial Lead',
        passSummary: 'Resignation filing and Sec. 164(2) disqualification gate executed cleanly.',
        failSummary: 'Missed DIR-12 deadline or failed to block disqualified director.',
        crossRoleHandoff: 'CM filed DIR-12 and flagged candidate disqualification u/s 164(2).',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d4-a3-directors', 'CM', `Director resignation & screening logged (${score.total}/100).`, score, 'DIR-12 filed; Sec. 164(2) enforced.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd4-a3-directors',
            action: 'DIR-12 & Disqualification Check',
            detail: 'Logged resignation DIR-12 filing and blocked disqualified candidate u/s 164(2).',
            patch: (cur) => ({
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d43-dir12'),
                { id: 'fl-d43-dir12', form: 'DIR-12', purpose: 'Director resignation intimation (Sec. 168)', eventDate: '2028-10-10', dueDate: addDaysIso('2028-10-10', 30), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd4-a3-directors' },
              ],
              roleHistory: upsertRoleHistory(cur.roleHistory, rec),
            }),
          }];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member',
      emotionalPull: 'Uphold independent judgment and prevent conflicted appointments',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman',
        subject: 'Board Vote: Appointing Disqualified Friend Without DIR-8',
        date: '2028-10-10',
        body: [
          'A promoter proposes appointing a friend immediately without collecting Form DIR-8 and waiving conflict disclosures.',
          'Draft a Board governance minute upholding Sec. 164(2) and Sec. 166 fiduciary duties and select the compliant decision.',
        ],
        keyTask: 'Refuse appointment without DIR-8 clearance and uphold Sec. 166 duties.',
      },
      investigate: {
        brief: 'Review the unsigned consent form and missing DIR-8.',
        exhibits: [
          {
            id: 'ex-d43-bm-1',
            title: 'Board Appointment Proposal (Missing DIR-8)',
            category: 'Board Agenda Paper',
            date: '2028-10-10',
            summary: 'Candidate has not submitted Form DIR-8 disclosing non-disqualification u/s 164(2).',
            highlightFlag: 'critical',
            body: ['Appointing a disqualified director invalidates Board governance and breaches Sec. 166 care and diligence.'],
          },
        ],
      },
      law: {
        prompt: 'Select the statutes governing disqualification and director fiduciary duties.',
        requiredLawIds: ['d4-sec-164-2', 'd4-sec-166'],
        selectableLawIds: ['d4-sec-164-2', 'd4-sec-166', 'd4-sec-168', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 164(2) disqualifies defaulting directors and Sec. 166 mandates good-faith independent judgment.',
        sequencePrompt: 'Sequence the Board’s appointment diligence.',
        sequenceSteps: [
          { id: 'b1', label: 'Demand signed Form DIR-8 prior to Board vote' },
          { id: 'b2', label: 'Reject appointment if Sec. 164(2) default applies' },
          { id: 'b3', label: 'Verify DIR-12 resignation filing for outgoing director' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Governance Minute on Director Independence & Eligibility',
        instructions: 'Write complete operative clauses blocking appointment without DIR-8 and affirming Sec. 166 duties.',
        placeholder: 'The Board resolved that pursuant to Sections 164(2) and 166...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Block appointment without DIR-8 (Sec. 164(2))', keywords: ['dir-8', '164', 'defer'], weight: 7, feedbackHint: 'Defer/reject appointment pending Form DIR-8 u/s 164(2).' },
          { id: 'c2', label: 'Affirm Sec. 166 fiduciary duties', keywords: ['166', 'independent', 'good faith'], weight: 7, feedbackHint: 'Affirm Sec. 166 duty of care and independent judgment.' },
          { id: 'c3', label: 'Verify DIR-12 filing (Sec. 168)', keywords: ['dir-12', '168', '30 day'], weight: 6, feedbackHint: 'Confirm DIR-12 filing for outgoing director.' },
        ],
        modelAnswer: 'The Board resolved to defer the proposed appointment until a valid Form DIR-8 confirms non-disqualification under Section 164(2) of the Companies Act, 2013. In accordance with their fiduciary duties of good faith and independent judgment under Section 166, the directors further directed the Company Secretary to complete Form DIR-12 within 30 days under Section 168.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Unscreened Director Appointment',
        instructions: 'Choose the compliant Board decision.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2028-10-10',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d43-ok', label: 'Decline appointment without Form DIR-8 clearance and enforce Sec. 166', description: 'Maintains statutory Board validity.', isCompliant: true, feedback: 'Compliant governance decision.' },
          { id: 'bd-d43-bad', label: 'Appoint immediately and request DIR-8 next quarter', description: 'Breaches Sec. 164(2) screening duty.', isCompliant: false, feedback: 'Non-compliant appointment.' },
        ],
        deadlineExplanation: 'Decision applies immediately.',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Board Governance Advisor',
        passSummary: 'Board enforced Sec. 164(2) screening and Sec. 166 fiduciary duties.',
        failSummary: 'Board bypassed mandatory eligibility screening.',
        crossRoleHandoff: 'BM blocked unscreened director appointment pending DIR-8.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d4-a3-directors', 'BM', `Board director screening decision (${score.total}/100).`, score, 'DIR-8 screening enforced.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd4-a3-directors',
            action: 'Board Eligibility Gate Logged',
            detail: 'Refused unscreened appointment without DIR-8 under Sec. 164(2).',
            patch: (cur) => ({ roleHistory: upsertRoleHistory(cur.roleHistory, rec) }),
          }];
        },
      },
    },
  },
];
