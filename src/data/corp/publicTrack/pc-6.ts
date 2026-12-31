import { makePublicDecision, makePublicModule } from './pcModuleHelper';
import type { PublicSectionModule } from './types';

export const PUBLIC_PC6_MODULES: PublicSectionModule[] = [
  // PC-6.1 — Sec 149(4)–(6) — Independent Directors & Woman Director Mandate
  makePublicModule({
    id: 'pc-6.1',
    chapter: 'XI',
    section: 'Sec 149(4)–(6)',
    title: 'Independent Directors & Woman Director Mandate',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec149-4-6', 'pub-sec149-woman'],
    briefing:
      'Vindhya Tech Limited is a listed public company (paid-up capital ₹8 Cr, 1,450 members) currently having 3 executive directors and zero Independent or Woman Directors. Check Sec. 149(4) ID composition, Rule 4 unlisted public thresholds, Sec. 149(1) Woman Director mandate, and tenure rules.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-6.1-cm-d1',
        prompt: 'Under Sec. 149(4), what is the minimum number of Independent Directors required for listed Vindhya Tech Limited?',
        caseContext: 'Listed company vs prescribed unlisted public company rule',
        requiredCitations: ['Sec. 149(4)', 'Rule 4 Directors Rules'],
        correct: [
          'At least 1/3rd of total directors (minimum 1 ID on a 3-director board).',
          'Sec. 149(4)',
          'Correct. Every listed public company must have at least one-third of its total number of directors as Independent Directors (any fraction rounded off as one). The minimum of 2 IDs under Rule 4 applies to prescribed unlisted public companies.',
        ],
        distractors: [
          [
            'At least 2/3rds of the entire board regardless of whether listed or unlisted.',
            'Sec. 149(4)',
            'Sec. 149(4) prescribes one-third (not two-thirds) as the statutory minimum for listed public companies.',
          ],
          [
            'Zero IDs required until paid-up share capital exceeds ₹10 Cr in any fiscal year.',
            'Sec. 149(4) · R.4',
            'The ₹10 Cr paid-up capital test applies to unlisted public companies under Rule 4, not to listed companies like Vindhya.',
          ],
          [
            'Minimum 5 IDs compulsory whenever membership exceeds 1,000 equity holders.',
            'Sec. 149(4)',
            'Member count triggers e-voting (Sec. 108) and SRC (Sec. 178(5)), not a 5-ID minimum under Sec. 149(4).',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.1-cm-d2',
        prompt: 'Must Vindhya Tech Limited appoint at least one Woman Director u/s 149(1) second proviso & Rule 3?',
        caseContext: 'Listed public company woman director & vacancy timeline',
        requiredCitations: ['Sec. 149(1)', 'Rule 3 Directors Rules'],
        correct: [
          'Yes; every listed co. needs ≥1 woman director (fill vacancy in ≤3m or next BM).',
          'Sec. 149(1) · R.3',
          'Correct. Rule 3 mandates at least 1 woman director for every listed company and every other public company with PU ≥ ₹100 Cr or TO ≥ ₹300 Cr. Any intermittent vacancy must be filled at the earliest, not later than immediate next Board meeting or 3 months (whichever later).',
        ],
        distractors: [
          [
            'No; woman director rule applies only if paid-up capital reaches ₹100 Cr.',
            'Rule 3 Directors Rules',
            'The ₹100 Cr PU / ₹300 Cr TO criteria apply to other public companies; EVERY listed company must have a woman director.',
          ],
          [
            'Optional unless requested by 10% of equity shareholders at an AGM meeting.',
            'Sec. 149(1)',
            'Sec. 149(1) second proviso is a mandatory statutory requirement, not shareholder-optional.',
          ],
          [
            'Exempt because Vindhya already appointed 3 male whole-time executive directors.',
            'Sec. 149(1) · R.3',
            'Having executive directors does not waive the mandatory woman director requirement.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.1-cm-d3',
        prompt: 'What are the maximum tenure and cooling-off period for an Independent Director u/s 149(10)–(11)?',
        caseContext: 'First term OR, reappointment SR, 3-year cooling-off',
        requiredCitations: ['Sec. 149(10)–(11)'],
        correct: [
          'Up to 5 yrs per term; max 2 consecutive terms (SR needed) + 3-yr cooling-off.',
          'Sec. 149(10)–(11)',
          'Correct. An ID holds office for up to 5 consecutive years (OR at GM), may be reappointed for 1 more term via Special Resolution + Board’s Report disclosure, and then faces a mandatory 3-year cooling-off period without any direct/indirect association.',
        ],
        distractors: [
          [
            'Single 10-year fixed term with zero cooling-off bar on immediate reappointment.',
            'Sec. 149(10)–(11)',
            'Ten consecutive years must be split into 2 terms (second via SR), followed by a 3-year cooling-off period.',
          ],
          [
            'Up to 3 terms of 4 years each followed by a mandatory 5-year cooling-off bar.',
            'Sec. 149(10)–(11)',
            'Maximum is 2 consecutive terms of up to 5 years each with a 3-year cooling-off (5-year cooling-off is for statutory auditors).',
          ],
          [
            'Unlimited annual renewals provided the Board passes a unanimous resolution.',
            'Sec. 149(10)–(11)',
            'Board resolution cannot bypass the two-consecutive-term cap or cooling-off rule u/s 149(11).',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Board Independence & Diversity Plan — Sec. 149(1), (4)–(11)',
      content:
        'Vindhya Tech Limited (listed, ₹8 Cr PU, currently 3 executive directors): (1) Appoint ≥1 Independent Director (1/3rd rounded up; note ≥2 IDs apply to unlisted public cos u/r 4 with PU ≥ ₹10 Cr, TO ≥ ₹100 Cr, or loans/debentures/deposits > ₹50 Cr); (2) Appoint ≥1 Woman Director (listed trigger u/r 3; intermittent vacancy filled by later of next BM or 3 months); (3) Verify ID independence criteria u/s 149(6), data-bank registration (Rule 6), and declaration u/s 149(7) at first BM of each FY; (4) Collect DIR-2 consent and file DIR-12 within 30 days of appointment; (5) Track 2×5 yr max tenure + 3-yr cooling-off (second term needs SR).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-6.1-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Independence Plan. Does the promoter’s spouse qualify as an Independent Director?',
        caseContext: 'Cross-role verification of CM handoff artifact & Sec. 149(6)',
        requiredCitations: ['Sec. 149(6)(b)', 'Rule 6 Directors Rules'],
        isHandoffCheck: true,
        correct: [
          'Reject candidate: relatives of promoters are barred u/s 149(6)(b)(ii).',
          'Sec. 149(6)(b)',
          'Correct. Under Sec. 149(6)(b)(ii), an Independent Director must NOT be related to promoters or directors of the company, its holding, subsidiary, or associate company. Recruit a genuinely independent woman professional to satisfy both mandates cleanly.',
        ],
        distractors: [
          [
            'Approve candidate solely because she holds an independent consulting diploma.',
            'Sec. 149(6)(b)',
            'Qualifications never cure the statutory disqualification of being related to a promoter.',
          ],
          [
            'Approve candidate if the Board discloses her relationship in the annual return.',
            'Sec. 149(6)(b)',
            'Disclosure cannot convert a promoter’s relative into an Independent Director.',
          ],
          [
            'Skip ID independence declaration u/s 149(7) during the first fiscal year.',
            'Sec. 149(7)',
            'ID must give declaration of independence at the very first Board meeting in which they participate.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.1-bm-d2',
        prompt: 'Can one qualified independent woman director simultaneously satisfy BOTH the ID and Woman Director mandates?',
        caseContext: 'Dual compliance optimisation under Sec. 149(1) & 149(4)',
        requiredCitations: ['Sec. 149(1)', 'Sec. 149(4)'],
        correct: [
          'Yes; a single eligible woman ID satisfies both provisions simultaneously.',
          'Sec. 149(1) & (4)',
          'Correct. Nothing in Sec. 149 prohibits counting a qualified Independent Woman Director toward both the minimum 1/3rd ID requirement and the Rule 3 Woman Director requirement (subject to SEBI LODR rules for top listed entities if applicable).',
        ],
        distractors: [
          [
            'No; statutory rules strictly bar counting any woman director inside the ID quota.',
            'Sec. 149(1) & (4)',
            'A woman director who meets Sec. 149(6) independence criteria counts toward both mandates.',
          ],
          [
            'Only if she holds at least 5% voting equity shares personally inside Vindhya.',
            'Sec. 149(6)(e)',
            'Holding ≥2% voting power actually disqualifies a person from being an Independent Director.',
          ],
          [
            'Only after obtaining prior written approval from the Regional Director (MCA).',
            'Sec. 149(1) & (4)',
            'No Regional Director approval is required to appoint a woman Independent Director.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-6.1-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which threshold forces an UNLISTED public company to appoint at least 2 IDs under Rule 4?',
      caseContext: 'Rule 4, Companies (Appointment & Qualification of Directors) Rules, 2014',
      requiredCitations: ['Rule 4 Directors Rules'],
      verifyNote: 'Unlisted public cos: PU ≥ ₹10 Cr, OR TO ≥ ₹100 Cr, OR outstanding loans/debentures/deposits > ₹50 Cr.',
      correct: [
        'PU ≥ ₹10 Cr, OR TO ≥ ₹100 Cr, OR loans/debentures/deposits > ₹50 Cr.',
        'Rule 4 Directors Rules',
        'Correct. Rule 4(1) triggers a minimum of 2 IDs for unlisted public companies meeting any ONE of: paid-up capital ≥ ₹10 Cr, turnover ≥ ₹100 Cr, or aggregate outstanding loans, debentures, and deposits exceeding ₹50 Cr (JV, WOS & dormant cos exempt).',
      ],
      distractors: [
        [
          'Paid-up capital ≥ ₹100 Cr AND net worth exceeding ₹500 Cr simultaneously.',
          'Rule 4 Directors Rules',
          'Rule 4 uses an OR test with far lower limits (₹10 Cr PU / ₹100 Cr TO / >₹50 Cr borrowings).',
        ],
        [
          'Turnover exceeding ₹300 Cr combined with more than 1,000 equity members.',
          'Rule 3 Directors Rules',
          '₹300 Cr turnover relates to the Woman Director rule (Rule 3), not Rule 4 Independent Directors.',
        ],
        [
          'Minimum 500 permanent employees on payroll on the final day of March.',
          'Rule 4 Directors Rules',
          'Employee headcount is not a Rule 4 Independent Director trigger.',
        ],
      ],
    }),
    verifyFlags: ['Sec 149(4)', 'Rule 4 Directors', 'Rule 3 Woman Director'],
  }),

  // PC-6.2 — Sec 152(6) — Rotational Directors (Two-Thirds / One-Third Rule)
  makePublicModule({
    id: 'pc-6.2',
    chapter: 'XI',
    section: 'Sec 152(6)',
    title: 'Rotational Directors (Two-Thirds / One-Third Rule)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec152-6'],
    briefing:
      'Following PC-6.1, Vindhya Tech Limited plans a 6-director board: 2 Independent Directors (excluded from total u/s 152(6) Explanation) and 4 non-independent directors. Compute the exact number liable to retire by rotation and retiring at each AGM.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-6.2-cm-d1',
        prompt: 'On a 6-director board (2 IDs + 4 non-IDs), how many directors form the base for the two-thirds calculation?',
        caseContext: 'Explanation to Sec. 152(6) — Independent Directors excluded',
        requiredCitations: ['Sec. 152(6)', 'Sec. 149(13)'],
        correct: [
          '4 directors (IDs excluded from total); 2/3 × 4 = 2.67 → 3 rotational.',
          'Sec. 152(6) & 149(13)',
          'Correct. Under Sec. 149(13) and Explanation to Sec. 152(6), Independent Directors are excluded from "total number of directors". Since the Act says "not less than two-thirds", 2/3 of 4 = 2.67 rounds UP to 3 rotational directors.',
        ],
        distractors: [
          [
            '6 directors including IDs; 2/3 × 6 = 4 rotational directors overall.',
            'Sec. 152(6) Expl.',
            'Independent Directors are expressly excluded from the total under the Explanation to Sec. 152(6).',
          ],
          [
            '4 directors; 2/3 × 4 = 2.67 rounds DOWN to 2 rotational directors.',
            'Sec. 152(6)(a)',
            'Because Sec. 152(6)(a) mandates "not less than two-thirds", any fraction MUST round UP (2.67 → 3).',
          ],
          [
            'Zero rotational directors because Vindhya’s AOA excludes private rules.',
            'Sec. 152(6)',
            'Only private companies are outside Sec. 152(6); public companies must comply unless AOA retires ALL directors.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.2-cm-d2',
        prompt: 'With 3 rotational directors liable to retire by rotation, how many actually retire at each AGM?',
        caseContext: 'Sec. 152(6)(c) — 1/3rd or number nearest to 1/3rd',
        requiredCitations: ['Sec. 152(6)(c)–(d)'],
        correct: [
          '1 director (1/3rd of 3 = 1; longest in office retires first).',
          'Sec. 152(6)(c)–(d)',
          'Correct. At every subsequent AGM, one-third (or if not a multiple of 3, the number nearest to one-third) of rotational directors retire. Here 1/3 × 3 = 1, chosen by longest time in office since last appointment (FIFO; lots if appointed same day).',
        ],
        distractors: [
          [
            'All 3 rotational directors must step down at every single AGM yearly.',
            'Sec. 152(6)(c)',
            'Only one-third of the rotational directors retire each AGM (unless AOA says all).',
          ],
          [
            '2 directors, picked at random by the Company Secretary before AGM notice.',
            'Sec. 152(6)(d)',
            'Order of retirement is strictly FIFO (longest in office); lots are drawn only to break same-day appointment ties.',
          ],
          [
            'Zero directors retire for the first 5 years following incorporation date.',
            'Sec. 152(6)(c)',
            'Retirement starts from the next AGM held after the first AGM where first directors held office.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Rotational Director Schedule — Sec. 152(6)–(7)',
      content:
        'Vindhya Tech Limited (6 directors = 2 IDs + 4 non-IDs): (1) Total base excluding IDs = 4 (Sec. 149(13) & Explanation to Sec. 152(6)); (2) "Not less than 2/3rd" rotational = ceil(2/3 × 4) = 3 rotational directors (1 non-rotational allowed, e.g. MD if AOA permits); (3) Retiring at AGM = nearest to 1/3 × 3 = 1 director; (4) Selection = longest in office since last appointment (lots if same date); (5) File DIR-12 only if retiring director is replaced or ceases (not needed on simple reappointment).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-6.2-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Rotation Schedule. What if 4 directors are rotational (1/3 × 4 = 1.33)?',
        caseContext: 'Cross-role verification: rounding rule difference (2/3 UP vs 1/3 NEAREST)',
        requiredCitations: ['Sec. 152(6)(a) & (c)'],
        isHandoffCheck: true,
        correct: [
          'Confirm schedule; for 4 rotational, "nearest to 1/3" gives 1 retiring.',
          'Sec. 152(6)(c)',
          'Correct. Note the classic statutory contrast: 2/3rd says "not less than" (always round UP: 2.67 → 3), whereas 1/3rd says "number nearest to one-third" (1.33 → 1; 1.67 → 2).',
        ],
        distractors: [
          [
            'Round 1.33 UP to 2 retiring directors because all fractions go upward.',
            'Sec. 152(6)(c)',
            'Sec. 152(6)(c) explicitly says "nearest to one-third", so 1.33 rounds to 1 (not 2).',
          ],
          [
            'Include Independent Directors in the retiring pool at each AGM.',
            'Sec. 149(13)',
            'Independent Directors are strictly exempt from retirement by rotation.',
          ],
          [
            'Remove the retiring director permanently with no reappointment right.',
            'Sec. 152(6)(e)',
            'A retiring director is eligible for reappointment at the same AGM.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.2-bm-d2',
        prompt: 'Suppose an AGM retires 1 director but fails to fill the vacancy or resolve NOT to fill it. What happens at the adjourned AGM?',
        caseContext: 'Sec. 152(7) deemed automatic reappointment rule',
        requiredCitations: ['Sec. 152(7)(b)'],
        correct: [
          'Deemed reappointed at adjourned AGM unless barred by resolution or consent.',
          'Sec. 152(7)(b)',
          'Correct. If the vacancy is not filled at the adjourned AGM (1 week later, same time/place), the retiring director is deemed reappointed — except where a reappointment resolution was lost, they wrote unwillingness, they are disqualified, an SR/OR is required, or Sec. 162 applies.',
        ],
        distractors: [
          [
            'The Board immediately appoints a fresh nominee permanently without GM vote.',
            'Sec. 152(7)',
            'The Act provides deemed reappointment at the adjourned AGM unless one of 5 exceptions applies.',
          ],
          [
            'The company faces automatic strike-off proceedings initiated by the ROC.',
            'Sec. 152(7)',
            'Sec. 152(7) smoothly resolves unfilled vacancies via adjournment and deemed reappointment.',
          ],
          [
            'Deemed reappointment still applies even after shareholders vote against them.',
            'Sec. 152(7)(b)(i)',
            'A lost reappointment resolution is Exception (i) — deemed reappointment does NOT apply.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-6.2-bm-standalone-d1',
      prompt: 'Standalone Board Review — If 2 rotational directors were appointed on the exact same date, how is the retiring director chosen?',
      caseContext: 'Sec. 152(6)(d) tie-breaker',
      requiredCitations: ['Sec. 152(6)(d)'],
      correct: [
        'By mutual agreement among them, or failing that, determined by lot.',
        'Sec. 152(6)(d)',
        'Correct. Under Sec. 152(6)(d), between persons who became directors on the same day, the one to retire is determined by agreement among themselves, or in default of agreement, by lot.',
      ],
      distractors: [
        [
          'The director holding the fewest equity shares must always retire first.',
          'Sec. 152(6)(d)',
          'Shareholding size is irrelevant to rotational retirement ordering.',
        ],
        [
          'The younger director by date of birth must always retire before elders.',
          'Sec. 152(6)(d)',
          'Age is not a tie-breaker under Sec. 152(6)(d).',
        ],
        [
          'The statutory auditor nominates whichever director should step down first.',
          'Sec. 152(6)(d)',
          'Auditors have no role in choosing retiring directors.',
        ],
      ],
    }),
    verifyFlags: ['Sec 152(6)', 'Sec 152(7)'],
  }),

  // PC-6.3 — Sec 203 — Whole-Time KMP (MD/CEO/WTD, CS & CFO) Mandate
  makePublicModule({
    id: 'pc-6.3',
    chapter: 'XI',
    section: 'Sec 203',
    title: 'Whole-Time KMP (MD/CEO, CS & CFO) Mandate',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec203'],
    briefing:
      'Vindhya Tech Limited (listed, paid-up ₹8 Cr) has 3 executive directors but has not yet formally designated a Company Secretary (CS) or CFO u/s 203. Check mandatory KMP applicability, the 6-month vacancy fill rule, and the one-company restriction.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-6.3-cm-d1',
        prompt: 'Does Sec. 203 require Vindhya Tech Limited (listed, ₹8 Cr paid-up) to appoint all three whole-time KMPs?',
        caseContext: 'Rule 8 KMP Rules — every listed co. regardless of capital',
        requiredCitations: ['Sec. 203(1)', 'Rule 8 KMP Rules'],
        correct: [
          'Yes: MD/CEO/Manager (or WTD), CS, AND CFO — all listed cos covered.',
          'Sec. 203(1) · R.8',
          'Correct. Every listed company — AND every other public company with paid-up capital ≥ ₹10 Cr — must appoint: (i) MD, CEO, or Manager (in their absence, WTD), (ii) Company Secretary, and (iii) Chief Financial Officer.',
        ],
        distractors: [
          [
            'No; Vindhya is exempt because paid-up share capital is below ₹10 Cr.',
            'Rule 8 KMP Rules',
            'The ₹10 Cr threshold applies to unlisted public companies; EVERY listed company must appoint all 3 whole-time KMPs.',
          ],
          [
            'Only a Company Secretary is required; CFO and MD/CEO remain optional.',
            'Sec. 203(1) · R.8A',
            'Whole-time CS alone (Rule 8A) applies to private/other companies ≥₹10 Cr PU, not listed companies.',
          ],
          [
            'No; outsourcing all KMP roles to an external CA firm satisfies Sec. 203.',
            'Sec. 203(1)',
            'Sec. 203 expressly mandates WHOLE-TIME key managerial personnel on employment.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.3-cm-d2',
        prompt: 'Which ROC forms must listed Vindhya file when appointing a new whole-time CFO or CS via Board resolution?',
        caseContext: 'DIR-12 + MGT-14 (public co. Sec. 179(3) BR)',
        requiredCitations: ['Sec. 170(2)', 'Sec. 179(3)(f)', 'Rule 8 KMP'],
        correct: [
          'Form DIR-12 (30d) AND Form MGT-14 (30d) for the Board resolution.',
          'Sec. 170 & 117(3)(g)',
          'Correct. Appointment of KMP requires a Board resolution (Sec. 203(2)). Because Vindhya is a public company (no GSR 464(E) private exemption), file BOTH Form MGT-14 (Sec. 179(3) / Rule 8) AND Form DIR-12 within 30 days.',
        ],
        distractors: [
          [
            'Form DIR-12 alone within 60 days; MGT-14 never applies to KMP hiring.',
            'Sec. 170 & 179(3)',
            'DIR-12 is 30 days (not 60), and public companies must file MGT-14 for Sec. 203/179(3) KMP appointment BRs.',
          ],
          [
            'Form PAS-3 and Form SH-7 within 15 days of signing the contract.',
            'Sec. 203(2)',
            'PAS-3 and SH-7 relate to share allotments and capital alterations, not KMP appointments.',
          ],
          [
            'Zero MCA filings required until the next Annual Return Form MGT-7.',
            'Sec. 170(2)',
            'KMP changes must be reported within 30 days via DIR-12 (and MGT-14 for public cos).',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Whole-Time KMP Appointment & Governance Checklist — Sec. 203',
      content:
        'Vindhya Tech Limited (listed, ₹8 Cr PU): (1) Mandatory KMPs — (a) MD/CEO/Manager (or WTD), (b) whole-time CS (ICSI member), (c) CFO; (2) Board approves terms & remuneration u/s 203(2) (NRC recommends u/s 178); (3) Verify candidate does not hold whole-time KMP office in >1 other company EXCEPT a subsidiary (Sec. 203(3) — Alpha Tech Pvt Ltd qualifies!); (4) Chairperson ≠ MD/CEO unless AOA permits or single-business rule; (5) File DIR-12 + MGT-14 within 30 days; (6) Fill any future vacancy within 6 months u/s 203(4).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-6.3-bm-d1',
        prompt: 'Handoff Check — Review the CM’s KMP Checklist. Can Vindhya’s CS also serve as CS of subsidiary Alpha Tech Pvt Ltd?',
        caseContext: 'Cross-role verification of CM handoff artifact & Sec. 203(3)',
        requiredCitations: ['Sec. 203(3)'],
        isHandoffCheck: true,
        correct: [
          'Yes; Sec. 203(3) permits holding whole-time KMP office in its subsidiary.',
          'Sec. 203(3)',
          'Correct. A whole-time KMP shall not hold office in more than one company EXCEPT in its subsidiary company at the same time (Alpha Tech Pvt Ltd is Vindhya’s 100% subsidiary).',
        ],
        distractors: [
          [
            'No; KMPs are barred even from wholly-owned Indian subsidiary offices.',
            'Sec. 203(3)',
            'Sec. 203(3) specifically carves out an exception for the company’s subsidiary.',
          ],
          [
            'Yes; a CS can act as whole-time CS of up to 10 unrelated listed cos.',
            'Sec. 203(3)',
            'A whole-time KMP cannot hold office in unrelated companies (apart from a director role with Board permission).',
          ],
          [
            'Only if Alpha Tech’s paid-up capital exceeds ₹100 Cr in the prior FY.',
            'Sec. 203(3)',
            'No capital threshold restricts the subsidiary company KMP exception.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.3-bm-d2',
        prompt: 'If the CFO resigns unexpectedly, within what statutory period must the Board fill the vacancy u/s 203(4)?',
        caseContext: 'Sec. 203(4) — 6-month Board vacancy fill deadline',
        requiredCitations: ['Sec. 203(4)'],
        correct: [
          'Within 6 months from the date of vacancy (filled by Board meeting).',
          'Sec. 203(4)',
          'Correct. If the office of any whole-time KMP is vacated, the resulting vacancy shall be filled by the Board at a Board meeting within 6 months from the date of such vacancy.',
        ],
        distractors: [
          [
            'Within 30 days flat, matching the Form DIR-12 statutory deadline.',
            'Sec. 203(4)',
            '30 days is for filing DIR-12 after cessation/appointment; the Board has 6 months to fill the KMP vacancy.',
          ],
          [
            'Only at the next Annual General Meeting regardless of elapsed months.',
            'Sec. 203(4)',
            'Waiting for an AGM beyond 6 months breaches Sec. 203(4).',
          ],
          [
            'Within 12 months if the company posts a temporary quarterly net loss.',
            'Sec. 203(4)',
            'Financial performance does not extend the statutory 6-month deadline.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-6.3-bm-standalone-d1',
      prompt: 'Standalone Board Review — When can the same individual be BOTH Chairperson and MD/CEO of a public company?',
      caseContext: 'Sec. 203(1) first proviso — dual-hat exception',
      requiredCitations: ['Sec. 203(1) proviso'],
      correct: [
        'If AOA provides so, OR company carries only a single business class.',
        'Sec. 203(1) proviso',
        'Correct. Under Sec. 203(1) proviso, the same person cannot hold both roles unless: (a) the AOA otherwise provide, OR (b) the company does not carry multiple businesses (or has separate CEOs for each business class per CG notification).',
      ],
      distractors: [
        [
          'Never allowed under any circumstance for any Indian public company.',
          'Sec. 203(1) proviso',
          'The proviso explicitly allows both roles where AOA permits or the company runs a single business.',
        ],
        [
          'Automatically allowed whenever the individual holds ≥26% equity.',
          'Sec. 203(1) proviso',
          'Shareholding % is not a statutory exemption to the Chairperson–MD separation rule.',
        ],
        [
          'Allowed only for companies having more than 10,000 equity members.',
          'Sec. 203(1) proviso',
          'Large listed entities typically separate roles; member count does not create an exemption.',
        ],
      ],
    }),
    verifyFlags: ['Sec 203', 'Rule 8 KMP', 'Rule 8A CS'],
  }),

  // PC-6.4 — Sec 177–178 — Audit Committee, NRC & SRC Composition
  makePublicModule({
    id: 'pc-6.4',
    chapter: 'XII',
    section: 'Sec 177–178',
    title: 'Audit Committee, NRC & SRC Composition',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec177', 'pub-sec178'],
    briefing:
      'Vindhya Tech Limited (listed, 1,450 members, planning a 6-director board with 2 IDs + 4 non-IDs) must constitute its Audit Committee (Sec. 177), Nomination & Remuneration Committee (Sec. 178(1)), and Stakeholders Relationship Committee (Sec. 178(5)). Check every composition rule carefully!',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-6.4-cm-d1',
        prompt: 'What is the minimum composition of the Audit Committee under Sec. 177(2)?',
        caseContext: '≥3 directors, majority IDs, financial literacy check',
        requiredCitations: ['Sec. 177(2)'],
        correct: [
          'Minimum 3 directors with majority Independent Directors (incl. Chair).',
          'Sec. 177(2)',
          'Correct. Sec. 177(2) mandates at least 3 directors with Independent Directors forming a majority — plus majority (including Chairperson) able to read and understand financial statements. Note: Vindhya needs at least 2 IDs on a 3-member AC (hence 2+ IDs on the Board!).',
        ],
        distractors: [
          [
            'Minimum 2 directors where both may be full-time executive directors.',
            'Sec. 177(2)',
            'Audit Committee must have at least 3 directors with majority Independent Directors.',
          ],
          [
            'Minimum 5 directors including the statutory auditor as voting chair.',
            'Sec. 177(2) & (7)',
            'Statutory auditors have a right to be heard, NOT a vote or membership on the AC.',
          ],
          [
            'Optional committee if the company already appointed an internal auditor.',
            'Sec. 177(1)',
            'Every listed company and Rule 6 unlisted public company must form an Audit Committee.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.4-cm-d2',
        prompt: 'Check Nomination & Remuneration Committee (NRC) composition under Sec. 178(1).',
        caseContext: '≥3 non-executive directors, ≥50% IDs, Chairperson rule',
        requiredCitations: ['Sec. 178(1)'],
        correct: [
          '3+ non-executive directors with ≥50% IDs (Co. Chair may join, not chair).',
          'Sec. 178(1)',
          'Correct. NRC must consist of 3 or more non-executive directors, of whom not less than half (≥50%) are Independent Directors. The Chairperson of the company (executive or non-executive) may be appointed a member of NRC, but CANNOT chair it.',
        ],
        distractors: [
          [
            'At least 3 executive directors headed directly by the company’s MD/CEO.',
            'Sec. 178(1)',
            'NRC members must be NON-executive directors with at least 50% Independent Directors.',
          ],
          [
            'Strictly 1 Independent Director and 2 whole-time promoter CFO officers.',
            'Sec. 178(1)',
            'Executive officers cannot sit as NRC members, and ≥50% must be Independent Directors.',
          ],
          [
            'Company Chairperson must ALWAYS chair the NRC committee by statute.',
            'Sec. 178(1) proviso',
            'Proviso expressly bars the company Chairperson from chairing the NRC.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.4-cm-d3',
        prompt: 'Must Vindhya Tech Limited (1,450 members) constitute a Stakeholders Relationship Committee (SRC) u/s 178(5)?',
        caseContext: '>1,000 security holders trigger (all classes combined)',
        requiredCitations: ['Sec. 178(5)'],
        correct: [
          'Yes (1,450 > 1,000 security holders); non-executive director must chair it.',
          'Sec. 178(5)',
          'Correct. Any company having MORE THAN 1,000 shareholders, debenture-holders, deposit-holders, and other security holders at any time during a FY must constitute an SRC chaired by a non-executive director (plus other Board-decided members).',
        ],
        distractors: [
          [
            'No; SRC applies only once membership crosses 10,000 equity holders.',
            'Sec. 178(5)',
            'Statutory trigger is strictly >1,000 security holders (Vindhya has 1,450 members).',
          ],
          [
            'No; SRC is voluntary for listed companies below ₹50 Cr paid-up capital.',
            'Sec. 178(5)',
            'Trigger depends solely on security-holder count (>1,000), not paid-up capital.',
          ],
          [
            'Yes; but SRC must always be chaired by the Company Secretary alone.',
            'Sec. 178(5)',
            'SRC MUST be chaired by a non-executive director, not the Company Secretary.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Board Committees & Vigil Mechanism Blueprint — Sec. 177–178',
      content:
        'Vindhya Tech Limited (listed, 1,450 members): (1) Audit Committee (Sec. 177) — ≥3 directors, majority IDs (implies ≥2 IDs on Board!), financially literate majority & Chair; mandatory Vigil Mechanism u/s 177(9); (2) NRC (Sec. 178(1)) — ≥3 non-executive directors, ≥50% IDs (implies ≥3 NEDs incl. ≥2 IDs), Co. Chair cannot chair NRC; (3) SRC (Sec. 178(5)) — MANDATORY (1,450 > 1,000 holders), chaired by NED; (4) Board resolution constitution filed via MGT-14 where applicable; (5) Disclose committee composition & vigil policy in Board’s Report & website.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-6.4-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Blueprint. Why does Sec. 177 force Vindhya to hire 2 IDs even though Sec. 149(4) needed only 1?',
        caseContext: 'Cross-role verification: interaction between Sec. 149(4) and Sec. 177(2)',
        requiredCitations: ['Sec. 149(4)', 'Sec. 177(2)'],
        isHandoffCheck: true,
        correct: [
          'AC needs ≥3 directors with majority IDs, so at least 2 IDs are needed.',
          'Sec. 177(2)',
          'Correct. Classic board-structuring insight! On a 3-director Board, Sec. 149(4) alone requires 1 ID (1/3rd). However, a listed company’s Audit Committee MUST have at least 3 directors with a MAJORITY of IDs — mathematically forcing at least 2 IDs!',
        ],
        distractors: [
          [
            'CM erred: a 3-member Audit Committee needs only 1 Independent Director.',
            'Sec. 177(2)',
            '1 out of 3 is a minority (33%), NOT a majority; at least 2 of 3 must be IDs.',
          ],
          [
            'Because every listed company must automatically hire 5 IDs u/s 149(4).',
            'Sec. 149(4)',
            'Sec. 149(4) requires 1/3rd, not 5 IDs; the extra ID comes from AC majority rule.',
          ],
          [
            'Only because Vigil Mechanism requires 2 IDs to sign every cheque.',
            'Sec. 177(9)',
            'Vigil Mechanism does not mandate dual cheque signing by IDs.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.4-bm-d2',
        prompt: 'Under Sec. 177(7), what rights do statutory auditors and KMP have during Audit Committee meetings?',
        caseContext: 'Right to be heard, no voting right',
        requiredCitations: ['Sec. 177(7)'],
        correct: [
          'Right to be heard on auditor’s report items, but NO right to vote.',
          'Sec. 177(7)',
          'Correct. Under Sec. 177(7), the auditors and KMP have the right to be heard in meetings of the Audit Committee when it considers the auditor’s report, but do NOT have the right to vote.',
        ],
        distractors: [
          [
            'Full voting rights equal to Independent Directors on every AC item.',
            'Sec. 177(7)',
            'Auditors and KMP strictly lack voting rights in Audit Committee meetings.',
          ],
          [
            'Barred from attending Audit Committee meetings under every circumstance.',
            'Sec. 177(7)',
            'They have an explicit statutory right to be heard when the auditor’s report is considered.',
          ],
          [
            'Veto power over approval of related-party transaction proposals.',
            'Sec. 177(4)(iv)',
            'Only Audit Committee members approve/modify RPTs; auditors have no veto right.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-6.4-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which unlisted public companies must set up a Vigil Mechanism (whistle-blower policy) u/s 177(9)?',
      caseContext: 'Rule 7, Companies (Meetings of Board & its Powers) Rules, 2014',
      requiredCitations: ['Sec. 177(9)', 'Rule 7 MBP Rules'],
      correct: [
        'All listed cos, deposit-taking cos & cos with bank/PFI debt > ₹50 Cr.',
        'Sec. 177(9) · R.7',
        'Correct. Rule 7 mandates a Vigil Mechanism for: (a) every listed company, (b) companies which accept deposits from the public, and (c) companies which have borrowed money from banks and PFIs in excess of ₹50 Cr.',
      ],
      distractors: [
        [
          'Strictly companies having turnover exceeding ₹1,000 Cr across 3 FYs.',
          'Rule 7 MBP Rules',
          'That matches CSR (TO ≥ ₹1,000 Cr), not Vigil Mechanism.',
        ],
        [
          'Only One Person Companies and Section 8 charitable organisations.',
          'Rule 7 MBP Rules',
          'Vigil Mechanism covers listed, deposit-taking, and >₹50 Cr bank/PFI debt entities.',
        ],
        [
          'Only companies listed on foreign stock exchanges outside India.',
          'Sec. 177(9)',
          'Applies to every domestically listed company plus the two Rule 7 categories.',
        ],
      ],
    }),
    verifyFlags: ['Sec 177', 'Sec 178', 'Rule 6 MBP'],
  }),

  // PC-6.5 — Sec 180 & 188 — Borrowing Restrictions & Related-Party Transactions
  makePublicModule({
    id: 'pc-6.5',
    chapter: 'XII',
    section: 'Sec 180 & 188',
    title: 'Borrowing Restrictions & Related-Party Transactions',
    effectiveFrom: '2025-07-14',
    lawRefIds: ['pub-sec180', 'pub-sec188'],
    briefing:
      'Vindhya Tech Limited (paid-up capital ₹8 Cr, free reserves ₹20 Cr, securities premium ₹4 Cr = ₹32 Cr net owned base) plans (A) a ₹40 Cr long-term term loan, (B) selling a division generating 25% of total income, and (C) an annual supply contract worth ₹18 Cr with a promoter-owned vendor. Check Sec. 180 SR limits, Sec. 188 RPT approvals, Audit Committee omnibus route, and structured e-form AOC-2 (eff. 14 Jul 2025)!',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-6.5-cm-d1',
        prompt: 'Does Vindhya need a Special Resolution u/s 180(1)(c) for the ₹40 Cr term loan (PU ₹8 Cr + FR ₹20 Cr + SPA ₹4 Cr)?',
        caseContext: 'Sec. 180(1)(c) borrowing cap = ₹32 Cr (excluding temporary loans)',
        requiredCitations: ['Sec. 180(1)(c)', 'Sec. 117'],
        correct: [
          'Yes; ₹40 Cr exceeds ₹32 Cr (PU + FR + SPA) → SR + MGT-14 (30d).',
          'Sec. 180(1)(c)',
          'Correct. Borrowing beyond aggregate paid-up capital, free reserves, and securities premium (₹8 + ₹20 + ₹4 = ₹32 Cr) requires a Special Resolution (Sec. 180(1)(c)) specifying the maximum amount, filed in MGT-14 within 30 days. Temporary working-capital loans are excluded.',
        ],
        distractors: [
          [
            'No; Board resolution suffices up to 10 times paid-up share capital.',
            'Sec. 180(1)(c)',
            'The statutory limit is 1× (PU + FR + SPA) = ₹32 Cr, not 10× paid-up capital.',
          ],
          [
            'No; securities premium is excluded, so an Ordinary Resolution passes.',
            'Sec. 180(1)(c)',
            'Post-2017 amendment, securities premium IS included, and exceeding the limit needs an SR (not OR).',
          ],
          [
            'Only if the term loan carries a floating charge exceeding 5 years.',
            'Sec. 180(1)(c)',
            'Sec. 180(1)(c) tests total borrowings against (PU + FR + SPA), not charge duration.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.5-cm-d2',
        prompt: 'Does selling a division generating 25% of Vindhya’s total income trigger Special Resolution u/s 180(1)(a)?',
        caseContext: '"Substantially the whole of the undertaking" ≥20% test',
        requiredCitations: ['Sec. 180(1)(a) Expl.'],
        correct: [
          'Yes; ≥20% of total income qualifies as an undertaking → SR needed.',
          'Sec. 180(1)(a)',
          'Correct. Explanation (i) defines "undertaking" as ≥20% of net worth or generating ≥20% of total income during the previous FY. Selling 25% of total income requires a Special Resolution u/s 180(1)(a) (plus postal ballot / e-voting u/s 110).',
        ],
        distractors: [
          [
            'No; only selling 100% of all company assets triggers Sec. 180(1)(a).',
            'Sec. 180(1)(a)',
            'Even 20% of net worth or 20% of total income qualifies as a statutory undertaking.',
          ],
          [
            'No; Board resolution suffices provided the buyer pays in cash only.',
            'Sec. 180(1)(a)',
            'Payment mode does not waive the Special Resolution requirement.',
          ],
          [
            'Only if the buyer is a listed foreign corporation under FEMA rules.',
            'Sec. 180(1)(a)',
            'Buyer identity is irrelevant; the ≥20% undertaking test governs.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.5-cm-d3',
        prompt: 'For the ₹18 Cr promoter-vendor RPT (ordinary course & arm’s length), what approvals & MCA e-form apply?',
        caseContext: 'Sec. 177(4)(iv) Audit Committee omnibus + Rule 8(2) e-AOC-2 (eff. 14 Jul 2025)',
        requiredCitations: ['Sec. 188(1)', 'Sec. 177(4)(iv)', 'Rule 8(2) Accounts'],
        verifyNote: 'Effective 14 Jul 2025 (MCA V3): Form AOC-2 is filed as a structured linked e-form alongside AOC-4.',
        correct: [
          'AC prior/omnibus approval (≤1 FY); disclose in e-form AOC-2 (Part 2).',
          'Sec. 177 · R.8(2)',
          'Correct. Ordinary-course + arm’s-length contracts are exempt from Sec. 188(1) Board/SR approval — BUT still require prior Audit Committee approval (omnibus valid ≤1 FY under Rule 6A MBP) and disclosure in structured linked e-form AOC-2 (eff. 14 Jul 2025) if material.',
        ],
        distractors: [
          [
            'Zero approvals or disclosures needed once labelled arm’s length.',
            'Sec. 177(4)(iv)',
            'Audit Committee prior/omnibus approval u/s 177(4)(iv) applies even to ordinary-course arm’s-length RPTs!',
          ],
          [
            'Omnibus approval lasts 5 consecutive FYs with no value limits.',
            'Rule 6A MBP Rules',
            'Omnibus approval under Rule 6A is valid for ONE financial year only and requires fresh approval thereafter.',
          ],
          [
            'Static scanned PDF attachment only; MCA dropped e-form AOC-2 in 2025.',
            'Rule 8(2) · MCA V3',
            'Eff. 14 Jul 2025, MCA V3 requires AOC-2 as a structured linked e-form alongside AOC-4.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Sec. 180 Borrowing / Undertaking & Sec. 188 RPT Pack',
      content:
        'Vindhya Tech Limited (PU ₹8 Cr + FR ₹20 Cr + SPA ₹4 Cr = ₹32 Cr): (1) ₹40 Cr long-term loan > ₹32 Cr → SR u/s 180(1)(c) + MGT-14 in 30d; (2) Divestment generating 25% of income (≥20% threshold) → SR u/s 180(1)(a) + postal ballot/e-voting; (3) RPT with promoter-owned vendor: (a) Sec. 177(4)(iv) Audit Committee prior approval (or omnibus ≤1 FY u/r 6A); (b) if NOT ordinary course / NOT arm’s length, Board approval + Ordinary Resolution if crossing Rule 15 thresholds (related member barred from voting u/s 188(1) second proviso); (c) File structured linked e-form AOC-2 with AOC-4 (eff. 14 Jul 2025).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-6.5-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Pack. If the RPT is NOT at arm’s length, can the promoter-shareholder vote on the GM resolution?',
        caseContext: 'Cross-role verification of CM handoff artifact & Sec. 188(1) second proviso',
        requiredCitations: ['Sec. 188(1) proviso'],
        isHandoffCheck: true,
        correct: [
          'No; related-party members cannot vote (unless ≥90% members are related).',
          'Sec. 188(1) proviso',
          'Correct. Under Sec. 188(1) second proviso, no member of the company shall vote on an RPT resolution if such member is a related party — unless 90% or more members in number are relatives of promoters or related parties (third proviso, private/other).',
        ],
        distractors: [
          [
            'Yes; every equity holder has unconditional voting rights on all RPTs.',
            'Sec. 188(1) proviso',
            'Related-party members are explicitly barred from voting on RPT Ordinary Resolutions.',
          ],
          [
            'Only if the related party holds fewer than 20% of equity shares.',
            'Sec. 188(1) proviso',
            'The voting bar applies to any related-party member regardless of holding %.',
          ],
          [
            'Yes; Board’s Report disclosure alone removes the voting prohibition.',
            'Sec. 188(1) proviso',
            'AOC-2 disclosure does not waive the voting bar.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-6.5-bm-d2',
        prompt: 'If a non-arm’s-length RPT lacks prior Board/GM approval, within what window may it be ratified u/s 188(3)?',
        caseContext: '3-month ratification rule & voidability consequence',
        requiredCitations: ['Sec. 188(3)'],
        correct: [
          'Within 3 months of contract date; else voidable at Board/GM option.',
          'Sec. 188(3)',
          'Correct. Under Sec. 188(3), if a contract entered without consent is not ratified by the Board (or shareholders) within 3 months from the date it was entered into, it is voidable at the option of the Board / shareholders, and the director must indemnify any loss.',
        ],
        distractors: [
          [
            'Within 12 months of signing, matching annual audit completion dates.',
            'Sec. 188(3)',
            'Statutory ratification window is strictly 3 months, not 12 months.',
          ],
          [
            'Never voidable; post-facto Board silence permanently validates it.',
            'Sec. 188(3)',
            'Silence makes the contract voidable at Board/shareholders’ option with director indemnity.',
          ],
          [
            'Only by filing a compounding petition with the Regional Director.',
            'Sec. 188(3)',
            'Ratification is by the Board or shareholders within 3 months u/s 188(3).',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-6.5-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which borrowing type is excluded from the Sec. 180(1)(c) "total borrowings" cap?',
      caseContext: 'Sec. 180(1)(c) Explanation — temporary loans',
      requiredCitations: ['Sec. 180(1)(c)'],
      correct: [
        'Temporary loans obtained from bankers in the ordinary course of business.',
        'Sec. 180(1)(c)',
        'Correct. Temporary loans repayable on demand or within 6 months from the date of loan (like cash-credit / short-term working capital, excluding loans raised for capital expenditure) are excluded from the Sec. 180(1)(c) cap.',
      ],
      distractors: [
        [
          '10-year secured mortgage debentures issued for building new plants.',
          'Sec. 180(1)(c)',
          'Long-term debentures and capital-expenditure loans are squarely included inside the cap.',
        ],
        [
          'Unsecured foreign currency term loans taken for overseas acquisitions.',
          'Sec. 180(1)(c)',
          'Long-term foreign currency acquisition loans count toward total borrowings.',
        ],
        [
          'Public deposits accepted u/s 76 for a fixed tenure of 36 months.',
          'Sec. 180(1)(c)',
          '36-month term deposits are NOT temporary loans and count inside the limit.',
        ],
      ],
    }),
    verifyFlags: ['Sec 180', 'Sec 188', 'AOC-2'],
  }),
];
