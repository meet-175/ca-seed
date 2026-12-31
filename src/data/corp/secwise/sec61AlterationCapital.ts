import type { SecWiseModule } from './types';

export const SEC_61_MODULE: SecWiseModule = {
  id: 'sec-61',
  section: 'Sec 61',
  title: 'Alteration of Share Capital',
  chapter: 'IV',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['sw-sec61'],
  entityContext: 'Aarav Technologies Private Limited · Proposed alteration of authorised share capital',
  cmPath: {
    briefing:
      "The Board wants to alter Aarav's share capital. Identify the 5 permitted alterations under Sec 61 and prepare the documentation.",
    decisions: [
      {
        id: 'sec-61-cm-d1',
        prompt: 'Select the exact set of 5 permitted alterations under Sec. 61(1).',
        caseContext: 'Core five-limb alteration menu',
        requiredCitations: ['Sec. 61(1)(a)–(e)'],
        hasVerify: true,
        verifyNote: 'Sec 61(1) five permitted alterations & Sec 61(1)(b) NCLT proviso.',
        options: [
          {
            id: 'a',
            label: 'Increase capital, buy back shares, issue debentures, pay bonus, and reduce equity capital.',
            isCorrect: false,
            citation: 'Sec. 61(1)',
            feedback: 'Buy-back (Sec. 68), bonus (Sec. 63), debentures (Sec. 71), and reduction (Sec. 66) are NOT Sec. 61 alterations.',
          },
          {
            id: 'b',
            label: 'Sec. 61(1): increase, consolidate, sub-divide, stock-convert & cancel unissued.',
            isCorrect: true,
            citation: 'Sec. 61(1)(a)–(e)',
            feedback:
              'Correct. The 5 alterations under Sec. 61(1) are: (a) increase authorised capital; (b) consolidate & divide into larger shares; (c) sub-divide into smaller shares; (d) convert fully paid-up shares to stock & reconvert; (e) cancel shares not taken up.',
          },
          {
            id: 'c',
            label: 'Issue sweat equity, forfeit unpaid calls, reduce capital, merge units, and delist stock.',
            isCorrect: false,
            citation: 'Sec. 61(1)',
            feedback: 'None of sweat equity, capital reduction, merger, or delisting sit inside Sec. 61(1).',
          },
          {
            id: 'd',
            label: 'Increase capital, redeem preference shares, write off losses, split units, and issue ESOPs.',
            isCorrect: false,
            citation: 'Sec. 61(1)',
            feedback: 'Redemption (Sec. 55), loss write-off (Sec. 66), and ESOP (Sec. 62) sit outside Sec. 61(1).',
          },
        ],
      },
      {
        id: 'sec-61-cm-d2',
        prompt: 'What authority and filing are required for an increase of authorised capital?',
        caseContext: 'AOA enabling clause, member approval & Form SH-7',
        requiredCitations: ['Sec. 61(1)(a)', 'Sec. 64(1)', 'SH-7'],
        hasVerify: true,
        verifyNote: 'Sec 61(1)(a) & Sec 64(1) / Rule 15 SH-7 within 30 days.',
        options: [
          {
            id: 'a',
            label: 'Board resolution alone with no member approval and no Registrar filing requirement.',
            isCorrect: false,
            citation: 'Sec. 61(1)(a)',
            feedback: 'Increasing authorised capital requires Articles authority, member approval, and SH-7 filing.',
          },
          {
            id: 'b',
            label: 'Sec. 61(1)(a): Articles + member approval; file Form SH-7 in 30 days.',
            isCorrect: true,
            citation: 'Sec. 61(1)(a) · Sec. 64(1)',
            feedback:
              'Correct. Authorised capital is increased per Articles with approval of members at a general meeting (Ordinary Resolution u/s 61(1)), followed by Form SH-7 filing with ROC within 30 days.',
          },
          {
            id: 'c',
            label: 'Prior NCLT order obtained via Form INC-27 before putting the matter to shareholders.',
            isCorrect: false,
            citation: 'Sec. 61(1)(a)',
            feedback: 'NCLT confirmation is for Sec. 66 capital reduction (or voting-% shifts u/s 61(1)(b) proviso), not routine capital increase.',
          },
          {
            id: 'd',
            label: 'Unanimous written consent of debenture trustees and external statutory auditors only.',
            isCorrect: false,
            citation: 'Sec. 61(1)(a)',
            feedback: 'Member approval via general meeting is required, not auditor/trustee consent.',
          },
        ],
      },
      {
        id: 'sec-61-cm-d3',
        prompt: 'Can reduction of share capital be executed as part of Sec. 61?',
        caseContext: 'Distinction between Sec. 61 alteration and Sec. 66 reduction',
        requiredCitations: ['Sec. 61', 'Sec. 66'],
        hasVerify: true,
        verifyNote: 'Sec 61 cancellation of unissued shares is NOT Sec 66 capital reduction.',
        options: [
          {
            id: 'a',
            label: 'Yes, Sec. 61(1)(e) lets companies cancel paid-up shares freely without Tribunal.',
            isCorrect: false,
            citation: 'Sec. 61(1)(e) / Sec. 66',
            feedback: 'Sec. 61(1)(e) covers only unissued shares not taken up — not paid-up capital reduction.',
          },
          {
            id: 'b',
            label: 'No: capital reduction needs Sec. 66 SR + NCLT confirmation, not Sec. 61.',
            isCorrect: true,
            citation: 'Sec. 66',
            feedback:
              'Correct. Reduction of paid-up share capital is governed by Sec. 66 (Special Resolution + NCLT confirmation, subject to statutory exceptions). Sec. 61 alteration is not a reduction.',
          },
          {
            id: 'c',
            label: 'Yes, provided the Registrar receives an altered Memorandum in Form PAS-3 first.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'Form PAS-3 is a return of allotment, not for capital reduction.',
          },
          {
            id: 'd',
            label: 'No, paid-up share capital can never be reduced under the Companies Act, 2013.',
            isCorrect: false,
            citation: 'Sec. 66',
            feedback: 'It can be reduced, but only through the Sec. 66 procedure.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Sec 61 Share Capital Alteration Proposal & SH-7 Plan',
      content:
        'Proposal covers the 5 permitted alterations under Sec. 61(1): (a) increase authorised capital, (b) consolidate & divide, (c) sub-divide, (d) convert fully paid-up shares into stock & reconvert, (e) cancel unissued shares not taken up. Authority: Articles enabling clause + member approval (OR). Filing: Form SH-7 with altered MOA within 30 days (Sec. 64(1) / Rule 15). Note: capital reduction excluded — requires Sec. 66 SR + NCLT.',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's alteration proposal, approve the Board resolution, and confirm documentation.",
    decisions: [
      {
        id: 'sec-61-bm-d1',
        prompt:
          "Handoff Check — Review the CM's 5-item Sec. 61(1) list. Is it complete and accurate?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 61(1)'],
        hasVerify: true,
        verifyNote: 'Verify all 5 Sec. 61(1) limbs and exclusion of Sec. 66 reduction.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject list; capital reduction belongs inside the Sec. 61(1) alteration menu.',
            isCorrect: false,
            citation: 'Sec. 61(1) / Sec. 66',
            feedback: 'Capital reduction is governed separately by Sec. 66, not Sec. 61(1).',
          },
          {
            id: 'b',
            label: 'Accept CM 5-item Sec. 61(1) list & note Sec. 66 reduction excluded.',
            isCorrect: true,
            citation: 'Sec. 61(1)',
            feedback:
              'Correct. All five permitted alterations under Sec. 61(1) are accurately captured, and Sec. 66 reduction is properly separated.',
          },
          {
            id: 'c',
            label: 'Amend list to add compulsory share buy-back as the sixth Sec. 61 limb.',
            isCorrect: false,
            citation: 'Sec. 68',
            feedback: 'Buy-back is governed by Sec. 68, outside Sec. 61.',
          },
          {
            id: 'd',
            label: 'Delete stock conversion because Sec. 61(1)(d) applies solely to listed firms.',
            isCorrect: false,
            citation: 'Sec. 61(1)(d)',
            feedback: 'Converting fully paid-up shares into stock applies to companies limited by shares.',
          },
        ],
      },
      {
        id: 'sec-61-bm-d2',
        prompt: 'Which Board resolution step properly authorises the increase of authorised capital?',
        caseContext: 'Board approval → GM notice → SH-7 workflow',
        requiredCitations: ['Sec. 61(1)(a)', 'Sec. 64(1)'],
        hasVerify: true,
        verifyNote: 'Board recommends GM alteration; file SH-7 within 30 days post-GM.',
        options: [
          {
            id: 'a',
            label: 'Pass unilateral BR increasing authorised capital and skip calling any GM.',
            isCorrect: false,
            citation: 'Sec. 61(1)(a)',
            feedback: 'Member approval at a general meeting is mandatory alongside Board recommendation.',
          },
          {
            id: 'b',
            label: 'Approve BR calling GM for capital hike & mandate SH-7 within 30d.',
            isCorrect: true,
            citation: 'Sec. 61(1)(a) · Sec. 64(1)',
            feedback:
              'Correct. The Board approves the proposal subject to member approval in the general meeting (if authorised by Articles) and directs SH-7 filing within 30 days.',
          },
          {
            id: 'c',
            label: 'Approve BR directing Form MGT-7 filing only with zero MOA clause updates.',
            isCorrect: false,
            citation: 'Sec. 64(1)',
            feedback: 'Altered MOA and Form SH-7 must be filed within 30 days; MGT-7 is the annual return.',
          },
          {
            id: 'd',
            label: 'Approve oral mandate authorising promoters to alter capital figures directly.',
            isCorrect: false,
            citation: 'Sec. 61(1)',
            feedback: 'Formal Board and general meeting resolutions are legally required.',
          },
        ],
      },
      {
        id: 'sec-61-bm-d3',
        prompt: 'What is the consequence if Form SH-7 is filed after 30 days?',
        caseContext: 'Validity of alteration vs late filing consequences',
        requiredCitations: ['Sec. 64(1)–(2)'],
        hasVerify: true,
        verifyNote: 'Late SH-7 attracts additional fees; verify Sec. 64(2) penalty cap.',
        options: [
          {
            id: 'a',
            label: 'The alteration automatically becomes void and all new shares are cancelled.',
            isCorrect: false,
            citation: 'Sec. 64(1)–(2)',
            feedback: 'Late SH-7 filing does NOT render the alteration void.',
          },
          {
            id: 'b',
            label: 'Alteration stays valid; late SH-7 attracts extra fees & default.',
            isCorrect: true,
            citation: 'Sec. 64(1)–(2)',
            feedback:
              'Correct. The capital alteration itself remains valid; late SH-7 filing beyond 30 days attracts additional fees and leaves the company in default under Sec. 64(2).',
          },
          {
            id: 'c',
            label: 'No consequence at all because the 30-day rule is only a soft ROC guideline.',
            isCorrect: false,
            citation: 'Sec. 64(2)',
            feedback: 'The 30-day window is mandatory; delay triggers additional fees and statutory penalties.',
          },
          {
            id: 'd',
            label: 'Company must re-run a fresh NCLT approval petition before refiling SH-7.',
            isCorrect: false,
            citation: 'Sec. 64(1)',
            feedback: 'NCLT approval is not required merely for late SH-7 filing.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-61-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which option correctly lists the 5 permitted alterations under Sec. 61(1)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 61(1)(a)–(e)'],
      hasVerify: true,
      verifyNote: 'Sec 61(1) five permitted alterations.',
      options: [
        {
          id: 'a',
          label: 'Increase capital, buy back shares, issue bonus, reduce capital, and cancel calls.',
          isCorrect: false,
          citation: 'Sec. 61(1)',
          feedback: 'Buy-back, bonus, and reduction sit outside Sec. 61(1).',
        },
        {
          id: 'b',
          label: 'Sec. 61(1): increase, consolidate, sub-divide, stock-convert & cancel unissued.',
          isCorrect: true,
          citation: 'Sec. 61(1)(a)–(e)',
          feedback: 'Correct. Those are the exact 5 permitted alterations in Sec. 61(1)(a)–(e).',
        },
        {
          id: 'c',
          label: 'Issue debentures, grant ESOPs, split shares, convert loans, and reduce equity.',
          isCorrect: false,
          citation: 'Sec. 61(1)',
          feedback: 'Debentures, ESOPs, and capital reduction are governed by separate sections.',
        },
        {
          id: 'd',
          label: 'Increase capital, redeem preference shares, write off losses, merge, and sub-divide.',
          isCorrect: false,
          citation: 'Sec. 61(1)',
          feedback: 'Redemption, loss write-off, and merger are outside Sec. 61(1).',
        },
      ],
    },
  },
  verifyFlags: ['Sec 61(1)–(2)', 'Sec 64(1)'],
  ledgerMutations: 'none',
};
