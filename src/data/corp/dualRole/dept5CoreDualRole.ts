import { makeDualRoleDecision } from './types';
import type { Dept5DualRoleSpec } from '../../../components/corp-engine/dualRole/Dept5DualRoleControls';

/**
 * Department 5 Core Scenarios — M1 to M12 (12 scenarios in meetingScenarios.ts):
 * - 3 BM_PRIMARY: M1 (Board FS & RPT), M4 (ID Separate Meeting), M5 (Audit Committee RPT)
 * - 9 CM_PRIMARY: M2 (AGM), M3 (Requisitionists' EGM), M6 (Debenture Holders),
 *                 M7 (Statutory Meeting Trap), M8 (Class Meeting), M9 (Creditors Sec. 230),
 *                 M10 (Postal Ballot), M11 (Buyback Meeting), M12 (CoC Sec. 28 IBC)
 *
 * Includes December 2026 ICAI CA Inter amendments where applicable:
 * - Structured e-forms AOC-1 & AOC-2 and Rule 8(5) POSH & Maternity disclosures (eff. 14 Jul 2025) in M1.
 * - Electronic Form ADT-4 fraud reporting reference (eff. 14 Jul 2025) in M2.
 * Zero in option labels, citations, prompts, or handoff artifacts.
 */
export const DEPT5_CORE_DUAL_ROLE: Dept5DualRoleSpec[] = [
  // ── M1 · BM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s1-board-fs',
    code: 'M1',
    title: 'Board Meeting — Financial Statements & RPT',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Compliance Audit: FS Approval & RPT Notice (Sec. 173, 174, 179 & 184)',
      content:
        'Flagged 7-day notice check u/s 173(3) (shorter notice valid only if ≥1 ID present or later ratified by majority incl. ≥1 ID), interested director recusal u/s 184(2) & Sec. 174(3) quorum count, Sec. 179(3)(g) FS approval bar on circular resolution, and mandatory structured e-forms AOC-1/AOC-2 plus Rule 8(5) POSH & Maternity disclosures (eff. 14 Jul 2025) attached to the Board’s Report.',
    },
    counterpartBriefing:
      'As Company Secretary (CM), audit the Board meeting notice, quorum after interested director recusal, and the July 2025 AOC-1/AOC-2 and Rule 8(5) Board’s Report attachments before clearing the agenda for the Chairperson.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm1-cm-d1',
        prompt:
          'One director discloses interest in the RPT renewal u/s 184(2). With 4 directors attending out of 6 total, how must the CS verify quorum?',
        requiredCitations: ['Sec. 174(1)', 'Sec. 174(3)', 'Sec. 184(2)'],
        isHandoffCheck: true,
        correct: [
          'Exclude interested director; 3 disinterested satisfy 1/3 or 2',
          'Sec. 174(1) & 184(2)',
          'Under Sec. 174(3), interested directors are excluded; 3 disinterested directors still exceed the 2-director quorum floor.',
        ],
        distractors: [
          [
            'Include interested director so quorum reads 4 out of 6 total',
            'Sec. 174(3)',
            'Sec. 184(2) prohibits interested directors from participating in the item or counting towards quorum for that item.',
          ],
          [
            'Adjourn meeting automatically because any recusal voids quorum',
            'Sec. 174(4)',
            'Adjournment occurs only if disinterested directors drop below quorum (i.e. fewer than 2 or 1/3 of strength).',
          ],
          [
            'Record silent vote for interested director to prevent deadlock',
            'Sec. 184(2)',
            'Even silent participation or voting by an interested director breaches Sec. 184(2) and renders the director liable.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm1-cm-d2',
        prompt:
          'Which statutory attachments must the CS confirm with the Board’s Report for FY 2025–26 under the July 2025 Companies (Accounts) amendments?',
        requiredCitations: ['Rule 8(5)', 'Sec. 134(3)', 'e-Forms AOC-1 & AOC-2'],
        correct: [
          'File structured e-forms AOC-1/AOC-2 plus POSH & maternity notes',
          'Rule 8(5) (eff. 14 Jul 2025)',
          'From 14 Jul 2025, AOC-1 and AOC-2 are structured linked e-forms, and Rule 8(5) mandates POSH and Maternity Benefit compliance disclosures.',
        ],
        distractors: [
          [
            'Attach scanned PDF AOC-2 only; omit maternity benefit compliance',
            'Rule 8(5)',
            'Structured e-forms replaced plain PDF attachments, and maternity benefit compliance disclosure became mandatory eff. 14 Jul 2025.',
          ],
          [
            'Defer AOC-1 and POSH disclosures to the following fiscal year',
            'Sec. 134(3)',
            'These are annual Board’s Report requirements for the financial year and cannot be deferred arbitrarily.',
          ],
          [
            'Disclose POSH counts solely to the Ministry outside the report',
            'Rule 8(5)(x)',
            'Sexual harassment complaints received, disposed, and pending >90 days must appear directly in the Board’s Report.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm1-cm-standalone',
      prompt:
        'Can the Board approve the annual Financial Statements and Board’s Report via a resolution by circulation u/s 175 instead of a meeting?',
      requiredCitations: ['Sec. 179(3)(g)', 'Sec. 175'],
      correct: [
        'Prohibit circulation; approve Financial Statements only at a BM',
        'Sec. 179(3)(g)',
        'Sec. 179(3)(g) requires approval of Financial Statements and the Board’s Report at a duly convened Board meeting, never by circulation.',
      ],
      distractors: [
        [
          'Allow circulation if every director signs electronically quickly',
          'Sec. 175',
          'Unanimous consent cannot override Sec. 179(3)’s statutory requirement for a physical or valid VC Board meeting.',
        ],
        [
          'Use circulation for draft statements and ratify at next AGM',
          'Sec. 134(1)',
          'Members adopt already Board-approved statements at AGM; they cannot cure an invalid circular approval.',
        ],
        [
          'Permit circulation when the company has fewer than 50 members',
          'Sec. 179(3)',
          'No member-count exemption exists for approving Financial Statements via circular resolution.',
        ],
      ],
    }),
  },

  // ── M2 · CM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s2-agm',
    code: 'M2',
    title: 'Annual General Meeting — Ordinary Business',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Chairperson AGM Compliance Brief (Sec. 96, 102, 103, 109 & 146)',
      content:
        'Confirmed 21 clear days’ notice u/s 101, ordinary business list u/s 102(2) (no explanatory statement required for ordinary business), Sec. 103 quorum slab verification, valid poll demand protocol u/s 109, and statutory auditor attendance exemption check u/s 146 (plus note that any auditor fraud report is filed electronically in Form ADT-4 eff. 14 Jul 2025). Ready for Chairperson sign-off.',
    },
    counterpartBriefing:
      'As Chairperson of the AGM, review the CS compliance brief covering ordinary business, statutory auditor absence, and valid poll demands before calling the meeting to order.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm2-bm-d1',
        prompt:
          'Reviewing the CS brief, the statutory auditor seeks exemption from attending the AGM due to urgent travel. How should the Chairperson rule?',
        requiredCitations: ['Sec. 146'],
        isHandoffCheck: true,
        correct: [
          'Allow exemption only if company explicitly approves in advance',
          'Sec. 146',
          'Under Sec. 146, the auditor must attend personally or via an authorised qualified representative unless exempted by the company.',
        ],
        distractors: [
          [
            'Deny all exemptions because auditor must attend every AGM',
            'Sec. 146',
            'Sec. 146 explicitly contains the phrase "unless otherwise exempted by the company".',
          ],
          [
            'Let auditor send a non-qualified clerk without written proxy',
            'Sec. 146',
            'Any representative attending for the auditor must themselves be qualified to be an auditor.',
          ],
          [
            'Cancel the entire AGM immediately if the auditor cannot travel',
            'Sec. 146',
            'Auditor absence without exemption is a compliance defect u/s 147, not an automatic cancellation of the AGM.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm2-bm-d2',
        prompt:
          'Members holding 12% of voting power demand a poll on adoption of accounts before the show-of-hands result is declared. What should the Board direct?',
        requiredCitations: ['Sec. 109(1)', 'Sec. 109(3)'],
        correct: [
          'Order the poll and hold it within 48 hours of the demand',
          'Sec. 109(1) & 109(3)',
          'At ≥1/10 voting power (or ₹5 lakh paid-up capital), a poll demand is mandatory; ordinary items may be polled within 48 hours.',
        ],
        distractors: [
          [
            'Reject the poll demand because show-of-hands takes priority',
            'Sec. 109(1)',
            'A valid demand by eligible members supersedes the show-of-hands vote and must be ordered by the Chairperson.',
          ],
          [
            'Defer the poll strictly to the next Annual General Meeting',
            'Sec. 109(3)',
            'Sec. 109(3) mandates taking the poll at such time not being later than 48 hours from the demand.',
          ],
          [
            'Charge members a non-refundable fee before issuing ballots',
            'Sec. 109',
            'The Act imposes no fee on members exercising a statutory right to demand a poll.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm2-bm-standalone',
      prompt:
        'Without a CS brief on file, an auditor reports suspected fraud of ₹1.5 Cr during the AGM Q&A. How must the Board ensure Form ADT-4 is filed?',
      requiredCitations: ['Sec. 143(12)', 'Rule 13 (eff. 14 Jul 2025)'],
      correct: [
        'Track Board reply within 45 days; electronic ADT-4 to CG next',
        'Rule 13 (eff. 14 Jul 2025)',
        'For fraud ≥₹1 Cr, auditor reports to Board/AC within 2 days, seeks reply in 45 days, then files electronic Form ADT-4 with CG within 15 days.',
      ],
      distractors: [
        [
          'Ignore the threshold and disclose solely in a footnote later',
          'Sec. 143(12)',
          'Fraud ≥₹1 Cr triggers mandatory statutory reporting to Central Government via electronic Form ADT-4.',
        ],
        [
          'Deliver paper ADT-4 only by registered post after 90 days',
          'Rule 13 (eff. 14 Jul 2025)',
          'Effective 14 Jul 2025, Form ADT-4 is filed strictly in electronic mode on MCA V3 rather than by paper post.',
        ],
        [
          'File ADT-4 with the Registrar only if shareholders pass SR',
          'Sec. 143(12)',
          'Auditor reporting u/s 143(12) is an independent statutory duty requiring no shareholder resolution.',
        ],
      ],
    }),
  },

  // ── M3 · CM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s3-req-egm',
    code: 'M3',
    title: "Requisitionists' EGM",
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Scrutiny Memo: Sec. 100(2) Requisition Validity Check',
      content:
        'Audited the members’ EGM requisition against Sec. 100(2): verified paid-up capital carrying voting rights (1/10 threshold, NOT 8% headcount), confirmed signing requirements, mapped the 21-day Board calling window and 45-day holding outer limit u/s 100(4), and noted Sec. 100(6) reimbursement of reasonable expenses if requisitionists self-convene.',
    },
    counterpartBriefing:
      'As Chairperson of the Board, evaluate the CS scrutiny memo on an activist shareholders’ requisition to terminate an executive consultancy contract before deciding whether to call the EGM.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm3-bm-d1',
        prompt:
          'The CS memo flags that requisitionists hold 8% of member headcount and 10.4% of paid-up voting share capital. Is the requisition valid u/s 100(2)?',
        requiredCitations: ['Sec. 100(2)(a)'],
        isHandoffCheck: true,
        correct: [
          'Accept as valid; capital threshold of 1/10 is duly satisfied',
          'Sec. 100(2)(a)',
          'For a company having share capital, Sec. 100(2)(a) tests ≥1/10 of paid-up capital carrying voting rights, not member headcount.',
        ],
        distractors: [
          [
            'Reject requisition because headcount stays below 10 percent',
            'Sec. 100(2)(a)',
            'Headcount/voting power without share capital applies only under Sec. 100(2)(b) for companies lacking share capital.',
          ],
          [
            'Demand a minimum 25 percent paid-up capital before acting',
            'Sec. 100(2)(a)',
            'The statutory threshold is 1/10 (10%), never 25%, of paid-up voting share capital.',
          ],
          [
            'Wait until next AGM to merge the requisitionist item inside',
            'Sec. 100(4)',
            'Once a valid requisition is received, the Board must act within 21 days to call an EGM within 45 days.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm3-bm-d2',
        prompt:
          'If the Board refuses to call a valid requisitioned EGM and members convene it themselves u/s 100(4), how are their meeting expenses handled?',
        requiredCitations: ['Sec. 100(6)'],
        correct: [
          'Company reimburses costs and deducts from defaulting directors',
          'Sec. 100(6)',
          'Sec. 100(6) requires the company to reimburse reasonable requisitionist expenses and recover them from defaulting directors’ fees.',
        ],
        distractors: [
          [
            'Requisitionists personally absorb every expense with no claim',
            'Sec. 100(6)',
            'Sec. 100(6) protects requisitionists from bearing expenses caused by the Board’s default.',
          ],
          [
            'Recover costs solely from the company’s free reserve account',
            'Sec. 100(6)',
            'The Act directs deduction from sums payable by way of fees or remuneration to defaulting directors.',
          ],
          [
            'Ask NCLT to waive all expenses before issuing the notice',
            'Sec. 100(6)',
            'Reimbursement is statutory under Sec. 100(6) and does not depend on prior NCLT permission.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm3-bm-standalone',
      prompt:
        'Without a CS memo on file, what is the latest deadline for the Board to call and hold a validly requisitioned EGM u/s 100(4)?',
      requiredCitations: ['Sec. 100(4)'],
      correct: [
        'Proceed within 21 days; hold EGM within 45 days of receipt',
        'Sec. 100(4)',
        'The Board must proceed within 21 days to call the EGM for a date not later than 45 days from receipt of a valid requisition.',
      ],
      distractors: [
        [
          'Proceed within 30 days; hold EGM within 90 days of receipt',
          'Sec. 100(4)',
          'The 3-month window is the outer period for requisitionists themselves to hold the meeting if the Board defaults.',
        ],
        [
          'Proceed within 7 days; hold EGM within 14 days of receipt',
          'Sec. 100(4)',
          'Statutory timelines under Sec. 100(4) are 21 days to proceed and 45 days to hold, not 7/14.',
        ],
        [
          'Defer calling up to 6 months until audited accounts close',
          'Sec. 100(4)',
          'Waiting 6 months breaches Sec. 100(4) and triggers the requisitionists’ right to self-convene.',
        ],
      ],
    }),
  },

  // ── M4 · BM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s4-id-meeting',
    code: 'M4',
    title: "Independent Directors' Separate Meeting",
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Independent Directors Schedule IV Clause VII Compliance Check',
      content:
        'Verified at least 1 separate ID meeting in the financial year without attendance of non-independent directors or management members, prepared agenda covering all 3 mandatory review mandates (non-IDs/Board, Chairperson taking executive & non-executive views, and information flow quality/timeliness), and restricted minute access to IDs only.',
    },
    counterpartBriefing:
      'As Company Secretary (CM), enforce Schedule IV Clause VII boundaries for the Independent Directors’ separate meeting so non-independent directors and management stay strictly excluded.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm4-cm-d1',
        prompt:
          'The Managing Director asks to join the separate ID meeting as a "silent observer" to hear feedback quickly. What must the CS record?',
        requiredCitations: ['Schedule IV Clause VII(1)'],
        isHandoffCheck: true,
        correct: [
          'Decline request; exclude all non-IDs and management personnel',
          'Schedule IV Clause VII(1)',
          'Schedule IV mandates at least one meeting of IDs in a FY held strictly without attendance of non-independent directors and management.',
        ],
        distractors: [
          [
            'Permit MD to attend silently provided no voting takes place',
            'Schedule IV Clause VII(1)',
            'Even silent attendance by management defeats the statutory independence of the separate ID meeting.',
          ],
          [
            'Allow CFO and MD to join during the performance review slot',
            'Schedule IV Clause VII(1)',
            'Both non-independent directors and members of management are expressly barred from attending.',
          ],
          [
            'Skip the meeting entirely whenever MD holds >50% equity',
            'Sec. 149(8)',
            'Compliance with Schedule IV is mandatory for companies required to appoint IDs regardless of shareholding.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm4-cm-d2',
        prompt:
          'Which three mandatory review items must appear in the CS agenda for the IDs’ separate meeting under Schedule IV Clause VII(3)?',
        requiredCitations: ['Schedule IV Clause VII(3)'],
        correct: [
          'Review non-IDs/Board, Chairperson, and Board info flow quality',
          'Schedule IV Clause VII(3)',
          'IDs review non-IDs and the Board as a whole, the Chairperson (considering exec/non-exec views), and management-to-Board information flow.',
        ],
        distractors: [
          [
            'Approve quarterly tax filings, dividend rates, and debt lines',
            'Sec. 179(3)',
            'Commercial approvals belong to the full Board, not the separate ID governance review meeting.',
          ],
          [
            'Appoint statutory auditors and sign the annual CSR return',
            'Sec. 139 & 135',
            'Auditor appointment and CSR duties lie with Audit/CSR committees, Board, and members.',
          ],
          [
            'Review only CEO bonus payouts while ignoring info flow checks',
            'Schedule IV Clause VII(3)',
            'Assessing quality, quantity, and timeliness of information flow is expressly required by Clause VII(3)(c).',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm4-cm-standalone',
      prompt:
        'Whose views must Independent Directors expressly take into account when reviewing the performance of the Board Chairperson?',
      requiredCitations: ['Schedule IV Clause VII(3)(b)'],
      correct: [
        'Consider views of both executive and non-executive directors',
        'Schedule IV Clause VII(3)(b)',
        'Clause VII(3)(b) specifies taking into account the views of executive directors and non-executive directors.',
      ],
      distractors: [
        [
          'Consider solely the controlling promoter’s annual feedback',
          'Schedule IV Clause VII(3)(b)',
          'Relying only on promoter input violates the objective Board-wide assessment requirement.',
        ],
        [
          'Ignore executive directors completely to avoid biased input',
          'Schedule IV Clause VII(3)(b)',
          'Executive directors’ views must be expressly weighed alongside non-executive directors’ views.',
        ],
        [
          'Survey external retail shareholders before scoring performance',
          'Schedule IV Clause VII(3)(b)',
          'Retail shareholder polling is not part of the Clause VII(3)(b) Chairperson review rule.',
        ],
      ],
    }),
  },

  // ── M5 · BM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s5-audit-committee',
    code: 'M5',
    title: 'Audit Committee — Related Party Transaction',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Audit Committee RPT Compliance Audit (Sec. 177 & 188)',
      content:
        'Verified Audit Committee composition (≥3 directors with IDs forming majority u/s 177(2)), arm’s-length & ordinary-course documentary basis for the ₹48L hosting contract, prior approval requirement u/s 177(4)(iv), interested member recusal, and Sec. 177(7) right of auditor and KMP to be heard (without voting right).',
    },
    counterpartBriefing:
      'As Company Secretary (CM), audit the Audit Committee’s RPT approval procedure, auditor participation right u/s 177(7), and omnibus approval limits before clearing the resolution.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-cm-d1',
        prompt:
          'During Audit Committee deliberations on the ₹48L related-party hosting contract, the statutory auditor asks to speak on pricing but not vote. How must the CS advise?',
        requiredCitations: ['Sec. 177(7)'],
        isHandoffCheck: true,
        correct: [
          'Grant right to be heard; strictly disallow voting rights',
          'Sec. 177(7)',
          'Sec. 177(7) gives auditors and KMP a right to be heard in Audit Committee meetings considering the auditor’s report, but no right to vote.',
        ],
        distractors: [
          [
            'Bar auditor from speaking until the full AGM convenes later',
            'Sec. 177(7)',
            'Sec. 177(7) specifically protects the auditor’s right to be heard in Audit Committee deliberations.',
          ],
          [
            'Give auditor one full vote to break any committee deadlock',
            'Sec. 177(7)',
            'Only Audit Committee member-directors hold voting rights; auditors and KMP have zero voting rights.',
          ],
          [
            'Require written NCLT leave before auditor enters committee',
            'Sec. 177(7)',
            'No NCLT leave is needed; the right flows directly from Sec. 177(7).',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-cm-d2',
        prompt:
          'Management seeks omnibus approval u/s 177(4)(iv) for an unpredictable one-off related-party sale of a factory building. What is the CS check?',
        requiredCitations: ['Sec. 177(4)(iv)', 'Rule 6A MBP Rules'],
        correct: [
          'Refuse omnibus; seek specific prior transaction-level approval',
          'Rule 6A MBP Rules',
          'Omnibus approval covers only repetitive transactions; selling or disposing of an undertaking is expressly barred from omnibus approval.',
        ],
        distractors: [
          [
            'Grant 3-year omnibus approval for any asset sale under ₹50 Cr',
            'Rule 6A MBP Rules',
            'Omnibus approval is valid for at most 1 financial year and excludes undertaking sales/disposals.',
          ],
          [
            'Skip Audit Committee if Board approves the sale unanimously',
            'Sec. 177(4)(iv)',
            'All RPTs (and subsequent modifications) require Audit Committee approval irrespective of Board consent.',
          ],
          [
            'Ratify the completed sale verbally at next year’s committee',
            'Sec. 177(4)(iv)',
            'Only non-material transactions up to ₹1 Cr may be ratified within 3 months, never major undertaking sales.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-cm-standalone',
      prompt:
        'What is the statutory minimum composition requirement for an Audit Committee under Sec. 177(2) of the Companies Act, 2013?',
      requiredCitations: ['Sec. 177(2)'],
      correct: [
        'Minimum 3 directors with Independent Directors forming majority',
        'Sec. 177(2)',
        'Sec. 177(2) requires at least 3 directors with IDs forming a majority (and majority incl. Chairperson able to read/understand FS).',
      ],
      distractors: [
        [
          'Minimum 2 directors appointed exclusively from promoters',
          'Sec. 177(2)',
          'Minimum is 3 directors, not 2, and IDs must form the majority.',
        ],
        [
          'Minimum 5 directors where statutory auditor acts as Chair',
          'Sec. 177(2)',
          'The auditor is never a member or Chairperson of the Audit Committee.',
        ],
        [
          'One managing director plus two senior finance executives',
          'Sec. 177(2)',
          'Only directors can be committee members, and IDs must form a majority.',
        ],
      ],
    }),
  },

  // ── M6 · CM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s6-debenture-holders',
    code: 'M6',
    title: "Debenture Holders' Meeting — Covenant Breach",
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Covenant Breach Brief (Sec. 71 & Rule 18(4) SCD Rules)',
      content:
        'Reviewed Debenture Trust Deed cure trigger, confirmed Debenture Trustee’s mandatory duty u/s 71(6) & Rule 18(4) to convene a meeting on requisition of holders of ≥1/10 in value of debentures or upon event of default, and checked DRR/escrow margin implications.',
    },
    counterpartBriefing:
      'As Board Chairperson, evaluate the CS brief on the covenant breach and Debenture Trustee’s convening power before putting the 90-day cure proposal to debenture holders.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm6-bm-d1',
        prompt:
          'Holders of 12% of outstanding debenture value ask the Debenture Trustee to call a meeting after a DSCR covenant breach. What must the Board accept?',
        requiredCitations: ['Sec. 71(6)', 'Rule 18(4) SCD Rules'],
        isHandoffCheck: true,
        correct: [
          'Acknowledge Trustee power to convene at ≥1/10 value demand',
          'Rule 18(4) SCD Rules',
          'Under Rule 18(4), the Debenture Trustee must convene a meeting on requisition of holders holding ≥1/10 in value or on default.',
        ],
        distractors: [
          [
            'Block the meeting until ≥51 percent in value sign a request',
            'Rule 18(4) SCD Rules',
            'The requisition trigger under Rule 18(4) is 1/10 (10%) in value, not 51%.',
          ],
          [
            'Argue only equity shareholders may requisition any meeting',
            'Rule 18(4) SCD Rules',
            'Debenture holders have a distinct statutory right under the Trust Deed and Rule 18(4).',
          ],
          [
            'Replace the Debenture Trustee unilaterally before meeting date',
            'Sec. 71(5)',
            'Removing a Debenture Trustee requires consent of debenture holders per Trust Deed terms, never unilateral evasion.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm6-bm-d2',
        prompt:
          'Management proposes granting the 90-day cure period without maintaining the required Debenture Redemption Reserve / liquid investment margin. How should the Board rule?',
        requiredCitations: ['Sec. 71(4)', 'Rule 18(7) SCD Rules'],
        correct: [
          'Reject waiver; maintain DRR/DRF liquidity per Rule 18(7) cap',
          'Rule 18(7) SCD Rules',
          'Statutory DRR and 15% annual deposit/investment requirements cannot be bypassed informally during a covenant cure period.',
        ],
        distractors: [
          [
            'Transfer DRR cash into working capital until cure concludes',
            'Rule 18(7)',
            'DRR funds are earmarked strictly for redemption of debentures and cannot be diverted to operations.',
          ],
          [
            'Issue fresh unsecured debentures solely to pay coupon interest',
            'Sec. 71(6)',
            'Fresh issuance during an uncured covenant breach harms existing secured debenture holders.',
          ],
          [
            'Skip disclosing the breach in the upcoming Board’s Report',
            'Sec. 134(3)',
            'Material financing defaults and covenant breaches must be transparently tracked and disclosed.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm6-bm-standalone',
      prompt:
        'Without a CS brief on file, can a company issue debentures carrying voting rights at general meetings of the company?',
      requiredCitations: ['Sec. 71(2)'],
      correct: [
        'Prohibit voting rights; Sec. 71(2) bars voting debentures',
        'Sec. 71(2)',
        'Sec. 71(2) expressly prohibits any company from issuing debentures carrying any voting rights.',
      ],
      distractors: [
        [
          'Allow voting rights whenever debenture term exceeds 10 years',
          'Sec. 71(2)',
          'The prohibition under Sec. 71(2) applies regardless of tenure or security.',
        ],
        [
          'Grant full voting rights once coupon payments slip 30 days',
          'Sec. 71(2)',
          'Default triggers Trustee remedies and NCLT recourse, not general-meeting voting rights.',
        ],
        [
          'Permit voting debentures if authorised by ordinary resolution',
          'Sec. 71(2)',
          'Neither an ordinary nor a special resolution can override the statutory bar in Sec. 71(2).',
        ],
      ],
    }),
  },

  // ── M7 · CM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s7-statutory-trap',
    code: 'M7',
    title: 'TRAP: Statutory Meeting Demand (Sec. 165)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Refusal Note: Abolished Statutory Meeting (1956 Act Sec. 165)',
      content:
        'Confirmed that the Statutory Meeting and Statutory Report under Sec. 165 of the Companies Act, 1956 were abolished under the Companies Act, 2013. Recommended formally declining the demand and instead verifying the mandatory first Board meeting u/s 173(1) (30 days) and INC-20A commencement filing u/s 10A (180 days).',
    },
    counterpartBriefing:
      'As Board Chairperson, review the CS refusal note addressing a shareholder’s demand to convene a "Statutory Meeting" and issue a "Statutory Report".',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm7-bm-d1',
        prompt:
          'A newly appointed investor demands a "Statutory Meeting" within 6 months of incorporation citing old Sec. 165. How should the Board respond?',
        requiredCitations: ['Companies Act, 2013', 'Legacy Sec. 165 (1956 Act)'],
        isHandoffCheck: true,
        correct: [
          'Decline demand; statutory meeting was abolished in 2013 Act',
          'Companies Act, 2013',
          'The Companies Act, 2013 eliminated the Statutory Meeting and Statutory Report required under Sec. 165 of the 1956 Act.',
        ],
        distractors: [
          [
            'Convene meeting within 6 months and file Statutory Report',
            'Legacy Sec. 165',
            'Legacy Sec. 165 of the 1956 Act is no longer in force under the Companies Act, 2013.',
          ],
          [
            'Hold meeting solely because the company is a public company',
            'Companies Act, 2013',
            'Even public companies have no obligation to hold a Statutory Meeting under the 2013 Act.',
          ],
          [
            'Pay RoC compounding fees to waive the first statutory report',
            'Companies Act, 2013',
            'No penalty or compounding applies to a requirement that no longer exists in law.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm7-bm-d2',
        prompt:
          'Which genuine early-life compliance filings should the Board highlight instead in its polite reply to the investor?',
        requiredCitations: ['Sec. 10A', 'Sec. 173(1)', 'Sec. 96(1)'],
        correct: [
          'Cite first BM (30 days), INC-20A (180 days) and first AGM rule',
          'Sec. 10A, 173(1) & 96(1)',
          'Post-incorporation governance uses first BM (30 days), INC-20A declaration (180 days), and first AGM (9 months from FY close).',
        ],
        distractors: [
          [
            'Cite Form 22 statutory report filed with Regional Director',
            'Legacy 1956 Act',
            'Form 22 and Statutory Reports belong to the repealed Companies Act, 1956 regime.',
          ],
          [
            'Claim no meeting is needed for the first 36 months of life',
            'Sec. 173(1) & 96(1)',
            'First Board meeting is mandatory within 30 days and first AGM within 9 months of FY close.',
          ],
          [
            'Promise an extraordinary statutory dividend within 90 days',
            'Sec. 123',
            'Dividends can be declared only out of profits/reserves per Sec. 123, never as a statutory meeting substitute.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm7-bm-standalone',
      prompt:
        'Without a CS note on file, within how many days of incorporation must a company with share capital file Form INC-20A u/s 10A before commencing business?',
      requiredCitations: ['Sec. 10A(1)'],
      correct: [
        'File Form INC-20A within 180 days of incorporation date',
        'Sec. 10A(1)',
        'A company with share capital cannot commence business or borrow until filing INC-20A within 180 days of incorporation.',
      ],
      distractors: [
        [
          'File Form INC-20A within 30 days of holding the first AGM',
          'Sec. 10A(1)',
          'The 180-day clock runs from the date of incorporation, not the first AGM.',
        ],
        [
          'File Form INC-20A within 12 months once profits commence',
          'Sec. 10A(1)',
          'Missing the 180-day deadline triggers penalties and grounds for RoC strike-off inquiry.',
        ],
        [
          'Skip INC-20A filing entirely for newly incorporated entities',
          'Sec. 10A(1)',
          'Every post-2 Nov 2018 company with share capital must file INC-20A before commencing business.',
        ],
      ],
    }),
  },

  // ── M8 · CM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s8-class-meeting',
    code: 'M8',
    title: 'Class Meeting — Variation of Preference Rights',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Class Variation Memo (Sec. 48(1)–(2))',
      content:
        'Verified MOA/AOA authorisation for varying the 10% preference dividend rate to 6%, confirmed requirement for 3/4 written consent or Special Resolution at a separate class meeting of preference shareholders, and noted the 10% dissent right to apply to NCLT within 21 days u/s 48(2).',
    },
    counterpartBriefing:
      'As Chairperson, review the CS memo on reducing the preference share dividend rate from 10% to 6% and manage the dissenting preference shareholders’ statutory rights.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm8-bm-d1',
        prompt:
          'Holders of 14% of the preference share class did not consent to the cut from 10% to 6%. How long do they have to apply to NCLT to cancel the variation?',
        requiredCitations: ['Sec. 48(2)'],
        isHandoffCheck: true,
        correct: [
          'Allow application to NCLT within 21 days of consent or SR',
          'Sec. 48(2)',
          'Under Sec. 48(2), ≥10% of issued shares of the class who did not consent may apply to NCLT within 21 days; variation waits for NCLT order.',
        ],
        distractors: [
          [
            'Give dissenters 60 days after executing the revised payout',
            'Sec. 48(2)',
            'The statutory window is 21 days from consent/resolution, and variation cannot take effect while pending.',
          ],
          [
            'Dismiss their petition unless dissenters hold ≥25 percent',
            'Sec. 48(2)',
            'The dissent threshold under Sec. 48(2) is 10% of the issued shares of that class, not 25%.',
          ],
          [
            'Route dissenters to ordinary civil court instead of NCLT',
            'Sec. 430',
            'Jurisdiction over Sec. 48 class-right variation disputes vests exclusively with NCLT.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm8-bm-d2',
        prompt:
          'If equity shareholders strongly favour cutting preference dividends, can an equity AGM resolution replace the separate preference class meeting?',
        requiredCitations: ['Sec. 48(1)'],
        correct: [
          'No; obtain 3/4 written consent or SR of the affected class',
          'Sec. 48(1)',
          'Sec. 48(1) strictly requires consent of 3/4 in value or a Special Resolution at a separate meeting of that affected class.',
        ],
        distractors: [
          [
            'Yes; equity special resolution overrides every other class',
            'Sec. 48(1)',
            'Equity holders cannot unilaterally dilute another class’s attached rights without Sec. 48(1) class consent.',
          ],
          [
            'Yes; provided Board passes a unanimous resolution first',
            'Sec. 48(1)',
            'Board approval alone cannot alter attached class share rights under Sec. 48(1).',
          ],
          [
            'Yes; simple majority of total members at any EGM suffices',
            'Sec. 48(1)',
            'Even inside the affected class, an ordinary resolution is insufficient; 3/4 or SR is mandatory.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm8-bm-standalone',
      prompt:
        'Within how many days must a copy of NCLT’s final order on a Sec. 48 variation petition be filed with the Registrar u/s 48(4)?',
      requiredCitations: ['Sec. 48(4)'],
      correct: [
        'File copy of NCLT order with Registrar within 30 days',
        'Sec. 48(4)',
        'Sec. 48(4) requires the company to file a copy of the Tribunal’s order with the Registrar within 30 days of the date of order.',
      ],
      distractors: [
        [
          'File copy of NCLT order with Registrar within 90 days',
          'Sec. 48(4)',
          'The filing window under Sec. 48(4) is 30 days, not 90 days.',
        ],
        [
          'File copy solely together with next annual return MGT-7',
          'Sec. 48(4)',
          'Waiting for the annual return breaches the 30-day statutory filing rule in Sec. 48(4).',
        ],
        [
          'Skip RoC filing whenever NCLT confirms original variation',
          'Sec. 48(4)',
          'Every Tribunal order on a Sec. 48 application must be filed with the Registrar within 30 days.',
        ],
      ],
    }),
  },

  // ── M9 · CM_PRIMARY ───────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s9-creditors-sec230',
    code: 'M9',
    title: "Creditors' Meeting — Sec. 230 Scheme Restructuring",
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Scheme Approval Brief (Sec. 230(5)–(6) & Rule 6 CAA Rules)',
      content:
        'Checked 1-month clear notice to creditors, regulatory notices to CG/RoC/IT/sectoral authorities u/s 230(5) (30-day objection window), and the mandatory dual approval test u/s 230(6): majority in number representing ≥3/4 in value of creditors present and voting.',
    },
    counterpartBriefing:
      'As Board Chairperson reviewing the Sec. 230 restructuring scheme, verify the dual approval test and statutory authority notice window before filing with NCLT.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm9-bm-d1',
        prompt:
          'At the creditors’ meeting, 4 of 10 voting creditors holding 82% of the debt vote YES. Reviewing the CS brief, is the scheme passed u/s 230(6)?',
        requiredCitations: ['Sec. 230(6)'],
        isHandoffCheck: true,
        correct: [
          'Reject as failed; majority in number test is not satisfied',
          'Sec. 230(6)',
          'Sec. 230(6) requires BOTH a majority in number (>50%, i.e. ≥6 of 10) AND ≥3/4 in value; 4 of 10 fails headcount.',
        ],
        distractors: [
          [
            'Declare passed because 82% debt value exceeds 75% floor',
            'Sec. 230(6)',
            'Value alone cannot override the cumulative majority-in-number requirement under Sec. 230(6).',
          ],
          [
            'Apply Chairperson casting vote to reach 5 of 10 headcount',
            'Sec. 230(6)',
            'A casting vote cannot convert a failed creditor class majority into statutory approval.',
          ],
          [
            'Ask RoC to sanction the scheme directly without NCLT',
            'Sec. 230(6)',
            'Only NCLT can sanction a Sec. 230 scheme, and only after valid dual approval.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm9-bm-d2',
        prompt:
          'If sectoral regulators notified u/s 230(5) make no representation within 30 days of notice, what is the legal presumption?',
        requiredCitations: ['Sec. 230(5)'],
        correct: [
          'Presume regulators hold no objection to the proposed scheme',
          'Sec. 230(5)',
          'Under Sec. 230(5), failure to submit representations within 30 days creates a presumption of no objection.',
        ],
        distractors: [
          [
            'Presume automatic rejection and cancel the NCLT petition',
            'Sec. 230(5)',
            'Silence after 30 days is presumed to be no representation/objection, not rejection.',
          ],
          [
            'Re-send fresh notices every 30 days until replies arrive',
            'Sec. 230(5)',
            'The Act expressly closes the window at 30 days without infinite re-notice loops.',
          ],
          [
            'Proceed only after obtaining written clearance from RBI',
            'Sec. 230(5)',
            'No perpetual hold applies once proper notice u/s 230(5) completes its 30-day window.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm9-bm-standalone',
      prompt:
        'Without a CS brief on file, what minimum shareholding or debt percentage lets creditors object to a Sec. 230 scheme u/s 230(4) proviso?',
      requiredCitations: ['Sec. 230(4) Proviso'],
      correct: [
        'Members holding ≥10% equity or creditors holding ≥5% debt',
        'Sec. 230(4) Proviso',
        'Objections to a compromise or arrangement may be made only by ≥10% shareholders or ≥5% outstanding debt holders.',
      ],
      distractors: [
        [
          'Any single shareholder holding 1% equity or ₹1,000 debt',
          'Sec. 230(4) Proviso',
          'Small holders cannot stall a Sec. 230 scheme unless they meet the 10% equity or 5% debt threshold.',
        ],
        [
          'Minimum 25% equity or 51% secured debt across all classes',
          'Sec. 230(4) Proviso',
          'The statutory objection thresholds are 10% shareholding and 5% total outstanding debt.',
        ],
        [
          'Objections are barred completely once Board clears draft',
          'Sec. 230(4) Proviso',
          'Eligible members and creditors retain their statutory right to object before the Tribunal.',
        ],
      ],
    }),
  },

  // ── M10 · CM_PRIMARY ──────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s10-postal-ballot',
    code: 'M10',
    title: 'Postal Ballot — Change of Objects Clause (Sec. 110)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Postal Ballot Checklist (Sec. 110 & Rule 22)',
      content:
        'Verified mandatory postal ballot trigger (>200 members excluding OPCs), 30-day voting window from dispatch of notice, appointment of independent Scrutinizer (not in company employment), and alternative e-voting compliance under Sec. 108 where applicable.',
    },
    counterpartBriefing:
      'As Board Chairperson, review the CS postal ballot checklist for altering the MOA Objects Clause and confirm Scrutinizer independence and voting mechanics.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm10-bm-d1',
        prompt:
          'Management suggests appointing the company’s full-time Finance Manager as Scrutinizer to save costs on the postal ballot. How should the Board rule?',
        requiredCitations: ['Rule 22(5) MGT Rules'],
        isHandoffCheck: true,
        correct: [
          'Reject; appoint independent Scrutinizer outside employment',
          'Rule 22(5) MGT Rules',
          'Rule 22(5) bars anyone in the employment of the company from serving as Scrutinizer to protect ballot impartiality.',
        ],
        distractors: [
          [
            'Approve Finance Manager since they know shareholder folios',
            'Rule 22(5) MGT Rules',
            'Employees cannot act as Scrutinizer regardless of familiarity with the register of members.',
          ],
          [
            'Let Managing Director count returned postal ballots alone',
            'Rule 22(5) MGT Rules',
            'A director or officer cannot substitute for an independent Scrutinizer.',
          ],
          [
            'Omit Scrutinizer completely whenever vote exceeds 30 days',
            'Rule 22(5) MGT Rules',
            'Every postal ballot requires a Board-appointed independent Scrutinizer.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm10-bm-d2',
        prompt:
          'Which statutory item cannot be transacted solely through a postal ballot even when a company has 500 shareholders?',
        requiredCitations: ['Sec. 110(1)(a)'],
        correct: [
          'Ordinary business items and director/auditor right-to-be-heard',
          'Sec. 110(1)(a)',
          'Sec. 110(1)(a) expressly excludes ordinary business and any business where directors or auditors have a right to be heard.',
        ],
        distractors: [
          [
            'Alteration of MOA Objects Clause across any public company',
            'Sec. 110(1)(a)',
            'Altering the Objects Clause is one of the primary items designated for postal ballot under Rule 22.',
          ],
          [
            'Shifting the registered office outside the city or town',
            'Rule 22(16)',
            'Shifting RO outside local limits is specifically listed in Rule 22(16) for postal ballot.',
          ],
          [
            'Buyback of shares exceeding the 10% Board approval limit',
            'Rule 22(16)',
            'Sec. 68(2) buybacks are eligible for postal ballot (or e-voting under Sec. 108).',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm10-bm-standalone',
      prompt:
        'Without a CS note on file, what voting window must a postal ballot notice give members to send their assent or dissent u/s 110 & Rule 22?',
      requiredCitations: ['Rule 22(1)', 'Sec. 110'],
      correct: [
        'Provide 30 days from date of dispatch of postal ballot notice',
        'Rule 22(1)',
        'Rule 22 requires members to send assent/dissent in writing within 30 days from the date of dispatch of the notice.',
      ],
      distractors: [
        [
          'Provide 7 clear days from newspaper advertisement only',
          'Rule 22(1)',
          '7 days is too short; Rule 22 mandates a 30-day response period from dispatch.',
        ],
        [
          'Provide 14 working days counted from end of fiscal quarter',
          'Rule 22(1)',
          'The statutory postal ballot response period is 30 calendar days from dispatch.',
        ],
        [
          'Provide 90 days exclusively for resident retail investors',
          'Rule 22(1)',
          'Rule 22 sets a uniform 30-day window for all members.',
        ],
      ],
    }),
  },

  // ── M11 · CM_PRIMARY ──────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s11-buyback-meeting',
    code: 'M11',
    title: 'Buyback Meeting — >10% Equity Buyback (Sec. 68)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Buyback Compliance Audit (Sec. 68, SH-9 & SH-11)',
      content:
        'Verified 18% buyback exceeds the 10% Board cap (hence Special Resolution required u/s 68(2)(b)), confirmed 25% maximum total paid-up capital & free reserves limit, checked 2:1 post-buyback debt-equity ceiling, drafted Declaration of Solvency in Form SH-9 (≥2 directors incl. MD), and calendared 1-year completion + SH-11 return (30 days).',
    },
    counterpartBriefing:
      'As Board Chairperson, examine the CS buyback audit for the proposed 18% equity buyback before recommending the Special Resolution and signing Form SH-9.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm11-bm-d1',
        prompt:
          'Reviewing the CS audit, the Board wants to approve an 18% equity buyback solely by a Board resolution to skip convening an EGM. How should the Board rule?',
        requiredCitations: ['Sec. 68(2)(b)'],
        isHandoffCheck: true,
        correct: [
          'Require Special Resolution; Board limit is capped at 10%',
          'Sec. 68(2)(b)',
          'Board-only buyback is capped at 10% of paid-up equity + free reserves; 18% requires a Special Resolution u/s 68(2)(b).',
        ],
        distractors: [
          [
            'Approve 18% by Board resolution since it stays under 25%',
            'Sec. 68(2)(b)',
            'The 25% cap is the overall maximum with SR; the Board-only ceiling is strictly 10%.',
          ],
          [
            'Use an ordinary resolution at the next quarterly Board meet',
            'Sec. 68(2)(b)',
            'A Special Resolution of members is mandatory whenever buyback exceeds 10%.',
          ],
          [
            'Split the 18% into two 9% Board buybacks in the same year',
            'Sec. 68(2) Proviso',
            'The proviso bars making any fresh buyback offer within 1 year from closure of the preceding offer.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm11-bm-d2',
        prompt:
          'Which statutory solvency filing must directors sign and submit before implementing a Sec. 68 buyback?',
        requiredCitations: ['Sec. 68(6)', 'Form SH-9'],
        correct: [
          'File Form SH-9 signed by ≥2 directors including the MD',
          'Sec. 68(6) & Form SH-9',
          'Before buyback, a Declaration of Solvency in Form SH-9 verified by affidavit must be signed by at least 2 directors (one being MD, if any).',
        ],
        distractors: [
          [
            'File Form SH-9 signed solely by statutory auditor in lieu',
            'Sec. 68(6)',
            'Directors must sign Form SH-9 affirming the company will not become insolvent within 1 year.',
          ],
          [
            'Skip solvency declaration completely for unlisted entities',
            'Sec. 68(6)',
            'Form SH-9 applies to all companies conducting a Sec. 68 buyback (listed or unlisted).',
          ],
          [
            'File Form SH-9 only after completing share extinguishment',
            'Sec. 68(6)',
            'Form SH-9 must be filed BEFORE executing the buyback, while Form SH-11 is filed within 30 days after.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm11-bm-standalone',
      prompt:
        'Without a CS audit on file, what is the maximum post-buyback ratio of secured and unsecured debts owed to paid-up capital and free reserves u/s 68(2)(d)?',
      requiredCitations: ['Sec. 68(2)(d)'],
      correct: [
        'Keep post-buyback debt-to-equity ratio at or below 2:1',
        'Sec. 68(2)(d)',
        'Aggregate secured and unsecured debt owed after buyback must not exceed twice the paid-up capital and free reserves (2:1).',
      ],
      distractors: [
        [
          'Keep post-buyback debt-to-equity ratio strictly below 1:2',
          'Sec. 68(2)(d)',
          'Sec. 68(2)(d) sets a 2:1 maximum (debt ≤ 2× equity), not 1:2.',
        ],
        [
          'Keep post-buyback ratio below 4:1 for manufacturing firms',
          'Sec. 68(2)(d)',
          'Only Government-notified classes may receive higher ratio relaxations; default ceiling is 2:1.',
        ],
        [
          'Exclude all unsecured loans when calculating buyback ratio',
          'Sec. 68(2)(d)',
          'Sec. 68(2)(d) explicitly counts both secured and unsecured debts owed by the company.',
        ],
      ],
    }),
  },

  // ── M12 · CM_PRIMARY ──────────────────────────────────────────────────────
  {
    scenarioId: 'mtg-s12-coc-meeting',
    code: 'M12',
    title: 'Committee of Creditors (CoC) — Sec. 28 Action (IBC)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'RP/CS → CoC Chair Compliance Brief (IBC Sec. 21, 24, 28 & CIRP Reg. 19/22)',
      content:
        'Verified minimum 5-day notice (reducible to ≥24 hours if CoC so resolves), 33% voting-share quorum rule under CIRP Reg. 22, exclusion of related-party financial creditors from representation/voting u/s 21(2), and 66% supermajority voting share needed for raising ₹2.00 Cr interim finance u/s 28(1)(a).',
    },
    counterpartBriefing:
      'As CoC Chair / Board observer during CIRP, verify related-party voting exclusions and the 66% supermajority vote requirement before clearing ₹2.00 Cr interim finance.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm12-bm-d1',
        prompt:
          'A related-party corporate financial creditor holding 20% of debt insists on voting to block the ₹2.00 Cr interim finance. How must the meeting rule u/s 21(2)?',
        requiredCitations: ['IBC Sec. 21(2)'],
        isHandoffCheck: true,
        correct: [
          'Exclude related party from CoC representation and all voting',
          'IBC Sec. 21(2)',
          'Sec. 21(2) first proviso bars related-party financial creditors from representation, participation, or voting in CoC meetings.',
        ],
        distractors: [
          [
            'Permit related party to vote solely on interim finance items',
            'IBC Sec. 21(2)',
            'The statutory bar applies across all CoC decisions with narrow regulated-entity exceptions.',
          ],
          [
            'Cut related party voting weight in half to stay impartial',
            'IBC Sec. 21(2)',
            'No half-weight formula exists; an excluded related party carries zero CoC voting share.',
          ],
          [
            'Require every creditor to leave until the promoter concurs',
            'IBC Sec. 24',
            'Suspended directors may attend without voting rights, and never hold veto over CoC.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm12-bm-d2',
        prompt:
          'With 60% of voting share supporting the ₹2.00 Cr interim finance resolution, is the Sec. 28 action validly approved?',
        requiredCitations: ['IBC Sec. 28(3)'],
        correct: [
          'Decline; Sec. 28 actions require ≥66% CoC voting share',
          'IBC Sec. 28(3)',
          'Sec. 28(3) mandates prior approval by a vote of at least 66% of the voting shares; 60% fails.',
        ],
        distractors: [
          [
            'Approve since 60% clears the general 51% CoC threshold',
            'IBC Sec. 28(3)',
            'Ordinary 51% threshold u/s 21(8) does not apply to Sec. 28 reserved actions requiring 66%.',
          ],
          [
            'Execute finance now and seek ratification after 6 months',
            'IBC Sec. 28(4)',
            'Any Sec. 28 action taken without prior 66% CoC approval is expressly void u/s 28(4).',
          ],
          [
            'Let suspended Managing Director cast the missing 6% share',
            'IBC Sec. 24(4)',
            'Suspended directors have no right to vote at CoC meetings under Sec. 24(4).',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm12-bm-standalone',
      prompt:
        'Without a compliance brief on file, what is the default quorum for a Committee of Creditors meeting under CIRP Regulation 22?',
      requiredCitations: ['CIRP Reg. 22(1)'],
      correct: [
        'Members representing ≥33% of voting rights present/via VC',
        'CIRP Reg. 22(1)',
        'CIRP Reg. 22(1) sets default quorum at 33% of the voting rights present either in person or by video conferencing.',
      ],
      distractors: [
        [
          'Members representing ≥66% of voting rights present physically',
          'CIRP Reg. 22(1)',
          '66% is the voting threshold for Sec. 28/30 resolutions, not the default meeting quorum.',
        ],
        [
          'Any two creditors physically seated irrespective of debt share',
          'CIRP Reg. 22(1)',
          'Unlike Companies Act headcount quorum, CoC quorum is calculated by voting-share percentage.',
        ],
        [
          'At least 51% of total claims admitted across operational creditors',
          'IBC Sec. 21(2)',
          'Operational creditors generally do not sit on the voting CoC except in limited special cases.',
        ],
      ],
    }),
  },
];
