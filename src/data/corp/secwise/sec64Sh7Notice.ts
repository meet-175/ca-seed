import type { SecWiseModule } from './types';

export const SEC_64_MODULE: SecWiseModule = {
  id: 'sec-64',
  section: 'Sec 64',
  title: 'Notice of Alteration of Share Capital (SH-7)',
  chapter: 'IV',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['sw-sec64'],
  entityContext: 'Aarav Technologies Private Limited · Post-alteration Registrar filing under Sec. 64(1)',
  cmPath: {
    briefing: 'The company has increased its authorised capital. File the required form.',
    decisions: [
      {
        id: 'sec-64-cm-d1',
        prompt: 'Which form and timeline apply to notify the Registrar of a capital alteration?',
        caseContext: 'Form SH-7 filing rule under Sec. 64(1) & Rule 15',
        requiredCitations: ['Sec. 64(1)', 'Rule 15', 'SH-7'],
        hasVerify: true,
        verifyNote: 'Sec 64(1) + Rule 15: Form SH-7 within 30 days.',
        options: [
          {
            id: 'a',
            label: 'Form PAS-3 within 15 days along with a list of equity allottees only.',
            isCorrect: false,
            citation: 'Sec. 64(1) / PAS-3',
            feedback: 'PAS-3 is for share allotment, whereas capital alteration requires Form SH-7.',
          },
          {
            id: 'b',
            label: 'Sec. 64(1) + Rule 15: Form SH-7 filed within 30 days to ROC.',
            isCorrect: true,
            citation: 'Sec. 64(1) · Rule 15 · SH-7',
            feedback:
              'Correct. Under Sec. 64(1) read with Rule 15 of Companies (Share Capital and Debentures) Rules, 2014, file Form SH-7 (with altered Memorandum) within 30 days of alteration.',
          },
          {
            id: 'c',
            label: 'Form MGT-7 within 60 days after closing of the annual general meeting.',
            isCorrect: false,
            citation: 'Sec. 64(1) / MGT-7',
            feedback: 'MGT-7 is the annual return; it does not substitute for Form SH-7.',
          },
          {
            id: 'd',
            label: 'Form CHG-1 within 30 days accompanied by the altered Articles copy.',
            isCorrect: false,
            citation: 'Sec. 64(1) / CHG-1',
            feedback: 'CHG-1 registers charges/mortgages, not share capital alterations.',
          },
        ],
      },
      {
        id: 'sec-64-cm-d2',
        prompt: 'What happens if Form SH-7 is filed beyond the 30-day statutory window?',
        caseContext: 'Late-filing fee vs validity of underlying alteration',
        requiredCitations: ['Sec. 64(1)–(2)'],
        hasVerify: true,
        verifyNote: 'Additional fees apply; verify current Sec. 64(2) penalty cap.',
        options: [
          {
            id: 'a',
            label: 'The alteration becomes void ab initio and must be voted again at AGM.',
            isCorrect: false,
            citation: 'Sec. 64(1)–(2)',
            feedback: 'Late SH-7 filing does NOT invalidate the underlying capital alteration.',
          },
          {
            id: 'b',
            label: 'Alteration stays valid; ROC accepts late SH-7 with extra fees.',
            isCorrect: true,
            citation: 'Sec. 64(1)–(2)',
            feedback:
              'Correct. The underlying alteration is not void; ROC may accept late SH-7 with prescribed additional fees, and Sec. 64(2) default penalties may apply.',
          },
          {
            id: 'c',
            label: 'ROC automatically strikes off the company on day 31 with no cure.',
            isCorrect: false,
            citation: 'Sec. 64(2)',
            feedback: 'Late SH-7 triggers additional fees and penalties, not automatic strike-off.',
          },
          {
            id: 'd',
            label: 'No fee or penalty applies if the company pays extra stamp duty later.',
            isCorrect: false,
            citation: 'Sec. 64(2)',
            feedback: 'Additional filing fees and statutory penalties apply to overdue SH-7 filings.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'SH-7 Filing Readiness Plan — Sec 64(1) & Rule 15',
      content:
        'Authorised capital alteration approved: Prepare Form SH-7 within 30 days of alteration (Sec. 64(1) + Rule 15, Companies (Share Capital and Debentures) Rules, 2014). Attachments: certified true copy of resolution (OR/SR as applicable) and altered Memorandum of Association. Late filing attracts additional fees (underlying alteration remains valid).',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's SH-7 filing plan and verify whether shares-to-stock conversion follows a distinct procedure.",
    decisions: [
      {
        id: 'sec-64-bm-d1',
        prompt:
          "Handoff Check — Review the CM's SH-7 Filing Plan. Is the form and 30-day deadline accurate?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 64(1)', 'Rule 15'],
        hasVerify: true,
        verifyNote: 'Confirm SH-7 within 30 days of alteration.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject plan; SH-7 is only due within 180 days of the Board meeting.',
            isCorrect: false,
            citation: 'Sec. 64(1)',
            feedback: '180 days is for Form INC-20A (Sec. 10A); SH-7 is due within 30 days.',
          },
          {
            id: 'b',
            label: 'Accept plan: Form SH-7 within 30 days u/s 64(1) & Rule 15.',
            isCorrect: true,
            citation: 'Sec. 64(1) · Rule 15',
            feedback:
              'Correct. Form SH-7 must be filed within 30 days of the alteration along with the altered Memorandum.',
          },
          {
            id: 'c',
            label: 'Reject plan; substitute Form INC-27 for all capital increases.',
            isCorrect: false,
            citation: 'INC-27',
            feedback: 'INC-27 is for company conversion (Sec. 14), not capital alteration.',
          },
          {
            id: 'd',
            label: 'Skip filing entirely until the next statutory audit report is signed.',
            isCorrect: false,
            citation: 'Sec. 64(1)',
            feedback: 'Skipping the 30-day SH-7 deadline triggers default and additional fees.',
          },
        ],
      },
      {
        id: 'sec-64-bm-d2',
        prompt:
          'If the company converts fully paid-up shares into stock, is the procedure different?',
        caseContext: 'Shares-to-stock conversion & reconversion under Sec. 61(1)(d)',
        requiredCitations: ['Sec. 61(1)(d)', 'Sec. 64(1)'],
        hasVerify: true,
        verifyNote: 'Sec 61(1)(d) conversion/reconversion notice to ROC via SH-7.',
        options: [
          {
            id: 'a',
            label: 'No Registrar filing is needed when shares convert into stock units.',
            isCorrect: false,
            citation: 'Sec. 64(1)',
            feedback: 'Sec. 64(1) requires notice to ROC (Form SH-7) for conversions too.',
          },
          {
            id: 'b',
            label: 'Sec. 61(1)(d): specific BR + notice to ROC; same on reconvert.',
            isCorrect: true,
            citation: 'Sec. 61(1)(d) · Sec. 64(1)',
            feedback:
              'Correct. Conversion of fully paid-up shares into stock requires a specific Board resolution and member authorisation plus notice to the ROC (Form SH-7 within 30 days); reconversion back to fully paid-up shares follows the same procedure.',
          },
          {
            id: 'c',
            label: 'Prior SEBI approval is mandatory even for unlisted private companies.',
            isCorrect: false,
            citation: 'Sec. 61(1)(d)',
            feedback: 'SEBI approval is not required for unlisted private companies under Sec. 61(1)(d).',
          },
          {
            id: 'd',
            label: 'Partly paid-up shares may be converted freely into stock without notice.',
            isCorrect: false,
            citation: 'Sec. 61(1)(d)',
            feedback: 'Only fully paid-up shares may be converted into stock under Sec. 61(1)(d).',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-64-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which MCA form notifies ROC of an authorised capital increase?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 64(1)', 'Rule 15'],
      hasVerify: true,
      verifyNote: 'Sec 64(1) + Rule 15 SH-7 within 30 days.',
      options: [
        {
          id: 'a',
          label: 'Form PAS-3 filed within 30 days of passing the Board resolution.',
          isCorrect: false,
          citation: 'PAS-3',
          feedback: 'PAS-3 reports allotment of shares, not authorised capital alteration.',
        },
        {
          id: 'b',
          label: 'Sec. 64(1) + Rule 15: Form SH-7 within 30 days of alteration.',
          isCorrect: true,
          citation: 'Sec. 64(1) · Rule 15',
          feedback: 'Correct. Form SH-7 is filed within 30 days of capital alteration.',
        },
        {
          id: 'c',
          label: 'Form MGT-15 filed within 30 days after the annual general meeting.',
          isCorrect: false,
          citation: 'MGT-15',
          feedback: 'MGT-15 is the listed-company AGM report, not a capital alteration notice.',
        },
        {
          id: 'd',
          label: 'Form DIR-12 filed within 30 days signed by every company director.',
          isCorrect: false,
          citation: 'DIR-12',
          feedback: 'DIR-12 reports director/KMP changes, not share capital alterations.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 64(1)', 'Rule 15'],
  ledgerMutations: 'none',
};
