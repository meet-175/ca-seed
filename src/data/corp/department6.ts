import type {
  CompanyLedger,
  CorpAssignmentDefinition,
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
 * Prompt 5.4 — Loans & RPTs, Schemes, Oppression, Winding Up (4 areas × 2 roles = 8 paths)
 */
export const DEPARTMENT_6_ASSIGNMENTS: CorpAssignmentDefinition[] = [
  // 6.1 LOANS & RELATED PARTIES (Sec. 185–188)
  {
    id: 'd6-a1-loans-rpt',
    department: 'Loans, RPTs, Schemes & Insolvency',
    code: '6.1',
    title: 'Loans to Directors, 60%/100% Limit & RPTs (Sec. 185–188)',
    subtitle: 'Sec. 185(2) SR gate, Sec. 186(2)–(3) cap & Sec. 188 / Form AOC-2',
    eventDate: '2028-11-05',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Prevent prohibited promoter lending and file MGT-14 cleanly',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO',
        subject: 'Proposed Loan to Director-Interested Entity (₹85 L) & Non-Arm’s-Length Lease',
        date: '2028-11-05',
        body: [
          'Management proposes advancing ₹85 L to Mehta Infra LLP (where a director holds 40% stake) for its principal business activity, plus a related-party warehouse lease above arm’s-length rates.',
          'Draft an operative compliance resolution citing Sec. 185(2) SR + MGT-14, Sec. 186(2)–(3) limit check, and Sec. 188 / Form AOC-2 disclosure.',
        ],
        keyTask: 'Apply Sec. 185–188, draft operative resolution clause, and file MGT-14 within 30 days.',
      },
      investigate: {
        brief: 'Inspect the entity-interest map and Sec. 186 headroom.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'd6-a1-loans-rpt', 'CM');
          return `Paid-up + Free Reserves + SP governs Sec. 186(2) 60%/100% cap.${other ? ` BM note: ${other.crossRoleNote ?? other.summary}` : ''}`;
        },
        exhibits: [
          {
            id: 'ex-d61-cm-1',
            title: 'Sec. 185/186/188 Proposal Sheet',
            category: 'Treasury & RPT File',
            date: '2028-11-05',
            summary: '₹85 L loan to director-interested LLP + non-arm’s-length warehouse RPT.',
            highlightFlag: 'critical',
            body: ['Sec. 185(2) permits loans to interested entities ONLY with prior Special Resolution (MGT-14) and principal-business-activity end-use.'],
          },
        ],
      },
      law: {
        prompt: 'Select all statutory provisions governing director-interested loans, inter-corporate caps, and RPTs.',
        requiredLawIds: ['d4-sec-185', 'd4-sec-186', 'd4-sec-188'],
        selectableLawIds: ['d4-sec-185', 'd4-sec-186', 'd4-sec-188', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 185(2) requires SR for interested-entity loans; Sec. 186 caps inter-corporate loans at 60%/100%; Sec. 188 + AOC-2 govern RPT approvals and disclosures.',
        sequencePrompt: 'Order the Sec. 185/186/188 approval sequence.',
        sequenceSteps: [
          { id: 'l1', label: 'Compute Sec. 186(2) 60%/100% loan & investment headroom' },
          { id: 'l2', label: 'Pass Special Resolution u/s 185(2) specifying principal-business end-use' },
          { id: 'l3', label: 'File Form MGT-14 within 30 days & disclose material RPT in Form AOC-2' },
        ],
        correctSequenceOrder: ['l1', 'l2', 'l3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Sec. 185(2) / 186 / 188 Compliance Resolution',
        instructions: 'Write complete operative statutory clauses covering Sec. 185(2) SR, principal-business end-use, Sec. 186 cap, MGT-14, and Form AOC-2.',
        placeholder: 'RESOLVED THAT pursuant to Sections 185(2), 186, and 188...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'Sec. 185(2) SR & principal business end-use', keywords: ['185', 'special resolution', 'principal'], weight: 5, feedbackHint: 'Require Special Resolution and principal-business end-use u/s 185(2).' },
          { id: 'c2', label: 'Sec. 186 60%/100% headroom check', keywords: ['186', '60%', '100%'], weight: 5, feedbackHint: 'Verify 60%/100% cap u/s 186(2).' },
          { id: 'c3', label: 'MGT-14 filing within 30 days', keywords: ['mgt-14', '30 day'], weight: 5, feedbackHint: 'Direct filing Form MGT-14 within 30 days.' },
          { id: 'c4', label: 'Sec. 188 RPT & Form AOC-2 disclosure', keywords: ['188', 'aoc-2', 'arm'], weight: 5, feedbackHint: 'Address arm’s-length check u/s 188 and disclosure in Form AOC-2.' },
        ],
        modelAnswer: 'RESOLVED THAT pursuant to Section 185(2) of the Companies Act, 2013, the proposed loan to Mehta Infra LLP shall be disbursed only upon passing a Special Resolution ensuring utilisation strictly for its principal business activities, and verifying headroom under the 60%/100% cap of Section 186. The Company Secretary shall file Form MGT-14 within 30 days and disclose the non-arm’s-length related-party lease under Section 188 in Form AOC-2 annexed to the Board’s Report.',
      },
      execute: {
        mode: 'filing',
        title: 'File Form MGT-14 for Sec. 185(2) Special Resolution',
        instructions: 'Select MGT-14 and compute the 30-day deadline from 05 November 2028.',
        eventLabel: 'Special Resolution Date',
        eventDate: '2028-11-05',
        formOptions: [
          { code: 'MGT-14', label: 'MGT-14 — Special Resolution u/s 185(2) (30 days)' },
          { code: 'AOC-2', label: 'AOC-2 — RPT Disclosure Annexure to Board Report' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration (Trap)', isTrap: true, trapReason: 'Not for RPT/loans.' },
        ],
        expectedForms: ['MGT-14'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Sec. 117 requires filing the Sec. 185(2) Special Resolution in Form MGT-14 within 30 days (05 December 2028).',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Corporate Governance Partner',
        passSummary: 'Sec. 185(2), Sec. 186, and Sec. 188 / AOC-2 safeguards properly enforced.',
        failSummary: 'Loans/RPT compliance gap — review SR gate and MGT-14 timing.',
        crossRoleHandoff: 'CM filed MGT-14 and flagged AOC-2 disclosure requirement.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a1-loans-rpt', 'CM', `Sec. 185–188 compliance logged (${score.total}/100).`, score, 'MGT-14 & AOC-2 tracked.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd6-a1-loans-rpt',
            action: 'Loans & RPT Gate Logged',
            detail: 'Recorded Sec. 185(2) MGT-14 filing and Form AOC-2 RPT disclosure.',
            patch: (cur) => ({
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d61-mgt14'),
                { id: 'fl-d61-mgt14', form: 'MGT-14', purpose: 'Sec. 185(2) Special Resolution', eventDate: '2028-11-05', dueDate: addDaysIso('2028-11-05', 30), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd6-a1-loans-rpt' },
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
      emotionalPull: 'Block conflicted promoter loans until SR and recusal are complete',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman',
        subject: 'Board Decision: Disbursing Loan Before Special Resolution',
        date: '2028-11-05',
        body: [
          'The interested director asks the Board to release ₹85 L today and ratify later at next year’s AGM.',
          'Draft a firm Board refusal minute and select the compliant governance action.',
        ],
        keyTask: 'Enforce prior SR u/s 185(2), recusal, and arm’s-length review u/s 188.',
      },
      investigate: {
        brief: 'Review the urgent disbursement request.',
        exhibits: [
          {
            id: 'ex-d61-bm-1',
            title: 'Disbursement Request (No Prior SR)',
            category: 'Board Agenda Note',
            date: '2028-11-05',
            summary: 'Disbursing before SR violates Sec. 185(2) and attracts heavy fines u/s 185(4).',
            highlightFlag: 'critical',
            body: ['Directors knowingly authorising prohibited lending face personal penalty exposure u/s 185(4).'],
          },
        ],
      },
      law: {
        prompt: 'Select statutes restricting director-interested lending and RPTs.',
        requiredLawIds: ['d4-sec-185', 'd4-sec-188'],
        selectableLawIds: ['d4-sec-185', 'd4-sec-186', 'd4-sec-188', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 185(2) requires PRIOR Special Resolution; Sec. 188 requires arm’s-length / Board approval.',
        sequencePrompt: 'Order the Board’s conflict check.',
        sequenceSteps: [
          { id: 'b1', label: 'Require interested director recusal from deliberation and voting' },
          { id: 'b2', label: 'Hold disbursement until prior Special Resolution u/s 185(2) passes' },
          { id: 'b3', label: 'Record material RPT terms for Form AOC-2' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Refusal & Recusal Minute (Sec. 185/188)',
        instructions: 'Write complete operative clauses blocking disbursement prior to SR and mandating recusal & AOC-2 disclosure.',
        placeholder: 'The Board resolved that disbursement of the proposed loan...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Block pre-SR disbursement (Sec. 185)', keywords: ['185', 'special resolution', 'hold'], weight: 7, feedbackHint: 'Hold disbursement until prior SR u/s 185(2).' },
          { id: 'c2', label: 'Recusal of interested director', keywords: ['recus', 'interest', 'disclos'], weight: 7, feedbackHint: 'Record interested director recusal.' },
          { id: 'c3', label: 'Form AOC-2 / Sec. 188 compliance', keywords: ['188', 'aoc-2', 'arm'], weight: 6, feedbackHint: 'Mandate arm’s-length review and AOC-2 disclosure.' },
        ],
        modelAnswer: 'The Board resolved to hold disbursement of the proposed loan until prior Special Resolution approval is obtained under Section 185(2) of the Companies Act, 2013. After recording the interested director’s disclosure and recusal, the Board further directed arm’s-length verification under Section 188 and full disclosure in Form AOC-2.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Pre-SR Loan Disbursement',
        instructions: 'Select the legally compliant Board decision.',
        eventLabel: 'Board Date',
        eventDate: '2028-11-05',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d61-ok', label: 'Hold loan until prior Sec. 185(2) SR & recusal; disclose RPT in AOC-2', description: 'Eliminates Sec. 185(4) penalty risk.', isCompliant: true, feedback: 'Compliant governance action.' },
          { id: 'bd-d61-bad', label: 'Release ₹85 L today and ratify at next AGM', description: 'Violates Sec. 185(2).', isCompliant: false, feedback: 'Unlawful pre-SR disbursement.' },
        ],
        deadlineExplanation: 'Immediate governance hold.',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Board Governance Advisor',
        passSummary: 'Board blocked conflicted loan pending prior Special Resolution.',
        failSummary: 'Board exposed company and directors to Sec. 185(4) penalties.',
        crossRoleHandoff: 'BM blocked pre-SR disbursement and recorded recusal.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a1-loans-rpt', 'BM', `Board Sec. 185/188 vote (${score.total}/100).`, score, 'Pre-SR disbursement blocked.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd6-a1-loans-rpt',
            action: 'Board RPT Governance Hold',
            detail: 'Blocked loan disbursement pending prior SR u/s 185(2).',
            patch: (cur) => ({ roleHistory: upsertRoleHistory(cur.roleHistory, rec) }),
          }];
        },
      },
    },
  },

  // 6.2 SCHEMES & MERGERS (Sec. 230–233)
  {
    id: 'd6-a2-schemes',
    department: 'Loans, RPTs, Schemes & Insolvency',
    code: '6.2',
    title: 'Schemes, Mergers & NCLT Order Filing (Sec. 230–233)',
    subtitle: 'Dual majority u/s 230(6), fast-track merger u/s 233 & Form INC-28 (30 days)',
    eventDate: '2028-11-18',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Deliver seamless Tribunal sanction and timely INC-28 registration',
      instruction: {
        fromName: 'Ananya Desai',
        fromTitle: 'Managing Director',
        subject: 'Post-Sanction Merger Filing & Fast-Track Subsidiary Eligibility',
        date: '2028-11-18',
        body: [
          'NCLT issued its certified merger sanction order under Sec. 230–232 on 18 November 2028. You must also assess whether future merger with a wholly-owned subsidiary qualifies for Sec. 233 fast-track.',
          'Draft an operative compliance clause covering the 30-day Form INC-28 filing, Sec. 230(6) dual majority confirmation, and Sec. 233 fast-track criteria.',
        ],
        keyTask: 'Apply Sec. 230–233, draft operative clause, and file INC-28 within 30 days.',
      },
      investigate: {
        brief: 'Inspect the certified NCLT order receipt date.',
        exhibits: [
          {
            id: 'ex-d62-cm-1',
            title: 'Certified NCLT Sanction Order Extract',
            category: 'Tribunal Order',
            date: '2028-11-18',
            summary: 'Order received 18 Nov 2028; Form INC-28 due within 30 days (18 Dec 2028).',
            highlightFlag: 'info',
            body: ['Sec. 233 fast-track merger applies to small companies or holding–WOS companies with 90% approval and RD confirmation.'],
          },
        ],
      },
      law: {
        prompt: 'Select statutes governing compromise/merger orders and fast-track mergers.',
        requiredLawIds: ['d4-sec-230-232', 'd4-sec-233'],
        selectableLawIds: ['d4-sec-230-232', 'd4-sec-233', 'd4-sec-271', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 230–232 govern NCLT-sanctioned schemes and INC-28 filing (30d); Sec. 233 governs fast-track mergers.',
        sequencePrompt: 'Order the restructuring sanction sequence.',
        sequenceSteps: [
          { id: 's1', label: 'Obtain majority in number & ≥3/4th in value approval (Sec. 230(6))' },
          { id: 's2', label: 'Receive certified NCLT sanction order u/s 232' },
          { id: 's3', label: 'File certified order with ROC in Form INC-28 within 30 days' },
        ],
        correctSequenceOrder: ['s1', 's2', 's3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Merger Order Filing & Fast-Track Assessment Clause',
        instructions: 'Write complete operative clauses covering INC-28 (30 days), Sec. 230(6) dual test, and Sec. 233 eligibility.',
        placeholder: 'RESOLVED THAT pursuant to Sections 230, 232, and 233...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'INC-28 filing within 30 days (Sec. 232)', keywords: ['inc-28', '30 day', '232'], weight: 7, feedbackHint: 'File certified NCLT order in Form INC-28 within 30 days.' },
          { id: 'c2', label: 'Dual approval test u/s 230(6)', keywords: ['number', '3/4', '230'], weight: 6, feedbackHint: 'Reference majority in number & ≥3/4th in value u/s 230(6).' },
          { id: 'c3', label: 'Sec. 233 fast-track (90% / WOS)', keywords: ['233', '90%', 'fast-track'], weight: 7, feedbackHint: 'Note Sec. 233 fast-track merger route (WOS / 90% approval).' },
        ],
        modelAnswer: 'RESOLVED THAT pursuant to Sections 230 and 232 of the Companies Act, 2013, the company shall file the certified NCLT sanction order in Form INC-28 within 30 days of receipt, following member and creditor approval by majority in number and ≥3/4th in value under Section 230(6). For future holding–wholly-owned subsidiary consolidation, management may evaluate the Section 233 fast-track merger route requiring 90% approval and Regional Director confirmation.',
      },
      execute: {
        mode: 'filing',
        title: 'File Form INC-28 for Certified NCLT Merger Order',
        instructions: 'Select INC-28 and enter the 30-day due date from 18 November 2028.',
        eventLabel: 'NCLT Order Receipt Date',
        eventDate: '2028-11-18',
        formOptions: [
          { code: 'INC-28', label: 'INC-28 — Notice of NCLT Order (30 days)' },
          { code: 'CAA-1', label: 'CAA-1 — Fast-Track Reference Form' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration (Trap)', isTrap: true, trapReason: 'Not for schemes/mergers.' },
        ],
        expectedForms: ['INC-28'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Sec. 232(5) requires filing the certified order in Form INC-28 within 30 days (18 December 2028).',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'M&A Compliance Partner',
        passSummary: 'INC-28 filing and Sec. 230–233 scheme compliance verified cleanly.',
        failSummary: 'Missed INC-28 form or 30-day filing deadline.',
        crossRoleHandoff: 'CM filed INC-28 for the sanctioned merger order.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a2-schemes', 'CM', `Merger order INC-28 logged (${score.total}/100).`, score, 'INC-28 filed.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd6-a2-schemes',
            action: 'INC-28 Merger Order Filed',
            detail: 'Filed certified NCLT sanction order u/s 230–232 in Form INC-28.',
            patch: (cur) => ({
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d62-inc28'),
                { id: 'fl-d62-inc28', form: 'INC-28', purpose: 'NCLT merger sanction order (Sec. 232)', eventDate: '2028-11-18', dueDate: addDaysIso('2028-11-18', 30), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd6-a2-schemes' },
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
      emotionalPull: 'Verify fair swap ratio and complete regulatory transparency',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman',
        subject: 'Board Review: Skipping Independent Valuation & Regulatory Notice',
        date: '2028-11-18',
        body: [
          'A sponsor asks the Board to skip independent valuation and Sec. 230(5) regulatory notices to accelerate the scheme.',
          'Draft a compliant Board minute refusing the shortcut and select the lawful action.',
        ],
        keyTask: 'Enforce valuation report, Sec. 230(5) notices, and INC-28 post-sanction filing.',
      },
      investigate: {
        brief: 'Check mandatory valuation and regulator notice rules.',
        exhibits: [
          {
            id: 'ex-d62-bm-1',
            title: 'Scheme Acceleration Memo',
            category: 'Board Note',
            date: '2028-11-18',
            summary: 'Skipping valuation / Sec. 230(5) notices risks NCLT rejection.',
            highlightFlag: 'warning',
            body: ['Registered valuer report and regulator intimations u/s 230(5) are statutory safeguards.'],
          },
        ],
      },
      law: {
        prompt: 'Select statutes governing merger sanction and fast-track compliance.',
        requiredLawIds: ['d4-sec-230-232'],
        selectableLawIds: ['d4-sec-230-232', 'd4-sec-233', 'd4-sec-271'],
        rationale: 'Sec. 230–232 mandate full disclosure, regulatory notices, and Form INC-28 filing.',
        sequencePrompt: 'Order the Board’s scheme governance gates.',
        sequenceSteps: [
          { id: 'b1', label: 'Obtain independent registered valuer report' },
          { id: 'b2', label: 'Dispatch Sec. 230(5) notices to ROC/RD/IT authorities' },
          { id: 'b3', label: 'File certified NCLT order in Form INC-28 within 30 days' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Scheme Transparency Minute',
        instructions: 'Write complete operative clauses requiring valuation report, Sec. 230(5) notices, and INC-28 filing.',
        placeholder: 'The Board resolved that pursuant to Sections 230 and 232...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Registered valuation report', keywords: ['valuat', '230', 'report'], weight: 7, feedbackHint: 'Require independent registered valuer report.' },
          { id: 'c2', label: 'Sec. 230(5) regulatory notices', keywords: ['230(5)', 'roc', 'regulator'], weight: 7, feedbackHint: 'Mandate Sec. 230(5) notices to ROC/RD/IT.' },
          { id: 'c3', label: 'Form INC-28 post-sanction filing', keywords: ['inc-28', '30 day', '232'], weight: 6, feedbackHint: 'Track Form INC-28 filing within 30 days.' },
        ],
        modelAnswer: 'The Board resolved that pursuant to Sections 230 and 232 of the Companies Act, 2013, the scheme shall proceed only with an independent valuation report and simultaneous regulatory notices under Section 230(5) to ROC, RD, and Income Tax authorities. Post-sanction, Form INC-28 shall be filed within 30 days of order receipt.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Scheme Safeguards',
        instructions: 'Choose the compliant Board decision.',
        eventLabel: 'Board Date',
        eventDate: '2028-11-18',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d62-ok', label: 'Mandate independent valuation, Sec. 230(5) notices & INC-28 filing', description: 'Protects scheme enforceability.', isCompliant: true, feedback: 'Compliant governance.' },
          { id: 'bd-d62-bad', label: 'Skip valuation and regulatory notices to save 4 weeks', description: 'Exposes scheme to Tribunal rejection.', isCompliant: false, feedback: 'Non-compliant shortcut.' },
        ],
        deadlineExplanation: 'Immediate Board governance mandate.',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'M&A Board Advisor',
        passSummary: 'Board enforced valuation transparency and statutory regulator notices.',
        failSummary: 'Board approved unlawful merger shortcuts.',
        crossRoleHandoff: 'BM mandated valuation report & Sec. 230(5) compliance.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a2-schemes', 'BM', `Board scheme decision (${score.total}/100).`, score, 'Valuation & Sec. 230(5) enforced.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd6-a2-schemes',
            action: 'Board Scheme Governance Decision',
            detail: 'Enforced independent valuation and Sec. 230(5) notices.',
            patch: (cur) => ({ roleHistory: upsertRoleHistory(cur.roleHistory, rec) }),
          }];
        },
      },
    },
  },

  // 6.3 OPPRESSION & MISMANAGEMENT (Sec. 241–246)
  {
    id: 'd6-a3-oppression',
    department: 'Loans, RPTs, Schemes & Insolvency',
    code: '6.3',
    title: 'Oppression, Mismanagement & Class Actions (Sec. 241–245)',
    subtitle: 'Sec. 244 standing check (100 / 1/10th), NCLT relief u/s 242 & Form INC-28',
    eventDate: '2028-12-02',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Respond accurately to minority petitions and execute NCLT orders',
      instruction: {
        fromName: 'Ananya Desai',
        fromTitle: 'Managing Director',
        subject: 'Minority Sec. 241 Notice & Sec. 244 Standing Verification',
        date: '2028-12-02',
        body: [
          'A group holding 12% of issued share capital served an NCLT petition under Sec. 241 alleging oppressive dilution of voting rights, alongside a separate threat from a 1-shareholder holding 0.01%.',
          'Draft an operative compliance briefing verifying Sec. 244 standing, class-action scope u/s 245, and 30-day Form INC-28 filing for any NCLT order u/s 242.',
        ],
        keyTask: 'Apply Sec. 241/242/244/245, draft response clause, and log INC-28 deadline.',
      },
      investigate: {
        brief: 'Inspect shareholder standing against Sec. 244(1).',
        exhibits: [
          {
            id: 'ex-d63-cm-1',
            title: 'Petitioners’ Shareholding Verification',
            category: 'MGT-1 Register Extract',
            date: '2028-12-02',
            summary: 'Group A holds 12% (meets ≥1/10th standing); Single Holder B holds 0.01% (fails without waiver).',
            highlightFlag: 'warning',
            body: ['Any final NCLT order under Sec. 242 must be filed with ROC in Form INC-28 within 30 days.'],
          },
        ],
      },
      law: {
        prompt: 'Select statutes governing oppression petitions, Sec. 244 standing, and class actions.',
        requiredLawIds: ['d4-sec-241-244', 'd4-sec-245'],
        selectableLawIds: ['d4-sec-241-244', 'd4-sec-245', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 244(1) governs standing (1/10th or 100 members); Sec. 241–242 cover NCLT relief & INC-28; Sec. 245 covers class actions.',
        sequencePrompt: 'Order the oppression-response compliance process.',
        sequenceSteps: [
          { id: 'o1', label: 'Verify petitioners’ shareholding against Sec. 244(1) thresholds' },
          { id: 'o2', label: 'Preserve records & prepare response before NCLT (Sec. 241/242)' },
          { id: 'o3', label: 'File certified NCLT order in Form INC-28 within 30 days' },
        ],
        correctSequenceOrder: ['o1', 'o2', 'o3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Sec. 241–245 Standing & Compliance Response Clause',
        instructions: 'Write complete operative clauses analyzing Sec. 244 standing, Sec. 245 class action, and 30-day Form INC-28 filing.',
        placeholder: 'RESOLVED THAT pursuant to Sections 241, 242, 244, and 245...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'Sec. 244 standing (1/10th / 100 members)', keywords: ['244', '1/10', '10%', '100'], weight: 7, feedbackHint: 'Test petitioners against 1/10th or 100-member standing u/s 244.' },
          { id: 'c2', label: 'Sec. 245 class action distinction', keywords: ['245', 'class action'], weight: 6, feedbackHint: 'Distinguish Sec. 245 class action remedies.' },
          { id: 'c3', label: 'Form INC-28 filing within 30 days (Sec. 242)', keywords: ['inc-28', '30 day', '242'], weight: 7, feedbackHint: 'Confirm filing certified NCLT order in Form INC-28 within 30 days.' },
        ],
        modelAnswer: 'RESOLVED THAT the company notes Group A satisfies Section 244(1) standing (holding 12% ≥ 1/10th of issued capital) to maintain a Section 241 petition, whereas the single 0.01% holder fails standing absent a Tribunal waiver. Management shall preserve all statutory records, evaluate any separate Section 245 class action risk, and file any certified NCLT order under Section 242 in Form INC-28 within 30 days.',
      },
      execute: {
        mode: 'filing',
        title: 'File Form INC-28 for NCLT Sec. 242 Order',
        instructions: 'Select INC-28 and compute the 30-day due date from 02 December 2028.',
        eventLabel: 'NCLT Certified Order Date',
        eventDate: '2028-12-02',
        formOptions: [
          { code: 'INC-28', label: 'INC-28 — Certified NCLT Order u/s 242 (30 days)' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration (Trap)', isTrap: true, trapReason: 'Not for Tribunal orders.' },
        ],
        expectedForms: ['INC-28'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Sec. 242(3) mandates filing the certified NCLT order in Form INC-28 within 30 days (01 January 2029).',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Litigation Compliance Advisor',
        passSummary: 'Sec. 244 standing check and INC-28 order filing procedure cleanly mapped.',
        failSummary: 'Missed Sec. 244 threshold or INC-28 filing requirement.',
        crossRoleHandoff: 'CM logged Sec. 244 standing verification & INC-28 tracker.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a3-oppression', 'CM', `Oppression response logged (${score.total}/100).`, score, 'Sec. 244 & INC-28 verified.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd6-a3-oppression',
            action: 'Sec. 241–245 Response Logged',
            detail: 'Verified Sec. 244 standing and prepared Form INC-28 filing tracker.',
            patch: (cur) => ({
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d63-inc28'),
                { id: 'fl-d63-inc28', form: 'INC-28', purpose: 'NCLT order filing u/s 242(3)', eventDate: '2028-12-02', dueDate: addDaysIso('2028-12-02', 30), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd6-a3-oppression' },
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
      emotionalPull: 'Protect minority rights and stop retaliatory dilution',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman',
        subject: 'Board Proposal: Retaliatory Allotment to Dilute Dissenting Minority',
        date: '2028-12-02',
        body: [
          'A majority promoter wants to rush a preferential allotment solely to drop the dissenting group below 10% before hearing.',
          'Draft a principled Board dissent minute and choose the compliant governance decision.',
        ],
        keyTask: 'Reject retaliatory dilution; uphold fiduciary fairness and Sec. 241/242 compliance.',
      },
      investigate: {
        brief: 'Assess oppressive-conduct risk from retaliatory allotment.',
        exhibits: [
          {
            id: 'ex-d63-bm-1',
            title: 'Proposed Preferential Dilution Note',
            category: 'Board Paper',
            date: '2028-12-02',
            summary: 'Allotment solely to strip Sec. 244 standing constitutes textbook oppression u/s 241.',
            highlightFlag: 'critical',
            body: ['NCLT can void coercive allotments and grant equitable relief u/s 242.'],
          },
        ],
      },
      law: {
        prompt: 'Select statutory sections protecting minorities from oppressive acts.',
        requiredLawIds: ['d4-sec-241-244'],
        selectableLawIds: ['d4-sec-241-244', 'd4-sec-245', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 241–242 empower NCLT to set aside oppressive allotments; Sec. 244 measures standing on filing date.',
        sequencePrompt: 'Order the Board’s fiduciary response.',
        sequenceSteps: [
          { id: 'b1', label: 'Refuse retaliatory allotment targeting minority share %' },
          { id: 'b2', label: 'Preserve statutory records for independent NCLT review' },
          { id: 'b3', label: 'Ensure equitable fair-value exit or resolution' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Governance Minute Rejecting Minority Dilution',
        instructions: 'Write complete operative clauses blocking retaliatory allotment and citing Sec. 241/242 fairness.',
        placeholder: 'The Board resolved to reject the proposed retaliatory allotment...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Reject retaliatory dilution', keywords: ['dilut', 'reject', 'retaliat'], weight: 7, feedbackHint: 'Explicitly reject retaliatory allotment targeting minority holders.' },
          { id: 'c2', label: 'Cite Sec. 241/242 NCLT exposure', keywords: ['241', '242', 'oppression'], weight: 7, feedbackHint: 'Cite oppression/mismanagement exposure u/s 241–242.' },
          { id: 'c3', label: 'Commit to record preservation & fair process', keywords: ['preserv', 'fair', 'independent'], weight: 6, feedbackHint: 'Direct record preservation and fair-value resolution.' },
        ],
        modelAnswer: 'The Board resolved to reject the proposed retaliatory allotment aimed at reducing dissenting shareholders below the Section 244 threshold, noting that such conduct invites oppression remedies under Sections 241 and 242. Management is directed to preserve all records and pursue a fair, independent resolution.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Minority Dilution Proposal',
        instructions: 'Select the lawful, non-oppressive Board decision.',
        eventLabel: 'Board Date',
        eventDate: '2028-12-02',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d63-ok', label: 'Block retaliatory allotment and preserve full records for NCLT', description: 'Protects minority rights and avoids adverse Sec. 242 orders.', isCompliant: true, feedback: 'Compliant governance.' },
          { id: 'bd-d63-bad', label: 'Issue discounted shares solely to drop minority below 10%', description: 'Classic oppression u/s 241.', isCompliant: false, feedback: 'Unlawful oppressive conduct.' },
        ],
        deadlineExplanation: 'Immediate Board governance restraint.',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Board Ethics Advisor',
        passSummary: 'Board rejected retaliatory dilution and upheld minority protection.',
        failSummary: 'Board enabled oppressive conduct u/s 241.',
        crossRoleHandoff: 'BM blocked retaliatory minority dilution.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a3-oppression', 'BM', `Board minority-rights vote (${score.total}/100).`, score, 'Retaliatory dilution blocked.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd6-a3-oppression',
            action: 'Board Anti-Oppression Gate',
            detail: 'Blocked retaliatory preferential dilution targeting minority holders.',
            patch: (cur) => ({ roleHistory: upsertRoleHistory(cur.roleHistory, rec) }),
          }];
        },
      },
    },
  },

  // 6.4 WINDING UP (Sec. 271–303 & 326)
  {
    id: 'd6-a4-winding-up',
    department: 'Loans, RPTs, Schemes & Insolvency',
    code: '6.4',
    title: 'Winding Up Grounds, IBC Shift & Priority Waterfall (Sec. 271/326)',
    subtitle: 'Sec. 271 grounds, IBC Sec. 59 shift, Form INC-28 & Sec. 326 pari passu priority',
    eventDate: '2028-12-15',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Apply the correct statute post-IBC and protect workmen/secured priority',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO',
        subject: 'Board Closure Advisory — Winding Up Petition vs IBC Voluntary Liquidation',
        date: '2028-12-15',
        body: [
          'The Board wants a legal roadmap distinguishing Tribunal winding up under Companies Act Sec. 271 from voluntary liquidation (shifted to IBC 2016 Sec. 59), plus confirming Sec. 326 overriding preferential payment priority.',
          'Draft an operative compliance clause covering Sec. 271 grounds, IBC Sec. 59 shift, Sec. 326 workmen/secured pari passu priority, and Form INC-28 filing.',
        ],
        keyTask: 'Cite Sec. 271 & Sec. 326 correctly, draft operative clause, and file INC-28 within 30 days.',
      },
      investigate: {
        brief: 'Inspect creditor/workmen dues note and statutory options.',
        exhibits: [
          {
            id: 'ex-d64-cm-1',
            title: 'Closure Options & Claims Summary',
            category: 'Restructuring Memo',
            date: '2028-12-15',
            summary: 'Voluntary winding up moved to IBC Sec. 59; Sec. 271 covers SR/fraud/5-FY default/just & equitable.',
            highlightFlag: 'info',
            body: ['Workmen’s dues and secured creditors’ relinquished-security debt rank pari passu under Sec. 326.'],
          },
        ],
      },
      law: {
        prompt: 'Select statutes governing Tribunal winding up grounds and preferential waterfall.',
        requiredLawIds: ['d4-sec-271', 'd4-sec-326'],
        selectableLawIds: ['d4-sec-271', 'd4-sec-326', 'd4-sec-230-232', 'd4-decoy-sec-244-single'],
        rationale: 'Sec. 271 lists NCLT winding-up grounds (voluntary moved to IBC Sec. 59); Sec. 326 sets workmen/secured pari passu priority.',
        sequencePrompt: 'Order the winding-up compliance workflow.',
        sequenceSteps: [
          { id: 'w1', label: 'Distinguish Companies Act Sec. 271 vs IBC 2016 Sec. 59 route' },
          { id: 'w2', label: 'File winding-up order in Form INC-28 within 30 days' },
          { id: 'w3', label: 'Apply Sec. 326 overriding preferential pari passu priority' },
        ],
        correctSequenceOrder: ['w1', 'w2', 'w3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Winding Up Route & Sec. 326 Priority Clause',
        instructions: 'Write complete operative clauses covering Sec. 271 grounds, IBC Sec. 59 voluntary route, Sec. 326 priority, and Form INC-28.',
        placeholder: 'RESOLVED THAT pursuant to Sections 271 and 326...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'c1', label: 'Sec. 271 Tribunal winding-up grounds', keywords: ['271', 'tribunal', 'special resolution'], weight: 6, feedbackHint: 'Cite NCLT winding-up grounds u/s 271.' },
          { id: 'c2', label: 'IBC 2016 Sec. 59 voluntary liquidation note', keywords: ['ibc', '59', 'voluntary'], weight: 5, feedbackHint: 'Note voluntary liquidation shifted to IBC Sec. 59.' },
          { id: 'c3', label: 'Sec. 326 workmen & secured pari passu priority', keywords: ['326', 'workmen', 'pari passu'], weight: 5, feedbackHint: 'Confirm pari passu ranking u/s 326.' },
          { id: 'c4', label: 'Form INC-28 order filing (30 days)', keywords: ['inc-28', '30 day'], weight: 4, feedbackHint: 'Note Form INC-28 filing within 30 days.' },
        ],
        modelAnswer: 'RESOLVED THAT the Board notes Tribunal winding up proceeds under Section 271 of the Companies Act, 2013 (e.g., Special Resolution, fraud, or 5-year filing default), whereas voluntary liquidation now operates under Section 59 of the IBC, 2016. Any NCLT winding-up order shall be filed in Form INC-28 within 30 days, and liquidation payouts shall observe overriding pari passu priority for workmen’s dues and secured creditors under Section 326.',
      },
      execute: {
        mode: 'filing',
        title: 'File Form INC-28 for Tribunal Winding-Up Order',
        instructions: 'Select INC-28 and compute the 30-day deadline from 15 December 2028.',
        eventLabel: 'NCLT Order Date',
        eventDate: '2028-12-15',
        formOptions: [
          { code: 'INC-28', label: 'INC-28 — NCLT Winding-Up Order (30 days)' },
          { code: 'CHG-1', label: 'CHG-1 — Charge Registration (Trap)', isTrap: true, trapReason: 'Not for winding-up orders.' },
        ],
        expectedForms: ['INC-28'],
        forbiddenForms: ['CHG-1'],
        expectedDaysFromEvent: 30,
        deadlineExplanation: 'Certified NCLT order must be filed with ROC in Form INC-28 within 30 days (14 January 2029).',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Insolvency Compliance Lead',
        passSummary: 'Sec. 271/IBC Sec. 59 distinction, INC-28 deadline, and Sec. 326 priority correctly verified.',
        failSummary: 'Missed IBC Sec. 59 shift, Sec. 326 priority, or INC-28 deadline.',
        crossRoleHandoff: 'CM documented winding-up route & Sec. 326 priority waterfall.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a4-winding-up', 'CM', `Winding-up compliance logged (${score.total}/100).`, score, 'Sec. 271/326 & INC-28 verified.');
          return [{
            actorRole: 'CM',
            assignmentId: 'd6-a4-winding-up',
            action: 'Winding-Up Roadmap Logged',
            detail: 'Documented Sec. 271 vs IBC Sec. 59 and Sec. 326 priority waterfall.',
            patch: (cur) => ({
              filings: [
                ...cur.filings.filter((f) => f.id !== 'fl-d64-inc28'),
                { id: 'fl-d64-inc28', form: 'INC-28', purpose: 'Tribunal winding-up order tracker', eventDate: '2028-12-15', dueDate: addDaysIso('2028-12-15', 30), status: score.passed ? 'filed' : 'pending', penalty: 0, linkedAssignment: 'd6-a4-winding-up' },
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
      emotionalPull: 'Prevent preferential promoter payouts ahead of workmen and secured lenders',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Chairman',
        subject: 'Board Decision: Repaying Unsecured Promoter Loan Ahead of Workmen',
        date: '2028-12-15',
        body: [
          'Management proposes repaying an unsecured promoter loan first during distress closure, ahead of unpaid workmen dues and secured lenders.',
          'Draft a firm Board refusal minute citing Sec. 326 overriding preferential priority and pick the compliant decision.',
        ],
        keyTask: 'Block preferential promoter payout and protect Sec. 326 pari passu order.',
      },
      investigate: {
        brief: 'Inspect distressed repayment priority request.',
        exhibits: [
          {
            id: 'ex-d64-bm-1',
            title: 'Distress Payout Proposal',
            category: 'Board Note',
            date: '2028-12-15',
            summary: 'Paying unsecured promoter debt ahead of workmen violates Sec. 326 & fraudulent preference rules.',
            highlightFlag: 'critical',
            body: ['Workmen’s dues & secured creditors rank pari passu above unsecured promoter debt.'],
          },
        ],
      },
      law: {
        prompt: 'Select statutes governing winding-up order and overriding priority.',
        requiredLawIds: ['d4-sec-271', 'd4-sec-326'],
        selectableLawIds: ['d4-sec-271', 'd4-sec-326', 'd4-sec-230-232'],
        rationale: 'Sec. 326 protects workmen’s dues and secured creditors pari passu ahead of unsecured promoter claims.',
        sequencePrompt: 'Order the Board’s distress governance duties.',
        sequenceSteps: [
          { id: 'b1', label: 'Block preferential repayment of unsecured promoter loan' },
          { id: 'b2', label: 'Verify statutory waterfall under Sec. 326' },
          { id: 'b3', label: 'Route voluntary closure via IBC Sec. 59 if solvent' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Refusal Minute Protecting Sec. 326 Priority',
        instructions: 'Write complete operative clauses blocking unsecured promoter payout and enforcing Sec. 326.',
        placeholder: 'The Board resolved to reject the proposed repayment...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'c1', label: 'Block unsecured promoter repayment', keywords: ['promoter', 'reject', 'unsecured'], weight: 7, feedbackHint: 'Refuse preferential repayment of unsecured promoter loan.' },
          { id: 'c2', label: 'Protect Sec. 326 workmen & secured priority', keywords: ['326', 'workmen', 'pari passu'], weight: 7, feedbackHint: 'Enforce Sec. 326 pari passu priority.' },
          { id: 'c3', label: 'Note IBC Sec. 59 / Sec. 271 statutory route', keywords: ['ibc', '59', '271'], weight: 6, feedbackHint: 'Direct proper statutory process under IBC Sec. 59 or Sec. 271.' },
        ],
        modelAnswer: 'The Board resolved to reject the preferential repayment of the unsecured promoter loan ahead of statutory dues. Any distribution during winding up must strictly follow overriding pari passu priority for workmen’s dues and secured creditors under Section 326, proceeding either under Section 271 or voluntary liquidation under Section 59 of the IBC, 2016.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote on Distress Repayment Priority',
        instructions: 'Select the lawful Board decision.',
        eventLabel: 'Board Date',
        eventDate: '2028-12-15',
        noDeadlineRequired: true,
        decisionOptions: [
          { id: 'bd-d64-ok', label: 'Block promoter payout; enforce Sec. 326 priority & IBC Sec. 59/271 route', description: 'Avoids fraudulent preference liability.', isCompliant: true, feedback: 'Compliant distress governance.' },
          { id: 'bd-d64-bad', label: 'Repay unsecured promoter loan immediately before workmen', description: 'Breaches Sec. 326 & preference rules.', isCompliant: false, feedback: 'Unlawful preferential payout.' },
        ],
        deadlineExplanation: 'Immediate governance prohibition.',
      },
      review: {
        mentorName: 'CS Kavita Deshmukh',
        mentorTitle: 'Board Restructuring Advisor',
        passSummary: 'Board blocked preferential promoter payout and protected Sec. 326 priority.',
        failSummary: 'Board authorized unlawful preferential distribution.',
        crossRoleHandoff: 'BM protected workmen and secured creditors under Sec. 326.',
        applyMutations: ({ ledger, score }) => {
          const rec = buildRoleRecord('d6-a4-winding-up', 'BM', `Board Sec. 326 decision (${score.total}/100).`, score, 'Promoter preference blocked.');
          return [{
            actorRole: 'BM',
            assignmentId: 'd6-a4-winding-up',
            action: 'Board Priority Protection Gate',
            detail: 'Blocked preferential unsecured promoter payout ahead of Sec. 326 dues.',
            patch: (cur) => ({ roleHistory: upsertRoleHistory(cur.roleHistory, rec) }),
          }];
        },
      },
    },
  },
];
