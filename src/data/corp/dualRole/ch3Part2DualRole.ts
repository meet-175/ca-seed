import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH3_PART2_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'ch3_8',
    code: 'CH3.8',
    title: 'Variation of Objects (Sec. 27)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Sec. 27 Variation Explanatory Statement & Postal Ballot Pack (Rule 7)',
      content:
        'Prepared by CM: Confirmed unutilised public-issue money exists, drafted SR via mandatory postal ballot (Rule 7 PAS), included Rule 7 notice particulars (original purpose, money spent vs unutilised, revised object, estimated impact, risk factors), newspaper ads in English + vernacular daily (Form PAS-1), MGT-14 (30d), and promoter exit offer for dissenting shareholders.',
    },
    bmBriefing:
      'Review the Board’s commercial pivot proposing to divert ₹18 Cr of unutilised IPO funds, ensuring dissenting shareholders receive fair exit.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-8-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Sec. 27 Pack. Can the Board redirect unspent IPO cash via Board Resolution to catch a supplier deal?',
        requiredCitations: ['Sec. 27(1)', 'Rule 7 PAS'],
        correct: ['Reject: requires SR by postal ballot, ads & exit offer.', 'Sec. 27(1)–(2)', 'Correct. Varying prospectus objects with unspent public funds strictly needs SR via postal ballot, Form PAS-1 newspaper ads, and dissenting-shareholder exit offer.'],
        distractors: [
          ['Approve: Board holds residual power over unspent bank cash.', 'Sec. 27(1)', 'Board-only diversion of IPO proceeds directly breaches Sec. 27(1).'],
          ['Approve: pass Ordinary Resolution at a quick phone call AGM.', 'Sec. 27(1)', 'Sec. 27 demands a Special Resolution passed via postal ballot.'],
          ['Approve quietly now and disclose diversion inside next CSR.', 'Sec. 27(1)', 'Concealing object diversion violates statutory truth obligations.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-8-bm-d2',
        prompt: 'Who must provide the exit opportunity to dissenting shareholders who vote against the Sec. 27 variation?',
        requiredCitations: ['Sec. 27(2)'],
        correct: ['Promoters or shareholders having control at SEBI-fixed price.', 'Sec. 27(2)', 'Correct. Under Sec. 27(2), dissenting shareholders must be given an exit offer by the promoters or shareholders having control, per SEBI regulations.'],
        distractors: [
          ['Unrelated trade creditors supplying raw materials to plants.', 'Sec. 27(2)', 'Creditors have zero obligation to buy out dissenting shareholders.'],
          ['Statutory auditors who signed the last annual balance sheet.', 'Sec. 27(2)', 'Auditors never provide shareholder exit offers under Sec. 27.'],
          ['Minority retail buyers who abstained from the postal ballot.', 'Sec. 27(2)', 'Exit liability rests solely on promoters or controlling shareholders.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-8-bm-standalone',
      prompt: 'Standalone Board Review — In which newspapers must Form PAS-1 (Sec. 27 notice) be published under Rule 7?',
      requiredCitations: ['Rule 7(2) PAS'],
      correct: ['One English and one vernacular daily where RO is situated.', 'Rule 7(2) PAS', 'Correct. Notice details must be published in one English and one vernacular newspaper in circulation in the district of the Registered Office (plus website).'],
      distractors: [
        ['Only inside the internal employee canteen bulletin board.', 'Rule 7(2) PAS', 'Internal notice boards never satisfy statutory public newspaper publication.'],
        ['Two foreign financial journals published solely in London.', 'Rule 7(2) PAS', 'Publication must target newspapers circulating at the Indian RO district.'],
        ['No newspaper notice is needed once emails reach 50% holders.', 'Rule 7(2) PAS', 'Newspaper publication + website hosting are mandatory under Rule 7(2).'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_9',
    code: 'CH3.9',
    title: 'Liability Tribunal (Sec. 34–36)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 34–36 Prospectus Misstatement Exposure & Defence Brief',
      content:
        'Prepared by CM: Separated criminal liability (Sec. 34 — Sec. 447 fraud), civil compensation to subscribers (Sec. 35), and fraudulent inducement (Sec. 36). Mapped director defences u/s 34 proviso (immaterial OR reasonable grounds to believe true) and Sec. 35(2) (consent withdrawn pre-issue OR issue without knowledge + reasonable public notice OR reasonable belief in expert authority).',
    },
    bmBriefing:
      'Defend an independent director named in a Sec. 34–35 tribunal claim over a restated revenue line inside the prospectus.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-9-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Defence Brief. A director withdrew consent in writing BEFORE prospectus issue. Civil liability u/s 35?',
        requiredCitations: ['Sec. 35(2)(a)'],
        correct: ['Protected: pre-issue withdrawal is a valid Sec. 35(2) defence.', 'Sec. 35(2)(a)', 'Correct. Proving that one withdrew consent before the issue and that the prospectus was issued without consent shields the director u/s 35(2)(a).'],
        distractors: [
          ['Strictly liable: once named in drafts, exit is impossible.', 'Sec. 35(2)', 'Sec. 35(2) explicitly provides statutory defences against civil liability.'],
          ['Liable for triple punitive fines even without any subscriber loss.', 'Sec. 35(1)', 'Sec. 35 covers compensation for actual loss sustained by subscribers.'],
          ['Auto-jailed for 10 years without proving materiality or belief.', 'Sec. 34', 'Sec. 34 criminal liability requires proof and allows materiality/belief defences.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-9-bm-d2',
        prompt: 'When does a director escape Sec. 34 criminal liability for an untrue statement in a prospectus?',
        requiredCitations: ['Sec. 34 proviso'],
        correct: ['Statement immaterial OR reasonable grounds believed true.', 'Sec. 34 proviso', 'Correct. Under Sec. 34 proviso, liability does not attach if the person proves the statement was immaterial OR they had reasonable grounds to believe it true.'],
        distractors: [
          ['Blaming the external printer for typesetting the bold font.', 'Sec. 34', 'Printing errors never excuse authorising a misleading material statement.'],
          ['Claiming busy travel prevented reading the prospectus draft.', 'Sec. 34', 'Signing without reading does not establish reasonable grounds for belief.'],
          ['Refunding half of the director sitting fee earned that month.', 'Sec. 34', 'Surrendering sitting fees never extinguishes Sec. 447 criminal liability.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-9-bm-standalone',
      prompt: 'Standalone Board Review — What happens if a director learns of a prospectus misstatement AFTER issue but BEFORE allotment?',
      requiredCitations: ['Sec. 35(2)(b)'],
      correct: ['Give reasonable public notice immediately that it lacked consent.', 'Sec. 35(2)(b)', 'Correct. Under Sec. 35(2)(b), becoming aware post-issue requires promptly issuing reasonable public notice stating the issue occurred without knowledge/consent.'],
      distractors: [
        ['Stay silent quietly until the next annual general meeting vote.', 'Sec. 35(2)(b)', 'Silent inaction forfeits the Sec. 35(2)(b) statutory defence.'],
        ['Send one private text message to the Chairman and delete it.', 'Sec. 35(2)(b)', 'Private messages do not satisfy "reasonable public notice".'],
        ['Sell personal promoter shares quickly before news reaches press.', 'Sec. 36', 'Trading on concealed misstatements compounds fraud exposure.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_10',
    code: 'CH3.10',
    title: 'Allotment Gate (Sec. 39)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Sec. 39 Allotment Gate & PAS-3 Filing Checklist (Rules 11–12)',
      content:
        'Prepared by CM: Verified minimum subscription received within 30 days (Sec. 39(1) & (3)), application money ≥5% of nominal value (Sec. 39(2)), refund deadline = 15 days from closure of issue (15% p.a. interest u/r 11 for delay), and public-offer Form PAS-3 filing within 30 days of allotment (Sec. 39(4) & Rule 12).',
    },
    bmBriefing:
      'Decide whether to authorise allotment when subscriptions hit 84% of issue size and verify the 15-day refund penalty rate.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-10-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Gate Checklist. Subscriptions reached only 84% (below 90% min). May the Board allot anyway?',
        requiredCitations: ['Sec. 39(1) & (3)'],
        correct: ['Reject: refund entire amount in 15 days from issue close.', 'Sec. 39(1)–(3)', 'Correct. Without minimum subscription within 30 days (or SEBI-specified period), allotment is illegal and money must be refunded within 15 days of closure.'],
        distractors: [
          ['Approve: allot 84% now and seek remaining 16% later silently.', 'Sec. 39(1)', 'Partial allotment below minimum subscription breaches Sec. 39(1).'],
          ['Approve: count CFO verbal promises to bridge the 6% gap.', 'Sec. 39(1)', 'Cheques/instruments must actually be paid and received, not promised.'],
          ['Hold money for 90 days hoping late applications arrive.', 'Sec. 39(3)', 'Statutory refund window is strictly 15 days from issue closure.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-10-bm-d2',
        prompt: 'If refund is delayed beyond 15 days of issue closure on a Sec. 39 public offer, what interest rate hits officers in default?',
        requiredCitations: ['Rule 11 PAS'],
        correct: ['15% p.a. jointly and severally on defaulting directors.', 'Rule 11 PAS', 'Correct. Under Rule 11(2) PAS Rules, failure to refund within 15 days triggers 15% p.a. interest payable jointly and severally by the defaulting officers.'],
        distractors: [
          ['Zero interest applies as long as principal returns this year.', 'Rule 11 PAS', 'Statutory interest strictly attaches from expiry of the 15-day window.'],
          ['2% simple savings rate credited to a general reserve fund.', 'Rule 11 PAS', 'Rule 11 specifies 15% p.a., not 2% savings interest.'],
          ['12% p.a. applies equally to public offers and Sec. 42.', 'Rule 11 PAS', '12% p.a. is Sec. 42(6) private placement; public-offer refund is 15% p.a.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-10-bm-standalone',
      prompt: 'Standalone Board Review — What is the minimum application money floor on a public offer u/s 39(2)?',
      requiredCitations: ['Sec. 39(2)'],
      correct: ['At least 5% of nominal value (or higher if SEBI specifies).', 'Sec. 39(2)', 'Correct. Sec. 39(2) mandates payable application money of not less than 5% of the nominal value of securities (or SEBI-specified percentage).'],
      distractors: [
        ['Exactly 0.5% of nominal value collected via post-dated notes.', 'Sec. 39(2)', 'Statutory floor is 5% of nominal value, not 0.5%.'],
        ['At least 75% of issue price including future market premiums.', 'Sec. 39(2)', 'Sec. 39(2) sets a 5% floor on nominal value (SEBI sets higher if needed).'],
        ['Zero application money required whenever bids come online.', 'Sec. 39(2)', 'Online ASBA still requires the statutory minimum application amount.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_11',
    code: 'CH3.11',
    title: 'Listing & Bank Account (Sec. 40)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 40 Stock Exchange Permission & Separate Bank Account Note',
      content:
        'Prepared by CM: Verified prior application to MSE/LSE before public offer (Sec. 40(1)), prospectus names exchanges (Sec. 40(2)), dedicated separate scheduled bank account for application monies with strict restriction (only adjustment against allotment OR refund if unable to allot — Sec. 40(3)), and underwriting commission caps (Rule 13 PAS: 5% shares / 2.5% debentures).',
    },
    bmBriefing:
      'Review exchange listing refusal risk and enforce the Board’s strict ban on tapping application monies from the Sec. 40(3) bank account.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-11-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Sec. 40 Note. Two exchanges are named in the prospectus; one refuses listing. May allotment proceed?',
        requiredCitations: ['Sec. 40(1)–(2)'],
        correct: ['Reject: allotment is void if any named exchange refuses.', 'Sec. 40(1)', 'Correct. Where multiple exchanges are named, permission from EVERY named exchange is mandatory; one refusal renders allotment void.'],
        distractors: [
          ['Approve: approval from one exchange validates the full IPO.', 'Sec. 40(1)', 'Sec. 40 requires listing permission from each exchange named.'],
          ['Approve: delete the refusing exchange name with white-out.', 'Sec. 40(2)', 'Altering filed prospectuses unilaterally is illegal and misleading.'],
          ['Hold application cash for 12 months while appealing slowly.', 'Sec. 40(2)', 'Money must be repaid immediately upon listing refusal.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-11-bm-d2',
        prompt: 'What is the maximum underwriting commission the Board may approve for a public issue of equity shares u/r 13 PAS?',
        requiredCitations: ['Sec. 40(6)', 'Rule 13 PAS'],
        correct: ['Up to 5% of issue price (or lower rate fixed in Articles).', 'Rule 13 PAS', 'Correct. Rule 13 caps underwriting commission at 5% for shares and 2.5% for debentures (or lower AOA rate), payable only if AOA authorises it.'],
        distractors: [
          ['Up to 15% of issue price payable from application monies.', 'Rule 13 PAS', '15% exceeds the statutory 5% ceiling for shares by three times.'],
          ['Up to 10% for equity shares even if Articles stay silent.', 'Rule 13 PAS', 'Commission requires express authorisation in Articles and caps at 5%.'],
          ['Unlimited commission agreed privately with lead bankers.', 'Sec. 40(6)', 'Rule 13 strictly caps underwriting commission percentages.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-11-bm-standalone',
      prompt: 'Standalone Board Review — For what two purposes ONLY may monies in the Sec. 40(3) separate bank account be used?',
      requiredCitations: ['Sec. 40(3)'],
      correct: ['Adjustment against allotment OR repayment if unable to allot.', 'Sec. 40(3)', 'Correct. Sec. 40(3) locks all application monies strictly for allotment adjustment or refund to unsuccessful/refused applicants.'],
      distractors: [
        ['Short-term equity trading or paying executive bonuses early.', 'Sec. 40(3)', 'Any diversion before allotment triggers severe Sec. 40(5) penalties.'],
        ['Buying factory machinery immediately on day two of bidding.', 'Sec. 40(3)', 'Capital expenditure before allotment violates Sec. 40(3).'],
        ['Clearing promoter personal housing mortgages as a bridge.', 'Sec. 40(3)', 'Using application monies for promoter loans is unlawful fraud.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_12',
    code: 'CH3.12',
    title: 'Demat Bridge & PAS-6 (Rule 9A & 9B)',
    handoffArtifact: {
      type: 'note',
      title: 'Demat Readiness Note — Rule 9A/9B & Small Co Test (Eff. Dec 2025)',
      content:
        'Prepared by CM: Tested revised Small Company thresholds (eff. 1 Dec 2025: paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr, cumulative AND test). Mapped Rule 9B mandatory demat for non-small private companies (original deadline 30 Jun 2025 + 18-month rolling window post FY-end of ceasing small status), Rule 9A unlisted public compliance, and half-yearly Form PAS-6 (within 60 days of half-year end).',
    },
    bmBriefing:
      'Review the CM’s Demat Readiness Note to decide whether Aarav must transition to mandatory demat under Rule 9B (₹10 Cr / ₹100 Cr test) and schedule half-yearly PAS-6.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-12-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Demat Note. Private co has ₹8 Cr paid-up and ₹110 Cr turnover (not holding/sub). Rule 9B status?',
        requiredCitations: ['Sec. 2(85)', 'Rule 9B PAS'],
        verifyNote: 'Effective 1 Dec 2025: Small Company = paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr. Rule 9B deadline: 30 Jun 2025 + 18-month rolling rule.',
        correct: ['Non-small: Rule 9B applies; 18-mo rolling window from FY-end.', 'Sec. 2(85) · R.9B', 'Correct. Because turnover exceeds ₹100 Cr, the cumulative AND test fails — Rule 9B applies with 18 months from the end of that FY to dematerialise.'],
        distractors: [
          ['Exempt: paid-up capital below ₹10 Cr alone shields company.', 'Sec. 2(85)', 'Both ₹10 Cr paid-up AND ₹100 Cr turnover limits must be met together.'],
          ['Exempt: Rule 9B applies exclusively to listed MSE companies.', 'Rule 9B PAS', 'Rule 9B expressly governs non-small private companies (post 30 Jun 2025).'],
          ['Must dematerialise within 7 days of crossing ₹100 Cr sales.', 'Rule 9B PAS', 'Rule 9B grants an 18-month rolling transition window from FY-end.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-12-bm-d2',
        prompt: 'For an unlisted public company under Rule 9A, when is half-yearly Form PAS-6 due for the half-year ended 30 September?',
        requiredCitations: ['Rule 9A(8) PAS'],
        correct: ['Within 60 days of half-year end (by 29 November each year).', 'Rule 9A(8) PAS', 'Correct. Form PAS-6 reconciling demat/physical share capital must be certified by a PCS/PCA and filed within 60 days of each half-year end.'],
        distractors: [
          ['Within 15 days of half-year end along with Form PAS-3.', 'Rule 9A(8) PAS', 'PAS-6 carries a 60-day filing window, not 15 days.'],
          ['Once every three financial years alongside Form ADT-1.', 'Rule 9A(8) PAS', 'PAS-6 is mandatory every half-year (30 Sep & 31 Mar).'],
          ['Only when shareholders submit physical transfer Form SH-4.', 'Rule 9A(8) PAS', 'PAS-6 is a standing half-yearly compliance regardless of transfers.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-12-bm-standalone',
      prompt: 'Standalone Board Review — What was the extended compliance deadline under Rule 9B for existing non-small private companies?',
      requiredCitations: ['Rule 9B(2) PAS'],
      verifyNote: 'MCA extended the initial 30 Sep 2024 Rule 9B deadline to 30 Jun 2025; newly non-small private companies follow the 18-month rolling rule.',
      correct: ['30 June 2025 (plus 18-month rolling rule for newly non-small).', 'Rule 9B(2) PAS', 'Correct. Existing non-small private companies had until 30 June 2025; entities ceasing to be small later get 18 months from FY-end.'],
      distractors: [
        ['31 December 2029 with automatic renewal every five years.', 'Rule 9B(2) PAS', 'No 2029 deadline applies; initial extended deadline was 30 Jun 2025.'],
        ['No deadline applies until the company hits ₹500 Cr capital.', 'Rule 9B(2) PAS', 'Rule 9B triggers as soon as private company is not small (or subsidiary).'],
        ['31 March 2018 alongside Rule 9A unlisted public mandate.', 'Rule 9B(2) PAS', 'Rule 9B came into force later with extended deadline 30 June 2025.'],
      ],
    }),
  },
  {
    scenarioId: 'ch3_13',
    code: 'CH3.13',
    title: 'Capstone: ₹50 Cr Raise (Dual Sign-Off)',
    handoffArtifact: {
      type: 'checklist',
      title: 'CH3.13 Final Dual-Role Sign-Off Pack — ₹50 Cr Capital Raise',
      content:
        'Prepared by CM: Full Chapter III compliance clearance across Sec. 23 route selection, prior SR + MGT-14 (30d), RHP/Prospectus disclosures & Sec. 26 expert consents, Sec. 30 ad + Sec. 33 PAS-2, Sec. 39 minimum subscription (90%) & ≥5% application money, Sec. 40 listing permission & separate bank lock, PAS-3 filing, and post-raise Rule 9A/9B demat & committee threshold triggers.',
    },
    bmBriefing:
      'Final Board Authorisation for the ₹50 Cr raise: BOTH CM compliance clearance AND BM board sign-off are required to close the Chapter III Capstone.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch3-13-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Final Sign-Off Pack. Post ₹50 Cr raise (paid-up = ₹50.05 Cr), which new Board committees trigger immediately?',
        requiredCitations: ['Sec. 177(1)', 'Sec. 178(1)'],
        correct: ['Audit Committee & NRC trigger (paid-up crosses ₹10 Cr cap).', 'Sec. 177 · 178', 'Correct. At ₹50.05 Cr paid-up capital (public company), both Audit Committee (Sec. 177) and NRC (Sec. 178) become mandatory alongside Sec. 139(2) rotation.'],
        distractors: [
          ['Zero committees trigger until turnover hits ₹5,000 Cr.', 'Sec. 177 · 178', 'Paid-up capital ≥ ₹10 Cr independently triggers AC and NRC.'],
          ['Only CSR Committee triggers (paid-up ≥ ₹10 Cr rule).', 'Sec. 135(1)', 'CSR triggers at ₹500 Cr NW / ₹1,000 Cr turnover / ₹5 Cr net profit.'],
          ['Risk Management Committee triggers for all unlisted issuers.', 'SEBI LODR', 'RMC is a top-1000 listed entity requirement under SEBI LODR.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch3-13-bm-d2',
        prompt: 'Before releasing ₹50 Cr from the Sec. 40(3) bank account post-allotment, what two sign-offs complete the governance loop?',
        requiredCitations: ['Sec. 39–40', 'Rule 12 PAS'],
        correct: ['CM compliance clearance + BM board resolution after PAS-3.', 'Sec. 39–40 · R.12', 'Correct. Dual sign-off guarantees statutory listing, minimum subscription, separate-account compliance, and completed filings before treasury deployment.'],
        distractors: [
          ['Informal WhatsApp approval from marketing lead before close.', 'Sec. 40(3)', 'Marketing has zero authority to release public-offer bank monies.'],
          ['CFO transfer order before exchange listing permission arrives.', 'Sec. 40(1)–(3)', 'Releasing funds prior to listing and allotment violates Sec. 40.'],
          ['Wait for statutory auditor sign-off twelve months next FY.', 'Sec. 39(4)', 'Allotment & PAS-3 clearance completes immediately, not a year later.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch3-13-bm-standalone',
      prompt: 'Standalone Board Review — Which single filing confirms post-allotment capital expansion to ROC on a public offer?',
      requiredCitations: ['Sec. 39(4)', 'Rule 12 PAS'],
      correct: ['Form PAS-3 within 30 days of public-offer allotment date.', 'Sec. 39(4) · R.12', 'Correct. On a public offer, Form PAS-3 (Return of Allotment) must be filed with the Registrar within 30 days of allotment (15d for private placements).'],
      distractors: [
        ['Form INC-22 within 10 days of exchange opening bell.', 'Sec. 12', 'INC-22 notifies registered-office changes, not share allotment.'],
        ['Form ADT-4 within 45 days of investor subscription close.', 'Sec. 143(12)', 'ADT-4 reports suspected fraud, never routine share allotment.'],
        ['Form SH-11 within 60 days of closing the bank escrow.', 'Sec. 68', 'SH-11 is a buy-back completion return, not a fresh allotment return.'],
      ],
    }),
  },
];
