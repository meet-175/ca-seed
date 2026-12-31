import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_3_MODULE: PublicSectionModule = {
  id: 'pc-1.3',
  chapter: 'XI',
  section: 'Sec 149(1)(a) & 149(3)',
  title: 'Minimum 3 Directors & Resident Director Rule',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['pub-sec149-1-a', 'pub-sec149-3'],
  scenario: {
    briefing:
      'Vindhya Tech Limited has 3 directors on its Board, none of whom qualifies as a resident director in India. Audit both statutory board-composition tests under Sec. 149.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.3-cm-d1',
        prompt: 'Vindhya has 3 directors. Is this compliant under Sec. 149(1)(a)?',
        caseContext: 'Board size compliance check',
        requiredCitations: ['Sec. 149(1)(a)'],
        hasVerify: true,
        verifyNote: 'Sec 149(1)(a) — minimum 3 directors for a public company.',
        options: [
          {
            id: 'a',
            label: 'No, every public company requires at least 5 directors on Board.',
            isCorrect: false,
            citation: 'Sec. 149(1)(a)',
            feedback: 'The statutory minimum under Sec. 149(1)(a) is 3 directors, not 5.',
          },
          {
            id: 'b',
            label: 'Yes, Sec. 149(1)(a) requires min 3 directors; Vindhya meets it.',
            isCorrect: true,
            citation: 'Sec. 149(1)(a)',
            feedback:
              'Correct. Sec. 149(1)(a) requires a minimum of 3 directors for a public company. Vindhya meets this baseline minimum.',
          },
          {
            id: 'c',
            label: 'No, listed companies need a minimum of 7 directors under Sec. 149(1)(a) alone.',
            isCorrect: false,
            citation: 'Sec. 149(1)(a)',
            feedback: '7 is the minimum member count (Sec. 3(1)(a)), not the minimum director count.',
          },
          {
            id: 'd',
            label: 'Yes, because public companies have no statutory upper or lower director limits.',
            isCorrect: false,
            citation: 'Sec. 149(1)',
            feedback: 'Sec. 149(1) sets both a minimum (3) and a maximum (15, extendable by SR).',
          },
        ],
      },
      {
        id: 'pc-1.3-cm-d2',
        prompt: 'Vindhya has no resident director. Is this compliant under Sec. 149(3)?',
        caseContext: '182-day Indian stay compliance test',
        requiredCitations: ['Sec. 149(3)'],
        hasVerify: true,
        verifyNote: 'Sec 149(3) — resident director 182-day stay rule (proportionate in year 1).',
        options: [
          {
            id: 'a',
            label: 'Yes, holding an Indian passport waives the physical stay rule.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Citizenship does not replace the physical 182-day Indian stay requirement.',
          },
          {
            id: 'b',
            label: 'No, Sec. 149(3) mandates 1 RD (>=182d stay in India); flag gap.',
            isCorrect: true,
            citation: 'Sec. 149(3)',
            feedback:
              'Correct. Sec. 149(3) requires every company to have at least one director staying in India ≥182 days during the FY (proportionate in incorporation year). CM must recommend appointing one.',
          },
          {
            id: 'c',
            label: 'Yes, a resident Company Secretary satisfies Sec. 149(3) in place of a director.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'The resident requirement specifically applies to a director on the Board.',
          },
          {
            id: 'd',
            label: 'Yes, only foreign companies face the 182-day resident director rule in Chapter XI.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Sec. 149(3) applies to every company — public or private.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Director Compliance and Resident Director Gap Note',
      content:
        'Board Composition Review for Vindhya Tech Limited: (1) Sec. 149(1)(a) — 3 directors on Board: COMPLIANT (meets public-company minimum of 3). (2) Sec. 149(3) — Resident Director (≥182 days stay in India during FY): NON-COMPLIANT (none appointed). Recommend urgent Board resolution appointing a qualified resident director within the current FY and filing Form DIR-12 within 30 days.',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.3-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "Director Compliance and Resident Director Gap Note". Are both findings accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 149(1)(a)', 'Sec. 149(3)'],
        hasVerify: true,
        verifyNote: 'Confirm 3 directors meets Sec. 149(1)(a) and missing RD breaches Sec. 149(3).',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject note; 3 directors violates the public company minimum.',
            isCorrect: false,
            citation: 'Sec. 149(1)(a)',
            feedback: '3 directors satisfies the Sec. 149(1)(a) baseline minimum for public companies.',
          },
          {
            id: 'b',
            label: 'Confirm: 3 directors OK; RD gap flagged u/s 149(3) for FY.',
            isCorrect: true,
            citation: 'Sec. 149(1)(a) & Sec. 149(3)',
            feedback:
              'Correct. The CM properly confirmed minimum director count compliance (3) and flagged the missing resident director under Sec. 149(3).',
          },
          {
            id: 'c',
            label: 'Ignore the resident director gap until year two concludes.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Sec. 149(3) applies from the very first FY (on a proportionate basis).',
          },
          {
            id: 'd',
            label: 'Replace the resident director by hiring a resident auditor.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Statutory auditors cannot substitute for a Board director.',
          },
        ],
      },
      {
        id: 'pc-1.3-bm-d2',
        prompt: 'What Board action follows for the resident director gap?',
        caseContext: 'Appointment resolution & DIR-12 timeline',
        requiredCitations: ['Sec. 149(3)', 'DIR-12'],
        hasVerify: true,
        verifyNote: 'DIR-12 within 30 days of appointment; disclose in next AGM Board Report.',
        options: [
          {
            id: 'a',
            label: 'Pass oral approval only and omit any MCA filing for the year.',
            isCorrect: false,
            citation: 'DIR-12',
            feedback: 'A formal Board resolution and DIR-12 filing within 30 days are mandatory.',
          },
          {
            id: 'b',
            label: 'Appoint RD (>=182d stay), file DIR-12 (30d) & note in Report.',
            isCorrect: true,
            citation: 'Sec. 149(3) · DIR-12',
            feedback:
              'Correct. Board appoints a resident director meeting the 182-day stay rule, files Form DIR-12 within 30 days of appointment, and reports it in the next AGM Board’s Report.',
          },
          {
            id: 'c',
            label: 'Wait until the first AGM in Dec 2028 to nominate any resident director candidate.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Waiting breaches the first-FY resident director obligation.',
          },
          {
            id: 'd',
            label: 'File Form FC-1 with the ROC instead of DIR-12 because no director lives in India.',
            isCorrect: false,
            citation: 'Sec. 380 / DIR-12',
            feedback: 'Form FC-1 is for foreign companies; Vindhya is an Indian listed company.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.3-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Vindhya has 3 directors, none residing in India for 182 days. What is the exact compliance status?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 149(1)(a)', 'Sec. 149(3)'],
      hasVerify: true,
      verifyNote: 'Sec 149(1)(a) & Sec 149(3).',
      options: [
        {
          id: 'a',
          label: 'Both minimum director count and residency rules are breached.',
          isCorrect: false,
          citation: 'Sec. 149(1)(a)',
          feedback: '3 directors meets Sec. 149(1)(a); only Sec. 149(3) is breached.',
        },
        {
          id: 'b',
          label: 'Min 3 directors OK u/s 149(1)(a); RD breached u/s 149(3).',
          isCorrect: true,
          citation: 'Sec. 149(1)(a) & Sec. 149(3)',
          feedback:
            'Correct. Vindhya satisfies Sec. 149(1)(a) with 3 directors, but breaches Sec. 149(3) without a resident director.',
        },
        {
          id: 'c',
          label: 'Both tests pass since Vindhya hired a local legal advisor.',
          isCorrect: false,
          citation: 'Sec. 149(3)',
          feedback: 'An external legal advisor does not fulfill the resident director mandate.',
        },
        {
          id: 'd',
          label: 'Compliant until paid-up capital exceeds ₹12 Cr authorised.',
          isCorrect: false,
          citation: 'Sec. 149(3)',
          feedback: 'Resident director compliance applies regardless of paid-up capital size.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 149(1)(a)', 'Sec 149(3)'],
  ledgerMutations: 'none',
};
