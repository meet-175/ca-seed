import { makeDualRoleDecision } from './types';
import type { Dept5DualRoleSpec } from '../../../components/corp-engine/dualRole/Dept5DualRoleControls';

/**
 * Department 5 Group A — CM_PRIMARY (17 modules):
 * General Meetings (M5.1–M5.12), Class Meetings (M5.13), Corporate Representation (M5.14),
 * Debenture Holders' Meeting (CR1), Sec. 230 Creditors' Meeting (CR2), and Sec. 354 Winding Up (CR3).
 *
 * Existing workbench = Company Secretary / Compliance Officer (CM).
 * Added dual-role counterpart = Chairperson / Board of Directors (BM).
 * Zero in option labels, citations, prompts, or handoff artifacts.
 */
export const DEPT5_GENERAL_DUAL_ROLE: Dept5DualRoleSpec[] = [
  {
    scenarioId: 'm5-1-agm',
    code: 'M5.1',
    title: 'Annual General Meeting (Sec. 96)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson AGM Compliance Note (Sec. 96)',
      content:
        'Verified 6-month AGM window from FY close (15-month outer cap), first AGM 9-month rule, 9 am–6 pm business hours on a non-national holiday, and RoC GNL-1 extension limit (up to 3 months, never for first AGM). Ready for Chairperson sign-off to convene AGM and approve notice.',
    },
    counterpartBriefing:
      'As Chairperson of the Board, review the Company Secretary’s Sec. 96 compliance note before authorising the AGM notice, venue, and calendar date.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-1-bm-d1',
        prompt: 'Review the CS note proposing a 3-month RoC extension (GNL-1) for a company’s FIRST AGM. How should the Board rule?',
        requiredCitations: ['Sec. 96(1)', 'First Proviso & Third Proviso'],
        isHandoffCheck: true,
        correct: [
          'Reject extension; hold first AGM within 9 months of FY close',
          'Sec. 96(1) Proviso',
          'The Registrar may extend subsequent AGMs by up to 3 months for special reasons, never the first AGM.',
        ],
        distractors: [
          [
            'Approve GNL-1 request for 3 months to finalise first audit',
            'Sec. 96(1)',
            'First AGM is expressly excluded from Registrar extension under the third proviso to Sec. 96(1).',
          ],
          [
            'Defer first AGM to 15 months from date of incorporation',
            'Sec. 96(1)',
            'First AGM must be held within 9 months from the closing of the first financial year, not 15 months.',
          ],
          [
            'Seek Board approval to merge first and second AGMs jointly',
            'Sec. 96(1)',
            'Each financial year requires its own AGM; skipping the first AGM triggers Sec. 99 default penalty.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-1-bm-d2',
        prompt: 'Management wants the AGM on 2 October at 10:30 am at a resort outside the registered office city. What should the Board decide?',
        requiredCitations: ['Sec. 96(2)'],
        correct: [
          'Shift off national holiday; keep venue in RO city limits',
          'Sec. 96(2)',
          'Non-unlisted exceptions aside, AGMs cannot be held on a national holiday and must be within RO city limits.',
        ],
        distractors: [
          [
            'Allow national holiday date since shareholders have free time',
            'Sec. 96(2)',
            'Sec. 96(2) expressly prohibits holding an AGM on a national holiday declared by Central Government.',
          ],
          [
            'Hold AGM anywhere in India for any public company freely',
            'Sec. 96(2)',
            'Only unlisted companies with prior consent of all members in writing/electronically may meet anywhere in India.',
          ],
          [
            'Schedule AGM at 7:30 pm after office hours on weekday',
            'Sec. 96(2)',
            'AGM must be called during business hours between 9 am and 6 pm unless exempted by notification.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-1-bm-standalone',
      prompt: 'Without a CS note on file, the CFO asks the Board to approve signing AGM minutes 45 days after conclusion. What is the Chairperson’s duty?',
      requiredCitations: ['Sec. 118(1)', 'Sec. 96(1)'],
      correct: [
        'Refuse delay; sign AGM minutes within 30 days of conclusion',
        'Sec. 118(1)',
        'Every general meeting’s minutes must be prepared and signed by the Chairperson within 30 days of conclusion.',
      ],
      distractors: [
        [
          'Approve 45-day window to let external auditors inspect draft',
          'Sec. 118(1)',
          'The statutory 30-day deadline under Sec. 118(1) is mandatory and cannot be extended by Board consent.',
        ],
        [
          'Wait until next AGM to adopt and sign previous minutes',
          'Sec. 118(1)',
          'General meeting minutes are signed within 30 days, not deferred until the next annual meeting.',
        ],
        [
          'Delegate AGM minutes signing permanently to internal auditor',
          'Rule 25(1)(d)',
          'Only the Chairperson of the meeting (or a Board-authorised director if unavailable) may sign minutes.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-2-tribunal-call',
    code: 'M5.2',
    title: 'Tribunal-Called AGM & EGM (Sec. 97–98)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Chairperson NCLT Meeting Direction Note (Sec. 97–98)',
      content:
        'Outlined member application rights u/s 97 (AGM default) and NCLT suo motu/director/member petition u/s 98 (EGM impracticable). Highlighted NCLT power to direct even one member present in person or by proxy to constitute quorum.',
    },
    counterpartBriefing:
      'Review the CS note on a deadlocked AGM/EGM and decide how the Board responds to an NCLT-convened general meeting order.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-2-bm-d1',
        prompt: 'The CS note states NCLT directed that one member present in person or proxy shall form quorum u/s 97. Should the Chairperson proceed?',
        requiredCitations: ['Sec. 97(1) Proviso'],
        isHandoffCheck: true,
        correct: [
          'Proceed; NCLT order overrides standard Sec. 103 quorum rules',
          'Sec. 97(1) Proviso',
          'A single member present in person or by proxy may constitute a valid meeting if NCLT so directs.',
        ],
        distractors: [
          [
            'Adjourn meeting until five members attend personally as usual',
            'Sec. 103(1)',
            'Sec. 97(1) expressly empowers the Tribunal to dispense with standard quorum requirements.',
          ],
          [
            'Require at least two members because proxies never count',
            'Sec. 97(1)',
            'Under a Sec. 97/98 direction, NCLT may deem one member present in person or by proxy as quorum.',
          ],
          [
            'Reject order until shareholders pass a special resolution',
            'Sec. 97(2)',
            'A meeting held under Tribunal direction is deemed a valid AGM/EGM without separate member ratification.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-2-bm-d2',
        prompt: 'Two rival promoter groups make holding an EGM impracticable. What governance step should a neutral director take?',
        requiredCitations: ['Sec. 98(1)'],
        correct: [
          'Petition NCLT u/s 98 for directions to convene the EGM',
          'Sec. 98(1)',
          'Either a director or a member entitled to vote may petition NCLT u/s 98 when holding an EGM is impracticable.',
        ],
        distractors: [
          [
            'Proceed with an informal poll by email without formal notice',
            'Sec. 98(1)',
            'Bypassing statutory meeting procedure renders resolutions invalid unless authorised under postal ballot rules.',
          ],
          [
            'Ask the Registrar of Companies to chair a binding EGM',
            'Sec. 98(1)',
            'Power to call a deadlocked EGM rests with NCLT u/s 98, not with the Registrar of Companies.',
          ],
          [
            'Wait for the next financial year’s AGM to resolve deadlock',
            'Sec. 98(1)',
            'A deadlocked Board can move NCLT u/s 98 immediately rather than leaving corporate affairs paralysed.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-2-bm-standalone',
      prompt: 'Before receiving the CS note, a director asks whether NCLT can call an AGM on its own motion u/s 97. What is the correct Board view?',
      requiredCitations: ['Sec. 97(1)', 'Sec. 98(1)'],
      correct: [
        'No; Sec. 97 needs a member application, unlike Sec. 98',
        'Sec. 97(1) vs Sec. 98(1)',
        'Sec. 97 requires an application by any member; Sec. 98 allows NCLT to act suo motu or on director/member application.',
      ],
      distractors: [
        [
          'Yes; NCLT acts suo motu under both Sec. 97 and Sec. 98',
          'Sec. 97(1)',
          'Sec. 97 applies only on application of any member of the company, not suo motu.',
        ],
        [
          'No; both Sec. 97 and Sec. 98 require 10% voting capital',
          'Sec. 97(1)',
          'Any single member can apply u/s 97 without holding a 10% threshold.',
        ],
        [
          'Yes; only Central Government may apply under Sec. 97/98',
          'Sec. 97(1)',
          'Members (u/s 97) and directors/members/suo motu (u/s 98) are the statutory triggers.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-3-egm',
    code: 'M5.3',
    title: 'Extraordinary General Meeting (Sec. 100)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board EGM Requisition Review Note (Sec. 100)',
      content:
        'Checked valid requisition threshold (≥1/10th paid-up capital with voting rights, or ≥1/10th total voting power without share capital). Board has 21 days from valid receipt to call EGM to be held within 45 days; failing which requisitionists may convene within 3 months.',
    },
    counterpartBriefing:
      'As the Board, evaluate the CS requisition review note and decide how to handle a requisitioned EGM under Sec. 100.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-3-bm-d1',
        prompt: 'The CS confirms a valid requisition from 12% voting shareholders received 18 days ago. What must the Board do immediately?',
        requiredCitations: ['Sec. 100(4)'],
        isHandoffCheck: true,
        correct: [
          'Call EGM within 21 days of receipt; hold within 45 days',
          'Sec. 100(4)',
          'Board must proceed to call the EGM within 21 days of valid requisition receipt, for a date within 45 days.',
        ],
        distractors: [
          [
            'Hold EGM within 21 days or requisition becomes void automatically',
            'Sec. 100(4)',
            '21 days is to proceed to call the meeting; 45 days is the maximum window to hold it.',
          ],
          [
            'Defer requisitioned business to AGM scheduled 4 months later',
            'Sec. 100(4)',
            'The Board cannot push a valid Sec. 100 requisition into a later AGM beyond the 45-day deadline.',
          ],
          [
            'Ignore requisition because it lacks a Board seconder signature',
            'Sec. 100(3)',
            'A requisition signed by qualifying requisitionists setting out matters is valid without Board endorsement.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-3-bm-d2',
        prompt: 'After the Board failed to act, requisitionists validly held the EGM and incurred ₹1.8 lakh expenses. How must the Board treat reimbursement?',
        requiredCitations: ['Sec. 100(6)'],
        correct: [
          'Reimburse reasonable expenses; deduct from defaulting directors’ fees',
          'Sec. 100(6)',
          'Company must reimburse reasonable requisitionists’ expenses and recover them from remuneration/fees of defaulting directors.',
        ],
        distractors: [
          [
            'Refuse payment since requisitionists acted without Board consent',
            'Sec. 100(6)',
            'Reimbursement is a statutory obligation under Sec. 100(6) when requisitionists call a valid meeting after Board default.',
          ],
          [
            'Charge the expense exclusively against the requisitionists’ dividends',
            'Sec. 100(6)',
            'Recovery is made from the defaulting directors’ fees or remuneration, not from shareholders.',
          ],
          [
            'Capitalise meeting cost as intangible asset on balance sheet',
            'Sec. 100(6)',
            'Reasonable EGM expenses are reimbursed and recovered from defaulting directors, not capitalised.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-3-bm-standalone',
      prompt: 'Before receiving the CS note, an executive director asks where an EGM of a wholly owned subsidiary of a foreign company may be held. What is the rule?',
      requiredCitations: ['Sec. 100(1) Proviso', 'Rule 17'],
      correct: [
        'Anywhere in India; foreign WOS EGM may be outside India',
        'Sec. 100(1) Proviso',
        'Ordinary EGMs must be in India, while an EGM of a WOS of a company incorporated outside India may be held outside India.',
      ],
      distractors: [
        [
          'Strictly inside the registered office city for all companies',
          'Sec. 100(1) Proviso',
          'Unlike AGMs, EGMs may be held anywhere in India (and outside India for foreign-parent WOS).',
        ],
        [
          'Outside India for any Indian company with NRI shareholders',
          'Sec. 100(1) Proviso',
          'Only a wholly owned subsidiary of a company incorporated outside India enjoys the overseas EGM exception.',
        ],
        [
          'Only at NCLT premises when more than 100 members attend',
          'Sec. 100(1)',
          'Venue restrictions do not force ordinary EGMs into Tribunal premises.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-4-notice',
    code: 'M5.4',
    title: 'Notice & Explanatory Statement (Sec. 101–102)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Notice & Sec. 102 Explanatory Checklist',
      content:
        'Verified 21 clear days’ notice (excluding despatch date and meeting date, plus 48h Rule 18 deemed service for post), shorter-notice consent threshold (95% members for AGM; majority-in-number & 95% PUC/voting power for EGM), and Sec. 102(1)/(2) interest disclosures.',
    },
    counterpartBriefing:
      'As the Board, approve the draft AGM/EGM notice and explanatory statement based on the CS checklist.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-4-bm-d1',
        prompt: 'The CS flags that a special-business director’s spouse owns 3% of the vendor company. Should the Board approve the draft explanatory statement without naming this?',
        requiredCitations: ['Sec. 102(2)', 'Sec. 102(4)'],
        isHandoffCheck: true,
        correct: [
          'Revise statement to disclose 2%-plus interest before approving notice',
          'Sec. 102(2)',
          'Sec. 102(2) mandates disclosure of shareholding ≥2% held by any promoter, director, manager, or KMP (or their relatives) in the other company.',
        ],
        distractors: [
          [
            'Approve draft as written because spouse is not a director',
            'Sec. 102(2)',
            'Sec. 102(2) covers shareholding interest of directors and other interested persons; non-disclosure risks disgorgement u/s 102(4).',
          ],
          [
            'Withhold vendor details until shareholders inspect at the venue',
            'Sec. 102(1)',
            'Material facts and nature of concern/interest must be annexed to the notice itself.',
          ],
          [
            'Skip explanatory statement since ordinary business covers vendor deals',
            'Sec. 102(2)',
            'Only the four listed AGM items are ordinary business; vendor contracts are special business requiring Sec. 102.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-4-bm-d2',
        prompt: 'An urgent EGM needs shorter notice. Which consent standard must the Board require before releasing the notice?',
        requiredCitations: ['Sec. 101(1) Proviso'],
        correct: [
          'Majority in number holding ≥95% paid-up voting capital',
          'Sec. 101(1) Proviso',
          'For an EGM, shorter notice requires majority in number of members entitled to vote representing ≥95% of paid-up share capital giving voting right.',
        ],
        distractors: [
          [
            'Consent of ≥95% of all directors present at Board meeting',
            'Sec. 101(1) Proviso',
            'Shorter notice consent comes from members entitled to vote, not from the Board of Directors.',
          ],
          [
            'Consent of 75% of shareholders attending the meeting personally',
            'Sec. 101(1) Proviso',
            'The statutory bar is 95% (majority in number for EGM), never 75%.',
          ],
          [
            'Single consent letter from the statutory auditor and Chairperson',
            'Sec. 101(1) Proviso',
            'Auditors cannot waive members’ statutory right to 21 clear days’ notice.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-4-bm-standalone',
      prompt: 'Without the CS checklist, one member did not receive AGM notice due to a clerical omission. How should the Chairperson rule on validity?',
      requiredCitations: ['Sec. 101(4)'],
      correct: [
        'Proceed; accidental omission does not invalidate proceedings',
        'Sec. 101(4)',
        'Accidental omission to give notice to, or non-receipt by, any person entitled does not invalidate the proceedings.',
      ],
      distractors: [
        [
          'Cancel the entire AGM immediately and reissue 21-day notice',
          'Sec. 101(4)',
          'Sec. 101(4) saves the meeting when omission is genuinely accidental (not deliberate).',
        ],
        [
          'Exclude all special resolutions while passing only ordinary business',
          'Sec. 101(4)',
          'The savings clause protects the proceedings as a whole if omission was accidental.',
        ],
        [
          'Allow that member to cast double votes at next AGM',
          'Sec. 101(4)',
          'No compensatory double voting exists under the Companies Act, 2013.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-5-quorum',
    code: 'M5.5',
    title: 'General Meeting Quorum (Sec. 103)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Quorum Tally Sheet (Sec. 103)',
      content:
        'Computed public-company slab (5 / 15 / 30 members personally present based on ≤1,000 / 1,001–5,000 / >5,000 members on meeting date) vs private company (2 personally present). Proxies excluded; Sec. 112/113 authorised reps counted as personally present.',
    },
    counterpartBriefing:
      'As Chairperson, review the CS quorum tally sheet 30 minutes after the scheduled AGM start and decide whether to proceed or adjourn.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-5-bm-d1',
        prompt: 'Public company (2,400 members): 14 shareholders attend personally plus 6 valid proxies and 1 Sec. 113 corporate rep. Should the Chairperson declare quorum?',
        requiredCitations: ['Sec. 103(1)', 'Sec. 113'],
        isHandoffCheck: true,
        correct: [
          'Declare quorum present: 14 plus 1 corporate rep equals 15',
          'Sec. 103(1) & Sec. 113',
          'For 1,001–5,000 members, quorum is 15 personally present; proxies do not count, while a Sec. 113 rep counts as personally present.',
        ],
        distractors: [
          [
            'Adjourn meeting because proxies are barred and 14 is short',
            'Sec. 113(2)',
            'A body corporate’s authorised representative u/s 113 is deemed personally present for quorum.',
          ],
          [
            'Count all 6 proxies alongside 14 members to reach 20',
            'Sec. 103(1)',
            'Ordinary proxies u/s 105 are strictly excluded from counting towards Sec. 103 quorum.',
          ],
          [
            'Require 30 members personally present for any company over 1,000',
            'Sec. 103(1)(a)',
            'The 30-member slab applies only when total members exceed 5,000; 1,001–5,000 requires 15.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-5-bm-d2',
        prompt: 'The meeting was called by requisitionists u/s 100 and quorum is absent after 30 minutes. What is the Chairperson’s ruling?',
        requiredCitations: ['Sec. 103(2)(b)'],
        correct: [
          'Cancel the requisitioned meeting; do not adjourn it automatically',
          'Sec. 103(2)(b)',
          'If quorum is absent within half an hour at a requisitioned meeting, it stands cancelled (unlike a Board-called meeting).',
        ],
        distractors: [
          [
            'Adjourn to same day next week at identical time and place',
            'Sec. 103(2)(a)',
            'Automatic adjournment to next week applies to non-requisitioned meetings, not those called by requisitionists.',
          ],
          [
            'Hold meeting with whoever is present after waiting one hour',
            'Sec. 103(3)',
            'Members present forming quorum at an adjourned meeting applies only to adjourned meetings, not initial requisitioned meetings.',
          ],
          [
            'Give 3 clear days’ notice and reconvene next Monday morning',
            'Sec. 103(2) Proviso',
            'The 3-day notice rule applies when Board changes date/time/place of an adjourned meeting.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-5-bm-standalone',
      prompt: 'Without a CS tally, an adjourned AGM reconvenes next week and only 2 members attend. How should the Chairperson rule?',
      requiredCitations: ['Sec. 103(3)'],
      correct: [
        'Proceed; members present constitute valid quorum at adjourned meeting',
        'Sec. 103(3)',
        'If quorum is still absent within half an hour at the adjourned meeting, the members present shall be the quorum.',
      ],
      distractors: [
        [
          'Dissolve the company’s annual meeting rights for that year',
          'Sec. 103(3)',
          'Sec. 103(3) prevents indefinite deadlock by making the members present the quorum.',
        ],
        [
          'Count two proxies as substitutes to satisfy the statutory slab',
          'Sec. 103(3)',
          'Proxies never count toward quorum, though the 2 members personally present themselves form valid quorum.',
        ],
        [
          'Keep adjourning weekly until full original quorum finally appears',
          'Sec. 103(3)',
          'A second adjournment is not required when members are present after half an hour at an adjourned meeting.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-6-proxies',
    code: 'M5.6',
    title: 'Proxies & Form MGT-11 (Sec. 105)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Proxy Register Audit (Sec. 105 & Rule 19)',
      content:
        'Checked Form MGT-11 deposit 48 hours before meeting, 50-member / 10%-voting-capital cap per proxy (single >10% member may appoint one exclusive proxy), no right to speak or vote on show of hands, and 24-hour prior notice for inspection.',
    },
    counterpartBriefing:
      'As Chairperson, rule on contested proxy appointments and inspection requests using the CS proxy audit sheet.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-6-bm-d1',
        prompt: 'A shareholder holding 14% voting shares appointed Mr X as proxy; another 1% holder also appoints Mr X. How must the Chairperson rule?',
        requiredCitations: ['Rule 19(2) Proviso'],
        isHandoffCheck: true,
        correct: [
          'Reject second proxy; Mr X cannot act for any other person',
          'Rule 19(2) Proviso',
          'A member holding >10% voting capital may appoint a single proxy, and that person cannot act as proxy for anyone else.',
        ],
        distractors: [
          [
            'Accept both since total stays below the 50-member cap',
            'Rule 19(2)',
            'The >10% member proviso bars the appointed proxy from acting for any other member.',
          ],
          [
            'Reject both proxies and forfeit the 14% member’s voting rights',
            'Rule 19(2)',
            'The earlier valid appointment for the >10% member stands; only the additional appointment fails.',
          ],
          [
            'Let Mr X vote on show of hands for both shareholders',
            'Sec. 105(1) Proviso',
            'A proxy never has the right to speak or vote except on a poll.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-6-bm-d2',
        prompt: 'A member submits a written request 12 hours before AGM start to inspect lodged proxies. Should the Chairperson allow it?',
        requiredCitations: ['Sec. 105(8)'],
        correct: [
          'Decline; inspection requires at least 3 days’ prior written notice',
          'Sec. 105(8)',
          'Members entitled to vote may inspect proxies during business hours provided ≥3 days’ notice in writing is given.',
        ],
        distractors: [
          [
            'Allow immediate inspection since 12 hours exceeds notice minimum',
            'Sec. 105(8)',
            'Sec. 105(8) mandates not less than 3 days’ notice in writing before the commencement of the meeting.',
          ],
          [
            'Ban proxy inspection permanently to protect member privacy',
            'Sec. 105(8)',
            'Members have a statutory inspection right from 24 hours before start until conclusion upon giving 3 days’ notice.',
          ],
          [
            'Charge ₹1,000 per proxy form inspected by the shareholder',
            'Sec. 105(8)',
            'Statutory inspection of lodged proxies by eligible members carries no ₹1,000 per-form fee.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-6-bm-standalone',
      prompt: 'During AGM discussion, a proxy stands up to debate the auditor’s fee and vote by show of hands. How should the Chairperson rule?',
      requiredCitations: ['Sec. 105(1) Proviso'],
      correct: [
        'Disallow both; proxy cannot speak or vote except on poll',
        'Sec. 105(1) Proviso',
        'A proxy has no right to speak at the meeting and is not entitled to vote except on a poll.',
      ],
      distractors: [
        [
          'Allow proxy to speak briefly but deny show-of-hands vote',
          'Sec. 105(1) Proviso',
          'Sec. 105(1) expressly denies a proxy the right to speak at the meeting.',
        ],
        [
          'Permit show-of-hands vote when the proxy is a lawyer',
          'Sec. 105(1) Proviso',
          'Professional qualification creates no exception to the Sec. 105(1) bar on show-of-hands voting.',
        ],
        [
          'Let proxy count toward quorum while staying completely silent',
          'Sec. 103(1)',
          'Proxies never count toward Sec. 103 quorum regardless of silence.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-7-voting-rights',
    code: 'M5.7',
    title: 'Voting Rights & Calls in Arrears (Sec. 106)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Voting Eligibility Roll (Sec. 106)',
      content:
        'Verified AOA restriction clause for unpaid calls/sums presently payable and company lien. Confirmed members without call arrears retain full poll voting proportionate to paid-up equity share capital; uncalled capital does not confer voting weight.',
    },
    counterpartBriefing:
      'Review the CS eligibility roll to resolve disputes from shareholders with unpaid calls or exercised liens.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-7-bm-d1',
        prompt: 'The AOA prohibits voting where calls are unpaid. A member with unpaid final calls insists on voting on the dividend resolution. What should the Chairperson rule?',
        requiredCitations: ['Sec. 106(1)'],
        isHandoffCheck: true,
        correct: [
          'Deny voting rights as AOA restricts unpaid-call holders',
          'Sec. 106(1)',
          'Sec. 106(1) allows AOA to restrict voting where any calls or other sums presently payable remain unpaid or lien is exercised.',
        ],
        distractors: [
          [
            'Permit proportionate voting on the paid-up portion regardless of AOA',
            'Sec. 106(1)',
            'Proportionate voting applies only where the AOA does not impose a restriction for unpaid calls.',
          ],
          [
            'Restrict voting on all items except ordinary AGM business',
            'Sec. 106(1)',
            'Sec. 106(1) allows restriction on any voting right in respect of shares with unpaid calls.',
          ],
          [
            'Allow unpaid-call member to vote only through a proxy',
            'Sec. 106(1)',
            'A proxy cannot exercise voting rights that the appointing member does not possess.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-7-bm-d2',
        prompt: 'A shareholder has ₹1,000 paid-up shares with a fresh dispute unrelated to calls or liens. Can the Board invoke Sec. 106(2) to bar them?',
        requiredCitations: ['Sec. 106(2)'],
        correct: [
          'No; company cannot restrict voting on any other ground',
          'Sec. 106(2)',
          'Sec. 106(2) bars a company from prohibiting voting on any ground other than unpaid calls/sums or lien exercised.',
        ],
        distractors: [
          [
            'Yes; Board may suspend voting during any commercial litigation',
            'Sec. 106(2)',
            'Commercial disputes unrelated to share calls or lien are not valid grounds under Sec. 106(2).',
          ],
          [
            'Yes; if majority directors pass an ordinary Board resolution',
            'Sec. 106(2)',
            'Even the AOA cannot add extra disqualification grounds beyond Sec. 106(1).',
          ],
          [
            'Yes; convert shares automatically into non-voting preference shares',
            'Sec. 106(2)',
            'Unilateral conversion of equity shares violates statutory capital and voting protections.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-7-bm-standalone',
      prompt: 'Without the CS roll, a preference shareholder asks to vote on buying a new factory when dividend has been unpaid for 18 months. How should the Chairperson rule?',
      requiredCitations: ['Sec. 47(2) Second Proviso'],
      correct: [
        'Deny vote; 2-year unpaid dividend trigger is not yet reached',
        'Sec. 47(2)',
        'Preference shareholders gain general voting rights on all resolutions only if dividend remains unpaid for 2 years or more.',
      ],
      distractors: [
        [
          'Allow vote; any 12-month unpaid dividend triggers full voting rights',
          'Sec. 47(2)',
          'The statutory threshold under Sec. 47(2) is 2 years of unpaid dividend, not 12 or 18 months.',
        ],
        [
          'Allow preference shareholders to vote on every capital expenditure',
          'Sec. 47(2)',
          'Normally preference holders vote only on resolutions directly affecting their rights or winding up/reduction.',
        ],
        [
          'Allow half-weight voting until full 2 years have elapsed',
          'Sec. 47(2)',
          'There is no fractional voting trigger before the 2-year mark.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-8-voting',
    code: 'M5.8',
    title: 'Show of Hands, E-Voting & Poll (Sec. 107–109)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Poll & Scrutinizer Protocol (Sec. 107–109)',
      content:
        'Checked show-of-hands rule (Sec. 107), poll demand threshold (public/private: members present in person/proxy holding ≥1/10th voting power OR ≥₹5 lakh paid-up capital, Sec. 109), MGT-12 polling paper, and 48-hour poll deadline for non-adjournment/non-chairperson matters.',
    },
    counterpartBriefing:
      'As Chairperson, rule on a live poll demand and manage the scrutinizer report under Sec. 107–109.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-8-bm-d1',
        prompt: 'Three members holding ₹5.2 lakh paid-up voting capital demand a poll on an acquisition item. The CS confirms they meet Sec. 109. What must the Chairperson do?',
        requiredCitations: ['Sec. 109(1)(a)', 'Sec. 109(4)'],
        isHandoffCheck: true,
        correct: [
          'Order poll; hold it within 48 hours of demand',
          'Sec. 109(1) & (4)',
          'Demand by members holding ≥₹5 lakh paid-up voting capital mandates a poll within 48 hours for matters other than adjournment or Chairperson election.',
        ],
        distractors: [
          [
            'Decline poll because total voting power is below 10%',
            'Sec. 109(1)(a)',
            'The threshold is alternative: ≥1/10th voting power OR ≥₹5 lakh paid-up capital.',
          ],
          [
            'Hold poll immediately on next AGM date six months later',
            'Sec. 109(4)',
            'Only adjournment and Chairperson election polls must be taken forthwith; others must be taken within 48 hours.',
          ],
          [
            'Override poll demand using Chairperson’s casting vote discretion',
            'Sec. 109(1)',
            'When a valid statutory poll demand is made, ordering the poll is mandatory.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-8-bm-d2',
        prompt: 'The scrutinizer finishes counting Form MGT-12 polling papers. When must the Chairperson receive the report and declare the result?',
        requiredCitations: ['Rule 21(2)'],
        correct: [
          'Receive MGT-13 report within 7 days of poll taken',
          'Rule 21(2)',
          'Scrutinizer submits report in Form MGT-13 to the Chairperson within 7 days from the date the poll is taken.',
        ],
        distractors: [
          [
            'Wait 30 days after poll so auditors can verify ballots',
            'Rule 21(2)',
            'Form MGT-13 is due within 7 days of the poll, not 30 days.',
          ],
          [
            'File poll results directly with RoC without Chairperson counter-signature',
            'Rule 21(2)',
            'Scrutinizer submits the report to the Chairperson, who declares the result of the poll.',
          ],
          [
            'Discard polling papers immediately after announcing rough headcount',
            'Rule 21',
            'Ballot papers and registers must remain in safe custody until minutes are approved and signed.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-8-bm-standalone',
      prompt: 'On a show-of-hands vote, 12 raise hands FOR and 12 raise hands AGAINST. Under what condition may the Chairperson exercise a casting vote?',
      requiredCitations: ['Table F Reg. 51', 'Sec. 107'],
      correct: [
        'Only if Articles of Association expressly confer a casting vote',
        'AOA / Table F',
        'A Chairperson has no inherent statutory casting vote under the Act; it exists only if authorised by the Articles.',
      ],
      distractors: [
        [
          'Always, because every Chairperson automatically holds a statutory second vote',
          'Sec. 107',
          'Unlike certain older charters, the Companies Act, 2013 leaves casting vote authority to the Articles.',
        ],
        [
          'Never; tied resolutions must automatically go to NCLT arbitration',
          'AOA / Table F',
          'If the AOA permits a casting vote, the Chairperson may break the tie; otherwise the motion fails.',
        ],
        [
          'Only when the Company Secretary counter-signs the extra vote',
          'AOA / Table F',
          'The CS cannot grant or validate a casting vote absent AOA authorisation.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-9-postal-ballot',
    code: 'M5.9',
    title: 'Postal Ballot (Sec. 110 & Rule 22)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Postal Ballot Compliance Note (Sec. 110)',
      content:
        'Checked mandatory Rule 22(16) items (e.g., alteration of objects, change in RO across towns, buy-back, DVR shares), 30-day assent/dissent window, independent scrutinizer appointment, and exemption for OPCs and companies with ≤200 members.',
    },
    counterpartBriefing:
      'As the Board, approve the postal ballot calendar, scrutinizer appointment, and route choice based on the CS note.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-9-bm-d1',
        prompt: 'A private company with 140 members plans to alter its main objects clause. Reviewing the CS note, must the Board mandate postal ballot?',
        requiredCitations: ['Sec. 110(1) & Rule 22(16)'],
        isHandoffCheck: true,
        correct: [
          'Exempt; ≤200 members and OPCs need not use postal ballot',
          'Rule 22(16) Proviso',
          'OPCs and other companies having members up to 200 are exempt from mandatory postal ballot for Rule 22(16) items.',
        ],
        distractors: [
          [
            'Mandatory; every alteration of objects requires physical postal ballot',
            'Rule 22(16) Proviso',
            'Companies with up to 200 members are expressly exempt from transacting items via postal ballot.',
          ],
          [
            'Mandatory only if annual turnover exceeds ₹100 crore threshold',
            'Rule 22(16)',
            'The postal ballot exemption turns on member count (≤200) and OPC status, not turnover.',
          ],
          [
            'Forbidden; private companies may never use postal ballot voluntarily',
            'Sec. 110(1)(b)',
            'Exempt companies may still pass items at a general meeting or opt for postal ballot if desired.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-9-bm-d2',
        prompt: 'For a mandatory postal ballot in a 1,500-member company, how long must the assent/dissent return window remain open?',
        requiredCitations: ['Rule 22(5)'],
        correct: [
          '30 days from the date of despatch of the notice',
          'Rule 22(5)',
          'Shareholders must communicate assent or dissent in writing within 30 days from the date of despatch of postal ballot notice.',
        ],
        distractors: [
          [
            '15 days from the date of the Board meeting approval',
            'Rule 22(5)',
            'A 15-day window is shorter than the statutory 30-day period mandated under Rule 22(5).',
          ],
          [
            '21 clear days matching standard general meeting notice period',
            'Rule 22(5)',
            'Postal ballot gives 30 days from despatch date, not 21 clear days.',
          ],
          [
            '60 days ending on the date of next quarterly Board meeting',
            'Rule 22(5)',
            'The statutory window is 30 days from despatch, with scrutinizer report due within 7 days thereafter.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-9-bm-standalone',
      prompt: 'Without the CS note, a director suggests passing ordinary business (dividend approval) and director appointment by postal ballot. Can the Board approve?',
      requiredCitations: ['Sec. 110(1)(a)'],
      correct: [
        'No; ordinary business and director/auditor election items are excluded',
        'Sec. 110(1)(a)',
        'Ordinary business and any business where directors/auditors have a right to be heard cannot be transacted by postal ballot.',
      ],
      distractors: [
        [
          'Yes; postal ballot can replace the entire Annual General Meeting',
          'Sec. 110(1)(a)',
          'Sec. 110 expressly excludes ordinary business from postal ballot.',
        ],
        [
          'Yes; if 75% of independent directors recommend postal ballot route',
          'Sec. 110(1)(a)',
          'Independent director approval cannot override the statutory exclusion in Sec. 110(1)(a).',
        ],
        [
          'Yes; provided dividend rate stays below 10% of paid-up capital',
          'Sec. 110(1)(a)',
          'Dividend declaration is ordinary business regardless of dividend percentage.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-10-resolutions',
    code: 'M5.10',
    title: 'Ordinary & Special Resolutions (Sec. 114–115)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Chairperson Resolution Threshold Verification (Sec. 114)',
      content:
        'Checked special resolution notice disclosure, valid votes cast FOR vs AGAINST (abstentions/invalid ballots excluded), 3× FOR rule (75% of votes cast, not total paid-up capital), and Sec. 115 special notice (14 clear days, ≥1% voting power or ≥₹5 lakh capital).',
    },
    counterpartBriefing:
      'As Chairperson, declare whether a resolution passed based on valid votes cast and verify special notice compliance.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-10-bm-d1',
        prompt: 'Votes on a special resolution: 600 FOR, 200 AGAINST, 400 ABSTAIN, 50 INVALID. Reviewing the CS memo, what should the Chairperson declare?',
        requiredCitations: ['Sec. 114(2)(c)'],
        isHandoffCheck: true,
        correct: [
          'Declare PASSED; 600 is exactly 3 times 200 valid against',
          'Sec. 114(2)(c)',
          'Special resolution passes if votes cast in favour are not less than three times votes cast against; abstentions and invalid ballots are excluded.',
        ],
        distractors: [
          [
            'Declare FAILED; 600 is below 75% of 1,250 total ballots',
            'Sec. 114(2)(c)',
            'Abstentions and invalid votes are excluded from the denominator under Sec. 114(2).',
          ],
          [
            'Declare FAILED; must exceed three times strictly (601 minimum)',
            'Sec. 114(2)(c)',
            'Statutory wording is "not less than three times", so 600 vs 200 (exact 3:1) passes.',
          ],
          [
            'Order immediate revote because abstentions exceeded votes cast against',
            'Sec. 114(2)(c)',
            'High abstention does not invalidate a validly passed special resolution.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-10-bm-d2',
        prompt: 'Members holding ₹3 lakh paid-up capital (0.4% voting power) submit a Sec. 115 special notice to remove a director. How should the Board respond?',
        requiredCitations: ['Sec. 115'],
        correct: [
          'Reject as invalid; fails ≥1% voting power or ≥₹5 lakh',
          'Sec. 115',
          'Special notice requires members holding ≥1% total voting power or ≥₹5 lakh aggregate paid-up capital.',
        ],
        distractors: [
          [
            'Accept notice because any single shareholder may issue special notice',
            'Sec. 115',
            'Unlike Sec. 97 applications, Sec. 115 requires the 1% voting power or ₹5 lakh paid-up threshold.',
          ],
          [
            'Convert into an ordinary Board agenda item without member vote',
            'Sec. 169',
            'Removal of a director requires shareholder resolution after valid Sec. 115 special notice.',
          ],
          [
            'Require at least 10% paid-up capital for special notice validity',
            'Sec. 115',
            '10% is for Sec. 100 EGM requisitions, not Sec. 115 special notices.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-10-bm-standalone',
      prompt: 'Before receiving the CS memo, a resolution needing SR was listed as "ordinary resolution" in the notice, yet 90% voted FOR. Can the Chairperson declare SR passed?',
      requiredCitations: ['Sec. 114(2)(a)'],
      correct: [
        'No; notice must state intention to propose as special resolution',
        'Sec. 114(2)(a)',
        'Sec. 114(2)(a) requires that the intention to propose the resolution as a special resolution be duly specified in the notice.',
      ],
      distractors: [
        [
          'Yes; 90% majority cures any missing notice label automatically',
          'Sec. 114(2)(a)',
          'Even unanimous support cannot cure omission of SR intention from the statutory notice.',
        ],
        [
          'Yes; if Chairperson announces "special resolution" verbally before voting',
          'Sec. 114(2)(a)',
          'Notice specification must precede the meeting in writing, not verbally on the floor.',
        ],
        [
          'Yes; private companies are completely exempt from Sec. 114(2)(a) labelling',
          'Sec. 114(2)(a)',
          'The requirement applies to both public and private companies unless modified by Articles/exemption.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-11-filings',
    code: 'M5.11',
    title: 'Resolutions & MGT-14 Filings (Sec. 117)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Board Form MGT-14 Filing Control Sheet (Sec. 117)',
      content:
        'Listed items due within 30 days in Form MGT-14 (all Special Resolutions, agreements u/s 196, Board resolutions u/s 179(3) for public companies), annexing altered Articles/explanatory statement. Noted private-company exemption for Sec. 179(3) Board resolutions.',
    },
    counterpartBriefing:
      'Review the CS MGT-14 filing sheet to ensure timely RoC disclosure and confirm private/public exemptions.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-11-bm-d1',
        prompt: 'A private company passes a Sec. 179(3) Board resolution approving a ₹2 Cr bank loan. Reviewing the CS sheet, must it file Form MGT-14?',
        requiredCitations: ['Sec. 117(3)(g) Proviso', 'GSR 464(E)'],
        isHandoffCheck: true,
        correct: [
          'Exempt for private company; no MGT-14 for Sec. 179(3) BR',
          'Sec. 117(3)(g) Proviso',
          'Private companies are exempt from filing Board resolutions u/s 179(3) in Form MGT-14 (still required for SRs).',
        ],
        distractors: [
          [
            'Mandatory within 30 days with copy of bank sanction letter',
            'Sec. 117(3)(g)',
            'Sec. 179(3) Board resolution filing in MGT-14 applies to public companies, not private companies.',
          ],
          [
            'Mandatory within 15 days only if loan exceeds ₹1 crore',
            'Sec. 117(1)',
            'No ₹1 crore trigger exists, and the filing deadline is 30 days where applicable.',
          ],
          [
            'Exempt even for Special Resolutions passed at private company EGMs',
            'Sec. 117(3)(a)',
            'All companies (including private) must file Special Resolutions in Form MGT-14 within 30 days.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-11-bm-d2',
        prompt: 'A Special Resolution was passed on 1 August. Which filing deadline governs Form MGT-14 and what happens on late filing?',
        requiredCitations: ['Sec. 117(1)–(2)'],
        correct: [
          'File within 30 days (31 August); late fees/penalties accrue',
          'Sec. 117(1)–(2)',
          'Every covered resolution/agreement must be filed with RoC in MGT-14 within 30 days, failing which Sec. 117(2) penalties apply.',
        ],
        distractors: [
          [
            'File within 60 days alongside annual return Form MGT-7',
            'Sec. 117(1)',
            'Form MGT-14 has its own 30-day statutory clock from passing the resolution.',
          ],
          [
            'File within 15 days before draft minutes are circulated internally',
            'Sec. 117(1)',
            '15 days is the SS-1 draft Board minutes window, not the MGT-14 filing window.',
          ],
          [
            'Skip filing if all shareholders already voted in favour unanimously',
            'Sec. 117(3)(a)',
            'Unanimous passage never waives mandatory Form MGT-14 filing for a Special Resolution.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-11-bm-standalone',
      prompt: 'Before receiving the CS sheet, a director asks whether appointing a Managing Director via Board resolution requires MGT-14 in a public company. What applies?',
      requiredCitations: ['Sec. 117(3)(c)'],
      correct: [
        'Yes; MD appointment/re-appointment terms require MGT-14 within 30 days',
        'Sec. 117(3)(c)',
        'Board resolutions or agreements relating to appointment, re-appointment, renewal, or variation of MD terms must be filed in MGT-14.',
      ],
      distractors: [
        [
          'No; only Form DIR-12 suffices for Managing Director appointments',
          'Sec. 117(3)(c)',
          'Sec. 117(3)(c) specifically mandates MGT-14 in addition to DIR-12/MR-1 where applicable.',
        ],
        [
          'No; MGT-14 applies strictly to shareholder resolutions, never Board',
          'Sec. 117(3)(c)',
          'Sec. 117(3)(c) and (g) explicitly include specified Board resolutions and MD agreements.',
        ],
        [
          'Yes; only if the Managing Director is a foreign national',
          'Sec. 117(3)(c)',
          'Nationality does not limit the Sec. 117(3)(c) filing obligation.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-12-minutes',
    code: 'M5.12',
    title: 'General Meeting Minutes (Sec. 118 & SS-2)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson General Meeting Minutes Register (Sec. 118)',
      content:
        'Prepared consecutively numbered minutes within 30 days of AGM/EGM conclusion for Chairperson signature (initial each page, date and sign last page). Checked defamatory/irrelevant exclusion discretion u/s 118(5) and member inspection fee rule (Rule 26).',
    },
    counterpartBriefing:
      'As Chairperson, review the draft general meeting minutes prepared by the CS, rule on requested deletions, and sign properly.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-12-bm-d1',
        prompt: 'A shareholder made a defamatory allegation unrelated to the agenda. Reviewing the CS draft, how should the Chairperson exercise Sec. 118(5) discretion?',
        requiredCitations: ['Sec. 118(5)–(6)'],
        isHandoffCheck: true,
        correct: [
          'Exclude defamatory or irrelevant matter per Chairperson opinion',
          'Sec. 118(5)–(6)',
          'Chairperson has absolute discretion to exclude matters that are defamatory, irrelevant, immaterial, or detrimental to company interests.',
        ],
        distractors: [
          [
            'Record every word verbatim because editing minutes is illegal',
            'Sec. 118(5)',
            'Sec. 118(5) expressly empowers exclusion of defamatory, irrelevant, or detrimental remarks.',
          ],
          [
            'Delete the entire agenda item and pretend meeting never occurred',
            'Sec. 118(2)',
            'Minutes must still record a fair and correct summary of proceedings and business transacted.',
          ],
          [
            'Submit remarks to statutory auditor for legal clearance first',
            'Sec. 118(6)',
            'The Chairperson—not the auditor—exercises discretion under Sec. 118(6).',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-12-bm-d2',
        prompt: 'Which execution format and deadline apply when signing AGM minutes under Rule 25?',
        requiredCitations: ['Rule 25(1)(d)', 'Sec. 118(1)'],
        correct: [
          'Initial each page, date and sign last page within 30 days',
          'Rule 25(1)(d)',
          'Each page must be initialled or signed, and the last page dated and signed by Chairperson within 30 days.',
        ],
        distractors: [
          [
            'Digital signature on cover sheet only within 60 days',
            'Rule 25(1)(d)',
            'Signing only the cover sheet misses the page-by-page initialling rule and exceeds 30 days.',
          ],
          [
            'Unsigned bound printout kept inside CFO desk drawer indefinitely',
            'Sec. 118(1)',
            'Unsigned minutes carry no evidentiary value under Sec. 118(7) and breach Sec. 118(1).',
          ],
          [
            'Sign last page before AGM ends to save post-meeting paperwork',
            'Rule 25(1)(d)',
            'Minutes reflect actual completed proceedings and must be entered and signed post-conclusion within 30 days.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-12-bm-standalone',
      prompt: 'Without the CS sheet, a member demands a free hard copy of past AGM minutes. How should the Chairperson direct management under Sec. 119?',
      requiredCitations: ['Sec. 119(2)', 'Rule 26'],
      correct: [
        'Supply within 7 working days on fee up to ₹10/page',
        'Sec. 119(2) & Rule 26',
        'Copies of general meeting minutes must be furnished within 7 working days of request on payment of prescribed fee (max ₹10/page; soft copy free).',
      ],
      distractors: [
        [
          'Refuse copies completely; minutes are strictly confidential Board records',
          'Sec. 119(1)',
          'General meeting minutes (unlike Board minutes) are open to member inspection and copying u/s 119.',
        ],
        [
          'Supply within 30 days after charging ₹500 per requested page',
          'Rule 26',
          'Rule 26 caps the fee at ₹10 per page and sets a 7-working-day turnaround.',
        ],
        [
          'Direct the member to obtain certified copies solely from RoC',
          'Sec. 119(2)',
          'General meeting minutes are not filed with RoC; the company itself must provide inspection/copies.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-13-class-meetings',
    code: 'M5.13',
    title: 'Class Meetings & Variation of Rights (Sec. 48)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Class Variation Consent Memo (Sec. 48)',
      content:
        'Verified consent threshold (≥3/4ths in writing of issued shares of that class OR Special Resolution at separate class meeting), cross-class 3/4ths SR protection where another class is affected, and 21-day NCLT dissent application right for ≥10% dissenting holders.',
    },
    counterpartBriefing:
      'As the Board, review the CS memo before varying preference-share dividend rights and manage dissenting shareholders.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-13-bm-d1',
        prompt: 'Preference holders (12% of the class) who did not consent apply to NCLT 18 days after the variation resolution. What must the Board do?',
        requiredCitations: ['Sec. 48(2)–(3)'],
        isHandoffCheck: true,
        correct: [
          'Pause variation; wait for NCLT confirmation of the modification',
          'Sec. 48(2)',
          'If ≥10% of the class not consenting apply to NCLT within 21 days, the variation has no effect unless and until confirmed by NCLT.',
        ],
        distractors: [
          [
            'Implement variation immediately because 88% already voted in favour',
            'Sec. 48(2)',
            'A timely ≥10% dissent petition u/s 48(2) stays the variation pending NCLT’s decision.',
          ],
          [
            'Dismiss petition as late since deadline is 14 clear days',
            'Sec. 48(2)',
            'The statutory window to apply to NCLT u/s 48(2) is 21 days from consent/resolution date.',
          ],
          [
            'Buy back the 12% dissenting preference shares without NCLT order',
            'Sec. 48(2)',
            'Mandatory redemption outside terms cannot bypass a pending Sec. 48(2) NCLT proceeding.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-13-bm-d2',
        prompt: 'If the variation of preference rights reduces equity dividend cover, whose additional approval must the Board obtain?',
        requiredCitations: ['Sec. 48(1) Proviso'],
        correct: [
          'Special Resolution of the affected equity shareholder class too',
          'Sec. 48(1) Proviso',
          'If variation by one class affects rights of another class, consent of 3/4ths of that other class is also required.',
        ],
        distractors: [
          [
            'Only an ordinary Board resolution signed by Independent Directors',
            'Sec. 48(1) Proviso',
            'Board approval alone cannot override the rights of another affected shareholder class.',
          ],
          [
            'No extra approval; only the varied class votes u/s 48',
            'Sec. 48(1) Proviso',
            'The proviso expressly protects any other class whose rights are affected by the variation.',
          ],
          [
            'Simple majority letter from debenture holders holding secured NCDs',
            'Sec. 48(1)',
            'Sec. 48 regulates shareholder class rights, distinct from Sec. 71 debenture covenants.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-13-bm-standalone',
      prompt: 'After NCLT confirms or cancels the variation order u/s 48(3), within how many days must the company file the order with the Registrar?',
      requiredCitations: ['Sec. 48(4)'],
      correct: [
        'File NCLT order copy with RoC within 30 days',
        'Sec. 48(4)',
        'A copy of the Tribunal’s order must be filed with the Registrar within 30 days of the date of the order.',
      ],
      distractors: [
        [
          'File NCLT order copy with RoC within 15 days',
          'Sec. 48(4)',
          'Sec. 48(4) prescribes 30 days, not 15 days.',
        ],
        [
          'File NCLT order copy with RoC within 60 days',
          'Sec. 48(4)',
          'Filing beyond 30 days attracts penalties under Sec. 48(5).',
        ],
        [
          'No RoC filing needed since NCLT publishes order online',
          'Sec. 48(4)',
          'Statutory filing by the company within 30 days is expressly mandatory.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'm5-14-representation',
    code: 'M5.14',
    title: 'Government & Corporate Representation (Sec. 112–113)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'checklist',
      title: 'CS → Chairperson Sec. 112/113 Representation Audit',
      content:
        'Verified President/Governor appointment letter u/s 112 and corporate shareholder Board resolution u/s 113. Both authorise representatives deemed "personally present" with full rights to attend, speak, count in quorum, demand poll, and vote (or appoint proxy).',
    },
    counterpartBriefing:
      'As Chairperson, rule on credentials of corporate and government representatives arriving at the meeting registration desk.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'm5-14-bm-d1',
        prompt: 'A corporate shareholder sends its CFO with a Board resolution u/s 113. Reviewing the CS audit, how should the Chairperson treat the CFO?',
        requiredCitations: ['Sec. 113(1)–(2)'],
        isHandoffCheck: true,
        correct: [
          'Count in quorum; allow full speaking, show-of-hands and poll voting',
          'Sec. 113(2)',
          'A Sec. 113 authorised representative exercises all rights of a member personally present, including quorum and speaking rights.',
        ],
        distractors: [
          [
            'Treat strictly as proxy: exclude from quorum and bar speaking',
            'Sec. 113(2)',
            'Unlike a Sec. 105 proxy, a Sec. 113 rep is legally treated as the corporate member personally present.',
          ],
          [
            'Reject Board resolution because only Form MGT-11 is accepted',
            'Sec. 113(1)',
            'Body corporate authorisation is given by Board resolution (or governing body), not Form MGT-11.',
          ],
          [
            'Allow CFO to count in quorum only after 48-hour filing',
            'Sec. 113(1)',
            'Sec. 113 carries no statutory 48-hour prior lodgement rule like Form MGT-11.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'm5-14-bm-d2',
        prompt: 'A State Government shareholder sends a letter signed on behalf of the Governor naming its Secretary as representative. How must the Chairperson rule?',
        requiredCitations: ['Sec. 112(1)–(2)'],
        correct: [
          'Accept u/s 112; deemed member personally present with full rights',
          'Sec. 112(1)–(2)',
          'Under Sec. 112, a representative appointed by the President or Governor enjoys full member rights, including appointing a proxy.',
        ],
        distractors: [
          [
            'Require a corporate Board resolution under company common seal',
            'Sec. 112(1)',
            'Government representation u/s 112 does not require a corporate Board resolution.',
          ],
          [
            'Bar the government representative from participating in a poll',
            'Sec. 112(2)',
            'The representative may exercise every right including voting on poll and postal ballot.',
          ],
          [
            'Permit attendance as silent observer without any voting rights',
            'Sec. 112(2)',
            'Sec. 112 expressly grants full member rights to the appointed representative.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'm5-14-bm-standalone',
      prompt: 'Can a corporate representative validly appointed u/s 113 further appoint a proxy to attend the AGM in their place?',
      requiredCitations: ['Sec. 113(2)'],
      correct: [
        'Yes; rep exercises all rights including appointing a proxy',
        'Sec. 113(2)',
        'Sec. 113(2) expressly permits the authorised person to exercise the same powers as the body corporate, including the right to vote by proxy.',
      ],
      distractors: [
        [
          'No; delegated authority cannot ever be re-delegated under law',
          'Sec. 113(2)',
          'The statute itself creates an express right to vote by proxy or postal ballot.',
        ],
        [
          'Yes; only for extraordinary meetings, never for annual meetings',
          'Sec. 113(2)',
          'Sec. 113(2) applies uniformly to all general meetings and creditor meetings.',
        ],
        [
          'No; only government nominees u/s 112 enjoy proxy-appointment power',
          'Sec. 113(2)',
          'Both Sec. 112 and Sec. 113 grant the right to vote by proxy and postal ballot.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'cr1-debenture-meeting',
    code: 'CR1',
    title: 'Debenture Holders’ Meeting (Sec. 71 & Rule 18)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Debenture Trustee Requisition Memo (CR1)',
      content:
        'Checked SCD Rules 2014 Rule 18(4): Debenture Trustee must convene meeting on requisition of holders of ≥1/10th in value of outstanding debentures (or on default/interest-affecting event). Confirmed SCD Rules prescribe NO statutory quorum — Debenture Trust Deed governs.',
    },
    counterpartBriefing:
      'As the Board overseeing ₹2 Cr secured NCDs, review the CS memo and coordinate with the Debenture Trustee.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'cr1-bm-d1',
        prompt: 'The CS memo notes the Trust Deed is silent on quorum for a debenture holders’ meeting. Should the Board import Sec. 103’s 5-member quorum rule?',
        requiredCitations: ['Sec. 71', 'Rule 18(4) SCD Rules'],
        isHandoffCheck: true,
        correct: [
          'Do not auto-apply Sec. 103; follow Trust Deed / seek directions',
          'Rule 18 SCD Rules',
          'SCD Rules prescribe no fixed statutory quorum for debenture meetings; the Trust Deed governs (seek Trustee/court guidance if silent).',
        ],
        distractors: [
          [
            'Apply Sec. 103 public-company 5/15/30 slab automatically to NCDs',
            'Sec. 103(1)',
            'Sec. 103 applies strictly to general meetings of members, not debenture holders.',
          ],
          [
            'Proceed with any single debenture holder holding ₹1,000 face value',
            'Rule 18 SCD Rules',
            'Proceeding unilaterally without Trust Deed authority risks challenge to any modification.',
          ],
          [
            'Substitute the Board of Directors’ quorum rule under Sec. 174',
            'Sec. 174',
            'Sec. 174 governs Board meetings, not creditor or debenture-holder meetings.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'cr1-bm-d2',
        prompt: 'Holders representing 12% in value of outstanding NCDs submit a written requisition. What must the Board verify?',
        requiredCitations: ['Rule 18(4)(a) SCD Rules'],
        correct: [
          'Confirm Trustee convenes meeting; ≥1/10th value threshold is met',
          'Rule 18(4)(a)',
          'Under Rule 18(4), the Debenture Trustee must convene a meeting on requisition signed by holders of ≥1/10th in value.',
        ],
        distractors: [
          [
            'Reject requisition unless 1/10th in headcount also sign jointly',
            'Rule 18(4)(a)',
            'The Rule 18 requisition test is based on ≥1/10th in value of debentures outstanding, not headcount.',
          ],
          [
            'Ignore requisition because debenture holders have zero meeting rights',
            'Rule 18(4)',
            'Debenture holders enjoy statutory requisition rights via the Debenture Trustee.',
          ],
          [
            'Convert secured NCDs into equity shares to silence requisitionists',
            'Sec. 71',
            'Unilateral conversion violates Debenture Trust Deed covenants and Sec. 71.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'cr1-bm-standalone',
      prompt: 'Without a CS memo, can the company pay a lower coupon rate on existing NCDs simply by passing a Board resolution?',
      requiredCitations: ['Sec. 71(12)', 'Trust Deed'],
      correct: [
        'No; requires Trustee/debenture holders’ consent per Trust Deed terms',
        'Sec. 71 & Trust Deed',
        'Coupon and security modifications bind holders only when approved per the Trust Deed and Rule 18 protections.',
      ],
      distractors: [
        [
          'Yes; Board holds unfettered power to alter issued debt terms',
          'Sec. 71',
          'Debt contracts cannot be unilaterally varied by Board resolution.',
        ],
        [
          'Yes; if company files Form CHG-1 modification within 30 days',
          'Sec. 77',
          'CHG-1 records charge changes after valid agreement; it does not grant unilateral modification power.',
        ],
        [
          'Yes; during periods where company declares zero equity dividend',
          'Sec. 71',
          'Zero equity dividend does not reduce contracted debenture interest obligations.',
        ],
      ],
    }),
  },
  {
    scenarioId: 'cr2-sec230-creditors',
    code: 'CR2',
    title: 'Sec. 230 Creditors’ Meeting (CAA Rules)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board Scheme Approval & CAA-2 Compliance Memo (Sec. 230)',
      content:
        'Verified separate class meetings (secured vs unsecured creditors), Form CAA-2 notice + valuation/explanatory annexures, dual approval test (majority in number AND ≥3/4ths in value present and voting), and 90% affidavit waiver u/s 230(9) where applicable.',
    },
    counterpartBriefing:
      'As Chairperson/Board in an NCLT-ordered compromise or arrangement, rule on class approval tests and creditor objections.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'cr2-bm-d1',
        prompt: 'Creditors vote on a scheme: 8 of 10 voting creditors (representing 68% in value) vote FOR. Reviewing the CS memo, has the class passed?',
        requiredCitations: ['Sec. 230(6)'],
        isHandoffCheck: true,
        correct: [
          'Failed; passes majority-in-number but misses ≥3/4ths in value',
          'Sec. 230(6)',
          'Sec. 230(6) requires BOTH a majority in number AND three-fourths in value of creditors present and voting.',
        ],
        distractors: [
          [
            'Passed; 80% headcount alone satisfies statutory scheme sanction test',
            'Sec. 230(6)',
            'Headcount alone fails the cumulative 3/4ths-in-value requirement.',
          ],
          [
            'Passed; Tribunal automatically waives 7% gap below three-fourths',
            'Sec. 230(6)',
            'The dual statutory majority in Sec. 230(6) is mandatory before Tribunal sanction.',
          ],
          [
            'Passed if the largest creditor abstains from casting final ballot',
            'Sec. 230(6)',
            'Outcome is determined from creditors actually present and voting, not hypothetical abstentions.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'cr2-bm-d2',
        prompt: 'A creditor holding 6% of total outstanding debt objects to the scheme. How should the Board evaluate admissibility?',
        requiredCitations: ['Sec. 230(4) Proviso'],
        correct: [
          'Admit objection; 6% exceeds the ≥5% outstanding debt bar',
          'Sec. 230(4) Proviso',
          'Creditors holding ≥5% of total outstanding debt per latest audited financial statements may object to a scheme.',
        ],
        distractors: [
          [
            'Reject objection because threshold is 10% of total outstanding debt',
            'Sec. 230(4) Proviso',
            '10% applies to shareholding; for creditors, ≥5% of total outstanding debt grants objection standing.',
          ],
          [
            'Ignore objection unless backed by majority of secured bankers',
            'Sec. 230(4) Proviso',
            'Any creditor(s) holding ≥5% of total outstanding debt may object per audited FS.',
          ],
          [
            'Drop scheme immediately because single objection vetoes NCLT power',
            'Sec. 230(4)',
            'An admissible objection is heard by NCLT; it does not automatically veto the scheme.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'cr2-bm-standalone',
      prompt: 'Without the CS memo, can the company ask NCLT to dispense with calling a creditors’ meeting for a compromise?',
      requiredCitations: ['Sec. 230(9)'],
      correct: [
        'Yes, if creditors holding ≥90% value agree by affidavit',
        'Sec. 230(9)',
        'NCLT may dispense with calling a meeting if creditors/class having ≥90% value confirm by affidavit their agreement to the scheme.',
      ],
      distractors: [
        [
          'No; NCLT can never dispense with a creditor meeting',
          'Sec. 230(9)',
          'Sec. 230(9) explicitly permits dispensation upon 90%-value affidavit consent.',
        ],
        [
          'Yes, if creditors holding ≥51% value sign simple emails',
          'Sec. 230(9)',
          'The statutory threshold is 90% in value, verified by sworn affidavit.',
        ],
        [
          'Yes, if the Board submits an indemnity bond to RoC',
          'Sec. 230(9)',
          'Board indemnity cannot replace creditor consent under Sec. 230(9).',
        ],
      ],
    }),
  },
  {
    scenarioId: 'cr3-sec354-winding-up',
    code: 'CR3',
    title: 'Sec. 354 Winding Up Meeting (Rules 44–47)',
    direction: 'CM_PRIMARY',
    handoffArtifact: {
      type: 'note',
      title: 'CS → Board/Liquidator Winding Up Notice & Voting Memo (CR3)',
      content:
        'Checked Companies (Winding Up) Rules, 2020 (Rules 44–47): 14-day Rule 45 notice to creditors/contributories, Sec. 354 ascertainment of wishes via value of each creditor’s debt (and voting weight per share for contributories), and cross-links to Sec. 287(3)/292(3).',
    },
    counterpartBriefing:
      'Oversee governance records for a Sec. 354 creditors’ and contributories’ meeting, verifying Rule 45 notice and debt-value weighting.',
    counterpartDecisions: [
      makeDualRoleDecision({
        id: 'cr3-bm-d1',
        prompt: 'Ten small trade creditors (₹2 lakh each) oppose a resolution backed by one bank (₹5 Cr). Reviewing the CS memo, how are wishes weighed?',
        requiredCitations: ['Sec. 354(1)–(2)'],
        isHandoffCheck: true,
        correct: [
          'Have regard to value of each creditor’s admitted debt',
          'Sec. 354(2)',
          'In ascertaining wishes of creditors under Sec. 354, regard must be had to the value of each creditor’s debt.',
        ],
        distractors: [
          [
            'Count strictly one vote per creditor ignoring debt size',
            'Sec. 354(2)',
            'Sec. 354(2) explicitly instructs Tribunal/chair to have regard to debt value, not equal headcount.',
          ],
          [
            'Give double weight to unsecured trade creditors over secured banks',
            'Sec. 354(2)',
            'No statutory double-weight exists for small unsecured trade creditors.',
          ],
          [
            'Let company promoters break any deadlock using casting vote',
            'Sec. 354(1)',
            'Promoters do not hold a casting vote in a Tribunal-supervised winding up meeting.',
          ],
        ],
      }),
      makeDualRoleDecision({
        id: 'cr3-bm-d2',
        prompt: 'Which advance notice period must accompany a meeting of creditors/contributories under Rule 45 of the Winding Up Rules, 2020?',
        requiredCitations: ['Rule 45, Winding Up Rules 2020'],
        correct: [
          '14 days’ prior notice to each creditor and contributory',
          'Rule 45 (2020)',
          'Rule 45 specifies giving not less than 14 days’ notice of the meeting to creditors/contributories.',
        ],
        distractors: [
          [
            '7 days’ prior notice mirroring ordinary Board meeting notices',
            'Rule 45 (2020)',
            '7 days is the Board meeting rule u/s 173(3), not Rule 45 winding up meetings.',
          ],
          [
            '48 hours’ notice posted exclusively on company website banner',
            'Rule 45 (2020)',
            '48 hours is far short of the 14-day Rule 45 notice requirement.',
          ],
          [
            '45 days’ notice published solely inside foreign financial journals',
            'Rule 45 (2020)',
            'Rule 45 mandates 14 days’ notice, not 45 days in foreign journals.',
          ],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'cr3-bm-standalone',
      prompt: 'Without the CS memo, how are the wishes of contributories weighed when ascertaining their views in a Sec. 354 winding up meeting?',
      requiredCitations: ['Sec. 354(2)'],
      correct: [
        'Regard is had to number of votes conferred per AOA/Act',
        'Sec. 354(2)',
        'For contributories, Sec. 354(2) looks to the number of votes which may be cast by each contributory.',
      ],
      distractors: [
        [
          'Equal headcount regardless of shareholding size or share class',
          'Sec. 354(2)',
          'Sec. 354(2) tracks voting weight conferred on each contributory, not bare headcount.',
        ],
        [
          'Proportionate to years each contributory has been employed locally',
          'Sec. 354(2)',
          'Tenure of employment does not determine contributory voting weight.',
        ],
        [
          'Contributories are excluded completely from expressing views u/s 354',
          'Sec. 354(1)',
          'Sec. 354 expressly covers meetings of both creditors and contributories.',
        ],
      ],
    }),
  },
];
