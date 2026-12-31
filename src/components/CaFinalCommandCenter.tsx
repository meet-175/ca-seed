import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Cpu,
  FileSearch,
  FlaskConical,
  FolderOpen,
  Gavel,
  HelpCircle,
  Landmark,
  Leaf,
  Lock,
  Mail,
  Network,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  COMPONENT_AUDITOR_PROFILES,
  createInitialSa600State,
  KAVERI_GROUP_COMPONENTS,
  PROMOTION_EMAIL,
} from '../data/sa600Data';
import {
  FirmCareerState,
  getClientBest,
  SpecializedClientId,
} from '../types/careerHub';
import { Sa600GameState } from '../types/sa600';
import { CharacterAvatar } from './CharacterAvatar';

export type CaFinalCaseId =
  | 'kaveri-group'
  | 'kaveri-finance'
  | 'ministry-infrastructure'
  | 'grand-finale'
  | 'sqc1-tribunal'
  | 'sqc1-crisis'
  | 'sre-review-lab'
  | 'sae-assurance-lab'
  | 'srs-no-assurance'
  | 'sa200-ultimatum'
  | 'sa210-ultimatum'
  | 'sa220-eqcr-veto'
  | 'sa230-assembly-trap'
  | 'engagement-classifier'
  | 'ethical-tribunal'
  | 'cyber-heist'
  | 'greenwash-inc'
  | 'sa240-whistleblower'
  | 'sa250-environmental'
  | 'sa402-cloud-server'
  | 'sa402-subservice-trap'
  | 'sa450-qualitative-trap'
  | 'sa500-evidence-locker'
  | 'sa501-legal-showdown'
  | 'sa505-authenticity-lab'
  | 'sa510-successors-dilemma'
  | 'sa520-data-anomaly'
  | 'sa530-statistical-auditor'
  | 'sa540-range-reasonableness'
  | 'sa550-shell-game'
  | 'sa560-post-report-discovery'
  | 'sa570-final-countdown'
  | 'sa580-the-standoff'
  | 'sa600-puppet-master'
  | 'sa610-inside-job'
  | 'sa620-expert-clash'
  | 'sa700-final-draft'
  | 'sa701-kam-architect'
  | 'sa705-triage-matrix'
  | 'sa706-placement-puzzle'
  | 'sa710-time-traveler'
  | 'sa720-glossy-annual-report'
  | 'sa800-bespoke-audit'
  | 'sa805-element-audit'
  | 'sa810-executive-summary'
  | 'risk-command-center'
  | 'bank-regulatory-gauntlet'
  | 'group-consolidation-puppet-master'
  | 'psu-cag-tribunal'
  | 'internal-audit-shield'
  | 'ma-detective-forensic'
  | 'pfi-startup-pitch'
  | 'sa265-control-glitch'
  | 'sa299-shared-liability'
  | 'sa300-master-strategy'
  | 'sa315-it-matrix'
  | 'sa320-materiality-cockpit'
  | 'sa330-response-engine'
  | 'project-mirage';

export interface CaFinalCommandCenterProps {
  firmCareer?: FirmCareerState;
  sa600State?: Sa600GameState;
  hasInterGraduated?: boolean;
  onLaunchCaseFile?: (caseId: CaFinalCaseId) => void;
  onEnterSa600?: () => void;
  onResetSa600?: () => void;
  onReturnHome: () => void;
  initialShowPromotion?: boolean;
}

type CommandView = 'assignments' | 'structure' | 'team';
type CaFinalSectionId = 'all' | 'group-specialized' | 'reporting-ethics' | 'modern-forensic';

interface CaFinalCaseCard {
  id: CaFinalCaseId;
  section: Exclude<CaFinalSectionId, 'all'>;
  caseCode: string;
  title: string;
  standardTag: string;
  description: string;
  playable: boolean;
  clientId?: SpecializedClientId;
  difficulty: 'Medium' | 'Hard';
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  briefScope: string;
  briefKeyTopics: string[];
}

const CA_FINAL_SECTIONS: {
  id: Exclude<CaFinalSectionId, 'all'>;
  code: string;
  label: string;
  shortLabel: string;
  caption: string;
}[] = [
  {
    id: 'group-specialized',
    code: 'Section A',
    label: 'Advanced Group & Specialized Audits',
    shortLabel: 'A. Group & Sector',
    caption: 'Multi-entity consolidations, RBI banking supervision, and C&AG propriety reviews.',
  },
  {
    id: 'reporting-ethics',
    code: 'Section B',
    label: 'Advanced Reporting & Ethics',
    shortLabel: 'B. Reporting & Ethics',
    caption: 'Partner-level modified audit opinions, KAM drafting, SQC 1, and disciplinary defense.',
  },
  {
    id: 'modern-forensic',
    code: 'Section C',
    label: 'Modern & Forensic Assurance',
    shortLabel: 'C. Digital, ESG & Forensic',
    caption: 'Automated IT controls, BRSR sustainability assurance, and SA 240 money-trail forensics.',
  },
];

const CA_FINAL_CASE_CATALOG: CaFinalCaseCard[] = [
  // Section A: Advanced Group & Specialized Audits
  {
    id: 'kaveri-group',
    section: 'group-specialized',
    caseCode: 'FINAL-A1 · SA 600',
    title: 'Kaveri Group',
    standardTag: 'Group Audit - SA 600',
    description:
      'Audit 7 subsidiaries and associates. Evaluate component auditors and consolidate FS.',
    playable: true,
    clientId: 'ca-final-sa600',
    difficulty: 'Hard',
    Icon: Network,
    briefScope: 'Consolidated Financial Statements · ₹245 Cr Assets · 5 Component Firms',
    briefKeyTopics: [
      'Component auditor competence & independence checks (SA 600)',
      'Intercompany loan & unrealized profit eliminations (Ind AS 110)',
      'Handling adverse component opinions on Group materiality',
    ],
  },
  {
    id: 'kaveri-finance',
    section: 'group-specialized',
    caseCode: 'FINAL-A2 · RBI IRAC & LFAR',
    title: 'Kaveri Finance Ltd.',
    standardTag: 'Bank Audit & LFAR',
    description:
      'Deep-dive into RBI IRAC norms and draft the Long Form Audit Report.',
    playable: true,
    clientId: 'bank-npa',
    difficulty: 'Medium',
    Icon: Landmark,
    briefScope: 'Banking & NBFC Prudential Norms · 90-Day NPA Bucket & LFAR',
    briefKeyTopics: [
      'Asset classification: Standard, Sub-Standard, Doubtful (D1/D2/D3) & Loss',
      'RBI provisioning computations and income recognition reversal',
      'Drafting critical Long Form Audit Report (LFAR) observations',
    ],
  },
  {
    id: 'ministry-infrastructure',
    section: 'group-specialized',
    caseCode: 'FINAL-A3 · C&AG & PSU',
    title: 'Ministry of Infrastructure',
    standardTag: 'PSU Audit',
    description: 'Propriety audit and C&AG reporting.',
    playable: true,
    clientId: 'ca-final-ministry-infrastructure',
    difficulty: 'Hard',
    Icon: Building2,
    briefScope: 'Public Sector Undertaking · Sec. 139(5) & Sec. 143(5) C&AG Directions',
    briefKeyTopics: [
      'Propriety audit of public expenditure, wasteful capital outlays, and tender norms',
      'Performance & Compliance audit framework under C&AG guidelines',
      'Reporting on supplementary audit comments and parliamentary accountability',
    ],
  },

  // Section B: Advanced Reporting & Ethics
  {
    id: 'grand-finale',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B1 · SA 700/701/705/706',
    title: 'The Grand Finale',
    standardTag: 'SA 700/705/706/701',
    description: 'Draft Modified Opinions, KAMs, and EOM paragraphs.',
    playable: true,
    clientId: 'modified-reporting',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'Signing Partner Report Builder · Kaveri Spinning & Weaves Ltd.',
    briefKeyTopics: [
      'Selecting true SA 701 Key Audit Matters vs. routine controls',
      'Ordering the 6 mandatory Revised SA 700 & SA 570 (MURGC/EOM) sections',
      'Resisting boardroom loan pressure to issue an Adverse Opinion under SA 705',
    ],
  },
  {
    id: 'sqc1-tribunal',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2 · SQC 1 & Peer Review',
    title: 'SQC 1 — The Peer Review Tribunal',
    standardTag: 'SQC 1 & EQCR',
    description:
      'Defend Deshmukh & Associates before the ICAI Peer Review Board on EQCR timing, HR staffing, and 7-year retention.',
    playable: true,
    clientId: 'ca-final-sqc1',
    difficulty: 'Hard',
    Icon: Gavel,
    briefScope: 'ICAI Peer Review Hearing · Docket PR-2026-408 · 3 Major Charges',
    briefKeyTopics: [
      'Mandatory EQCR sign-off BEFORE auditor report date (SQC 1 ¶68)',
      'Competency matrix & Partner supervision on ₹500 Cr bank audits (SQC 1 ¶36)',
      '60-day file assembly lock & 7-year retention rules (SQC 1 ¶75–82)',
    ],
  },
  {
    id: 'sqc1-crisis',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2B · SQC 1 Policy Builder',
    title: 'SQC 1 — The Peer Review Crisis',
    standardTag: '48-Hr Policy Builder',
    description:
      'Fix 5 firm-wide SQC 1 quality control failures within 48 hours after a ₹50 Cr lawsuit—or lose firm registration for 1 year.',
    playable: true,
    clientId: 'ca-final-sqc1-crisis',
    difficulty: 'Hard',
    Icon: ShieldAlert,
    briefScope: 'Corporate Stress Test · 48-Hr Countdown · 5 SQC 1 Policy Pillars',
    briefKeyTopics: [
      'Leadership zero-tolerance gift policy & annual independence declarations (¶12–14)',
      'Rejecting high-fee fraud-tainted clients & enforcing HR competency supervision (¶16–27)',
      'Mandatory pre-release EQCR hold & cyclical post-audit monitoring inspections (¶30–38)',
    ],
  },
  {
    id: 'sre-review-lab',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2C · SRE 2400 & 2410',
    title: 'SRE 2400 & 2410 — The Limited Assurance Lab',
    standardTag: 'Review Engagements',
    description:
      'Navigate Zenith Corp’s annual & interim reviews: enforce Limited Assurance scope, sort review vs. audit procedures, draft negative assurance, and escalate CFO interim fraud.',
    playable: true,
    clientId: 'ca-final-sre-review',
    difficulty: 'Hard',
    Icon: FlaskConical,
    briefScope: 'Zenith Corp Bank Loan Mandate · 4-Phase Scope & Wording Lab',
    briefKeyTopics: [
      'Refusing to perform a disguised audit under a review engagement (SRE 2400)',
      'Separating Inquiry & Analytics from Audit-only stock counts, confirmations & ITGC tests',
      'Negative Assurance wording (“nothing has come to our attention”) & SRE 2410 fraud escalation',
    ],
  },
  {
    id: 'sae-assurance-lab',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2D · SAE 3400/3402/3420',
    title: 'SAE 3400, 3402 & 3420 — Specialized Assurance Lab',
    standardTag: 'PFI, SOC 1 & Pro Forma',
    description:
      'Verify Zeta AI’s 5-year PFI forecast, evaluate CloudSecure’s SOC 1 Type 1 payroll report, and strip ₹50 Cr of future synergies from an IPO Pro Forma prospectus.',
    playable: true,
    clientId: 'ca-final-sae-assurance',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: '3-Client Assurance Verifier · Zeta AI · CloudSecure · IPO Prospectus',
    briefKeyTopics: [
      'Best-Estimate vs. Hypothetical assumptions & never guaranteeing forecast outcomes (SAE 3400)',
      'SOC 1 Type 1 point-in-time design limits & supplemental substantive payroll tests (SAE 3402)',
      'Removing prohibited future synergy savings from IPO Pro Forma revenue (SAE 3420)',
    ],
  },
  {
    id: 'srs-no-assurance',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2E · SRS 4400 & 4410',
    title: 'SRS 4400 & 4410 — The No-Assurance Zone',
    standardTag: 'Compilation & AUP',
    description:
      'Draft Apex Textiles’ SRS 4410 No-Assurance disclaimer and SRS 4400 Factual Findings + Distribution Restriction report—without triggering a ₹10 Cr bank suit.',
    playable: true,
    clientId: 'ca-final-srs-no-assurance',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Apex Textiles · Legal Scope & Disclaimer Builder · ₹10 Cr Liability Risk',
    briefKeyTopics: [
      'Mandatory "No Assurance" disclaimer on SRS 4410 Compilation Reports',
      'Refusing inventory valuation opinions under SRS 4400 Agreed-Upon Procedures',
      'Drafting objective Factual Findings with mandatory restricted bank distribution',
    ],
  },
  {
    id: 'sa200-ultimatum',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2F · SA 200 & SA 705',
    title: 'SA 200 — The Scope Ultimatum',
    standardTag: 'SA 200 ¶23 & Disclaimer',
    description:
      'March 31 crisis: ₹500 Cr subsidiary records destroyed (40% of group assets). Hold SA 200 ¶23 compliance against partner pressure and issue a Disclaimer—or face a 10-year NFRA ban.',
    playable: true,
    clientId: 'ca-final-sa200',
    difficulty: 'Hard',
    Icon: ShieldAlert,
    briefScope: 'Global Dynamics Ltd. · Compliance & Scope Protocol · 10-Yr NFRA Ban Risk',
    briefKeyTopics: [
      'Rejecting absolute guarantees under SA 200 inherent limitations',
      'Enforcing SA 200 Para 23 mandatory compliance (no selective departure from SA 500)',
      'Classifying 40% unverified group assets as Material & Pervasive → Disclaimer of Opinion',
    ],
  },
  {
    id: 'sa210-ultimatum',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2G · SA 210 & Ethics',
    title: 'SA 210 — The Engagement Ultimatum',
    standardTag: 'Term Change & Fee Threat',
    description:
      'Negotiate Vindhya Tech’s crisis meeting: block an unjustified audit-to-review downgrade (SA 210 ¶14–17), enforce written reps, and counter a 40% fee-dependency threat.',
    playable: true,
    clientId: 'ca-final-sa210',
    difficulty: 'Hard',
    Icon: Briefcase,
    briefScope: 'Vindhya Tech Ltd. · Corporate Negotiation · ICAI Disciplinary Risk',
    briefKeyTopics: [
      'Refusing management-imposed audit-to-review downgrades (SA 210 ¶14–17)',
      'Rejecting refusal of written inventory representations (SA 210 & SA 580)',
      'Mitigating 40% client fee dependency & intimidation threats via EQCR / withdrawal',
    ],
  },
  {
    id: 'sa220-eqcr-veto',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2H · SA 220 & SA 230',
    title: 'SA 220 — The EQCR Veto',
    standardTag: 'EQCR Standoff & Dating',
    description:
      'Resolve Engagement Partner Meera Deshmukh’s EQCR veto on Vindhya Bank’s ₹50 Cr NPA error, refuse to backdate the report to March 31, and document the full disagreement file.',
    playable: true,
    clientId: 'ca-final-sa220-eqcr',
    difficulty: 'Hard',
    Icon: Lock,
    briefScope: 'Vindhya Bank · Locked Sign-Off Gate · RBI Inspection Risk',
    briefKeyTopics: [
      'Respecting independent EQCR veto authority before report release (SA 220 ¶19)',
      'Enforcing the Dating Rule: report date cannot precede EQCR completion',
      'Preserving veto messages, NPA evidence & Adverse Opinion resolution (SA 220/230)',
    ],
  },
  {
    id: 'sa230-assembly-trap',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2I · SA 230 (¶14–16)',
    title: 'SA 230 — The 60-Day Assembly Trap',
    standardTag: 'Digital File Room',
    description:
      'Navigate Day 36 to Day 61 of file assembly: block Partner email deletion, log a Post-Report Modification Memo for a late bank confirmation, and enforce the 60-day lock.',
    playable: true,
    clientId: 'ca-final-sa230',
    difficulty: 'Hard',
    Icon: FolderOpen,
    briefScope: 'Digital Audit Vault · May 15 → July 15 Timeline · NFRA Server Forensics Risk',
    briefKeyTopics: [
      'Zero-deletion rule for audit evidence & documenting partner disputes (SA 230 ¶14)',
      'Mandatory Post-Report Modification Memo for late confirmations (SA 230 ¶16)',
      'Enforcing the strict 60-day final file assembly lockdown on Day 61 (SA 230 ¶15)',
    ],
  },
  {
    id: 'engagement-classifier',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B3 · SRE 2400 vs. SRS 4400',
    title: 'The Engagement Classifier',
    standardTag: 'Audit vs. Review vs. AUP',
    description:
      'Match client scope requests across SA 700, SRE 2400, and SRS 4400 and draft compliant Factual Findings reports.',
    playable: true,
    clientId: 'ca-final-classifier',
    difficulty: 'Medium',
    Icon: ShieldCheck,
    briefScope: 'Engagement Scope Matcher · Reasonable vs. Limited vs. No Assurance',
    briefKeyTopics: [
      'Distinguishing SA 700 Audits, SRE 2400 Reviews, and SRS 4400 AUPs',
      'Avoiding unauthorized Limited Assurance reports under ICAI Ethical Standards',
      'Drafting SRS 4400 Factual Findings without expressing an opinion',
    ],
  },
  {
    id: 'ethical-tribunal',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B4 · Professional Ethics & Liabilities',
    title: 'The Disciplinary Tribunal',
    standardTag: 'CA Act 1949 · 2026 Guidelines',
    description:
      'Preside as Chairperson of the ICAI Disciplinary Committee in a 30–40 min 7-stage adjudication across 4 dockets: test the 1 April 2026 ₹5,00,000 indebtedness ceiling, audit prior-auditor written communication & solicitation files, hear counsel pushback, and draft a reasoned Section 21B(3) order.',
    playable: true,
    clientId: 'ethics-tribunal',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'ICAI Disciplinary Committee · CA Act, 1949 & ICAI Guidelines on Ethical Issues, 2026',
    briefKeyTopics: [
      'Indebtedness Trap (Updated): ₹5,00,000 ICAI limit from 1 April 2026 (earlier ₹1,00,000) vs. Sec. 141(3)(d)(ii)',
      'First Schedule, Part I, Clause (8) prior written communication & Clause (6) solicitation ban',
      'Second Schedule, Part I, Clause (1) confidentiality breach & Sec. 21B(3) 5-year / ₹5 Lakh sanctions',
    ],
  },

  // Section C: Modern & Forensic Assurance
  {
    id: 'cyber-heist',
    section: 'modern-forensic',
    caseCode: 'FINAL-C1 · Digital Auditing & Assurance',
    title: 'Digital Auditing — The Cyber Heist',
    standardTag: 'Remote API · CAATs · AI GIGO · Oracle',
    description:
      'Audit Kaveri Global’s fully remote, AI-driven, blockchain supply chain in a Cyber SOC: reject forged bank PDFs/screen shares, build duplicate-payment CAATs SQL, audit AI input data (GIGO), and expose the Blockchain Oracle problem before ₹100 Cr vanishes.',
    playable: true,
    clientId: 'ca-final-digital-audit',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: 'Kaveri Global · Cyber SOC · Remote Audit, CAATs SQL, AI GIGO & Blockchain Oracle',
    briefKeyTopics: [
      'Remote Audit Evidence: rejecting client-emailed PDFs & Zoom screen shares in favor of direct bank portal/API access',
      'CAATs Duplicate-Payment Builder: dragging anomaly clauses (Duplicate Invoice <= 30 Days) instead of literal "Fake" vendor traps',
      'AI GIGO & Blockchain Oracle: auditing manipulated AI sales inputs and off-chain supplier certifications behind immutable blocks',
    ],
  },
  {
    id: 'greenwash-inc',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2 · BRSR Core & SAE 3000',
    title: 'SDG & ESG Assurance — The Greenwash Trap',
    standardTag: '6 Capitals · Water GIGO · SAE 3000 · BRSR Core',
    description:
      'Audit EcoTech Manufacturing’s BRSR across 4 phases: map 5 activities across the <IR> 6 Capitals, catch 50,000 L/month municipal water disguised as “0 Liters Recycled”, block CEO Zero-Waste greenwashing under SAE 3000, and enforce SEBI Reasonable Assurance on BRSR Core.',
    playable: true,
    clientId: 'ca-final-esg',
    difficulty: 'Hard',
    Icon: Leaf,
    briefScope: 'EcoTech Manufacturing Ltd. (Top-1000 Listed) · <IR> 6 Capitals · SEBI BRSR Core & SAE 3000',
    briefKeyTopics: [
      '<IR> 6 Capitals Classifier: dragging 5 EcoTech activities across Human, Intellectual, Natural, Social & Manufactured capitals',
      'BRSR Water GIGO & SAE 3000 Skepticism: rejecting 50,000 L/month filtered municipal water claims and refusing CEO Zero-Waste sign-offs',
      'SEBI BRSR Core Mandate: distinguishing Reasonable (Positive) Assurance on 9 Core KPIs from Limited Assurance to avoid a ₹50 Cr SEBI penalty',
    ],
  },
  {
    id: 'sa240-whistleblower',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2B · SA 240 & SA 250',
    title: 'SA 240 — The Whistleblower',
    standardTag: 'Fraud War Room',
    description:
      'Investigate an anonymous tip on CFO ghost vendors: lock SA 240 presumed fraud risks, run 3 covert procedures without tipping off suspects, and escalate ₹5 Cr fraud to TCWG.',
    playable: true,
    clientId: 'ca-final-sa240',
    difficulty: 'Hard',
    Icon: ShieldAlert,
    briefScope: 'Covert War Room · Evidence Locker · ₹5 Cr Management Fraud',
    briefKeyTopics: [
      'Presumed fraud risks in Revenue Recognition (¶26) & Management Override (¶31)',
      'Covert investigation discipline: Vendor Master, surprise count & CFO manual JEs',
      'Reporting management fraud to Audit Committee (TCWG) — never the suspect CFO or police',
    ],
  },
  {
    id: 'sa250-environmental',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2C · SA 250 & Code of Ethics',
    title: 'SA 250 — The Environmental Breach',
    standardTag: 'Compliance Crisis',
    description:
      'Uncover Vindhya Chemicals’ hidden ₹10 Cr PCB toxic-dumping penalty: classify Direct vs. Indirect laws, reject CFO scope deflection, and escalate to TCWG without breaching confidentiality.',
    playable: true,
    clientId: 'ca-final-sa250',
    difficulty: 'Hard',
    Icon: FlaskConical,
    briefScope: 'Vindhya Chemicals Ltd. · Direct vs. Indirect Laws · ₹10 Cr PCB Penalty',
    briefKeyTopics: [
      'SA 250 ¶6 bifurcation: Income Tax Act (Direct) vs. Environmental & Factories Acts (Indirect)',
      'Evaluating undisclosed ₹10 Cr PCB penalty notices for Ind AS 37 provisions & going concern',
      'Escalating non-compliance to Audit Committee (TCWG) before any external confidentiality breach',
    ],
  },
  {
    id: 'sa402-cloud-server',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2D · SA 402 & SOC 1',
    title: 'SA 402 — The Cloud Server',
    standardTag: 'Service Org Audit',
    description:
      'Analyze CloudSecure’s SOC 1 Type 1 vs. Type 2 reports for Kaveri Spinning, catch the missed monthly CUEC review, and investigate 4 payroll master-file exceptions to block a ₹50 Lakh ghost payroll fraud.',
    playable: true,
    clientId: 'ca-final-sa402',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: 'Kaveri Spinning · CloudSecure SOC 1 Type 2 · CUECs & Section IV Exceptions',
    briefKeyTopics: [
      'SOC 1 Type 1 (point-in-time design snapshot) vs. Type 2 (operating effectiveness period movie)',
      'Complementary User Entity Controls (CUECs): halting control reliance when client review fails',
      'Evaluating Section IV payroll master-file exceptions and expanding substantive testing',
    ],
  },
  {
    id: 'sa265-control-glitch',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2E · SA 265 Terminal',
    title: 'SA 265 — The Internal Control Glitch',
    standardTag: 'Control Breach',
    description:
      'Classify Vindhya Bank’s 4 IT control flaws into Deficiency vs. Significant Deficiency, resist CFO verbal-only pressure, and route a written Management Letter to TCWG before report sign-off.',
    playable: true,
    clientId: 'ca-final-sa265',
    difficulty: 'Hard',
    Icon: ShieldAlert,
    briefScope: 'Vindhya Bank · SoD & CFO Override Flaws · Written TCWG Routing',
    briefKeyTopics: [
      'Separating routine deficiencies (Wi-Fi, server room) from Significant Deficiencies (SoD, CFO override)',
      'Refusing verbal-only CFO suppression — mandatory written communication to TCWG under SA 265 ¶9',
      'Timely pre-signoff delivery between March 15 fieldwork completion and May 15 report date',
    ],
  },
  {
    id: 'sa299-shared-liability',
    section: 'group-specialized',
    caseCode: 'FINAL-A2 · SA 299 (Revised) Joint Audit',
    title: 'SA 299 — The Joint Standoff',
    standardTag: 'Work Split · Liability · Separate Report',
    description:
      'Complete a 30–40 min CA Final joint audit of Bharat Steel Ltd. across 7 stages: rebalance 4 divisions in a formal Joint Audit Plan, investigate a ₹50 Cr North-to-South fake invoice, inspect exhibits & Head Office records, withstand co-auditor pushback, and draft a separate audit report with an SA 706 Other Matter paragraph.',
    playable: true,
    clientId: 'ca-final-sa299',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'Bharat Steel Ltd. · ₹2 Cr Fee · Deshmukh & Associates vs. Agarwal & Co. · SA 299 (Revised)',
    briefKeyTopics: [
      'Division of Work: rebalancing North/South/East/West by risk & competence in a signed Joint Audit Plan',
      'Joint & Several Liability: acting on a ₹50 Cr North-to-South fake invoice, common-area duties & TCWG escalation',
      'SA 299 (Revised) Disagreement Reporting: issuing a separate audit report with SA 706 Other Matter cross-reference',
    ],
  },
  {
    id: 'sa300-master-strategy',
    section: 'group-specialized',
    caseCode: 'FINAL-A3 · SA 300 & SA 320',
    title: 'SA 300 — The Master Strategy',
    standardTag: 'Strategic War Room',
    description:
      'Allocate 100 Senior Audit Hours across Kaveri Global Group’s 4 components by risk, pivot dynamically when a US ERP ransomware attack strikes, and calibrate ₹10 Cr Crypto Desk materiality.',
    playable: true,
    clientId: 'ca-final-sa300',
    difficulty: 'Hard',
    Icon: Network,
    briefScope: 'Kaveri Global Group · Continuous Planning · Group Materiality (₹50 Cr)',
    briefKeyTopics: [
      'Risk-based hour allocation under SA 300 ¶8 (avoiding equal-split and revenue-bias traps)',
      'Continuous planning revision under SA 300 ¶10 when US Subsidiary ERP is hit by ransomware',
      'Setting Component Materiality (₹10 Cr) strictly below Group Materiality (₹50 Cr) for aggregation safety',
    ],
  },
  {
    id: 'sa315-it-matrix',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2F · SA 315 Cyber Audit',
    title: 'SA 315 — The IT Matrix',
    standardTag: 'SAP ERP Matrix',
    description:
      'Audit Vindhya Tech Ltd.’s mid-year SAP ERP cutover: classify GITCs vs. Application Controls, flag 2 Significant Risks, and run an end-to-end walkthrough to catch ₹15 Cr corrupted inventory.',
    playable: true,
    clientId: 'ca-final-sa315',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: 'Vindhya Tech Ltd. · SAP ERP Migration · GITCs, Significant Risks & Walkthrough',
    briefKeyTopics: [
      'GITCs (biometric access, DRP) vs. Application Controls (₹5L PO block, 18% GST auto-calc)',
      'Isolating Significant Risks: long-term software revenue at go-live & management override',
      'SA 315 ¶18 walkthrough trap: tracing a real sales order end-to-end vs. inquiry alone',
    ],
  },
  {
    id: 'sa320-materiality-cockpit',
    section: 'group-specialized',
    caseCode: 'FINAL-A4 · SA 320 & SA 600',
    title: 'SA 320 — The Materiality Cockpit',
    standardTag: 'Materiality Engine',
    description:
      'Calibrate Kaveri Group’s Overall (₹5 Cr), Performance (₹3.75 Cr) & Specific (₹10L) materiality, allocate safely across 3 subsidiaries, and revise to ₹1 Cr when year-end PBT drops to ₹20 Cr.',
    playable: true,
    clientId: 'ca-final-sa320',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'Kaveri Group · Multi-Tiered Materiality · Year-End Impairment Revision',
    briefKeyTopics: [
      'Overall (5% PBT) vs. Performance Materiality (75% cushion) & Specific Materiality (₹10L RPT/KMP)',
      'Component materiality allocation across 3 subsidiaries staying below ₹5 Cr group ceiling',
      'Mandatory SA 320 ¶12 downward revision (₹5 Cr → ₹1 Cr) to catch a ₹50 Lakh sales ledger fraud',
    ],
  },
  {
    id: 'sa330-response-engine',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2G · SA 330 Console',
    title: 'SA 330 — The Response Engine',
    standardTag: 'NTE & Roll-Forward',
    description:
      'Design the SA 330 response for Vindhya Tech’s March 31 revenue cut-off risk: build Nature/Timing/Extent, refuse analytical-only shortcuts under ¶21, and bridge interim Trade Payables testing.',
    playable: true,
    clientId: 'ca-final-sa330',
    difficulty: 'Hard',
    Icon: ShieldCheck,
    briefScope: 'Vindhya Tech Ltd. · Revenue Cut-Off NTE · SA 330 ¶21 & ¶22 Roll-Forward',
    briefKeyTopics: [
      'Testing operating effectiveness before ERP reliance + mandatory substantive procedures (SA 330 ¶8)',
      'NTE Builder: Test of Details, Year-End (Mar 31) & High Sample for Significant Risks (SA 330 ¶21)',
      'Roll-forward procedures covering the Jan–Mar gap after Dec 31 interim testing (SA 330 ¶22)',
    ],
  },
  {
    id: 'sa402-subservice-trap',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2H · SA 402 Advanced',
    title: 'SA 402 — The Sub-Service Trap (Advanced)',
    standardTag: 'Carve-Out · SOC 1/2 · CSOCs',
    description:
      'Audit FinTech Global Ltd.’s CloudSecure SOC 1 Type 2 report: flag the carved-out AWS data center, separate SOC 2 security claims from ICFR evidence, and address failed borrower KYC CSOCs.',
    playable: true,
    clientId: 'ca-final-sa402-advanced',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: 'FinTech Global Ltd. (NBFC) · CloudSecure SOC 1 Type 2 · AWS Carve-Out & CSOCs',
    briefKeyTopics: [
      'Carve-Out vs. Inclusive Method: addressing excluded AWS sub-service organization controls (SA 402 ¶17)',
      'SOC 1 Type 2 (ICFR) vs. SOC 2 Type 2 (Security/Trust Services — invalid for financial audit)',
      'Complementary Subservice Organization Controls (CSOCs): borrower identity KYC failure triggers substantive loan testing',
    ],
  },
  {
    id: 'sa450-qualitative-trap',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2I · SA 450 Negotiation',
    title: 'SA 450 — The Qualitative Trap',
    standardTag: 'Qualitative · Prior Period · TCWG',
    description:
      'Counter CFO Ananya Rao’s ₹45L quantitative shortcut at Vindhya Tech: sort misstatements on the conveyor filter, flag the ₹20L disguised CEO bonus, roll forward the ₹10L prior-period error, and report to the Audit Committee.',
    playable: true,
    clientId: 'ca-final-sa450',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'Vindhya Tech Ltd. · ₹50L Overall Materiality · Live Materiality Meter & TCWG Schedule',
    briefKeyTopics: [
      'Clearly Trivial filter: isolating ₹1,000 stationery vs. ₹5L fake-invoice fraud & ₹15L electricity liability (SA 450 ¶5 & ¶A2)',
      'Qualitative materiality: flagging an unapproved ₹20L CEO bonus booked as Marketing Expense regardless of amount (SA 450 ¶11)',
      'Prior-period opening inventory rollover (₹10L) & mandatory written Schedule of Uncorrected Misstatements to TCWG (SA 450 ¶14)',
    ],
  },
  {
    id: 'sa500-evidence-locker',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2J · SA 500 Forensic',
    title: 'SA 500 — The Evidence Locker',
    standardTag: 'Hierarchy · Conflict · Sufficiency',
    description:
      'Verify Vindhya Tech’s ₹10 Crore Software Development Expense in the forensic evidence locker: rank 4 exhibits under SA 500 ¶A31, side with external vendor confirmation over forged client papers, and reject a software list when server access is blocked.',
    playable: true,
    clientId: 'ca-final-sa500',
    difficulty: 'Hard',
    Icon: Lock,
    briefScope: 'Vindhya Tech Ltd. · ₹10 Crore Software Expense · SA 500 ¶A31, ¶6 & ¶11',
    briefKeyTopics: [
      'SA 500 ¶A31 reliability hierarchy: Direct Inspection > Original Invoice > Photocopy > Management Representation',
      'Conflicting evidence resolution: external direct confirmation prevails over client invoice & mgmt rep (SA 240 fraud alert)',
      'Sufficiency vs. Appropriateness: rejecting a client-prepared software list and enforcing alternative procedures or SA 705 modification',
    ],
  },
  {
    id: 'sa501-legal-showdown',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2K · SA 501 Litigation',
    title: 'SA 501 — The Legal Showdown',
    standardTag: 'Legal Letter · Privilege · Segments',
    description:
      'Audit Vindhya Pharma’s defective-drug class-action lawsuit: draft the SA 501 ¶10 Letter of Inquiry to external counsel, escalate an attorney-client privilege refusal to a Qualified Opinion, and audit Oncology segment allocations.',
    playable: true,
    clientId: 'ca-final-sa501',
    difficulty: 'Hard',
    Icon: Gavel,
    briefScope: 'Vindhya Pharma Ltd. · ₹100 Crore Class-Action · SA 501 ¶10, ¶11 & ¶14',
    briefKeyTopics: [
      'SA 501 ¶10 Query Builder: requesting litigation outcome/loss range and unasserted claims directly from external counsel',
      'Attorney-client privilege refusal: reviewing board minutes & legal bills, then modifying opinion under SA 705 if unresolved',
      'SA 501 ¶14 Segment Information: auditing Oncology profit allocation methods & inter-segment transfers beyond simple totals',
    ],
  },
  {
    id: 'sa505-authenticity-lab',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2L · SA 505 Cyber Lab',
    title: 'SA 505 — The Authenticity Lab',
    standardTag: 'Refusal · Spoof IP · Exception',
    description:
      'Audit Kaveri Spinning’s ₹50 Crore debtor Apex Global: reject CFO Ananya Rao’s confirmation ban, expose a forged Gmail reply sent from the client’s own HQ IP, and investigate Zenith Fabrics’ ₹10 Crore damaged-goods dispute.',
    playable: true,
    clientId: 'ca-final-sa505',
    difficulty: 'Hard',
    Icon: Mail,
    briefScope: 'Kaveri Spinning · Digital Audit Inbox & Server Logs · SA 505 ¶8, ¶A13 & ¶17',
    briefKeyTopics: [
      'SA 505 ¶8 Management Refusal: challenging unreasonable debtor restrictions, performing alternative procedures, or evaluating scope limitation',
      'SA 505 ¶A13 Digital Authenticity: catching a spoofed Gmail confirmation (apex.global.finance@gmail.com) originating from the client HQ IP',
      'SA 505 ¶17 Exceptions: escalating a ₹10 Crore damaged-goods withholding dispute into bad-debt valuation & ECL adjustments',
    ],
  },
  {
    id: 'sa510-successors-dilemma',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2M · SA 510 Handover',
    title: "SA 510 — The Successor's Dilemma",
    standardTag: 'Predecessor · Opening Bal. · Opinion',
    description:
      'Replace Engagement Partner Suresh Iyer at Vindhya Steel Ltd.: insist on predecessor communication, run alternative procedures when unpaid fees block files, uncover a ₹20 Cr opening payables understatement, and issue a Qualified Opinion.',
    playable: true,
    clientId: 'ca-final-sa510',
    difficulty: 'Hard',
    Icon: Users,
    briefScope: 'Vindhya Steel Ltd. · New vs. Old Auditor Split Console · SA 510 ¶6 & ¶11',
    briefKeyTopics: [
      'SA 510 ¶6 & Code of Ethics Clause 8: mandatory predecessor communication and requesting prior working papers',
      'Refusing to act as a debt collector when fees are unpaid—executing independent alternative opening-balance procedures',
      'Quantifying a ₹20 Crore unrecorded opening liability (material, not pervasive) and issuing a Qualified Opinion under SA 510 ¶11',
    ],
  },
  {
    id: 'sa520-data-anomaly',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2N · SA 520 CAATs',
    title: 'SA 520 — The Data Anomaly',
    standardTag: 'Precision · CAATs · Corroboration',
    description:
      'Run CAATs analytics on Vindhya Retail Ltd.: exclude Complex Revenue from SAP-only testing, click the anomalous 20%→45% Gross Margin spike, and inspect Q3 supplier invoices to expose a ₹20 Cr related-party inventory fraud.',
    playable: true,
    clientId: 'ca-final-sa520',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: 'Vindhya Retail Ltd. · ₹50L Materiality · 3-Year CAATs Variance Engine',
    briefKeyTopics: [
      'SA 520 ¶5 Precision Trap: Office Rent & Electricity vs. Complex Revenue Recognition (mandatory Test of Details)',
      'Interactive 3-year CAATs trend graph: catching the +25pt Gross Margin spike while Revenue & COGS both fell 10%',
      'SA 520 ¶7 Corroboration: inspecting Q3 supplier invoices to expose CFO’s brother-in-law shell entity & ₹20 Cr inventory fraud',
    ],
  },
  {
    id: 'sa530-statistical-auditor',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2O · SA 530 Data Vault',
    title: 'SA 530 — The Statistical Auditor',
    standardTag: 'Stratify · Project · Sampling Risk',
    description:
      'Audit Vindhya Retail’s 10,000 invoices (₹10 Crore): stratify high-value debtors (> ₹10L), refuse the CFO’s top-of-pile stack, project ₹15,000 sample errors to ₹1,50,000, and evaluate sampling risk.',
    playable: true,
    clientId: 'ca-final-sa530',
    difficulty: 'Hard',
    Icon: FlaskConical,
    briefScope: 'Vindhya Retail Ltd. · 10,000 Invoices (₹10 Cr) · PM ₹50L · SA 530 Vault',
    briefKeyTopics: [
      'Population Stratification: testing 100% of invoices > ₹10 Lakhs and random sampling the remaining skewed tail',
      'Rejecting client block/haphazard selection in favor of Random Number Generator or Systematic Selection (SA 530 ¶8)',
      'Ratio Projection ((₹15,000 ÷ ₹1 Cr) × ₹10 Cr = ₹1,50,000) & evaluating Sampling Risk against Performance Materiality (SA 530 ¶14–15)',
    ],
  },
  {
    id: 'sa540-range-reasonableness',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2P · SA 540 Quant Lab',
    title: 'SA 540 — The Range of Reasonableness',
    standardTag: 'Level 3 · DCF Bias · Stand-Back',
    description:
      'Audit Vindhya Pharma’s ₹100 Crore Level 3 patent DCF model: isolate Level 3 inherent risk, flag biased 8% WACC & 15% revenue growth assumptions, enforce the ₹70–₹85 Cr Range of Reasonableness (₹15 Cr misstatement), and run the SA 540 ¶25 Stand-Back Review.',
    playable: true,
    clientId: 'ca-final-sa540',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'Vindhya Pharma Ltd. · ₹100 Cr Patent DCF · SA 540 ¶3, ¶23, ¶25 & SA 620',
    briefKeyTopics: [
      'SA 540 ¶3 Inherent Risk: why Level 3 unobservable DCF valuations carry extreme subjectivity & estimation uncertainty',
      'Model Evaluator: flagging aggressive WACC (8% vs. 12%) & revenue growth (15% vs. 5%) inputs as management bias',
      'SA 540 ¶23 & ¶25: enforcing the ₹70–₹85 Cr Range of Reasonableness (₹15 Cr adjustment) & holistic Stand-Back Review',
    ],
  },
  {
    id: 'sa550-shell-game',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2Q · SA 550 Shell Game',
    title: 'SA 550 — The Shell Game',
    standardTag: 'UBO Trace · Ind AS 24 · TCWG',
    description:
      'Investigate Kaveri Global Group’s ₹50 Crore vendor Apex Supplies: pierce nominee shareholder Mr. X to unmask an offshore trust owned by the MD’s wife, quantify 120-day vs. 30-day implicit credit financing, and escalate an intimidation threat to TCWG.',
    playable: true,
    clientId: 'ca-final-sa550',
    difficulty: 'Hard',
    Icon: Network,
    briefScope: 'Kaveri Global Group · ₹50 Cr Hidden Related Party · SA 550 & Ind AS 24',
    briefKeyTopics: [
      'Beneficial Ownership Tracer: piercing nominee ownership (Mr. X) & 90% offshore trust debt to uncover the MD’s wife (UBO)',
      'Ind AS 24 Disclosure vs. Arm’s Length: why market-price transactions still mandate related-party disclosure & independent testing',
      'Substance Over Form & Intimidation Threat: quantifying 90 excess credit days and escalating MD dismissal threats to the Audit Committee',
    ],
  },
  {
    id: 'sa560-post-report-discovery',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2R · SA 560 Timeline',
    title: 'SA 560 — The Post-Report Discovery',
    standardTag: 'Subsequent Events · Dual-Dating · Reliance',
    description:
      'Audit Vindhya Pharma across March 31 → May 15 → June 20 AGM: sort Adjusting vs. Non-Adjusting events, act on a May 20 ₹50 Crore factory fire after sign-off, apply June 5 Dual-Dating, and prevent reliance when management refuses to amend.',
    playable: true,
    clientId: 'ca-final-sa560',
    difficulty: 'Hard',
    Icon: ShieldAlert,
    briefScope: 'Vindhya Pharma Ltd. · Mar 31 / May 15 / Jun 20 Timeline · SA 560 ¶3, ¶10–13',
    briefKeyTopics: [
      'SA 560 ¶3 & Ind AS 10 Timeline Sorter: drag-and-drop Adjusting (bankruptcy, prior lawsuit) vs. Non-Adjusting (stock split) events',
      'SA 560 ¶10 & ¶12: responding to a May 20 ₹50 Cr factory fire after report sign-off and applying Dual-Dating (May 15 except Note 42: June 5)',
      'SA 560 ¶13 Reliance Prevention: withdrawing the stale report, notifying TCWG, and taking legal steps when management refuses to amend',
    ],
  },
  {
    id: 'sa570-final-countdown',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2S · SA 570 Going Concern',
    title: 'SA 570 — The Final Countdown',
    standardTag: '12-Month Rule · MURGC · Adverse',
    description:
      'Evaluate Vindhya Steel’s severe liquidity crisis (D/E 3.5:1, −₹42 Cr cash flow, ₹100 Cr debt due in 6 months): enforce the 12-month horizon, reject informal Deccan Commercial Bank bank emails, distinguish MURGC/EOM vs. Adverse, and drag the MURGC section right after Basis for Opinion.',
    playable: true,
    clientId: 'ca-final-sa570',
    difficulty: 'Hard',
    Icon: Landmark,
    briefScope: 'Vindhya Steel Ltd. · D/E 3.5:1 · ₹100 Cr Maturity Cliff · SA 570 ¶13, ¶16, ¶21–24',
    briefKeyTopics: [
      'SA 570 ¶13 12-Month Rule: forcing management to extend its 6-month (Apr–Sep) going concern assessment to a full 12 months',
      'SA 570 ¶16 Evidence Rigor: rejecting "looking into it" bank emails and demanding reliable sanction letters & cash flow testing',
      'SA 570 ¶21–24 Reporting Builder: distinguishing MURGC/EOM vs. Adverse Opinion and placing MURGC immediately after Basis for Opinion',
    ],
  },
  {
    id: 'sa580-the-standoff',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2T · SA 580 Standoff',
    title: 'SA 580 — The Standoff',
    standardTag: 'MRL Refusal · Contradiction · Dating',
    description:
      'Face off with Kaveri Spinning’s CFO on May 10 over the Management Representation Letter: escalate her fraud-clause refusal to TCWG (Disclaimer scope limitation), reject a false related-party clause clashing with ₹11.7 Cr SA 550 evidence, and reject April 15 back-dating.',
    playable: true,
    clientId: 'ca-final-sa580',
    difficulty: 'Hard',
    Icon: Gavel,
    briefScope: 'Kaveri Spinning Ltd. · Split-Screen MRL Negotiation · SA 580 ¶4, ¶14, ¶16 & ¶20',
    briefKeyTopics: [
      'SA 580 ¶16 & ¶20 Fraud Refusal: escalating CFO’s refusal to acknowledge the May 2 AP Manager fraud to TCWG & considering a Disclaimer',
      'SA 580 ¶4 Contradiction: rejecting a written representation claiming full RP disclosure when SA 550 files prove ₹11.7 Cr undisclosed',
      'SA 580 ¶14 Dating Rule: rejecting April 15 back-dating and requiring May 15 (audit report date) to cover all subsequent events',
    ],
  },
  {
    id: 'sa600-puppet-master',
    section: 'group-specialized',
    caseCode: 'FINAL-C2U · SA 600 Puppet Master',
    title: 'SA 600 — The Puppet Master',
    standardTag: 'Components · Clearance Memo · Sole Liability',
    description:
      'Command Kaveri Global Group’s 3-subsidiary audit across a holographic world map: classify Sub A (60%) & Sub B (30% + threat) as Significant Components, supervise Engagement Partner Ramesh tightly, reject his flawed ₹20 Cr loan clearance memo, and override Engagement Partner Priya’s ₹5 Cr consolidation error.',
    playable: true,
    clientId: 'ca-final-sa600-puppet-master',
    difficulty: 'Hard',
    Icon: Building2,
    briefScope: 'Kaveri Global Group · 3 Subsidiaries · ₹25 Cr Intercompany Risk · SA 600 ¶7–18',
    briefKeyTopics: [
      'Component Classification: identifying Sub A (60% assets) and Sub B (30% assets + brother-CFO threat) as Significant Components',
      'Heightened Supervision & Clearance Memo Trap: issuing strict instructions to Engagement Partner Ramesh and rejecting a memo omitting a ₹20 Cr loan',
      'SA 600 ¶7 Sole Responsibility: adjusting Engagement Partner Priya’s ₹5 Cr uneliminated intercompany sale—delegate work, never responsibility',
    ],
  },
  {
    id: 'sa610-inside-job',
    section: 'group-specialized',
    caseCode: 'FINAL-C2V · SA 610 Inside Job',
    title: 'SA 610 — The Inside Job',
    standardTag: 'Objectivity · Direct Assistance · Re-perform',
    description:
      'Audit Kaveri Spinning’s Internal Audit function under budget pressure: reject reliance on CFO-reporting IA for Payroll & Purchases, flag inexperienced article assistants on Fixed Assets, gate Direct Assistance on inventory counts, and re-perform 3 untagged asset exceptions.',
    playable: true,
    clientId: 'ca-final-sa610',
    difficulty: 'Hard',
    Icon: Users,
    briefScope: 'Kaveri Spinning Ltd. · Internal Server Reliance Matrix · SA 610 ¶15–20',
    briefKeyTopics: [
      'SA 610 ¶15 Objectivity Trap: refusing reliance on qualified CAs who report to the CFO and depend on her for performance bonuses',
      'SA 610 ¶16 Competence Pillar: addressing 3 first-year article assistants lacking Fixed Asset experience despite Audit Committee reporting',
      'SA 610 ¶18–20 Direct Assistance & Re-performance: enforcing supervision safeguards on inventory counts and re-testing 3 untagged assets',
    ],
  },
  {
    id: 'sa620-expert-clash',
    section: 'group-specialized',
    caseCode: 'FINAL-C2W · SA 620 Expert Lab',
    title: 'SA 620 — The Expert Clash',
    standardTag: 'Objectivity · Assumptions · Sole Opinion',
    description:
      'Audit Kaveri Jewels’ ₹200 Crore uncut diamond vault: reject management’s gemologist Mr. Zaveri (15% equity owner), audit independent expert Ms. Sharma’s ₹10L/ct assumption against a ₹6L/ct market crash, and refuse to "split the difference" at ₹175 Cr.',
    playable: true,
    clientId: 'ca-final-sa620',
    difficulty: 'Hard',
    Icon: Briefcase,
    briefScope: 'Kaveri Jewels Ltd. · ₹200 Cr Uncut Diamond Vault · SA 620 ¶3, ¶9, ¶12 & ¶14',
    briefKeyTopics: [
      'SA 620 ¶9 Vetting: rejecting a world-famous gemologist who holds a 15% financial interest in the client',
      'SA 620 ¶12 Adequacy Check: testing source data (carat weights/grades) & challenging stale ₹10L/carat rates against a ₹6L/carat crash',
      'SA 620 ¶3 & ¶14 Sole Responsibility: refusing arbitrary ₹175 Cr compromises and demanding evidence-based valuation adjustments',
    ],
  },
  {
    id: 'sa700-final-draft',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2X · SA 700 Report Architect',
    title: 'SA 700 — The Final Draft',
    standardTag: 'Opinion First · EQCR Date · SA 701 KAM',
    description:
      'Draft Vindhya Tech’s listed-entity Unmodified Audit Report on a live legal manuscript: drag Opinion & Basis for Opinion to the top, restore the deleted Independence statement, wait for Engagement Partner Meera’s EQCR sign-off before dating, and enforce mandatory SA 701 KAMs.',
    playable: true,
    clientId: 'ca-final-sa700',
    difficulty: 'Hard',
    Icon: ShieldCheck,
    briefScope: 'Vindhya Tech Ltd. (Listed) · Drag-and-Drop Report Architect · SA 700 ¶23, ¶28, ¶49 & SA 701',
    briefKeyTopics: [
      'SA 700 ¶23 Order Trap: dragging Opinion to Section 1 followed immediately by Basis for Opinion instead of leaving Opinion at the bottom',
      'SA 700 ¶28 & ¶49: restoring the mandatory ICAI Code of Ethics Independence statement and refusing to date before EQCR (Engagement Partner Meera) signs off',
      'SA 701 Listed-Entity Mandate: refusing CFO pressure to delete Key Audit Matters and drafting Complex Revenue Recognition KAM',
    ],
  },
  {
    id: 'sa701-kam-architect',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2Y · SA 701 KAM Architect',
    title: 'SA 701 — The KAM Architect',
    standardTag: 'KAM Filter · Why/How · TCWG Sign-Off',
    description:
      'Meet Kaveri Spinning Ltd.’s Audit Committee in an editorial blueprint boardroom: filter 3 true KAMs from routine working papers, architect the Revenue Cut-Off paragraph (Why → How → Outcome), reject CFO boilerplate text, and complete mandatory TCWG communication.',
    playable: true,
    clientId: 'ca-final-sa701',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Kaveri Spinning Ltd. (Listed) · KAM Filter & Paragraph Builder · SA 701 ¶9, ¶13 & ¶17',
    briefKeyTopics: [
      'SA 701 ¶9 KAM Filter: dragging Level 3 Derivatives, ₹50 Cr Legal Claim & Aggressive Year-End Revenue into the Report while keeping trivial items in Working Papers',
      'SA 701 ¶13 KAM Architecture: ordering Why → How → Outcome for Channel Stuffing cut-off risk and rejecting the unverified management-assertion trap',
      'Anti-Boilerplate & SA 701 ¶17 TCWG Gate: rejecting generic CFO summaries and discussing finalized KAMs with the Audit Committee before report issuance',
    ],
  },
  {
    id: 'sa705-triage-matrix',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2Z · SA 705 Triage Matrix',
    title: 'SA 705 — The Triage Matrix',
    standardTag: '2×2 Matrix · Pervasiveness · Adverse Wording',
    description:
      'Triage Vindhya Pharma’s May 15 audit crises across the SA 705 2×2 Nature × Pervasiveness matrix, reject CFO Ananya Rao’s attempt to downgrade a 40% asset scope limitation, and draft exact Adverse Opinion & Basis wording.',
    playable: true,
    clientId: 'ca-final-sa705',
    difficulty: 'Hard',
    Icon: Scale,
    briefScope: 'Vindhya Pharma Ltd. · Crisis Triage Matrix & Wording Builder · SA 705 ¶5(a), ¶7–10, ¶17–21',
    briefKeyTopics: [
      'SA 705 2×2 Matrix: triaging ₹10L electricity liability, ₹500 Cr fictitious inventory, ₹5L laptop invoice & 80% war-zone asset loss into Qualified, Adverse & Disclaimer quadrants',
      'SA 705 ¶5(a) Pervasiveness Trap: proving why one unverified ₹50 Cr loan representing 40% of total assets requires a Disclaimer of Opinion rather than Qualified',
      'SA 705 ¶18 & ¶20–21 Wording Builder: locking “because of the significance of the matter”, quantifying ₹500 Cr, and rejecting scope-limitation trap text',
    ],
  },
  {
    id: 'sa706-placement-puzzle',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2AA · SA 706 Placement Puzzle',
    title: 'SA 706 — The Placement Puzzle',
    standardTag: 'EOM vs. OM · Substitute Rule · ¶9 Clause',
    description:
      'Step into Vindhya Tech Ltd.’s split-screen editorial control room: classify EOM (purple) vs. OM (blue) cards, reject CFO Ananya Rao’s ₹50 Cr lawsuit substitute trap, position the Note 32 Fire EOM right after Basis for Opinion, and lock the “not modified” statutory wording.',
    playable: true,
    clientId: 'ca-final-sa706',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Vindhya Tech Ltd. · EOM/OM Classifier & Placement Builder · SA 706 ¶6, ¶7 & ¶9',
    briefKeyTopics: [
      'EOM (Purple) vs. OM (Blue) Classifier: sorting Note 32 Fire & Note 5 Depreciation (in FS) vs. Other Auditors & Predecessor Auditor (outside FS)',
      'SA 706 ¶6 Substitute Trap: refusing to cover up an omitted ₹50 Cr lawsuit with an EOM instead of modifying the opinion under SA 705',
      'SA 706 ¶7 & ¶9 Placement & Statutory Wording: placing EOM immediately after Basis for Opinion and preserving the Unmodified Opinion with “Our opinion is not modified in respect of this matter.”',
    ],
  },
  {
    id: 'sa710-time-traveler',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2AB · SA 710 Time Traveler',
    title: 'SA 710 — The Time Traveler',
    standardTag: 'Corresponding vs. Comparative · Restatements · Predecessor OM',
    description:
      'Operate a dual-timeline Year 1 vs. Year 2 comparative dashboard for Vindhya Tech & Kaveri Steel: classify Corresponding Figures vs. Comparative FS, disclose prior-year qualifications via OM, audit depreciation restatements, and report predecessor Engagement Partner Suresh’s Adverse Opinion.',
    playable: true,
    clientId: 'ca-final-sa710',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Vindhya Tech & Kaveri Steel · Dual-Timeline Comparative Router · SA 710 ¶6, ¶13, ¶14 & ¶17',
    briefKeyTopics: [
      'SA 710 ¶6 Framework Classifier: dragging Corresponding Figures vs. Comparative Financial Statements onto Template A & Template B',
      'SA 710 ¶13 & ¶14 Traps: disclosing prior-year inventory qualification in an Other Matter paragraph and auditing retrospective depreciation restatements',
      'Predecessor Auditor OM Rule: stating Engagement Partner Suresh’s prior-year Adverse Opinion and report date in Kaveri Steel’s Year 2 Other Matter paragraph',
    ],
  },
  {
    id: 'sa720-glossy-annual-report',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2AC · SA 720 Annual Report',
    title: 'SA 720 — The Glossy Annual Report',
    standardTag: 'Inconsistency · Fact-Check · Post-Date Timing',
    description:
      'Step into Vindhya Tech’s editorial newsroom fact-check desk: highlight the Chairman’s “50% surge / record profit” lies against a ₹10 Cr audited loss, flag MD&A litigation & pollution misstatements, override the printing press excuse, and commit to reading the June 15 final print.',
    playable: true,
    clientId: 'ca-final-sa720',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Vindhya Tech Ltd. · 100-Page Annual Report Fact-Check · SA 720 ¶10, ¶14, ¶15 & ¶16–19',
    briefKeyTopics: [
      'SA 720 ¶14 Inconsistency Highlighter: catching “Revenue surged 50% to ₹500 Cr” & “highest profit margins” against a ₹10 Cr audited Net Loss',
      'SA 720 ¶15 Misstatement of Fact: catching false MD&A claims of zero litigation & full environmental compliance using SA 501 & SA 250 audit knowledge',
      'Resolution & SA 720 ¶10 Timing Trap: rejecting the printing press excuse and insisting on reading the final Annual Report even when received after May 15',
    ],
  },
  {
    id: 'sa800-bespoke-audit',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2AD · SA 800 Bespoke Audit',
    title: 'SA 800 — The Bespoke Audit',
    standardTag: 'Cash Basis SPF · Mandatory EOM · Distribution Seal',
    description:
      'Step into Kaveri Tech’s custom metallic vault for an Deccan Commercial Bank loan audit: validate a dedicated Cash Basis Special Purpose Framework, insert the mandatory SA 800 ¶11 EOM paragraph, lock distribution solely to Deccan Commercial Bank, and replace Ind AS wording with Cash Basis Note X phrasing.',
    playable: true,
    clientId: 'ca-final-sa800',
    difficulty: 'Hard',
    Icon: Lock,
    briefScope: 'Kaveri Tech Ltd. · Deccan Commercial Bank Cash-Basis Loan Audit · SA 800 ¶8, ¶11 & ¶13',
    briefKeyTopics: [
      'SA 800 ¶8 Framework Acceptability: refusing to relabel Ind AS accrual financials and preparing dedicated Cash Basis FS with Note X disclosure',
      'SA 800 ¶11 & ¶13 Mandatory EOM & Distribution Restriction: alerting users to the cash basis and locking distribution solely to Deccan Commercial Bank',
      'Opinion Wording Adaptation: replacing standard SA 700 “in accordance with Ind AS” phrasing with “in accordance with the cash basis of accounting described in Note X”',
    ],
  },
  {
    id: 'sa805-element-audit',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2AE · SA 805 Element Audit',
    title: 'SA 805 — The Element Audit',
    standardTag: 'Element Materiality · Specific Wording · Double-Entry',
    description:
      'Step into a microscopic forensic lab for Vindhya Tech’s PE acquisition due diligence: scope Trade Payables & P&L together, lower materiality from ₹1 Cr to ₹50,000, adapt Opinion wording to “Schedule of Trade Payables”, and fix a fake ₹2 Lakh consulting invoice across both statements.',
    playable: true,
    clientId: 'ca-final-sa805',
    difficulty: 'Hard',
    Icon: FlaskConical,
    briefScope: 'Vindhya Tech (PE Acquisition) · Microscopic Element Lab · SA 805 ¶6, ¶10 & ¶12',
    briefKeyTopics: [
      'SA 805 ¶6 No-Vacuum Scope: performing entity-wide SA 315 risk assessment and tracing P&L purchase linkages to Trade Payables',
      'SA 805 ¶10 Element Materiality: rejecting ₹1 Cr overall materiality on a ₹10 Lakh balance and setting a ₹50,000 (5%) Element Materiality',
      'SA 805 ¶12 Wording & Interdependency: naming “Schedule of Trade Payables” in the Opinion and adjusting a fake ₹2 Lakh invoice across both Payables and P&L',
    ],
  },
  {
    id: 'sa810-executive-summary',
    section: 'reporting-ethics',
    caseCode: 'FINAL-C2AF · SA 810 Executive Summary',
    title: 'SA 810 — The Executive Summary',
    standardTag: 'No New Metrics · Consistent Wording · Full FS Warning',
    description:
      'Compare Kaveri Global’s 100-page Full Audited FS side-by-side against its 2-page newspaper summary proof: purge unaudited Adjusted EBITDA, reverse a ₹5 Cr profit/loss sign flip, draft exact SA 810 ¶17 “consistent” wording, and stamp the SA 810 ¶20 public availability warning.',
    playable: true,
    clientId: 'ca-final-sa810',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Kaveri Global Ltd. · Newspaper & Web Summary Proof · SA 810 ¶4, ¶8, ¶17 & ¶20',
    briefKeyTopics: [
      'SA 810 ¶4 Summarization Criteria: rejecting unaudited “Adjusted EBITDA” metrics absent from the audited 100-page financial statements',
      'Consistency Check & SA 810 ¶17 Wording: catching a ₹5 Cr Net Loss flipped to +₹5 Cr Profit and drafting “consistent, in all material respects” instead of “present fairly”',
      'SA 810 ¶20 Public Availability Notice: warning shareholders that the 2-page summary is not a substitute for reading the full Ind AS financial statements',
    ],
  },
  {
    id: 'risk-command-center',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2AG · COSO · SA 315/330/265',
    title: 'The Risk Command Center — Internal Control & Risk-Based Audit',
    standardTag: 'COSO · Override · AR = IR × CR × DR',
    description:
      'Audit Vindhya Tech’s procurement controls in a cyber-security command center: drag 4 controls into the 5 COSO buckets, flag a 10% CFO ERP override as Control Risk HIGH, dial Detection Risk LOW, and issue a written SA 265 Significant Deficiency letter to TCWG.',
    playable: true,
    clientId: 'ca-final-risk-command',
    difficulty: 'Hard',
    Icon: Cpu,
    briefScope: 'Vindhya Tech Ltd. · Procurement Cycle · COSO, SA 330 & SA 265 TCWG Letter',
    briefKeyTopics: [
      'COSO 5-Component Classifier: mapping independent Audit Committee, ERP vendor blocks, Internal Audit reviews & anti-fraud training',
      'SA 330 Test of Controls & Audit Risk Model: treating 5/50 CFO overrides as control failure (CR High) and lowering DR via extensive vouching',
      'SA 265 Management Override Reporting: classifying CFO override as a Significant Deficiency and reporting in writing to the Audit Committee',
    ],
  },
  {
    id: 'bank-regulatory-gauntlet',
    section: 'group-specialized',
    caseCode: 'FINAL-A5 · Bank & NBFC Audit · LFAR',
    title: 'Bank & NBFC Audit — The Regulatory Gauntlet',
    standardTag: 'KYC · IRAC · 18% SLR · LFAR',
    description:
      'Complete a 5-phase RBI audit of Kaveri National Bank & Kaveri Finance (NBFC): escalate 3 KYC-bypassed loans, drag 4 advances into IRAC buckets, flag a 17.5% SLR shortfall, halt NPA credit card interest, and file the LFAR including NBFC CRAR < 15%.',
    playable: true,
    clientId: 'ca-final-bank-gauntlet',
    difficulty: 'Hard',
    Icon: Landmark,
    briefScope: 'Kaveri National Bank & Kaveri Finance (NBFC) · 5-Phase RBI Inspection & LFAR',
    briefKeyTopics: [
      'Phase 1 & 2: Escalating KYC/AML bypasses in Concurrent Audit and dragging 4 loans across Standard, Sub-Standard (>90d), Doubtful (>12m) & Loss buckets',
      'Phase 3 & 4: Enforcing point-in-time 18.0% SLR vs. 17.5% shortfall and stopping interest recognition on 30% charged-off credit cards',
      'Phase 5 LFAR Builder: Consolidating ₹2 Cr Loss Asset, KYC/SLR breaches, and Kaveri Finance NBFC CRAR < 15% to prevent a 3-year RBI ban',
    ],
  },
  {
    id: 'group-consolidation-puppet-master',
    section: 'group-specialized',
    caseCode: 'FINAL-A6 · Group Audit & Ind AS 110/28',
    title: 'Group Audit & Consolidation — The Puppet Master',
    standardTag: '₹75 Cr Split · Ind AS 110/28 · SA 705',
    description:
      'Command Kaveri Global Group (Parent + Sub A/B/C + Assoc D) from a holographic network hub: dial component materiality to ₹75 Cr, sort 100% vs. equity-method eliminations, reject Engagement Partner Ramesh’s ₹15 Cr RPT omission, and modify the Group Opinion for Sub C’s ₹50 Cr inventory misstatement.',
    playable: true,
    clientId: 'ca-final-group-consolidation',
    difficulty: 'Hard',
    Icon: Network,
    briefScope: 'Kaveri Global Group · ₹100 Cr Group Materiality · SA 600, Ind AS 110/28 & SA 705',
    briefKeyTopics: [
      'SA 600 + SA 320 Materiality Aggregation: keeping component allocations at 75–80% (₹75 Cr) below the ₹100 Cr group ceiling',
      'Ind AS 110 vs. Ind AS 28: eliminating 100% of subsidiary goods & dividends while keeping Associate D (30%) on proportionate equity accounting',
      'Sole Group Partner Liability: rejecting Engagement Partner Ramesh’s ₹15 Cr RPT loan omission and issuing a Qualified/Adverse Group Opinion over Sub C’s ₹50 Cr error',
    ],
  },
  {
    id: 'psu-cag-tribunal',
    section: 'group-specialized',
    caseCode: 'FINAL-A7 · C&AG & PSU Audit',
    title: 'Audit of PSUs — The C&AG Tribunal',
    standardTag: 'Propriety · 3 Es · PAC & CoPU',
    description:
      'Serve as C&AG Assistant Audit Officer conducting BHEL’s Sec. 143(6) Supplementary Audit: classify Financial/Performance/Propriety findings, challenge a ₹10 Cr cousin consultancy on Financial Propriety, map the 3 Es on a PSU hospital, and route the report to the President & Parliament.',
    playable: true,
    clientId: 'ca-final-psu-audit',
    difficulty: 'Hard',
    Icon: Gavel,
    briefScope: 'Bharat Heavy Engineering Ltd. (BHEL) · ₹500 Cr Loss · Sec. 143(6) & Art. 151',
    briefKeyTopics: [
      'Audit Type Classifier: separating Financial Audit (missing loan) from Propriety Audit (luxury cars) & Performance Audit (20% factory capacity)',
      'Propriety Wisdom Test & 3 Es: challenging a ₹10 Cr consultancy contract on public prudence and mapping Economy, Efficiency & Effectiveness',
      'Constitutional Reporting Hierarchy: refusing PSU CEO pre-approval and submitting to the President → Parliament → PAC & CoPU',
    ],
  },
  {
    id: 'internal-audit-shield',
    section: 'group-specialized',
    caseCode: 'FINAL-A8 · Internal Audit & SA 610',
    title: 'Internal Audit — The Governance Shield',
    standardTag: 'TCWG Line · 3 Pillars · RBIA · SA 610',
    description:
      'Serve as Kaveri Group’s Chief Audit Executive (CAE): reject CFO reporting in favor of the Audit Committee, sort Financial/Operational/Compliance engagements, allocate 1,000 RBIA hours to the High-Risk Crypto desk over routine Payroll, and pass Engagement Partner Meera’s SA 610 reliance dossier.',
    playable: true,
    clientId: 'ca-final-internal-audit',
    difficulty: 'Hard',
    Icon: ShieldCheck,
    briefScope: 'Kaveri Group · CAE Mandate · 1,000 RBIA Hours · Sec. 138 & SA 610',
    briefKeyTopics: [
      'Independence & Charter: demanding functional reporting to the Audit Committee (TCWG) and administrative reporting to the CEO',
      'Scope Classifier & RBIA Heat Map: mapping Operational, Compliance & Financial audits and prioritizing High-Risk Crypto over High-Volume Payroll',
      'SA 610 Reliance Gate: delivering Charter, Working Papers, Independence proofs & QC procedures rather than final reports alone',
    ],
  },
  {
    id: 'ma-detective-forensic',
    section: 'modern-forensic',
    caseCode: 'FINAL-C2AH · Due Diligence & FAIS',
    title: 'Due Diligence, Investigation & Forensic Accounting — The M&A Detective',
    standardTag: '4-Way Scope · ₹50 Cr DD · SHA-256 · Court Report',
    description:
      'Lead Deshmukh Forensics on a ₹1,000 Crore PE acquisition of Vindhya Tech: classify Statutory Audit, DD, Investigation & Forensic mandates, cut the bid by ₹50 Cr for zero-revenue Goodwill, isolate 3 fraud red flags, preserve a write-blocked SHA-256 Chain of Custody, and draft a facts-only court report.',
    playable: true,
    clientId: 'ca-final-forensic-dd',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Deshmukh Forensics · Vindhya Tech ₹1,000 Cr M&A · ₹10 Cr CFO Ghost-Vendor Fraud',
    briefKeyTopics: [
      '4-Way Scope Distinction: separating Statutory Audit, forward-looking Due Diligence, Investigation & backward-looking Forensic Accounting',
      'Financial DD & Fraud Red Flags: flagging ₹50 Cr zero-revenue Goodwill impairment and isolating cash-flow, shared-bank & no-vacation alerts',
      'Chain of Custody & Court Reporting: using a hardware write-blocker + SHA-256 hash and reporting objective facts rather than legal guilt',
    ],
  },
  {
    id: 'pfi-startup-pitch',
    section: 'reporting-ethics',
    caseCode: 'FINAL-B2J · SAE 3400 PFI',
    title: 'PFI & Other Assurance — The Startup Pitch',
    standardTag: 'Forecast vs. Proj. · No Guarantee · 80% Margin',
    description:
      'Step into a futuristic VC boardroom to examine Zeta AI’s ₹100 Crore 5-year forecast under SAE 3400: classify Best-Estimate vs. Hypothetical assumptions, refuse the VC’s Year 3 guarantee demand, challenge an unsupported 40%→80% gross margin jump, and drag exact SAE 3400 wording into the report.',
    playable: true,
    clientId: 'ca-final-pfi-startup',
    difficulty: 'Hard',
    Icon: Briefcase,
    briefScope: 'Zeta AI · ₹100 Cr Series B Forecast · SAE 3400 · ₹100 Cr VC Lawsuit Risk',
    briefKeyTopics: [
      'Forecast vs. Projection Classifier: sorting market growth & signed AWS contracts vs. defense tenders & rival M&A hypotheticals',
      'The Guarantee Trap & Margin Audit: refusing to guarantee ₹100 Cr Year 3 revenue and challenging an unsupported 40%→80% gross margin leap',
      'SAE 3400 Report Builder: drafting “properly compiled… assumptions provide a reasonable basis” instead of predicting future revenue',
    ],
  },
  {
    id: 'project-mirage',
    section: 'modern-forensic',
    caseCode: 'FINAL-C3 · SA 240 Forensic',
    title: 'Project Mirage',
    standardTag: 'Forensic Audit',
    description:
      'Trace money laundering and draft an SA 240 investigation report.',
    playable: true,
    clientId: 'forensic',
    difficulty: 'Hard',
    Icon: FileSearch,
    briefScope: 'Forensic Money Trail · Shell Vendors & Sec. 143(12) ADT-4 Reporting',
    briefKeyTopics: [
      'Tracing layered fund transfers across shell entities and benami accounts',
      'Documenting fraud triangle evidence under SA 240 & Forensic Accounting Standards',
      'Triggering Central Government fraud reporting via Form ADT-4',
    ],
  },
];

export const CaFinalCommandCenter: React.FC<CaFinalCommandCenterProps> = ({
  firmCareer,
  hasInterGraduated = false,
  onLaunchCaseFile,
  onEnterSa600,
  onReturnHome,
  initialShowPromotion = false,
}) => {
  const [view, setView] = useState<CommandView>('assignments');
  const [sectionFilter, setSectionFilter] = useState<CaFinalSectionId>('all');
  const [showPromotionModal, setShowPromotionModal] = useState<boolean>(
    initialShowPromotion
  );
  const [showTrustTooltip, setShowTrustTooltip] = useState<boolean>(false);
  const [briefModalCase, setBriefModalCase] = useState<CaFinalCaseCard | null>(
    null
  );

  // Partner Trust starts at 100% and responds dynamically to Firm Audit Risk & Grand Finale verdict
  const partnerTrust = useMemo(() => {
    if (!firmCareer) return 100;
    return Math.max(0, Math.min(100, 100 - firmCareer.globalAuditRisk));
  }, [firmCareer]);

  const completedFinalCount = useMemo(() => {
    if (!firmCareer) return 0;
    return CA_FINAL_CASE_CATALOG.filter(
      (c) => c.clientId && Boolean(firmCareer.completedClients[c.clientId])
    ).length;
  }, [firmCareer]);

  const playableCount = useMemo(
    () => CA_FINAL_CASE_CATALOG.filter((c) => c.playable).length,
    []
  );

  const visibleSections =
    sectionFilter === 'all'
      ? CA_FINAL_SECTIONS
      : CA_FINAL_SECTIONS.filter((s) => s.id === sectionFilter);

  const handleCardAction = (card: CaFinalCaseCard) => {
    if (!card.playable) {
      setBriefModalCase(card);
      return;
    }
    if (onLaunchCaseFile) {
      onLaunchCaseFile(card.id);
      return;
    }
    if (card.id === 'kaveri-group' && onEnterSa600) {
      onEnterSa600();
      return;
    }
    setBriefModalCase(card);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080D18] text-slate-100 overflow-x-clip">
      {/* Executive Boardroom Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#0B1120]/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onReturnHome}
            className="font-editorial text-base sm:text-lg font-semibold tracking-tight text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Partner’s Office · CA Final
          </button>

          <nav
            aria-label="CA Final Command Center views"
            className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium text-slate-400"
          >
            <button
              type="button"
              onClick={() => setView('assignments')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'assignments'
                  ? 'text-amber-300 border-amber-400 font-semibold'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Case Assignments (8)
            </button>
            <button
              type="button"
              onClick={() => setView('structure')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'structure'
                  ? 'text-amber-300 border-amber-400 font-semibold'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Group Structure
            </button>
            <button
              type="button"
              onClick={() => setView('team')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'team'
                  ? 'text-amber-300 border-amber-400 font-semibold'
                  : 'border-transparent hover:text-white'
              }`}
            >
              Component Auditors
            </button>
            <button
              type="button"
              onClick={() => setShowPromotionModal(true)}
              className="py-1 border-b-2 border-transparent hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Promotion Brief
            </button>
          </nav>

          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 rounded-md hover:bg-slate-800 hover:border-amber-400/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Studio (CA Final)</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. Executive Boardroom Hero & Partner Trust Meter */}
        <section className="border-b border-slate-800 bg-gradient-to-b from-[#0F172A] to-[#080D18]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-amber-400">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>THE EXECUTIVE BOARDROOM</span>
                  </span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-slate-300">
                    {hasInterGraduated
                      ? 'Promoted from CA Inter Portfolio'
                      : 'CA Final Paper 3 · Advanced Auditing'}
                  </span>
                </div>

                <h1 className="font-editorial text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                  Partner’s Office — CA Final Assignments
                </h1>
                <p className="text-sm sm:text-base font-medium text-amber-300/90">
                  Senior Manager Access
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-0.5">
                  Direct complex group consolidations, RBI bank supervision, SA 705 modified reporting sign-offs, and forensic money-trail investigations under Partner &amp; EQCR scrutiny.
                </p>
              </div>

              {/* Partner Trust Meter Card */}
              <div className="w-full lg:w-[400px] shrink-0 rounded-xl border border-amber-500/35 bg-[#0B1221] p-5 space-y-3.5 shadow-xl shadow-black/30">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 relative">
                    {partnerTrust >= 75 ? (
                      <ShieldCheck
                        className="w-4 h-4 text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <ShieldAlert
                        className="w-4 h-4 text-rose-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-sm font-semibold text-white">
                      Partner Trust
                    </span>
                    <button
                      type="button"
                      aria-label="How Partner Trust works"
                      aria-describedby="partner-trust-tooltip"
                      onMouseEnter={() => setShowTrustTooltip(true)}
                      onMouseLeave={() => setShowTrustTooltip(false)}
                      onFocus={() => setShowTrustTooltip(true)}
                      onBlur={() => setShowTrustTooltip(false)}
                      onClick={() => setShowTrustTooltip((v) => !v)}
                      className="p-1 text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {showTrustTooltip && (
                      <div
                        id="partner-trust-tooltip"
                        role="tooltip"
                        className="absolute left-0 top-full mt-2 z-30 w-64 sm:w-72 p-3 rounded-lg bg-slate-950 border border-amber-500/40 shadow-2xl text-xs text-slate-200 leading-relaxed"
                      >
                        Partner Trust reflects your firm-wide audit standing. Issuing compromised opinions or triggering Peer Review failures lowers Partner Trust.
                      </div>
                    )}
                  </div>

                  <span
                    className={`font-mono text-xl font-semibold tabular-nums ${
                      partnerTrust >= 75
                        ? 'text-amber-300'
                        : partnerTrust >= 50
                          ? 'text-amber-400'
                          : 'text-rose-400'
                    }`}
                  >
                    {partnerTrust}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Partner Trust meter"
                  aria-valuenow={partnerTrust}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden"
                >
                  <svg
                    viewBox="0 0 100 8"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="w-full h-full block"
                  >
                    <rect
                      x="0"
                      y="0"
                      width={partnerTrust}
                      height="8"
                      className={
                        partnerTrust >= 75
                          ? 'fill-amber-400'
                          : partnerTrust >= 50
                            ? 'fill-amber-500'
                            : 'fill-rose-500'
                      }
                    />
                  </svg>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                  <span>
                    {firmCareer?.standing ?? 'Clear Standing'}
                  </span>
                  <span>
                    {completedFinalCount}/{playableCount} Live Files Signed Off
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCardAction(CA_FINAL_CASE_CATALOG[3])}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
                  >
                    <span>Launch The Grand Finale</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPromotionModal(true)}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Partner Memo</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile + Secondary View Switcher */}
            <div className="pt-4 border-t border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Boardroom sections"
                className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg overflow-x-auto no-scrollbar max-w-full"
              >
                {(
                  [
                    { id: 'assignments', label: 'Case Files (8)' },
                    { id: 'structure', label: 'Kaveri Group Tree (7)' },
                    { id: 'team', label: 'Component Auditors' },
                  ] as { id: CommandView; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={view === tab.id}
                    onClick={() => setView(tab.id)}
                    className={`px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      view === tab.id
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="text-[11px] font-mono text-slate-400">
                6 Interactive CA Final Workbenches Live · 2 Executive Case Briefs
              </span>
            </div>
          </div>
        </section>

        {/* Active Boardroom View */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
          {view === 'assignments' && (
            <>
              {/* Section Filter Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Filter CA Final sections"
                  className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg overflow-x-auto no-scrollbar max-w-full"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sectionFilter === 'all'}
                    onClick={() => setSectionFilter('all')}
                    className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sectionFilter === 'all'
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All 3 Sections (8)
                  </button>
                  {CA_FINAL_SECTIONS.map((sec) => {
                    const active = sectionFilter === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSectionFilter(sec.id)}
                        className={`px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-amber-400 text-slate-950 font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {sec.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. The Grid (3 Executive Case File Sections) */}
              <div className="space-y-10">
                {visibleSections.map((section) => {
                  const cards = CA_FINAL_CASE_CATALOG.filter(
                    (c) => c.section === section.id
                  );

                  return (
                    <div key={section.id} className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-slate-800 pb-2.5">
                        <h2 className="text-base sm:text-lg font-semibold text-white">
                          <span className="text-amber-400 font-mono text-xs mr-2">
                            {section.code}
                          </span>
                          {section.label}
                        </h2>
                        <p className="text-xs text-slate-400">
                          {section.caption}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {cards.map((card) => {
                          const CardIcon = card.Icon;
                          const best =
                            card.clientId && firmCareer
                              ? getClientBest(firmCareer, card.clientId)
                              : null;
                          const topBorderClass =
                            card.difficulty === 'Hard'
                              ? 'border-t-4 border-t-amber-400'
                              : 'border-t-4 border-t-emerald-500';

                          return (
                            <article
                              key={card.id}
                              className={`relative rounded-lg border border-slate-800 ${topBorderClass} bg-[#0F172A] p-5 flex flex-col justify-between gap-5 transition-all duration-200 ease-out hover:scale-[1.02] motion-reduce:hover:scale-100 hover:border-amber-400/50 hover:shadow-xl hover:shadow-amber-500/10`}
                            >
                              {best && (
                                <div
                                  className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-mono font-semibold ${
                                    best.bestPassed
                                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                                      : 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                                  }`}
                                >
                                  <Check className="w-3 h-3" aria-hidden="true" />
                                  <span>
                                    {best.bestPassed ? 'Signed Off' : 'Peer Review Flag'}
                                  </span>
                                </div>
                              )}

                              <div className="space-y-3.5">
                                <div className="flex items-start gap-3">
                                  <div className="w-10 h-10 rounded-lg border border-slate-700/80 bg-[#080D18] flex items-center justify-center shrink-0">
                                    <CardIcon
                                      className="w-5 h-5 text-amber-400"
                                      aria-hidden={true}
                                    />
                                  </div>

                                  <div className="min-w-0 flex-1 pr-20">
                                    <p className="text-[11px] font-mono text-slate-400 truncate">
                                      {card.caseCode}
                                    </p>
                                    <div className="flex items-center gap-2 text-[11px] font-mono mt-0.5">
                                      <span
                                        className={
                                          card.playable
                                            ? 'text-emerald-400 font-semibold'
                                            : 'text-amber-300/80'
                                        }
                                      >
                                        {card.playable ? 'Live Workbench' : 'Case Dossier'}
                                      </span>
                                      <span className="text-slate-600" aria-hidden="true">
                                        ·
                                      </span>
                                      <span className="text-slate-400">
                                        {card.difficulty}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <h3 className="font-editorial text-lg font-semibold text-white leading-snug">
                                    {card.title}
                                  </h3>
                                  <p className="text-xs font-medium text-amber-300/90">
                                    {card.standardTag}
                                  </p>
                                </div>

                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {card.description}
                                </p>
                              </div>

                              <div className="space-y-3 pt-3.5 border-t border-slate-800">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400 tabular-nums">
                                  <span className="truncate">
                                    {best
                                      ? `Best: ${best.bestScore}/${best.maxScore} · ${best.attempts} attempt${best.attempts === 1 ? '' : 's'}`
                                      : card.playable
                                        ? 'Partner Ready'
                                        : 'Executive Briefing Ready'}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleCardAction(card)}
                                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                                    card.playable
                                      ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                                      : 'bg-slate-900 text-amber-300 border border-amber-500/35 hover:bg-slate-800 hover:border-amber-400/60'
                                  }`}
                                >
                                  <FolderOpen
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {card.playable
                                      ? 'Open Case File'
                                      : 'Inspect Case File'}
                                  </span>
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {view === 'structure' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-white">
                    Kaveri Group Structure — FY 2026–27
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Consolidated Assets ₹245 Cr · Revenue ₹345 Cr (pre-elimination) · PBT ₹15 Cr across 7 entities.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCardAction(CA_FINAL_CASE_CATALOG[0])}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-950 bg-amber-400 rounded-md hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Open SA 600 Case File</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#0B1221] border-b border-slate-800 text-slate-400 font-semibold">
                        <th className="py-3 px-4">Entity</th>
                        <th className="py-3 px-4">Relationship</th>
                        <th className="py-3 px-4 text-right font-mono">Assets</th>
                        <th className="py-3 px-4 text-right font-mono">Revenue</th>
                        <th className="py-3 px-4 text-right font-mono">PBT</th>
                        <th className="py-3 px-4 text-right font-mono">% Group</th>
                        <th className="py-3 px-4">Component Auditor</th>
                        <th className="py-3 px-4">Draft Opinion</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {KAVERI_GROUP_COMPONENTS.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-800/40">
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-white flex items-center gap-2">
                              <Building2
                                className="w-3.5 h-3.5 text-amber-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{c.name}</span>
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5 pl-5">
                              {c.sectorNote}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                            {c.relationship} ({c.ownershipPct}%)
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-200 whitespace-nowrap">
                            ₹{c.assetsCrore} Cr
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-200 whitespace-nowrap">
                            ₹{c.revenueCrore} Cr
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-200 whitespace-nowrap">
                            ₹{c.profitCrore} Cr
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-amber-300 whitespace-nowrap">
                            {c.groupSharePctLabel}
                          </td>
                          <td className="py-3.5 px-4 text-slate-300">
                            {c.auditorName}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`font-semibold ${
                                c.draftOpinion === 'Adverse'
                                  ? 'text-rose-400'
                                  : c.draftOpinion === 'Qualified'
                                    ? 'text-amber-300'
                                    : c.draftOpinion === 'Dormant'
                                      ? 'text-slate-400'
                                      : 'text-emerald-400'
                              }`}
                            >
                              {c.draftOpinion}
                            </span>
                            <div className="text-[11px] text-slate-400 mt-0.5 max-w-[220px]">
                              {c.draftOpinionDetail}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {view === 'team' && (
            <div className="space-y-8">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-white">
                  Group Audit Leadership &amp; Component Auditors
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  As Senior Manager, Arjun Nair reports to you, Engagement Partner Meera Deshmukh conducts EQCR, and five external component firms report under your SA 600 group instructions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-[#0F172A] border border-slate-800 rounded-lg p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <CharacterAvatar
                      characterId="meera-eqcr"
                      displayName="Engagement Partner Meera Deshmukh"
                      size="sm"
                      tone="emerald"
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Engagement Partner Meera Deshmukh
                      </div>
                      <div className="text-xs text-emerald-400">
                        EQCR Reviewer · Partner Oversight
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Zero tolerance for blind component reliance, uneliminated intercompany loans, or diluted SA 705 opinions.
                  </p>
                </div>

                <div className="bg-[#0F172A] border border-slate-800 rounded-lg p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <CharacterAvatar
                      characterId="arjun-manager"
                      displayName="Arjun Nair"
                      size="sm"
                      tone="default"
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Arjun Nair
                      </div>
                      <div className="text-xs text-amber-300">
                        Audit Manager · Reports to You
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Flags component auditor independence threats, intercompany discrepancies, and prepares your group consolidation schedules.
                  </p>
                </div>

                <div className="bg-[#0F172A] border border-slate-800 rounded-lg p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <CharacterAvatar
                      characterId="ravi-partner"
                      displayName="Engagement Partner Ravi Sharma"
                      size="sm"
                      tone="crimson"
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Engagement Partner Ravi Sharma
                      </div>
                      <div className="text-xs text-rose-400">
                        Engagement Partner · IPO Pressure
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Promoted you after Kaveri Spinning — yet pushes for a clean Consolidated Opinion to keep next year’s Kaveri Group IPO alive.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-editorial text-lg font-semibold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span>Component Auditors Across Kaveri Group</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {COMPONENT_AUDITOR_PROFILES.map((aud) => (
                    <div
                      key={aud.id}
                      className="bg-[#0F172A] border border-slate-800 rounded-lg p-4 space-y-2 text-xs"
                    >
                      <div className="font-semibold text-white text-sm">
                        {aud.firmName}
                      </div>
                      <div className="text-amber-300/80">{aud.componentName}</div>
                      <div className="pt-2 border-t border-slate-800 space-y-1.5">
                        <div>
                          <span className="font-semibold text-slate-300">
                            Independence:{' '}
                          </span>
                          <span
                            className={
                              aud.independenceStatus === 'threat'
                                ? 'text-rose-400 font-medium'
                                : 'text-emerald-400'
                            }
                          >
                            {aud.independenceStatus === 'threat'
                              ? 'Threat Flagged'
                              : 'Clear'}
                          </span>
                          <p className="text-slate-400 mt-0.5">
                            {aud.independenceDetail}
                          </p>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-300">
                            Competence:{' '}
                          </span>
                          <span
                            className={
                              aud.competenceStatus === 'concern'
                                ? 'text-amber-300 font-medium'
                                : 'text-emerald-400'
                            }
                          >
                            {aud.competenceStatus === 'concern'
                              ? 'Review Needed'
                              : 'Strong'}
                          </span>
                          <p className="text-slate-400 mt-0.5">
                            {aud.competenceDetail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Executive Boardroom Footer + ICAI Non-Affiliation Disclaimer */}
          <footer className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400 leading-relaxed">
            <p>
              <span className="font-semibold text-slate-200">Audit Lab · CA Final Command Center</span> · Deshmukh &amp; Associates
            </p>
            <p>
              Disclaimer: Independent educational simulation for CA students; not affiliated with or endorsed by the Institute of Chartered Accountants of India (ICAI).
            </p>
          </footer>
        </section>
      </main>

      {/* Executive Case Brief Modal (for upcoming PSU / IT / ESG modules) */}
      {briefModalCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ca-final-brief-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          onClick={() => setBriefModalCase(null)}
        >
          <div
            className="w-full max-w-xl bg-[#0F172A] border border-amber-500/40 rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-800 bg-[#0B1221] flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono text-amber-400">
                  {briefModalCase.caseCode} · {briefModalCase.standardTag}
                </p>
                <h2
                  id="ca-final-brief-title"
                  className="font-editorial text-xl font-semibold text-white mt-0.5"
                >
                  {briefModalCase.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBriefModalCase(null)}
                aria-label="Close case brief"
                className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs sm:text-sm">
              <p className="font-mono text-xs text-amber-300/90">
                {briefModalCase.briefScope}
              </p>
              <p className="text-slate-300 leading-relaxed">
                {briefModalCase.description}
              </p>
              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-4 space-y-2">
                <p className="text-xs font-mono font-semibold text-amber-400">
                  CA FINAL SYLLABUS FOCUS AREAS
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {briefModalCase.briefKeyTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-slate-400">
                This specialized CA Final simulation dossier is queued in the next sprint. Play <strong className="text-amber-300">Kaveri Group (SA 600)</strong>, <strong className="text-amber-300">The Grand Finale</strong>, <strong className="text-amber-300">The Cyber Heist (CAATs)</strong>, <strong className="text-amber-300">Kaveri Finance Ltd.</strong>, <strong className="text-amber-300">The Ethical Tribunal</strong>, or <strong className="text-amber-300">Project Mirage</strong> live now.
              </p>
              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setBriefModalCase(null)}
                  className="px-4 py-2 min-h-[42px] text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer"
                >
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Promotion Email Modal */}
      {showPromotionModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="promotion-email-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          onClick={() => setShowPromotionModal(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#0F172A] border border-amber-500/40 rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-800 bg-[#0B1221] text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono text-amber-400">
                  FIRM MEMORANDUM · PROMOTION TO CA FINAL TIER
                </p>
                <h2
                  id="promotion-email-title"
                  className="font-editorial text-xl font-semibold mt-0.5"
                >
                  {PROMOTION_EMAIL.subject}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowPromotionModal(false)}
                aria-label="Close promotion brief"
                className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                <CharacterAvatar
                  characterId="ravi-partner"
                  displayName="Engagement Partner Ravi Sharma"
                  size="sm"
                  tone="default"
                />
                <div className="text-xs space-y-0.5">
                  <div className="font-semibold text-white">
                    From: {PROMOTION_EMAIL.from}
                  </div>
                  <div className="text-slate-400">
                    To: {PROMOTION_EMAIL.to} · {PROMOTION_EMAIL.date}
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                {PROMOTION_EMAIL.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowPromotionModal(false)}
                  className="px-4 py-2 min-h-[42px] text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 rounded-md hover:bg-slate-800 cursor-pointer"
                >
                  Stay in Boardroom
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPromotionModal(false);
                    handleCardAction(CA_FINAL_CASE_CATALOG[3]);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] text-xs font-semibold text-slate-950 bg-amber-400 rounded-md hover:bg-amber-300 cursor-pointer"
                >
                  <span>Enter The Grand Finale</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export function CaFinalLabShell({
  firmCareer,
  hasInterGraduated,
  onLaunchCaseFile,
  onReturnHome,
}: {
  firmCareer?: FirmCareerState;
  hasInterGraduated: boolean;
  onLaunchCaseFile?: (caseId: CaFinalCaseId) => void;
  onReturnHome: () => void;
}) {
  const [sa600State, setSa600State] = useState<Sa600GameState>(() =>
    createInitialSa600State()
  );

  return (
    <CaFinalCommandCenter
      firmCareer={firmCareer}
      sa600State={sa600State}
      hasInterGraduated={hasInterGraduated}
      onLaunchCaseFile={onLaunchCaseFile}
      onResetSa600={() => setSa600State(createInitialSa600State())}
      onReturnHome={onReturnHome}
    />
  );
}

export default CaFinalCommandCenter;
