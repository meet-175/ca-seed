import type {
  CompanyLedger,
  CorpAssignmentDefinition,
  LedgerMutation,
  RoleRecord,
} from '../../types/corp/companyLedger';
import { addDaysIso } from '../../components/corp-engine/DeadlineEngine';

function buildRoleRecord(
  assignmentId: string,
  role: 'CM' | 'BM',
  summary: string,
  score: RoleRecord['score'],
  crossRoleNote: string
): RoleRecord {
  return {
    assignmentId,
    role,
    completedAt: new Date().toISOString(),
    score,
    summary,
    outcome: score.passed ? 'compliant' : score.total >= 50 ? 'defect_carried' : 'failed',
    crossRoleNote,
  };
}

function upsertRoleHistory(existing: RoleRecord[], record: RoleRecord): RoleRecord[] {
  const filtered = existing.filter(
    (r) => !(r.assignmentId === record.assignmentId && r.role === record.role)
  );
  return [...filtered, record];
}

function getOtherRoleRecord(ledger: CompanyLedger, assignmentId: string, currentRole: 'CM' | 'BM') {
  const other = currentRole === 'CM' ? 'BM' : 'CM';
  return ledger.roleHistory.find((r) => r.assignmentId === assignmentId && r.role === other);
}

export const DEPARTMENT_1_ASSIGNMENTS: CorpAssignmentDefinition[] = [
  // ==========================================================
  // ASSIGNMENT 1.1 — NAME RESERVATION & INCORPORATION FOUNDATION
  // ==========================================================
  {
    id: 'inc-1-1',
    department: 'Incorporation',
    code: '1.1',
    title: 'Name Reservation & Incorporation Foundation',
    subtitle: 'Rule 8A/8B screening, MOA objects, SPICe+ Part A/B & Board sign-off',
    eventDate: '2027-04-12',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Promoter, Proposed Aarav Technologies Pvt. Ltd.',
        subject: 'Urgent: Register our SaaS private limited company in Gujarat',
        date: '2027-04-12',
        body: [
          'We have already faced two name rejections from the CRC — first for "National CloudSaaS Private Limited" and second for "Aarav InfoTech Solutions Private Limited". Our investor demo is in 6 weeks.',
          'Please finalize our incorporation foundation for "Aarav Technologies Private Limited", confirm the minimum subscriber count for a private company, draft the main Objects Clause for our SaaS invoicing and GST workflow platform, and submit the name reservation with the exact 20-day validity calculation (plus note the 60-day maximum extension).',
        ],
        keyTask:
          'Screen prior rejections under Rule 8A/8B, draft the MOA objects clause (noting min. 2 subscribers), pick SPICe+ Part A + Part B, and calculate the 20-day initial reservation expiry (60 days max extended).',
      },
      investigate: {
        brief:
          'Review the promoter brief, the two prior CRC rejections in the Company Ledger, and Gujarat office details before selecting statutory provisions.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-1', 'CM');
          if (!other) return null;
          return `Board Member previously completed 1.1 (${other.score.total}/100, ${other.outcome}). Cross-role note: ${other.crossRoleNote ?? other.summary}`;
        },
        exhibits: [
          {
            id: 'ex-11-cm-1',
            title: 'Prior CRC Rejection Log',
            category: 'MCA Correspondence',
            date: '2027-04-04',
            summary: 'Two rejected name applications on the same promoter account.',
            highlightFlag: 'warning',
            body: [
              'Rejection #1 (28 Mar 2027): "National CloudSaaS Private Limited" — refused because "National" implies government patronage and requires prior Central Government approval under Rule 8B.',
              'Rejection #2 (04 Apr 2027): "Aarav InfoTech Solutions Private Limited" — refused under Rule 8A as phonetically/visually identical to existing company "Aarav Infotech Pvt. Ltd." (CIN U72900MH2021PTC0DEMO).',
            ],
          },
          {
            id: 'ex-11-cm-2',
            title: 'Promoter Incorporation Sheet',
            category: 'Client Brief',
            date: '2027-04-12',
            summary: 'Entity type, state, subscribers, and proposed SaaS scope.',
            highlightFlag: 'info',
            body: [
              'Proposed Name: Aarav Technologies Private Limited · State: Gujarat (RoC Ahmedabad).',
              'Proposed Capital: ₹10,00,000 authorized / ₹1,00,000 paid-up (equity shares of ₹10 each).',
            ],
            table: {
              columns: ['Parameter', 'Promoter Proposal'],
              rows: [
                ['Entity Structure', 'Private Company Limited by Shares'],
                ['Subscribers', 'Ravi Mehta (7,000 sh.) & Ananya Deshmukh (3,000 sh.)'],
                ['Core Business', 'Cloud-based B2B SaaS for SME invoicing & GST automation'],
                ['Name Approval Date (Simulated)', '12 Apr 2027'],
              ],
            },
          },
        ],
      },
      law: {
        prompt:
          'Select ALL applicable statutory sections and incorporation rules governing a private company’s formation, name rules, and reservation validity. Avoid decoy entity types.',
        requiredLawIds: ['sec-3', 'sec-4', 'sec-7', 'rule-8a', 'rule-8b', 'rule-9-9a'],
        selectableLawIds: [
          'sec-3',
          'sec-4',
          'sec-7',
          'rule-8a',
          'rule-8b',
          'rule-9-9a',
          'decoy-llp',
          'decoy-opc',
          'decoy-sec8',
          'decoy-sec-12',
          'decoy-sec-16',
        ],
        rationale:
          'A for-profit SaaS private company requires Sec. 3 (min. 2 subscribers), Sec. 4 (name & MOA framework), Sec. 7 (incorporation filing), Rule 8A (undesirable/resembling names), Rule 8B (restricted words like "National"), and Rule 9/9A (SPICe+ Part A 20-day validity / 60-day extension). LLP, OPC, and Sec. 8 do not apply.',
        sequencePrompt: 'Order the incorporation foundation sequence from earliest to latest step:',
        sequenceSteps: [
          { id: 's3', label: 'File SPICe+ Part B incorporation application within reservation window' },
          { id: 's1', label: 'Screen proposed name against MCA master data & trademarks (Rule 8A/8B)' },
          { id: 's2', label: 'Reserve approved name via SPICe+ Part A (20-day initial validity)' },
          { id: 's4', label: 'Obtain Certificate of Incorporation (COI) & CIN allotment' },
        ],
        correctSequenceOrder: ['s1', 's2', 's3', 's4'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft MOA Objects Clause & Subscriber Confirmation',
        instructions:
          'Draft the main Objects Clause (Clause III(a)) for Aarav Technologies Private Limited covering cloud SaaS invoicing/GST workflow software, and explicitly state the minimum subscriber count required for a Private Limited Company.',
        placeholder:
          'To carry on the business of developing, licensing, hosting, and maintaining cloud-based SaaS software platforms for SME invoicing, GST workflow automation, and business analytics... Minimum subscribers: 2.',
        suggestedMinWords: 40,
        starterTemplate:
          'Clause III(a) — Main Objects:\nTo carry on the business of ',
        criteria: [
          {
            id: 'c-saas',
            label: 'SaaS / software / cloud platform activity stated',
            keywords: ['saas', 'software', 'cloud', 'platform'],
            weight: 6,
            feedbackHint: 'Specify cloud/SaaS software development and licensing.',
          },
          {
            id: 'c-domain',
            label: 'Invoicing / GST workflow / analytics scope included',
            keywords: ['invoic', 'gst', 'workflow', 'analytics'],
            weight: 5,
            feedbackHint: 'Reflect the client’s invoicing, GST automation, and analytics business.',
          },
          {
            id: 'c-ancillary',
            label: 'Commercial verbs (develop, license, host, provide, maintain)',
            keywords: ['develop', 'license', 'host', 'maintain', 'consult', 'provide'],
            weight: 4,
            feedbackHint: 'Use operative MOA verbs such as develop, host, license, and maintain.',
          },
          {
            id: 'c-subs',
            label: 'States minimum 2 subscribers for Private Limited Company',
            keywords: ['2', 'two'],
            weight: 5,
            feedbackHint: 'Explicitly confirm minimum 2 subscribers under Sec. 3(1)(b).',
          },
        ],
        modelAnswer:
          'Clause III(a) — Main Objects: To carry on in India and abroad the business of designing, developing, hosting, licensing, maintaining, and providing cloud-based Software-as-a-Service (SaaS) platforms, enterprise invoicing systems, GST workflow automation tools, and data analytics solutions, together with allied consulting and technical support services. Subscriber Confirmation: Per Section 3(1)(b) of the Companies Act, 2013, a private company requires a minimum of 2 subscribers (Ravi Mehta & Ananya Deshmukh).',
      },
      execute: {
        mode: 'filing',
        title: 'Submit Name Reservation & Calculate Validity',
        instructions:
          'Select the SPICe+ Part A (name reservation) and Part B (incorporation) workflow, calculate the initial 20-day reservation expiry date from 12 April 2027, and enter the maximum extended validity in days (with Rule 9A fee).',
        eventLabel: 'SPICe+ Part A Name Approval Date',
        eventDate: '2027-04-12',
        formOptions: [
          { code: 'SPICe+ Part A', label: 'SPICe+ Part A — Name Reservation' },
          { code: 'SPICe+ Part B', label: 'SPICe+ Part B — Incorporation Application' },
          { code: 'INC-21', label: 'INC-21 — Commencement of Business Certificate', isTrap: true, trapReason: 'Sec. 11 and Form INC-21 were omitted by the Companies (Amendment) Act, 2015.' },
          { code: 'DIR-12', label: 'DIR-12 — Change/Particulars of Directors' },
        ],
        expectedForms: ['SPICe+ Part A', 'SPICe+ Part B'],
        expectedDaysFromEvent: 20,
        secondaryDaysCheck: {
          label: 'Maximum extended reservation validity (total days from approval, Rule 9A)',
          expectedDays: 60,
          hint: 'Count total validity including sequential fee-based extensions under Rule 9A.',
        },
        deadlineExplanation:
          'Under Rule 9/9A, initial name reservation lasts 20 days (12 Apr 2027 → 02 May 2027), extendable up to 60 days total before expiry upon payment of the extension fee.',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Strong foundation. The two prior CRC rejections were screened correctly, subscriber count (2) satisfies Sec. 3, and the SPICe+ Part A/B validity window is accurately logged.',
        failSummary:
          'Foundational gaps remain. Re-check Rule 8A/8B exclusions, the SPICe+ Part A + B workflow, or the 20/60-day reservation window before proceeding.',
        crossRoleHandoff:
          'Company shell created as pending_incorporation. Board Member now receives the reserved name for formal sign-off.',
        applyMutations: ({ ledger, score, doc }) => {
          const mutations: LedgerMutation[] = [];
          const resDate = '2027-04-12';
          const expiry = addDaysIso(resDate, 20);
          const extExpiry = addDaysIso(resDate, 60);
          const rec = buildRoleRecord(
            'inc-1-1',
            'CM',
            score.passed
              ? 'Name reserved cleanly via SPICe+ Part A/B; MOA objects drafted with 2 subscribers.'
              : 'Name reservation filed with compliance defect(s) flagged for review.',
            score,
            score.passed
              ? 'CM cleared Rule 8A/8B screening and reserved Aarav Technologies Pvt. Ltd. (20-day window).'
              : 'CM left name-reservation or drafting gap(s) — Board must scrutinize trademark similarity closely.'
          );
          mutations.push({
            actorRole: 'CM',
            assignmentId: 'inc-1-1',
            action: 'Incorporation Shell & Name Reservation Updated',
            detail: `Status set to pending_incorporation. Reserved name expiry: ${expiry} (max ${extExpiry}). Score: ${score.total}/100.`,
            patch: (curr) => ({
              identity: {
                ...curr.identity,
                name: 'Aarav Technologies Private Limited',
                reservedName: 'Aarav Technologies Private Limited',
                nameReservationDate: resDate,
                nameReservationExpiry: expiry,
                nameReservationExtendedExpiry: extExpiry,
                status: 'pending_incorporation',
              },
              constitution: {
                ...curr.constitution,
                objects: [
                  'Cloud-based SaaS platform for SME invoicing, GST workflow automation, and analytics',
                ],
                moa: {
                  ...curr.constitution.moa,
                  nameClause: 'The name of the Company is Aarav Technologies Private Limited.',
                  objectsClause: (doc.draftText ?? '').trim(),
                  subscriberCount: 2,
                },
              },
              filings: curr.filings.map((f) =>
                f.id === 'fil-seed-spicea'
                  ? {
                      ...f,
                      dueDate: expiry,
                      filedDate: '2027-04-12',
                      status: score.deadlineAccuracy >= 8 ? 'filed' : 'overdue',
                      penalty: score.deadlineAccuracy >= 8 ? 0 : 1000,
                      notes: score.notes.deadlineAccuracy,
                    }
                  : f
              ),
              complianceFlags: [
                ...curr.complianceFlags.map((fl) =>
                  fl.id === 'flag-seed-name' ? { ...fl, resolved: score.passed } : fl
                ),
                ...(!score.passed
                  ? [
                      {
                        id: 'flag-11-cm-defect',
                        severity: 'high' as const,
                        source: 'CM' as const,
                        title: 'Defective Name Reservation Filing (1.1)',
                        detail: `CM scored ${score.total}/100 on 1.1. ${score.notes.deadlineAccuracy}`,
                        overdueDays: 2,
                        linkedAssignment: 'inc-1-1',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : []),
              ],
              roleHistory: upsertRoleHistory(curr.roleHistory, rec),
            }),
          });
          return mutations;
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member (First Director)',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Promoter',
        subject: 'Board sign-off requested: "Aarav Technologies Private Limited"',
        date: '2027-04-12',
        body: [
          'As our newly designated first director, please review and approve the proposed name "Aarav Technologies Private Limited" before we lock the incorporation filing.',
          'Our trademark search surfaced "AARAV FLOW" and "AARAV INFOTECH" in Class 42. Please evaluate whether this name exposes the company to rejection or infringement claims and record a proper Board Resolution.',
        ],
        keyTask:
          'Inspect the trademark watchlist in the ledger, identify the governing Rule 8A/Sec. 4 prohibition, draft a Board Resolution approving the name with differentiation notes, and approve or reject with written justification.',
      },
      investigate: {
        brief:
          'Examine the trademark watchlist and prior MCA rejections in the Company Ledger before signing off on the corporate name.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-1', 'BM');
          if (!other) return null;
          return `Compliance Manager completed 1.1 (${other.score.total}/100, ${other.outcome}). ${other.crossRoleNote ?? ''}`;
        },
        exhibits: [
          {
            id: 'ex-11-bm-1',
            title: 'IP India Trademark Watchlist (Class 42)',
            category: 'Reference File',
            date: '2027-04-11',
            summary: 'Three marks surfaced during promoter clearance search.',
            highlightFlag: 'warning',
            table: {
              columns: ['Mark', 'Owner', 'Class', 'Risk'],
              rows: [
                ['AARAV FLOW', 'Aarav Logistics Analytics LLP', 'Class 42', 'Medium'],
                ['AARAV INFOTECH', 'Aarav Infotech Pvt. Ltd.', 'Class 42', 'High'],
                ['SAHYADRI PAY', 'Sahyadri Payments Pvt. Ltd.', 'Class 36', 'Low'],
              ],
            },
            body: [
              'Counsel note: "Aarav Infotech" blocked our 04 Apr filing. "Aarav Technologies" uses a generic industry suffix ("Technologies") distinct from "InfoTech" and "Flow", though the Board should document non-infringement rationale and avoid "Aarav" as a standalone logo claim in IT services without legal opinion.',
            ],
          },
        ],
      },
      law: {
        prompt:
          'Select the legal provisions stating a company name cannot be identical or too nearly resemble an existing company or registered trademark.',
        requiredLawIds: ['sec-4', 'rule-8a'],
        selectableLawIds: ['sec-4', 'rule-8a', 'rule-8b', 'sec-3', 'decoy-sec-16', 'decoy-llp', 'decoy-sec8'],
        rationale:
          'Section 4(2) & (3) of the Companies Act, 2013 read with Rule 8A of Companies (Incorporation) Rules, 2014 prohibit undesirable names identical to or too nearly resembling an existing company or registered trademark.',
        sequencePrompt: 'Order the Board governance check on name approval:',
        sequenceSteps: [
          { id: 'b2', label: 'Evaluate similarity against existing MCA names & Class 42 trademarks' },
          { id: 'b1', label: 'Receive promoter name proposal and prior rejection history' },
          { id: 'b3', label: 'Record formal Board Resolution approving/rejecting with written rationale' },
        ],
        correctSequenceOrder: ['b1', 'b2', 'b3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Name Approval & Trademark Note',
        instructions:
          'Draft a crisp Board Resolution approving "Aarav Technologies Private Limited" subject to trademark differentiation from "AARAV INFOTECH" / "AARAV FLOW" and authorizing filing of SPICe+ Part A.',
        placeholder:
          'RESOLVED THAT the Board hereby approves the proposed name "Aarav Technologies Private Limited" after reviewing the trademark watchlist...',
        suggestedMinWords: 35,
        criteria: [
          {
            id: 'bm-11-res',
            label: 'Formal resolution phrasing ("RESOLVED THAT")',
            keywords: ['resolved that', 'resolved'],
            weight: 5,
            feedbackHint: 'Open with formal Board Resolution language ("RESOLVED THAT...").',
          },
          {
            id: 'bm-11-name',
            label: 'Names "Aarav Technologies Private Limited"',
            keywords: ['aarav technologies'],
            weight: 5,
            feedbackHint: 'Cite the exact approved corporate name.',
          },
          {
            id: 'bm-11-tm',
            label: 'Addresses trademark similarity / differentiation check',
            keywords: ['trademark', 'infotech', 'flow', 'rule 8a', 'distinct'],
            weight: 6,
            feedbackHint: 'Explicitly record trademark screening against AARAV INFOTECH / AARAV FLOW.',
          },
          {
            id: 'bm-11-auth',
            label: 'Authorizes filing SPICe+ Part A / promoter or director',
            keywords: ['spice+', 'spice', 'authorize', 'authorise', 'file', 'roc'],
            weight: 4,
            feedbackHint: 'Authorize filing SPICe+ Part A with the Registrar/CRC.',
          },
        ],
        modelAnswer:
          'RESOLVED THAT the Board hereby approves the proposed name "Aarav Technologies Private Limited" under Section 4 and Rule 8A after evaluating the Class 42 trademark watchlist (noting differentiation from "AARAV INFOTECH" and "AARAV FLOW" and confirming avoidance of Rule 8B restricted words), and FURTHER RESOLVED THAT Mr. Ravi Mehta be authorized to file Form SPICe+ Part A with the Registrar of Companies, Gujarat, subject to final CRC scrutiny and ongoing IP clearance.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Approve or Reject Proposed Name',
        instructions:
          'Cast your Board vote on "Aarav Technologies Private Limited" and document a concise governance justification.',
        eventLabel: 'Board Name Sign-Off Date',
        eventDate: '2027-04-12',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['trademark', 'rule 8a', 'distinct', 'aarav', 'infotech', 'reject'],
        decisionOptions: [
          {
            id: 'approve-conditional',
            label: 'Approve with Trademark Differentiation Record',
            description: 'Approve "Aarav Technologies Pvt. Ltd." subject to formal Rule 8A clearance & independent IP counsel note prior to brand launch.',
            isCompliant: true,
            feedback: 'Sound board oversight: approved without rubber-stamping, recording explicit trademark risk mitigation.',
          },
          {
            id: 'approve-blind',
            label: 'Unconditional Approval (Skip Trademark Check)',
            description: 'Approve immediately to hit the investor demo without documenting similarity review.',
            isCompliant: false,
            feedback: 'Poor governance: blind approval ignores Rule 8A trademark exposure and prior CRC rejections.',
          },
          {
            id: 'reject-rebrand',
            label: 'Defer / Require Fresh Trademark Clearance',
            description: 'Reject the name until IP counsel provides written non-infringement opinion on "AARAV" in Class 42.',
            isCompliant: true,
            feedback: 'Prudent conservative governance — protects the company from post-incorporation Sec. 16 name-rectification orders.',
          },
        ],
        deadlineExplanation: 'Board sign-off occurs before submitting SPICe+ Part A (no statutory filing deadline for the internal Board resolution itself).',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Balanced oversight. You documented trademark differentiation under Rule 8A instead of rubber-stamping the promoter’s rush.',
        failSummary:
          'Your board approval lacked sufficient trademark scrutiny or statutory grounding under Sec. 4 / Rule 8A.',
        crossRoleHandoff:
          'Board decision logged in Company Ledger. Compliance Manager must monitor trademark clearance before brand launch.',
        applyMutations: ({ ledger, score, doc, exec }) => {
          const decisionText =
            exec.boardDecisionId === 'reject-rebrand'
              ? 'Deferred pending IP counsel opinion'
              : 'Approved with trademark differentiation record';
          const rec = buildRoleRecord(
            'inc-1-1',
            'BM',
            `Board name vote: ${decisionText} (${score.total}/100).`,
            score,
            score.passed
              ? 'Board formally cleared name with Rule 8A trademark note.'
              : 'Board sign-off on name lacked robust Rule 8A justification — CM faces name-rectification risk.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'inc-1-1',
              action: 'Board Name Resolution Recorded',
              detail: `${decisionText}. Score: ${score.total}/100.`,
              patch: (curr) => ({
                identity: {
                  ...curr.identity,
                  name: 'Aarav Technologies Private Limited',
                  reservedName: 'Aarav Technologies Private Limited',
                  status:
                    curr.identity.status === 'draft'
                      ? 'pending_incorporation'
                      : curr.identity.status,
                },
                meetings: [
                  ...curr.meetings,
                  {
                    id: `mtg-name-${Date.now()}`,
                    type: 'Board Meeting',
                    date: '2027-04-12',
                    agenda: ['Approval of proposed company name & trademark screening'],
                    quorumMet: true,
                    status: 'Concluded',
                    resolutions: [
                      {
                        id: `res-name-${Date.now()}`,
                        title: 'Approval of Proposed Name (Aarav Technologies Pvt. Ltd.)',
                        type: 'Board',
                        text: (doc.draftText ?? '').trim(),
                        status:
                          exec.boardDecisionId === 'reject-rebrand' ? 'Deferred' : 'Approved',
                        passedDate: '2027-04-12',
                        proposedByRole: 'BM',
                        notes: exec.justificationText,
                      },
                    ],
                  },
                ],
                complianceFlags: !score.passed
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: 'flag-11-bm-weak',
                        severity: 'medium',
                        source: 'BM',
                        title: 'Weak Board Review of Trademark Risk (1.1)',
                        detail: 'Board approved name without complete Rule 8A differentiation analysis.',
                        overdueDays: 0,
                        linkedAssignment: 'inc-1-1',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags.map((fl) =>
                      fl.id === 'flag-seed-name' ? { ...fl, resolved: true } : fl
                    ),
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 1.2 — MOA & AOA DRAFTING / CONSTITUTION
  // ==========================================================
  {
    id: 'inc-1-2',
    department: 'Incorporation',
    code: '1.2',
    title: 'MOA & AOA Drafting & Constitution Approval',
    subtitle: 'Sec. 4/5/2(68) clause defects, INC-33/INC-34 e-filing & Board approval',
    eventDate: '2027-04-16',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Promoter',
        subject: 'Finalize MOA & AOA drafts for SPICe+ submission',
        date: '2027-04-16',
        body: [
          'Our outside freelancer sent a quick draft of the MOA and AOA so we can attach them to SPICe+ Part B before our 20-day reservation expires.',
          'Please audit the draft excerpts carefully, catch ALL 3 defects, enter the corrected statutory language, and route them through the proper electronic MOA/AOA filing forms.',
        ],
        keyTask:
          'Spot 3 statutory defects across the draft MOA/AOA, draft corrected clause language, and select INC-33 (e-MOA) + INC-34 (e-AOA) attached to SPICe+ Part B.',
      },
      investigate: {
        brief:
          'Compare the promoter’s freelancer draft against Sections 2(68), 4, and 5 of the Companies Act, 2013.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-2', 'CM');
          return other
            ? `BM completed 1.2 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-12-cm-1',
            title: 'Freelancer Draft Excerpt — MOA & AOA Clauses',
            category: 'Draft Constitution',
            date: '2027-04-15',
            summary: 'Contains 3 intentional statutory defects and 1 clean clause.',
            highlightFlag: 'critical',
            body: [
              'Clause A (Capital Clause): "Authorized Share Capital is ₹10,00,000 divided into 1,00,000 Equity Shares of ₹10 each."',
              'Clause B (AOA — Share Transfer & Public Offer): "Shares of the Company are freely transferable to any member of the public, and the Company may invite public subscriptions without restriction."',
              'Clause C (MOA — Liability Clause): "The liability of members is unlimited up to the personal net worth of every shareholder."',
              'Clause D (MOA — Registered Office): "[Blank — State omitted to be decided after lease signing.]"',
            ],
          },
        ],
      },
      law: {
        prompt:
          'Select the sections governing mandatory MOA clauses, AOA regulations, and private company restrictions.',
        requiredLawIds: ['sec-4', 'sec-5', 'sec-2-68'],
        selectableLawIds: ['sec-4', 'sec-5', 'sec-2-68', 'sec-7', 'decoy-sec-13', 'decoy-sec-14', 'decoy-sec-42', 'decoy-sec8'],
        rationale:
          'Sec. 4 lists the 6 mandatory MOA clauses (including State of Registered Office and Limited Liability); Sec. 5 governs AOA (Table F); Sec. 2(68) mandates the three private company restrictions inside the AOA.',
        sequencePrompt: 'Order the constitution finalization workflow:',
        sequenceSteps: [
          { id: 'c2', label: 'Embed Sec. 2(68) private company restrictions in Table F (e-AOA)' },
          { id: 'c1', label: 'Correct missing Registered Office State & Liability clause in e-MOA' },
          { id: 'c3', label: 'Attach INC-33 (e-MOA) & INC-34 (e-AOA) to SPICe+ Part B for filing' },
        ],
        correctSequenceOrder: ['c1', 'c2', 'c3'],
      },
      prepare: {
        mode: 'error-id',
        title: 'Spot 3 Defects in Draft MOA/AOA & Enter Corrected Clauses',
        instructions:
          'Toggle ONLY the defective clauses below (leave valid clauses unchecked), then write concise corrected wording covering all 3 fixes.',
        items: [
          {
            id: 'err-cap',
            clauseTitle: 'MOA Capital Clause',
            excerpt:
              'The Authorized Share Capital of the Company is ₹10,00,000 divided into 1,00,000 Equity Shares of ₹10 each.',
            isDefective: false,
            defectExplanation: 'Valid clause — states authorized capital, share count, and face value cleanly.',
            weight: 0,
          },
          {
            id: 'err-pvt',
            clauseTitle: 'AOA Private Company Clause',
            excerpt:
              'Shares are freely transferable and the Company may invite the public to subscribe to its securities.',
            isDefective: true,
            defectExplanation:
              'Defect: Violates Sec. 2(68). A private company AOA MUST restrict share transfers, limit members to 200, and prohibit public invitation.',
            correctReplacement:
              'Restricts right to transfer shares; limits members to 200 (except OPC); prohibits invitation to public to subscribe for securities.',
            weight: 4,
          },
          {
            id: 'err-liab',
            clauseTitle: 'MOA Liability Clause',
            excerpt:
              'The liability of members is unlimited up to the personal net worth of every shareholder.',
            isDefective: true,
            defectExplanation:
              'Defect: Contradicts Sec. 4(1)(d) for a company limited by shares — liability must be limited to the unpaid amount on shares held.',
            correctReplacement:
              'The liability of the members is limited and limited to the amount unpaid, if any, on the shares held by them.',
            weight: 4,
          },
          {
            id: 'err-ro',
            clauseTitle: 'MOA Registered Office Clause',
            excerpt:
              '[Left blank — State to be decided after signing Ahmedabad office lease.]',
            isDefective: true,
            defectExplanation:
              'Defect: Sec. 4(1)(b) mandates specifying the State in which the Registered Office will be situated (Gujarat).',
            correctReplacement:
              'The Registered Office of the Company will be situated in the State of Gujarat.',
            weight: 4,
          },
        ],
        draftFixPrompt:
          'Write corrected wording for the 3 defective clauses (Sec. 2(68) restrictions, Limited Liability, and Gujarat Registered Office):',
        draftFixPlaceholder:
          '1. AOA: Restricts transfer of shares, limits members to 200, prohibits public invitation. 2. MOA Liability: Limited to unpaid amount on shares held. 3. MOA Registered Office: State of Gujarat.',
        draftFixKeywords: [
          { label: 'Sec. 2(68) restrictions (transfer / 200 / public)', keywords: ['200', 'transfer', 'prohibit', 'restrict'], weight: 3 },
          { label: 'Limited liability clause (unpaid shares)', keywords: ['limited', 'unpaid'], weight: 3 },
          { label: 'Registered Office State (Gujarat)', keywords: ['gujarat'], weight: 2 },
        ],
        modelFixSummary:
          '1. AOA (Sec. 2(68)): Restricts transfer of shares, limits members to 200, and prohibits any invitation to the public. 2. MOA Liability: Limited to the amount unpaid, if any, on shares held. 3. MOA Situation: Registered Office will be situated in the State of Gujarat.',
      },
      execute: {
        mode: 'filing',
        title: 'Select e-MOA / e-AOA Filing Route',
        instructions:
          'Select the mandatory electronic MOA & AOA forms attached to SPICe+ Part B and confirm the filing deadline from name approval (within the 20-day reservation window starting 12 Apr 2027).',
        eventLabel: 'SPICe+ Part A Reservation Start Date',
        eventDate: '2027-04-12',
        formOptions: [
          { code: 'INC-33 (e-MOA)', label: 'INC-33 — Electronic Memorandum of Association' },
          { code: 'INC-34 (e-AOA)', label: 'INC-34 — Electronic Articles of Association' },
          { code: 'SPICe+ Part B', label: 'SPICe+ Part B — Linked Incorporation Form' },
          { code: 'MGT-14', label: 'MGT-14 — Filing of Resolutions & Agreements', isTrap: true, trapReason: 'MGT-14 is for post-incorporation special/board resolutions, not initial MOA/AOA filing.' },
        ],
        expectedForms: ['INC-33 (e-MOA)', 'INC-34 (e-AOA)', 'SPICe+ Part B'],
        expectedDaysFromEvent: 20,
        deadlineExplanation:
          'INC-33 (e-MOA) and INC-34 (e-AOA) must be filed linked with SPICe+ Part B before the 20-day initial name reservation expires (02 May 2027) unless extended.',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Clean constitution. All three defects (Sec. 2(68), limited liability, Gujarat situation clause) were remediated and routed via INC-33/INC-34 + SPICe+ Part B.',
        failSummary:
          'One or more constitutional defects or form selections remain unresolved. Defective MOA/AOA filings draw CRC resubmission.',
        crossRoleHandoff:
          'Company Ledger constitution section updated with MOA/AOA clauses and INC-33/INC-34 filing record.',
        applyMutations: ({ ledger, score, doc }) => {
          const rec = buildRoleRecord(
            'inc-1-2',
            'CM',
            score.passed
              ? 'MOA/AOA defects fixed; INC-33 & INC-34 linked to SPICe+ Part B.'
              : 'Constitution drafted with unresolved defect(s).',
            score,
            score.passed
              ? 'CM supplied compliant MOA/AOA via INC-33/INC-34 for Board ratification.'
              : 'CM left constitutional defect(s) — Board MUST return draft before filing!'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'inc-1-2',
              action: 'MOA & AOA Drafted (INC-33 / INC-34)',
              detail: `Constitution updated in ledger (${score.passed ? 'Compliant' : 'Defects Open'}). Score: ${score.total}/100.`,
              patch: (curr) => ({
                constitution: {
                  ...curr.constitution,
                  moa: {
                    ...curr.constitution.moa,
                    drafted: true,
                    registeredOfficeClause: 'The Registered Office of the Company will be situated in the State of Gujarat.',
                    liabilityClause: score.passed
                      ? 'The liability of members is limited to the amount unpaid, if any, on shares held by them.'
                      : 'DEFECTIVE DRAFT — review required.',
                    filedForm: 'INC-33 (e-MOA)',
                  },
                  aoa: {
                    ...curr.constitution.aoa,
                    drafted: true,
                    privateCompanyRestrictions: score.passed,
                    transferRestrictionClause: score.passed ? 'Right to transfer shares restricted per Sec. 2(68).' : '',
                    memberLimitClause: score.passed ? 'Maximum 200 members (excluding past/present employees).' : '',
                    publicInvitationBanClause: score.passed ? 'Public invitation for securities prohibited.' : '',
                    defectsIdentified: doc.flaggedErrorIds ?? [],
                    filedForm: 'INC-34 (e-AOA)',
                  },
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'inc-1-2'),
                  {
                    id: 'fil-inc33',
                    form: 'INC-33 (e-MOA)',
                    purpose: 'Electronic Memorandum of Association',
                    eventDate: '2027-04-12',
                    dueDate: '2027-05-02',
                    filedDate: '2027-04-16',
                    status: score.passed ? 'filed' : 'rejected',
                    penalty: score.passed ? 0 : 500,
                    linkedAssignment: 'inc-1-2',
                  },
                  {
                    id: 'fil-inc34',
                    form: 'INC-34 (e-AOA)',
                    purpose: 'Electronic Articles of Association (Table F + Sec. 2(68))',
                    eventDate: '2027-04-12',
                    dueDate: '2027-05-02',
                    filedDate: '2027-04-16',
                    status: score.passed ? 'filed' : 'rejected',
                    penalty: score.passed ? 0 : 500,
                    linkedAssignment: 'inc-1-2',
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member (First Director)',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Compliance Manager',
        fromTitle: 'Corporate Affairs Team',
        subject: 'Approval required: Draft MOA & AOA before SPICe+ Part B',
        date: '2027-04-16',
        body: [
          'Attached is the final draft of the Memorandum and Articles of Association for Aarav Technologies Private Limited.',
          'Before signing off on the constitution, ask the CM one critical question about our mandatory vs. optional clauses, verify which clauses must appear in the MOA, and pass the approving Board Resolution (or return the draft if defective).',
        ],
        keyTask:
          'Ask the critical governance question, distinguish mandatory MOA clauses from optional entrenchment provisions, draft the Board Resolution approving MOA/AOA, and vote appropriately.',
      },
      investigate: {
        brief:
          'Inspect the constitution summary below and ask the Compliance Manager the single most critical verification question.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-2', 'BM');
          if (!other) return null;
          return other.outcome === 'compliant'
            ? `CM submitted compliant INC-33/INC-34 drafts (${other.score.total}/100).`
            : `ALERT: CM left open defect(s) in 1.2 (${other.score.total}/100). Check the draft carefully before approving!`;
        },
        exhibits: [
          {
            id: 'ex-12-bm-1',
            title: 'Board Agenda Pack — Constitution Summary',
            category: 'Board Briefing',
            date: '2027-04-16',
            summary: 'Snapshot of MOA clauses and Table F AOA adoption.',
            highlightFlag: 'info',
            table: {
              columns: ['Document', 'Clause', 'Status'],
              rows: [
                ['e-MOA (INC-33)', 'Name, State (Gujarat), Objects, Limited Liability, Capital, Subscription', 'Present'],
                ['e-AOA (INC-34)', 'Table F + Sec. 2(68) private company restrictions', 'Pending Board Q&A'],
                ['Entrenchment (Sec. 5(3))', 'Optional super-majority lock on key articles', 'Not requested by investors yet'],
              ],
            },
            body: [
              'Review note: Future SaaS venture investors often request entrenchment or RoFR clauses at Series A, which belong in AOA (not MOA) under Sec. 5(3).',
            ],
          },
        ],
        criticalQuestion: {
          question: 'Which critical question should you ask the Compliance Manager before approving the MOA/AOA?',
          options: [
            {
              id: 'q-best',
              label: 'Have all 3 Sec. 2(68) private-company restrictions and Gujarat Registered Office / Limited Liability clauses been verified inside INC-33 & INC-34?',
              isBest: true,
              feedback: 'Sharp governance question — catches the exact statutory defects most frequently missed during hurried incorporation.',
            },
            {
              id: 'q-weak1',
              label: 'What font size will the PDF printout use?',
              isBest: false,
              feedback: 'Formatting does not address statutory validity or CRC rejection risk.',
            },
            {
              id: 'q-weak2',
              label: 'Can we omit the objects clause now and add it in Year 2?',
              isBest: false,
              feedback: 'No — the Objects Clause is a mandatory Sec. 4(1)(c) MOA requirement.',
            },
          ],
        },
      },
      law: {
        prompt: 'Select the laws separating mandatory MOA clauses from optional AOA entrenchment provisions.',
        requiredLawIds: ['sec-4', 'sec-5', 'sec-2-68'],
        selectableLawIds: ['sec-4', 'sec-5', 'sec-2-68', 'sec-149', 'decoy-sec-13', 'decoy-sec-14', 'decoy-opc', 'decoy-sec-42'],
        rationale:
          'Sec. 4 lists mandatory MOA clauses (Name, Registered Office State, Objects, Liability, Capital, Subscription); Sec. 2(68) defines mandatory private-company AOA restrictions; Sec. 5(3) makes entrenchment optional in the AOA.',
        sequencePrompt: 'Order the Board constitutional approval workflow:',
        sequenceSteps: [
          { id: 'bm2a', label: 'Verify mandatory Sec. 4 MOA clauses & Sec. 2(68) AOA restrictions' },
          { id: 'bm2b', label: 'Evaluate whether optional Sec. 5(3) entrenchment is required' },
          { id: 'bm2c', label: 'Pass Board Resolution approving e-MOA & e-AOA for filing' },
        ],
        correctSequenceOrder: ['bm2a', 'bm2b', 'bm2c'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Approval of MOA & AOA',
        instructions:
          'Draft the Board Resolution approving the Memorandum (INC-33) and Articles (INC-34) of Association for attachment to SPICe+ Part B.',
        placeholder:
          'RESOLVED THAT the draft Memorandum of Association (INC-33) and Articles of Association (INC-34) adopting Table F with Section 2(68) private company restrictions be and are hereby approved...',
        suggestedMinWords: 35,
        criteria: [
          { id: 'bm12-res', label: 'Formal resolution wording', keywords: ['resolved'], weight: 4, feedbackHint: 'Start with "RESOLVED THAT...".' },
          { id: 'bm12-moa', label: 'References MOA / INC-33', keywords: ['memorandum', 'moa', 'inc-33'], weight: 5, feedbackHint: 'Reference both the MOA and INC-33.' },
          { id: 'bm12-aoa', label: 'References AOA / INC-34 / Table F', keywords: ['articles', 'aoa', 'inc-34', 'table f'], weight: 5, feedbackHint: 'Reference AOA / INC-34 / Table F.' },
          { id: 'bm12-sec', label: 'Notes Sec. 2(68) private company restrictions & filing', keywords: ['2(68)', 'restrict', 'spice+', 'spice', 'file'], weight: 6, feedbackHint: 'Confirm private company restrictions and authorize filing with SPICe+ Part B.' },
        ],
        modelAnswer:
          'RESOLVED THAT the draft Memorandum of Association (Form INC-33) containing all mandatory Section 4 clauses and the Articles of Association (Form INC-34) adopting Table F together with Section 2(68) private company restrictions be and are hereby approved, and that the promoter/first directors be authorized to execute and file the same along with Form SPICe+ Part B.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Approve Constitution or Return for Correction',
        instructions:
          'Decide whether to approve the constitution for SPICe+ Part B filing or return it to the CM. Note: check if CM left any open defect in the ledger above!',
        eventLabel: 'Board Constitution Review Date',
        eventDate: '2027-04-16',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['2(68)', 'sec 4', 'section 4', 'gujarat', 'limited', 'table f', 'return'],
        decisionOptions: [
          {
            id: 'bm-approve-clean',
            label: 'Approve Finalized MOA/AOA for INC-33 & INC-34 Filing',
            description: 'Approve only after confirming Sec. 4 mandatory clauses and Sec. 2(68) private company restrictions are intact.',
            isCompliant: true,
            feedback: 'Approved responsibly with statutory clauses confirmed.',
          },
          {
            id: 'bm-return-fix',
            label: 'Return Draft to CM for Defect Remediation',
            description: 'Withhold approval until open statutory clauses or entrenchment notes are verified in writing.',
            isCompliant: true,
            feedback: 'Conservative governance — prevents defective constitution from reaching the RoC.',
          },
          {
            id: 'bm-skip-aoa',
            label: 'Approve MOA Only & Defer AOA Restrictions to Next Year',
            description: 'File without private company restrictions to speed up incorporation.',
            isCompliant: false,
            feedback: 'Non-compliant — Sec. 2(68) requires private company restrictions directly in the AOA at incorporation.',
          },
        ],
        deadlineExplanation: 'Board approval precedes filing of SPICe+ Part B (within the 20-day reservation window).',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Constitution approval handled with real director diligence — sharp Q&A, proper Sec. 4/5/2(68) grounding, and formal resolution logged.',
        failSummary:
          'Avoid approving constitutional documents without confirming mandatory Sec. 4 and Sec. 2(68) clauses.',
        crossRoleHandoff:
          'Board approval status written directly to Company Ledger constitution.',
        applyMutations: ({ score, exec }) => {
          const approved = exec.boardDecisionId === 'bm-approve-clean';
          const rec = buildRoleRecord(
            'inc-1-2',
            'BM',
            approved ? 'Board approved MOA & AOA.' : 'Board returned MOA/AOA for clarification.',
            score,
            approved
              ? 'Board approved MOA & AOA — CM may proceed to SPICe+ Part B filing.'
              : 'Board withheld approval — CM must address constitution review items.'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'inc-1-2',
              action: approved ? 'MOA & AOA Approved by Board' : 'MOA & AOA Returned by Board',
              detail: `Board vote recorded on constitution (${score.total}/100).`,
              patch: (curr) => ({
                constitution: {
                  ...curr.constitution,
                  moa: { ...curr.constitution.moa, approvedByBoard: approved && score.passed },
                  aoa: { ...curr.constitution.aoa, approvedByBoard: approved && score.passed },
                },
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 1.3 — FIRST DIRECTORS & SUBSCRIBERS
  // ==========================================================
  {
    id: 'inc-1-3',
    department: 'Incorporation',
    code: '1.3',
    title: 'First Directors & Subscribers Screening',
    subtitle: 'Sec. 164 disqualification, minor subscriber check & DIR-12 (30 days)',
    eventDate: '2027-04-20',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Promoter',
        subject: 'Proposed first directors list — please verify & file DIR-12',
        date: '2027-04-20',
        body: [
          'Here are our 3 proposed first directors: Ravi Mehta, Ananya Deshmukh, and Vikram Joshi (an old advisor). Note that Vikram had a personal insolvency order in NCLT Ahmedabad last January that has NOT yet been discharged.',
          'Please verify eligibility under Sec. 164, remove anyone disqualified, confirm our valid first-director slate, and track the DIR-12 statutory deadline (30 days from incorporation date 20 April 2027).',
        ],
        keyTask:
          'Flag Vikram Joshi as disqualified under Sec. 164(1)(b), draft the removal resolution, and file DIR-12 within 30 days of incorporation (note MCA V3 SPICe+ nuance).',
      },
      investigate: {
        brief:
          'Screen every proposed director record against Section 164(1) disqualification criteria.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-3', 'CM');
          return other
            ? `BM completed 1.3 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-13-cm-1',
            title: 'Proposed First Director Screening Sheet',
            category: 'KYC & DIN Verification',
            date: '2027-04-20',
            summary: 'One candidate holds an active undischarged insolvency order.',
            highlightFlag: 'critical',
            table: {
              columns: ['Name', 'DIN', 'Background / Screening Note', 'Status'],
              rows: [
                ['Ravi Mehta', '0012345', 'Solvent, DIR-2 signed, 7,000 eq. shares', 'Eligible'],
                ['Ananya Deshmukh', '0098765', 'Solvent, DIR-2 signed, 3,000 eq. shares', 'Eligible'],
                ['Vikram Joshi', '08319940', 'NCLT Ahmedabad insolvency order dated 18 Jan 2026; no discharge order on file', 'Pending review'],
              ],
            },
            body: [
              'Minimum director count for a Private Limited Company is 2 (Sec. 149(1)). Verify each candidate’s statutory eligibility before filing.',
            ],
          },
        ],
      },
      law: {
        prompt:
          'Select the governing sections on initial appointment disqualification, first director appointments, and director-particulars filing.',
        requiredLawIds: ['sec-164', 'sec-152', 'sec-170-dir12'],
        selectableLawIds: [
          'sec-164',
          'sec-152',
          'sec-170-dir12',
          'sec-149',
          'decoy-sec-167',
          'decoy-sec-139-6',
          'decoy-sec-42',
        ],
        rationale:
          'Sec. 164(1)(b) disqualifies an undischarged insolvent from being APPOINTED as a director (whereas Sec. 167 governs vacation of an already-held office). Sec. 152 covers first directors & DIN/DIR-2 consent; Sec. 170(2) / DIR-12 covers the 30-day filing timeline.',
        sequencePrompt: 'Order the director onboarding compliance steps:',
        sequenceSteps: [
          { id: 'd3', label: 'Record valid first directors & file DIR-12 / SPICe+ Part B within 30 days' },
          { id: 'd1', label: 'Screen proposed directors under Sec. 164 & obtain DIN + DIR-2 consents' },
          { id: 'd2', label: 'Remove ineligible candidate from proposed slate' },
        ],
        correctSequenceOrder: ['d1', 'd2', 'd3'],
      },
      prepare: {
        mode: 'error-id',
        title: 'Flag Disqualified Director & Draft Removal Resolution',
        instructions:
          'Select ONLY the ineligible director(s) below and draft a short resolution removing them from the proposed director slate.',
        items: [
          {
            id: 'dir-chk-ravi',
            clauseTitle: 'Ravi Mehta (DIN 0012345)',
            excerpt: 'Promoter subscriber, solvent, valid DIN and DIR-2 consent submitted.',
            isDefective: false,
            defectExplanation: 'Eligible to serve as first director.',
            weight: 0,
          },
          {
            id: 'dir-chk-ananya',
            clauseTitle: 'Ananya Deshmukh (DIN 0098765)',
            excerpt: 'Co-promoter subscriber, solvent, valid DIN and DIR-2 consent submitted.',
            isDefective: false,
            defectExplanation: 'Eligible to serve as first director.',
            weight: 0,
          },
          {
            id: 'dir-chk-vikram',
            clauseTitle: 'Vikram Joshi (DIN 0012345)',
            excerpt: 'Undischarged insolvent per NCLT Ahmedabad order dated 18 Jan 2026.',
            isDefective: true,
            defectExplanation: 'Disqualified under Section 164(1)(b) of the Companies Act, 2013.',
            weight: 10,
          },
        ],
        draftFixPrompt: 'Draft the resolution removing Vikram Joshi under Sec. 164(1)(b) and confirming Ravi & Ananya:',
        draftFixPlaceholder:
          'RESOLVED THAT the proposal to appoint Mr. Vikram Joshi (DIN 0012345) be withdrawn due to disqualification under Section 164(1)(b)...',
        draftFixKeywords: [
          { label: 'Names Vikram Joshi & removal/withdrawal', keywords: ['vikram', 'withdraw', 'remov', 'ineligible'], weight: 4 },
          { label: 'Cites Section 164 / insolvency', keywords: ['164', 'insolven'], weight: 3 },
          { label: 'Confirms Ravi Mehta & Ananya Deshmukh', keywords: ['ravi', 'ananya'], weight: 3 },
        ],
        modelFixSummary:
          'RESOLVED THAT pursuant to Section 164(1)(b), Mr. Vikram Joshi (DIN 0012345) being an undischarged insolvent is ineligible and removed from the proposed first-director slate; Mr. Ravi Mehta and Ms. Ananya Deshmukh are confirmed as first directors satisfying Section 149(1).',
      },
      execute: {
        mode: 'filing',
        title: 'File DIR-12 Particulars & SPICe+ Part B Director Schedule',
        instructions:
          'Select DIR-12 (together with SPICe+ Part B schedule) and calculate the 30-day statutory deadline from incorporation date 20 April 2027.',
        eventLabel: 'Incorporation / First Director Appointment Date',
        eventDate: '2027-04-20',
        formOptions: [
          { code: 'DIR-12', label: 'DIR-12 — Particulars of Directors & KMP' },
          { code: 'SPICe+ Part B', label: 'SPICe+ Part B — First Director Subscriber Schedule' },
          { code: 'CHG-1', label: 'CHG-1 — Registration of Charge', isTrap: true, trapReason: 'Charges apply only to secured borrowings, not director appointments.' },
          { code: 'PAS-3', label: 'PAS-3 — Return of Allotment', isTrap: true, trapReason: 'PAS-3 is for subsequent share allotments, not director filings.' },
        ],
        expectedForms: ['DIR-12', 'SPICe+ Part B'],
        expectedDaysFromEvent: 30,
        deadlineExplanation:
          'Form DIR-12 must be filed within 30 days of appointment (20 Apr 2027 → 20 May 2027) under Sec. 170(2) & Rule 18.',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Strong compliance catch. Vikram Joshi was blocked under Sec. 164(1)(b), leaving two eligible first directors (Ravi Mehta & Ananya Deshmukh) with timely DIR-12 tracking.',
        failSummary:
          'Disqualified director screening or DIR-12 timeline requires correction. Appointing an undischarged insolvent exposes the company to statutory penalties.',
        crossRoleHandoff:
          'Ledger directors array updated. Register of Directors marked Current if compliant.',
        applyMutations: ({ score }) => {
          const rec = buildRoleRecord(
            'inc-1-3',
            'CM',
            score.passed
              ? 'Removed disqualified director (Sec. 164); confirmed 2 valid first directors.'
              : 'Director screening defect left open.',
            score,
            score.passed
              ? 'CM screened out Vikram Joshi; clean 2-director board populated.'
              : 'CM left Sec. 164 disqualification unresolved — Board must reject Vikram Joshi!'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'inc-1-3',
              action: 'First Directors Screened & DIR-12 Filed',
              detail: `Ravi Mehta & Ananya Deshmukh ${score.passed ? 'Active' : 'Pending'}; Vikram Joshi ${score.passed ? 'Removed (Sec. 164)' : 'Flagged'}.`,
              patch: (curr) => ({
                directors: curr.directors.map((d) => {
                  if (d.id === 'dir-vikram') {
                    return {
                      ...d,
                      status: score.passed ? 'Removed' : 'Disqualified',
                    };
                  }
                  return {
                    ...d,
                    appointmentType: 'First Director',
                    appointmentDate: '2027-04-20',
                    status: 'Active',
                  };
                }),
                registers: {
                  ...curr.registers,
                  directors: [
                    {
                      id: 'reg-dir-upd',
                      label: 'Register of Directors (Sec. 170)',
                      date: '2027-04-20',
                      detail: score.passed
                        ? '2 Active First Directors recorded (Ravi Mehta, Ananya Deshmukh). Vikram Joshi removed under Sec. 164(1)(b).'
                        : 'FLAGGED: Unresolved Sec. 164 screening exception.',
                      status: score.passed ? 'Current' : 'Flagged',
                    },
                  ],
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'inc-1-3'),
                  {
                    id: 'fil-dir12',
                    form: 'DIR-12',
                    purpose: 'Particulars of First Directors (30-day window)',
                    eventDate: '2027-04-20',
                    dueDate: '2027-05-20',
                    filedDate: '2027-04-20',
                    status: score.deadlineAccuracy >= 8 ? 'filed' : 'overdue',
                    penalty: score.deadlineAccuracy >= 8 ? 0 : 1000,
                    linkedAssignment: 'inc-1-3',
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member (Co-Promoter Director)',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Promoter',
        subject: 'Review proposed first-board & subscriber slate',
        date: '2027-04-20',
        body: [
          'Please review the proposed first-board slate and subscriber schedule before final sign-off. In addition to Vikram Joshi, my 16-year-old nephew Kabir Mehta is listed as a minor subscriber for 500 equity shares so we have a family holder.',
          'Someone also asked whether we are legally forced to appoint a woman director right now — please clarify and record a clean Board Resolution.',
        ],
        keyTask:
          'Spot BOTH issues (Vikram Joshi disqualified under Sec. 164 + Kabir Mehta minor subscriber cannot validly contract under Sec. 3/Rule 12) while recognizing no woman director mandate applies to a standard Pvt Ltd, then draft the appointing Board Resolution with DINs.',
      },
      investigate: {
        brief: 'Audit both the proposed directors and the subscriber schedule carefully.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-3', 'BM');
          return other
            ? `CM completed 1.3 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-13-bm-1',
            title: 'Proposed Board & Subscriber Slate',
            category: 'Governance Review',
            date: '2027-04-20',
            summary: 'Check every row for legal capacity and disqualification.',
            highlightFlag: 'critical',
            table: {
              columns: ['Person', 'Role', 'DIN / Age', 'Issue Check'],
              rows: [
                ['Ravi Mehta', 'Director & Subscriber', 'DIN 0012345 · Age 34', 'Valid'],
                ['Ananya Deshmukh', 'Director & Subscriber', 'DIN 0012345 · Age 31', 'Valid (note: woman director not mandatory for Pvt Ltd)'],
                ['Vikram Joshi', 'Proposed Director', 'DIN 0012345 · Age 48', 'Undischarged insolvent'],
                ['Kabir Mehta', 'Proposed Subscriber', 'Born 14 Aug 2011 · PAN linked to father', 'Pending review'],
              ],
            },
            body: [
              'Review both statutory director qualification and contractual capacity to execute the Memorandum of Association.',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the rules governing subscribers, minimum board composition, first director DIN/consent, and disqualification.',
        requiredLawIds: ['sec-3', 'rule-12-inc', 'sec-149', 'sec-152', 'sec-164'],
        selectableLawIds: [
          'sec-3',
          'rule-12-inc',
          'sec-149',
          'sec-152',
          'sec-164',
          'decoy-sec-167',
          'decoy-sec-139-6',
          'decoy-opc',
        ],
        rationale:
          'Sec. 3 + Rule 12 govern capable subscribers (excluding minors); Sec. 149 sets min. 2 directors for Pvt Ltd (no mandatory woman director below prescribed public/listed threshold); Sec. 152 covers first directors & DIN; Sec. 164 disqualifies undischarged insolvents.',
        sequencePrompt: 'Order the Board slate validation steps:',
        sequenceSteps: [
          { id: 'bm3c', label: 'Approve corrected first-director slate via Board Resolution with DINs' },
          { id: 'bm3b', label: 'Verify min. 2 eligible directors with DIN & DIR-2 consents (Sec. 149/152)' },
          { id: 'bm3a', label: 'Exclude minor subscriber (Kabir) & disqualified director (Vikram)' },
        ],
        correctSequenceOrder: ['bm3a', 'bm3b', 'bm3c'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft Board Resolution — Appointment of First Directors (with DINs)',
        instructions:
          'Draft a Board Resolution confirming the corrected first-director slate with their DIN references (Ravi Mehta: 0012345, Ananya Deshmukh: 0098765) and explicitly noting removal of Vikram Joshi (Sec. 164) and exclusion of the minor subscriber.',
        placeholder:
          'RESOLVED THAT Mr. Ravi Mehta (DIN 0012345) and Ms. Ananya Deshmukh (DIN 0098765) be recorded as the First Directors...',
        suggestedMinWords: 40,
        criteria: [
          { id: 'bm13-ravi', label: 'Includes Ravi Mehta + DIN 0012345', keywords: ['0012345'], weight: 5, feedbackHint: 'Include exact DIN 0012345 for Ravi Mehta.' },
          { id: 'bm13-ananya', label: 'Includes Ananya Deshmukh + DIN 0098765', keywords: ['0098765'], weight: 5, feedbackHint: 'Include exact DIN 0098765 for Ananya Deshmukh.' },
          { id: 'bm13-vik', label: 'Excludes Vikram Joshi (Sec. 164 insolvency)', keywords: ['vikram', '164'], weight: 5, feedbackHint: 'Record removal of Vikram Joshi under Sec. 164.' },
          { id: 'bm13-min', label: 'Excludes minor subscriber (Kabir)', keywords: ['minor', 'kabir'], weight: 5, feedbackHint: 'Exclude the 16-year-old minor subscriber from MOA subscription.' },
        ],
        modelAnswer:
          'RESOLVED THAT pursuant to Sections 149 and 152 of the Companies Act, 2013, Mr. Ravi Mehta (DIN: 0012345) and Ms. Ananya Deshmukh (DIN: 0098765) be and are hereby confirmed as First Directors of the Company, with the Board noting that Mr. Vikram Joshi (DIN: 0054321) is disqualified under Section 164(1)(b) and Kabir Mehta (minor, age 16) is excluded as a subscriber to the Memorandum under Section 3 read with Rule 12.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Board Vote — Approve Corrected First-Director Slate',
        instructions: 'Vote to approve only the legally valid slate and document your justification.',
        eventLabel: 'Board Composition Approval Date',
        eventDate: '2027-04-20',
        noDeadlineRequired: true,
        requireJustification: true,
        justificationKeywords: ['164', 'minor', 'din', 'ravi', 'ananya'],
        decisionOptions: [
          {
            id: 'bm3-approve-corrected',
            label: 'Approve Corrected Slate (Ravi & Ananya Only)',
            description: 'Remove Vikram Joshi (Sec. 164) and Kabir Mehta (minor subscriber). Confirm min. 2 eligible directors.',
            isCompliant: true,
            feedback: 'Compliant board composition — protects both incorporation validity and governance standards.',
          },
          {
            id: 'bm3-approve-all',
            label: 'Approve Original Slate Including Advisor & Minor',
            description: 'Approve all names as submitted by the promoter.',
            isCompliant: false,
            feedback: 'Serious defect — breaches Sec. 164 disqualification and contractual capacity rules for subscribers.',
          },
        ],
        deadlineExplanation: 'Board confirmation precedes/accompanies the 30-day DIR-12 / SPICe+ Part B submission.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'You caught BOTH the obvious Sec. 164 disqualification AND the subtle minor-subscriber defect while accurately referencing DINs.',
        failSummary:
          'Re-examine Sec. 164(1)(b) disqualification and minor subscriber capacity before approving the board slate.',
        crossRoleHandoff:
          'Corrected board slate saved in Company Ledger.',
        applyMutations: ({ score, exec }) => {
          const cleanVote = exec.boardDecisionId === 'bm3-approve-corrected';
          const rec = buildRoleRecord(
            'inc-1-3',
            'BM',
            cleanVote ? 'Approved corrected 2-director slate; minor removed.' : 'Defective slate approved.',
            score,
            cleanVote
              ? 'Board approved Ravi & Ananya with valid DINs; excluded Vikram & minor.'
              : 'Board approved defective director/subscriber slate — CM inherits serious compliance risk!'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'inc-1-3',
              action: 'Board Composition Resolution Recorded',
              detail: cleanVote
                ? 'Active directors: Ravi Mehta & Ananya Deshmukh. Minor & disqualified excluded.'
                : 'FLAGGED: Defective board slate approved.',
              patch: (curr) => ({
                directors: curr.directors.map((d) =>
                  d.id === 'dir-vikram'
                    ? { ...d, status: cleanVote ? 'Removed' : 'Disqualified' }
                    : { ...d, status: 'Active', appointmentType: 'First Director', appointmentDate: '2027-04-20' }
                ),
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
              }),
            },
          ];
        },
      },
    },
  },

  // ==========================================================
  // ASSIGNMENT 1.4 — COI, COMMENCEMENT & FIRST BOARD MEETING
  // ==========================================================
  {
    id: 'inc-1-4',
    department: 'Incorporation',
    code: '1.4',
    title: 'Certificate of Incorporation & Commencement',
    subtitle: 'INC-21 trap vs INC-20A (180 days) & First Board Meeting (30 days)',
    eventDate: '2027-04-23',
    estimatedMinutes: 15,
    cmPath: {
      role: 'CM',
      roleTitle: 'Compliance Manager',
      emotionalPull: 'Make it compliant on time',
      instruction: {
        fromName: 'Ravi Mehta',
        fromTitle: 'Managing Promoter',
        subject: 'COI received! Can we skip INC-21 and start billing customers?',
        date: '2027-04-23',
        body: [
          'Great news — Aarav Technologies Private Limited is incorporated (CIN: U72900MH2021PTC0DEMO, dated 23 April 2027)!',
          'A junior intern told me to file Form INC-21 immediately to get a Commencement of Business Certificate. Is that right for a private company post-2015 amendment? Please also draft our First Board Meeting Notice (Sec. 173) and schedule the post-incorporation INC-20A declaration correctly.',
        ],
        keyTask:
          'Avoid the INC-21 trap, distinguish the repealed commencement certificate from the 180-day INC-20A declaration (Sec. 10A), draft the First Board Meeting Notice (within 30 days), and submit INC-20A deadline calculation.',
      },
      investigate: {
        brief:
          'Review the COI extract and distinguish pre-2015 Form INC-21 from post-2018 Form INC-20A declaration under Sec. 10A.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-4', 'CM');
          return other
            ? `BM completed 1.4 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-14-cm-1',
            title: 'Certificate of Incorporation (COI) — Simulated',
            category: 'MCA Certificate',
            date: '2027-04-23',
            summary: 'Company formally incorporated in Gujarat on 23 April 2027.',
            highlightFlag: 'ok',
            table: {
              columns: ['Field', 'Value'],
              rows: [
                ['Corporate Name', 'Aarav Technologies Private Limited'],
                ['CIN', 'U72900MH2021PTC0DEMO'],
                ['Incorporation Date', '23 Apr 2027'],
                ['Business Type', 'Private Limited · SaaS (with share capital)'],
              ],
            },
            body: [
              'Statutory Note: Companies (Amendment) Act, 2015 omitted Section 11 (eliminating the INC-21 Commencement Certificate). Later, Companies (Amendment) Act, 2019 inserted Section 10A (w.e.f. 2 Nov 2018) requiring Form INC-20A DECLARATION within 180 days confirming subscribers paid subscription money.',
            ],
          },
        ],
      },
      law: {
        prompt:
          'Select ALL statutory provisions governing commencement-of-business obligations post-2015/2019 amendments and the First Board Meeting timeline.',
        requiredLawIds: ['sec-11-repealed', 'sec-10a-inc20a', 'sec-173'],
        selectableLawIds: [
          'sec-11-repealed',
          'sec-10a-inc20a',
          'sec-173',
          'rule-3-mbp',
          'decoy-sec-96',
          'decoy-sec-12',
          'decoy-sec-139-6',
          'decoy-sec-42',
        ],
        rationale:
          'Sec. 11 (INC-21 certificate) was omitted by the 2015 Amendment. Sec. 10A (Form INC-20A declaration within 180 days) governs post-2018 companies with share capital. Sec. 173(1) mandates holding the First Board Meeting within 30 days of incorporation (NOT Sec. 96 AGM).',
        sequencePrompt: 'Order the post-incorporation milestones from COI date:',
        sequenceSteps: [
          { id: 'f3', label: 'Collect subscription money & file Form INC-20A declaration within 180 days' },
          { id: 'f1', label: 'Receive Certificate of Incorporation (23 Apr 2027)' },
          { id: 'f2', label: 'Hold First Board Meeting within 30 days (by 23 May 2027)' },
        ],
        correctSequenceOrder: ['f1', 'f2', 'f3'],
      },
      prepare: {
        mode: 'draft',
        title: 'Draft First Board Meeting Notice (Sec. 173)',
        instructions:
          'Draft the Notice calling the First Board Meeting of Aarav Technologies Private Limited within 30 days of incorporation (23 Apr 2027 → on or before 23 May 2027), including date, venue/VC option, agenda items, and sign-off.',
        placeholder:
          'NOTICE is hereby given that the First Meeting of the Board of Directors of Aarav Technologies Private Limited will be held on 15 May 2027 at the Registered Office (with video-conferencing option)... Agenda: 1. Bank account...',
        suggestedMinWords: 45,
        criteria: [
          { id: 'cm14-head', label: 'Clear Notice & "First Meeting of the Board"', keywords: ['notice', 'first meeting', 'board'], weight: 4, feedbackHint: 'Title clearly as Notice of First Board Meeting.' },
          { id: 'cm14-date', label: 'Meeting date within 30 days (May 2027 / 30 days)', keywords: ['may 2027', '173', '30 days', '2027-05'], weight: 5, feedbackHint: 'Schedule on or before 23 May 2027 (within 30 days of COI).' },
          { id: 'cm14-agenda', label: 'Includes key first-BM agenda (bank, auditor, office, COI)', keywords: ['bank', 'auditor', 'office', 'coi', 'agenda'], weight: 6, feedbackHint: 'Include banking, first auditor appointment, and registered office noting.' },
          { id: 'cm14-vc', label: 'Venue / video-conferencing option (Rule 3 MBP)', keywords: ['video', 'vc', 'ahmedabad', 'registered office', 'gujarat'], weight: 5, feedbackHint: 'Mention registered office venue and video-conferencing option.' },
        ],
        modelAnswer:
          'NOTICE is hereby given under Section 173(1) of the Companies Act, 2013 that the First Meeting of the Board of Directors of Aarav Technologies Private Limited (CIN: U72900MH2021PTC0DEMO) will be held on Saturday, 15 May 2027 at 11:00 AM at 402, Riverfront Commerce Tower, Ashram Road, Ahmedabad, Gujarat, with facility to attend via video-conferencing (Rule 3 MBP Rules). Agenda: (1) Elect Chairperson; (2) Take note of COI, MOA & AOA; (3) Confirm Registered Office; (4) Authorize bank account opening & subscription collection for Form INC-20A; (5) Appoint first statutory auditor.',
      },
      execute: {
        mode: 'filing',
        title: 'File Post-Incorporation Commencement Filing',
        instructions:
          'Select the applicable post-incorporation filing (if any) for a private company with share capital and calculate the exact statutory due date from COI date 23 April 2027.',
        eventLabel: 'Certificate of Incorporation (COI) Date',
        eventDate: '2027-04-23',
        formOptions: [
          { code: 'INC-20A', label: 'INC-20A — Declaration of Commencement of Business' },
          { code: 'INC-21', label: 'INC-21 — Certificate of Commencement of Business', isTrap: true, trapReason: 'Sec. 11 & Form INC-21 were omitted by the Companies (Amendment) Act, 2015!' },
          { code: 'MGT-7', label: 'MGT-7 — Annual Return', isTrap: true, trapReason: 'Annual Return is filed after the AGM of the financial year.' },
        ],
        expectedForms: ['INC-20A'],
        forbiddenForms: ['INC-21'],
        expectedDaysFromEvent: 180,
        deadlineExplanation:
          'Under Sec. 10A, Form INC-20A must be filed within 180 days of 23 Apr 2027 → 20 Oct 2027 (remember: declaration after subscription paid, NOT the repealed INC-21 certificate).',
      },
      review: {
        mentorName: 'CS Meera Nair',
        mentorTitle: 'Senior Company Secretary (Mentor)',
        passSummary:
          'Incorporation lifecycle complete! You dodged the INC-21 trap, locked the 180-day INC-20A declaration, and scheduled the First Board Meeting inside 30 days. Company status is now Active.',
        failSummary:
          'Watch out for the INC-21 trap and verify the 180-day calculation for Form INC-20A from 23 April 2027.',
        crossRoleHandoff:
          'Company status flipped to Active! First Board Meeting scheduled in Company Ledger (seeds Department 5: Meetings).',
        applyMutations: ({ score, doc }) => {
          const rec = buildRoleRecord(
            'inc-1-4',
            'CM',
            score.passed
              ? 'COI logged, INC-20A scheduled (180 days), INC-21 trap avoided, First BM notice drafted.'
              : 'Post-incorporation defect flagged (check INC-21 trap / INC-20A deadline).',
            score,
            score.passed
              ? 'CM set Active status and seeded First Board Meeting notice for Chairperson review.'
              : 'CM triggered INC-21/deadline flag — Board Chairperson must audit notice & filing!'
          );
          return [
            {
              actorRole: 'CM',
              assignmentId: 'inc-1-4',
              action: 'Company Activated & First Board Meeting Scheduled',
              detail: `CIN U72900MH2021PTC0DEMO active. INC-20A due 20 Oct 2027. First BM notice ready.`,
              patch: (curr) => ({
                identity: {
                  ...curr.identity,
                  cin: 'U72900MH2021PTC0DEMO',
                  incorporationDate: '2027-04-23',
                  status: 'Active',
                },
                filings: [
                  ...curr.filings.filter((f) => f.linkedAssignment !== 'inc-1-4'),
                  {
                    id: 'fil-inc20a',
                    form: 'INC-20A',
                    purpose: 'Declaration of Commencement of Business (Sec. 10A)',
                    eventDate: '2027-04-23',
                    dueDate: '2027-10-20',
                    filedDate: score.passed ? '2027-04-28' : undefined,
                    status: score.passed ? 'filed' : 'pending',
                    penalty: score.deadlineAccuracy >= 8 ? 0 : 50000,
                    notes: score.notes.deadlineAccuracy,
                    linkedAssignment: 'inc-1-4',
                  },
                ],
                meetings: [
                  ...curr.meetings.filter((m) => m.type !== 'First Board Meeting'),
                  {
                    id: 'mtg-first-bm',
                    type: 'First Board Meeting',
                    date: '2027-05-15',
                    dueDate: '2027-05-23',
                    noticeDate: '2027-04-23',
                    noticeText: (doc.draftText ?? '').trim(),
                    agenda: [
                      'Take note of Certificate of Incorporation & Constitution',
                      'Open corporate bank account & collect subscription money',
                      'Appoint first statutory auditor (Sec. 139(6))',
                    ],
                    quorumMet: false,
                    resolutions: [],
                    status: 'Draft Notice',
                  },
                ],
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                lifecycleCompletedRoles: curr.lifecycleCompletedRoles.includes('CM')
                  ? curr.lifecycleCompletedRoles
                  : [...curr.lifecycleCompletedRoles, 'CM'],
              }),
            },
          ];
        },
      },
    },
    bmPath: {
      role: 'BM',
      roleTitle: 'Board Member (First Chairperson)',
      emotionalPull: 'Do we want to do this at all?',
      instruction: {
        fromName: 'Compliance Manager',
        fromTitle: 'Corporate Affairs Team',
        subject: 'Chairperson review: First Board Meeting Notice',
        date: '2027-04-24',
        body: [
          'COI was issued on 23 April 2027. Attached is the draft notice for our First Board Meeting.',
          'Please inspect the notice for defects BEFORE we circulate it, confirm the statutory 30-day rule under Sec. 173(1) and Rule 3 MBP Rules, correct the notice with a proper agenda, and approve the meeting.',
        ],
        keyTask:
          'Spot the 2 defects in the draft First Board Meeting Notice (date 42 days out > 30-day limit + missing agenda), draft corrected notice/agenda, and approve the meeting within the 30-day window.',
      },
      investigate: {
        brief: 'Inspect every line of the draft First Board Meeting Notice below.',
        ledgerNote: (ledger) => {
          const other = getOtherRoleRecord(ledger, 'inc-1-4', 'BM');
          return other
            ? `CM completed 1.4 (${other.score.total}/100): ${other.crossRoleNote ?? other.summary}`
            : null;
        },
        exhibits: [
          {
            id: 'ex-14-bm-1',
            title: 'Draft First Board Meeting Notice (Circulated for Review)',
            category: 'Board Notice',
            date: '2027-04-24',
            summary: 'Check compliance with Sec. 173(1) and Rule 3 MBP Rules.',
            highlightFlag: 'critical',
            body: [
              'Header: "First Board Meeting — Aarav Technologies Private Limited (COI: 23 Apr 2027)" — Valid.',
              'Scheduled Date: "04 June 2027 at 11:00 AM, Registered Office, Ahmedabad."',
              'Agenda Section: "[To be discussed informally on the call — no written agenda enclosed.]"',
              'Video-Conferencing Details: "Dial-in details provided on request under Rule 3."',
            ],
          },
        ],
      },
      law: {
        prompt: 'Select the rules governing the First Board Meeting timeline and meeting notice/agenda/video-conferencing requirements.',
        requiredLawIds: ['sec-173', 'rule-3-mbp'],
        selectableLawIds: ['sec-173', 'rule-3-mbp', 'sec-10a-inc20a', 'decoy-sec-96', 'decoy-sec-139-6', 'decoy-sec-167'],
        rationale:
          'Sec. 173(1) requires the First Board Meeting within 30 days of incorporation (by 23 May 2027, NOT 42 days out). Rule 3 of MBP Rules governs notice & video-conferencing facilities (accompanied by agenda under SS-1). Sec. 96 governs AGMs, not Board Meetings.',
        sequencePrompt: 'Order the First Board Meeting governance sequence:',
        sequenceSteps: [
          { id: 'bm4b', label: 'Cure defective notice with compliant date, VC details & written agenda' },
          { id: 'bm4c', label: 'Convene First BM: approve banking, registered office, auditor & minutes' },
          { id: 'bm4a', label: 'Verify incorporation date & compute 30-day statutory cap (23 May 2027)' },
        ],
        correctSequenceOrder: ['bm4a', 'bm4b', 'bm4c'],
      },
      prepare: {
        mode: 'error-id',
        title: 'Spot 2 Defects in First BM Notice & Draft Corrected Agenda',
        instructions:
          'Flag ONLY the 2 defective lines in the draft notice, then draft the corrected agenda covering banking, statutory auditor appointment, and registered office.',
        items: [
          {
            id: 'bm4-head',
            clauseTitle: 'Header & Company CIN',
            excerpt: 'First Board Meeting — Aarav Technologies Private Limited (COI: 23 Apr 2027).',
            isDefective: false,
            defectExplanation: 'Valid header.',
            weight: 0,
          },
          {
            id: 'bm4-date',
            clauseTitle: 'Meeting Date (04 June 2027 — 42 Days Out)',
            excerpt: 'Meeting scheduled for 04 June 2027 (42 days after incorporation).',
            isDefective: true,
            defectExplanation: 'Breaches Sec. 173(1): First Board Meeting MUST be held within 30 days of COI (on or before 23 May 2027).',
            weight: 6,
          },
          {
            id: 'bm4-agenda',
            clauseTitle: 'Missing Written Agenda',
            excerpt: 'To be discussed informally on the call — no written agenda enclosed.',
            isDefective: true,
            defectExplanation: 'Defective governance: notice must enclose a clear written agenda (per SS-1 & Rule 3 MBP best practice).',
            weight: 6,
          },
        ],
        draftFixPrompt: 'Draft corrected meeting date (≤ 23 May 2027) and agenda items (banking, auditor, registered office):',
        draftFixPlaceholder:
          'Revised Date: 15 May 2027. Agenda: 1. Note COI & Constitution; 2. Open corporate bank account; 3. Appoint first auditor; 4. Confirm registered office...',
        draftFixKeywords: [
          { label: 'Bank account / subscription', keywords: ['bank'], weight: 3 },
          { label: 'First statutory auditor appointment', keywords: ['auditor'], weight: 3 },
          { label: 'Registered office / COI noting', keywords: ['office', 'coi'], weight: 2 },
        ],
        modelFixSummary:
          'Revised Date: 15 May 2027 (within 30 days of 23 Apr 2027). Agenda: (1) Elect Chairperson; (2) Take note of COI, MOA & AOA; (3) Confirm Registered Office (Ahmedabad); (4) Open bank account & track subscription deposit for INC-20A; (5) Appoint first statutory auditor.',
      },
      execute: {
        mode: 'board-decision',
        title: 'Approve First Board Meeting & Verify 30-Day Statutory Deadline',
        instructions:
          'Select the compliant approval action and calculate the exact last permissible date for the First Board Meeting (30 days from COI date 23 April 2027).',
        eventLabel: 'Certificate of Incorporation (COI) Date',
        eventDate: '2027-04-23',
        expectedDaysFromEvent: 30,
        requireJustification: true,
        justificationKeywords: ['173', '30', 'agenda', '23 may', 'may'],
        decisionOptions: [
          {
            id: 'bm4-approve-cured',
            label: 'Approve Corrected Meeting (On or Before 23 May 2027 with Agenda)',
            description: 'Move date inside the 30-day statutory window, circulate full written agenda + VC details, and conclude the First BM.',
            isCompliant: true,
            feedback: 'Excellent chairperson oversight — First Board Meeting is fully compliant and concludes cleanly in the ledger.',
          },
          {
            id: 'bm4-approve-late',
            label: 'Keep Original 04 June 2027 Date (Informal Call)',
            description: 'Hold meeting 42 days post-incorporation without a written agenda.',
            isCompliant: false,
            feedback: 'Breaches Sec. 173(1) 30-day mandatory deadline — exposes company & officers to penalty.',
          },
        ],
        deadlineExplanation: 'Sec. 173(1) requires the First Board Meeting within 30 days of 23 Apr 2027 → latest permissible date: 23 May 2027.',
      },
      review: {
        mentorName: 'Adv. Rajeshwari Kulkarni',
        mentorTitle: 'Independent Director & Board Mentor',
        passSummary:
          'Lifecycle complete! You corrected the overdue notice, convened the First Board Meeting within 30 days, and recorded essential organizational resolutions. Switch Role Replay is now unlocked!',
        failSummary:
          'Check the 30-day deadline (23 May 2027) and written agenda requirement under Sec. 173(1) & Rule 3 MBP.',
        crossRoleHandoff:
          'First Board Meeting marked Concluded in Company Ledger — ready to feed Department 5 (Meetings)!',
        applyMutations: ({ score, doc, exec }) => {
          const compliant = exec.boardDecisionId === 'bm4-approve-cured' && score.passed;
          const rec = buildRoleRecord(
            'inc-1-4',
            'BM',
            compliant
              ? 'First Board Meeting cured, convened & concluded within 30 days.'
              : 'First Board Meeting defect flagged (date/agenda).',
            score,
            compliant
              ? 'First BM concluded cleanly — Department 5 (Meetings) seeded!'
              : 'First BM held with Sec. 173 defect — compliance flag raised!'
          );
          return [
            {
              actorRole: 'BM',
              assignmentId: 'inc-1-4',
              action: 'First Board Meeting Concluded',
              detail: compliant
                ? 'First BM concluded on 15 May 2027 with banking, auditor & office agenda.'
                : 'First BM flagged under Sec. 173(1).',
              patch: (curr) => ({
                identity: {
                  ...curr.identity,
                  cin: curr.identity.cin === 'PENDING-ALLOTMENT' ? 'U72900MH2021PTC0DEMO' : curr.identity.cin,
                  incorporationDate: curr.identity.incorporationDate === 'PENDING' ? '2027-04-23' : curr.identity.incorporationDate,
                  status: 'Active',
                },
                meetings: [
                  ...curr.meetings.filter((m) => m.type !== 'First Board Meeting'),
                  {
                    id: 'mtg-first-bm',
                    type: 'First Board Meeting',
                    date: compliant ? '2027-05-15' : '2027-06-04',
                    dueDate: '2027-05-23',
                    noticeDate: '2027-04-24',
                    agenda: [
                      'Take note of COI, MOA & AOA',
                      'Authorize bank account opening & subscription receipt',
                      'Appoint first statutory auditor',
                      'Confirm registered office address',
                    ],
                    quorumMet: true,
                    minutes: (doc.fixText ?? doc.draftText ?? '').trim(),
                    status: compliant ? 'Concluded' : 'Overdue',
                    resolutions: [
                      {
                        id: 'res-first-bm-org',
                        title: 'Organizational Resolutions (Banking, Auditor, Registered Office)',
                        type: 'Board',
                        text: (doc.fixText ?? '').trim() || 'Organizational resolutions recorded.',
                        status: compliant ? 'Approved' : 'Deferred',
                        passedDate: compliant ? '2027-05-15' : undefined,
                        proposedByRole: 'BM',
                      },
                    ],
                  },
                ],
                financials: {
                  ...curr.financials,
                  auditor: compliant
                    ? {
                        name: 'Deshmukh & Rao Chartered Accountants',
                        firmRegNo: 'DEMOFRN123456',
                        appointmentStatus: 'Appointed',
                      }
                    : curr.financials.auditor,
                },
                complianceFlags: !compliant
                  ? [
                      ...curr.complianceFlags,
                      {
                        id: 'flag-14-bm-late',
                        severity: 'critical',
                        source: 'BM',
                        title: 'Overdue First Board Meeting (Sec. 173(1))',
                        detail: 'First Board Meeting scheduled beyond the 30-day statutory deadline (23 May 2027).',
                        overdueDays: 12,
                        linkedAssignment: 'inc-1-4',
                        resolved: false,
                        createdAt: new Date().toISOString(),
                      },
                    ]
                  : curr.complianceFlags,
                roleHistory: upsertRoleHistory(curr.roleHistory, rec),
                lifecycleCompletedRoles: curr.lifecycleCompletedRoles.includes('BM')
                  ? curr.lifecycleCompletedRoles
                  : [...curr.lifecycleCompletedRoles, 'BM'],
              }),
            },
          ];
        },
      },
    },
  },
];
