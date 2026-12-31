import { ClauseCase } from '../../types/clauseChecker';

export const professionalEthicsData: ClauseCase[] = [
  {
    id: 'eth-1',
    level: 'CA_FINAL',
    title: 'Relative as Director',
    context: 'CA A is offered the statutory audit of XYZ Pvt Ltd.',
    snippets: [
      {
        id: 's1',
        text: "CA A's wife is an Executive Director in XYZ Pvt Ltd.",
      },
      {
        id: 's2',
        text: 'CA A holds no shares or financial interest in the company.',
      },
    ],
    verdictQuestion: 'Can CA A accept the statutory audit?',
    verdictOptions: [
      { id: 'v1', text: 'Guilty if Accepted' },
      { id: 'v2', text: 'Permissible' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which provision is violated if CA A accepts?',
    citationOptions: [
      {
        id: 'c1',
        text: 'First Schedule, Part I, Clause (9) read with Sec 141(3)(f)',
      },
      { id: 'c2', text: 'First Schedule, Part I, Clause (4) read with Section 141(3)(e) restrictions' },
      { id: 'c3', text: 'First Schedule, Part I, Clause (8) prior communication mandate rules' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What must CA A do?',
    consequenceOptions: [
      { id: 'a1', text: 'Accept the engagement after filing a written disclosure with the Board and the Audit Committee chair.' },
      {
        id: 'a2',
        text: 'Decline the audit; relative being a director disqualifies him under Sec 141(3)(f).',
      },
      {
        id: 'a3',
        text: 'Accept the engagement provided his wife abstains from voting on auditor remuneration at Board meetings.',
      },
    ],
    correctConsequenceId: 'a2',
    trapAlert:
      'First Schedule Clause (4) is partnership with non-CAs; Second Schedule Clause (4) covers substantial interest of self/firm/partner. Relative as director triggers Sec 141(3)(f) -> First Schedule Part I Clause (9).',
    statutoryBasis:
      'First Schedule, Part I, Clause (9) of the CA Act, 1949 read with Section 141(3)(f) of the Companies Act, 2013.',
  },
  {
    id: 'eth-2',
    level: 'CA_FINAL',
    title: 'Indebtedness to Client',
    context: 'CA B is offered the statutory audit of Alpha Finance Ltd. (an NBFC).',
    snippets: [
      {
        id: 's1',
        text: 'CA B has an outstanding personal car loan of ₹6,00,000 from Alpha Finance Ltd.',
      },
      {
        id: 's2',
        text: 'The loan was sanctioned at standard commercial interest rates.',
      },
    ],
    verdictQuestion: 'Is CA B guilty if he accepts the audit?',
    verdictOptions: [
      { id: 'v1', text: 'Guilty' },
      { id: 'v2', text: 'Not Guilty' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which provision governs indebtedness?',
    citationOptions: [
      {
        id: 'c1',
        text: 'Second Schedule, Part II, Clause (1) (Council Guidelines Ch. X & Sec 141(3)(d)(ii))',
      },
      { id: 'c2', text: 'First Schedule, Part I, Clause (8) read with Council General Guidelines on fees & rotation' },
      { id: 'c3', text: 'First Schedule, Part I, Clause (10) read with Regulation 192 & Sec 141(3)(g) ceilings' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion:
      'Why does the commercial-rate exception not save CA B?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Indebtedness exceeds ₹5,00,000, and the ordinary-course exemption applies only to banking companies, not NBFCs.',
      },
      {
        id: 'a2',
        text: 'Any personal or vehicle loan above ₹10,000 from any banking or non-banking financial institution is prohibited unconditionally.',
      },
      {
        id: 'a3',
        text: 'Chartered Accountants in full-time practice are barred from availing retail vehicle loans from any regulated finance entity.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'ICAI Council Guidelines (Ch. X) cap non-statutory indebtedness at ₹1,00,000, while Sec 141(3)(d)(ii) caps company indebtedness at ₹5,00,000—and NBFCs do NOT get the banking company exemption.',
    statutoryBasis:
      'Second Schedule, Part II, Clause (1) of the CA Act, 1949 read with Council General Guidelines, 2008 (Ch. X) and Sec 141(3)(d)(ii).',
  },
  {
    id: 'eth-3',
    level: 'CA_FINAL',
    title: 'Communication with Previous Auditor',
    context: 'CA C has been approached by a new corporate audit client.',
    snippets: [
      {
        id: 's1',
        text: 'The client asks CA C to take over the statutory audit from CA D immediately.',
      },
      {
        id: 's2',
        text: 'CA C accepts the engagement and begins audit fieldwork the next day without writing to CA D.',
      },
    ],
    verdictQuestion: 'Is CA C guilty of professional misconduct?',
    verdictOptions: [
      { id: 'v1', text: 'Guilty' },
      { id: 'v2', text: 'Not Guilty' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which clause applies?',
    citationOptions: [
      { id: 'c1', text: 'First Schedule, Part I, Clause (8)' },
      { id: 'c2', text: 'First Schedule, Part I, Clause (11)' },
      { id: 'c3', text: 'Second Schedule, Part I, Clause (2)' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What should CA C have done?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Communicated with CA D in writing (with positive proof of delivery) before accepting the appointment.',
      },
      {
        id: 'a2',
        text: 'Spoken with CA D by telephone and recorded a dated verbal no-objection summary inside the engagement acceptance working paper.',
      },
      {
        id: 'a3',
        text: 'Sent a formal written letter via registered post within 30 days after completing fieldwork and signing the Independent Auditor’s Report.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Previous auditor communication is First Schedule, Part I, Clause (8)—not Clause (11) [other business/occupation]. Positive evidence of delivery (RPAD/acknowledgment) is mandatory.',
    statutoryBasis:
      'First Schedule, Part I, Clause (8) of the Chartered Accountants Act, 1949.',
  },
  {
    id: 'eth-4',
    level: 'CA_FINAL',
    title: 'Contingent Fees',
    context: 'CA E is negotiating fees for a tax audit.',
    snippets: [
      {
        id: 's1',
        text: 'The client offers CA E 10% of the tax refund amount as his audit fee.',
      },
    ],
    verdictQuestion: 'Is CA E guilty if he accepts this fee arrangement?',
    verdictOptions: [
      { id: 'v1', text: 'Guilty' },
      { id: 'v2', text: 'Not Guilty' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which clause applies?',
    citationOptions: [
      { id: 'c1', text: 'First Schedule, Part I, Clause (10)' },
      { id: 'c2', text: 'Second Schedule, Part I, Clause (1)' },
      { id: 'c3', text: 'Second Schedule, Part I, Clause (3)' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What is the correct fee basis?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Fee should be based on time and skill, not contingent on the outcome.',
      },
      { id: 'a2', text: 'Fee may be contingent on tax refund outcomes whenever disclosed clearly inside Form 3CD and the letter.' },
      { id: 'a3', text: 'Fee may be contingent on tax savings whenever the assignment relates solely to tax audit under Sec 44AB.' },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Charging fees based on a percentage of profits or contingent on findings/results (outside specific permitted Regulation 192 exceptions like receiver/liquidator) is prohibited under Clause (10).',
    statutoryBasis:
      'First Schedule, Part I, Clause (10) of the Chartered Accountants Act, 1949.',
  },
  {
    id: 'eth-5',
    level: 'CA_FINAL',
    title: 'Gross Negligence',
    context: 'CA F conducted the statutory audit of a company.',
    snippets: [
      {
        id: 's1',
        text: 'CA F failed to obtain external bank confirmations or verify ₹50 Crore in fixed deposits.',
      },
      {
        id: 's2',
        text: 'The FD receipts were forged by management and the deposits did not exist.',
      },
    ],
    verdictQuestion: 'Is CA F guilty of professional misconduct?',
    verdictOptions: [
      { id: 'v1', text: 'Guilty' },
      { id: 'v2', text: 'Not Guilty' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which clause applies?',
    citationOptions: [
      { id: 'c1', text: 'Second Schedule, Part I, Clause (7)' },
      { id: 'c2', text: 'Second Schedule, Part I, Clause (2)' },
      { id: 'c3', text: 'First Schedule, Part I, Clause (7)' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What is the key basis for holding CA F guilty?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Failure to exercise due diligence and obtain external confirmations (SA 505) amounts to gross negligence.',
      },
      {
        id: 'a2',
        text: 'A statutory auditor acts as an absolute insurer guaranteeing detection of every concealed management fraud or forgery regardless of audit scope.',
      },
      {
        id: 'a3',
        text: 'He failed to separately disclose the missing fixed deposit certificates under Clause 3(i) of CARO 2020 relating to tangible fixed assets.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Gross negligence / lack of due diligence is Second Schedule, Part I, Clause (7). Clause (2) is certifying statements not examined by the auditor/partner/staff/another CA.',
    statutoryBasis:
      'Second Schedule, Part I, Clause (7) of the Chartered Accountants Act, 1949.',
  },
  {
    id: 'eth-6',
    level: 'CA_FINAL',
    title: 'Fixed Fee Arrangement',
    context: 'CA G agrees to audit a startup for a flat fee of ₹50,000.',
    snippets: [
      { id: 's1', text: 'CA G spent 100 hours on the audit.' },
      {
        id: 's2',
        text: 'The fee was agreed based on the estimated time and complexity before the work began.',
      },
    ],
    verdictQuestion: 'Is CA G guilty of professional misconduct?',
    verdictOptions: [
      { id: 'v1', text: 'Guilty' },
      { id: 'v2', text: 'Not Guilty' },
    ],
    correctVerdictId: 'v2',
    citationQuestion: 'Why is this fee arrangement acceptable?',
    citationOptions: [
      {
        id: 'c1',
        text: 'Fixed fees agreed in advance based on time and skill are permitted under the CA Act.',
      },
      { id: 'c2', text: 'Recognised DPIIT startups receive a blanket three-year exemption from ICAI professional ethics fee rules.' },
      { id: 'c3', text: 'Any statutory audit engagement with fixed annual fees below ₹1,00,000 is outside Clause (10) scrutiny.' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What is the outcome?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'No misconduct. A fixed fee (not contingent on findings or results) is standard practice.',
      },
      { id: 'a2', text: 'The auditor must refund the agreed fee pro rata whenever actual audit hours exceed initial budget.' },
      { id: 'a3', text: 'The auditor must revise the billing structure exclusively to hourly time-sheet charges mid-audit.' },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'A fixed fee agreed before work begins is not a contingent fee under First Schedule Part I Clause (10).',
    statutoryBasis:
      'First Schedule, Part I, Clause (10) restricts contingent/percentage-based fees, not pre-agreed fixed fees.',
  },
];
