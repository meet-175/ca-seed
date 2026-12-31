import type { SecWiseModule } from './types';

export const SEC_72_MODULE: SecWiseModule = {
  id: 'sec-72',
  section: 'Sec 72',
  title: 'Power to Nominate (Form SH-13)',
  chapter: 'IV',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['sw-sec72'],
  entityContext: 'Aarav Technologies Private Limited · Shareholder nomination under Sec. 72(1)–(2)',
  cmPath: {
    briefing: 'A shareholder of Aarav wants to nominate a successor. Advise on the process.',
    decisions: [
      {
        id: 'sec-72-cm-d1',
        prompt: 'Who can nominate, using which form, and when do the nominee’s rights vest?',
        caseContext: 'Nomination form SH-13 & vesting on death under Sec. 72(1)',
        requiredCitations: ['Sec. 72(1)', 'Rule 19', 'SH-13'],
        hasVerify: true,
        verifyNote: 'Sec 72(1) & Rule 19 Form SH-13 (cancellation/variation: SH-14).',
        options: [
          {
            id: 'a',
            label: 'Only directors may nominate via Form MGT-14 with immediate voting rights.',
            isCorrect: false,
            citation: 'Sec. 72(1)',
            feedback: 'Every holder of shares or debentures may nominate via SH-13; rights vest only on death.',
          },
          {
            id: 'b',
            label: 'Sec. 72(1): any holder via SH-13; rights vest only on death.',
            isCorrect: true,
            citation: 'Sec. 72(1) · SH-13',
            feedback:
              'Correct. Every holder of shares or debentures may nominate in Form SH-13; the nominee has no rights during the nominator’s lifetime and becomes entitled to all rights on the nominator’s death.',
          },
          {
            id: 'c',
            label: 'Only joint holders may nominate via Form PAS-3 sharing equal dividends.',
            isCorrect: false,
            citation: 'Sec. 72(1)',
            feedback: 'Single or joint holders nominate via SH-13; nominee holds no lifetime dividend rights.',
          },
          {
            id: 'd',
            label: 'Any employee may nominate via Form SH-7 gaining half the voting power.',
            isCorrect: false,
            citation: 'Sec. 72(1)',
            feedback: 'Nomination applies to security holders via SH-13, not employees via SH-7.',
          },
        ],
      },
      {
        id: 'sec-72-cm-d2',
        prompt: 'What happens if the nominator survives the nominee?',
        caseContext: 'Automatic cancellation & fresh nomination right',
        requiredCitations: ['Sec. 72(2)'],
        hasVerify: true,
        verifyNote: 'Verify Sec. 72(2) & Rule 19 cancellation / SH-14 variation rules.',
        options: [
          {
            id: 'a',
            label: 'The deceased nominee’s legal heirs automatically inherit the nomination.',
            isCorrect: false,
            citation: 'Sec. 72(2)',
            feedback: 'The nomination does not pass to the predeceased nominee’s heirs.',
          },
          {
            id: 'b',
            label: 'Sec. 72(2): nomination auto-cancels; holder may nominate afresh.',
            isCorrect: true,
            citation: 'Sec. 72(2)',
            feedback:
              'Correct. If the nominator survives the nominee, the nomination is automatically cancelled and the holder may make a fresh nomination in Form SH-13.',
          },
          {
            id: 'c',
            label: 'All shares immediately escheat to the Central Government IEPF account.',
            isCorrect: false,
            citation: 'Sec. 72(2)',
            feedback: 'The surviving nominator retains full ownership of their shares.',
          },
          {
            id: 'd',
            label: 'The Board appoints a substitute nominee on behalf of the holder forever.',
            isCorrect: false,
            citation: 'Sec. 72(2)',
            feedback: 'Only the security holder decides whether to file a fresh nomination.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Nomination Record & Form SH-13 Checklist — Sec 72',
      content:
        'Holder may submit Form SH-13 (Rule 19) to nominate a successor for shares or debentures. Nominee holds zero rights during the nominator’s lifetime; full rights vest upon death (Sec. 72(1)). If nominee predeceases nominator, nomination auto-cancels and a fresh Form SH-13 may be lodged (variation/cancellation via SH-14). Register nomination in MGT-1.',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's Form SH-13 nomination checklist and confirm survivorship cancellation rules.",
    decisions: [
      {
        id: 'sec-72-bm-d1',
        prompt:
          "Handoff Check — Review the CM's Nomination Checklist. Is Form SH-13 correctly identified?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 72(1)', 'SH-13'],
        hasVerify: true,
        verifyNote: 'Confirm SH-13 nomination & lifetime non-vesting rule.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject note; replace Form SH-13 with Form SH-12 for nominations.',
            isCorrect: false,
            citation: 'Rule 19 / SH-13',
            feedback: 'Form SH-12 is for debenture trust deeds, not nominations (Form SH-13).',
          },
          {
            id: 'b',
            label: 'Accept checklist: Form SH-13 & death-only vesting accurate.',
            isCorrect: true,
            citation: 'Sec. 72(1) · SH-13',
            feedback:
              'Correct. Form SH-13 is the prescribed nomination form, and rights vest only upon the nominator’s death.',
          },
          {
            id: 'c',
            label: 'Grant the nominee AGM attendance rights immediately after filing SH-13.',
            isCorrect: false,
            citation: 'Sec. 72(1)',
            feedback: 'A nominee has no shareholder rights while the nominator is alive.',
          },
          {
            id: 'd',
            label: 'Require a Special Resolution at AGM before registering any SH-13 form.',
            isCorrect: false,
            citation: 'Sec. 72(1)',
            feedback: 'Shareholder nomination is a statutory individual right, not subject to AGM vote.',
          },
        ],
      },
      {
        id: 'sec-72-bm-d2',
        prompt: 'If the nominee dies before the nominator, how should the Board update the records?',
        caseContext: 'Cancellation & fresh nomination procedure',
        requiredCitations: ['Sec. 72(2)', 'Rule 19'],
        hasVerify: true,
        verifyNote: 'Nomination ceases on nominee’s prior death; record cancellation.',
        options: [
          {
            id: 'a',
            label: 'Keep the expired nomination active indefinitely on the member register.',
            isCorrect: false,
            citation: 'Sec. 72(2)',
            feedback: 'A nomination ceases to be valid once the nominee predeceases the nominator.',
          },
          {
            id: 'b',
            label: 'Mark nomination cancelled; allow fresh SH-13 filing anytime.',
            isCorrect: true,
            citation: 'Sec. 72(2) · Rule 19',
            feedback:
              'Correct. Record the nomination as ceased/invalid and advise the nominator they may submit a fresh nomination in Form SH-13 at any time.',
          },
          {
            id: 'c',
            label: 'Transfer ownership immediately to the deceased nominee’s spouse or child.',
            isCorrect: false,
            citation: 'Sec. 72(2)',
            feedback: 'Ownership remains completely with the surviving nominator.',
          },
          {
            id: 'd',
            label: 'File Form SH-7 with ROC within 30 days notifying nominee death.',
            isCorrect: false,
            citation: 'Sec. 64(1)',
            feedback: 'SH-7 is for share capital alterations, not individual nominations.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-72-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which form registers a shareholder nomination under Sec. 72(1)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 72(1)', 'SH-13'],
      hasVerify: true,
      verifyNote: 'Sec 72(1) & Rule 19 Form SH-13.',
      options: [
        {
          id: 'a',
          label: 'Form SH-1 (share certificate issue form filed with ROC in 30 days).',
          isCorrect: false,
          citation: 'SH-1',
          feedback: 'SH-1 is the share certificate form, not the nomination form.',
        },
        {
          id: 'b',
          label: 'Sec. 72(1): Form SH-13; rights vest solely on holder death.',
          isCorrect: true,
          citation: 'Sec. 72(1) · SH-13',
          feedback: 'Correct. Nominations are made in Form SH-13 and vest on death.',
        },
        {
          id: 'c',
          label: 'Form SH-7 (notice of alteration filed with Registrar within 30 days).',
          isCorrect: false,
          citation: 'SH-7',
          feedback: 'SH-7 reports share capital alteration, not shareholder nomination.',
        },
        {
          id: 'd',
          label: 'Form SH-4 (share transfer instrument executed by both parties now).',
          isCorrect: false,
          citation: 'SH-4',
          feedback: 'SH-4 is the share transfer deed, not a nomination form.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 72(1)–(2)'],
  ledgerMutations: 'none',
};
