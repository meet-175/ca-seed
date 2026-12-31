import { makePublicDecision, makePublicModule } from './pcModuleHelper';
import type { PublicSectionModule } from './types';

export const PUBLIC_PC4_MODULES: PublicSectionModule[] = [
  // PC-4.1 — Sec 92 — Annual Return (MGT-7) & PCS Certification (MGT-8)
  makePublicModule({
    id: 'pc-4.1',
    chapter: 'VII',
    section: 'Sec 92',
    title: 'Annual Return (MGT-7) & PCS Certification (MGT-8)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec92'],
    briefing:
      'Vindhya Tech Limited (listed, paid-up ₹8 Cr, turnover ₹220 Cr) closed its AGM and must file its Annual Return. Determine which form applies, PCS certification (MGT-8), and the exact filing deadline.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-4.1-cm-d1',
        prompt: 'Does Vindhya require Form MGT-8 certification from a Practising Company Secretary (PCS)?',
        caseContext: 'Sec. 92(2) & Rule 11(2) M&A Rules',
        requiredCitations: ['Sec. 92(2)', 'Rule 11(2) M&A'],
        correct: ['Yes, listed status AND turnover ≥ ₹50 Cr both trigger MGT-8.', 'Sec. 92(2) · R.11(2)', 'Correct. MGT-8 certification by a PCS is mandatory for EVERY listed company, and for any company with paid-up capital ≥ ₹10 Cr OR turnover ≥ ₹50 Cr.'],
        distractors: [
          ['No, because paid-up capital is ₹8 Cr (below the ₹10 Cr floor).', 'Rule 11(2)', 'Listed status alone (and turnover ≥ ₹50 Cr) triggers MGT-8.'],
          ['No, MGT-8 applies exclusively to OPC and small private companies.', 'Rule 11(2)', 'OPC/small companies use MGT-7A and are exempt from MGT-8.'],
          ['Only if equity shareholders exceed 5,000 members on record date.', 'Rule 11(2)', 'No 5,000-member floor exists for MGT-8 applicability.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.1-cm-d2',
        prompt: 'When must Form MGT-7 be filed with the Registrar under Sec. 92(4)?',
        caseContext: '60-day deadline post-AGM',
        requiredCitations: ['Sec. 92(4)', 'MGT-7'],
        correct: ['Within 60 days from date of AGM (or due date if AGM not held).', 'Sec. 92(4)', 'Correct. File MGT-7 within 60 days from the date on which the AGM is held — or, where no AGM is held, within 60 days from the date it should have been held (with reasons).'],
        distractors: [
          ['Within 30 days from date of AGM alongside financial statements.', 'Sec. 137', '30 days is for AOC-4 financial statements; MGT-7 allows 60 days.'],
          ['Within 90 days from close of financial year regardless of AGM date.', 'Sec. 92(4)', 'MGT-7 runs 60 days from AGM date (unlike FC-4 / LLP Form 11).'],
          ['On or before 30 May every year matching LLP Form 11 rules.', 'LLP Act Sec. 35', '30 May is LLP Form 11, not company Form MGT-7.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'Annual Return & MGT-8 Filing Brief — Sec. 92',
      content:
        'Vindhya Tech Limited (listed, paid-up ₹8 Cr, turnover ₹220 Cr): (1) File Form MGT-7 (NOT MGT-7A — Vindhya is listed & public, not small); (2) Deadline: 60 days from AGM date; (3) Signatories: 1 Director + CS (or PCS if no CS); (4) Attach Form MGT-8 certification from PCS (triggered by listed status + turnover ≥ ₹50 Cr); (5) Place Annual Return on company website & disclose web-link in Board’s Report (Sec. 92(3) post-2017 amendment).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-4.1-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 92 Brief. Are MGT-7, MGT-8, and website link accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 92(1)–(4)'],
        isHandoffCheck: true,
        correct: ['Confirm: MGT-7 in 60d, MGT-8 PCS cert, web-link in Board Report.', 'Sec. 92', 'Correct. Post-2017 rules replace attaching full MGT-9 extract with placing MGT-7 on the website and putting the link in the Board’s Report.'],
        distractors: [
          ['Switch filing to Form MGT-7A since paid-up capital is only ₹8 Cr.', 'Rule 11(1)', 'MGT-7A is solely for OPCs and small private companies (never listed/public).'],
          ['Drop MGT-8 PCS certificate and substitute an auditor letter.', 'Sec. 92(2)', 'Only a Practising Company Secretary (PCS) can certify Form MGT-8.'],
          ['Delay filing to 90 days post-AGM with zero additional late fee.', 'Sec. 92(4)', 'Late filing beyond 60 days triggers ₹100/day fee without ceiling.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.1-bm-d2',
        prompt: 'Under Sec. 92(3) (post-2017 amendment), how must the Annual Return be shared with the Board’s Report?',
        caseContext: 'Omission of mandatory MGT-9 extract',
        requiredCitations: ['Sec. 92(3)', 'Sec. 134(3)(a)'],
        correct: ['Host copy on company website and state web-link in Board’s Report.', 'Sec. 92(3) · 134(3)(a)', 'Correct. Every company must place a copy of the annual return on its website (if any) and disclose the exact web-link inside the Board’s Report.'],
        distractors: [
          ['Print and courier full 200-page shareholder list to every citizen.', 'Sec. 92(3)', 'Only website placement and web-link disclosure are required.'],
          ['Keep Annual Return confidential strictly inside the CS locked cabinet.', 'Sec. 92(3)', 'Sec. 92(3) requires public website disclosure where a website exists.'],
          ['Publish entire MGT-7 verbatim in two national daily newspapers.', 'Sec. 92(3)', 'Newspaper publication is not required for Annual Returns.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-4.1-bm-standalone-d1',
      prompt: 'Standalone Board Review — Who signs MGT-7 for a listed public company with a whole-time CS?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 92(1)'],
      correct: ['One director AND the whole-time Company Secretary (plus MGT-8).', 'Sec. 92(1)', 'Correct. MGT-7 is signed by a director and the Company Secretary (or by a PCS where there is no CS).'],
      distractors: [
        ['Only the statutory auditor and chief internal audit head.', 'Sec. 92(1)', 'Statutory auditors do not sign Form MGT-7.'],
        ['Any single non-executive shareholder holding 10% equity stake.', 'Sec. 92(1)', 'Shareholders do not sign the company’s Annual Return.'],
        ['One independent director alone without any CS or PCS signature.', 'Sec. 92(1)', 'CS (or PCS) countersignature is mandatory alongside a director.'],
      ],
    }),
    verifyFlags: ['Sec 92', 'MGT-7', 'MGT-8'],
  }),

  // PC-4.2 — Sec 100 — EGM & Requisition
  makePublicModule({
    id: 'pc-4.2',
    chapter: 'VII',
    section: 'Sec 100',
    title: 'Extraordinary General Meeting & Requisition',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec100'],
    briefing:
      'A group of institutional shareholders holding 12% of Vindhya Tech Limited’s paid-up voting equity submitted a valid written requisition demanding an EGM to discuss director reconstitution.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-4.2-cm-d1',
        prompt: 'Does a 12% voting-capital shareholding meet the Sec. 100(2) requisition threshold?',
        caseContext: '1/10th paid-up voting capital threshold',
        requiredCitations: ['Sec. 100(2)(a)'],
        correct: ['Yes, exceeds the statutory 1/10th (10%) paid-up voting capital bar.', 'Sec. 100(2)(a)', 'Correct. For a company having share capital, members holding at least 1/10th (10%) of paid-up share capital carrying voting rights on the date of receipt can requisition an EGM.'],
        distractors: [
          ['No, requisition requires at least 25% of total authorised capital.', 'Sec. 100(2)(a)', 'Threshold is 10% of paid-up voting capital, not 25% authorised.'],
          ['No, requisition requires majority 51% support of all 1,450 members.', 'Sec. 100(2)(a)', 'Only 1/10th (10%) of paid-up voting capital is required.'],
          ['No, listed companies are exempt from shareholder-requisitioned EGMs.', 'Sec. 100(2)', 'Sec. 100 applies to both listed and unlisted companies.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.2-cm-d2',
        prompt: 'What are the exact 21-day, 45-day, and 3-month timelines after receiving a valid requisition?',
        caseContext: 'Sec. 100(4) Board action vs requisitionist EGM',
        requiredCitations: ['Sec. 100(4)'],
        correct: ['Board acts in 21d to hold within 45d; else holders hold in 3m.', 'Sec. 100(4)', 'Correct. Board must proceed within 21 days of valid requisition to call the EGM to be held within 45 days of receipt; failing which, requisitionists may call and hold it within 3 months of requisition date.'],
        distractors: [
          ['Board acts in 14d to hold within 30d; else holders hold in 6m.', 'Sec. 100(4)', 'Exact statutory periods are 21 days, 45 days, and 3 months.'],
          ['Board acts in 30d to hold within 90d; else holders approach NCLT.', 'Sec. 100(4)', 'Requisitionists hold the EGM themselves within 3 months — no NCLT needed.'],
          ['Board may defer the requisition freely until the next annual AGM.', 'Sec. 100(4)', 'Ignoring a valid requisition empowers requisitionists to call the EGM.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Requisitioned EGM Timeline — Sec. 100',
      content:
        'Valid requisition (12% voting equity ≥ 10% threshold): (1) Confirm signed by requisitionists and specifies matters; (2) Board must proceed to call EGM within 21 days of receipt; (3) EGM must be held within 45 days of receipt; (4) If Board fails, requisitionists may convene EGM within 3 months of requisition date (at company’s registered office or same city — Rule 17(2)); (5) Reasonable expenses reimbursed by company and recovered from defaulting directors (Sec. 100(6)).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-4.2-bm-d1',
        prompt: 'Handoff Check — Review the CM’s EGM Timeline. Are 21d / 45d / 3m windows and reimbursement accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 100(4)–(6)'],
        isHandoffCheck: true,
        correct: ['Confirm: 21d call, 45d hold, 3m fallback, director cost recovery.', 'Sec. 100(4)–(6)', 'Correct. If requisitionists incur reasonable expenses due to Board inaction, the company reimburses them and deducts the amount from remuneration payable to defaulting directors.'],
        distractors: [
          ['Reject: requisitionists must bear 100% of EGM expenses permanently.', 'Sec. 100(6)', 'Company reimburses requisitionists and recovers from defaulting directors.'],
          ['Amend: Board gets 60 days to decide whether to call the EGM.', 'Sec. 100(4)', 'Board has only 21 days to proceed and 45 days to hold the EGM.'],
          ['Cancel requisition because institutional holders used demat shares.', 'Sec. 100(2)', 'Demat voting equity counts fully towards the 10% threshold.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.2-bm-d2',
        prompt: 'Where may an EGM called by the Board of an Indian company be held (post-2017 amendment)?',
        caseContext: 'Sec. 100(1) proviso — EGM location rule',
        requiredCitations: ['Sec. 100(1) proviso'],
        correct: ['Anywhere in India (for Indian companies; WOS of foreign co abroad).', 'Sec. 100(1) proviso', 'Correct. A Board-called EGM may be held at any place in India (whereas an EGM of a wholly-owned subsidiary of a company incorporated outside India may even be held outside India).'],
        distractors: [
          ['Strictly inside the registered office room during business hours.', 'Sec. 96(2)', 'That registered-office/city rule governs AGMs, not Board-called EGMs.'],
          ['Abroad in Singapore freely for all listed Indian public companies.', 'Sec. 100(1) proviso', 'Only WOS of foreign companies may hold EGMs outside India.'],
          ['Only at the nearest stock exchange auditorium in the home state.', 'Sec. 100(1)', 'Any place in India is permitted for Board-called EGMs.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-4.2-bm-standalone-d1',
      prompt: 'Standalone Board Review — Who reimburses requisitionists’ expenses if the Board fails to call a valid EGM?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 100(6)'],
      correct: ['Company pays them, then recovers from defaulting directors’ fees.', 'Sec. 100(6)', 'Correct. Sec. 100(6) mandates company reimbursement of reasonable expenses, recovered by retaining sums from any fees/remuneration due to directors who were in default.'],
      distractors: [
        ['Requisitionists bear all costs with zero recourse against directors.', 'Sec. 100(6)', 'Company must reimburse reasonable expenses and recover from defaulting directors.'],
        ['Registrar of Companies reimburses them out of MCA filing fees.', 'Sec. 100(6)', 'MCA never reimburses private EGM expenses.'],
        ['Statutory auditors share half the meeting costs personally.', 'Sec. 100(6)', 'Auditors have no liability for Board failure to call an EGM.'],
      ],
    }),
    verifyFlags: ['Sec 100'],
  }),

  // PC-4.3 — Sec 101–103 — Notice, Explanatory Statement & Public Quorum (5/15/30)
  makePublicModule({
    id: 'pc-4.3',
    chapter: 'VII',
    section: 'Sec 101–103',
    title: 'Notice, Explanatory Statement & Public Quorum (5/15/30)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec101-103'],
    briefing:
      'Vindhya Tech Limited (1,450 members!) is sending AGM notice covering both ordinary and special business. Confirm clear-day notice, explanatory statement, and the exact public-company quorum.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-4.3-cm-d1',
        prompt: 'With 1,450 members on the date of meeting, what is Vindhya’s statutory AGM quorum u/s 103?',
        caseContext: 'Public-company tiered quorum (5 / 15 / 30)',
        requiredCitations: ['Sec. 103(1)(a)'],
        correct: ['15 members personally present (range: 1,001 to 5,000 members).', 'Sec. 103(1)(a)', 'Correct. Public-company quorum (unless Articles set higher): ≤1,000 members → 5; 1,001–5,000 → 15; >5,000 → 30 members personally present (proxies excluded!).'],
        distractors: [
          ['5 members personally present (sufficient for every public firm).', 'Sec. 103(1)(a)', '5 applies only when total members are ≤1,000.'],
          ['30 members personally present (applies whenever members > 1,000).', 'Sec. 103(1)(a)', '30 applies only when total members exceed 5,000.'],
          ['2 members personally present plus 13 valid proxy forms (MGT-11).', 'Sec. 103(1)', 'Proxies are excluded from counting quorum; 15 must be personally present.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.3-cm-d2',
        prompt: 'What notice period applies to the AGM, and when is a Sec. 102 explanatory statement mandatory?',
        caseContext: '21 clear days + 95% shorter-notice consent',
        requiredCitations: ['Sec. 101(1)', 'Sec. 102(1)'],
        correct: ['21 clear days notice; Sec. 102 statement for all special business.', 'Sec. 101–102', 'Correct. Dispatch notice giving 21 clear days (excluding dispatch & meeting days; shorter notice needs 95% consent for AGM). Attach Sec. 102 explanatory statement for every item of special business (at EGM, ALL business is special).'],
        distractors: [
          ['7 clear days notice; explanatory statement needed only for dividends.', 'Sec. 101–102', '7 days is Board meeting notice; dividend is ordinary business (no Sec. 102).'],
          ['14 clear days notice; explanatory statement applies only to AGMs.', 'Sec. 101–102', 'Notice is 21 clear days, and ALL EGM items require Sec. 102 statement.'],
          ['21 inclusive days notice; explanatory statement strictly optional.', 'Sec. 101–102', 'Notice must be 21 CLEAR days and Sec. 102 statement is mandatory.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'AGM Notice & Quorum Control Sheet — Sec. 101–103',
      content:
        'Vindhya Tech Limited (1,450 members): (1) Quorum = 15 members PERSONALLY PRESENT (proxies excluded; body corporate rep u/s 113 counts); (2) If quorum absent after 30 minutes: meeting adjourns to next week same day/time/place (if adjourned meeting also lacks quorum in 30 mins, members present = quorum); (3) 21 clear days notice (shorter AGM notice needs ≥95% voting-power consent); (4) Mandatory Sec. 102 explanatory statement for every special-business item.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-4.3-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Control Sheet. Are 15-member quorum and 21 clear days verified?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 101–103'],
        isHandoffCheck: true,
        correct: ['Confirm: 15 personal quorum (proxies excluded), 21 clear days.', 'Sec. 101–103', 'Correct. With 1,450 members (between 1,001 and 5,000), 15 members personally present form the quorum, and 21 clear days notice is required.'],
        distractors: [
          ['Count 10 valid proxy forms toward the 15-member AGM quorum.', 'Sec. 103(1)', 'Proxies cannot be counted in statutory quorum.'],
          ['Call the AGM on 14 clear days notice with 51% member consent.', 'Sec. 101(1)', 'Shorter AGM notice requires consent of at least 95% of voting members.'],
          ['Cancel the AGM permanently if quorum is absent for 10 minutes.', 'Sec. 103(2)', 'Wait 30 minutes; then adjourn to next week (not permanently cancel).'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.3-bm-d2',
        prompt: 'Which four AGM items are classified as "Ordinary Business" (needing no Sec. 102 statement)?',
        caseContext: 'Sec. 102(2)(a) ADAR list',
        requiredCitations: ['Sec. 102(2)(a)'],
        correct: ['Accounts, Dividend, Directors retiring by rotation, Auditor appointment.', 'Sec. 102(2)(a)', 'Correct. Only the 4 ADAR items at an AGM are ordinary business: (A) Accounts/Board/Auditor reports, (D) Dividend declaration, (A) Appointment of directors replacing retiring ones, (R) Appointment/remuneration of Auditors.'],
        distractors: [
          ['Buy-back approval, ESOP pool, name change, and director removal.', 'Sec. 102(2)', 'All four of those are special business requiring Sec. 102 statement.'],
          ['Related party contracts, loans u/s 186, and AOA clause alterations.', 'Sec. 102(2)', 'Every non-ADAR item is special business.'],
          ['Every single item placed before an EGM held mid-financial year.', 'Sec. 102(2)(b)', 'ALL business transacted at an EGM is deemed special business.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-4.3-bm-standalone-d1',
      prompt: 'Standalone Board Review — What happens if quorum is absent within 30 minutes at a Board-called AGM?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 103(2)–(3)'],
      correct: ['Adjourns to same day, time & place next week (3 days notice if changed).', 'Sec. 103(2)–(3)', 'Correct. Meeting stands adjourned to same day next week at same time/place; at adjourned meeting, if quorum is still absent after 30 minutes, members present constitute the quorum (note: requisitioned EGM stands cancelled instead!).'],
      distractors: [
        ['Meeting stands permanently cancelled and dividend lapses automatically.', 'Sec. 103(2)', 'Only requisitioned EGMs stand cancelled; AGMs adjourn to next week.'],
        ['Board passes all ordinary and special resolutions unilaterally.', 'Sec. 103(2)', 'Directors cannot pass shareholder resolutions without quorum.'],
        ['Meeting proceeds immediately with whichever 1 member arrived first.', 'Sec. 103(2)', 'Only at the adjourned meeting do members present form quorum.'],
      ],
    }),
    verifyFlags: ['Sec 101', 'Sec 102', 'Sec 103'],
  }),

  // PC-4.4 — Sec 108 — Mandatory Remote E-Voting
  makePublicModule({
    id: 'pc-4.4',
    chapter: 'VII',
    section: 'Sec 108',
    title: 'Mandatory Remote E-Voting (Listed / 1,000+ Members)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec108'],
    briefing:
      'Because Vindhya Tech Limited is listed AND has 1,450 members, Rule 20 remote e-voting applies to its upcoming general meeting. Verify voting duration, cut-off date, and scrutiniser report.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-4.4-cm-d1',
        prompt: 'Which companies must provide remote e-voting under Sec. 108 & Rule 20?',
        caseContext: 'Listed OR ≥ 1,000 members threshold',
        requiredCitations: ['Sec. 108', 'Rule 20(2) M&A'],
        correct: ['Every company with equity listed OR having ≥ 1,000 members.', 'Rule 20(2) M&A', 'Correct. Vindhya triggers BOTH tests (listed equity AND 1,450 members ≥ 1,000). Exceptions exist for certain SME/IGP platforms under Rule 20(2) proviso.'],
        distractors: [
          ['Only companies with paid-up capital exceeding ₹500 crore strictly.', 'Rule 20(2)', 'Trigger is listed equity OR ≥1,000 members, not ₹500 Cr capital.'],
          ['Only companies having more than 5,000 shareholders on record date.', 'Rule 20(2)', 'The statutory member floor is 1,000, not 5,000.'],
          ['Optional for every public company unless demanded by 51% holders.', 'Rule 20(2)', 'Remote e-voting is mandatory, not optional.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.4-cm-d2',
        prompt: 'For how long must remote e-voting stay open, and when must it close?',
        caseContext: 'Rule 20(4)(vi) — 3 days, 5:00 PM prior day',
        requiredCitations: ['Rule 20(4)(vi) M&A'],
        correct: ['Open ≥ 3 days; closes at 5:00 PM on the day preceding the GM.', 'Rule 20(4)(vi)', 'Correct. Remote e-voting remains open for not less than 3 days and closes at 5:00 PM on the date preceding the date of the general meeting (cut-off date ≤ 7 days prior to GM).'],
        distractors: [
          ['Open ≥ 1 day; closes at midnight after the AGM has ended.', 'Rule 20(4)(vi)', 'Must stay open ≥3 days and close 5:00 PM the day BEFORE the GM.'],
          ['Open exactly 30 days; closes 7 days before the general meeting.', 'Rule 20(4)(vi)', '30 days is postal ballot window; remote e-voting is ≥3 days closing 5 PM prior day.'],
          ['Open 12 hours on AGM morning only for institutional funds.', 'Rule 20(4)(vi)', 'Must open ≥3 days for all eligible shareholders.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Remote E-Voting Operations Checklist — Sec. 108 / Rule 20',
      content:
        'Vindhya Tech Limited (listed, 1,450 members): (1) Appoint agency (NSDL/CDSL/KFin) & independent scrutiniser (CA/CS/CMA/Advocate, not in employment); (2) Set cut-off date ≤ 7 days before GM; (3) Publish newspaper ad ≥ 21 days before GM (English + vernacular); (4) Keep remote e-voting open ≥ 3 days, closing 5:00 PM day prior; (5) Members voting remotely may attend GM but CANNOT vote again; (6) Scrutiniser submits consolidated report within 3 days of GM conclusion.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-4.4-bm-d1',
        prompt: 'Handoff Check — Review the CM’s E-Voting Checklist. Are 3-day window and no-double-voting rule right?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 108', 'Rule 20(4)'],
        isHandoffCheck: true,
        correct: ['Confirm: ≥3 days closing 5 PM prior; remote voters may attend only.', 'Rule 20(4)', 'Correct. Remote e-voters may still participate in the GM physically/VC, but cannot cast their vote a second time at the meeting.'],
        distractors: [
          ['Allow shareholders who voted remotely to change votes at the AGM.', 'Rule 20(4)(xii)', 'Votes cast remotely cannot be changed or re-cast at the meeting.'],
          ['Appoint the company’s full-time CFO as the independent scrutiniser.', 'Rule 20(4)(ix)', 'Employees cannot serve as the independent scrutiniser.'],
          ['Skip newspaper advertisements since emails reached all 1,450 holders.', 'Rule 20(4)(v)', 'English + vernacular newspaper advertisement ≥21 days prior is mandatory.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.4-bm-d2',
        prompt: 'Who is eligible to be appointed as scrutiniser under Rule 20(4)(ix)?',
        caseContext: 'Independence requirement for scrutiniser',
        requiredCitations: ['Rule 20(4)(ix) M&A'],
        correct: ['Practising CA, CS, CMA, or Advocate not employed by the company.', 'Rule 20(4)(ix)', 'Correct. One or more independent scrutinisers (CA/CS/CMA/Advocate, or other reputable person not in company employment) must unblock votes in the presence of 2 non-employee witnesses.'],
        distractors: [
          ['Company’s own whole-time Company Secretary or Finance Manager.', 'Rule 20(4)(ix)', 'Persons in employment of the company are disqualified.'],
          ['Any promoter-director holding at least 5% voting equity shares.', 'Rule 20(4)(ix)', 'Promoter-directors cannot act as independent scrutiniser.'],
          ['Only a sitting Registrar of Companies officer deputed by MCA.', 'Rule 20(4)(ix)', 'MCA does not depute ROC officers as e-voting scrutinisers.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-4.4-bm-standalone-d1',
      prompt: 'Standalone Board Review — What is the maximum gap between the cut-off date and the general meeting?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 20(2) M&A'],
      correct: ['Not earlier than 7 days before the date of the general meeting.', 'Rule 20(2) M&A', 'Correct. Rule 20 defines cut-off date as a date not earlier than 7 days before the date of general meeting for determining voting eligibility.'],
      distractors: [
        ['Not earlier than 45 days before the date of the general meeting.', 'Rule 20(2)', 'Maximum gap is 7 days, not 45 days.'],
        ['Fixed strictly at 30 days prior to the notice dispatch date.', 'Rule 20(2)', 'Cut-off date is within 7 days prior to the meeting date itself.'],
        ['On the exact morning of 31 March preceding every annual meeting.', 'Rule 20(2)', 'Cut-off date floats relative to each GM (≤7 days prior).'],
      ],
    }),
    verifyFlags: ['Sec 108', 'Rule 20 M&A'],
  }),

  // PC-4.5 — Sec 110 — Postal Ballot
  makePublicModule({
    id: 'pc-4.5',
    chapter: 'VII',
    section: 'Sec 110',
    title: 'Postal Ballot Business & Public Company Rules',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec110'],
    briefing:
      'Vindhya Tech Limited (1,450 members, e-voting enabled) plans to alter its MOA objects clause and shift its registered office outside city limits. Check postal ballot mandates and the Sec. 110(1) e-voting proviso.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-4.5-cm-d1',
        prompt: 'Which items normally require Postal Ballot under Rule 22(16) — and how does e-voting change it?',
        caseContext: 'Sec. 110(1) proviso (post-2017 amendment)',
        requiredCitations: ['Sec. 110(1) proviso', 'Rule 22(16)'],
        correct: ['10 items (objects/buyback/office shift); GM ok if e-voting given.', 'Sec. 110(1) proviso', 'Correct. Rule 22(16) lists 10 mandatory items (objects change, AOA alteration, registered office shift outside city, buy-back, etc.); post-2017 proviso lets Sec. 108 e-voting companies transact them at a GM instead!'],
        distractors: [
          ['Ordinary AGM business (accounts & dividend) require postal ballot.', 'Sec. 110(1)(a)', 'Ordinary business and items giving directors/auditors a right to be heard are EXCLUDED from postal ballot.'],
          ['Zero flexibility — e-voting companies can never hold GM on those 10.', 'Sec. 110(1) proviso', 'The 2017 proviso explicitly permits transacting them at a GM with e-voting.'],
          ['Only OPC and companies with ≤200 members use Rule 22 postal ballot.', 'Rule 22(16)', 'OPCs and companies with ≤200 members are EXEMPT from postal ballot.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.5-cm-d2',
        prompt: 'If Vindhya conducts a standalone postal ballot, how many days do members get to return votes?',
        caseContext: 'Rule 22(3) — 30-day dispatch/return window',
        requiredCitations: ['Rule 22(3) M&A'],
        correct: ['30 days from date of dispatch of notice (valid assent/dissent).', 'Rule 22(3) M&A', 'Correct. Members must communicate assent or dissent within 30 days from the date of dispatch of the notice; resolutions are deemed passed on the last date specified for receipt.'],
        distractors: [
          ['3 days from dispatch closing at 5:00 PM on day four strictly.', 'Rule 20', '3 days is remote e-voting window; postal ballot allows 30 days.'],
          ['90 days from dispatch matching NCLT capital reduction notices.', 'Sec. 66', 'Postal ballot window is 30 days, not 90 days.'],
          ['15 days from dispatch with late ballots counted for 7 extra days.', 'Rule 22', 'Window is strictly 30 days; late replies are treated as unreceived.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Postal Ballot & E-Voting Proviso Note — Sec. 110',
      content:
        'Vindhya Tech Limited (1,450 members, Sec. 108 e-voting enabled): (1) MOA objects alteration & registered office shift outside city appear in Rule 22(16)’s 10 mandatory postal-ballot items; (2) HOWEVER, because Vindhya must provide electronic voting u/s 108, the Sec. 110(1) proviso lets it transact those items at a GM with e-voting instead of a separate postal ballot; (3) If running standalone postal ballot: 30-day response window + scrutiniser report within 7 days of last receipt date.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-4.5-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 110 Note. Is the e-voting proviso applied accurately?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 110(1) proviso'],
        isHandoffCheck: true,
        correct: ['Confirm: e-voting GM allowed u/s 110(1) proviso; 30d if postal.', 'Sec. 110(1) proviso', 'Correct. Both options (GM with e-voting OR standalone 30-day postal ballot) are legally sound for Vindhya.'],
        distractors: [
          ['Include appointment of statutory auditor in the postal ballot notice.', 'Sec. 110(1)(a)', 'Ordinary business (auditor appointment) cannot be put to postal ballot.'],
          ['Reject GM route completely; postal ballot has zero e-voting proviso.', 'Sec. 110(1) proviso', 'The 2017 Companies Amendment Act inserted the exact e-voting proviso.'],
          ['Require only 7-day return window for physical postal ballot cards.', 'Rule 22(3)', 'Rule 22(3) prescribes a full 30-day return window.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.5-bm-d2',
        prompt: 'Which two categories are strictly excluded from being transacted via postal ballot?',
        caseContext: 'Sec. 110(1)(a) statutory exclusions',
        requiredCitations: ['Sec. 110(1)(a)'],
        correct: ['Ordinary business and items giving directors/auditors right to be heard.', 'Sec. 110(1)(a)', 'Correct. Sec. 110(1)(a) bars postal ballot for ordinary business and any business where directors or auditors have a right to be heard at the meeting (e.g., removal of auditor/director).'],
        distractors: [
          ['Alteration of MOA objects clause and buy-back of equity shares.', 'Rule 22(16)', 'Both of these are classic postal ballot items under Rule 22(16).'],
          ['Issue of shares with differential voting rights and office shift.', 'Rule 22(16)', 'Both appear on the Rule 22(16) postal ballot list.'],
          ['Change in place of registered office outside city/town/village.', 'Rule 22(16)', 'Office shift outside local limits is explicitly a postal ballot item.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-4.5-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which companies are exempt from mandatory Rule 22 postal ballot?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 22(16) proviso'],
      correct: ['One Person Companies and companies having up to 200 members.', 'Rule 22(16) proviso', 'Correct. OPCs and all other companies having members up to 200 are exempt from mandatory postal ballot requirements.'],
      distractors: [
        ['Listed companies having more than 1,000 equity shareholders.', 'Rule 22(16)', 'Listed companies are covered (with GM+e-voting option u/s 110 proviso).'],
        ['Every public company incorporated after 01 April 2014.', 'Rule 22(16)', 'Incorporation date grants no exemption from postal ballot.'],
        ['Only companies declaring dividends above 10% every fiscal year.', 'Rule 22(16)', 'Dividend rate does not exempt postal ballot items.'],
      ],
    }),
    verifyFlags: ['Sec 110', 'Rule 22 M&A'],
  }),

  // PC-4.6 — Sec 118 & 121 — Minutes & Report on AGM (MGT-15)
  makePublicModule({
    id: 'pc-4.6',
    chapter: 'VII',
    section: 'Sec 118 & 121',
    title: 'General Meeting Minutes & Report on AGM (MGT-15)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec118', 'pub-sec121'],
    briefing:
      'Vindhya Tech Limited just concluded its AGM on 25-09-2029. Finalise the statutory minutes book deadline, Chairman signing authority, and listed-company Form MGT-15 filing.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-4.6-cm-d1',
        prompt: 'Within how many days must GM minutes be entered in the minute book and signed?',
        caseContext: 'Sec. 118(1) & Rule 25 M&A Rules',
        requiredCitations: ['Sec. 118(1)', 'Rule 25 M&A'],
        correct: ['Within 30 days of conclusion of meeting (or postal ballot date).', 'Sec. 118(1)', 'Correct. Prepare, enter consecutively numbered pages, and sign GM minutes within 30 days of conclusion of the meeting (signed on each page and dated on last page by Chairman of same meeting, or director authorised by Board if incapacitated).'],
        distractors: [
          ['Within 60 days of conclusion of meeting alongside Form MGT-7.', 'Sec. 118(1)', 'Minutes deadline is 30 days, not 60 days.'],
          ['Within 15 days only for Board meetings; 90 days for AGMs.', 'Sec. 118(1)', 'Both Board and General Meeting minutes must be entered within 30 days.'],
          ['Within 7 days of meeting signed strictly by the Company Secretary.', 'Sec. 118(1)', 'CS cannot sign in place of the Chairman; window is 30 days.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.6-cm-d2',
        prompt: 'Which listed-company filing u/s 121 is due within 30 days of the AGM concluding?',
        caseContext: 'Form MGT-15 — Report on AGM',
        requiredCitations: ['Sec. 121(1)–(2)', 'MGT-15'],
        correct: ['Form MGT-15 (Report on AGM) signed & filed within 30 days.', 'Sec. 121 · MGT-15', 'Correct. EVERY listed public company must prepare a Report on each AGM confirming convening, holding, and conducting as per Act/Rules, and file it in Form MGT-15 within 30 days of conclusion.'],
        distractors: [
          ['Form MGT-14 only; listed companies never file Form MGT-15.', 'Sec. 121', 'MGT-15 is strictly mandatory for every listed public company.'],
          ['Form MGT-11 (proxy register) filed within 60 days of AGM.', 'MGT-11', 'MGT-11 is a proxy form kept internally, not an ROC filing.'],
          ['Form AOC-1 summarising shareholder questions asked during AGM.', 'AOC-1', 'AOC-1 is for subsidiaries/associates/JVs, not AGM reporting.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'AGM Post-Meeting Compliance Pack — Sec. 118 & 121',
      content:
        'AGM concluded 25-09-2029 → Deadlines: (1) Minutes entered & signed by Chairman by 25-10-2029 (30 days, Sec. 118; preserve permanently, Sec. 118(10) SS-2); (2) File Form MGT-15 Report on AGM (mandatory for listed Vindhya Tech Limited) by 25-10-2029 (30 days, Sec. 121; signed by Chairman or 2 directors incl. MD + CS); (3) File AOC-4 by 25-10-2029 (30d); (4) File MGT-7 + MGT-8 by 24-11-2029 (60d).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-4.6-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Post-AGM Pack. Are all 30-day and 60-day deadlines accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 118', 'Sec. 121', 'MGT-15'],
        isHandoffCheck: true,
        correct: ['Confirm: Minutes, MGT-15 & AOC-4 in 30d; MGT-7 + MGT-8 in 60d.', 'Sec. 118 & 121', 'Correct. Minutes, MGT-15, and AOC-4 share the 30-day post-AGM deadline, while MGT-7/MGT-8 follows at 60 days.'],
        distractors: [
          ['Mark MGT-15 optional since Vindhya’s paid-up capital is ₹8 Cr.', 'Sec. 121', 'MGT-15 applies to ALL listed public companies regardless of capital size.'],
          ['Shred physical minute books after 8 years matching invoice retention.', 'Rule 25(1)(e)', 'GM minute books must be preserved PERMANENTLY in CS custody.'],
          ['Approve minutes with blank summary of resolutions for later editing.', 'Sec. 118(1)', 'Minutes must be a fair and correct summary completed within 30 days.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-4.6-bm-d2',
        prompt: 'Can the Chairman omit defamatory or irrelevant remarks from the AGM minutes u/s 118(5)?',
        caseContext: 'Chairman’s discretion on exclusions',
        requiredCitations: ['Sec. 118(5)–(6)'],
        correct: ['Yes, defamatory, irrelevant, or detrimental matters may be excluded.', 'Sec. 118(5)–(6)', 'Correct. The Chairman holds absolute discretion u/s 118(6) to exclude any matter that is defamatory, irrelevant/immaterial to proceedings, or detrimental to the company’s interests.'],
        distractors: [
          ['No, every spoken insult or rumour must appear verbatim in minutes.', 'Sec. 118(5)', 'Sec. 118(5) expressly authorises excluding defamatory/irrelevant remarks.'],
          ['Only after obtaining prior written permission from the NCLT bench.', 'Sec. 118(6)', 'Exclusion discretion rests solely with the Chairman.'],
          ['Only if the member who spoke signs a formal withdrawal affidavit.', 'Sec. 118(5)', 'No speaker withdrawal consent is required.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-4.6-bm-standalone-d1',
      prompt: 'Standalone Board Review — What statutory penalty applies u/s 121(3) for missing the MGT-15 filing deadline?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 121(3)'],
      verifyNote: 'Post-2020 decriminalised penalty: ₹1L company + ₹500/day (cap ₹5L); officers ₹25k + ₹500/day (cap ₹1L).',
      correct: ['₹1L company + ₹500/day (cap ₹5L); officer ₹25k + ₹500/day (cap ₹1L).', 'Sec. 121(3)', 'Correct. Post-2020 Companies (Amendment) Act, penalty is ₹1 lakh (+ ₹500/day max ₹5 lakh) on company and ₹25,000 (+ ₹500/day max ₹1 lakh) on defaulting officers.'],
      distractors: [
        ['Imprisonment up to 5 years for every independent director present.', 'Sec. 121(3)', 'Sec. 121(3) is a civil monetary penalty, not imprisonment.'],
        ['Mandatory delisting of equity shares within 7 trading days of delay.', 'Sec. 121(3)', 'Companies Act does not impose automatic delisting for late MGT-15.'],
        ['Zero penalty as long as Form MGT-7 is submitted within 60 days.', 'Sec. 121(3)', 'MGT-15 carries an independent statutory penalty.'],
      ],
    }),
    verifyFlags: ['Sec 118', 'Sec 121', 'MGT-15'],
  }),
];
