import { makeDualRoleDecision } from './types';
import type { Dept5DualRoleSpec } from '../../../components/corp-engine/dualRole/Dept5DualRoleControls';

/**
 * Department 5 Group B — BM_PRIMARY (12 modules):
 * Board Meetings (M5.15–M5.21), Committees (M5.22–M5.24),
 * Video Conferencing (M5.25), and Board Minutes (M5.26).
 *
 * Existing workbench = Board of Directors / Chairperson / Committee (BM).
 * Added dual-role counterpart = Company Secretary / Compliance Officer (CM).
 * Updated for December 2026 ICAI CA Inter amendments:
 * - Small Co ≤ ₹10 Cr paid-up AND ≤ ₹100 Cr turnover (eff. 1 Dec 2025) in M5.15.
 * - CSR ZCZP Social Stock Exchange up to 10% (eff. 27 May 2026) in M5.24.
 * Zero in option labels, citations, prompts, or handoff artifacts.
 */
export const DEPT5_BOARD_DUAL_ROLE: Dept5DualRoleSpec[] = [
  {
    scenarioId: 'm5-15-board-frequency',
    code: 'M5.15',
    title: 'Board Meeting Frequency & Gaps (Sec. 173)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Board Calendar Compliance Audit (Sec. 173)',
      content:
        'Checked first BM within 30 days of incorporation, minimum 4 BMs/year with ≤120-day gap between two consecutive meetings, and exemption for OPC/Small/Dormant companies (1 BM in each half of calendar year, ≥90-day gap). Verified updated Small Co test: paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr (eff. 1 Dec 2025).',
    },
    counterpartBriefing:
      'As Company Secretary (CM), audit the company’s Board calendar against Sec. 173 frequency and the December 2025 Small Company thresholds before handing the note to the Chairperson.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-15-cm-d1',
        prompt: 'A private company has paid-up capital of ₹8 Cr and turnover of ₹85 Cr (FY 2025–26). How many Board meetings are required u/s 173(5)?',
        requiredCitations: ['Sec. 173(5)', 'Sec. 2(85) eff. 1 Dec 2025'],
        isHandoffCheck: true,
        correct: [
          '1 BM per calendar half-year with ≥90-day gap (Small Co)',
          'Sec. 173(5) & Sec. 2(85)',
          'With paid-up ≤ ₹10 Cr and turnover ≤ ₹100 Cr (eff. 1 Dec 2025), it qualifies as a Small Company exempt from 4 BMs/year.',
        ],
        distractors: [
          [
            '4 BMs per year because capital exceeds old ₹4 Cr cap',
            'Sec. 2(85)',
            'The revised threshold effective 1 Dec 2025 is ₹10 Cr paid-up capital and ₹100 Cr turnover.',
          ],
          [
            'Zero BMs required if all directors reside in same city',
            'Sec. 173(5)',
            'Every qualifying Small Company must hold at least 2 BMs per year (one in each half-year).',
          ],
          [
            '1 BM per quarter with maximum gap of 90 calendar days',
            'Sec. 173(5)',
            'Sec. 173(5) sets a MINIMUM gap of 90 days between the two half-yearly meetings, not maximum.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-15-cm-d2',
        prompt: 'A public company held BM1 on 1 April and proposes BM2 on 5 August (126 days later). What must the CS record?',
        requiredCitations: ['Sec. 173(1)'],
        correct: [
          'Flag non-compliance; gap exceeds maximum 120 consecutive days',
          'Sec. 173(1)',
          'Sec. 173(1) requires at least 4 BMs every year with not more than 120 days between two consecutive meetings.',
        ],
        distractors: [
          [
            'Approve date since 4 meetings still fit inside fiscal year',
            'Sec. 173(1)',
            'Meeting the count of 4 does not cure exceeding the 120-day maximum gap.',
          ],
          [
            'Ignore excess because weekends are excluded from 120-day count',
            'Sec. 173(1)',
            '120 days are counted as consecutive calendar days without excluding weekends.',
          ],
          [
            'Wait until calendar year end to apply for automatic waiver',
            'Sec. 173(1)',
            'No automatic waiver exists; CS must reschedule BM2 to on or before 30 July.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-15-cm-standalone',
      prompt: 'Within how many days of incorporation must a newly formed company hold its very first Board meeting u/s 173(1)?',
      requiredCitations: ['Sec. 173(1)'],
      correct: [
        'Hold first Board meeting within 30 days of incorporation',
        'Sec. 173(1)',
        'Every company must hold the first meeting of the Board of Directors within 30 days of the date of its incorporation.',
      ],
      distractors: [
        [
          'Hold first Board meeting within 60 days of incorporation',
          'Sec. 173(1)',
          'Sec. 173(1) mandates 30 days, not 60 days.',
        ],
        [
          'Hold first Board meeting within 120 days of incorporation',
          'Sec. 173(1)',
          '120 days is the maximum gap between consecutive meetings, not the first-meeting deadline.',
        ],
        [
          'Hold first Board meeting within 9 months of incorporation',
          'Sec. 173(1)',
          '9 months from FY close is the first AGM deadline u/s 96(1), not first Board meeting.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-16-board-notice',
    code: 'M5.16',
    title: 'Board Notice & Shorter Notice (Sec. 173(3))',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Sec. 173(3) Notice Compliance Sheet',
      content:
        'Verified minimum 7 days’ written notice to every director at registered address in India (hand delivery, post, or electronic means), plus shorter-notice Independent Director presence rule (or subsequent ratification by majority of directors including ≥1 ID).',
    },
    counterpartBriefing:
      'As CS, validate the notice period, delivery modes, and shorter-notice ratification condition for the Chairperson’s Board meeting.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-16-cm-d1',
        prompt: 'A public company calls an urgent BM on 2 days’ notice; no Independent Director attends. What must the CS insert in the draft resolution note?',
        requiredCitations: ['Sec. 173(3) Proviso'],
        isHandoffCheck: true,
        correct: [
          'Circulate decisions; final only if ≥1 ID ratifies subsequently',
          'Sec. 173(3) Proviso',
          'Without an ID present at a shorter-notice BM, decisions must be circulated to all directors and are final only upon ratification by ≥1 ID.',
        ],
        distractors: [
          [
            'Declare meeting completely void with no post-meeting cure available',
            'Sec. 173(3) Proviso',
            'The statute provides a ratification cure via circulation to all directors and approval by ≥1 ID.',
          ],
          [
            'Treat decisions final immediately if MD and CFO approve',
            'Sec. 173(3) Proviso',
            'Executive officers cannot substitute for the mandatory Independent Director ratification.',
          ],
          [
            'Wait until next Annual General Meeting for shareholder ratification',
            'Sec. 173(3) Proviso',
            'Ratification must come from at least one Independent Director, not shareholders.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-16-cm-d2',
        prompt: 'A CS intentionally skipped notifying one dissenting director while inviting all others. What is the legal impact?',
        requiredCitations: ['Sec. 173(3)', 'Sec. 173(4)'],
        correct: [
          'Meeting invalid; ₹25,000 penalty applies to defaulting officer',
          'Sec. 173(3)–(4)',
          'Notice must be given to every director; deliberate omission vitiates proceedings and triggers ₹25,000 penalty u/s 173(4).',
        ],
        distractors: [
          [
            'Meeting valid if remaining directors represent over two-thirds board',
            'Sec. 173(3)',
            'Notice to every single director is mandatory regardless of majority attendance.',
          ],
          [
            'Only civil warning applies; zero monetary penalty under statute',
            'Sec. 173(4)',
            'Sec. 173(4) imposes a ₹25,000 penalty on every officer whose duty is to give notice.',
          ],
          [
            'Valid if the dissenting director is invited to next meeting',
            'Sec. 173(3)',
            'Inviting the director next quarter does not cure deliberate omission.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-16-cm-standalone',
      prompt: 'For SS-1 compliance when sending Board notice by speed post, how many additional days should the CS add to the 7-day notice period?',
      requiredCitations: ['SS-1 Para 1.3.7'],
      correct: [
        'Add 2 extra days for postal transit time (9 days)',
        'SS-1 Para 1.3.7',
        'SS-1 requires adding 2 days to the 7-day notice period when notice/agenda are sent by speed post or registered post.',
      ],
      distractors: [
        [
          'Add zero extra days since dispatch date starts clock immediately',
          'SS-1 Para 1.3.7',
          'Only email/hand delivery avoids the 2-day postal transit buffer under SS-1.',
        ],
        [
          'Add 7 extra days doubling total postal notice to 14',
          'SS-1 Para 1.3.7',
          'SS-1 adds 2 days for post/courier, not 7 days.',
        ],
        [
          'Add 15 extra days matching draft minutes circulation window',
          'SS-1 Para 1.3.7',
          '15 days is the post-meeting draft minutes circulation rule, not notice transit.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-17-board-quorum',
    code: 'M5.17',
    title: 'Disinterested Quorum & Adjournment (Sec. 174)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Sec. 174 Quorum Calculation Sheet',
      content:
        'Computed Board quorum = higher of 1/3rd of total strength (fraction rounded UP) or 2 directors; continuing directors may act only to raise strength to quorum or summon GM. Verified Sec. 174(3) interested-director rule (if interested ≥2/3rds, remaining ≥2 disinterested form quorum).',
    },
    counterpartBriefing:
      'As CS, compute exact statutory quorum for the Chairperson before each agenda item, accounting for interested directors u/s 174(3).',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-17-cm-d1',
        prompt: 'Total Board strength is 10 directors. What is the rounded Sec. 174(1) quorum, and if 7 directors are interested in an item, what quorum applies?',
        requiredCitations: ['Sec. 174(1)', 'Sec. 174(3)'],
        isHandoffCheck: true,
        correct: [
          'Normal quorum 4; Sec. 174(3) allows 3 disinterested directors',
          'Sec. 174(1) & (3)',
          '1/3rd of 10 = 3.33 rounded up to 4. Since interested (7) ≥ 2/3rds of 10 (6.67), the 3 disinterested directors form valid quorum.',
        ],
        distractors: [
          [
            'Normal quorum 3; Sec. 174(3) forces adjournment to next week',
            'Sec. 174(1)',
            'Fractions always round UP (3.33 → 4), and 3 disinterested ≥ 2 satisfies Sec. 174(3).',
          ],
          [
            'Normal quorum 4; item fails because 3 is below 4',
            'Sec. 174(3)',
            'Sec. 174(3) overrides normal quorum when ≥2/3rds of total strength are interested (min 2 disinterested).',
          ],
          [
            'Normal quorum 5; interested directors count only for opening roll-call',
            'Sec. 174(3)',
            'Normal quorum is 1/3rd (not 1/2), and interested directors are excluded from quorum for that item.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-17-cm-d2',
        prompt: 'A Board meeting lacks quorum and Articles are silent. When does the adjourned meeting automatically reconvene?',
        requiredCitations: ['Sec. 174(4)'],
        correct: [
          'Same day, time, and place next week (or next non-holiday)',
          'Sec. 174(4)',
          'If adjourned for want of quorum, unless AOA provides otherwise, it stands adjourned to same day next week (or next non-national holiday day).',
        ],
        distractors: [
          [
            'Cancelled permanently; fresh 7-day notice required for new meeting',
            'Sec. 174(4)',
            'Automatic adjournment applies unless Articles specify otherwise (unlike requisitioned GM).',
          ],
          [
            'Reconvened exactly 24 hours later at registered office address',
            'Sec. 174(4)',
            'The statutory interval is the same day next week, not 24 hours.',
          ],
          [
            'Proceeds immediately after waiting 30 minutes with one director',
            'Sec. 174(4)',
            'Waiting 30 minutes does not allow one director to transact business at a Board meeting.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-17-cm-standalone',
      prompt: 'Due to sudden resignations, only 1 continuing director remains on a 3-director Board. What may that director validly do u/s 174(2)?',
      requiredCitations: ['Sec. 174(2)'],
      correct: [
        'Act only to appoint directors for quorum or call GM',
        'Sec. 174(2)',
        'When Board falls below quorum, continuing directors may act only to increase number to quorum or summon a general meeting.',
      ],
      distractors: [
        [
          'Approve annual financial statements and declare an interim dividend',
          'Sec. 174(2)',
          'Continuing directors below quorum cannot transact substantive business.',
        ],
        [
          'Sign a ₹10 Cr loan agreement with the company bank',
          'Sec. 174(2)',
          'Sec. 174(2) strictly bars non-reconstitution borrowing decisions below quorum.',
        ],
        [
          'Nothing at all; only NCLT can appoint fresh directors',
          'Sec. 174(2)',
          'Continuing directors retain narrow power to reconstitute quorum or summon a GM.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-18-circulation',
    code: 'M5.18',
    title: 'Resolution by Circulation (Sec. 175)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Chairperson Sec. 175 Circulation Compliance Note',
      content:
        'Verified draft resolution circulated with necessary papers to ALL directors at registered addresses in India (hand/post/electronic), majority of directors entitled to vote approved, and <1/3rd total directors demanded physical Board meeting review.',
    },
    counterpartBriefing:
      'As CS, screen a proposed circular resolution against Sec. 175 demand blocks, non-circulable items, and mandatory noting at the next BM.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-18-cm-d1',
        prompt: 'On a 9-director Board, 6 directors approved a circular resolution by email, while 3 directors requested it be decided at a Board meeting. What must the CS record?',
        requiredCitations: ['Sec. 175(1) Proviso'],
        isHandoffCheck: true,
        correct: [
          'Place before BM; 3 of 9 (1/3rd) blocked circulation route',
          'Sec. 175(1) Proviso',
          'If not less than 1/3rd of the total number of directors require a resolution to be decided at a meeting, Chairperson must put it to a meeting.',
        ],
        distractors: [
          [
            'Declare resolution passed immediately since 6 of 9 is majority',
            'Sec. 175(1) Proviso',
            '1/3rd of total strength (3 of 9) triggers mandatory shift to a Board meeting.',
          ],
          [
            'Count only 3 objecting directors if they are Independent Directors',
            'Sec. 175(1) Proviso',
            'Any 1/3rd of total directors—whether independent or not—can trigger meeting review.',
          ],
          [
            'Discard resolution completely for the rest of the year',
            'Sec. 175(1) Proviso',
            'It is not rejected; it must simply be placed on the agenda of a Board meeting.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-18-cm-d2',
        prompt: 'After a circular resolution is validly passed, what follow-up record action must the CS complete?',
        requiredCitations: ['Sec. 175(2)'],
        correct: [
          'Note at next BM and make part of its minutes',
          'Sec. 175(2)',
          'Sec. 175(2) mandates noting every passed circular resolution at the subsequent Board meeting and including it in those minutes.',
        ],
        distractors: [
          [
            'File every circular resolution automatically in Form MGT-14',
            'Sec. 175(2)',
            'Only matters falling u/s 117(3) require MGT-14, not ordinary circular resolutions.',
          ],
          [
            'Keep email threads private without adding to minutes book',
            'Sec. 175(2)',
            'Omitting a passed circular resolution from subsequent BM minutes violates Sec. 175(2).',
          ],
          [
            'Seek retrospective ratification from shareholders at the next AGM',
            'Sec. 175(2)',
            'Noting occurs at the next Board meeting, not by shareholder ratification.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-18-cm-standalone',
      prompt: 'Which matter is strictly prohibited from being passed via resolution by circulation and requires a physical/VC Board meeting?',
      requiredCitations: ['Sec. 179(3)', 'Sec. 134(1)', 'Sec. 203'],
      correct: [
        'Approving financial statements and Board’s Report u/s 134(1)',
        'Sec. 134(1) & SS-1',
        'Approval of annual financial statements, Board’s Report, and key Sec. 179(3) matters must occur at a duly convened Board meeting.',
      ],
      distractors: [
        [
          'Approving minor office stationery vendor renewal of ₹25,000',
          'Sec. 175(1)',
          'Routine vendor renewals may validly be passed by circulation if not restricted by AOA.',
        ],
        [
          'Authorising CS to open a routine branch utility account',
          'Sec. 175(1)',
          'Routine operational approvals are eligible for circular resolution.',
        ],
        [
          'Fixing standard staff holiday calendar for next fiscal year',
          'Sec. 175(1)',
          'Internal HR calendars are not barred from circular resolution.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-19-board-powers',
    code: 'M5.19',
    title: 'Powers of Board (Sec. 179(3))',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Sec. 179(3) Delegation & MGT-14 Sheet',
      content:
        'Segregated non-delegable Board powers (e.g., issue securities, make calls, buy-back, approve FS/Board’s Report, diversify, merge) from delegable powers (borrow money, invest funds, grant loans/guarantees) to committee/MD/manager/principal officer, plus public-company MGT-14 clock (30 days).',
    },
    counterpartBriefing:
      'As CS, stop unlawful delegation of non-delegable Sec. 179(3) powers and prepare public-company MGT-14 filings.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-19-cm-d1',
        prompt: 'The Board wants to delegate "buy-back of shares" and "borrowing up to ₹5 Cr" to the Managing Director. How should the CS advise?',
        requiredCitations: ['Sec. 179(3) Proviso'],
        isHandoffCheck: true,
        correct: [
          'Allow borrowing delegation only; buy-back cannot be delegated',
          'Sec. 179(3) Proviso',
          'Only clauses (d) borrow, (e) invest funds, and (f) grant loans/guarantees/security may be delegated by Board resolution.',
        ],
        distractors: [
          [
            'Allow both delegations by passing one unanimous Board resolution',
            'Sec. 179(3) Proviso',
            'Buy-back under clause (b) cannot be delegated to an MD or committee.',
          ],
          [
            'Block both delegations; nothing in Sec. 179(3) is delegable',
            'Sec. 179(3) Proviso',
            'Clauses (d), (e), and (f) are expressly delegable via a duly passed Board resolution.',
          ],
          [
            'Allow buy-back delegation solely if Company Secretary countersigns order',
            'Sec. 179(3) Proviso',
            'CS countersignature cannot override a statutory bar against delegation.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-19-cm-d2',
        prompt: 'A public company passed a Sec. 179(3) resolution to approve financial statements. Which filing must the CS complete?',
        requiredCitations: ['Sec. 117(3)(g)'],
        correct: [
          'File Form MGT-14 with RoC within 30 days',
          'Sec. 117(3)(g)',
          'Public companies must file covered Sec. 179(3) Board resolutions in Form MGT-14 within 30 days (exempt for private companies).',
        ],
        distractors: [
          [
            'File Form CHG-1 with RoC within 30 days immediately',
            'Sec. 77',
            'Form CHG-1 applies only to creation/modification of charges, not approving financial statements.',
          ],
          [
            'Skip MGT-14 because AOC-4 filing already encloses Board resolution',
            'Sec. 117(3)(g)',
            'Filing AOC-4 does not exempt a public company from filing the Sec. 179(3) resolution in MGT-14.',
          ],
          [
            'File Form DIR-12 notifying statutory auditor of approved accounts',
            'Sec. 170',
            'DIR-12 records director/KMP changes, not financial statement approval.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-19-cm-standalone',
      prompt: 'For a banking company in its ordinary course of business, accepting deposits from the public or borrowing from banks is:',
      requiredCitations: ['Sec. 179(3) Second Proviso'],
      correct: [
        'Exempt from being treated as Sec. 179(3)(d) borrowing power',
        'Sec. 179(3) Second Proviso',
        'Acceptance of public deposits and ordinary-course bank borrowings by banking companies are excluded from Sec. 179(3)(d).',
      ],
      distractors: [
        [
          'Strictly requiring a separate Board resolution per single deposit',
          'Sec. 179(3) Second Proviso',
          'The proviso avoids paralyzing routine banking operations.',
        ],
        [
          'Requiring prior Special Resolution from bank shareholders each quarter',
          'Sec. 179(3)',
          'Ordinary-course banking deposits never require quarterly SRs.',
        ],
        [
          'Completely barred under the Companies Act, 2013',
          'Sec. 179(3)',
          'Banking companies operate under the Banking Regulation Act and this express proviso.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-20-board-restrictions',
    code: 'M5.20',
    title: 'Restrictions on Board Powers (Sec. 180)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Sec. 180 Special Resolution Compliance Memo',
      content:
        'Checked "undertaking" test (investment >20% of net worth OR generates >20% total income), borrowing cap (aggregate borrowings > paid-up capital + free reserves + securities premium, excluding temporary loans), and confirmed private company exemption u/s 180 (GSR 464(E)).',
    },
    counterpartBriefing:
      'As CS, check whether a proposed divestment or borrowing breaches Sec. 180 limits requiring shareholder Special Resolution.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-20-cm-d1',
        prompt: 'A public company has ₹20 Cr paid-up capital, ₹10 Cr free reserves, ₹5 Cr securities premium, ₹28 Cr existing term debt, and plans ₹10 Cr new term loan (plus ₹4 Cr temporary CC). Need SR u/s 180(1)(c)?',
        requiredCitations: ['Sec. 180(1)(c)'],
        isHandoffCheck: true,
        correct: [
          'Yes; ₹38 Cr term debt exceeds ₹35 Cr ceiling',
          'Sec. 180(1)(c)',
          'Cap = 20 + 10 + 5 = ₹35 Cr. Excluding the ₹4 Cr temporary loan, ₹28 + ₹10 = ₹38 Cr exceeds ₹35 Cr, requiring SR.',
        ],
        distractors: [
          [
            'No; securities premium is doubled before computing borrowing ceiling',
            'Sec. 180(1)(c)',
            'Ceiling equals paid-up capital + free reserves + securities premium once (not doubled).',
          ],
          [
            'No; only if total debt crosses ₹50 Cr flat limit',
            'Sec. 180(1)(c)',
            'The limit is company-specific (net owned funds formula), not a flat ₹50 Cr.',
          ],
          [
            'Yes; temporary cash-credit loan also counts toward ₹42 Cr',
            'Sec. 180(1)(c)',
            'Temporary loans obtained in the ordinary course of business are excluded from the Sec. 180(1)(c) calculation.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-20-cm-d2',
        prompt: 'A private company (not subsidiary of a public company) plans to sell its main factory. Must the CS notice an EGM for Sec. 180(1)(a) SR?',
        requiredCitations: ['GSR 464(E)'],
        correct: [
          'Exempt; Sec. 180 does not apply to private companies',
          'GSR 464(E)',
          'Private companies (having no default u/s 92/137) are exempt from Sec. 180 Special Resolution requirements.',
        ],
        distractors: [
          [
            'Mandatory SR because factory exceeds 20% of net worth',
            'GSR 464(E)',
            'The undertaking test applies to public companies, not exempt private companies.',
          ],
          [
            'Mandatory ordinary resolution plus RoC prior written approval',
            'Sec. 180(1)(a)',
            'No RoC prior approval applies under Sec. 180(1)(a).',
          ],
          [
            'Only exempt if factory buyer is a government company',
            'GSR 464(E)',
            'The private-company exemption is entity-based, not buyer-based.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-20-cm-standalone',
      prompt: 'When does a division qualify as an "undertaking" under the Explanation to Sec. 180(1)(a)?',
      requiredCitations: ['Sec. 180(1)(a) Expl.'],
      correct: [
        'Investment >20% net worth OR generates >20% total income',
        'Sec. 180(1)(a) Expl.',
        'Either investment exceeds 20% of net worth or the undertaking generates 20% of total income in the preceding FY.',
      ],
      distractors: [
        [
          'Employs >20% of total company workforce in one state',
          'Sec. 180(1)(a) Expl.',
          'The statutory definition uses net worth investment and total income, not headcount.',
        ],
        [
          'Investment >50% of net worth AND >50% total income',
          'Sec. 180(1)(a) Expl.',
          'The threshold is 20% (not 50%) and uses OR (not AND).',
        ],
        [
          'Any asset carrying book value above ₹1 crore flat',
          'Sec. 180(1)(a) Expl.',
          'No flat ₹1 crore asset cutoff defines an undertaking under Sec. 180(1)(a).',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-21-director-interest',
    code: 'M5.21',
    title: 'Disclosure of Interest & MBP-1 (Sec. 184)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Form MBP-1 & Sec. 184 Register Audit',
      content:
        'Collected Form MBP-1 at first BM of FY and upon any change (next BM), verified 2% shareholding / promoter / manager / CEO trigger for contract disclosure u/s 184(2), maintained MBP-4 register custody (8 years), and noted private-company exception (participate after disclosure, GSR 464(E)).',
    },
    counterpartBriefing:
      'As CS, verify Form MBP-1 disclosures, update MBP-4 register, and enforce recusal rules for interested directors.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-21-cm-d1',
        prompt: 'Director A holds 2.5% equity in Supplier Co. At a public-company BM approving a contract with Supplier Co, what must the CS enforce?',
        requiredCitations: ['Sec. 184(2)'],
        isHandoffCheck: true,
        correct: [
          'Disclose interest and abstain from participating in the item',
          'Sec. 184(2)',
          'Holding >2% (with any other director) triggers Sec. 184(2) disclosure and bars participation at a public-company BM.',
        ],
        distractors: [
          [
            'No disclosure needed until shareholding crosses 5% threshold limit',
            'Sec. 184(2)',
            'The statutory trigger under Sec. 184(2)(a) is MORE than 2% shareholding.',
          ],
          [
            'Disclose interest briefly then vote normally to maintain harmony',
            'Sec. 184(2)',
            'Participation after disclosure is allowed only for private companies (GSR 464(E)), not public companies.',
          ],
          [
            'Count Director A in quorum solely for voting headcount',
            'Sec. 174(3)',
            'An interested director is excluded from quorum u/s 174(3) on that agenda item.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-21-cm-d2',
        prompt: 'Where and for how many years must the CS keep collected Form MBP-1 notices in safe custody?',
        requiredCitations: ['Rule 9(2) MBP Rules'],
        correct: [
          'At registered office in CS custody for 8 FYs',
          'Rule 9(2)',
          'Form MBP-1 notices must be preserved at the registered office in custody of the CS/authorised person for 8 years from the end of the FY.',
        ],
        distractors: [
          [
            'At statutory auditor’s office for 3 calendar years only',
            'Rule 9(2)',
            'Notices stay at the registered office for 8 years, not 3 years with auditors.',
          ],
          [
            'Shredded immediately after entering summary into Form MGT-7',
            'Rule 9(2)',
            'Shredding within 8 years breaches Rule 9(2) record-retention duties.',
          ],
          [
            'Filed on MCA portal every month inside Form DIR-3 KYC',
            'Rule 9(2)',
            'MBP-1 is kept internally at the registered office; it is not filed with RoC monthly.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-21-cm-standalone',
      prompt: 'If a director holds a contract without disclosing interest u/s 184(2), what is the status of the contract and office under the Act?',
      requiredCitations: ['Sec. 184(3)', 'Sec. 167(1)(c)–(d)'],
      correct: [
        'Contract voidable by company; director vacates office automatically',
        'Sec. 184(3) & 167(1)',
        'The contract is voidable at the option of the company, and the director automatically vacates office u/s 167(1)(c)/(d).',
      ],
      distractors: [
        [
          'Contract stays permanently binding; director pays ₹500 fine only',
          'Sec. 184(3)',
          'Non-disclosure causes automatic vacation of office and makes the contract voidable.',
        ],
        [
          'Contract void ab initio; company cannot ever enforce it',
          'Sec. 184(3)',
          'It is voidable at the company’s option, not automatically void ab initio.',
        ],
        [
          'No consequence unless vendor fails to deliver contracted goods',
          'Sec. 184(3)',
          'Breach occurs on non-disclosure regardless of contract performance.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-22-audit-committee',
    code: 'M5.22',
    title: 'Audit Committee (Sec. 177 & Rule 6)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Audit Committee Chair Compliance Note (Sec. 177)',
      content:
        'Checked Rule 6 applicability (listed public, or unlisted public with paid-up ≥₹10 Cr OR turnover ≥₹100 Cr OR loans/debentures/deposits >₹50 Cr), composition (≥3 directors, majority IDs, majority able to read/understand FS), and Sec. 177(4)(iv) omnibus/RPT approval.',
    },
    counterpartBriefing:
      'As CS supporting the Audit Committee, verify applicability, composition, and Related Party Transaction approvals.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-22-cm-d1',
        prompt: 'An unlisted public company has paid-up ₹8 Cr, turnover ₹65 Cr, and outstanding bank loans ₹54 Cr. Must the CS initiate Audit Committee constitution?',
        requiredCitations: ['Sec. 177(1)', 'Rule 6 Meetings Rules'],
        isHandoffCheck: true,
        correct: [
          'Yes; aggregate loans exceeding ₹50 Cr triggers Rule 6',
          'Rule 6',
          'Rule 6 triggers on ANY one limb: paid-up ≥₹10 Cr OR turnover ≥₹100 Cr OR aggregate loans/borrowings/debentures/deposits >₹50 Cr.',
        ],
        distractors: [
          [
            'No; all three thresholds must be crossed simultaneously together',
            'Rule 6',
            'The three criteria in Rule 6 are alternative (OR), not cumulative.',
          ],
          [
            'No; unlisted public companies are exempt from Audit Committee',
            'Sec. 177(1)',
            'Sec. 177 covers listed companies plus prescribed classes of unlisted public companies.',
          ],
          [
            'No; bank loans count only if secured by debentures',
            'Rule 6',
            'Rule 6 counts aggregate outstanding loans, borrowings, debentures, and deposits exceeding ₹50 Cr.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-22-cm-d2',
        prompt: 'A 4-member Audit Committee has 2 Executive Directors and 2 Independent Directors. Is the composition compliant u/s 177(2)?',
        requiredCitations: ['Sec. 177(2)'],
        correct: [
          'Non-compliant; majority of members must be Independent Directors',
          'Sec. 177(2)',
          'Minimum 3 directors with Independent Directors forming a majority (2 of 4 is only 50%, not a majority).',
        ],
        distractors: [
          [
            'Compliant; exactly 50% Independent Directors satisfies statutory rule',
            'Sec. 177(2)',
            'Sec. 177(2) requires Independent Directors to form a majority (>50%).',
          ],
          [
            'Compliant if the CFO acts as non-voting third member',
            'Sec. 177(2)',
            'CFO is an invitee, not a director counting toward the ID majority.',
          ],
          [
            'Non-compliant because committee size can never exceed three',
            'Sec. 177(2)',
            '3 is the minimum size, not a maximum cap.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-22-cm-standalone',
      prompt: 'When evaluating Sec. 177(4)(iv) omnibus approval for routine RPTs, for what maximum period does an omnibus approval stay valid?',
      requiredCitations: ['Rule 6A(3) Meetings Rules'],
      correct: [
        'Valid for a period not exceeding one financial year',
        'Rule 6A(3)',
        'Omnibus approval is valid for up to one financial year and requires fresh approval after expiry.',
      ],
      distractors: [
        [
          'Valid indefinitely until revoked by Special Resolution at AGM',
          'Rule 6A(3)',
          'Rule 6A limits omnibus approvals to a single financial year.',
        ],
        [
          'Valid for 3 consecutive financial years without fresh review',
          'Rule 6A(3)',
          'Annual renewal is mandatory after one financial year.',
        ],
        [
          'Valid for 6 months requiring half-yearly AGM shareholder confirmation',
          'Rule 6A(3)',
          'The ceiling is one financial year, renewed by the Audit Committee.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-23-nrc-src',
    code: 'M5.23',
    title: 'NRC & Stakeholders Relationship Committee (Sec. 178)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board NRC & SRC Compliance Sheet (Sec. 178)',
      content:
        'Checked NRC composition (≥3 Non-Executive Directors, ≥1/2 Independent; Chairperson of company cannot chair NRC), SRC trigger (>1,000 shareholders, debenture-holders, deposit-holders, and other security holders at any time during FY; non-executive Chairperson).',
    },
    counterpartBriefing:
      'As CS, audit whether NRC and SRC composition and applicability satisfy Sec. 178.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-23-cm-d1',
        prompt: 'The Executive Chairperson of the company wants to also chair the Nomination & Remuneration Committee. What must the CS record?',
        requiredCitations: ['Sec. 178(1) Proviso'],
        isHandoffCheck: true,
        correct: [
          'Allow as member only; Chairperson cannot chair the NRC',
          'Sec. 178(1) Proviso',
          'The Chairperson of the company (executive or non-executive) may be appointed as a member of NRC, but shall NOT chair the NRC.',
        ],
        distractors: [
          [
            'Approve as NRC Chair if majority members agree verbally',
            'Sec. 178(1) Proviso',
            'Verbal Board consent cannot override the express statutory bar in Sec. 178(1).',
          ],
          [
            'Bar Chairperson from even attending or joining NRC meetings',
            'Sec. 178(1) Proviso',
            'The Chairperson is permitted to be appointed as a member of the NRC.',
          ],
          [
            'Approve because restriction applies only to Audit Committee Chair',
            'Sec. 178(1) Proviso',
            'The bar on chairing is specifically stated in Sec. 178(1) for the NRC.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-23-cm-d2',
        prompt: 'A company has 720 equity shareholders and 380 debenture holders (total 1,100 security holders). Is SRC mandatory u/s 178(5)?',
        requiredCitations: ['Sec. 178(5)'],
        correct: [
          'Yes; combined security holders exceed 1,000 during the FY',
          'Sec. 178(5)',
          'SRC is triggered when a company has more than 1,000 shareholders, debenture-holders, deposit-holders, and any other security holders combined.',
        ],
        distractors: [
          [
            'No; only equity shareholders count towards the 1,000 threshold',
            'Sec. 178(5)',
            'Sec. 178(5) aggregates shareholders, debenture-holders, deposit-holders, and other security holders.',
          ],
          [
            'No; threshold applies only when equity holders exceed 2,000',
            'Sec. 178(5)',
            'The statutory trigger is >1,000 security holders.',
          ],
          [
            'Yes; but only for private companies with foreign debt',
            'Sec. 178(5)',
            'Sec. 178(5) applies to any company crossing 1,000 security holders in a FY.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-23-cm-standalone',
      prompt: 'Which director category must head the Stakeholders Relationship Committee (SRC) u/s 178(5)?',
      requiredCitations: ['Sec. 178(5)'],
      correct: [
        'A Non-Executive Director appointed as Chairperson by the Board',
        'Sec. 178(5)',
        'Sec. 178(5) explicitly requires the SRC to consist of a Chairperson who shall be a non-executive director.',
      ],
      distractors: [
        [
          'The Managing Director or Chief Executive Officer ex officio',
          'Sec. 178(5)',
          'Executive directors cannot chair the SRC under Sec. 178(5).',
        ],
        [
          'The Company Secretary acting as statutory compliance officer chair',
          'Sec. 178(5)',
          'The CS is secretary to the committee, not its non-executive director Chairperson.',
        ],
        [
          'The statutory auditor representing minority shareholders directly',
          'Sec. 178(5)',
          'Auditors cannot chair Board committees.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-24-csr-committee',
    code: 'M5.24',
    title: 'CSR Committee & ZCZP Allocation (Sec. 135)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → CSR Committee Compliance Memo (incl. May 2026 ZCZP Update)',
      content:
        'Checked Sec. 135 triggers (net worth ≥₹500 Cr OR turnover ≥₹1,000 Cr OR net profit ≥₹5 Cr in preceding FY), CSR Committee exemption when annual spend ≤₹50 lakh (Sec. 135(9)), 2% avg net profit spend, and May 2026 rule permitting up to 10% of CSR obligation via Zero Coupon Zero Principal (ZCZP) instruments on a Social Stock Exchange (eff. 27 May 2026).',
    },
    counterpartBriefing:
      'As CS supporting the CSR Committee, validate the Sec. 135(9) exemption, unspent account transfer clocks, and the 27 May 2026 ZCZP SSE instrument ceiling.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-24-cm-d1',
        prompt: 'A company’s CSR obligation is ₹80 lakh. Management proposes putting ₹16 lakh (20%) into ZCZP instruments on a Social Stock Exchange. What must the CS advise (eff. 27 May 2026)?',
        requiredCitations: ['CSR Amendment Rules (eff. 27 May 2026)'],
        isHandoffCheck: true,
        correct: [
          'Cap ZCZP allocation at 10% (₹8 lakh maximum allowed)',
          'CSR Rules (May 2026)',
          'Under the 27 May 2026 amendment, CSR contribution via ZCZP instruments listed on a Social Stock Exchange is capped at 10% of the annual CSR obligation.',
        ],
        distractors: [
          [
            'Approve 20% because SSE instruments have no statutory ceiling',
            'CSR Rules (May 2026)',
            'The amendment expressly caps ZCZP SSE deployment at 10% of the CSR spend requirement.',
          ],
          [
            'Reject ZCZP completely; securities never count as CSR spend',
            'CSR Rules (May 2026)',
            'Effective 27 May 2026, ZCZP instruments on a Social Stock Exchange qualify up to the 10% cap.',
          ],
          [
            'Allow 20% only if spent on administrative overhead items',
            'Rule 7(1)',
            'Administrative overheads are separately capped at 5% and do not raise the ZCZP cap.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-24-cm-d2',
        prompt: 'A qualifying company’s mandatory 2% CSR spend equals ₹42 lakh. Is a separate CSR Committee required u/s 135(9)?',
        requiredCitations: ['Sec. 135(9)'],
        correct: [
          'No; Board itself discharges functions when spend ≤₹50 lakh',
          'Sec. 135(9)',
          'Where amount to be spent does not exceed ₹50 lakh, constitution of a separate CSR Committee is not required.',
        ],
        distractors: [
          [
            'Yes; every company meeting Sec. 135(1) needs 3-member committee',
            'Sec. 135(9)',
            'Sec. 135(9) waives the separate committee requirement when spend is ≤₹50 lakh.',
          ],
          [
            'No; company is also exempt from spending the ₹42 lakh',
            'Sec. 135(9)',
            'Only the committee requirement is waived; the 2% spending obligation continues to apply.',
          ],
          [
            'Yes; unless shareholders waive it by annual Special Resolution',
            'Sec. 135(9)',
            'The Sec. 135(9) relief is automatic by statute, without needing an SR.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-24-cm-standalone',
      prompt: 'For an "ongoing project" under Sec. 135(6), within how many days of FY end must unspent CSR amount move to a special Unspent CSR Account?',
      requiredCitations: ['Sec. 135(6)'],
      correct: [
        'Transfer to Unspent CSR Account within 30 days',
        'Sec. 135(6)',
        'Unspent funds relating to an ongoing project must be transferred within 30 days from FY end to a dedicated Unspent CSR Account.',
      ],
      distractors: [
        [
          'Transfer to Schedule VII Fund within 6 months only',
          'Sec. 135(5)',
          '6 months to a Schedule VII fund applies to NON-ongoing projects u/s 135(5).',
        ],
        [
          'Transfer to Investor Education Protection Fund within 45 days',
          'Sec. 125',
          'Unpaid dividends go to IEPF, not unspent CSR funds.',
        ],
        [
          'Carry forward inside general working capital with no account',
          'Sec. 135(6)',
          'Keeping ongoing CSR unspent amounts inside general cash violates Sec. 135(6).',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-25-video-conferencing',
    code: 'M5.25',
    title: 'Video Conferencing Compliance (Rule 3)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Rule 3 VC/OAVM Compliance Sheet',
      content:
        'Verified Rule 3 roll-call script (name, location, agenda receipt, zero unauthorised presence), scheduled venue in India, recording storage with date/time marking, no proxy/third-party attendance, and draft minutes circulation within 15 days (confirmation/comments within 7 days).',
    },
    counterpartBriefing:
      'As CS, execute Rule 3 roll-call, safeguard electronic recordings, and handle draft-minute confirmations for VC/OAVM Board meetings.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-25-cm-d1',
        prompt: 'During Rule 3 roll-call, a director on VC confirms a private equity advisor is sitting silently behind them. What must the CS record?',
        requiredCitations: ['Rule 3(4)–(5)'],
        isHandoffCheck: true,
        correct: [
          'Halt item; unauthorised persons cannot attend unless Board permits',
          'Rule 3(4)(e)',
          'Rule 3 requires each VC director to confirm no person other than the concerned director is attending or has access to proceedings.',
        ],
        distractors: [
          [
            'Ignore silent guest because microphone remains completely muted',
            'Rule 3(4)(e)',
            'Even silent unapproved presence breaches the statutory confidentiality roll-call under Rule 3.',
          ],
          [
            'Count the guest as valid alternate director for quorum',
            'Sec. 161(2)',
            'Only a formally appointed alternate director counts for quorum or attends in place of a director.',
          ],
          [
            'Cancel the entire company’s annual video conferencing rights',
            'Rule 3',
            'Remedy is to exclude the unauthorised person (or record Board permission if invitee).',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-25-cm-d2',
        prompt: 'After a VC Board meeting, within how many days must the CS circulate draft minutes and how long do directors have to confirm/comment?',
        requiredCitations: ['Rule 3(12)(a)–(b)'],
        correct: [
          'Circulate within 15 days; directors respond within 7 days',
          'Rule 3(12)',
          'Draft minutes are circulated within 15 days; every participating director must confirm/comment within 7 days (or reasonable time), else deemed approved.',
        ],
        distractors: [
          [
            'Circulate within 30 days; directors respond within 15 days',
            'Rule 3(12)',
            '30 days is the entry-and-signing deadline u/s 118(1), not draft circulation.',
          ],
          [
            'Circulate within 7 days; directors respond within 48 hours',
            'Rule 3(12)',
            'Rule 3(12) provides 15 days to circulate and 7 days to comment.',
          ],
          [
            'Wait until next quarterly BM before showing draft minutes',
            'Rule 3(12)',
            'Waiting until next quarter breaches Rule 3(12)(a).',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-25-cm-standalone',
      prompt: 'For a Board meeting conducted through video conferencing, what must the CS state as the "scheduled venue" in the notice and minutes?',
      requiredCitations: ['Rule 3(6)'],
      correct: [
        'A designated venue in India for recording proceedings',
        'Rule 3(6)',
        'The scheduled venue of the meeting set forth in the notice shall be deemed to be the place of the meeting in India.',
      ],
      distractors: [
        [
          'The foreign city of whichever director holds highest stake',
          'Rule 3(6)',
          'Place of meeting must be recorded at the scheduled venue specified in India.',
        ],
        [
          'The cloud server URL alone without any physical address',
          'Rule 3(6)',
          'Rule 3(6) requires a physical scheduled venue to be deemed the place of meeting.',
        ],
        [
          'Blank field since VC meetings have no statutory venue',
          'Rule 3(6)',
          'Leaving venue blank fails Rule 3(6) compliance.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-26-board-minutes',
    code: 'M5.26',
    title: 'Board Minutes & SS-1 (Sec. 118)',
    direction: 'BM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson SS-1 Board Minutes Control Sheet',
      content:
        'Circulated draft minutes within 15 days of meeting conclusion, collected comments within 7 days, entered final minutes in consecutively numbered loose-leaf/bound book within 30 days, and kept in safe custody at Registered Office (permanently). Board minutes NOT open to member inspection.',
    },
    counterpartBriefing:
      'As CS, manage the 15-day/7-day/30-day SS-1 Board minutes cycle and protect Board minutes confidentiality.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-26-cm-d1',
        prompt: 'A minority shareholder holding 12% equity requests copies of the last four Board meeting minutes u/s 119. What must the CS reply?',
        requiredCitations: ['Sec. 119(1)', 'SS-1'],
        isHandoffCheck: true,
        correct: [
          'Decline; only general meeting minutes are open to members',
          'Sec. 119(1)',
          'Sec. 119 grants inspection/copies strictly for general meeting minutes; Board minutes are confidential (open to directors and auditors).',
        ],
        distractors: [
          [
            'Furnish copies within 7 working days for ₹10 per page',
            'Sec. 119(2)',
            'That ₹10/page copying rule applies only to general meeting minutes, never Board minutes.',
          ],
          [
            'Provide full Board minutes because holding exceeds 10% threshold',
            'Sec. 119(1)',
            'No shareholding slab unlocks Board meeting minutes for inspection under Sec. 119.',
          ],
          [
            'Direct shareholder to download Board minutes from MCA portal',
            'Sec. 118',
            'Board meeting minutes are not filed publicly on the MCA portal.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-26-cm-d2',
        prompt: 'Who may validly sign Board meeting minutes entered within 30 days under Rule 25(1)(d)?',
        requiredCitations: ['Rule 25(1)(d)', 'Sec. 118(1)'],
        correct: [
          'Chairperson of that meeting OR Chairperson of next meeting',
          'Rule 25(1)(d)',
          'Unlike general meetings, Board/Committee minutes may be signed by the Chairperson of that meeting OR the Chairperson of the next succeeding meeting.',
        ],
        distractors: [
          [
            'Only the Company Secretary acting alone on behalf of Board',
            'Rule 25(1)(d)',
            'The CS prepares/certifies draft circulation, while the Chairperson must sign final minutes.',
          ],
          [
            'Statutory auditor and Independent Director signing jointly together',
            'Rule 25(1)(d)',
            'Auditors do not sign company Board meeting minutes.',
          ],
          [
            'Only the same Chairperson; next meeting’s Chairperson cannot sign',
            'Rule 25(1)(d)',
            'Rule 25(1)(d)(i) expressly permits the Chairperson of the next succeeding meeting to sign Board minutes.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-26-cm-standalone',
      prompt: 'If a director dissents from a Board resolution, what must the CS record in the final Board minutes u/s 118(4)?',
      requiredCitations: ['Sec. 118(4)(b)'],
      correct: [
        'Names of directors dissenting or not concurring in resolution',
        'Sec. 118(4)(b)',
        'Where any resolution is passed, minutes must record names of directors who dissented from or did not concur in the resolution.',
      ],
      distractors: [
        [
          'Omit dissenting names to project unanimous Board governance image',
          'Sec. 118(4)(b)',
          'Hiding dissenting director names breaches Sec. 118(4)(b) and SS-1.',
        ],
        [
          'Record only aggregate vote tally without naming any individual',
          'Sec. 118(4)(b)',
          'Sec. 118(4)(b) requires specifically recording the names of dissenting/non-concurring directors.',
        ],
        [
          'Move dissenting director’s statement into confidential private email archive',
          'Sec. 118(4)(b)',
          'The dissent itself must appear in the statutory minutes book.',
        ],
      ],
    }),
  },
];
