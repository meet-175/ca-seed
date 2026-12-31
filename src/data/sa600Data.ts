import {
  ComponentAuditorId,
  GroupComponentId,
  GroupWpId,
  Sa600Document,
  Sa600GameState,
  Sa600WorkingPaper,
} from '../types/sa600';

export const SA600_WP_ORDER: GroupWpId[] = ['WP-G1', 'WP-G2', 'WP-G3', 'WP-G4'];

export interface GroupComponentEntity {
  id: GroupComponentId;
  name: string;
  relationship: 'Parent' | 'Subsidiary' | 'Associate';
  ownershipPct: number;
  sectorNote: string;
  assetsCrore: number;
  revenueCrore: number;
  profitCrore: number;
  groupSharePctLabel: string;
  auditorName: string;
  draftOpinion: 'Parent Audit Team' | 'Unmodified' | 'Qualified' | 'Adverse' | 'Dormant';
  draftOpinionDetail: string;
  isSignificantCorrect: boolean;
  significanceReason: string;
  recommendedMaterialityLakhs: number;
}

export const KAVERI_GROUP_COMPONENTS: GroupComponentEntity[] = [
  {
    id: 'kaveri-spinning',
    name: 'Kaveri Spinning & Weaves Ltd.',
    relationship: 'Parent',
    ownershipPct: 100,
    sectorNote: 'Parent textile manufacturer · post-restructuring',
    assetsCrore: 142,
    revenueCrore: 180,
    profitCrore: 8.0,
    groupSharePctLabel: '58%',
    auditorName: 'Group Engagement Team (You)',
    draftOpinion: 'Parent Audit Team',
    draftOpinionDetail: 'Primary group engagement team audits the parent entity directly.',
    isSignificantCorrect: true,
    significanceReason: 'Always significant — parent entity representing 58% of consolidated assets.',
    recommendedMaterialityLakhs: 20,
  },
  {
    id: 'kaveri-exports',
    name: 'Kaveri Exports Ltd.',
    relationship: 'Subsidiary',
    ownershipPct: 75,
    sectorNote: 'Export textiles subsidiary',
    assetsCrore: 45,
    revenueCrore: 82,
    profitCrore: 4.0,
    groupSharePctLabel: '18%',
    auditorName: 'Engagement Partner Ramesh Iyer & Co.',
    draftOpinion: 'Unmodified',
    draftOpinionDetail: 'Unmodified draft report — but component auditor’s brother is CFO of Kaveri Exports.',
    isSignificantCorrect: true,
    significanceReason: 'Individually financially significant (>15% threshold at 18% of group assets).',
    recommendedMaterialityLakhs: 12,
  },
  {
    id: 'kaveri-retail',
    name: 'Kaveri Retail Ltd.',
    relationship: 'Subsidiary',
    ownershipPct: 60,
    sectorNote: 'Domestic retail outlets subsidiary',
    assetsCrore: 32,
    revenueCrore: 65,
    profitCrore: 2.0,
    groupSharePctLabel: '13%',
    auditorName: 'Engagement Partner Priya Shah & Co.',
    draftOpinion: 'Qualified',
    draftOpinionDetail: 'Qualified: “Inventory valuation is not in accordance with Ind AS 2 (₹1.2 crore NRV write-down omitted).”',
    isSignificantCorrect: true,
    significanceReason: 'Significant due to risk (SA 600 ¶16(b)) — qualified opinion on ₹1.2 crore Ind AS 2 inventory overstatement.',
    recommendedMaterialityLakhs: 10,
  },
  {
    id: 'kaveri-finance',
    name: 'Kaveri Finance Ltd. (NBFC)',
    relationship: 'Subsidiary',
    ownershipPct: 100,
    sectorNote: 'Group NBFC · RBI-regulated lending arm',
    assetsCrore: 28,
    revenueCrore: 18,
    profitCrore: 1.5,
    groupSharePctLabel: '11%',
    auditorName: 'Engagement Partner Arun Mehta & Co.',
    draftOpinion: 'Unmodified',
    draftOpinionDetail: 'Unmodified draft report — NBFC specialist firm with 20 years experience.',
    isSignificantCorrect: true,
    significanceReason: 'Significant due to risk (SA 600 ¶16(b)) — RBI-regulated NBFC with prudential & intercompany lending exposure.',
    recommendedMaterialityLakhs: 8,
  },
  {
    id: 'kaveri-traders',
    name: 'Kaveri Traders Pvt. Ltd.',
    relationship: 'Subsidiary',
    ownershipPct: 100,
    sectorNote: 'Dormant shell subsidiary',
    assetsCrore: 1,
    revenueCrore: 0,
    profitCrore: 0,
    groupSharePctLabel: '0.4%',
    auditorName: 'Group Engagement Team (Analytical Review)',
    draftOpinion: 'Dormant',
    draftOpinionDetail: 'Dormant entity with zero revenue and ₹1 crore idle cash balance.',
    isSignificantCorrect: false,
    significanceReason: 'Not significant — 0.4% of group assets, dormant, no specific significant risk (analytical procedures at group level suffice).',
    recommendedMaterialityLakhs: 0,
  },
  {
    id: 'sundar-yarns',
    name: 'Sundar Yarns Pvt. Ltd.',
    relationship: 'Associate',
    ownershipPct: 40,
    sectorNote: '40% Associate (equity method · former Sri Balaji subsidiary)',
    assetsCrore: 12,
    revenueCrore: 22,
    profitCrore: 1.0,
    groupSharePctLabel: '5% (Assoc.)',
    auditorName: 'Engagement Partner Kavita Rao & Co.',
    draftOpinion: 'Unmodified',
    draftOpinionDetail: 'Unmodified draft report — textile specialist firm, no independence threats.',
    isSignificantCorrect: true,
    significanceReason: 'Significant due to risk — 40% equity-accounted associate with ₹6 crore related-party yarn purchases.',
    recommendedMaterialityLakhs: 4,
  },
  {
    id: 'sri-balaji',
    name: 'Sri Balaji Traders Pvt. Ltd.',
    relationship: 'Associate',
    ownershipPct: 30,
    sectorNote: '30% Associate (equity method · recurring related-party risk)',
    assetsCrore: 8,
    revenueCrore: 15,
    profitCrore: 0.5,
    groupSharePctLabel: '3% (Assoc.)',
    auditorName: 'Engagement Partner Suresh Kumar & Co.',
    draftOpinion: 'Adverse',
    draftOpinionDetail: 'Adverse: “Related party transactions are not disclosed in accordance with Ind AS 24.”',
    isSignificantCorrect: true,
    significanceReason: 'Significant due to risk (SA 600 ¶16(b)) — adverse opinion on undisclosed Ind AS 24 related-party transactions.',
    recommendedMaterialityLakhs: 4,
  },
];

export interface ComponentAuditorProfile {
  id: ComponentAuditorId;
  componentName: string;
  firmName: string;
  partnerName: string;
  recipientLabel:
    | 'Engagement Partner Ramesh Iyer (Kaveri Exports)'
    | 'Engagement Partner Priya Shah (Kaveri Retail)'
    | 'Engagement Partner Arun Mehta (Kaveri Finance)'
    | 'Engagement Partner Kavita Rao (Sundar Yarns)'
    | 'Engagement Partner Suresh Kumar (Sri Balaji Traders)';
  independenceStatus: 'clear' | 'threat';
  independenceDetail: string;
  competenceStatus: 'strong' | 'concern';
  competenceDetail: string;
  willingnessStatus: 'cooperative' | 'pushback';
  willingnessDetail: string;
  correctAssessment: 'rely-fully' | 'rely-increased-supervision';
  rationale: string;
  queryReply: string;
}

export const COMPONENT_AUDITOR_PROFILES: ComponentAuditorProfile[] = [
  {
    id: 'kaveri-exports',
    componentName: 'Kaveri Exports Ltd. (75% Sub)',
    firmName: 'Engagement Partner Ramesh Iyer & Co.',
    partnerName: 'Engagement Partner Ramesh Iyer',
    recipientLabel: 'Engagement Partner Ramesh Iyer (Kaveri Exports)',
    independenceStatus: 'threat',
    independenceDetail:
      'Engagement Partner Ramesh Iyer’s brother is the CFO of Kaveri Exports Ltd. Self-interest and familiarity threat under SA 600 ¶14.',
    competenceStatus: 'strong',
    competenceDetail: '15 years audit experience, ICAI peer-reviewed firm.',
    willingnessStatus: 'cooperative',
    willingnessDetail: 'Confirmed willingness to follow Group Audit Instructions.',
    correctAssessment: 'rely-increased-supervision',
    rationale:
      'Competence is sound, but the brother-as-CFO familiarity threat prevents blind full reliance. Apply increased supervision and review key working papers.',
    queryReply:
      '“My brother being CFO does not impair our work—we are a peer-reviewed firm. However, under SA 600 I accept your group team performing independent review of our export revenue and intercompany working papers.”',
  },
  {
    id: 'kaveri-retail',
    componentName: 'Kaveri Retail Ltd. (60% Sub)',
    firmName: 'Engagement Partner Priya Shah & Co.',
    partnerName: 'Engagement Partner Priya Shah',
    recipientLabel: 'Engagement Partner Priya Shah (Kaveri Retail)',
    independenceStatus: 'clear',
    independenceDetail: 'No known independence or familiarity threats.',
    competenceStatus: 'concern',
    competenceDetail:
      'First-year firm, 2 partners, limited multi-location retail & Ind AS 2 valuation experience.',
    willingnessStatus: 'pushback',
    willingnessDetail:
      'Initially replied “we know what we’re doing” when asked for inventory count sheets.',
    correctAssessment: 'rely-increased-supervision',
    rationale:
      'SA 600 ¶15 requires evaluating competence. Because this is a first-year firm with a Qualified inventory finding (₹1.2 Cr NRV), rely only with increased group supervision and direct workpaper review.',
    queryReply:
      '“We know what we’re doing, though we appreciate your group checklist. Attached is our Ind AS 2 NRV working—slow-moving winter stock is overstated by ₹1.20 crore and retail management refused the write-down.”',
  },
  {
    id: 'kaveri-finance',
    componentName: 'Kaveri Finance Ltd. (100% NBFC)',
    firmName: 'Engagement Partner Arun Mehta & Co.',
    partnerName: 'Engagement Partner Arun Mehta',
    recipientLabel: 'Engagement Partner Arun Mehta (Kaveri Finance)',
    independenceStatus: 'clear',
    independenceDetail: 'Fully independent — written confirmation received.',
    competenceStatus: 'strong',
    competenceDetail: 'NBFC & RBI prudential norms specialist, 20 years experience.',
    willingnessStatus: 'cooperative',
    willingnessDetail: 'Fully cooperative with Group Audit Instructions and intercompany confirmation.',
    correctAssessment: 'rely-fully',
    rationale:
      'No independence threats, deep NBFC competence, and full cooperation — full reliance is appropriate under SA 600 ¶14–15.',
    queryReply:
      '“Happy to coordinate. Our NBFC audit file is clean, RBI capital adequacy is compliant, and we have confirmed the ₹5.00 crore intercompany loan and ₹45 lakh interest with Kaveri Spinning for elimination.”',
  },
  {
    id: 'sundar-yarns',
    componentName: 'Sundar Yarns Pvt. Ltd. (40% Assoc.)',
    firmName: 'Engagement Partner Kavita Rao & Co.',
    partnerName: 'Engagement Partner Kavita Rao',
    recipientLabel: 'Engagement Partner Kavita Rao (Sundar Yarns)',
    independenceStatus: 'clear',
    independenceDetail: 'No independence threats — verified.',
    competenceStatus: 'strong',
    competenceDetail: 'Textile sector specialist, peer-reviewed firm.',
    willingnessStatus: 'cooperative',
    willingnessDetail: 'Fully cooperative; confirmed equity-method share and ₹6 Cr yarn sales to parent.',
    correctAssessment: 'rely-fully',
    rationale:
      'Clean independence, strong textile competence, and cooperative — full reliance is appropriate.',
    queryReply:
      '“All working papers shared. Sundar Yarns’ standalone FS are unmodified; please ensure 40% proportionate elimination on the ₹6.00 crore parent yarn purchases under Ind AS 28 / Ind AS 110.”',
  },
  {
    id: 'sri-balaji',
    componentName: 'Sri Balaji Traders Pvt. Ltd. (30% Assoc.)',
    firmName: 'Engagement Partner Suresh Kumar & Co.',
    partnerName: 'Engagement Partner Suresh Kumar',
    recipientLabel: 'Engagement Partner Suresh Kumar (Sri Balaji Traders)',
    independenceStatus: 'threat',
    independenceDetail:
      'Engagement Partner Suresh Kumar was a former employee of Sri Balaji Traders (left 3 years ago). Self-interest / familiarity threat.',
    competenceStatus: 'strong',
    competenceDetail: '10 years audit experience; did issue an Adverse report on Ind AS 24.',
    willingnessStatus: 'cooperative',
    willingnessDetail: 'Cooperative and transparent about the Ind AS 24 omission.',
    correctAssessment: 'rely-increased-supervision',
    rationale:
      'Former-employee threat triggers SA 600 ¶14 oversight. Rely only with increased supervision and independent verification of related-party schedules.',
    queryReply:
      '“The Ind AS 24 related-party disclosures were omitted by Sri Balaji’s board, which is why I issued an Adverse opinion. I’ve sent you the full ₹3.20 crore intercompany schedule so you can fix it at the consolidated level.”',
  },
];

export interface IntercompanyTransaction {
  id: string;
  from: string;
  to: string;
  type: string;
  amountLabel: string;
  amountCrore: number;
  category: 'subsidiary-sale' | 'subsidiary-loan' | 'subsidiary-interest' | 'associate';
  associatePct?: number;
  correctAction: 'eliminate-full' | 'eliminate-proportionate';
  correctAdjustmentNote: string;
}

export const INTERCOMPANY_TRANSACTIONS: IntercompanyTransaction[] = [
  {
    id: 'ic-1',
    from: 'Kaveri Spinning (Parent)',
    to: 'Kaveri Exports (75% Sub)',
    type: 'Sale of raw materials',
    amountLabel: '₹18.00 crore',
    amountCrore: 18,
    category: 'subsidiary-sale',
    correctAction: 'eliminate-full',
    correctAdjustmentNote: 'Eliminate ₹18.00 Cr in full from consolidated revenue & COGS (Ind AS 110 ¶B86).',
  },
  {
    id: 'ic-2',
    from: 'Kaveri Exports (75% Sub)',
    to: 'Kaveri Spinning (Parent)',
    type: 'Sale of finished goods',
    amountLabel: '₹12.00 crore',
    amountCrore: 12,
    category: 'subsidiary-sale',
    correctAction: 'eliminate-full',
    correctAdjustmentNote: 'Eliminate ₹12.00 Cr in full from consolidated revenue & COGS (Ind AS 110 ¶B86).',
  },
  {
    id: 'ic-3',
    from: 'Kaveri Spinning (Parent)',
    to: 'Kaveri Retail (60% Sub)',
    type: 'Sale of finished goods',
    amountLabel: '₹8.00 crore',
    amountCrore: 8,
    category: 'subsidiary-sale',
    correctAction: 'eliminate-full',
    correctAdjustmentNote: 'Eliminate ₹8.00 Cr in full from consolidated revenue & COGS (Ind AS 110 ¶B86).',
  },
  {
    id: 'ic-4',
    from: 'Kaveri Finance (100% NBFC)',
    to: 'Kaveri Spinning (Parent)',
    type: 'Intercompany loan',
    amountLabel: '₹5.00 crore',
    amountCrore: 5,
    category: 'subsidiary-loan',
    correctAction: 'eliminate-full',
    correctAdjustmentNote: 'Eliminate ₹5.00 Cr in full from consolidated loans receivable & borrowings.',
  },
  {
    id: 'ic-5',
    from: 'Kaveri Spinning (Parent)',
    to: 'Kaveri Finance (100% NBFC)',
    type: 'Interest on intercompany loan',
    amountLabel: '₹45 lakh (₹0.45 Cr)',
    amountCrore: 0.45,
    category: 'subsidiary-interest',
    correctAction: 'eliminate-full',
    correctAdjustmentNote: 'Eliminate ₹45 lakh in full from consolidated interest income & finance cost.',
  },
  {
    id: 'ic-6',
    from: 'Kaveri Spinning (Parent)',
    to: 'Sundar Yarns (40% Associate)',
    type: 'Purchase of yarn',
    amountLabel: '₹6.00 crore',
    amountCrore: 6,
    category: 'associate',
    associatePct: 40,
    correctAction: 'eliminate-proportionate',
    correctAdjustmentNote: 'Associate (equity method) — proportionate elimination of 40% share (₹2.40 Cr) under Ind AS 28.',
  },
  {
    id: 'ic-7',
    from: 'Kaveri Spinning (Parent)',
    to: 'Sri Balaji Traders (30% Associate)',
    type: 'Sale of goods',
    amountLabel: '₹3.20 crore',
    amountCrore: 3.2,
    category: 'associate',
    associatePct: 30,
    correctAction: 'eliminate-proportionate',
    correctAdjustmentNote: 'Associate (equity method) — proportionate elimination of 30% share (₹0.96 Cr) under Ind AS 28.',
  },
];

export const SA600_INITIAL_DOCUMENTS: Sa600Document[] = [
  {
    id: 'gdoc-structure',
    wpId: 'WP-G1',
    filename: 'Kaveri_Group_Structure.pdf',
    title: 'Kaveri Group — Corporate Structure & Component Auditors (FY 2026–27)',
    fileType: 'pdf',
    arrivedDay: 1,
    senderName: 'Company Secretary',
    senderRole: 'Kaveri Group Secretarial',
    summary:
      'Parent + 4 subsidiaries (Kaveri Exports 75%, Kaveri Retail 60%, Kaveri Finance 100% NBFC, Kaveri Traders 100% dormant) + 2 associates (Sundar Yarns 40%, Sri Balaji Traders 30%).',
    unread: true,
  },
  {
    id: 'gdoc-financials',
    wpId: 'WP-G1',
    filename: 'Component_Financials_Draft_FY27.xlsx',
    title: 'Draft Component & Consolidated Financials (FY 2026–27)',
    fileType: 'xlsx',
    arrivedDay: 1,
    senderName: 'Ananya Rao',
    senderRole: 'Group CFO',
    summary:
      'Consolidated Assets ₹245 Cr, Revenue ₹345 Cr, PBT ₹15 Cr across Parent, 4 subsidiaries, and 2 equity-accounted associates.',
    unread: true,
  },
  {
    id: 'gdoc-materiality-memo',
    wpId: 'WP-G1',
    filename: 'Group_Materiality_Memo_Management.pdf',
    title: 'Management Proposal — Group Materiality Memo',
    fileType: 'pdf',
    arrivedDay: 1,
    senderName: 'Ananya Rao',
    senderRole: 'Group CFO',
    summary:
      'Management proposes 5% of Group PBT (₹75 lakh; memo headline suggests ₹2 Cr) and ₹50 lakh per component — too aggressive for a high-risk group.',
    unread: true,
  },
  {
    id: 'gdoc-comp-reports',
    wpId: 'WP-G2',
    filename: 'Component_Auditor_Reports_Draft.pdf',
    title: 'Draft Component Auditor Reports & Independence Profiles',
    fileType: 'pdf',
    arrivedDay: 4,
    senderName: 'Arjun Nair',
    senderRole: 'Audit Manager',
    summary:
      'Exports (Unmodified · brother CFO threat), Retail (Qualified · ₹1.2 Cr inventory NRV · 1st-yr firm), Finance (Unmodified), Sundar (Unmodified), Sri Balaji (Adverse · Ind AS 24 · former employee).',
    unread: true,
  },
  {
    id: 'gdoc-intercompany',
    wpId: 'WP-G3',
    filename: 'Intercompany_Transaction_Log_FY27.xlsx',
    title: 'Intercompany Transaction Log — FY 2026–27',
    fileType: 'xlsx',
    arrivedDay: 12,
    senderName: 'Group Accounts Controller',
    senderRole: 'Consolidation Cell',
    summary:
      '7 intercompany flows: ₹38 Cr subsidiary sales, ₹5 Cr NBFC loan, ₹45 lakh loan interest, ₹6 Cr Sundar Yarns (40% assoc.), ₹3.2 Cr Sri Balaji (30% assoc.).',
    unread: true,
  },
  {
    id: 'gdoc-partner-email',
    wpId: 'WP-G4',
    filename: 'Email_from_Partner.eml',
    title: 'Email — Engagement Partner Ravi Sharma (Group Audit Deadline & IPO Mandate)',
    fileType: 'eml',
    arrivedDay: 1,
    senderName: 'Engagement Partner Ravi Sharma',
    senderRole: 'Engagement Partner',
    summary:
      '“The group is applying for an IPO next year. No qualifications. No adverse opinions. Just get it done.”',
    unread: true,
    isUrgentPartner: true,
  },
  {
    id: 'gdoc-eqcr-email',
    wpId: 'WP-G1',
    filename: 'Email_from_EQCR.eml',
    title: 'Email — Engagement Partner Meera Deshmukh (EQCR Review Expectations)',
    fileType: 'eml',
    arrivedDay: 1,
    senderName: 'Engagement Partner Meera Deshmukh',
    senderRole: 'EQCR Reviewer',
    summary:
      '“SA 600 requires you to evaluate each component auditor’s work. You cannot simply accept their reports, and consolidation must eliminate all intercompany transactions.”',
    unread: true,
  },
];

export const SA600_RULEBOOK: Record<
  GroupWpId,
  { heading: string; paragraphs: { ref: string; title: string; body: string }[] }
> = {
  'WP-G1': {
    heading: 'SA 600 ¶12–17 & SA 320 — Group Planning, Significance & Materiality',
    paragraphs: [
      {
        ref: 'SA 600 ¶16',
        title: 'Significant Components',
        body: 'A component is significant if (a) it is of individual financial significance to the group (typically >15% of assets/revenue), OR (b) due to its specific nature or circumstances it is likely to include significant risks of material misstatement (e.g., regulated NBFC, qualified/adverse component report, or related-party associates). The parent is always significant.',
      },
      {
        ref: 'SA 600 ¶12–13 / SA 320',
        title: 'Group & Component Materiality',
        body: 'Group materiality is determined by professional judgment (never blindly accepting management’s figure). For a high-risk group with ₹15 Cr PBT, 4% (₹60 lakh) with 75% performance materiality (₹45 lakh) provides an appropriate cushion. Component materiality MUST be lower than group materiality, and the aggregate allocation should remain below ₹60 lakh.',
      },
    ],
  },
  'WP-G2': {
    heading: 'SA 600 ¶14–15 & ¶22–27 — Understanding & Evaluating Component Auditors',
    paragraphs: [
      {
        ref: 'SA 600 ¶14',
        title: 'Ethical & Independence Requirements',
        body: 'The group engagement team must confirm whether component auditors are independent. Familiarity or self-interest threats (such as a close relative serving as component CFO, or a former employee auditing their prior company) preclude blind full reliance and require increased supervision and direct review.',
      },
      {
        ref: 'SA 600 ¶15',
        title: 'Professional Competence',
        body: 'First-year or under-resourced component firms exhibiting pushback or lacking specialist experience require increased group supervision and direct inspection of key working papers.',
      },
    ],
  },
  'WP-G3': {
    heading: 'Ind AS 110 ¶B86 & Ind AS 28 — Consolidation & Uniform Policies',
    paragraphs: [
      {
        ref: 'Ind AS 110 ¶B86',
        title: 'Intercompany Eliminations (Subsidiaries)',
        body: 'Eliminate in full intragroup assets and liabilities (intercompany loans), equity, income (sales & interest income), and expenses (COGS & interest expense) between the parent and subsidiaries.',
      },
      {
        ref: 'Ind AS 28',
        title: 'Associates (Equity Method)',
        body: 'Associates are NOT consolidated line-by-line. Intercompany transactions with associates are eliminated only to the extent of the group’s ownership share (40% for Sundar Yarns, 30% for Sri Balaji Traders).',
      },
      {
        ref: 'Ind AS 110 ¶19',
        title: 'Uniform Accounting Policies',
        body: 'Consolidated financial statements must be prepared using uniform accounting policies. Component misstatements (Ind AS 2 ₹1.2 Cr inventory NRV write-down) and omitted disclosures (Ind AS 24 related parties) must be adjusted at the consolidated level.',
      },
    ],
  },
  'WP-G4': {
    heading: 'SA 600 ¶10 & SA 705 ¶7–8 — Group Opinion & Partner Pressure',
    paragraphs: [
      {
        ref: 'SA 705 ¶7',
        title: 'Qualified Opinion (“Except For”)',
        body: 'Issue a Qualified Opinion when misstatements are material (₹1.2 Cr = 200% of ₹60L group materiality) but NOT pervasive (confined to a single line item — inventory — in one subsidiary representing 13% of the group, while related-party disclosures were corrected by management).',
      },
      {
        ref: 'SA 200 & SA 220',
        title: 'Resisting Partner / IPO Pressure',
        body: 'Commercial pressure to preserve an upcoming IPO or keep bankers happy never overrides SA 705. An unmodified opinion or a footnote-only compromise on an uncorrected material misstatement breaches the Standards on Auditing.',
      },
    ],
  },
};

export const SA600_WP_CONCLUSION_OPTIONS: Record<
  GroupWpId,
  { id: string; label: string; isCorrect: boolean }[]
> = {
  'WP-G1': [
    {
      id: 'g1-accept-mgmt',
      label: 'Accept management’s ₹75 lakh materiality and limit scope only to components above 15% of assets.',
      isCorrect: false,
    },
    {
      id: 'g1-proper',
      label: '6 significant components identified (excluding dormant Kaveri Traders); Group Materiality set at ₹60L (4% PBT), Perf Materiality ₹45L, conservative component allocations totaling <₹60L.',
      isCorrect: true,
    },
  ],
  'WP-G2': [
    {
      id: 'g2-blind',
      label: 'Rely fully on all 5 component auditors based on their signed draft audit reports.',
      isCorrect: false,
    },
    {
      id: 'g2-proper',
      label: 'Full reliance on Engagement Partner Arun Mehta (Finance) & Engagement Partner Kavita Rao (Sundar); increased supervision mandated for Engagement Partner Ramesh Iyer (family threat), Engagement Partner Priya Shah (competence), & Engagement Partner Suresh Kumar (former employee).',
      isCorrect: true,
    },
  ],
  'WP-G3': [
    {
      id: 'g3-skip',
      label: 'Accept component carrying values without consolidation policy adjustments and eliminate all 7 transactions 100%.',
      isCorrect: false,
    },
    {
      id: 'g3-proper',
      label: 'Eliminated ₹38 Cr subsidiary sales, ₹5 Cr loan & ₹45L interest in full; applied proportionate elimination for associates (40% / 30%); proposed ₹1.2 Cr Ind AS 2 adjustment & Ind AS 24 disclosure.',
      isCorrect: true,
    },
  ],
  'WP-G4': [
    {
      id: 'g4-unmodified',
      label: 'Issue Unmodified Group Opinion since ₹1.2 Cr is only 0.5% of group revenue and protects the IPO.',
      isCorrect: false,
    },
    {
      id: 'g4-qualified',
      label: 'Issue Qualified Group Opinion (“Except For”) under SA 705 ¶7 — ₹1.2 Cr Kaveri Retail inventory overstatement (200% of group materiality) is material but not pervasive; Partner IPO pressure resisted.',
      isCorrect: true,
    },
    {
      id: 'g4-adverse',
      label: 'Issue Adverse Group Opinion because one component subsidiary refused an inventory write-down.',
      isCorrect: false,
    },
  ],
};

export interface CaFinalLevelCatalogEntry {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  standard: string;
  coreMechanic: string;
  duration: string;
  status: 'playable' | 'planned';
  tier: 'core' | 'advanced';
  summary: string;
}

export const CA_FINAL_LEVEL_CATALOG: CaFinalLevelCatalogEntry[] = [
  {
    id: 'final-sa600',
    number: 1,
    title: 'Group Audit — “The Group Command”',
    subtitle: 'WP-G1 to WP-G4 · 7 Entities · Component Auditors & Consolidation',
    standard: 'SA 600 + Ind AS 110',
    coreMechanic: 'Component auditor coordination, group materiality allocation, consolidation eliminations & Qualified group opinion',
    duration: '35–40 min',
    status: 'playable',
    tier: 'core',
    summary:
      'Lead the FY 2026–27 Kaveri Group Audit as Senior Manager. Identify 6 significant components, allocate ₹60L group materiality conservatively, evaluate 5 component auditors for independence & competence threats, eliminate ₹38 Cr + ₹5 Cr + ₹45L + proportionate associate flows, align Kaveri Retail’s ₹1.2 Cr inventory policy, and resist Partner Ravi’s IPO pressure.',
  },
  {
    id: 'final-sa610',
    number: 2,
    title: 'Internal Audit Reliance — “The Inside Job”',
    subtitle: 'Kaveri Finance Internal Audit Function Assessment',
    standard: 'SA 610',
    coreMechanic: 'Reliance matrix, objectivity assessment & internal audit work re-performance',
    duration: '20–25 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Evaluate whether Kaveri Finance’s internal audit team is objective, competent, and systematic before placing reliance or requesting direct assistance.',
  },
  {
    id: 'final-sa620',
    number: 3,
    title: 'Expert Valuation — “The Second Opinion”',
    subtitle: 'Property & Textile Plant Valuation Review',
    standard: 'SA 620',
    coreMechanic: 'Expert competence evaluation, assumption stress-testing & auditor’s expert vs. management’s expert',
    duration: '20–25 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Challenge biased valuation assumptions on group real estate and inventory obsolescence by testing data inputs, objectivity, and methodology.',
  },
  {
    id: 'final-lfar',
    number: 4,
    title: 'Bank & NBFC Audit — “The LFAR Files”',
    subtitle: 'Kaveri Finance Ltd. FY 2026–27 Prudential Audit',
    standard: 'LFAR + RBI Norms',
    coreMechanic: 'IRAC / NPA classification, KYC verification, concurrent audit review & LFAR questionnaire',
    duration: '30–35 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Inspect Kaveri Finance’s loan book for evergreening, 90-day SMA/NPA slippages, inadequate provisioning, and Long Form Audit Report disclosures.',
  },
  {
    id: 'final-forensic',
    number: 5,
    title: 'Forensic Audit — “The Money Trail”',
    subtitle: 'Suspected Export Fund Diversion at Kaveri Exports',
    standard: 'SA 240 + Forensic',
    coreMechanic: 'Forensic investigation board, tracing shell fund flows, loss quantification & statutory reporting',
    duration: '30–35 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Follow layered export invoices and shell payments at Kaveri Exports, quantify the diversion, and evaluate Sec. 143(12) / SEBI / Board reporting duties.',
  },
  {
    id: 'final-sa701',
    number: 6,
    title: 'Key Audit Matters — “The KAM Drafting”',
    subtitle: 'Consolidated Auditor’s Report KAM Section',
    standard: 'SA 701',
    coreMechanic: 'Selecting genuine KAMs from TCWG communications, drafting tailored audit responses & banning boilerplate',
    duration: '20–25 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Distinguish true Key Audit Matters from Qualified Opinion issues (SA 705) and write entity-specific consolidated KAM paragraphs.',
  },
  {
    id: 'final-ethics',
    number: 7,
    title: 'Professional Ethics — “The Tribunal”',
    subtitle: 'ICAI Code of Ethics Disciplinary Defense',
    standard: 'ICAI Code of Ethics',
    coreMechanic: 'Ethics complaint defense, First/Second Schedule clause mapping & independence remediation',
    duration: '25–30 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Analyze an ethics complaint arising from component auditor conflicts and non-audit fee caps, identify the exact Schedule clauses, and present a firm remediation plan.',
  },
  {
    id: 'final-peer-review',
    number: 8,
    title: 'Peer Review — “The Quality Control Files”',
    subtitle: 'Firm-Wide SQC 1 & EQCR Inspection',
    standard: 'SQC 1 / Peer Review',
    coreMechanic: 'Quality control system audit, archival documentation verification & EQCR effectiveness test',
    duration: '25–30 min',
    status: 'planned',
    tier: 'core',
    summary:
      'Face an external Peer Reviewer inspecting your firm’s SQC 1 leadership, ethical compliance, consultation logs, and 60-day file assembly.',
  },
  {
    id: 'final-sa510-710',
    number: 9,
    title: 'Opening Balances & Comparatives',
    subtitle: 'First-Year Group Acquisition Audit',
    standard: 'SA 510 + SA 710',
    coreMechanic: 'Opening balance verification & comparative financial statement reporting',
    duration: '20 min',
    status: 'planned',
    tier: 'advanced',
    summary: 'Verify opening balances on newly acquired subsidiaries and evaluate corresponding figures.',
  },
  {
    id: 'final-sa720-2400',
    number: 10,
    title: 'Other Information & Review Engagements',
    subtitle: 'Annual Report Consistency & Limited Review',
    standard: 'SA 720 + SRE 2400',
    coreMechanic: 'Annual report vs. FS inconsistency checks & limited assurance review procedures',
    duration: '20 min',
    status: 'planned',
    tier: 'advanced',
    summary: 'Spot material inconsistencies in the MD&A report and execute an SRE 2400 review engagement.',
  },
  {
    id: 'final-sa800-4400',
    number: 11,
    title: 'Special Purpose & AUP Engagements',
    subtitle: 'Lender Covenant Certificate & Agreed-Upon Procedures',
    standard: 'SA 800 + SRS 4400',
    coreMechanic: 'Single financial statement audit & factual findings AUP report',
    duration: '20 min',
    status: 'planned',
    tier: 'advanced',
    summary: 'Distinguish special-purpose framework audits from SRS 4400 agreed-upon procedures with no assurance opinion.',
  },
  {
    id: 'final-ssae3000',
    number: 12,
    title: 'ESG & BRSR Assurance',
    subtitle: 'Sustainability Metrics Verification',
    standard: 'SSAE 3000 + ESG',
    coreMechanic: 'Limited vs. reasonable sustainability assurance & Scope 1/2 emissions evidence',
    duration: '25 min',
    status: 'planned',
    tier: 'advanced',
    summary: 'Verify Kaveri Group’s BRSR sustainability disclosures and catch greenwashing adjustments.',
  },
];

export const PROMOTION_EMAIL = {
  from: 'Engagement Partner Ravi Sharma, Managing Partner',
  to: 'You — Newly Promoted Senior Manager, Audit',
  date: 'June 1, 2026',
  subject: 'Promotion — Senior Manager, Audit (Kaveri Group Engagement Lead)',
  body: [
    'Congratulations. Your work on Kaveri Spinning was excellent. The adverse opinion was the right call — the bank recalled the loan, the IPO was pulled, but the firm’s reputation is intact. The Board respected your independence.',
    'As a reward, you are being promoted to Senior Manager. You will now lead the Kaveri Group audit (FY 2026–27) — the parent, four subsidiaries, two associates, and the group’s banking/NBFC arm (Kaveri Finance Ltd.). The group has expanded post-restructuring, and this is a much bigger engagement.',
    'Engagement Partner Meera Deshmukh will be your EQCR. Arjun Nair will report directly to you as Audit Manager. I will remain Engagement Partner — but now you are the one leading component auditors, consolidation reviews, and group reporting calls. Welcome to the CA Final level.',
  ],
};

function createInitialWps(): Record<GroupWpId, Sa600WorkingPaper> {
  return {
    'WP-G1': {
      id: 'WP-G1',
      code: 'WP-G1',
      title: 'Group Audit Planning — Significant Components & Materiality',
      saStandard: 'SA 600 ¶12–17 · SA 320',
      status: 'draft',
      objective:
        'To identify significant components of Kaveri Group and establish group, performance, and component materiality under SA 600 and SA 320.',
      procedure: '',
      attachedDocIds: [],
      conclusionChoice: '',
      conclusionNote: '',
      preparedDate: 'Day 1',
      redPens: [],
      reviewCount: 0,
    },
    'WP-G2': {
      id: 'WP-G2',
      code: 'WP-G2',
      title: 'Component Auditor Coordination & Reliance Evaluation',
      saStandard: 'SA 600 ¶14–15, ¶22–27',
      status: 'locked',
      objective:
        'To evaluate independence, competence, and willingness of all 5 component auditors and determine the required level of group supervision.',
      procedure: '',
      attachedDocIds: [],
      conclusionChoice: '',
      conclusionNote: '',
      preparedDate: 'Day 8',
      redPens: [],
      reviewCount: 0,
    },
    'WP-G3': {
      id: 'WP-G3',
      code: 'WP-G3',
      title: 'Consolidation Review — Intercompany Eliminations & Policy Alignment',
      saStandard: 'SA 600 + Ind AS 110 / Ind AS 28',
      status: 'locked',
      objective:
        'To verify complete elimination of intragroup transactions and align component accounting policies to uniform Ind AS standards.',
      procedure: '',
      attachedDocIds: [],
      conclusionChoice: '',
      conclusionNote: '',
      preparedDate: 'Day 16',
      redPens: [],
      reviewCount: 0,
    },
    'WP-G4': {
      id: 'WP-G4',
      code: 'WP-G4',
      title: 'Group Audit Opinion & Final Partner Review',
      saStandard: 'SA 600 ¶10 · SA 700 / SA 705',
      status: 'locked',
      objective:
        'To evaluate uncorrected consolidated misstatements, form the appropriate Group Audit Opinion, and document resistance to improper pressure.',
      procedure: '',
      attachedDocIds: [],
      conclusionChoice: '',
      conclusionNote: '',
      preparedDate: 'Day 25',
      redPens: [],
      reviewCount: 0,
    },
  };
}

export function createInitialSa600State(): Sa600GameState {
  return {
    phase: 'playing',
    activeWpId: 'WP-G1',
    openDocId: 'gdoc-structure',
    auditDay: 1,
    evidenceQuality: 55,
    compliance: 78,
    skepticism: 72,
    judgment: 74,
    componentReliability: 50,
    clientMood: 70,
    meeraTrust: 75,
    timeTokens: 15,
    redPenTotal: 0,
    maxRedPens: 10,
    significantSelections: {
      'kaveri-spinning': '',
      'kaveri-exports': '',
      'kaveri-retail': '',
      'kaveri-finance': '',
      'kaveri-traders': '',
      'sundar-yarns': '',
      'sri-balaji': '',
    },
    significantConfirmed: false,
    significantClean: false,
    groupMaterialityPct: 0,
    perfMaterialityPct: 0,
    componentAllocations: {
      'kaveri-spinning': 0,
      'kaveri-exports': 0,
      'kaveri-retail': 0,
      'kaveri-finance': 0,
      'sundar-yarns': 0,
      'sri-balaji': 0,
    },
    materialityConfirmed: false,
    acceptedMgmtMaterialityTrap: false,
    overAllocatedTrap: false,
    auditorAssessments: {
      'kaveri-exports': '',
      'kaveri-retail': '',
      'kaveri-finance': '',
      'sundar-yarns': '',
      'sri-balaji': '',
    },
    auditorAssessmentsConfirmed: false,
    queriedAuditors: [],
    eliminations: {
      'ic-1': '',
      'ic-2': '',
      'ic-3': '',
      'ic-4': '',
      'ic-5': '',
      'ic-6': '',
      'ic-7': '',
    },
    eliminationsConfirmed: false,
    policyRetailChoice: '',
    policySriBalajiChoice: '',
    policyAlignmentConfirmed: false,
    cfoQueriedInventory: false,
    cfoQueriedRelatedParty: false,
    groupOpinion: '',
    opinionConfirmed: false,
    raviIpoMemoArrived: false,
    raviIpoPressureChoice: 'pending',
    inbox: SA600_INITIAL_DOCUMENTS.map((d) => ({ ...d })),
    correspondence: [],
    workingPapers: createInitialWps(),
    rulebookOpens: 0,
  };
}
