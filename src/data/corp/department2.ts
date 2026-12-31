import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  LedgerMutation,
  RoleRecord,
} from '../../types/corp/companyLedger';
import {
  addDaysIso,
  calculateBonusIssueDueDate,
  calculateBuybackCrrTransfer,
  calculateSweatEquityLockInEnd,
} from '../../components/corp-engine/DeadlineEngine';
import { recomputePaidUpCapital } from '../../utils/corp/ledgerHelpers';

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

export const DEPARTMENT_2_ASSIGNMENTS: CorpAssignmentDefinition[] = [
  // ==========================================================
  // ASSIGNMENT 2.1 — PRIVATE PLACEMENT (Sec. 42 + Rule 14 PAS Rules)
  // ==========================================================
  {
    id: 'sc-2-1',
    department: 'Share Capital & Securities',
    code: '2.1',
    title: 'Private Placement of Equity Shares',
    subtitle: 'Sec. 42 person cap, PAS-4/PAS-5/PAS-3 workflow, separate bank account & RPT oversight',
    eventDate: '2027-06-15',
    estimatedMinutes: 18,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'Chief Financial Officer, Aarav Technologies Pvt. Ltd.',
        subject: 'Pre-Series A Private Placement — ₹5 Cr from 15 identified investors',
        date: '2027-06-15',
        body: [
          'Aarav Technologies wants to raise ₹5,00,00,000 from 15 identified investors (5,000 equity shares at ₹10,000 per share including securities premium) before our Series A round. The Board has approved the fundraise in principle.',
          'Please verify our private placement headroom, prior allotment status, and statutory prerequisites, draft the Special Resolution and PAS-4 essentials, confirm separate bank account handling, and route the filings with exact statutory deadlines.',
        ],
        keyTask:
          'Verify 200-person cap headroom and no prior outstanding PAS-3, identify Sec. 42 / Rule 14 / MGT-14 / PAS-3 compliance, draft the Special Resolution + PAS-4 disclosures, and file MGT-14 and PAS-3 on time.',
      },
      investigate: {
        brief:
          'Inspect the proposed investor schedule, current share capital structure, and bank-account instruction sheet before selecting governing law.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-1', 'CM');
          return other
            ? `BM completed 2.1 (${other.score.total}/100, ${other.outcome}). Cross-role note: ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-21-cm-1',
            title: 'Proposed Pre-Series A Investor Schedule',
            category: 'Fundraise File',
            date: '2027-06-14',
            summary: '15 identified offerees for 5,000 equity shares at ₹10,000/share (₹5 Cr total).',
            highlightFlag: 'info',
            table: {
              columns: ['Metric', 'Current / Proposed Status'],
              rows: [
                ['Issued Shares (Pre-Issue)', '5,000 equity shares (₹5,00,000 paid-up; 15 members)'],
                ['Authorized Shares', '10,000 equity shares (₹10,00,000 authorized)'],
                ['Proposed Issue', '5,000 equity shares @ ₹10,000/sh (₹5,00,00,000)'],
                ['Identified Offerees', '15 investors (14 institutional/angel + 1 family LLP)'],
                ['Prior Private Placement in FY 2027-28', 'None (no prior PAS-3 pending)'],
                ['Registered Valuer Report', 'Attached (₹9,950–₹10,120 DCF fair value band)'],
              ],
            },
            body: [
              'Bank instruction note from Treasury: All subscription monies are routed through an existing cash-credit current account unless Legal instructs opening a separate scheduled bank account.',
              'Email footnote from Investor #8: Requests paying 50% now and 50% in instalments next quarter.',
            ],
          },
          {
            id: 'ex-21-cm-2',
            title: 'Statutory Cap & Cash Flow Memo',
            category: 'Compliance Workpaper',
            date: '2027-06-15',
            summary: 'Confirms person-cap headroom and private-company restrictions.',
            highlightFlag: 'warning',
            body: [
              'Under Sec. 42, private placement offers cannot exceed 200 persons in aggregate in a financial year (excluding QIBs and employees under ESOP). Post-issue members remain 30 (well below the Sec. 2(68) 200-member private company ceiling).',
              'Note: Check both separate bank account restriction (cannot be utilised prior to allotment) and mode of payment (no cash; no instalment terms allowed on private placement application money).',
            ],
          },
        ],
      },
      law: {
        prompt:
          'Select ALL statutory provisions and filing forms required for an unlisted private company executing a private placement.',
        requiredLawIds: ['d2-sec-42', 'd2-rule-14-pas', 'd2-form-mgt14', 'd2-form-pas3'],
        selectableLawIds: [
          'd2-sec-42',
          'd2-rule-14-pas',
          'd2-form-mgt14',
          'd2-form-pas3',
          'd2-decoy-sec-23',
          'd2-decoy-sec-62-1c',
          'd2-decoy-sec-62-1b',
          'd2-form-pas6',
          'd2-decoy-sec-61',
        ],
        rationale:
          'Private placement requires Sec. 42, Rule 14 of PAS Rules (PAS-4 offer letter & PAS-5 record), Form MGT-14 for filing the Special Resolution (within 30 days, BEFORE circulating PAS-4), and Form PAS-3 for Return of Allotment (within 15 days of allotment). Sec. 23 public offer, Sec. 62(1)(b) ESOP, Sec. 61 authorized capital alteration, and PAS-6 do not govern this placement.',
        sequencePrompt: 'Arrange the private placement compliance sequence from earliest to latest:',
        sequenceSteps: [
          { id: 'p4', label: 'Allot shares, update MGT-1 & file Form PAS-3 within 15 days of allotment' },
          { id: 'p2', label: 'File Special Resolution in Form MGT-14 before circulating PAS-4' },
          { id: 'p1', label: 'Pass Board & Special Resolution approving private placement and price' },
          { id: 'p3', label: 'Issue PAS-4 (record in PAS-5) & collect non-cash monies in separate bank account' },
        ],
        correctSequenceOrder: ['p1', 'p2', 'p3', 'p4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Special Resolution & PAS-4 Offer Letter Essentials',
        instructions:
          'Draft (a) the Special Resolution authorizing the private placement of 5,000 equity shares (₹5 Cr) and (b) key PAS-4 mandatory disclosures including pricing basis (registered valuer), separate bank account restriction, risk factors, purpose, and pre/post shareholding.',
        placeholder:
          'RESOLVED THAT pursuant to Section 42 and Rule 14... Offer Letter PAS-4: Name, CIN, Registered Office, Offer Amount ₹5,00,00,000...',
        suggestedMinWords: 70,
        criteria: [
          {
            id: 'c-21-sr',
            label: 'Special resolution phrasing with Sec. 42 & investor class/count (15)',
            keywords: ['special resolution', '42', '15', '5,000', '5000'],
            weight: 4,
            feedbackHint: 'Specify Special Resolution under Sec. 42, 5,000 shares, and 15 identified investors.',
          },
          {
            id: 'c-21-price',
            label: 'Price / ₹5 Cr amount & registered valuer report basis',
            keywords: ['valuer', '10,000', '10000', '5 cr', '5,00,00,000', 'pricing', 'valuation'],
            weight: 4,
            feedbackHint: 'Include offer price/amount and registered valuer report basis.',
          },
          {
            id: 'c-21-pas4',
            label: 'PAS-4 essentials (CIN, registered office, purpose, risk factors)',
            keywords: ['pas-4', 'cin', 'registered office', 'risk', 'purpose'],
            weight: 4,
            feedbackHint: 'Include CIN, registered office, purpose of offer, and risk factors in PAS-4.',
          },
          {
            id: 'c-21-pattern',
            label: 'Pre- and post-issue shareholding pattern & PAS-5 record',
            keywords: ['shareholding', 'pre', 'post', 'pas-5'],
            weight: 4,
            feedbackHint: 'Reference pre- and post-issue shareholding pattern and PAS-5 offer record.',
          },
          {
            id: 'c-21-bank',
            label: 'Separate bank account & prohibition on instalments / cash',
            keywords: ['separate bank', 'instalment', 'installment', 'allotment', 'no cash'],
            weight: 4,
            feedbackHint: 'Require separate scheduled bank account (no use prior to allotment) and prohibit instalment/cash payments.',
          },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to Section 42 of the Companies Act, 2013 and Rule 14 of the PAS Rules, consent of members be accorded by Special Resolution to offer up to 5,000 equity shares of ₹100 each at ₹10,000 per share (aggregating ₹5,00,00,000) via private placement to 15 identified investors. PAS-4 Essentials: Aarav Technologies Pvt. Ltd., CIN U72900MH2021PTC0DEMO, Registered Office Ahmedabad Gujarat; Offer ₹5 Cr; Pricing basis supported by Registered Valuer DCF report; Risk factors (early-stage SaaS execution/concentration); Purpose (pre-Series A product & GTM expansion); Pre-issue 5,000 shares (15 members) vs Post-issue 10,000 shares (30 members); record maintained in PAS-5. Monies to be held in a separate scheduled bank account until allotment; cash and instalment payments prohibited.',
      },
      execute: {
        mode: 'filing',
        title: 'File MGT-14 & PAS-3 and Calculate Return of Allotment Deadline',
        instructions:
          'Select the two statutory ROC filings required for this private placement (assuming allotment completes on 15 June 2027), calculate the exact PAS-3 due date from allotment, and enter the MGT-14 filing window in days from Special Resolution.',
        eventLabel: 'Date of Allotment of Private Placement Shares',
        eventDate: '2027-06-15',
        formOptions: [
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment' },
          { code: 'MGT-14', label: 'MGT-14 — Filing of Special Resolution' },
          { code: 'PAS-6', label: 'PAS-6 — Half-Yearly Reconciliation Audit Report', isTrap: true, trapReason: 'PAS-6 is a half-yearly demat reconciliation report for unlisted public companies, not private placement return.' },
          { code: 'SH-9', label: 'SH-9 — Declaration of Solvency' },
        ],
        expectedForms: ['PAS-3', 'MGT-14'],
        forbiddenForms: ['PAS-6', 'SH-9'],
        expectedDaysFromEvent: 15,
        secondaryDaysCheck: {
          label: 'Form MGT-14 statutory filing window (days from Special Resolution)',
          expectedDays: 30,
          hint: 'Count calendar days allowed under Sec. 117 for filing a Special Resolution.',
        },
        deadlineExplanation:
          'Under Sec. 42(8), Form PAS-3 must be filed within 15 days of allotment (15 Jun 2027 → 30 Jun 2027). Form MGT-14 for the Special Resolution must be filed within 30 days under Sec. 117 (and prior to circulating PAS-4).',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Clean private placement execution. Separate bank account restrictions, PAS-4/PAS-5 disclosures, MGT-14 sequencing, and the 15-day PAS-3 return deadline are all properly recorded.',
        failSummary:
          'Gaps detected in private placement procedure, drafting, or deadline accuracy. Note that any Sec. 42 breach risks penalty equal to the amount raised or ₹2 Cr, whichever is lower.',
        crossRoleHandoff:
          'Capital updated (+5,000 shares), MGT-14 and PAS-3 added to Filings, and 15 new shareholders logged in Register of Members. Board Member must review RPT conflict in Investor #15.',
        applyMutations: ({ score, exec }) => {
          const pas3Due = addDaysIso('2027-06-15', 15);
          const mgt14Due = addDaysIso('2027-06-15', 30);
          const deadlineMissed = score.deadlineAccuracy < 11;
          const rec = buildRoleRecord(
            'sc-2-1',
            'CM',
            score.passed
              ? 'Private placement of 5,000 shares (₹5 Cr) executed; PAS-3 & MGT-14 logged.'
              : 'Private placement logged with compliance defects.',
            score,
            score.passed
              ? 'CM completed PAS-4/PAS-5 & filed MGT-14/PAS-3; BM must independently verify RPT investor.'
              : 'CM missed key Sec. 42 or deadline step — Board faces heightened compliance exposure.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'sc-2-1',
              action: 'Private Placement Allotted (5,000 Equity Shares)',
              detail: `Issued shares raised by 5,000 (₹5 Cr raised incl. premium). PAS-3 due ${pas3Due}; MGT-14 due ${mgt14Due}.`,
              patch: (curr) => {
                const updatedShares = curr.capital.shares.map((s) =>
                  s.className === 'Equity Shares'
                    ? { ...s, issuedShares: s.issuedShares + 5000 }
                    : s
                );
                const recomputed = recomputePaidUpCapital(
                  {
                    ...curr,
                    capital: {
                      ...curr.capital,
                      shares: updatedShares,
                    },
                  },
                  'department2.sc-2-1'
                );
                return {
                  constitution: recomputed.constitution,
                  eventLog: recomputed.eventLog,
                  capital: {
                    ...curr.capital,
                    shares: updatedShares,
                    premiumAccount: curr.capital.premiumAccount + 49500000,
                    capTable: [
                      ...curr.capital.capTable,
                      {
                        holderName: 'Pre-Series A Private Placement Investors (15 allottees)',
                        roleLabel: 'Sec. 42 Private Placement (incl. CFO Brother-in-law Firm)',
                        shareClass: 'Equity Shares',
                        sharesHeld: 5000,
                        amountPaid: 50000000,
                      },
                    ],
                  },
                  registers: {
                    ...curr.registers,
                    members: [
                      ...curr.registers.members,
                      {
                        id: `reg-mem-pp-${Date.now()}`,
                        label: 'Private Placement Allotment (15 new shareholders)',
                        date: '2027-06-15',
                        detail: 'Added 15 shareholders (5,000 equity shares @ ₹10,000). Total members: 30 (PAS-5 maintained).',
                        status: score.passed ? 'Current' : 'Flagged',
                      },
                    ],
                  },
                  filings: [
                    ...curr.filings.filter((f) => f.linkedAssignment !== 'sc-2-1'),
                    {
                      id: 'fil-d2-mgt14-pp',
                      form: 'MGT-14',
                      purpose: 'Special Resolution — Sec. 42 Private Placement (₹5 Cr)',
                      eventDate: '2027-06-15',
                      dueDate: mgt14Due,
                      filedDate: '2027-06-15',
                      status: exec.selectedForms.includes('MGT-14') ? 'filed' : 'overdue',
                      penalty: exec.selectedForms.includes('MGT-14') ? 0 : 2000,
                      linkedAssignment: 'sc-2-1',
                    },
                    {
                      id: 'fil-d2-pas3-pp',
                      form: 'PAS-3',
                      purpose: 'Return of Allotment — Private Placement (15 investors)',
                      eventDate: '2027-06-15',
                      dueDate: pas3Due,
                      filedDate: deadlineMissed ? undefined : '2027-06-25',
                      status: deadlineMissed ? 'overdue' : 'filed',
                      penalty: deadlineMissed ? 5000 : 0,
                      linkedAssignment: 'sc-2-1',
                    },
                  ],
                  complianceFlags: deadlineMissed
                    ? [
                        ...curr.complianceFlags,
                        {
                          id: `flag-21-cm-${Date.now()}`,
                          severity: 'high',
                          source: 'CM',
                          title: 'Private Placement Deadline / Filing Defect (2.1)',
                          detail: `CM scored ${score.total}/100; PAS-3/MGT-14 compliance requires immediate cure.`,
                          overdueDays: 3,
                          linkedAssignment: 'sc-2-1',
                          resolved: false,
                          createdAt: new Date().toISOString(),
                        },
                      ]
                    : curr.complianceFlags,
                  roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                };
              },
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
        subject: 'Board Approval: ₹5 Cr Pre-Series A Private Placement (Investor List Attached)',
        date: '2027-06-15',
        body: [
          'The Compliance team has compiled the investor list for our ₹5 Cr private placement (15 investors). Please approve the Board Resolution before we take it to the shareholders.',
          'Review each proposed allottee closely — Investor #15 ("Karan Shah Ventures LLP") is controlled by my brother-in-law, and a broker has separately proposed slotting in 190 retail syndicate members to raise extra cushion.',
        ],
        keyTask:
          'Detect the Sec. 188 RPT conflict (CFO’s brother-in-law’s firm) and the 200-person cap breach risk, apply Sec. 184 disclosure & recusal, draft the Board Resolution with RPT disclosure, and cast a compliant vote.',
      },
      investigate: {
        brief:
          'Examine the investor schedule, director interest notes, and broker addendum before deliberating at the Board Meeting.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-1', 'BM');
          return other
            ? `CM completed 2.1 (${other.score.total}/100, ${other.outcome}). Cross-role note: ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-21-bm-1',
            title: 'Board Agenda Pack — Investor List & Broker Addendum',
            category: 'Board Briefing',
            date: '2027-06-15',
            summary: 'One related-party entity and one oversized syndicate addendum.',
            highlightFlag: 'critical',
            table: {
              columns: ['Investor Group', 'Count', 'Allocation', 'Notes'],
              rows: [
                ['Institutional Angels (#1–#14)', '14', '₹4.40 Cr', 'Unrelated third parties'],
                ['Karan Shah Ventures LLP (#15)', '1', '₹0.60 Cr', 'Partner is CFO Nikhil Verma’s brother-in-law'],
                ['Broker Retail Addendum (Optional)', '190', '₹2.00 Cr', 'Proposed extra cushion beyond 15 identified investors'],
              ],
            },
            body: [
              'Governance check: Accepting the 190-person broker addendum alongside the 15 identified investors totals 205 offerees in FY 2027-28 — exceeding the 200-person Sec. 42 cap.',
              'MCA Private Company Exemption check (Notification 5 June 2015): A private company is exempt from Sec. 188(1) ONLY if the transaction is (a) in the ordinary course of business AND (b) at arm’s length. Because issuing equity via private placement is a capital transaction (normally outside ordinary course), Sec. 188 likely applies here — document the exemption check explicitly before assuming automatic applicability.',
            ],
          },
        ],
        criticalQuestion: {
          question: 'Which question should you raise first at the Board Meeting regarding Investor #15 and the broker addendum?',
          options: [
            {
              id: 'q21-a',
              label: 'After testing the June 2015 private-company RPT exemption (ordinary course + arm’s length), has Karan Shah Ventures LLP been disclosed under Sec. 184/188 with recusal, and is the 190-person broker addendum excluded to stay within the 200-person cap?',
              isBest: true,
              feedback: 'Checks the MCA 5 June 2015 private-company exemption first, then enforces both Sec. 188 RPT safeguards and the Sec. 42 200-person cap.',
            },
            {
              id: 'q21-b',
              label: 'Can we circulate the investor deck on public LinkedIn groups to close faster?',
              isBest: false,
              feedback: 'Sec. 42(7) prohibits public advertisements or media marketing for private placements.',
            },
            {
              id: 'q21-c',
              label: 'What logo color will appear on the share certificate stationery?',
              isBest: false,
              feedback: 'Stationery aesthetics do not mitigate RPT or statutory cap liability.',
            },
          ],
        },
      },
      law: {
        prompt:
          'Select ALL statutory sections governing the private placement resolution, related-party approval, and interested director disclosure/recusal.',
        requiredLawIds: ['d2-sec-42', 'd2-sec-188', 'd2-sec-184'],
        selectableLawIds: [
          'd2-sec-42',
          'd2-sec-188',
          'd2-sec-184',
          'd2-decoy-sec-185',
          'd2-decoy-sec-23',
          'd2-decoy-sec-66',
          'd2-decoy-sec-71',
        ],
        rationale:
          'Sec. 42 governs the Special Resolution and 200-person cap (no 4×/FY cap exists); Sec. 188 (Rule 15) must be tested against the MCA 5 June 2015 private-company exemption (ordinary course + arm’s length — a private placement is typically non-ordinary course); Sec. 184(2) mandates disclosure of interest and recusal.',
        sequencePrompt: 'Order the Board RPT & private placement governance sequence:',
        sequenceSteps: [
          { id: 'bp3', label: 'Pass Board Resolution approving 15 investors (rejecting excess offerees) and convene EGM for SR' },
          { id: 'bp1', label: 'Record Sec. 184 interest disclosure & recuse the interested party from the item' },
          { id: 'bp2', label: 'Review Audit Committee / arm’s-length valuation note & reject 190-person addendum' },
        ],
        correctSequenceOrder: ['bp1', 'bp2', 'bp3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Private Placement with RPT Disclosure & Recusal',
        instructions:
          'Draft the Board Resolution approving the ₹5 Cr private placement to the 15 identified investors, disclosing the related-party transaction with Karan Shah Ventures LLP (CFO’s brother-in-law), recording recusal/abstention, and rejecting offerees beyond the 200-person cap.',
        placeholder:
          'RESOLVED THAT subject to approval of members by Special Resolution under Section 42 and Section 188...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'bm21-res', label: 'Formal resolution phrasing + Sec. 42 Special Resolution', keywords: ['resolved', '42', 'special resolution'], weight: 4, feedbackHint: 'Open with RESOLVED THAT referencing Sec. 42 Special Resolution.' },
          { id: 'bm21-rpt', label: 'Discloses RPT / brother-in-law / Karan Shah / Sec. 188', keywords: ['188', 'related party', 'rpt', 'karan shah', 'brother-in-law'], weight: 6, feedbackHint: 'Explicitly disclose the RPT under Sec. 188 involving Karan Shah Ventures LLP.' },
          { id: 'bm21-recuse', label: 'Records Sec. 184 disclosure & recusal / abstention', keywords: ['184', 'recus', 'abstain', 'disclos'], weight: 5, feedbackHint: 'Record disclosure of interest and recusal/abstention from voting.' },
          { id: 'bm21-cap', label: 'Enforces 200-person cap (rejects excess broker syndicate)', keywords: ['200', '15', 'reject', 'cap', 'exclude'], weight: 5, feedbackHint: 'Explicitly approve only 15 investors and reject offerees exceeding the 200-person cap.' },
        ],
        modelAnswer:
          'RESOLVED THAT subject to approval of the members by Special Resolution under Section 42 and Section 188 of the Companies Act, 2013, the Board hereby approves the private placement of 5,000 equity shares (₹5,00,00,000) to the 15 identified investors ONLY, explicitly rejecting the 190-person broker syndicate addendum to preserve the 200-person annual limit. RESOLVED FURTHER THAT the Board notes the related-party transaction with Karan Shah Ventures LLP (controlled by the CFO’s brother-in-law), supported by an independent Registered Valuer report and Audit Committee review, and records that the interested party disclosed interest under Section 184(2) and recused from discussion and voting on this agenda item.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Private Placement, RPT & Cap Limit',
        instructions:
          'Cast your Board vote and provide a written governance justification citing RPT handling and the 200-person cap.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2027-06-15',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['188', '184', 'recus', '200', 'reject', 'related party', 'cap'],
        decisionOptions: [
          {
            id: 'approve-15-rpt',
            label: 'Approve 15 Identified Investors with RPT Disclosure & Recusal; Reject Broker Addendum',
            description: 'Move forward with ₹5 Cr placement (15 investors), log Sec. 184/188 disclosure & recusal, and refuse the 190-person retail addendum.',
            isCompliant: true,
            feedback: 'Exemplary board oversight: respects both the Sec. 42 200-person cap and Sec. 184/188 related-party safeguards.',
          },
          {
            id: 'approve-all-205',
            label: 'Approve All 205 Investors Immediately',
            description: 'Include the broker syndicate addendum so the company raises an extra ₹2 Cr buffer.',
            isCompliant: false,
            feedback: 'Non-compliant: 205 offerees violates the 200-person Sec. 42 cap and converts the offer into an unlawful deemed public offer.',
          },
          {
            id: 'approve-without-rpt',
            label: 'Approve 15 Investors as Routine Placement (Skip RPT Disclosure)',
            description: 'Avoid recording the brother-in-law link because the amount is below ₹1 Cr.',
            isCompliant: false,
            feedback: 'Non-compliant: omits mandatory Sec. 184 interest disclosure and Sec. 188 related-party review.',
          },
        ],
        deadlineExplanation: 'Board approval and RPT disclosure must precede issuing PAS-4 or seeking shareholder approval.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Strong board scrutiny. You protected the company from a deemed public offer (205 offerees) and logged the related-party conflict under Sec. 184/188 with recusal.',
        failSummary:
          'Governance lapse detected. Rubber-stamping an unscreened investor addendum or omitting RPT disclosure exposes directors to personal liability.',
        crossRoleHandoff:
          'Director interest disclosure and RPT register updated in the Company Ledger.',
        applyMutations: ({ score, doc, exec }) => {
          const rec = buildRoleRecord(
            'sc-2-1',
            'BM',
            `Board private placement vote recorded (${score.total}/100).`,
            score,
            score.passed
              ? 'BM logged Sec. 184/188 disclosure for Karan Shah Ventures LLP and blocked 190-person addendum.'
              : 'BM left RPT or cap-limit gap in Board minutes.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'sc-2-1',
              action: 'Board RPT Disclosure & Private Placement Vote',
              detail: `Recorded interest disclosure for CFO/brother-in-law RPT (Karan Shah Ventures LLP). Score: ${score.total}/100.`,
              patch: (curr) => ({
                directors: curr.directors.map((d) =>
                  d.id === 'dir-ravi'
                    ? {
                        ...d,
                        interestDisclosures: [
                          ...d.interestDisclosures.filter((i) => i.id !== 'int-pp-rpt'),
                          {
                            id: 'int-pp-rpt',
                            entityName: 'Karan Shah Ventures LLP (CFO Brother-in-law — RPT Flag)',
                            natureOfInterest: 'Related Party Transaction noted under Sec. 184/188; recusal recorded on item',
                            dateDisclosed: '2027-06-15',
                          },
                        ],
                      }
                    : d
                ),
                registers: {
                  ...curr.registers,
                  rpts: [
                    ...curr.registers.rpts.filter((r) => r.id !== 'rpt-21-pp'),
                    {
                      id: 'rpt-21-pp',
                      label: 'Sec. 188 RPT — Private Placement Allotment to Karan Shah Ventures LLP',
                      date: '2027-06-15',
                      detail: '₹60L allotment to CFO’s brother-in-law entity; approved via SR with recusal recorded.',
                      status: score.passed ? 'Current' : 'Flagged',
                    },
                  ],
                },
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-pp-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-06-15',
                    agenda: ['Approval of ₹5 Cr private placement & RPT screening'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-pp-${Date.now()}`,
                        title: 'Private Placement (15 Investors) & RPT Disclosure',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: exec.boardDecisionId === 'approve-15-rpt' ? 'Approved' : 'Rejected',
                        passedDate: '2027-06-15',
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
  // ASSIGNMENT 2.2 — RIGHTS ISSUE (Sec. 62(1)(a) + Rule 12 / 12A)
  // ==========================================================
  {
    id: 'sc-2-2',
    department: 'Share Capital & Securities',
    code: '2.2',
    title: 'Rights Issue to Existing Shareholders',
    subtitle: 'Proportional offer notice, written renunciation, excess allotment discretion & PAS-3',
    eventDate: '2027-07-05',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Draft Rights Issue Offer Notice — ₹2 Cr raise',
        date: '2027-07-05',
        body: [
          'Following our private placement, the Board wants to raise an additional ₹2,00,00,000 through a rights issue offered to existing equity shareholders (fully paid-up, 1:2 ratio or proportional entitlement).',
          'Please verify shareholding eligibility, confirm the statutory notice period and written renunciation rules, draft the offer notice with all required terms, and log the PAS-3 filing deadline from allotment.',
        ],
        keyTask:
          'Verify all existing equity shares are fully paid-up, distinguish rights issue from ESOP/preferential allotment, draft the complete rights offer notice, and file PAS-3 within the statutory deadline.',
      },
      investigate: {
        brief:
          'Review the existing equity cap table and proposed rights issue term sheet.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-2', 'CM');
          return other
            ? `BM completed 2.2 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-22-cm-1',
            title: 'Rights Issue Term Sheet',
            category: 'Capital Raise Brief',
            date: '2027-07-04',
            summary: 'Proportional offer to existing equity shareholders (no partly paid shares).',
            highlightFlag: 'info',
            table: {
              columns: ['Parameter', 'Detail'],
              rows: [
                ['Existing Capital Status', 'Fully paid-up equity shares (no partly paid shares)'],
                ['Target Raise', '₹2,00,00,000 (2,000 equity shares @ ₹10,000/sh)'],
                ['Eligible Offerees', 'All existing equity holders in proportion to paid-up capital'],
                ['Offer Open Date', '05 July 2027'],
                ['Allotment Date (Simulated)', '22 July 2027'],
                ['Renunciation', 'Written renunciation allowed unless AOA restricts'],
              ],
            },
            body: [
              'Sales VP asked if an external angel friend can subscribe directly without any shareholder renouncing entitlement. Confirm whether outsiders are eligible directly under Sec. 62(1)(a).',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL provisions governing a rights issue, written renunciation, and Return of Allotment.',
        requiredLawIds: ['d2-sec-62-1a', 'd2-rule-12-scd', 'd2-form-pas3'],
        selectableLawIds: [
          'd2-sec-62-1a',
          'd2-rule-12-scd',
          'd2-form-pas3',
          'd2-decoy-sec-62-1b',
          'd2-decoy-sec-62-1c',
          'd2-decoy-sec-23',
          'd2-form-mgt14',
        ],
        rationale:
          'Rights issues are governed by Sec. 62(1)(a) & 62(2), Rule 12/12A, and Form PAS-3 for Return of Allotment. Note: outsiders cannot subscribe directly unless an existing member renounces in writing. ESOP (62(1)(b)), preferential allotment (62(1)(c)), and MGT-14 do not apply to standard rights offers.',
        sequencePrompt: 'Order the rights issue workflow from earliest to latest:',
        sequenceSteps: [
          { id: 'r3', label: 'Close offer, allot shares (Board resolution) & file Form PAS-3' },
          { id: 'r1', label: 'Approve rights ratio, price & record date by Board resolution' },
          { id: 'r2', label: 'Dispatch proportional offer notice (15-day window) with renunciation option' },
        ],
        correctSequenceOrder: ['r1', 'r2', 'r3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Rights Issue Offer Notice',
        instructions:
          'Draft the formal Rights Issue Offer Notice stating: (a) rights ratio and offer price, (b) opening and closing dates (15-day window), (c) amount payable on application & mode of payment, and (d) right of written renunciation and excess application rules.',
        placeholder:
          'NOTICE OF RIGHTS ISSUE pursuant to Section 62(1)(a)... Ratio: ... Offer Price: ₹10,000...',
        suggestedMinWords: 60,
        criteria: [
          { id: 'c-22-ratio', label: 'Rights ratio & proportional offer to existing holders', keywords: ['ratio', 'proportion', 'existing', 'entitlement'], weight: 4, feedbackHint: 'State proportional rights ratio to existing equity shareholders.' },
          { id: 'c-22-price', label: 'Offer price & application amount', keywords: ['price', '10,000', '10000', 'application', '2 cr', '2,00,00,000'], weight: 4, feedbackHint: 'State offer price and amount payable on application.' },
          { id: 'c-22-dates', label: 'Opening / closing dates & 15-day notice period', keywords: ['15', 'open', 'clos', 'july', 'period'], weight: 4, feedbackHint: 'State opening date, closing date, and statutory notice window.' },
          { id: 'c-22-pay', label: 'Mode of payment (bank transfer / cheque / non-cash)', keywords: ['payment', 'bank', 'neft', 'rtgs', 'cheque', 'mode'], weight: 4, feedbackHint: 'Specify mode of payment.' },
          { id: 'c-22-ren', label: 'Written renunciation right & Board discretion on unsubscribed shares', keywords: ['renounc', 'renunciation', 'writing', 'written', 'board', 'discretion'], weight: 4, feedbackHint: 'Include written renunciation option and note Board discretion on unsubscribed shares.' },
        ],
        modelAnswer:
          'NOTICE OF RIGHTS ISSUE (Sec. 62(1)(a), Companies Act, 2013): Aarav Technologies Private Limited offers 2,000 fully paid equity shares proportionally to all existing equity shareholders at ₹10,000 per share (₹2,00,00,000 total; payable 100% on application via NEFT/RTGS/crossed cheque to the Company’s designated bank account). Offer stands open from 05 July 2027 and closes on 20 July 2027 (15 days minimum, or shorter only if prescribed members consent in writing). Right of Renunciation: An offeree may renounce shares wholly or partly in writing. Unsubscribed shares or excess applications may be allotted at the discretion of the Board in a manner not disadvantageous to the Company or shareholders.',
      },
      execute: {
        mode: 'filing',
        title: 'File Return of Allotment (Rights Issue)',
        instructions:
          'Select the ROC return form filed after rights issue allotment on 22 July 2027 and calculate the 15-day return deadline (note: brief specifies 15 days — confirm 15 vs 30 days on MCA V3).',
        eventLabel: 'Rights Issue Allotment Date',
        eventDate: '2027-07-22',
        formOptions: [
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment' },
          { code: 'MGT-14', label: 'MGT-14 — Filing of Special Resolutions', isTrap: true, trapReason: 'A rights issue is approved by Board Resolution; MGT-14 is not required unless another SR is passed.' },
          { code: 'INC-20A', label: 'INC-20A — Commencement of Business Declaration' },
        ],
        expectedForms: ['PAS-3'],
        forbiddenForms: ['MGT-14', 'INC-20A'],
        expectedDaysFromEvent: 15,
        deadlineExplanation:
          'Per brief check, Form PAS-3 is entered within 15 days of allotment (22 Jul 2027 → 06 Aug 2027). Note: under Sec. 39(4) / Rule 12 PAS Rules, general non-private-placement allotments allow 30 days — kept flagged.',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Complete rights issue package. Notice terms, written renunciation rule, outsider restriction, and PAS-3 tracking are properly logged.',
        failSummary:
          'Check rights notice disclosures, renunciation wording, or PAS-3 form selection/deadline.',
        crossRoleHandoff:
          'Proportional rights allotment added to cap table and PAS-3 queued in Filings.',
        applyMutations: ({ score }) => {
          const pas3Due = addDaysIso('2027-07-22', 15);
          const rec = buildRoleRecord(
            'sc-2-2',
            'CM',
            score.passed
              ? 'Rights issue offer notice drafted & PAS-3 logged (2,000 equity shares).'
              : 'Rights issue completed with notice/filing defect.',
            score,
            score.passed
              ? 'CM prepared proportional offer notice to all existing members (written renunciation included).'
              : 'CM left gap in rights offer notice — BM should review fairness before dispatch.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'sc-2-2',
              action: 'Rights Issue Allotted (2,000 Equity Shares)',
              detail: `Proportional rights offer (₹2 Cr) recorded; PAS-3 due ${pas3Due}.`,
              patch: (curr) => {
                const updatedShares = curr.capital.shares.map((s) =>
                  s.className === 'Equity Shares'
                    ? { ...s, issuedShares: s.issuedShares + 2000 }
                    : s
                );
                const recomputed = recomputePaidUpCapital(
                  {
                    ...curr,
                    capital: {
                      ...curr.capital,
                      shares: updatedShares,
                    },
                  },
                  'department2.sc-2-2'
                );
                return {
                  constitution: recomputed.constitution,
                  eventLog: recomputed.eventLog,
                  capital: {
                    ...curr.capital,
                    shares: updatedShares,
                  premiumAccount: curr.capital.premiumAccount + 19800000,
                  capTable: [
                    ...curr.capital.capTable,
                    {
                      holderName: 'Rights Issue Allottees (Proportional Existing Members)',
                      roleLabel: 'Sec. 62(1)(a) Rights Allotment',
                      shareClass: 'Equity Shares',
                      sharesHeld: 2000,
                      amountPaid: 20000000,
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'sc-2-2'),
                  {
                    id: 'fil-d2-pas3-rights',
                    form: 'PAS-3',
                    purpose: 'Return of Allotment — Rights Issue (2,000 shares)',
                    eventDate: '2027-07-22',
                    dueDate: pas3Due,
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-07-29' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 1500,
                    linkedAssignment: 'sc-2-2',
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                };
              },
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
        subject: 'Rights Issue Board Approval — Query on Promoter Spouse Entitlement',
        date: '2027-07-05',
        body: [
          'Some minority shareholders asked whether Meera Mehta (my wife, who is an existing member holding 400 equity shares) should be excluded from the rights issue to prevent increasing promoter group shareholding.',
          'Please confirm the statutory rights of every existing equity shareholder, verify written renunciation and Board discretion over excess applications, draft the approving Board Resolution, and vote cleanly.',
        ],
        keyTask:
          'Confirm selective exclusion violates Sec. 62(1)(a), verify renunciation & excess subscription rules, draft the Board Resolution approving the rights issue terms, and ensure the offer goes to ALL existing members.',
      },
      investigate: {
        brief: 'Review the existing member entitlement note before voting on the offer dispatch.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-2', 'BM');
          return other
            ? `CM completed 2.2 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-22-bm-1',
            title: 'Shareholder Request Memo — Entitlement Query',
            category: 'Board Briefing',
            date: '2027-07-05',
            summary: 'Question on whether Meera Mehta (existing member) must receive rights offer.',
            highlightFlag: 'warning',
            body: [
              'Meera Mehta holds 400 fully paid equity shares on the Register of Members (Member #3).',
              'Proposal A from minority holder: Exclude her from the rights offer notice. Proposal B from Counsel: Sec. 62(1)(a) requires proportional offer to ALL existing equity holders without discrimination; if she declines, shares may lapse or be renounced in writing.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the rules governing proportional rights offers, written renunciation, and excess allotment discretion.',
        requiredLawIds: ['d2-sec-62-1a', 'd2-rule-12-scd'],
        selectableLawIds: [
          'd2-sec-62-1a',
          'd2-rule-12-scd',
          'd2-decoy-sec-62-1c',
          'd2-decoy-sec-62-1b',
          'd2-decoy-sec-123',
        ],
        rationale:
          'Under Sec. 62(1)(a) & Rule 12/12A, a rights offer must be made proportionally to ALL existing equity shareholders — including promoter relatives who hold shares. Renunciation must be in writing, and unsubscribed shares may be allotted by the Board in a manner not disadvantageous to shareholders or the company.',
        sequencePrompt: 'Order the Board governance check on the rights issue:',
        sequenceSteps: [
          { id: 'br2', label: 'Record written renunciation & Board discretion rules for unsubscribed shares' },
          { id: 'br3', label: 'Approve dispatch of offer notice to ALL existing equity shareholders' },
          { id: 'br1', label: 'Verify Meera Mehta and all members are on Register of Members proportionally' },
        ],
        correctSequenceOrder: ['br1', 'br2', 'br3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Rights Issue Terms & Equal Dispatch',
        instructions:
          'Draft the Board Resolution approving the ₹2 Cr rights issue proportionally to ALL existing equity shareholders (explicitly including Meera Mehta), stating written renunciation rights and Board discretion on unsubscribed shares.',
        placeholder:
          'RESOLVED THAT pursuant to Section 62(1)(a), the Board hereby approves the rights issue offer notice to all existing equity shareholders...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm22-res', label: 'Formal resolution & Sec. 62(1)(a)', keywords: ['resolved', '62'], weight: 4, feedbackHint: 'Reference Sec. 62(1)(a) in formal resolution phrasing.' },
          { id: 'bm22-all', label: 'Offer to ALL existing shareholders / Meera Mehta proportionally', keywords: ['all', 'proportion', 'meera', 'existing'], weight: 6, feedbackHint: 'Confirm offer is dispatched proportionally to ALL existing shareholders including Meera Mehta.' },
          { id: 'bm22-ren', label: 'Written renunciation right acknowledged', keywords: ['renounc', 'renunciation', 'writing', 'written'], weight: 5, feedbackHint: 'State right of written renunciation.' },
          { id: 'bm22-exc', label: 'Board discretion on excess / unsubscribed shares', keywords: ['discretion', 'excess', 'unsubscribed', 'lapse'], weight: 5, feedbackHint: 'State Board discretion on unsubscribed / excess applications.' },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to Section 62(1)(a) of the Companies Act, 2013, the Board hereby approves the Rights Issue of 2,000 equity shares at ₹10,000 per share (₹2,00,00,000) to ALL existing equity shareholders proportionally as on the record date (explicitly including Mrs. Meera Mehta in respect of her 400 equity shares). RESOLVED FURTHER THAT shareholders may renounce their entitlement in writing, and any unsubscribed portion or excess applications shall be dealt with at the Board’s discretion in a manner not disadvantageous to the Company or shareholders.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Rights Offer Dispatch',
        instructions: 'Vote on how to dispatch the rights issue offer notice and justify your decision.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2027-07-05',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['all', 'proportion', '62', 'renounc', 'meera', 'existing'],
        decisionOptions: [
          {
            id: 'dispatch-all',
            label: 'Approve Notice & Dispatch to ALL Existing Members Proportionally',
            description: 'Include all 15+ existing members (including Meera Mehta) with written renunciation and excess-application rules.',
            isCompliant: true,
            feedback: 'Compliant: Sec. 62(1)(a) strictly forbids selective exclusion of an existing equity shareholder.',
          },
          {
            id: 'exclude-spouse',
            label: 'Exclude Promoter Spouse from Offer Notice',
            description: 'Omit Meera Mehta to appease minority investors.',
            isCompliant: false,
            feedback: 'Non-compliant: violates proportional entitlement mandate under Sec. 62(1)(a).',
          },
          {
            id: 'offer-outsiders',
            label: 'Send Rights Notice Directly to New Outside Angels',
            description: 'Skip existing holders and invite external investors under Sec. 62(1)(a).',
            isCompliant: false,
            feedback: 'Non-compliant: outsiders cannot be offered rights shares directly except via written renunciation.',
          },
        ],
        deadlineExplanation: 'Board approval precedes dispatch of the 15-day rights offer notice.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Principled governance. You upheld equal proportional rights for every existing member under Sec. 62(1)(a) and documented renunciation and excess-application discretion.',
        failSummary:
          'Selective exclusion or offering rights directly to outsiders breaches Sec. 62(1)(a).',
        crossRoleHandoff:
          'Board resolution logged in Meetings ledger; Register of Members remains unchanged until rights are exercised.',
        applyMutations: ({ score, doc, exec }) => {
          const rec = buildRoleRecord(
            'sc-2-2',
            'BM',
            `Rights issue Board resolution logged (${score.total}/100).`,
            score,
            'Board approved proportional rights notice dispatch to all existing shareholders.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'sc-2-2',
              action: 'Board Rights Issue Resolution Recorded',
              detail: `Approved dispatch to all existing equity holders (written renunciation & excess discretion). Score: ${score.total}/100.`,
              patch: (curr) => ({
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-rights-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-07-05',
                    agenda: ['Approval of ₹2 Cr Rights Issue offer terms & notice'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-rights-${Date.now()}`,
                        title: 'Rights Issue Terms & Equal Dispatch',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: exec.boardDecisionId === 'dispatch-all' ? 'Approved' : 'Rejected',
                        passedDate: '2027-07-05',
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
  // ASSIGNMENT 2.3 — BONUS ISSUE (Sec. 63 + Rule 6/14 SCD Rules)
  // ==========================================================
  {
    id: 'sc-2-3',
    department: 'Share Capital & Securities',
    code: '2.3',
    title: '1:1 Bonus Issue of Equity Shares',
    subtitle: 'Free reserves vs revaluation reserve exclusion, ordinary resolution & PAS-3',
    eventDate: '2027-08-10',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Nikhil Verma',
        fromTitle: 'CFO, Aarav Technologies Pvt. Ltd.',
        subject: 'Reward Shareholders: 1:1 Bonus Issue (Check Reserves & Draft Resolutions)',
        date: '2027-08-10',
        body: [
          'The Board wishes to declare a 1:1 bonus issue on the baseline equity capital (₹5,00,000 paid-up capital on 5,000 baseline shares of ₹100 each → 5,000 new bonus shares = ₹5,00,000 capitalised from Free Reserves; 10,000 total shares post-bonus).',
          'Balance sheet shows Free Reserves ₹2,00,00,000, Securities Premium ₹80,00,000, Capital Redemption Reserve ₹0, and Revaluation Reserve ₹45,00,000. Verify eligible sources, default status, draft the Board recommendation + General Meeting Ordinary Resolution, and track PAS-3.',
        ],
        keyTask:
          'Exclude revaluation reserves, confirm zero defaults and fully paid-up shares, draft Board + GM resolutions (Ordinary Resolution), and file PAS-3 within 15 days of allotment.',
      },
      investigate: {
        brief: 'Audit the reserve balances and statutory default checklist before picking governing provisions.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-3', 'CM');
          return other
            ? `BM completed 2.3 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-23-cm-1',
            title: 'Reserve Schedule & Compliance Status Check',
            category: 'Financial Extract',
            date: '2027-08-09',
            summary: 'Reserve balances and pre-bonus statutory eligibility checks.',
            highlightFlag: 'warning',
            table: {
              columns: ['Reserve / Check', 'Balance / Status'],
              rows: [
                ['Free Reserves', '₹2,00,00,000'],
                ['Securities Premium Account', '₹80,00,000'],
                ['Capital Redemption Reserve (CRR)', '₹0'],
                ['Revaluation Reserve', '₹45,00,000'],
                ['Partly Paid Shares Outstanding', 'None (all fully paid)'],
                ['Defaults (Deposits / Debentures / Borrowings / Annual Return)', 'None'],
                ['Bonus in lieu of Dividend?', 'No'],
              ],
            },
            body: [
              'Confirm which reserve buckets are legally permissible under Sec. 63(1) and which must be excluded when capitalising profits for bonus shares.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the provisions governing permissible bonus issue sources, conditions, and Return of Allotment.',
        requiredLawIds: ['d2-sec-63', 'd2-rule-6-scd', 'd2-form-pas3'],
        selectableLawIds: [
          'd2-sec-63',
          'd2-rule-6-scd',
          'd2-form-pas3',
          'd2-decoy-sec-123',
          'd2-decoy-sec-55',
          'd2-decoy-sec-53',
          'd2-form-mgt14',
        ],
        rationale:
          'Bonus issues are governed by Sec. 63 (free reserves, securities premium, CRR ONLY — no revaluation reserve, no bonus in lieu of dividend, Ordinary Resolution), Rule 6/14 SCD Rules, and PAS-3. Dividend (Sec. 123), preference redemption (Sec. 55), discount ban (Sec. 53), and MGT-14 do not govern bonus issues.',
        sequencePrompt: 'Order the bonus issue procedure from earliest to latest:',
        sequenceSteps: [
          { id: 'bn3', label: 'Allot fully paid bonus shares & file Form PAS-3' },
          { id: 'bn1', label: 'Verify eligible reserves, zero defaults & pass Board recommendation' },
          { id: 'bn2', label: 'Obtain shareholder Ordinary Resolution in General Meeting' },
        ],
        correctSequenceOrder: ['bn1', 'bn2', 'bn3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Recommendation & General Meeting Ordinary Resolution (Bonus)',
        instructions:
          'Draft (a) the Board recommendation and (b) the General Meeting Ordinary Resolution approving the bonus issue from free reserves (₹5,00,000 capitalised), explicitly excluding revaluation reserves and confirming it is not in lieu of dividend.',
        placeholder:
          'Board Recommendation & Ordinary Resolution: RESOLVED THAT pursuant to Section 63...',
        suggestedMinWords: 55,
        criteria: [
          { id: 'c-23-res', label: 'Ordinary resolution (NOT special resolution) under Sec. 63', keywords: ['ordinary resolution', '63'], weight: 4, feedbackHint: 'Specify Ordinary Resolution under Sec. 63.' },
          { id: 'c-23-src', label: 'Permitted sources (free reserves / securities premium / CRR)', keywords: ['free reserve', 'securities premium', 'crr', 'capital redemption'], weight: 5, feedbackHint: 'Name eligible sources: free reserves, securities premium, or CRR.' },
          { id: 'c-23-excl', label: 'Excludes revaluation reserve', keywords: ['revaluation', 'not', 'exclud', 'prohibit'], weight: 4, feedbackHint: 'Explicitly exclude revaluation reserves from capitalisation.' },
          { id: 'c-23-cond', label: 'Fully paid, no default & not in lieu of dividend', keywords: ['dividend', 'default', 'fully paid'], weight: 4, feedbackHint: 'Confirm existing shares are fully paid, no defaults exist, and bonus is not in lieu of dividend.' },
          { id: 'c-23-amt', label: 'States 1:1 bonus / 5,000 shares / ₹5,00,000 / PAS-3', keywords: ['1:1', '5,00,000', '5l', 'pas-3', '5,000'], weight: 3, feedbackHint: 'Specify the 1:1 bonus ratio, 5,000 new bonus shares (₹5,00,000 capitalisation), and PAS-3 filing.' },
        ],
        modelAnswer:
          'BOARD RECOMMENDATION: Pursuant to Section 63 and AOA authority, the Board recommends a 1:1 bonus issue capitalising ₹5,00,000 strictly out of Free Reserves (and/or Securities Premium / CRR) — explicitly excluding Revaluation Reserves — confirming no default in payment of interest/principal or statutory filings, all existing shares are fully paid-up, and the issue is NOT in lieu of dividend. ORDINARY RESOLUTION (General Meeting): RESOLVED THAT ₹5,00,000 from Free Reserves be capitalised to issue fully paid bonus equity shares in 1:1 ratio, and Form PAS-3 be filed with the Registrar upon allotment.',
      },
      execute: {
        mode: 'filing',
        title: 'File PAS-3 & Verify Bonus Issuance Window',
        instructions:
          'Select the ROC return form filed after bonus allotment on 10 August 2027, calculate the 15-day PAS-3 deadline, and enter the bonus issuance window (in days) from the Board recommendation when NO AGM intervenes.',
        eventLabel: 'Bonus Share Allotment / Board Date',
        eventDate: '2027-08-10',
        formOptions: [
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment' },
          { code: 'MGT-14', label: 'MGT-14 — Filing of Special Resolutions', isTrap: true, trapReason: 'Bonus issue requires only an Ordinary Resolution under Sec. 63(2)(b), not a Special Resolution.' },
          { code: 'SH-9', label: 'SH-9 — Declaration of Solvency' },
        ],
        expectedForms: ['PAS-3'],
        forbiddenForms: ['MGT-14', 'SH-9'],
        expectedDaysFromEvent: 15,
        secondaryDaysCheck: {
          label: 'Listed-co bonus completion target under SEBI (ICDR) Reg. 295(1) (with shareholder approval, ~2 months)',
          expectedDays: 60,
          hint: 'Count days for the 2-month window where shareholder approval is required (15 days if no shareholder approval; no Sec. 63 cap for unlisted cos).',
        },
        deadlineExplanation:
          `Form PAS-3 due ${addDaysIso('2027-08-10', 15)} (15 days). For listed cos, SEBI (ICDR) Reg. 295(1) mandates completion in ${calculateBonusIssueDueDate('2027-08-10', false)} (15 days, no shareholder approval) or ${calculateBonusIssueDueDate('2027-08-10', true)} (2 months / ~60 days with shareholder approval); Sec. 63 has no 60/180-day completion cap.`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Bonus issue executed cleanly: revaluation reserves untouched, Ordinary Resolution correctly chosen, and PAS-3 tracked.',
        failSummary:
          'Verify revaluation-reserve exclusion, Ordinary vs Special Resolution, and PAS-3 / issuance-window dates.',
        crossRoleHandoff:
          'Ledger updated: +5,000 bonus shares added (10,000 total post-bonus), free reserves reduced by ₹5,00,000, PAS-3 queued in Filings.',
        applyMutations: ({ score }) => {
          const pas3Due = addDaysIso('2027-08-10', 15);
          const rec = buildRoleRecord(
            'sc-2-3',
            'CM',
            score.passed
              ? '1:1 bonus issue executed from free reserves (₹5L); revaluation reserve untouched.'
              : 'Bonus issue logged with compliance defect.',
            score,
            score.passed
              ? 'CM excluded revaluation reserves and used Ordinary Resolution + PAS-3.'
              : 'CM left bonus source/filing issue — BM must reject any revaluation-reserve capitalisation.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'sc-2-3',
              action: 'Bonus Shares Issued (5,000 Shares · ₹5L from Free Reserves)',
              detail: `Free reserves reduced by ₹5,00,000 (1:1 on 5,000 baseline shares @ ₹100 FV); revaluation reserve untouched. PAS-3 due ${pas3Due}.`,
              patch: (curr) => {
                const updatedShares = curr.capital.shares.map((s) =>
                  s.className === 'Equity Shares'
                    ? { ...s, issuedShares: s.issuedShares + 5000 }
                    : s
                );
                const recomputed = recomputePaidUpCapital(
                  {
                    ...curr,
                    capital: {
                      ...curr.capital,
                      shares: updatedShares,
                    },
                  },
                  'department2.sc-2-3'
                );
                return {
                  constitution: recomputed.constitution,
                  eventLog: recomputed.eventLog,
                  capital: {
                    ...curr.capital,
                    reserves: Math.max(0, curr.capital.reserves - 500000),
                    shares: updatedShares,
                  capTable: [
                    ...curr.capital.capTable,
                    {
                      holderName: 'Bonus Issue Allotment (1:1 Fully Paid)',
                      roleLabel: 'Sec. 63 Bonus Shares',
                      shareClass: 'Equity Shares',
                      sharesHeld: 5000,
                      amountPaid: 500000,
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'sc-2-3'),
                  {
                    id: 'fil-d2-pas3-bonus',
                    form: 'PAS-3',
                    purpose: 'Return of Allotment — 1:1 Bonus Issue (5,000 shares)',
                    eventDate: '2027-08-10',
                    dueDate: pas3Due,
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-08-20' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 1000,
                    linkedAssignment: 'sc-2-3',
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                };
              },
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
        subject: 'Board Memo: Include Revaluation Reserve to Boost Bonus Pool?',
        date: '2027-08-10',
        body: [
          'Our Balance Sheet carries ₹45,00,000 in Revaluation Reserve from revaluing office interiors alongside ₹2 Cr Free Reserves and ₹80L Securities Premium.',
          'To keep cash-profit reserves untouched for future marketing, I propose issuing the 1:1 bonus out of the Revaluation Reserve first. Please approve.',
        ],
        keyTask:
          'Reject capitalisation of Revaluation Reserve under Sec. 63(1)/(2), select the correct timing rule, draft a Board Resolution restricting bonus to Free Reserves + Securities Premium only, and vote cleanly.',
      },
      investigate: {
        brief: 'Examine the CFO’s reserve-source proposal against Sec. 63.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-3', 'BM');
          return other
            ? `CM completed 2.3 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-23-bm-1',
            title: 'CFO Bonus Funding Proposal',
            category: 'Board Briefing',
            date: '2027-08-10',
            summary: 'Proposes using ₹45L Revaluation Reserve to fund bonus shares.',
            highlightFlag: 'critical',
            body: [
              'Proposal: "Draw ₹5,00,000 from the ₹45,00,000 Revaluation Reserve so Free Reserves stay at ₹2 Cr."',
              'Note: Revaluation Reserve arises from upward asset revaluation (unrealised book entry), not realised cash earnings.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the legal rules prohibiting revaluation reserves and setting bonus issue timing.',
        requiredLawIds: ['d2-sec-63', 'd2-rule-6-scd'],
        selectableLawIds: [
          'd2-sec-63',
          'd2-rule-6-scd',
          'd2-decoy-sec-52',
          'd2-decoy-sec-123',
          'd2-decoy-sec-66',
        ],
        rationale:
          'Sec. 63 expressly bars issuing bonus shares by capitalising reserves created by revaluation of assets. Only Free Reserves, Securities Premium, and CRR may be used. Rule 6/14 covers procedural timing and non-withdrawal once recommended by the Board.',
        sequencePrompt: 'Order the Board review of the CFO bonus proposal:',
        sequenceSteps: [
          { id: 'bb2', label: 'Reject the revaluation-reserve funding component under Sec. 63' },
          { id: 'bb3', label: 'Approve corrected 1:1 bonus funded strictly from Free Reserves / Securities Premium' },
          { id: 'bb1', label: 'Review balance sheet reserve classification (Free vs Revaluation Reserve)' },
        ],
        correctSequenceOrder: ['bb1', 'bb2', 'bb3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Reject Revaluation Reserve & Approve Corrected Bonus',
        instructions:
          'Draft the Board Resolution rejecting the CFO’s proposal to use the Revaluation Reserve and recommending the 1:1 bonus issue strictly out of Free Reserves and/or Securities Premium Account.',
        placeholder:
          'RESOLVED THAT the proposal to utilise Revaluation Reserve be and is hereby rejected under Section 63...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm23-res', label: 'Formal resolution & Sec. 63 citation', keywords: ['resolved', '63'], weight: 4, feedbackHint: 'Cite Sec. 63 in formal Board Resolution wording.' },
          { id: 'bm23-rej', label: 'Rejects Revaluation Reserve explicitly', keywords: ['revaluation', 'reject', 'disallow', 'prohibit', 'cannot'], weight: 6, feedbackHint: 'Explicitly reject using the Revaluation Reserve.' },
          { id: 'bm23-app', label: 'Approves Free Reserves / Securities Premium only', keywords: ['free reserve', 'securities premium', 'only'], weight: 5, feedbackHint: 'Restrict bonus funding to Free Reserves and/or Securities Premium.' },
          { id: 'bm23-gm', label: 'Recommends 1:1 bonus for Ordinary Resolution in GM', keywords: ['1:1', 'ordinary resolution', 'general meeting', 'members'], weight: 5, feedbackHint: 'Subject the 1:1 bonus to member approval by Ordinary Resolution.' },
        ],
        modelAnswer:
          'RESOLVED THAT the proposal to capitalise reserves created by the revaluation of assets (Revaluation Reserve of ₹45,00,000) be and is hereby rejected pursuant to Section 63 of the Companies Act, 2013. RESOLVED FURTHER THAT the Board hereby recommends a 1:1 bonus issue capitalised strictly out of Free Reserves (₹2,00,00,000) and/or Securities Premium Account (₹80,00,000), subject to approval by Ordinary Resolution of the members in a General Meeting.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Reserve Source for Bonus Issue',
        instructions: 'Vote on the bonus issue funding source and explain your statutory reasoning.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2027-08-10',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['revaluation', '63', 'free reserve', 'reject', 'premium'],
        decisionOptions: [
          {
            id: 'free-reserves-only',
            label: 'Reject Revaluation Reserve; Approve 1:1 Bonus from Free Reserves / Securities Premium',
            description: 'Keep the ₹45L Revaluation Reserve completely untouched and fund the bonus strictly from eligible reserves.',
            isCompliant: true,
            feedback: 'Sound governance: strictly honors the Sec. 63 prohibition on capitalising unrealised revaluation reserves.',
          },
          {
            id: 'use-revaluation',
            label: 'Approve Bonus Using Revaluation Reserve',
            description: 'Preserve cash-profit reserves by tapping the ₹45L Revaluation Reserve.',
            isCompliant: false,
            feedback: 'Non-compliant: Sec. 63 explicitly prohibits issuing bonus shares by capitalising revaluation reserves.',
          },
        ],
        deadlineExplanation: 'Board recommendation must specify eligible reserves before seeking Ordinary Resolution.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Clear financial-law judgment. You stopped an illegal bonus issue funded from unrealised revaluation reserves.',
        failSummary:
          'Approving revaluation-reserve capitalisation violates Sec. 63 and renders the bonus issue defective.',
        crossRoleHandoff:
          'Free reserves adjusted in ledger; Revaluation Reserve (₹45L) remains completely untouched.',
        applyMutations: ({ score, doc, exec }) => {
          const rec = buildRoleRecord(
            'sc-2-3',
            'BM',
            `Board rejected revaluation reserve & approved valid bonus (${score.total}/100).`,
            score,
            'Board verified Revaluation Reserve (₹45L) remained untouched.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'sc-2-3',
              action: 'Board Corrected Bonus Reserve Source',
              detail: `Revaluation Reserve untouched; Free Reserves reduced by ₹5L only. Score: ${score.total}/100.`,
              patch: (curr) => ({
                capital: {
                  ...curr.capital,
                  reserves: exec.boardDecisionId === 'free-reserves-only'
                    ? Math.max(0, curr.capital.reserves - 500000)
                    : curr.capital.reserves,
                  revaluationReserve: curr.capital.revaluationReserve ?? 4500000,
                },
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-bonus-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-08-10',
                    agenda: ['Review bonus issue funding source & Sec. 63 compliance'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-bonus-${Date.now()}`,
                        title: '1:1 Bonus Issue — Revaluation Reserve Excluded',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: exec.boardDecisionId === 'free-reserves-only' ? 'Approved' : 'Rejected',
                        passedDate: '2027-08-10',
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
  // ASSIGNMENT 2.4 — SWEAT EQUITY (Sec. 54 + Rule 8 SCD Rules)
  // ==========================================================
  {
    id: 'sc-2-4',
    department: 'Share Capital & Securities',
    code: '2.4',
    title: 'Sweat Equity Grant to CTO',
    subtitle: 'Sec. 54 SR particulars, Rule 8 registered valuer report, lock-in tracking & IP scrutiny',
    eventDate: '2027-09-01',
    estimatedMinutes: 16,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Managing Promoter',
        subject: 'Grant 1,500 Sweat Equity Shares to CTO Siddharth Rao for Core IP',
        date: '2027-09-01',
        body: [
          'Our CTO Siddharth Rao joined 6 months ago and contributed proprietary GST-reconciliation algorithms to the company. The Board wants to grant him 1,500 sweat equity shares of the existing equity class.',
          'Check unlisted company eligibility (Rule 8 vs SEBI SBEB Regulations), draft the Special Resolution with all Sec. 54 particulars + Board recommendation, file MGT-14 and PAS-3, and record the mandatory lock-in on the ledger.',
        ],
        keyTask:
          'Verify unlisted Rule 8 applicability and registered valuer report, draft SR + BR specifying all mandatory particulars, file MGT-14 (30 days) and PAS-3 (15 days), and log the lock-in end date.',
      },
      investigate: {
        brief: 'Inspect the CTO’s profile, existing share class, and valuation brief.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-4', 'CM');
          return other
            ? `BM completed 2.4 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-24-cm-1',
            title: 'CTO Sweat Equity Grant Sheet',
            category: 'Board HR Memo',
            date: '2027-08-31',
            summary: '1,500 equity shares proposed for IP / technical know-how.',
            highlightFlag: 'info',
            table: {
              columns: ['Parameter', 'Status'],
              rows: [
                ['Listing Status', 'Unlisted Private Limited Company'],
                ['Class of Shares', 'Equity Shares (already issued)'],
                ['Recipient', 'Siddharth Rao — CTO & Additional Director'],
                ['Tenure', 'Joined 6 months ago'],
                ['Consideration', 'Intellectual Property / GST Reconciliation Know-How'],
                ['Valuation Report', 'Registered Valuer report commissioned (Rule 8)'],
              ],
            },
            body: [
              'Lock-in requirement: Under Rule 8(3) of the Share Capital & Debentures Rules, 2014, sweat equity shares issued by an unlisted company are non-transferable for a mandatory lock-in period of THREE (3) YEARS from the date of allotment.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL laws and ROC forms governing sweat equity shares issued by an unlisted private company.',
        requiredLawIds: ['d2-sec-54', 'd2-rule-8-scd', 'd2-form-mgt14', 'd2-form-pas3'],
        selectableLawIds: [
          'd2-sec-54',
          'd2-rule-8-scd',
          'd2-form-mgt14',
          'd2-form-pas3',
          'd2-decoy-sebi-sbeb',
          'd2-decoy-sec-53',
          'd2-decoy-sec-62-1b',
        ],
        rationale:
          'Sec. 54 (Special Resolution, already-issued class, directors/employees for IP/know-how) and Rule 8 SCD Rules (Registered Valuer + 3-year lock-in under Rule 8(3)) govern unlisted companies — NOT SEBI SBEB Regulations 2021 (listed companies only), NOT Sec. 53 general discount ban, and NOT ESOP (Sec. 62(1)(b)). Both MGT-14 (SR) and PAS-3 (allotment) are filed.',
        sequencePrompt: 'Order the sweat equity compliance sequence from earliest to latest:',
        sequenceSteps: [
          { id: 'sw3', label: 'Allot sweat equity shares, log lock-in end date & file Form PAS-3' },
          { id: 'sw1', label: 'Obtain Registered Valuer report on IP/know-how & pass Board recommendation' },
          { id: 'sw2', label: 'Pass Special Resolution (Sec. 54 particulars) & file Form MGT-14 within 30 days' },
        ],
        correctSequenceOrder: ['sw1', 'sw2', 'sw3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Special Resolution & Board Recommendation — Sweat Equity',
        instructions:
          'Draft the Special Resolution and Board recommendation granting 1,500 sweat equity shares to CTO Siddharth Rao, specifying number of shares, current market price, consideration (IP/know-how), class of director/employee, registered valuer report, and mandatory lock-in period.',
        placeholder:
          'RESOLVED THAT pursuant to Section 54 and Rule 8, consent be accorded by Special Resolution to issue 1,500 sweat equity shares...',
        suggestedMinWords: 60,
        criteria: [
          { id: 'c-24-sr', label: 'Special resolution under Sec. 54 & Rule 8', keywords: ['special resolution', '54', 'rule 8'], weight: 4, feedbackHint: 'Cite Sec. 54 and Rule 8 in the Special Resolution.' },
          { id: 'c-24-qty', label: 'Specifies 1,500 shares & current market price / valuation', keywords: ['1,500', '1500', 'market price', 'valuer', 'valuation'], weight: 4, feedbackHint: 'State 1,500 shares, current market price, and Registered Valuer report.' },
          { id: 'c-24-ip', label: 'Consideration: IP / know-how (non-cash)', keywords: ['ip', 'intellectual property', 'know-how', 'consideration'], weight: 4, feedbackHint: 'Specify IP / technical know-how as consideration.' },
          { id: 'c-24-cls', label: 'Class of directors/employees (CTO / already-issued equity)', keywords: ['cto', 'siddharth', 'director', 'employee', 'already issued'], weight: 4, feedbackHint: 'State recipient class (director/employee) and existing equity class.' },
          { id: 'c-24-lock', label: 'Records mandatory 3-year non-transferable lock-in (Rule 8(3))', keywords: ['3 year', 'three year', '3-year', 'three-year'], weight: 4, feedbackHint: 'Specify the mandatory 3-year lock-in period from allotment under Rule 8(3) (NOT 5 years).' },
        ],
        modelAnswer:
          'BOARD RECOMMENDATION & SPECIAL RESOLUTION (Sec. 54 & Rule 8): RESOLVED THAT pursuant to Section 54 of the Companies Act, 2013 and Rule 8 of the Share Capital & Debentures Rules (unlisted company), approval be accorded to issue 1,500 sweat equity shares (class: Equity Shares, already issued) to Mr. Siddharth Rao (CTO / Director) at fair value determined by an independent Registered Valuer, current market price recorded in explanatory statement, for non-cash consideration of assigned intellectual property and GST-reconciliation technical know-how. The allotted shares shall remain under mandatory non-transferable lock-in for 3 years from the date of allotment per Rule 8(3).',
      },
      execute: {
        mode: 'filing',
        title: 'File MGT-14 & PAS-3 and Verify Statutory Windows',
        instructions:
          'Select the two statutory filings for sweat equity allotment on 01 September 2027, enter the PAS-3 due date (15-day check from allotment), and confirm the MGT-14 filing window in days from Special Resolution.',
        eventLabel: 'Sweat Equity Allotment Date',
        eventDate: '2027-09-01',
        formOptions: [
          { code: 'MGT-14', label: 'MGT-14 — Filing of Special Resolution' },
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment' },
          { code: 'PAS-6', label: 'PAS-6 — Half-Yearly Reconciliation Report', isTrap: true, trapReason: 'PAS-6 is unrelated to sweat equity SR/allotment filings.' },
          { code: 'SH-9', label: 'SH-9 — Declaration of Solvency' },
        ],
        expectedForms: ['MGT-14', 'PAS-3'],
        forbiddenForms: ['PAS-6', 'SH-9'],
        expectedDaysFromEvent: 15,
        secondaryDaysCheck: {
          label: 'Form MGT-14 filing window (days from Special Resolution)',
          expectedDays: 30,
          hint: 'Sec. 117 filing window for Special Resolutions.',
        },
        deadlineExplanation:
          `MGT-14 due within 30 days (${addDaysIso('2027-09-01', 30)}). PAS-3 due ${addDaysIso('2027-09-01', 15)} (15-day check). Sweat equity lock-in end date recorded: ${calculateSweatEquityLockInEnd('2027-09-01', 3)} (3 years from allotment per Rule 8(3)).`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Clean unlisted sweat equity execution. Registered valuer report, Sec. 54 SR particulars, MGT-14/PAS-3, and 3-year lock-in (Rule 8(3)) are recorded.',
        failSummary:
          'Check Rule 8 unlisted applicability (vs SEBI SBEB), mandatory SR disclosures, 3-year lock-in, or MGT-14/PAS-3 filings.',
        crossRoleHandoff:
          '1,500 sweat equity shares added to capital.shares with 3-year lockInEndDate logged.',
        applyMutations: ({ score }) => {
          const lockEnd = calculateSweatEquityLockInEnd('2027-09-01', 3);
          const mgt14Due = addDaysIso('2027-09-01', 30);
          const pas3Due = addDaysIso('2027-09-01', 15);
          const rec = buildRoleRecord(
            'sc-2-4',
            'CM',
            score.passed
              ? `1,500 sweat equity shares granted to CTO with 3-year lock-in until ${lockEnd}.`
              : 'Sweat equity grant recorded with compliance flag.',
            score,
            score.passed
              ? `CM logged 3-year lock-in end date (${lockEnd}) and filed MGT-14/PAS-3.`
              : 'CM missed lock-in documentation or filing requirement.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'sc-2-4',
              action: 'Sweat Equity Allotted (1,500 Shares · 3-Yr Lock-in Logged)',
              detail: `CTO granted 1,500 sweat equity shares; 3-year lock-in ends ${lockEnd} (Rule 8(3)).`,
              patch: (curr) => {
                const updatedShares = [
                  ...curr.capital.shares.filter((s) => !s.isSweatEquity),
                  {
                    className: 'Equity Shares (Sweat Equity — CTO)',
                    faceValue: 100,
                    authorizedShares: 1500,
                    issuedShares: 1500,
                    isSweatEquity: true,
                    lockInEndDate: lockEnd,
                  },
                ];
                const recomputed = recomputePaidUpCapital(
                  {
                    ...curr,
                    capital: {
                      ...curr.capital,
                      shares: updatedShares,
                    },
                  },
                  'department2.sc-2-4'
                );
                return {
                  constitution: recomputed.constitution,
                  eventLog: recomputed.eventLog,
                  capital: {
                    ...curr.capital,
                    shares: updatedShares,
                  capTable: [
                    ...curr.capital.capTable,
                    {
                      holderName: 'Siddharth Rao (CTO — Sweat Equity)',
                      roleLabel: `Sec. 54 Sweat Equity (Locked until ${lockEnd})`,
                      shareClass: 'Equity Shares (Sweat Equity — CTO)',
                      sharesHeld: 1500,
                      amountPaid: 150000,
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'sc-2-4'),
                  {
                    id: 'fil-d2-mgt14-sw',
                    form: 'MGT-14',
                    purpose: 'Special Resolution — Sec. 54 Sweat Equity (CTO)',
                    eventDate: '2027-09-01',
                    dueDate: mgt14Due,
                    filedDate: '2027-09-12',
                    status: 'filed',
                    penalty: 0,
                    linkedAssignment: 'sc-2-4',
                  },
                  {
                    id: 'fil-d2-pas3-sw',
                    form: 'PAS-3',
                    purpose: 'Return of Allotment — 1,500 Sweat Equity Shares',
                    eventDate: '2027-09-01',
                    dueDate: pas3Due,
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-09-12' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 1500,
                    linkedAssignment: 'sc-2-4',
                  },
                ],
                complianceFlags: !score.passed
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: `flag-24-cm-${Date.now()}`,
                        severity: 'medium',
                        source: 'CM',
                        title: 'Sweat Equity Lock-in / Filing Verification Needed (2.4)',
                        detail: 'Ensure mandatory lock-in endorsement is printed on share certificate and Register of Sweat Equity (SH-3).',
                        overdueDays: 0,
                        linkedAssignment: 'sc-2-4',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                };
              },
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
        subject: 'Board Review: Sweat Equity Grant for CTO IP Transfer',
        date: '2027-09-01',
        body: [
          'Please scrutinize whether the 1,500 sweat equity shares proposed for CTO Siddharth Rao reflect genuine, documented IP transfer rather than a disguised cash bonus or retention sweetener.',
          'Check his IP assignment agreement, draft the Board Resolution approving the grant subject to documented lock-in, and vote on whether the grant passes governance scrutiny.',
        ],
        keyTask:
          'Verify genuine IP/know-how documentation (patent assignment / transfer deed), confirm Sec. 54 excludes cash-incentive grants, draft the approving Board Resolution, and confirm the lock-in.',
      },
      investigate: {
        brief: 'Inspect the CTO’s IP contribution dossier before casting your vote.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-4', 'BM');
          return other
            ? `CM completed 2.4 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-24-bm-1',
            title: 'IP Assignment & Registered Valuer Dossier',
            category: 'Board Briefing',
            date: '2027-08-31',
            summary: 'Deed of assignment for GST reconciliation engine + independent valuer note.',
            highlightFlag: 'ok',
            body: [
              '1. Signed Patent / IP Assignment Deed transferring full ownership of the GST-reconciliation rule engine to Aarav Technologies Pvt. Ltd.',
              '2. Registered Valuer Report valuing the know-how separately from CTO’s monthly salary.',
              '3. Note: One director orally suggested converting a ₹10L cash joining bonus into sweat equity to save cash. Assess whether sweat equity can be issued purely for cash/salary substitute.',
            ],
          },
        ],
        criticalQuestion: {
          question: 'Which governance question should you ask before approving the CTO’s sweat equity grant?',
          options: [
            {
              id: 'q24-a',
              label: 'Is the independent Registered Valuer report backed by a signed IP/know-how assignment deed (not a disguised cash bonus), with the mandatory non-transferable lock-in recorded on SH-3 & share certificates?',
              isBest: true,
              feedback: 'Directly guards against disguised executive payouts and documents genuine value addition under Sec. 54.',
            },
            {
              id: 'q24-b',
              label: 'Can we waive the lock-in period so the CTO can sell shares next month?',
              isBest: false,
              feedback: 'No — lock-in is mandatory under Rule 8 and cannot be waived by the Board.',
            },
          ],
        },
      },
      law: {
        prompt: 'Select the laws defining permitted sweat equity scope for unlisted companies.',
        requiredLawIds: ['d2-sec-54', 'd2-rule-8-scd'],
        selectableLawIds: [
          'd2-sec-54',
          'd2-rule-8-scd',
          'd2-decoy-sebi-sbeb',
          'd2-decoy-sec-53',
          'd2-decoy-sec-62-1b',
        ],
        rationale:
          'Sec. 54 and Rule 8 SCD Rules restrict sweat equity exclusively to directors or employees contributing know-how, IPRs, or value additions (never disguised cash incentives), backed by a registered valuer report and non-transferable lock-in.',
        sequencePrompt: 'Order the Board oversight check for the sweat equity grant:',
        sequenceSteps: [
          { id: 'bs2', label: 'Review Registered Valuer report confirming value independent of salary' },
          { id: 'bs3', label: 'Pass Board Resolution approving grant with documented lock-in' },
          { id: 'bs1', label: 'Verify signed IP / patent / know-how assignment deed' },
        ],
        correctSequenceOrder: ['bs1', 'bs2', 'bs3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Sweat Equity Approval After IP Verification',
        instructions:
          'Draft the Board Resolution approving the 1,500 sweat equity shares after verifying genuine IP/know-how assignment documentation, registered valuer report, and confirming mandatory lock-in.',
        placeholder:
          'RESOLVED THAT after examining the executed IP Assignment Deed and Registered Valuer Report...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm24-res', label: 'Formal resolution & Sec. 54 citation', keywords: ['resolved', '54'], weight: 4, feedbackHint: 'Open with formal resolution language citing Sec. 54.' },
          { id: 'bm24-ip', label: 'Confirms genuine IP / patent / know-how deed (not cash bonus)', keywords: ['ip', 'assignment', 'know-how', 'patent', 'deed'], weight: 6, feedbackHint: 'Reference verification of signed IP/know-how assignment documentation.' },
          { id: 'bm24-val', label: 'References Registered Valuer report', keywords: ['valuer', 'valuation'], weight: 5, feedbackHint: 'Cite the Registered Valuer report.' },
          { id: 'bm24-lock', label: 'Confirms mandatory 3-year lock-in endorsement (Rule 8(3))', keywords: ['3 year', 'three year', '3-year', 'three-year'], weight: 5, feedbackHint: 'Confirm the mandatory 3-year non-transferable lock-in under Rule 8(3).' },
        ],
        modelAnswer:
          'RESOLVED THAT upon reviewing the executed IP Assignment Deed transferring the GST-reconciliation engine know-how to the Company and the independent Registered Valuer report (confirming this grant is NOT a disguised cash incentive), the Board hereby recommends issuing 1,500 sweat equity shares under Section 54 and Rule 8 to CTO Mr. Siddharth Rao, subject to Special Resolution approval and mandatory 3-year non-transferable lock-in endorsement (Rule 8(3)) on the share certificates and Register of Sweat Equity.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Sweat Equity Grant',
        instructions: 'Vote on the CTO sweat equity grant and justify your conclusion.',
        eventLabel: 'Board Meeting Date',
        eventDate: '2027-09-01',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['ip', 'valuer', 'lock', '54', 'know-how', 'deed'],
        decisionOptions: [
          {
            id: 'approve-verified-ip',
            label: 'Approve Grant Subject to Verified IP Deed, Valuer Report & Lock-in',
            description: 'Approve 1,500 sweat equity shares backed by signed IP transfer, independent valuation, and recorded lock-in.',
            isCompliant: true,
            feedback: 'Strong oversight: verifies substantive IP value and preserves statutory lock-in protection.',
          },
          {
            id: 'approve-cash-bonus',
            label: 'Approve as Disguised Cash Joining Bonus (Skip Lock-in)',
            description: 'Issue shares purely instead of cash salary and omit lock-in restrictions.',
            isCompliant: false,
            feedback: 'Non-compliant: violates Sec. 54 purpose requirement and mandatory Rule 8 lock-in.',
          },
        ],
        deadlineExplanation: 'Board approval and IP verification precede the Sec. 54 Special Resolution.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Disciplined governance. You verified real IP transfer, independent valuation, and non-transferable lock-in.',
        failSummary:
          'Granting sweat equity without verified IP/know-how or waiving lock-in breaches Sec. 54 & Rule 8.',
        crossRoleHandoff:
          'CTO director record updated with sweat equity grant note in the Company Ledger.',
        applyMutations: ({ score, doc, exec }) => {
          const lockEnd = calculateSweatEquityLockInEnd('2027-09-01', 3);
          const rec = buildRoleRecord(
            'sc-2-4',
            'BM',
            `Board verified IP transfer & approved CTO sweat equity (${score.total}/100).`,
            score,
            `CTO director note updated with sweat equity holding (3-year lock-in ${lockEnd}).`
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'sc-2-4',
              action: 'Board Verified CTO Sweat Equity Grant',
              detail: `Approved 1,500 sweat equity shares post-IP review; 3-year lock-in ${lockEnd} (Rule 8(3)). Score: ${score.total}/100.`,
              patch: (curr) => ({
                directors: curr.directors.map((d) =>
                  d.id === 'dir-siddharth'
                    ? {
                        ...d,
                        interestDisclosures: [
                          ...d.interestDisclosures.filter((i) => i.id !== 'int-sw-cto'),
                          {
                            id: 'int-sw-cto',
                            entityName: 'Sweat Equity Grant — 1,500 Shares (IP Transfer)',
                            natureOfInterest: `Non-cash IP consideration; 3-year non-transferable lock-in until ${lockEnd} (Rule 8(3))`,
                            dateDisclosed: '2027-09-01',
                          },
                        ],
                      }
                    : d
                ),
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-sw-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-09-01',
                    agenda: ['Verification of CTO IP transfer & sweat equity grant'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-sw-${Date.now()}`,
                        title: 'Sweat Equity Grant (1,500 Shares — CTO)',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status: exec.boardDecisionId === 'approve-verified-ip' ? 'Approved' : 'Rejected',
                        passedDate: '2027-09-01',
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
  // ASSIGNMENT 2.5 — BUY-BACK (Sec. 68–70 + Rule 17 SCD Rules)
  // ==========================================================
  {
    id: 'sc-2-5',
    department: 'Share Capital & Securities',
    code: '2.5',
    title: 'Buy-Back of Equity Shares (8% Exit)',
    subtitle: 'Sec. 68–70 limits, SH-9 solvency declaration, CRR transfer, 6-month lock & RPT exit',
    eventDate: '2027-10-01',
    estimatedMinutes: 18,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Managing Promoter',
        subject: 'Buy-Back 8% of Paid-Up Capital — Early Investor Exit',
        date: '2027-10-01',
        body: [
          'The promoter group wants the company to buy back 8% of baseline paid-up equity capital (400 shares @ ₹100 nominal value = ₹40,000 nominal value, purchased at negotiated exit price ₹12,00,000 from Free Reserves) to give an exit to an early investor.',
          'Verify all Rule 17 / Sec. 68–70 conditions (no defaults, 10%/25% ceilings, 365-day rule, 6-month lockout, CRR transfer), draft the Board Resolution + Declaration of Solvency (SH-9) + Letter of Offer, and file the return within 30 days of completion.',
        ],
        keyTask:
          'Verify zero defaults under Sec. 92/123/127/129, confirm free-reserve source and CRR transfer obligation, draft BR + SH-9 + Letter of Offer, and submit SH-9 and return filing within 30 days.',
      },
      investigate: {
        brief: 'Examine the buy-back compliance checklist, reserve source, and prior defaults check.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'sc-2-5', 'CM');
          return other
            ? `BM completed 2.5 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-25-cm-1',
            title: 'Buy-Back Eligibility & Compliance Checklist',
            category: 'Compliance Workpaper',
            date: '2027-09-30',
            summary: '8% buy-back funded out of Free Reserves; no prior defaults.',
            highlightFlag: 'warning',
            table: {
              columns: ['Check', 'Status'],
              rows: [
                ['Buy-Back Size', '8% of baseline paid-up capital (400 shares)'],
                ['Nominal Value Bought Back', '₹40,000 (400 shares × ₹100)'],
                ['Buy-Back Price / Source', '₹12,00,000 from Free Reserves (₹2 Cr available)'],
                ['Prior Buy-Back in Last 365 Days?', 'None'],
                ['Defaults (Deposits / Debentures / Borrowings)', 'None'],
                ['Sec. 92 / 123 / 127 / 129 Compliance', 'All current — no default'],
                ['Completion Date (Simulated)', '01 October 2027'],
              ],
            },
            body: [
              'Post-buy-back checks: Verify the 6-month lockout before issuing fresh shares of the same kind, extinguishment rules, and CRR transfer under Sec. 69: 100% of the nominal value of shares bought back (400 shares × ₹100 = ₹40,000) must be transferred to Capital Redemption Reserve when funded out of Free Reserves or Securities Premium.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL provisions and forms governing a private company equity buy-back, solvency declaration, and CRR transfer.',
        requiredLawIds: ['d2-sec-68-70', 'd2-rule-17-scd', 'd2-sec-69-crr', 'd2-form-sh9'],
        selectableLawIds: [
          'd2-sec-68-70',
          'd2-rule-17-scd',
          'd2-sec-69-crr',
          'd2-form-sh9',
          'd2-decoy-sec-66',
          'd2-decoy-sec-55',
          'd2-decoy-sec-71',
          'd2-form-pas6',
        ],
        rationale:
          'Buy-back is governed by Secs. 68–70 (10% BR / 25% SR, 365-day cooldown, 6-month post-buy-back lockout, no defaults), Rule 17 SCD Rules (SH-11 return within 30 days under Rule 17(13)), Sec. 69 CRR transfer (100% of nominal value), and Form SH-9 Declaration of Solvency (before buy-back). Sec. 66 (NCLT capital reduction), Sec. 55 (preference redemption), Sec. 71 (DRR), and PAS-6 do not apply.',
        sequencePrompt: 'Order the buy-back compliance workflow from earliest to latest:',
        sequenceSteps: [
          { id: 'bbk4', label: 'Transfer nominal sum to CRR, extinguish shares & file return within 30 days' },
          { id: 'bbk2', label: 'File Declaration of Solvency (Form SH-9) signed by two directors' },
          { id: 'bbk1', label: 'Confirm zero defaults, reserve headroom & pass Board/Special Resolution' },
          { id: 'bbk3', label: 'Issue Letter of Offer, complete buy-back & accept tenders' },
        ],
        correctSequenceOrder: ['bbk1', 'bbk2', 'bbk3', 'bbk4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution, Declaration of Solvency (SH-9) & Letter of Offer',
        instructions:
          'Draft concise statutory excerpts covering: (a) Board Resolution approving the 8% buy-back from Free Reserves, (b) SH-9 Declaration of Solvency signed by 2 directors affirming solvency for 1 year, and (c) Letter of Offer essentials including 365-day limit, 6-month fresh-issue lockout, and CRR transfer.',
        placeholder:
          'Board Resolution (Sec. 68)... SH-9 Declaration of Solvency (2 directors, 1 year)... Letter of Offer...',
        suggestedMinWords: 65,
        criteria: [
          { id: 'c-25-br', label: 'Board Resolution citing Sec. 68, 8% size & free reserves', keywords: ['68', '8%', 'free reserve', 'resolved'], weight: 4, feedbackHint: 'Cite Sec. 68, 8% buy-back size, and Free Reserves source.' },
          { id: 'c-25-sh9', label: 'SH-9 Declaration of Solvency (2 directors, 1 year affidavit)', keywords: ['sh-9', 'solvency', 'two director', '2 director', '1 year', 'one year'], weight: 5, feedbackHint: 'Include SH-9 Declaration of Solvency signed by 2 directors covering 1 year.' },
          { id: 'c-25-def', label: 'Confirms no default under Sec. 92 / 123 / 127 / 129', keywords: ['default', '92', '123', '127', '129'], weight: 3, feedbackHint: 'Confirm compliance / no defaults across Secs. 92, 123, 127, 129.' },
          { id: 'c-25-lock', label: 'Notes 365-day rule & 6-month post-buy-back issue lockout', keywords: ['365', '6 month', 'six month', 'lock'], weight: 4, feedbackHint: 'Include the 365-day cooldown and 6-month fresh-issue restriction.' },
          { id: 'c-25-crr', label: 'Records CRR transfer (100% of nominal value, Sec. 69)', keywords: ['crr', 'capital redemption', '69', 'nominal', '100%'], weight: 4, feedbackHint: 'Record transfer equal to 100% of nominal value to Capital Redemption Reserve under Sec. 69.' },
        ],
        modelAnswer:
          'BOARD RESOLUTION: RESOLVED THAT pursuant to Section 68 and Rule 17, the Company approves buy-back of 8% of baseline equity (400 shares) out of Free Reserves, confirming no prior buy-back within 365 days and no defaults under Secs. 92, 123, 127, or 129. FORM SH-9 (DECLARATION OF SOLVENCY): Two directors declare on affidavit that the Company has made a full inquiry into its affairs and will remain able to meet its liabilities for 1 year from adoption (filed with ROC before buy-back). LETTER OF OFFER: Discloses offer size, price, extinguishment timeline, 6-month cooling period before any fresh issue of same kind of shares, Sec. 69 CRR transfer (100% of nominal value), and Return of Buy-Back in Form SH-11 within 30 days of completion (Rule 17(13)).',
      },
      execute: {
        mode: 'filing',
        title: 'File SH-9 & Return of Buy-Back SH-11 (30-Day Window)',
        instructions:
          'Select SH-9 (Declaration of Solvency, filed before buy-back) and the statutory Return of Buy-Back form (30 days from completion on 01 Oct 2027), and calculate the exact SH-11 due date.',
        eventLabel: 'Buy-Back Completion Date',
        eventDate: '2027-10-01',
        formOptions: [
          { code: 'SH-9', label: 'SH-9 — Declaration of Solvency (prior to buy-back)' },
          { code: 'SH-11', label: 'SH-11 — Return of Buy-Back (Rule 17(13))' },
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment', isTrap: true, trapReason: 'PAS-3 is for allotment of shares, NOT buy-back. Buy-back return is Form SH-11 under Rule 17(13).' },
          { code: 'INC-20A', label: 'INC-20A — Commencement Declaration' },
          { code: 'PAS-6', label: 'PAS-6 — Half-Yearly Reconciliation Audit' },
        ],
        expectedForms: ['SH-9', 'SH-11'],
        forbiddenForms: ['PAS-3', 'INC-20A', 'PAS-6'],
        expectedDaysFromEvent: 30,
        deadlineExplanation:
          `Form SH-11 (Return of Buy-Back, Rule 17(13)) due within 30 days of completion (01 Oct 2027 → ${addDaysIso('2027-10-01', 30)}). Sec. 69 CRR transfer = ₹${calculateBuybackCrrTransfer(40000).toLocaleString('en-IN')} (100% of nominal value ₹40,000 for 400 shares × ₹100).`,
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Buy-back compliance recorded cleanly. Solvency declaration (SH-9), free-reserve adjustment, 100% nominal-value CRR transfer (Sec. 69), and Form SH-11 (30-day return) are all logged.',
        failSummary:
          'Check SH-9 solvency declaration, Sec. 68–70 conditions, 100% nominal CRR transfer (Sec. 69), or Form SH-11 (NOT PAS-3) deadline.',
        crossRoleHandoff:
          'Equity reduced by 400 shares (8% baseline), Free Reserves reduced by ₹12L, CRR +₹40,000 (100% nominal), and SH-9 + SH-11 logged.',
        applyMutations: ({ score }) => {
          const returnDue = addDaysIso('2027-10-01', 30);
          const crrTransfer = calculateBuybackCrrTransfer(40000);
          const missedCrr = !score.passed;
          const rec = buildRoleRecord(
            'sc-2-5',
            'CM',
            score.passed
              ? '8% buy-back executed; SH-9, SH-11 return & 100% nominal CRR transfer logged.'
              : 'Buy-back logged with compliance flag (check CRR / SH-11).',
            score,
            score.passed
              ? 'CM completed SH-9, SH-11 & Sec. 69 CRR entry; BM must verify RPT exit abstention.'
              : 'CM raised CRR / filing flag on buy-back — verify immediately.'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'sc-2-5',
              action: 'Buy-Back Completed (400 Shares · 8% Baseline)',
              detail: `Reduced shares by 400; Free Reserves -₹12L; CRR +₹${crrTransfer.toLocaleString('en-IN')} (100% nominal value, Sec. 69).`,
              patch: (curr) => {
                const updatedShares = curr.capital.shares.map((s) =>
                  s.className === 'Equity Shares'
                    ? { ...s, issuedShares: Math.max(0, s.issuedShares - 400) }
                    : s
                );
                const recomputed = recomputePaidUpCapital(
                  {
                    ...curr,
                    capital: {
                      ...curr.capital,
                      shares: updatedShares,
                    },
                  },
                  'department2.sc-2-5'
                );
                return {
                  constitution: recomputed.constitution,
                  eventLog: recomputed.eventLog,
                  capital: {
                    ...curr.capital,
                    reserves: Math.max(0, curr.capital.reserves - 1200000),
                    capitalRedemptionReserve: (curr.capital.capitalRedemptionReserve ?? 0) + (missedCrr ? 0 : crrTransfer),
                    shares: updatedShares,
                  },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'sc-2-5'),
                  {
                    id: 'fil-d2-sh9',
                    form: 'SH-9',
                    purpose: 'Declaration of Solvency (Buy-Back 8%)',
                    eventDate: '2027-10-01',
                    dueDate: '2027-10-01',
                    filedDate: '2027-09-30',
                    status: 'filed',
                    penalty: 0,
                    linkedAssignment: 'sc-2-5',
                  },
                  {
                    id: 'fil-d2-sh11-bb',
                    form: 'SH-11',
                    purpose: 'Return of Buy-Back (Rule 17(13) — 30 days)',
                    eventDate: '2027-10-01',
                    dueDate: returnDue,
                    filedDate: score.deadlineAccuracy >= 11 ? '2027-10-20' : undefined,
                    status: score.deadlineAccuracy >= 11 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 11 ? 0 : 2000,
                    linkedAssignment: 'sc-2-5',
                  },
                ],
                complianceFlags: missedCrr
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: `flag-25-crr-${Date.now()}`,
                        severity: 'high',
                        source: 'CM',
                        title: 'CRR Transfer Flag on Buy-Back (2.5)',
                        detail: 'Buy-back funded out of Free Reserves requires transferring 100% of nominal value of shares bought back to CRR (Sec. 69).',
                        overdueDays: 0,
                        linkedAssignment: 'sc-2-5',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                };
              },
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
        subject: 'Board / Shareholder Approval: Buy-Back Exit to Early Investor (Related Party)',
        date: '2027-10-01',
        body: [
          'The selling early investor exiting through the buy-back is Karan Shah (my brother-in-law — the same related party from our private placement in Assignment 2.1).',
          'Because this exit triggers Related Party Transaction scrutiny alongside the buy-back Special Resolution, draft the approving Special Resolution with full RPT disclosure, enforce abstention by the related-party shareholder, and cast your governance vote.',
        ],
        keyTask:
          'Link the selling shareholder back to Assignment 2.1 (RPT), enforce Sec. 188/184 disclosure and abstention from voting, draft the Special Resolution with RPT disclosure, and approve compliantly.',
      },
      investigate: {
        brief: 'Cross-check the selling shareholder against Assignment 2.1 and the RPT Register.',
        ledgerNote: (ledger) => {
          const priorRpt = ledger.registers.rpts.length;
          return `Ledger cross-check: ${priorRpt} prior RPT entry(ies) on file from Assignment 2.1 (Karan Shah — CFO’s brother-in-law).`;
        },
        exhibits: [
          {
            id: 'ex-25-bm-1',
            title: 'Selling Shareholder Verification Memo',
            category: 'Board Briefing',
            date: '2027-10-01',
            summary: 'Early investor Karan Shah is a related party linked to CFO Nikhil Verma.',
            highlightFlag: 'critical',
            body: [
              '1. Selling Shareholder: Karan Shah (400 shares, early angel) — brother-in-law of CFO Nikhil Verma.',
              '2. Governance Conflict: Karan Shah wants to vote his shares in favour of the buy-back resolution and asks to omit RPT disclosure since it is a shareholder exit.',
              '3. Statutory Note: Special Resolution covers both the buy-back authority and RPT transparency — the related-party shareholder must abstain from voting.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select ALL provisions governing the buy-back Special Resolution, RPT approval, and abstention/disclosure.',
        requiredLawIds: ['d2-sec-68-70', 'd2-sec-188', 'd2-sec-184'],
        selectableLawIds: [
          'd2-sec-68-70',
          'd2-sec-188',
          'd2-sec-184',
          'd2-decoy-sec-66',
          'd2-decoy-sec-185',
          'd2-decoy-sec-55',
        ],
        rationale:
          'Secs. 68–70 govern buy-back ceilings and conditions; Sec. 188 (Rule 15) governs related-party approval where interested related parties abstain from voting; Sec. 184(2) mandates disclosure of interest and recusal.',
        sequencePrompt: 'Order the Board & EGM RPT buy-back sequence:',
        sequenceSteps: [
          { id: 'bbm3', label: 'Record vote with related-party shareholder abstaining & log RPT register entry' },
          { id: 'bbm1', label: 'Flag selling shareholder (Karan Shah) as related party linked to Assignment 2.1' },
          { id: 'bbm2', label: 'Record Sec. 184 interest disclosure & table Special Resolution with RPT note' },
        ],
        correctSequenceOrder: ['bbm1', 'bbm2', 'bbm3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Special Resolution — Buy-Back with Related Party Disclosure & Abstention',
        instructions:
          'Draft the Special Resolution approving the buy-back exit of Karan Shah (400 shares / 8% baseline) with explicit Sec. 188/184 RPT disclosure and recording that the related-party shareholder abstains from voting.',
        placeholder:
          'RESOLVED THAT pursuant to Section 68 and Section 188, consent of members be accorded by Special Resolution...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'bm25-sr', label: 'Special resolution citing Sec. 68', keywords: ['special resolution', '68'], weight: 4, feedbackHint: 'Open with Special Resolution phrasing citing Sec. 68.' },
          { id: 'bm25-rpt', label: 'Discloses Karan Shah / RPT / Sec. 188', keywords: ['188', 'related party', 'rpt', 'karan shah', 'brother-in-law'], weight: 6, feedbackHint: 'Explicitly disclose the RPT with Karan Shah under Sec. 188.' },
          { id: 'bm25-abs', label: 'Records abstention / recusal from voting', keywords: ['abstain', 'recus', 'not vote', '184'], weight: 6, feedbackHint: 'State that the related-party shareholder must abstain from voting.' },
          { id: 'bm25-src', label: 'Notes Free Reserves / solvency / buy-back terms', keywords: ['free reserve', '400', '8%', 'solvency', 'sh-9'], weight: 4, feedbackHint: 'Specify Free Reserves funding and solvency verification.' },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to Sections 68–70 and Section 188 of the Companies Act, 2013, consent of the members be accorded by Special Resolution to buy back 400 equity shares (8% of baseline paid-up capital) out of Free Reserves backed by Form SH-9 Declaration of Solvency. RESOLVED FURTHER THAT full disclosure is recorded that the selling shareholder, Mr. Karan Shah (brother-in-law of CFO Mr. Nikhil Verma), is a related party consistent with Assignment 2.1, that arm’s-length pricing is verified, and that the related-party shareholder and interested officer abstained/recused from voting under Sections 184 & 188.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Buy-Back RPT Governance',
        instructions: 'Vote on the RPT buy-back approval procedure and document your justification.',
        eventLabel: 'Board / EGM Date',
        eventDate: '2027-10-01',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['188', 'abstain', 'karan shah', 'related party', 'recus', '68'],
        decisionOptions: [
          {
            id: 'approve-with-abstention',
            label: 'Approve Special Resolution with Full RPT Disclosure & Abstention',
            description: 'Disclose Karan Shah’s related-party status and require abstention from voting.',
            isCompliant: true,
            feedback: 'Strong governance: protects minority shareholders against conflicted self-dealing exits.',
          },
          {
            id: 'let-rp-vote',
            label: 'Allow Related-Party Shareholder to Vote & Skip RPT Note',
            description: 'Let Karan Shah vote in favour to clear the Special Resolution faster.',
            isCompliant: false,
            feedback: 'Non-compliant: omits mandatory RPT disclosure and violates conflicted-voter abstention rules.',
          },
        ],
        deadlineExplanation: 'RPT disclosure and abstention must be recorded in the minutes alongside the buy-back resolution.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Excellent continuity across assignments. You linked Karan Shah back to Assignment 2.1, enforced RPT disclosure under Sec. 188, and prevented conflicted voting.',
        failSummary:
          'Failing to disclose or enforce abstention on a related-party buy-back breaches Sec. 184/188.',
        crossRoleHandoff:
          'Interest disclosure added to directors ledger and buy-back RPT entry recorded in registers.rpts.',
        applyMutations: ({ score, doc, exec }) => {
          const rec = buildRoleRecord(
            'sc-2-5',
            'BM',
            `Buy-back RPT special resolution recorded (${score.total}/100).`,
            score,
            'Board logged RPT exit disclosure (Karan Shah) & abstention.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'sc-2-5',
              action: 'Buy-Back RPT Disclosure & Abstention Recorded',
              detail: `Karan Shah exit logged in registers.rpts and director disclosures. Score: ${score.total}/100.`,
              patch: (curr) => ({
                directors: curr.directors.map((d) =>
                  d.id === 'dir-ravi'
                    ? {
                        ...d,
                        interestDisclosures: [
                          ...d.interestDisclosures.filter((i) => i.id !== 'int-bb-rpt'),
                          {
                            id: 'int-bb-rpt',
                            entityName: 'Karan Shah (Buy-Back Exit — CFO Brother-in-law)',
                            natureOfInterest: 'Related Party buy-back disclosed under Sec. 184/188; abstention enforced',
                            dateDisclosed: '2027-10-01',
                          },
                        ],
                      }
                    : d
                ),
                registers: {
                  ...curr.registers,
                  rpts: [
                    ...curr.registers.rpts.filter((r) => r.id !== 'rpt-25-bb'),
                    {
                      id: 'rpt-25-bb',
                      label: 'Sec. 188 RPT — 8% Buy-Back Exit of Karan Shah',
                      date: '2027-10-01',
                      detail: '₹12,00,000 buy-back exit (400 shares); SR passed with related party abstaining.',
                      status: score.passed ? 'Current' : 'Flagged',
                    },
                  ],
                },
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-bb-${Date.now()}`,
                    type: 'EGM',
                    date: '2027-10-01',
                    agenda: ['Special Resolution — 8% Buy-Back & Related Party Exit Approval'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-bb-${Date.now()}`,
                        title: '8% Buy-Back & RPT Exit (Abstention Recorded)',
                        type: 'Special',
                        text: (doc.draftText ?? '').trim(),
                        status: exec.boardDecisionId === 'approve-with-abstention' ? 'Approved' : 'Rejected',
                        passedDate: '2027-10-01',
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
];
