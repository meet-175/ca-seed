import type { CompanyLedger, CorpRole, LedgerMutation } from '../../types/corp/companyLedger';
import type { Ch9Ch10Scenario } from './ch9Accounts';

export const CH10_SCENARIOS: Ch9Ch10Scenario[] = [
  {
    id: 'ch9ch10-aa5-removal',
    code: 'AA5',
    chapter: 'Ch X',
    title: 'Removal of Auditor Before Expiry (Sec. 140(1))',
    subtitle: 'Special Resolution + CG approval (ADT-2) & opportunity to be heard',
    briefing: [
      'Before the auditor’s 5-year term expires, management wants to replace the statutory auditor following a valuation disagreement.',
      'Confirm the mandatory statutory procedure under Sec. 140(1) and the auditor’s representation rights.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['sec140-1-removal', 'sec142-remuneration'],
    mutationSummary: 'Queues ADT-2 (due = eventDate + 30d) if D1 correct; not auto-filed.',
    decisions: [
      {
        id: 'aa5-d1',
        prompt: 'What is the compliant route to remove a statutory auditor before the expiry of their term under Sec. 140(1)?',
        caseContext: 'Board seeks premature replacement of sitting statutory auditor',
        requiredCitations: ['Sec. 140(1)', 'ADT-2'],
        hasVerify: true,
        verifyNote: 'Sec 140(1) — removal via SR + CG approval (ADT-2 / ADT-3).',
        options: [
          {
            id: 'a',
            label: 'Special Resolution + prior CG approval in ADT-2 u/s 140(1) (note ADT-3 check).',
            isCorrect: true,
            citation: 'Sec. 140(1) & ADT-2',
            feedback:
              'Correct. Premature removal requires prior Central Government (RD) approval in Form ADT-2 (note ADT-3 is resignation u/s 140(2)) followed by a Special Resolution at the general meeting.',
          },
          {
            id: 'b',
            label: 'Simple Board resolution alone with zero shareholder or government vote.',
            isCorrect: false,
            citation: 'Sec. 140(1)',
            feedback: 'Incorrect. The Board cannot unilaterally remove an appointed statutory auditor.',
          },
          {
            id: 'c',
            label: 'Ordinary Resolution at an EGM without filing any prior CG approval application.',
            isCorrect: false,
            citation: 'Sec. 140(1)',
            feedback: 'Incorrect. Both Special Resolution and prior Central Government approval (ADT-2) are mandatory.',
          },
          {
            id: 'd',
            label: 'No approval needed once promoters issue a routine 14-day written termination notice.',
            isCorrect: false,
            citation: 'Sec. 140(1)',
            feedback: 'Incorrect. Statutory tenure cannot be terminated by private notice.',
          },
        ],
      },
      {
        id: 'aa5-d2',
        prompt: 'What right to be heard must be granted to the outgoing auditor under Sec. 140(1) proviso?',
        caseContext: 'Auditor submits written representation opposing removal',
        requiredCitations: ['Sec. 140(1) Proviso'],
        hasVerify: true,
        verifyNote: 'Confirm exact circulation duty for auditor’s representation before GM.',
        options: [
          {
            id: 'a',
            label: 'Opportunity of being heard & circulate written note w/ SR notice u/s 140(1).',
            isCorrect: true,
            citation: 'Sec. 140(1) Proviso',
            feedback:
              'Correct. Before removal, the auditor must be given a reasonable opportunity of being heard and any representation received in time must be sent to members with the SR notice.',
          },
          {
            id: 'b',
            label: 'Zero opportunity to respond is required before voting out the auditor.',
            isCorrect: false,
            citation: 'Sec. 140(1)',
            feedback: 'Incorrect. Natural justice under Sec. 140(1) proviso is mandatory.',
          },
          {
            id: 'c',
            label: 'Written representation goes solely to ROC without informing voting members.',
            isCorrect: false,
            citation: 'Sec. 140(1)',
            feedback: 'Incorrect. Shareholders voting on the Special Resolution must receive the representation.',
          },
          {
            id: 'd',
            label: 'Auditor may speak only silently during the next year’s AGM after removal takes effect.',
            isCorrect: false,
            citation: 'Sec. 140(1)',
            feedback: 'Incorrect. The opportunity to be heard must occur *before* the removal resolution is passed.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch9ch10-aa6-eligibility',
    code: 'AA6',
    chapter: 'Ch X',
    title: 'Eligibility, Disqualifications & 20-Company Cap (Sec. 141)',
    subtitle: 'Body corporate vs LLP, ₹5L debt, ₹1L relative holding, 20-cap & 5-yr cooling',
    briefing: [
      'Your firm screens five incoming audit partner profiles before recommending an appointment to the Audit Committee.',
      'This is the highest-weightage Paper 2 section — verify every Sec. 141(3) disqualification and numerical threshold.',
    ],
    estimatedMinutes: 12,
    lawRefIds: ['sec141-3-disqualifications'],
    mutationSummary: 'Flags auditor_indebtedness_check_missed if D2 (₹5L debt) is missed.',
    decisions: [
      {
        id: 'aa6-d1',
        prompt: 'Which of the following entities or persons is NOT disqualified from being appointed auditor under Sec. 141(3)?',
        caseContext: 'Screening candidate audit entity types under Sec. 141(3)(a)',
        requiredCitations: ['Sec. 141(3)(a)'],
        hasVerify: true,
        verifyNote: 'Sec 141(3)(a) disqualifies body corporates OTHER than LLPs.',
        options: [
          {
            id: 'a',
            label: 'An LLP with CA partners (body corporate other than LLP is barred) u/s 141(3).',
            isCorrect: true,
            citation: 'Sec. 141(3)(a)',
            feedback:
              'Correct. Sec. 141(3)(a) disqualifies a body corporate *other than a limited liability partnership* registered under the LLP Act, 2008.',
          },
          {
            id: 'b',
            label: 'A person indebted directly to the company for more than ₹5 lakh.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(ii)',
            feedback: 'Incorrect. Indebtedness exceeding ₹5 lakh *is* a statutory disqualification.',
          },
          {
            id: 'c',
            label: 'A salaried full-time employee working directly on the company’s monthly payroll.',
            isCorrect: false,
            citation: 'Sec. 141(3)(b)',
            feedback: 'Incorrect. An officer or employee of the company *is* disqualified under Sec. 141(3)(b).',
          },
          {
            id: 'd',
            label: 'A person whose relative holds equity shares above face value ₹1 lakh inside the company.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(i)',
            feedback: 'Incorrect. Relative shareholding above ₹1 lakh face value *is* a disqualification.',
          },
        ],
      },
      {
        id: 'aa6-d2',
        prompt: 'Exceeding what indebtedness amount directly or indirectly disqualifies an auditor under Sec. 141(3)(d)(ii)?',
        caseContext: 'Partner owes unpaid consultancy loan balance to client group',
        requiredCitations: ['Sec. 141(3)(d)(ii)'],
        hasVerify: true,
        verifyNote: 'Sec 141(3)(d)(ii) — ₹5 lakh indebtedness threshold.',
        options: [
          {
            id: 'a',
            label: 'Exceeding ₹5 lakh indebtedness u/s 141(3)(d)(ii) triggers disqualification.',
            isCorrect: true,
            citation: 'Sec. 141(3)(d)(ii)',
            feedback:
              'Correct. Indebtedness of the person, relative, or partner exceeding ₹5 lakh to the company, subsidiary, holding, or associate disqualifies appointment.',
          },
          {
            id: 'b',
            label: 'Exceeding ₹1 lakh triggers immediate indebtedness disqualification.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(ii)',
            feedback: 'Incorrect. ₹1 lakh is the *relative shareholding* threshold (Rule 10), not indebtedness.',
          },
          {
            id: 'c',
            label: 'Exceeding ₹10 lakh triggers disqualification only after written Board objection.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(ii)',
            feedback: 'Incorrect. Disqualification arises automatically above ₹5 lakh.',
          },
          {
            id: 'd',
            label: 'Exceeding ₹25 lakh triggers disqualification exclusively for equity-listed companies.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(ii)',
            feedback: 'Incorrect. The ₹5 lakh threshold applies across all companies uniformly.',
          },
        ],
      },
      {
        id: 'aa6-d3',
        prompt: 'What relative-relationship and shareholding restriction does Sec. 141(3)(d)(i) & (f) impose?',
        caseContext: 'CA partner’s spouse owns equity shares and brother is CFO',
        requiredCitations: ['Sec. 141(3)(d)(i)', 'Sec. 141(3)(f)'],
        hasVerify: true,
        verifyNote: 'Sec 141(3)(d)(i) — ₹1 lakh relative shareholding cap (Rule 10).',
        options: [
          {
            id: 'a',
            label: 'Relative director/KMP or own/relative securities >₹1L face value u/s 141(3).',
            isCorrect: true,
            citation: 'Sec. 141(3)(d)(i) & (f)',
            feedback:
              'Correct. Disqualifies if relative is director or KMP, or if auditor holds any security (zero tolerance for self/partner; verify ₹1L cap for relatives under Rule 10).',
          },
          {
            id: 'b',
            label: 'Any single share held by even a distant relative disqualifies forever.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(i)',
            feedback: 'Incorrect. Rule 10 allows a relative to hold securities up to ₹1 lakh face value.',
          },
          {
            id: 'c',
            label: 'No shareholding limit exists for auditors or relatives inside unlisted companies.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(i)',
            feedback: 'Incorrect. Independence caps apply to unlisted companies too.',
          },
          {
            id: 'd',
            label: 'Disqualification arises strictly when holding reaches ≥5% of total paid-up capital.',
            isCorrect: false,
            citation: 'Sec. 141(3)(d)(i)',
            feedback: 'Incorrect. Statutory limits are absolute (not percentage-based 5%).',
          },
        ],
      },
      {
        id: 'aa6-d4',
        prompt: 'What is the statutory audit ceiling per CA under Sec. 141(3)(g) and which companies are excluded?',
        caseContext: 'Checking firm partner audit count before accepting Aarav',
        requiredCitations: ['Sec. 141(3)(g)'],
        hasVerify: true,
        verifyNote: 'Sec 141(3)(g) — 20-company ceiling with exclusions.',
        options: [
          {
            id: 'a',
            label: 'Max 20 companies/CA u/s 141(3)(g); excl. OPC, small, dormant & pvt <₹100C PU.',
            isCorrect: true,
            citation: 'Sec. 141(3)(g)',
            feedback:
              'Correct. Ceiling is 20 companies per CA (excluding OPCs, dormant, small companies, and private companies with paid-up capital < ₹100 Cr per MCA 2015 notification).',
          },
          {
            id: 'b',
            label: 'Maximum 10 company audits total with zero exclusions permitted.',
            isCorrect: false,
            citation: 'Sec. 141(3)(g)',
            feedback: 'Incorrect. The ceiling is 20 companies, not 10, and specified categories are excluded.',
          },
          {
            id: 'c',
            label: 'No statutory company audit ceiling applies anywhere under Companies Act, 2013.',
            isCorrect: false,
            citation: 'Sec. 141(3)(g)',
            feedback: 'Incorrect. Sec. 141(3)(g) enforces the 20-company ceiling.',
          },
          {
            id: 'd',
            label: 'Maximum 50 company audits per CA firm regardless of total number of active partners.',
            isCorrect: false,
            citation: 'Sec. 141(3)(g)',
            feedback: 'Incorrect. The cap is 20 audits per eligible partner, not a flat 50 per firm.',
          },
        ],
      },
      {
        id: 'aa6-d5',
        prompt: 'How do Sec. 141(3)(b) and Sec. 141(3)(e) separately disqualify an officer/employee vs a business relationship?',
        caseContext: 'Ex-finance manager & vendor-partner independence check',
        requiredCitations: ['Sec. 141(3)(b)', 'Sec. 141(3)(e)', 'Rule 10(4)'],
        hasVerify: false,
        verifyNote: 'Sec. 141(3)(b) covers officers/employees; Sec. 141(3)(e) r/w Rule 10(4) covers direct/indirect business relationships.',
        options: [
          {
            id: 'a',
            label: 'Sec. 141(3)(b) bars officers/employees; 141(3)(e) + Rule 10(4) bar business ties.',
            isCorrect: true,
            citation: 'Sec. 141(3)(b) & (e)',
            feedback:
              'Correct. Sec. 141(3)(b) disqualifies an officer or employee of the company; Sec. 141(3)(e) read with Rule 10(4) separately disqualifies a person having a direct or indirect business relationship with the company, subsidiary, holding, or associate.',
          },
          {
            id: 'b',
            label: 'Sec. 141(3)(e) imposes a 5-year cooling-off on all former employees only.',
            isCorrect: false,
            citation: 'Sec. 141(3)(e)',
            feedback: 'Incorrect. Sec. 141(3)(e) is the business-relationship disqualification; officer/employee bar is Sec. 141(3)(b).',
          },
          {
            id: 'c',
            label: 'Zero disqualification applies to current officers or employees of the company.',
            isCorrect: false,
            citation: 'Sec. 141(3)(b)',
            feedback: 'Incorrect. Officers and employees are strictly disqualified under Sec. 141(3)(b).',
          },
          {
            id: 'd',
            label: 'Only former directors are barred; salaried finance employees face zero restriction.',
            isCorrect: false,
            citation: 'Sec. 141(3)(b)',
            feedback: 'Incorrect. Both officers and employees are caught under Sec. 141(3)(b).',
          },
        ],
      },
    ],
  },
  {
    id: 'ch9ch10-aa7-fraud',
    code: 'AA7',
    chapter: 'Ch X',
    title: 'Auditor Duties & Fraud Reporting (Sec. 143 & ADT-4)',
    subtitle: 'Sec. 143(1) inquiry items, ₹1 Cr electronic ADT-4 (eff. 14 Jul 2025) & confidentiality',
    briefing: [
      'During year-end audit testing, the engagement partner uncovers suspected procurement kickbacks exceeding ₹1.2 Cr involving a senior manager.',
      'Confirm Sec. 143(1) reporting duties, electronic Form ADT-4 filing on MCA V3 eff. 14 Jul 2025 (no sealed cover / post), and confidentiality rules.',
    ],
    estimatedMinutes: 9,
    lawRefIds: ['sec143-1-12-fraud', 'sec145-signing-report'],
    mutationSummary: 'Queues ADT-4 (Rule 13: 2d Board/AC, 45d reply, 15d CG = +62d, relatedModuleId: ch9ch10-aa7) if D2 correct.',
    decisions: [
      {
        id: 'aa7-d1',
        prompt: 'Which mandatory reporting items must the statutory auditor cover under Sec. 143(1)?',
        caseContext: 'Finalising statutory audit report checklist',
        requiredCitations: ['Sec. 143(1)'],
        hasVerify: true,
        verifyNote: 'Sec 143(1) — inquiry & reporting items.',
        options: [
          {
            id: 'a',
            label: 'Proper books, branch reports, FS match w/ books & qualifications u/s 143(1).',
            isCorrect: true,
            citation: 'Sec. 143(1)',
            feedback:
              'Correct. Covers whether proper books are kept, branch audit reports received, FS agree with books, disclosures/qualifications noted, and CG-prescribed matters.',
          },
          {
            id: 'b',
            label: 'Only GST and income-tax computation accuracy checks are needed.',
            isCorrect: false,
            citation: 'Sec. 143(1)',
            feedback: 'Incorrect. Statutory audit reporting goes far beyond tax computation checks.',
          },
          {
            id: 'c',
            label: 'Only internal confirmation of compliance with the ICAI Standards on Auditing.',
            isCorrect: false,
            citation: 'Sec. 143(1)',
            feedback: 'Incorrect. Sec. 143(1)/(3) mandate specific statutory book and disclosure confirmations.',
          },
          {
            id: 'd',
            label: 'Only verifying mathematical addition totals across Balance Sheet columns accurately now.',
            isCorrect: false,
            citation: 'Sec. 143(1)',
            feedback: 'Incorrect. Auditors must verify true and fair view, books, branches, and statutory disclosures.',
          },
        ],
      },
      {
        id: 'aa7-d2',
        prompt: 'When an auditor has reason to believe fraud by officers/employees occurred, when must CG be notified under Sec. 143(12)?',
        caseContext: 'Suspected procurement fraud ≥ ₹1.2 Cr discovered during audit',
        requiredCitations: ['Sec. 143(12)', 'ADT-4'],
        hasVerify: true,
        verifyNote: 'Sec. 143(12) read with Rule 13 (eff. 14 Jul 2025): fraud ≥ ₹1 Cr — 2d Board/AC, 45d reply, 15d electronic Form ADT-4 on MCA V3 (no sealed cover/post).',
        options: [
          {
            id: 'a',
            label: '≥₹1 Cr: Board 2d, reply 45d, CG ADT-4 15d; <₹1 Cr: Board/AC u/s 143(12).',
            isCorrect: true,
            citation: 'Sec. 143(12) & ADT-4',
            feedback:
              'Correct. Under Sec. 143(12) and Rule 13 (eff. 14 Jul 2025), fraud ≥ ₹1 Cr goes to Board/AC within 2 days, reply within 45 days, and electronically to CG via Form ADT-4 on MCA V3 within 15 days (sealed cover/registered post superseded). Fraud < ₹1 Cr goes to Audit Committee/Board.',
          },
          {
            id: 'b',
            label: 'Every single fraud regardless of rupee value goes straight to CG.',
            isCorrect: false,
            citation: 'Sec. 143(12)',
            feedback: 'Incorrect. Frauds below ₹1 Cr go to the Audit Committee/Board, not directly to CG.',
          },
          {
            id: 'c',
            label: 'Report only top-management director fraud; employee frauds stay excluded.',
            isCorrect: false,
            citation: 'Sec. 143(12)',
            feedback: 'Incorrect. Sec. 143(12) expressly covers fraud by officers *or employees*.',
          },
          {
            id: 'd',
            label: 'Standard 30-day window from annual AGM date applies to report suspected fraud to CG.',
            isCorrect: false,
            citation: 'Rule 13',
            feedback: 'Incorrect. Waiting until after the AGM defeats immediate fraud reporting under Sec. 143(12).',
          },
        ],
      },
      {
        id: 'aa7-d3',
        prompt: 'May the auditor disclose details of the suspected fraud to external third parties before reporting to CG?',
        caseContext: 'Local reporter asks audit team for procurement-fraud documents',
        requiredCitations: ['Sec. 143(12) Proviso'],
        hasVerify: true,
        verifyNote: 'Confirm Sec 143(12) confidentiality and good-faith protection.',
        options: [
          {
            id: 'a',
            label: 'No — report strictly to CG via Board/AC; disclose only post-filing u/s 143(12).',
            isCorrect: true,
            citation: 'Sec. 143(12) Proviso',
            feedback:
              'Correct. Confidentiality applies; disclosure goes strictly through the statutory CG / Board / AC channel (and required audit-report disclosure follows prescribed statutory sequence).',
          },
          {
            id: 'b',
            label: 'Yes — auditor may freely share fraud findings with third parties.',
            isCorrect: false,
            citation: 'Sec. 143(12)',
            feedback: 'Incorrect. Unauthorised third-party disclosure breaches statutory and professional confidentiality.',
          },
          {
            id: 'c',
            label: 'Yes — auditor must immediately brief the financial press upon initial suspicion.',
            isCorrect: false,
            citation: 'Sec. 143(12)',
            feedback: 'Incorrect. Press briefings are strictly prohibited under confidentiality duties.',
          },
          {
            id: 'd',
            label: 'Yes — auditor should distribute raw forensic notes directly to shareholders before Board reply.',
            isCorrect: false,
            citation: 'Sec. 143(12)',
            feedback: 'Incorrect. The statutory route runs through Board/AC and Central Government first.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch9ch10-aa8-prohibited-cost',
    code: 'AA8',
    chapter: 'Ch X',
    title: 'Prohibited Services, Punishment & Cost Audit (Sec. 144, 147, 148)',
    subtitle: 'Non-audit bans, Sec. 147(2) ₹25k–₹5L / wilful ₹50k–₹25L fines & cost audit thresholds',
    briefing: [
      'Aarav asks its statutory auditor to also run bookkeeping and internal audit, while checking whether cost audit applies to its manufacturing division.',
      'Evaluate Sec. 144 prohibited services, Sec. 147 penalties, and Sec. 148 cost audit rules.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['sec144-prohibited-services', 'sec147-punishment', 'sec148-cost-audit'],
    mutationSummary: 'No ledger mutation (statutory review only).',
    decisions: [
      {
        id: 'aa8-d1',
        prompt: 'Which set accurately lists services prohibited to the statutory auditor under Sec. 144?',
        caseContext: 'Consulting engagement proposal sent by statutory audit firm',
        requiredCitations: ['Sec. 144'],
        hasVerify: true,
        verifyNote: 'Sec 144 — prohibited services list.',
        options: [
          {
            id: 'a',
            label: 'Bookkeeping, internal audit, FIS design, actuarial & inv. banking/adv. u/s 144.',
            isCorrect: true,
            citation: 'Sec. 144',
            feedback:
              'Correct. Covers accounting/bookkeeping, internal audit, financial information system design/implementation, actuarial, investment advisory/banking, outsourced financial, and management services across the company/holding/subsidiary.',
          },
          {
            id: 'b',
            label: 'Only statutory tax audit is barred; internal audit stays permitted.',
            isCorrect: false,
            citation: 'Sec. 144',
            feedback: 'Incorrect. Internal audit is expressly barred under Sec. 144(b), whereas tax audit is permitted.',
          },
          {
            id: 'c',
            label: 'Only internal audit is barred; bookkeeping and actuarial work remain allowed.',
            isCorrect: false,
            citation: 'Sec. 144',
            feedback: 'Incorrect. Bookkeeping, FIS design, actuarial, and investment services are all prohibited.',
          },
          {
            id: 'd',
            label: 'Only investment banking is barred; outsourced bookkeeping is freely permitted for group.',
            isCorrect: false,
            citation: 'Sec. 144',
            feedback: 'Incorrect. Accounting/bookkeeping is strictly prohibited under Sec. 144(a).',
          },
        ],
      },
      {
        id: 'aa8-d2',
        prompt: 'Which statement accurately captures Sec. 147 auditor penalties and Sec. 148 cost audit thresholds?',
        caseContext: 'Annual compliance matrix for manufacturing subsidiary',
        requiredCitations: ['Sec. 147(1)–(2)', 'Sec. 148'],
        hasVerify: false,
        verifyNote:
          'Sec. 147(1) Co.: ₹25k–₹5L (officer ₹10k–₹1L). Sec. 147(2) auditor: ₹25k–₹5L or 4× remun. (wilful proviso: ₹50k–₹25L or 8× remun. + up to 1 yr jail).',
        options: [
          {
            id: 'a',
            label: '147(2): ₹25k–₹5L/4× (wilful ₹50k–₹25L/8×); Sec. 148 ≥₹35C / ≥₹100C agg..',
            isCorrect: true,
            citation: 'Sec. 147 & Sec. 148',
            feedback:
              'Correct. Standard Sec. 147(2) auditor fine is ₹25,000 to ₹5,00,000 (or 4× remuneration, whichever is less); knowing/wilful contravention attracts ₹50,000 to ₹25,00,000 (or 8× remuneration, whichever is less) plus imprisonment up to 1 year. Sec. 148 cost audit applies to specified sectors crossing turnover thresholds.',
          },
          {
            id: 'b',
            label: 'Zero monetary penalty applies to auditors committing wilful default.',
            isCorrect: false,
            citation: 'Sec. 147',
            feedback: 'Incorrect. Wilful defaults trigger substantial statutory fines plus criminal exposure.',
          },
          {
            id: 'c',
            label: 'Sec. 147 penalties apply solely to listed company auditors across India.',
            isCorrect: false,
            citation: 'Sec. 147',
            feedback: 'Incorrect. Sec. 147 governs statutory auditors of all companies, listed or unlisted.',
          },
          {
            id: 'd',
            label: 'Sec. 148 cost audit applies to every service and software startup regardless of turnover.',
            isCorrect: false,
            citation: 'Sec. 148',
            feedback: 'Incorrect. Cost audit applies only to specified industries crossing turnover thresholds.',
          },
        ],
      },
    ],
  },
];

export const CH10_TOTAL_DECISIONS = CH10_SCENARIOS.reduce((sum, s) => sum + s.decisions.length, 0);

function addIsoDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export interface Ch10CompletionParams {
  scenarioId: Ch9Ch10Scenario['id'];
  role: CorpRole;
  eventDate: string;
  scoreTotal: number;
  passed: boolean;
  answers: Record<string, string>;
}

export function buildCh10LedgerMutations(
  ledger: CompanyLedger,
  params: Ch10CompletionParams
): LedgerMutation[] {
  const { scenarioId, role, eventDate, scoreTotal, passed, answers } = params;
  const rubricVal = Math.min(20, Math.round(scoreTotal * 0.2));
  const roleRecord = {
    assignmentId: scenarioId,
    role,
    completedAt: eventDate,
    score: {
      legalAccuracy: rubricVal,
      proceduralSequence: rubricVal,
      documentAccuracy: rubricVal,
      deadlineAccuracy: rubricVal,
      finalCompliance: rubricVal,
      total: scoreTotal,
      passed,
      notes: {
        legalAccuracy: 'Chapter X statutory citations evaluated.',
        proceduralSequence: 'Statutory sequence checked.',
        documentAccuracy: 'Compliance documentation criteria evaluated.',
        deadlineAccuracy: 'Statutory timelines checked.',
        finalCompliance: passed ? 'Passed 7/10 Honours benchmark.' : 'Below 65/100 or rubric minimum.',
      },
    },
    summary: `Completed ${scenarioId} (${scoreTotal}/100)`,
    outcome: (passed ? 'compliant' : 'failed') as 'compliant' | 'failed',
  };

  // AA5 — Sec. 140(1): Queue ADT-2 due filing if D1 correct (not auto-filed)
  if (scenarioId === 'ch9ch10-aa5-removal') {
    const d1Correct = answers['aa5-d1'] === 'a';
    const dueDate = addIsoDays(eventDate, 30);
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: d1Correct ? 'Queued ADT-2 Due Filing (eventDate + 30d)' : 'Logged AA5 Removal Attempt',
        detail: d1Correct
          ? `Added ADT-2 (status: due, dueDate: ${dueDate}); not auto-filed.`
          : 'ADT-2 route missed; no filing queued.',
        patch: (current) => {
          const exists = current.filings.some(
            (f) => f.relatedModuleId === 'ch9ch10-aa5' && f.form === 'ADT-2'
          );
          const nextFilings =
            d1Correct && !exists
              ? [
                  {
                    id: 'due-ch9ch10-aa5-adt2',
                    form: 'ADT-2' as const,
                    purpose: 'Application for Removal of Auditor (Sec. 140(1))',
                    eventDate,
                    dueDate,
                    status: 'due' as const,
                    penalty: 0,
                    notes: 'VERIFY timing — 30 days from BM resolution to CG/RD.',
                    linkedAssignment: 'ch9ch10-aa5',
                    relatedModuleId: 'ch9ch10-aa5',
                    dueDateSource: 'RULE' as const,
                  },
                  ...current.filings,
                ]
              : current.filings;
          return {
            filings: nextFilings,
            roleHistory: [roleRecord, ...current.roleHistory],
          };
        },
      },
    ];
  }

  // AA6 — Sec. 141: Flag auditor_indebtedness_check_missed if D2 (₹5L debt) missed
  if (scenarioId === 'ch9ch10-aa6-eligibility') {
    const d2Missed = answers['aa6-d2'] !== 'a';
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: d2Missed
          ? 'Flagged auditor_indebtedness_check_missed (Sec. 141)'
          : 'AA6 Auditor Eligibility Check Logged',
        detail: d2Missed
          ? 'Missed ₹5 lakh indebtedness threshold under Sec. 141(3)(d)(ii).'
          : 'Auditor eligibility & 20-company ceiling verified; no negative flag.',
        patch: (current) => {
          const exists = current.complianceFlags.some(
            (fl) => fl.type === 'auditor_indebtedness_check_missed' && !fl.resolved
          );
          const nextFlags =
            d2Missed && !exists
              ? [
                  {
                    id: `flag-auditor-debt-${eventDate}`,
                    type: 'auditor_indebtedness_check_missed' as const,
                    severity: 'high' as const,
                    source: role,
                    title: 'Auditor Indebtedness Check Missed (Sec. 141(3)(d)(ii))',
                    detail: 'Verify direct/indirect indebtedness does not exceed ₹5 lakh threshold.',
                    overdueDays: 0,
                    linkedAssignment: scenarioId,
                    sourceAssignment: scenarioId,
                    resolved: false,
                    createdAt: eventDate,
                  },
                  ...current.complianceFlags,
                ]
              : current.complianceFlags;
          return {
            complianceFlags: nextFlags,
            roleHistory: [roleRecord, ...current.roleHistory],
          };
        },
      },
    ];
  }

  // AA7 — Sec. 143(12) & Rule 13: 2d to Board/AC, 45d for reply, 15d to CG (Form ADT-4)
  if (scenarioId === 'ch9ch10-aa7-fraud') {
    const d2Correct = answers['aa7-d2'] === 'a';
    const boardNoticeDueDate = addIsoDays(eventDate, 2);
    const boardReplyDueDate = addIsoDays(eventDate, 47); // 2 + 45 days
    const dueDate = addIsoDays(eventDate, 62); // 2 + 45 + 15 days
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: d2Correct ? 'Queued ADT-4 Fraud Report (Rule 13: 2d + 45d + 15d)' : 'Logged AA7 Fraud Review Attempt',
        detail: d2Correct
          ? `Added ADT-4 (status: due, dueDate: ${dueDate}, Board/AC: ${boardNoticeDueDate}, reply: ${boardReplyDueDate}, relatedModuleId: ch9ch10-aa7); links to existing adt-4 schema.`
          : 'Fraud threshold ≥ ₹1 Cr missed; ADT-4 not queued.',
        patch: (current) => {
          const exists = current.filings.some(
            (f) => f.relatedModuleId === 'ch9ch10-aa7' && f.form === 'ADT-4'
          );
          const nextFilings =
            d2Correct && !exists
              ? [
                  {
                    id: 'due-ch9ch10-aa7-adt4',
                    form: 'ADT-4' as const,
                    purpose: 'Report of Fraud by Auditor to Central Government (Sec. 143(12))',
                    eventDate,
                    dueDate,
                    status: 'due' as const,
                    penalty: 0,
                    notes: 'Rule 13 timeline (eff. 14 Jul 2025): 2d to Board/AC, 45d for reply, 15d electronic Form ADT-4 on MCA V3 to Central Govt.',
                    linkedAssignment: 'ch9ch10-aa7',
                    relatedModuleId: 'ch9ch10-aa7',
                    relatedEventData: {
                      fraudAmountCr: 1.2,
                      knowledgeDate: eventDate,
                      boardNoticeDueDate,
                      boardReplyDueDate,
                      cgForwardingDueDate: dueDate,
                    },
                    dueDateSource: 'RULE' as const,
                  },
                  ...current.filings,
                ]
              : current.filings;
          return {
            filings: nextFilings,
            roleHistory: [roleRecord, ...current.roleHistory],
          };
        },
      },
    ];
  }

  // AA8 — Sec. 144/147/148: no ledger mutation
  void ledger;
  return [];
}
