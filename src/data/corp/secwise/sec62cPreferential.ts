import type { SecWiseModule } from './types';

export const SEC_62C_MODULE: SecWiseModule = {
  id: 'sec-62c',
  section: 'Sec 62(1)(c)',
  title: 'Preferential Allotment',
  chapter: 'IV',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['sw-sec62c'],
  entityContext: 'Aarav Technologies Private Limited · Preferential allotment to a financial investor',
  cmPath: {
    briefing:
      'Aarav wants to make a preferential allotment to a financial investor. What are the requirements?',
    decisions: [
      {
        id: 'sec-62c-cm-d1',
        prompt: 'What approvals and reports are required for a preferential allotment under Sec. 62(1)(c)?',
        caseContext: 'Special resolution, registered valuer report & mandatory particulars',
        requiredCitations: ['Sec. 62(1)(c)', 'Rule 13'],
        hasVerify: true,
        verifyNote: 'Sec 62(1)(c) SR + registered valuer report (Sec. 247).',
        options: [
          {
            id: 'a',
            label: 'Ordinary resolution at Board level with promoter self-estimated pricing only.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'Preferential allotment requires a Special Resolution and a registered valuer report.',
          },
          {
            id: 'b',
            label: 'Sec. 62(1)(c): prior SR, valuer report, price, allottees & terms.',
            isCorrect: true,
            citation: 'Sec. 62(1)(c) · Rule 13',
            feedback:
              'Correct. Pass a Special Resolution before allotment, obtain a registered valuer’s valuation report confirming price is not below valuation, and specify price, allottee names, and consideration.',
          },
          {
            id: 'c',
            label: 'Prior NCLT confirmation petition filed via Form INC-27 without shareholder vote.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'NCLT confirmation is not required for preferential allotment.',
          },
          {
            id: 'd',
            label: 'Written consent of statutory auditor alone waiving valuation for cash offers.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'A registered valuer report is mandated under Sec. 62(1)(c) read with Rule 13.',
          },
        ],
      },
      {
        id: 'sec-62c-cm-d2',
        prompt: 'What is the consequence if the allotment price falls below the registered valuer’s valuation?',
        caseContext: 'Pricing shortfall & default consequences',
        requiredCitations: ['Sec. 62(1)(c)', 'Sec. 64(2)'],
        hasVerify: true,
        verifyNote: 'Verify shortfall recovery & officer liability interplay with Sec. 64(2)/42.',
        options: [
          {
            id: 'a',
            label: 'No issue arises because Board pricing overrides registered valuer reports.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'Board pricing cannot undercut the registered valuer’s floor value.',
          },
          {
            id: 'b',
            label: 'Invalid to shortfall extent; recover gap; Sec. 64(2) default risk.',
            isCorrect: true,
            citation: 'Sec. 62(1)(c) · Sec. 64(2)',
            feedback:
              'Correct. Allotment is invalid to the extent of the deficiency; the company must recover the shortfall from the allottee, and directors face default exposure (cross-check Sec. 64(2) / Sec. 42 penalty provisions).',
          },
          {
            id: 'c',
            label: 'All shares convert automatically into redeemable preference shares at par.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'Underpriced allotments do not automatically convert into preference shares.',
          },
          {
            id: 'd',
            label: 'Registrar waives the price deficit automatically after 90 days of allotment.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'Time passing never cures an underpriced preferential allotment.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Preferential Allotment Compliance Checklist — Sec 62(1)(c)',
      content:
        'Approvals required before allotment: (1) Board recommendation; (2) Registered valuer’s report determining minimum issue price; (3) Special Resolution at GM specifying price, names of allottees, and consideration (Rule 13 disclosures). Post-allotment filing: PAS-3 within 15 days if Sec. 42 private placement route applies — otherwise 30 days (Sec. 39(4)).',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's preferential allotment checklist, verify SR + valuer report, and approve filing timelines.",
    decisions: [
      {
        id: 'sec-62c-bm-d1',
        prompt:
          "Handoff Check — Review the CM's Preferential Allotment Checklist. Are SR and valuer report included?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 62(1)(c)'],
        hasVerify: true,
        verifyNote: 'Confirm SR + registered valuer report prior to allotment.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject checklist; drop the registered valuer report for private companies.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'Private companies are NOT exempt from obtaining a registered valuer report.',
          },
          {
            id: 'b',
            label: 'Accept checklist: prior SR & registered valuer report confirmed.',
            isCorrect: true,
            citation: 'Sec. 62(1)(c)',
            feedback:
              'Correct. The CM properly captured the prior Special Resolution, registered valuer report, and Rule 13 allottee/price disclosures.',
          },
          {
            id: 'c',
            label: 'Replace the special resolution with an ordinary resolution before allotment.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'Sec. 62(1)(c) strictly mandates a Special Resolution (not Ordinary Resolution).',
          },
          {
            id: 'd',
            label: 'Allot shares immediately today and obtain shareholder approval next quarter.',
            isCorrect: false,
            citation: 'Sec. 62(1)(c)',
            feedback: 'The Special Resolution must be passed before the allotment occurs.',
          },
        ],
      },
      {
        id: 'sec-62c-bm-d2',
        prompt: 'Which next-steps sequence correctly closes the preferential allotment?',
        caseContext: 'BR → GM SR → PAS-3 (15 days Sec. 42 vs 30 days)',
        requiredCitations: ['Sec. 62(1)(c)', 'Sec. 42', 'PAS-3'],
        hasVerify: true,
        verifyNote: 'PAS-3 within 15 days (Sec. 42 private placement) vs 30 days otherwise.',
        options: [
          {
            id: 'a',
            label: 'Allot first, hold an informal promoter call, and file MGT-7 within 90 days.',
            isCorrect: false,
            citation: 'PAS-3',
            feedback: 'PAS-3 return of allotment — not MGT-7 — is required within 15/30 days.',
          },
          {
            id: 'b',
            label: 'BR + GM SR; PAS-3 in 15d (Sec. 42 private) or 30d otherwise.',
            isCorrect: true,
            citation: 'Sec. 42 · PAS-3 · Sec. 39(4)',
            feedback:
              'Correct. Board resolution authorises allotment following GM Special Resolution; file Form PAS-3 within 15 days if routed as private placement (Sec. 42), otherwise within 30 days of allotment.',
          },
          {
            id: 'c',
            label: 'File Form SH-7 within 30 days even when authorised capital stayed unchanged.',
            isCorrect: false,
            citation: 'Sec. 64 / PAS-3',
            feedback: 'SH-7 is for altering authorised capital; allotment requires Form PAS-3.',
          },
          {
            id: 'd',
            label: 'Pass BR only and wait for the annual audit report to disclose the investor.',
            isCorrect: false,
            citation: 'PAS-3',
            feedback: 'Waiting for the annual audit breaches the 15-day/30-day PAS-3 filing window.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-62c-bm-standalone-d1',
      prompt:
        'Standalone Board Review — What must precede a preferential allotment under Sec. 62(1)(c)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 62(1)(c)'],
      hasVerify: true,
      verifyNote: 'Sec 62(1)(c) SR + registered valuer report.',
      options: [
        {
          id: 'a',
          label: 'Only a Board resolution fixing price informally with the incoming investor.',
          isCorrect: false,
          citation: 'Sec. 62(1)(c)',
          feedback: 'Board approval alone cannot satisfy Sec. 62(1)(c).',
        },
        {
          id: 'b',
          label: 'Sec. 62(1)(c): prior SR + registered valuer report & terms.',
          isCorrect: true,
          citation: 'Sec. 62(1)(c)',
          feedback: 'Correct. Prior SR and registered valuer report are mandatory.',
        },
        {
          id: 'c',
          label: 'Ordinary resolution and a newspaper advertisement run for 14 clear days.',
          isCorrect: false,
          citation: 'Sec. 62(1)(c)',
          feedback: 'A Special Resolution — not OR or newspaper ads — is required.',
        },
        {
          id: 'd',
          label: 'Central Government consent obtained via Form INC-24 before Board review.',
          isCorrect: false,
          citation: 'INC-24',
          feedback: 'INC-24 is for voluntary company name change, not preferential allotment.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 62(1)(c)'],
  ledgerMutations: 'none',
};
