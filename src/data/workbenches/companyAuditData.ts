import { ClauseCase } from '../../types/clauseChecker';

export const companyAuditData: ClauseCase[] = [
  {
    id: 'comp-1',
    level: 'BOTH',
    title: 'Auditor Rotation',
    context: 'Audit of Beta Corp Ltd. (a listed company).',
    snippets: [
      {
        id: 's1',
        text: 'CA H (an individual practicing Chartered Accountant) has been re-appointed for a second consecutive 5-year term as statutory auditor of Beta Corp Ltd.',
      },
      {
        id: 's2',
        text: 'Beta Corp Ltd. is a listed entity covered under mandatory rotation rules.',
      },
    ],
    verdictQuestion: 'Is this re-appointment a statutory violation?',
    verdictOptions: [
      { id: 'v1', text: 'Violation' },
      { id: 'v2', text: 'Permissible' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which section of the Companies Act, 2013 applies?',
    citationOptions: [
      { id: 'c1', text: 'Section 139(2)' },
      { id: 'c2', text: 'Section 141(3)' },
      { id: 'c3', text: 'Section 144' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion:
      'What is the maximum consecutive tenure under Section 139(2) for listed companies?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'One term of 5 consecutive years for an individual auditor, and two terms of 5 consecutive years for an audit firm (followed by a 5-year cooling-off period).',
      },
      {
        id: 'a2',
        text: 'Two terms of 5 consecutive years for both individuals and audit firms, with no mandatory cooling-off period required when a listed company re-appoints via special resolution.',
      },
      {
        id: 'a3',
        text: 'One term of 3 consecutive years for individuals and one term of 5 consecutive years for audit firms, followed by a compulsory 10-year cooling-off restriction under Rule 5.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Section 139(2) allows only ONE term of 5 consecutive years for an individual auditor (two terms of 5 years apply only to an audit firm), followed by a 5-year cooling-off period.',
    statutoryBasis:
      'Section 139(2) of the Companies Act, 2013 read with Rule 5 of the Companies (Audit and Auditors) Rules, 2014.',
  },
  {
    id: 'comp-2',
    level: 'BOTH',
    title: 'Ratification at AGM',
    context: 'Audit of Gamma Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'The statutory auditor was appointed for a 5-year term at the AGM in 2023.',
      },
      {
        id: 's2',
        text: 'No resolution for ratification of appointment was placed at the AGM in 2024.',
      },
    ],
    verdictQuestion: 'Is omitting annual ratification a violation?',
    verdictOptions: [
      { id: 'v1', text: 'Violation' },
      { id: 'v2', text: 'Permissible' },
    ],
    correctVerdictId: 'v2',
    citationQuestion: 'Why is it not a violation?',
    citationOptions: [
      {
        id: 'c1',
        text: 'Annual ratification was omitted by the Companies (Amendment) Act, 2017 (effective May 7, 2018).',
      },
      {
        id: 'c2',
        text: 'Annual ratification is required solely for listed companies with paid-up capital exceeding ₹100 crore under Rule 5 of the Audit Rules.',
      },
      {
        id: 'c3',
        text: 'The incumbent statutory auditor may unilaterally waive annual AGM ratification by filing a written declaration with the Audit Committee.',
      },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What is the current statutory position?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Once appointed for 5 years under Sec 139(1), no annual ratification at intervening AGMs is required.',
      },
      {
        id: 'a2',
        text: 'The auditor stands automatically disqualified at the close of the 2024 AGM and must vacate office as a casual vacancy under Section 141(4).',
      },
      {
        id: 'a3',
        text: 'The company must convene an Extraordinary General Meeting within 30 days to obtain retroactive ratification and pay additional ROC late fees.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'The Companies (Amendment) Act, 2017 omitted the first proviso to Section 139(1), eliminating the requirement to ratify the auditor’s appointment at every AGM.',
    statutoryBasis:
      'Section 139(1) of the Companies Act, 2013 (as amended by the Companies (Amendment) Act, 2017).',
  },
  {
    id: 'comp-3',
    level: 'BOTH',
    title: 'Prohibited Non-Audit Services',
    context: 'Audit of Delta Holdings Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'The statutory auditor of Delta Holdings Ltd. also accepts an engagement to provide investment banking services to the company.',
      },
    ],
    verdictQuestion: 'Is this non-audit engagement permissible?',
    verdictOptions: [
      { id: 'v1', text: 'Violation' },
      { id: 'v2', text: 'Permissible' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Which section of the Companies Act, 2013 prohibits this?',
    citationOptions: [
      { id: 'c1', text: 'Section 141' },
      { id: 'c2', text: 'Section 144' },
      { id: 'c3', text: 'Section 139' },
    ],
    correctCitationId: 'c2',
    consequenceQuestion: 'Which services are barred under Section 144?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Accounting/bookkeeping, internal audit, design & implementation of financial information systems, actuarial, investment advisory, investment banking, outsourced financial services, and management services.',
      },
      {
        id: 'a2',
        text: 'Only tax audit under the Income-tax Act, 1961, GST annual reconciliation certification, and quarterly limited review reports signed for stock exchange filing purposes.',
      },
      {
        id: 'a3',
        text: 'Any non-audit engagement whose cumulative fees exceed ₹5 lakh in a financial year without prior approval of the Audit Committee and Central Government under Rule 12.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Section 144 prohibits statutory auditors from rendering listed non-audit services directly or indirectly to the company, its holding company, or its subsidiary company.',
    statutoryBasis:
      'Section 144 read with Section 141(3)(i) of the Companies Act, 2013.',
  },
];
