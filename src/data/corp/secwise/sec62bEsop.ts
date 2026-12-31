import type { SecWiseModule } from './types';

export const SEC_62B_MODULE: SecWiseModule = {
  id: 'sec-62b',
  section: 'Sec 62(1)(b)',
  title: 'ESOP (Employee Stock Option Plan)',
  chapter: 'IV',
  effectiveFrom: '2015-06-05',
  lawRefIds: ['sw-sec62b'],
  entityContext: 'Aarav Technologies Private Limited · Grant of ESOPs to CTO (private vs public flip)',
  cmPath: {
    briefing:
      'Aarav Technologies Pvt Ltd wants to grant ESOPs to its CTO. Advise on the resolution type required.',
    decisions: [
      {
        id: 'sec-62b-cm-d1',
        prompt: 'What resolution is required for an ESOP under Sec. 62(1)(b)?',
        caseContext: 'Private-company OR exemption vs public-company SR',
        requiredCitations: ['Sec. 62(1)(b)', 'GSR 464(E)'],
        hasVerify: true,
        verifyNote: 'GSR 464(E) dated 5 June 2015 private-company OR exemption.',
        options: [
          {
            id: 'a',
            label: 'Special resolution is strictly mandatory for both private and public companies.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b) / GSR 464(E)',
            feedback: 'GSR 464(E) dated 5 June 2015 allows private companies to pass an Ordinary Resolution.',
          },
          {
            id: 'b',
            label: 'Sec. 62(1)(b): OR for pvt co (GSR 464(E)); SR for public co.',
            isCorrect: true,
            citation: 'Sec. 62(1)(b) · GSR 464(E)',
            feedback:
              'Correct. Under GSR 464(E) dated 5 June 2015 (Sec. 62(1)(b) exemption), a private company needs only an Ordinary Resolution at GM, whereas a public company requires a Special Resolution.',
          },
          {
            id: 'c',
            label: 'Board resolution alone suffices whenever options go to a key executive CTO.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'Shareholder approval at a general meeting is mandatory for ESOP grants.',
          },
          {
            id: 'd',
            label: 'Prior NCLT confirmation is required before granting any employee stock options.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'ESOPs require shareholder resolution, not NCLT confirmation.',
          },
        ],
      },
      {
        id: 'sec-62b-cm-d2',
        prompt: 'Which set accurately reflects core ESOP scheme requirements?',
        caseContext: 'Shareholder approval, terms & unused-scheme discipline',
        requiredCitations: ['Sec. 62(1)(b)', 'Rule 12'],
        hasVerify: true,
        verifyNote: 'Verify Rule 12 ESOP scheme disclosures & lock-in / vesting terms.',
        options: [
          {
            id: 'a',
            label: 'Terms may stay secret until vesting and proceeds can fund promoter loans.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b) / Rule 12',
            feedback: 'Key terms must be disclosed to shareholders; funds cannot be diverted to unrelated uses.',
          },
          {
            id: 'b',
            label: 'Sec. 62(1)(b): member-approved count, price, period & terms.',
            isCorrect: true,
            citation: 'Sec. 62(1)(b)',
            feedback:
              'Correct. Scheme must be shareholder-approved specifying number of shares, price, period, and conditions; proceeds stay restricted to the scheme and no fresh offer issues automatically if it expires unused.',
          },
          {
            id: 'c',
            label: 'Grant price and option period are fixed solely by the CTO after allotment.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'Scheme parameters must be disclosed and approved by shareholders beforehand.',
          },
          {
            id: 'd',
            label: 'Expired unexercised options auto-renew every financial year without a vote.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'Unused expired schemes do not roll over automatically for fresh offers.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'note',
      title: 'ESOP Resolution & Scheme Compliance Note — Sec 62(1)(b)',
      content:
        'Aarav Technologies Private Limited qualifies for GSR 464(E) (5 June 2015) exemption: Ordinary Resolution at GM suffices for ESOP grant (if Aarav converts to Public, Special Resolution is required). Scheme drafted by Board & approved by shareholders specifying number of shares, exercise price, vesting/exercise period, conditions, and restricted use of proceeds.',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's ESOP resolution advice and authorise the Board-to-GM implementation sequence.",
    decisions: [
      {
        id: 'sec-62b-bm-d1',
        prompt:
          "Handoff Check — Review the CM's ESOP Note. Did CM correctly apply the private-company exemption?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 62(1)(b)', 'GSR 464(E)'],
        hasVerify: true,
        verifyNote: 'Confirm OR suffices for private company; SR required for public company.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject note; insist GSR 464(E) requires a special resolution for private cos.',
            isCorrect: false,
            citation: 'GSR 464(E)',
            feedback: 'GSR 464(E) relaxes SR to OR for private companies — not the reverse.',
          },
          {
            id: 'b',
            label: 'Accept: pvt co OR suffices; confirm Board-drafted ESOP terms.',
            isCorrect: true,
            citation: 'Sec. 62(1)(b) · GSR 464(E)',
            feedback:
              'Correct. Ordinary Resolution suffices for a private company, provided the ESOP scheme is Board-drafted and shareholder-approved.',
          },
          {
            id: 'c',
            label: 'Approve grant directly at Board level without calling any general meeting.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'Even private companies still require shareholder approval (OR) at GM.',
          },
          {
            id: 'd',
            label: 'Reject note; bar private companies from granting ESOPs to CTO executives.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'Employees (including eligible executive officers) may receive ESOPs under Sec. 62(1)(b).',
          },
        ],
      },
      {
        id: 'sec-62b-bm-d2',
        prompt: 'The Board intends to implement the ESOP scheme — what is the next statutory step?',
        caseContext: 'Board recommendation, GM vote & MGT-14 applicability',
        requiredCitations: ['Sec. 62(1)(b)', 'Sec. 117 / MGT-14', 'Sec. 179(3)'],
        hasVerify: true,
        verifyNote: 'MGT-14 for SR (not OR; pvt cos exempt for Sec. 179(3) BRs).',
        options: [
          {
            id: 'a',
            label: 'File MGT-14 for the private-company board resolution and skip the GM vote.',
            isCorrect: false,
            citation: 'Sec. 179(3) / GSR 464(E)',
            feedback: 'Private companies are exempt from filing MGT-14 for Sec. 179(3) Board resolutions, and cannot skip the GM vote.',
          },
          {
            id: 'b',
            label: 'Approve BR -> GM OR (pvt) / SR (pub); MGT-14 only if SR.',
            isCorrect: true,
            citation: 'Sec. 62(1)(b) · MGT-14',
            feedback:
              'Correct. Pass Board resolution recommending the scheme; GM passes OR (private) or SR (public); file MGT-14 when SR is passed (private companies do not file MGT-14 for Sec. 179(3) BRs, though they would file MGT-14 if an SR is passed).',
          },
          {
            id: 'c',
            label: 'Skip all ROC filings and record the CTO grant inside a private email thread.',
            isCorrect: false,
            citation: 'Sec. 62(1)(b)',
            feedback: 'Proper Board minutes, GM resolution, and ESOP register (SH-6) are mandatory.',
          },
          {
            id: 'd',
            label: 'File Form INC-27 first to convert Aarav to public before granting ESOPs.',
            isCorrect: false,
            citation: 'GSR 464(E)',
            feedback: 'Private companies can grant ESOPs directly via OR without converting to public.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-62b-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which GM resolution does Aarav Pvt Ltd need for an ESOP grant?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 62(1)(b)', 'GSR 464(E)'],
      hasVerify: true,
      verifyNote: 'GSR 464(E) private-company OR exemption.',
      options: [
        {
          id: 'a',
          label: 'Special resolution mandatory regardless of private or public company status.',
          isCorrect: false,
          citation: 'GSR 464(E)',
          feedback: 'Private companies may pass an Ordinary Resolution under GSR 464(E).',
        },
        {
          id: 'b',
          label: 'Sec. 62(1)(b): OR for pvt co (GSR 464(E)); SR if public.',
          isCorrect: true,
          citation: 'Sec. 62(1)(b) · GSR 464(E)',
          feedback: 'Correct. Private companies use OR; public companies require SR.',
        },
        {
          id: 'c',
          label: 'Unanimous consent of every creditor and banker prior to any board meeting.',
          isCorrect: false,
          citation: 'Sec. 62(1)(b)',
          feedback: 'Creditor consent is not required under Sec. 62(1)(b).',
        },
        {
          id: 'd',
          label: 'Board resolution alone with no shareholder vote under any circumstance.',
          isCorrect: false,
          citation: 'Sec. 62(1)(b)',
          feedback: 'Shareholder approval at GM is mandatory.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 62(1)(b)', 'GSR 464(E)'],
  ledgerMutations: 'none',
};
