import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_6_MODULE: PublicSectionModule = {
  id: 'pc-1.6',
  chapter: 'II',
  section: 'Sec 10A',
  title: 'INC-20A Commencement of Business Declaration',
  effectiveFrom: '2018-11-02',
  lawRefIds: ['pub-sec10a'],
  scenario: {
    briefing:
      'Vindhya Tech Limited was incorporated on 01-04-2027. Compute the Form INC-20A commencement-of-business deadline, verify borrowing-power bars, and check Sec. 10A(2) penalties.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.6-cm-d1',
        prompt: 'Vindhya was incorporated on 01-04-2027. What is the commencement requirement under Sec. 10A?',
        caseContext: 'INC-20A filing window & subscription confirmation',
        requiredCitations: ['Sec. 10A', 'INC-20A'],
        hasVerify: true,
        verifyNote: 'Sec 10A — INC-20A within 180 days confirming subscribers paid subscription money.',
        options: [
          {
            id: 'a',
            label: 'Commence business immediately; file INC-20A after 2 full years.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'INC-20A is due within 180 days, before commencing business or borrowing.',
          },
          {
            id: 'b',
            label: 'File INC-20A in 180 days confirming paid subscription u/s 10A.',
            isCorrect: true,
            citation: 'Sec. 10A · Form INC-20A',
            feedback:
              'Correct. Under Sec. 10A, companies incorporated on/after 02-11-2018 must file Form INC-20A within 180 days confirming subscribers paid their subscription amount before commencing business.',
          },
          {
            id: 'c',
            label: 'File INC-20A only if the company raises unsecured loans above ₹50 lakh.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'INC-20A applies to every company having share capital regardless of borrowing size.',
          },
          {
            id: 'd',
            label: 'INC-20A applies strictly to private companies incorporated prior to November 2018.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'Sec. 10A applies to both public and private companies incorporated on/after 02-11-2018.',
          },
        ],
      },
      {
        id: 'pc-1.6-cm-d2',
        prompt: 'What happens if INC-20A is not filed within 180 days?',
        caseContext: 'Borrowing bar & Sec. 10A(2) penalty check',
        requiredCitations: ['Sec. 10A(2)'],
        hasVerify: true,
        verifyNote: 'Sec 10A(2) — ₹50,000 company + ₹1,000/day officer capped at ₹1 lakh.',
        options: [
          {
            id: 'a',
            label: 'No consequence applies; borrowing powers stay open from day 1.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'Borrowing powers are barred until INC-20A is filed, and fines apply.',
          },
          {
            id: 'b',
            label: 'No borrowing; ₹50k co + ₹1k/day officer (₹1L cap) u/s 10A(2).',
            isCorrect: true,
            citation: 'Sec. 10A(2)',
            feedback:
              'Correct. The company cannot borrow until INC-20A is filed; default attracts ₹50,000 on the company and ₹1,000/day on every officer in default capped at ₹1 lakh (verify current penalty wording).',
          },
          {
            id: 'c',
            label: 'Flat ₹5,000 one-time late fee only with zero cap on company directors.',
            isCorrect: false,
            citation: 'Sec. 10A(2)',
            feedback: 'Sec. 10A(2) levies ₹50,000 on the company plus ₹1,000/day (capped at ₹1 lakh) on officers.',
          },
          {
            id: 'd',
            label: 'Immediate automatic listing suspension with zero statutory ROC monetary penalties.',
            isCorrect: false,
            citation: 'Sec. 10A(2)',
            feedback: 'Sec. 10A(2) specifically prescribes ROC monetary penalties and borrowing restrictions.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'INC-20A Filing Plan and Timeline',
      content:
        'Incorporation date: 01-04-2027. Sec. 10A 180-day deadline: 28-09-2027. Prerequisites: (1) Verify every subscriber’s subscription amount credited to bank account; (2) Director declaration & professional certification; (3) Restrict treasury from exercising borrowing powers until SRN generated. Penalty exposure u/s 10A(2): ₹50,000 company + ₹1,000/day officer (cap ₹1L).',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.6-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "INC-20A Filing Plan and Timeline". Is the 180-day deadline correct?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 10A', 'INC-20A'],
        hasVerify: true,
        verifyNote: '01-04-2027 + 180 days = 28-09-2027.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject plan; deadline is 30 days from incorporation (01-05-2027).',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: '30 days is the first BM deadline (Sec. 173); INC-20A allows 180 days.',
          },
          {
            id: 'b',
            label: 'Confirm: INC-20A due 28-09-2027; director signs after receipt.',
            isCorrect: true,
            citation: 'Sec. 10A · INC-20A',
            feedback:
              'Correct. 01-04-2027 + 180 days = 28-09-2027. The declaration must be signed by a director after confirming receipt of subscription amounts.',
          },
          {
            id: 'c',
            label: 'Defer filing until the first AGM closes on 15-12-2028 to bundle filings.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'Missing the 180-day deadline triggers penalties and blocks borrowing powers.',
          },
          {
            id: 'd',
            label: 'Skip director signature and let the statutory bank branch manager submit it.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'A director must sign the INC-20A declaration.',
          },
        ],
      },
      {
        id: 'pc-1.6-bm-d2',
        prompt: 'What Board action approves the INC-20A filing?',
        caseContext: 'Authorisation & pre-filing borrowing freeze',
        requiredCitations: ['Sec. 10A', 'INC-20A'],
        hasVerify: true,
        verifyNote: 'Precondition for commencing business & exercising borrowing powers.',
        options: [
          {
            id: 'a',
            label: 'Draw bank term loans first and file INC-20A later from cash.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'Borrowing before INC-20A violates Sec. 10A directly.',
          },
          {
            id: 'b',
            label: 'Authorise director to file INC-20A (180d); hold borrowing.',
            isCorrect: true,
            citation: 'Sec. 10A · INC-20A',
            feedback:
              'Correct. Board authorises a director to file INC-20A within 180 days and confirms no business commencement or borrowing occurs prior to filing.',
          },
          {
            id: 'c',
            label: 'Delegate INC-20A signature strictly to an unregistered external consultant.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'The declaration must be signed by a director.',
          },
          {
            id: 'd',
            label: 'Replace Form INC-20A by emailing bank statements to shareholders directly.',
            isCorrect: false,
            citation: 'Sec. 10A',
            feedback: 'Filing Form INC-20A with the Registrar is mandatory.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.6-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Incorporated 01-04-2027, what is Vindhya’s Form INC-20A deadline?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 10A'],
      hasVerify: true,
      verifyNote: 'Sec 10A — 180 days from 01-04-2027 = 28-09-2027.',
      options: [
        {
          id: 'a',
          label: '30 days from incorporation (01-05-2027) via Form DIR-12.',
          isCorrect: false,
          citation: 'Sec. 10A',
          feedback: '30 days is not the INC-20A deadline; Sec. 10A grants 180 days.',
        },
        {
          id: 'b',
          label: '180 days from 01-04-2027 = 28-09-2027 u/s 10A (INC-20A).',
          isCorrect: true,
          citation: 'Sec. 10A',
          feedback: 'Correct. 180 days from 01-04-2027 falls on 28-09-2027.',
        },
        {
          id: 'c',
          label: '365 days from the end of the first financial year (31-03-2029) with AOC-4.',
          isCorrect: false,
          citation: 'Sec. 10A',
          feedback: 'Waiting past 180 days from incorporation violates Sec. 10A.',
        },
        {
          id: 'd',
          label: 'No INC-20A deadline exists once authorised capital exceeds ₹10 Cr overall.',
          isCorrect: false,
          citation: 'Sec. 10A',
          feedback: 'Sec. 10A applies regardless of authorised capital size.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 10A'],
  ledgerMutations: 'none',
};
