import type { CompanyLedger, CorpRole, LedgerMutation } from '../../types/corp/companyLedger';

export interface Ch2DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface Ch2Decision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  options: Ch2DecisionOption[];
}

export interface Ch2Scenario {
  id: string;
  code: '2A' | '2B' | '2C' | '2D' | '2E';
  title: string;
  subtitle: string;
  briefing: string[];
  estimatedMinutes: number;
  lawRefIds: string[];
  mutationSummary: string;
  privateOnlyNotice?: boolean;
  draftPrompt?: {
    title: string;
    instructions: string;
    placeholder: string;
    requiredKeywords: { id: string; label: string; keywords: string[]; weight: number }[];
    modelAnswer: string;
  };
  decisions: Ch2Decision[];
}

export const CH2_SCENARIOS: Ch2Scenario[] = [
  {
    id: 'ch2-2a-sec8',
    code: '2A',
    title: 'Section 8 Not-for-Profit Company',
    subtitle: 'SPICe+ (INC-32) incorporation (INC-12 for conversion u/s 8(5)), profit bar & Sec. 8(4) revocation',
    briefing: [
      'Founders approach your desk to incorporate a new Section 8 not-for-profit company for a charitable education and social welfare initiative.',
      'Since Feb 2020 (G.S.R. 128(E)), new Section 8 companies incorporate directly via SPICe+ (INC-32) — Form INC-12 applies only to existing companies converting into Section 8 u/s 8(5) & Rule 20. Draft the mandatory licence conditions and resolve the compliance decisions below.',
    ],
    estimatedMinutes: 10,
    lawRefIds: ['sec8-license', 'sec8-4-revocation'],
    mutationSummary: 'Sets identity.sec8License = true (when live & SPICe+ Sec. 8 draft passes)',
    privateOnlyNotice: true,
    draftPrompt: {
      title: 'Draft Key Section 8 Licence Declaration Clauses (SPICe+ / INC-12 for Conversion)',
      instructions:
        'Draft a concise licence declaration covering charitable object, profit application, dividend prohibition, and prior CG approval for MOA alteration. Note SPICe+ (INC-32) for new companies vs Form INC-12 for conversion of existing companies.',
      placeholder:
        'The proposed company incorporates via SPICe+ (INC-32) under Sec. 8(1) of the Companies Act, 2013 to promote charitable/education objects...',
      requiredKeywords: [
        { id: 'inc12', label: 'SPICe+ (INC-32) / CG Licence', keywords: ['spice', 'inc-32', 'inc-12', 'licence', 'license', 'central government'], weight: 5 },
        { id: 'object', label: 'Charitable / Welfare Object', keywords: ['charitable', 'education', 'social welfare', 'object'], weight: 5 },
        { id: 'profits', label: 'Apply Profits Only to Object', keywords: ['profits', 'income', 'promoting', 'apply'], weight: 5 },
        { id: 'dividend', label: 'No Dividend Prohibition', keywords: ['dividend', 'prohibit', 'no dividend', 'not pay'], weight: 5 },
      ],
      modelAnswer:
        'For a new Section 8 company, the application is filed directly via SPICe+ (INC-32) under Sec. 8(1) (Form INC-12 applies only to existing companies converting into Sec. 8 u/s 8(5) & Rule 20) to promote charitable and educational objects. All profits and income shall be applied solely towards promoting its objects, and the payment of any dividend to members is strictly prohibited. The Memorandum and Articles shall not be altered without prior approval of the Central Government.',
    },
    decisions: [
      {
        id: 'ch2-2a-d1',
        prompt: 'What are the mandatory statutory requirements to register a new Section 8 not-for-profit company?',
        caseContext: 'New charitable education entity applying for Sec. 8 registration',
        requiredCitations: ['Sec. 8(1)', 'SPICe+ (INC-32)'],
        options: [
          {
            id: 'a',
            label: 'Incorporate via SPICe+ (INC-32) (INC-12 only for u/s 8(5) conversion), charitable objects, no dividends.',
            isCorrect: true,
            citation: 'Sec. 8(1) & SPICe+ (INC-32)',
            feedback: 'Correct. Since Feb 2020 (G.S.R. 128(E)), new Sec. 8 companies incorporate directly via SPICe+ (INC-32); Form INC-12 applies only to existing companies converting into Sec. 8 u/s 8(5) + Rule 20. Profits must go solely to objects with zero dividends.',
          },
          {
            id: 'b',
            label: 'File Form INC-20A directly with ROC and distribute 50% surplus profits to founders annually.',
            isCorrect: false,
            citation: 'INC-20A',
            feedback: 'Incorrect. INC-20A is a commencement declaration; Sec. 8 prohibits distributing profits/dividends to members.',
          },
          {
            id: 'c',
            label: 'Pass a Board resolution alone without licence, allowing limited dividend payouts once reserves cross ₹10 lakh.',
            isCorrect: false,
            citation: 'Sec. 8(1)',
            feedback: 'Incorrect. A Sec. 8 company requires a CG licence and cannot pay dividends regardless of reserve size.',
          },
          {
            id: 'd',
            label: 'Register as a Small Company u/s 2(85) and self-declare charitable tax exemption without any CG licence.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Sec. 8 companies are expressly excluded from Small Company status and require CG licensing.',
          },
        ],
      },
      {
        id: 'ch2-2a-d2',
        prompt: 'Can a Section 8 company pay dividends or alter its MOA to drop the charitable object without Central Government approval?',
        caseContext: 'Board asks to remove Sec. 8 restriction and pay modest member dividends',
        requiredCitations: ['Sec. 8(4)', 'Sec. 8(6)'],
        hasVerify: true,
        verifyNote: 'Sec 8(4) revocation grounds and effects — cross-check with Sec. 8(6).',
        options: [
          {
            id: 'a',
            label: 'No — u/s 8(4), breach/fraud/failure triggers licence revocation; dividends and unilateral MOA edits are barred.',
            isCorrect: true,
            citation: 'Sec. 8(4)',
            feedback: 'Correct. Dividends are banned and MOA alteration requires prior CG approval. Violation, fraudulent activity, contravention, or inability to serve purpose can trigger revocation. Cross-check Sec. 8(4) vs 8(6) numbering.',
          },
          {
            id: 'b',
            label: 'Yes — a Special Resolution alone allows deleting the charitable object and declaring regular member dividends.',
            isCorrect: false,
            citation: 'Sec. 8(4)',
            feedback: 'Incorrect. An SR alone cannot override the CG licence restriction or dividend prohibition under Sec. 8.',
          },
          {
            id: 'c',
            label: 'Yes — dividends up to 5% of surplus income are permitted once audited statements receive AGM adoption.',
            isCorrect: false,
            citation: 'Sec. 8(1)',
            feedback: 'Incorrect. There is no 5% dividend exception for Sec. 8 companies; dividends are strictly prohibited.',
          },
          {
            id: 'd',
            label: 'No — licence revocation applies strictly on voluntary winding up petitions filed by unpaid trade creditors.',
            isCorrect: false,
            citation: 'Sec. 8(6)',
            feedback: 'Incorrect. CG may revoke the licence for contravention of licence conditions, fraud, or acting prejudicial to public interest.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch2-2b-sec12',
    code: '2B',
    title: 'Registered Office Shifting (Sec. 12)',
    subtitle: 'Intra-State INC-22, inter-State INC-23 (Rule 30 VERIFY) & Sec. 12(3) display rules',
    briefing: [
      'Aarav is expanding operations and asks how to shift its registered office first within the same State and then across State borders, plus what must be displayed outside the office.',
      'Completing this scenario updates identity.registeredOfficeAddress on the live Company Ledger.',
    ],
    estimatedMinutes: 10,
    lawRefIds: ['sec12-1-3-ro', 'sec12-4-same-state', 'sec12-5-rule30'],
    mutationSummary: 'Updates identity.registeredOfficeAddress (and state if inter-State)',
    decisions: [
      {
        id: 'ch2-2b-d1',
        prompt: 'The company shifts its registered office from one city to another within the same State and same ROC (AOA specifies city). What is required?',
        caseContext: 'Ahmedabad → Vadodara (same State: Gujarat, same ROC)',
        requiredCitations: ['Sec. 12(4)', 'INC-22'],
        options: [
          {
            id: 'a',
            label: 'Pass SR (where AOA/local limits change) and file Form INC-22 within 30 days of change u/s 12(4).',
            isCorrect: true,
            citation: 'Sec. 12(4) & Form INC-22',
            feedback: 'Correct. Shifting outside city local limits within the same State/ROC requires a Special Resolution (and AOA edit if specified) plus Form INC-22 filed within 30 days.',
          },
          {
            id: 'b',
            label: 'File Form INC-23 with NCLT alone and skip filing Form INC-22 entirely.',
            isCorrect: false,
            citation: 'INC-23',
            feedback: 'Incorrect. Same-State, same-ROC shifting does not require INC-23; INC-22 is mandatory within 30 days.',
          },
          {
            id: 'c',
            label: 'Pass a Board resolution alone without any SR or ROC notice while staying within Gujarat.',
            isCorrect: false,
            citation: 'Sec. 12(4)',
            feedback: 'Incorrect. Board resolution alone applies only within local limits of the same city/town/village.',
          },
          {
            id: 'd',
            label: 'File Form MGT-7 within 60 days of the annual general meeting to update the registered office address.',
            isCorrect: false,
            citation: 'MGT-7',
            feedback: 'Incorrect. MGT-7 is the annual return; office changes require Form INC-22 within 30 days.',
          },
        ],
      },
      {
        id: 'ch2-2b-d2',
        prompt: 'The company proposes shifting its registered office from Gujarat to Maharashtra (across States). Which approval and form apply?',
        caseContext: 'Gujarat (ROC Ahmedabad) → Maharashtra (ROC Mumbai)',
        requiredCitations: ['Sec. 12(5)', 'Rule 30', 'INC-23'],
        hasVerify: true,
        verifyNote: 'Sec 12(5) registered office change and Rule 30 INC-23 procedure.',
        options: [
          {
            id: 'a',
            label: 'SR plus Form INC-23 with RD/NCLT approval u/s 12(5), followed by INC-22.',
            isCorrect: true,
            citation: 'Sec. 12(5) & Rule 30',
            feedback: 'Correct. Inter-State shifts alter the MOA state clause and require SR plus Form INC-23 approval (RD/NCLT jurisdiction and notice rules flagged VERIFY under Rule 30), followed by INC-22.',
          },
          {
            id: 'b',
            label: 'Ordinary Resolution and direct Form INC-22 within 15 days without any RD/NCLT confirmation.',
            isCorrect: false,
            citation: 'Sec. 12(5)',
            feedback: 'Incorrect. Inter-State shifting cannot be completed via OR and INC-22 alone; prior approval via INC-23 is mandatory.',
          },
          {
            id: 'c',
            label: 'Circular Board resolution and Form DIR-12 notice within 30 days of move.',
            isCorrect: false,
            citation: 'DIR-12',
            feedback: 'Incorrect. DIR-12 is for director/KMP changes, not inter-State registered office relocation.',
          },
          {
            id: 'd',
            label: 'Simple email intimation to creditors followed by Form ADT-1 approval at the next annual audit cycle.',
            isCorrect: false,
            citation: 'ADT-1',
            feedback: 'Incorrect. ADT-1 relates to auditor appointment; inter-State shifts require Form INC-23 under Rule 30.',
          },
        ],
      },
      {
        id: 'ch2-2b-d3',
        prompt: 'Which operational and exterior display requirements apply to the registered office under Sec. 12(1)–(3)?',
        caseContext: 'Compliance audit inspection at new office premises',
        requiredCitations: ['Sec. 12(1)', 'Sec. 12(3)'],
        options: [
          {
            id: 'a',
            label: 'Receive communications at all times and display name, address, and CIN on outside board u/s 12(3).',
            isCorrect: true,
            citation: 'Sec. 12(1)–(3)',
            feedback: 'Correct. Under Sec. 12(1)–(3), the office must be capable of receiving/acknowledging notices continuously and paint/affix name, address, and CIN (plus contact details on stationery).',
          },
          {
            id: 'b',
            label: 'Display only the logo outdoors; keep address and CIN confidential inside.',
            isCorrect: false,
            citation: 'Sec. 12(3)',
            feedback: 'Incorrect. Sec. 12(3) mandates conspicuous exterior display of the name and registered office address.',
          },
          {
            id: 'c',
            label: 'Open the office only during AGM week since physical postal service is no longer legally valid.',
            isCorrect: false,
            citation: 'Sec. 12(1)',
            feedback: 'Incorrect. The registered office must remain capable of receiving and acknowledging communications at all times.',
          },
          {
            id: 'd',
            label: 'Paint only the managing director’s name and residential PAN outside the main corporate office.',
            isCorrect: false,
            citation: 'Sec. 12(3)',
            feedback: 'Incorrect. Corporate name, address, and CIN—not personal director PAN—must be displayed.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch2-2c-sec13',
    code: '2C',
    title: 'MOA Alteration (Sec. 13)',
    subtitle: 'Name change (Sec. 13(2) / INC-24 VERIFY) & core MOA clause alteration conditions',
    briefing: [
      'Aarav plans to rebrand its corporate name and broaden its technology objects clause in the Memorandum of Association.',
      'Completing this scenario correctly updates identity.name (and CIN segment if applicable) on the live Company Ledger.',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec13-1-alteration', 'sec13-2-cg-approval'],
    mutationSummary: 'Updates identity.name (and preserves PTC/LTD CIN entity segment)',
    decisions: [
      {
        id: 'ch2-2c-d1',
        prompt: 'The company intends to change its name voluntarily (not merely adding/deleting "Private"). What approval and filing apply?',
        caseContext: 'Voluntary rebranding after RUN name reservation',
        requiredCitations: ['Sec. 13(2)', 'INC-24'],
        hasVerify: true,
        verifyNote: 'Sec 13(2) requirement to obtain CG approval for name change.',
        options: [
          {
            id: 'a',
            label: 'Pass SR, obtain CG approval u/s 13(2), and file Form INC-24 within 30 days of SR.',
            isCorrect: true,
            citation: 'Sec. 13(2) & Form INC-24',
            feedback: 'Correct. Voluntary name change needs SR plus written CG approval (delegated to ROC) and Form INC-24 filing within 30 days of SR. Rule 29/Sec. 13(2) timing remains marked VERIFY.',
          },
          {
            id: 'b',
            label: 'Pass a Board resolution alone and print the new name without any CG or ROC filing.',
            isCorrect: false,
            citation: 'Sec. 13(2)',
            feedback: 'Incorrect. Board approval alone cannot alter the MOA name clause.',
          },
          {
            id: 'c',
            label: 'Pass an Ordinary Resolution and file Form INC-22 within 15 days.',
            isCorrect: false,
            citation: 'INC-22',
            feedback: 'Incorrect. INC-22 is for registered office changes; name changes require SR and INC-24.',
          },
          {
            id: 'd',
            label: 'File Form PAS-3 within 60 days after passing a postal ballot without obtaining Central Government approval.',
            isCorrect: false,
            citation: 'PAS-3',
            feedback: 'Incorrect. PAS-3 is a return of allotment of shares, unrelated to MOA name alteration.',
          },
        ],
      },
      {
        id: 'ch2-2c-d2',
        prompt: 'Which set accurately identifies the core MOA clauses and alteration conditions governed by Sec. 13?',
        caseContext: 'Reviewing objects, capital, liability, and trust-endowment disclosures',
        requiredCitations: ['Sec. 13(1)', 'Sec. 13(8)'],
        options: [
          {
            id: 'a',
            label: 'Name, registered office, objects, capital, liability, and trust/transfer conditions governed by SR u/s 13.',
            isCorrect: true,
            citation: 'Sec. 13(1) & (6)–(8)',
            feedback: 'Correct. Sec. 13 governs altering name, registered office, objects (with Sec. 13(8) rules where public funds remain unutilised), liability, capital (read with Sec. 61), and applicable trust/transfer conditions.',
          },
          {
            id: 'b',
            label: 'Only director remuneration caps and quarterly dividend policies amended by simple Board consent.',
            isCorrect: false,
            citation: 'Sec. 13(1)',
            feedback: 'Incorrect. Remuneration caps and dividend policies are not MOA clauses under Sec. 13.',
          },
          {
            id: 'c',
            label: 'Only bank signatories and statutory auditor rotation cycles altered via Form ADT-1.',
            isCorrect: false,
            citation: 'ADT-1',
            feedback: 'Incorrect. Those are operational/audit items, not MOA clauses under Sec. 13.',
          },
          {
            id: 'd',
            label: 'Only internal HR leave policies and employee stock vesting schedules registered under Form SH-7 filing.',
            isCorrect: false,
            citation: 'SH-7',
            feedback: 'Incorrect. Internal HR policies sit outside the Memorandum of Association.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch2-2d-sec16',
    code: '2D',
    title: 'Name Rectification (Sec. 16)',
    subtitle: 'Central Government direction — 3-month compliance window',
    briefing: [
      'A registered trademark holder complained that a newly incorporated company’s name closely resembles its mark. The Central Government has issued a rectification direction under Sec. 16.',
      'This scenario logs a statutory note in the Company Ledger without altering Aarav’s legal name unless explicitly chosen.',
    ],
    estimatedMinutes: 5,
    lawRefIds: ['sec16-name-rectification'],
    mutationSummary: 'Logs Sec. 16 rectification compliance record in eventLog & roleHistory',
    decisions: [
      {
        id: 'ch2-2d-d1',
        prompt: 'The Central Government directs the company to change its name because it resembles an existing company or trademark. What timeline applies?',
        caseContext: 'CG Rectification Direction received under Sec. 16(1)',
        requiredCitations: ['Sec. 16', 'INC-24'],
        hasVerify: true,
        verifyNote: 'Sec 16 CG direction to rectify name — 3-month window.',
        options: [
          {
            id: 'a',
            label: 'File Form INC-24 within 3 months of the CG direction u/s 16, not 30 days from SR.',
            isCorrect: true,
            citation: 'Sec. 16 & Form INC-24',
            feedback: 'Correct. Under Sec. 16(1), the company gets 3 months from the CG direction to rectify its name via Ordinary Resolution and file Form INC-24 (flagged VERIFY for post-2020 Sec. 16(3) rules).',
          },
          {
            id: 'b',
            label: 'Ignore the direction until the next AGM pending a final civil court decree order.',
            isCorrect: false,
            citation: 'Sec. 16',
            feedback: 'Incorrect. CG directions under Sec. 16 are binding statutory mandates with a 3-month deadline.',
          },
          {
            id: 'c',
            label: 'File Form INC-24 within 30 days of Board meeting without CG deadline.',
            isCorrect: false,
            citation: 'INC-24',
            feedback: 'Incorrect. The 30-day SR window belongs to voluntary Sec. 13 name changes, not CG-directed Sec. 16 rectifications.',
          },
          {
            id: 'd',
            label: 'File Form INC-27 within 15 days to convert into a public company instead of changing the name.',
            isCorrect: false,
            citation: 'INC-27',
            feedback: 'Incorrect. Converting entity type does not cure a resembling name under Sec. 16.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch2-2e-sec19-20',
    code: '2E',
    title: 'Subsidiary Shares (Sec. 19) & Service (Sec. 20)',
    subtitle: 'Sec. 19(1) holding-company shareholding bar & Sec. 20(2) deemed service',
    briefing: [
      'A subsidiary asks whether it may hold shares in its holding company, while the Company Secretary asks how to handle an AGM notice returned undelivered by speed post.',
      'This scenario logs a Chapter II compliance review entry in the Company Ledger.',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec19-1-subsidiary-shares', 'sec20-2-deemed-service'],
    mutationSummary: 'Logs Sec. 19 / Sec. 20 compliance check entry in eventLog & roleHistory',
    decisions: [
      {
        id: 'ch2-2e-d1',
        prompt: 'Under Sec. 19(1), what is the rule governing a subsidiary holding shares in its holding company?',
        caseContext: 'Proposed cross-holding structure between Holding Co. and Subsidiary',
        requiredCitations: ['Sec. 19(1)'],
        hasVerify: true,
        verifyNote: 'Sec 19(1) subsidiary shareholding in holding company ceiling and private-subsidiary exemption.',
        options: [
          {
            id: 'a',
            label: 'Only within exceptions/1-yr disposal u/s 19(1).',
            isCorrect: true,
            citation: 'Sec. 19(1)',
            feedback: 'Correct as scoped for verification. Sec. 19(1) bars fresh shareholding except as legal representative, trustee, or pre-existing holding; re-check the 1-year disposal note, ceiling, and private-subsidiary exemption flagged VERIFY.',
          },
          {
            id: 'b',
            label: 'Unrestricted whenever both companies share common statutory auditors and pass Board consent.',
            isCorrect: false,
            citation: 'Sec. 19(1)',
            feedback: 'Incorrect. Sec. 19(1) generally prohibits cross-holding by a subsidiary in its holding company.',
          },
          {
            id: 'c',
            label: 'Allowed up to 49% paid-up capital with full unrestricted voting rights at parent company meetings.',
            isCorrect: false,
            citation: 'Sec. 19(1)',
            feedback: 'Incorrect. There is no 49% threshold; even pre-existing holdings carry restricted voting rights (only as trustee/legal rep).',
          },
          {
            id: 'd',
            label: 'Mandated automatically whenever a holding company raises fresh capital via private placement equity offer.',
            isCorrect: false,
            citation: 'Sec. 19(1)',
            feedback: 'Incorrect. Subsidiaries are barred from being allotted shares in the holding company except within statutory exceptions.',
          },
        ],
      },
      {
        id: 'ch2-2e-d2',
        prompt: 'Under Sec. 20, if a document sent by post/courier/electronic mode to the registered office is returned undelivered, is service valid?',
        caseContext: 'Statutory notice returned "refused / unclaimed" after dispatch',
        requiredCitations: ['Sec. 20(2)', 'Rule 35'],
        hasVerify: true,
        verifyNote: 'Sec 20(2) deemed service on non-delivery.',
        options: [
          {
            id: 'a',
            label: 'Yes — deemed valid u/s 20(2) once prescribed post/electronic dispatch plus website/office notice follows.',
            isCorrect: true,
            citation: 'Sec. 20(2)',
            feedback: 'Correct. Proper dispatch via registered/speed post, courier, or electronic mode followed by prescribed website/office-notice procedure establishes valid service even if returned undelivered. Confirm Rule 35 exact terms.',
          },
          {
            id: 'b',
            label: 'No — service is never valid unless the recipient signs a physical stamp paper acknowledgement receipt.',
            isCorrect: false,
            citation: 'Sec. 20(2)',
            feedback: 'Incorrect. Refusal or unclaimed return cannot defeat statutory service once proper dispatch is completed.',
          },
          {
            id: 'c',
            label: 'No — documents may only be served in person by a High Court bailiff during official weekday hours.',
            isCorrect: false,
            citation: 'Sec. 20(1)',
            feedback: 'Incorrect. Sec. 20 explicitly permits post, courier, and electronic modes.',
          },
          {
            id: 'd',
            label: 'Yes — posting a casual message in a private chat group alone substitutes for all Sec. 20 formal modes.',
            isCorrect: false,
            citation: 'Sec. 20(2)',
            feedback: 'Incorrect. Informal chat messages do not satisfy Sec. 20 and Rule 35 service modes.',
          },
        ],
      },
    ],
  },
];

export const CH2_TOTAL_DECISIONS = CH2_SCENARIOS.reduce((sum, s) => sum + s.decisions.length, 0);

// ============================================================================
// Ledger Mutation Builders (Chapter II ONLY — Chapter I NEVER mutates ledger)
// ============================================================================

export function isCompanyIncorporated(identity: CompanyLedger['identity']): boolean {
  const raw = identity.incorporationDate?.trim();
  return Boolean(raw && raw.toUpperCase() !== 'PENDING');
}

export function buildCh2LedgerMutations(
  ledger: CompanyLedger,
  params: {
    scenarioId: Ch2Scenario['id'];
    role: CorpRole;
    eventDate: string;
    scoreTotal: number;
    passed: boolean;
    draftPassed?: boolean;
    newOfficeAddress?: string;
    newState?: string;
    newCompanyName?: string;
  }
): LedgerMutation[] {
  const { scenarioId, role, eventDate, scoreTotal, passed, draftPassed } = params;
  const alreadyIncorporated = isCompanyIncorporated(ledger.identity);

  // Sec. 8 licence is granted before registration under Sec. 8(1):
  // guard against mutating any already-incorporated company ledger.
  if (scenarioId === 'ch2-2a-sec8' && alreadyIncorporated) {
    return [];
  }

  const baseRoleRecord = {
    assignmentId: scenarioId,
    role,
    completedAt: eventDate,
    score: {
      legalAccuracy: Math.min(20, Math.round(scoreTotal * 0.2)),
      proceduralSequence: Math.min(20, Math.round(scoreTotal * 0.2)),
      documentAccuracy: Math.min(20, Math.round(scoreTotal * 0.2)),
      deadlineAccuracy: Math.min(20, Math.round(scoreTotal * 0.2)),
      finalCompliance: Math.min(20, Math.round(scoreTotal * 0.2)),
      total: scoreTotal,
      passed,
      notes: {
        legalAccuracy: 'Chapter II statutory citations checked.',
        proceduralSequence: 'Statutory sequence evaluated.',
        documentAccuracy: draftPassed ? 'INC-12 draft clauses verified.' : 'Decision document accuracy recorded.',
        deadlineAccuracy: 'Filing timelines checked against Act/Rules.',
        finalCompliance: passed ? 'Passed 7/10 Honours benchmark.' : 'Below 65/100 or rubric minimum.',
      },
    },
    summary: `Completed ${scenarioId} (${scoreTotal}/100)`,
    outcome: (passed ? 'compliant' : 'failed') as 'compliant' | 'failed',
  };

  if (scenarioId === 'ch2-2a-sec8') {
    const canGrantPreInc = !isCompanyIncorporated(ledger.identity);
    const grantLicense = canGrantPreInc && passed && Boolean(draftPassed);
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: grantLicense
          ? 'Sec. 8 Licence Recorded (SPICe+ INC-32)'
          : 'Sec. 8 Scenario Attempted (No Licence)',
        detail: grantLicense
          ? 'Sec. 8 charitable object, profit application, and no-dividend clauses verified via SPICe+ (INC-32); identity.sec8License set to true. (INC-12 applies only to u/s 8(5) conversions.)'
          : 'Already incorporated or threshold not met; identity.sec8License unchanged.',
        patch: (current) => ({
          identity:
            !isCompanyIncorporated(current.identity) && grantLicense
              ? { ...current.identity, sec8License: true }
              : current.identity,
          roleHistory: [baseRoleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  if (scenarioId === 'ch2-2b-sec12') {
    const nextAddress =
      params.newOfficeAddress?.trim() || 'Plot 42, Alkapuri Business District, Vadodara, Gujarat 390007';
    const nextState = params.newState?.trim() || ledger.identity.state;
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: passed ? 'Registered Office Updated (Sec. 12)' : 'Sec. 12 Scenario Attempted',
        detail: passed
          ? `Registered office updated to ${nextAddress} (${nextState}).`
          : 'Did not pass threshold; registered office unchanged.',
        patch: (current) => ({
          identity: passed
            ? {
                ...current.identity,
                registeredOfficeAddress: nextAddress,
                state: nextState,
              }
            : current.identity,
          roleHistory: [baseRoleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  if (scenarioId === 'ch2-2c-sec13') {
    const nextName =
      params.newCompanyName?.trim() ||
      (ledger.identity.type === 'Public' ? 'Aarav Mobility Limited' : 'Aarav Mobility Private Limited');
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: passed ? 'Company Name Altered (Sec. 13)' : 'Sec. 13 Scenario Attempted',
        detail: passed
          ? `Corporate name updated to ${nextName} (CIN segment preserved: ${ledger.identity.cin}).`
          : 'Did not pass threshold; company name unchanged.',
        patch: (current) => ({
          identity: passed
            ? {
                ...current.identity,
                name: nextName,
              }
            : current.identity,
          roleHistory: [baseRoleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  return [
    {
      actorRole: role,
      assignmentId: scenarioId,
      action: passed ? `Completed ${scenarioId} (Ch II)` : `Attempted ${scenarioId} (Ch II)`,
      detail: `Chapter II compliance review logged (${scoreTotal}/100).`,
      patch: (current) => ({
        roleHistory: [baseRoleRecord, ...current.roleHistory],
      }),
    },
  ];
}
