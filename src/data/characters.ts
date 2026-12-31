import { AuditCharacter, CharacterId } from '../types/audit';

export const AUDIT_CHARACTERS: Record<CharacterId, AuditCharacter> = {
  'meera-eqcr': {
    id: 'meera-eqcr',
    name: 'Engagement Partner Meera Deshmukh',
    title: 'Engagement Quality Control Reviewer (EQCR)',
    group: 'firm',
    location: 'Mumbai Head Office',
    initials: 'MD',
    signatureTrait: 'Principled · Sharp-Eyed · Zero Tolerance for Shortcuts',
    sa200Role: 'Reviews every working paper, enforces Consistency, and signs off your Auditor’s Compass.',
    bio: 'With 22 years in statutory assurance and NFRA/Peer Review panels, Meera reads working papers backwards—starting with your Judgment Journal and evidence trail. She never penalizes taking extra time to corroborate, but she catches every inconsistency.',
    openingLine:
      '“Every client will give you a plausible reason to relax just this once. Lock your 4-Question Reflex first—your working paper must stand up in a peer review three years from now.”',
  },
  'ravi-partner': {
    id: 'ravi-partner',
    name: 'Engagement Partner Ravi Sharma',
    title: 'Senior Audit Engagement Partner',
    group: 'firm',
    location: 'Delhi NCR & Mumbai Practice',
    initials: 'RS',
    signatureTrait: 'Deadline-Driven · Client-Facing · Commercial Pressure',
    sa200Role: 'Tests whether you hold firm on SA 200 compliance when internal hierarchy and filing clocks collide.',
    bio: 'Ravi manages 14 statutory audit deadlines simultaneously. He respects strong technical auditors, but when board meetings loom in peak season (Day 19–45), he frequently pushes the team to “be pragmatic” and cut procedures.',
    openingLine:
      '“We have 15 sign-offs in 45 days. Be thorough, yes—but don’t miss a single board filing window unless you can prove an SA genuinely demands it.”',
  },
  'arjun-manager': {
    id: 'arjun-manager',
    name: 'Arjun Nair',
    title: 'Audit Manager (Fieldwork Lead)',
    group: 'firm',
    location: 'On-Site Across Client Locations',
    initials: 'AN',
    signatureTrait: 'Pragmatic · Exhausted in Peak Season · Grounded',
    sa200Role: 'Delivers on-site fieldwork context, surfaces genuine constraints (like the Vadodara fire), and mirrors team fatigue.',
    bio: 'Arjun runs the audit room on the ground—chasing bank confirmations, tracking factory godowns, and keeping articles awake past 11 PM. He gives you the unfiltered context behind every management statement.',
    openingLine:
      '“I’ve pulled the ledgers and lined up the client meetings. Watch the tone after Day 16—once everyone is running on four hours of sleep, shortcuts start sounding reasonable.”',
  },
  'promoter-md': {
    id: 'promoter-md',
    name: 'Anil Khanna & Promoter Management',
    title: 'Managing Directors & Family Promoters',
    group: 'client',
    location: 'Coimbatore · Hosur · Surat · Pune · Indore',
    initials: 'AK',
    signatureTrait: 'Warm · Relationship-Led · Informal Norms',
    sa200Role: 'Challenges Skepticism, Small-Entity Compliance, and Substance-over-Form via familiarity and trust.',
    bio: 'Led on Day 1 by Anil Khanna (Managing Director, Kaveri Spinning & Weaves), promoter-driven clients rely on decades of personal trust, signed staff certificates, and “how business is done.” They rarely shout—they disarm your skepticism with hospitality.',
    openingLine:
      '“We’ve worked with chartered accountants for thirty years—let’s not drown practical business relationships in textbook paperwork.”',
  },
  'corporate-cfo': {
    id: 'corporate-cfo',
    name: 'Ananya Rao & C-Suite Leadership',
    title: 'Fintech Founders, CFOs & Risk Officers',
    group: 'client',
    location: 'Bengaluru · Chennai · Mumbai · Hyderabad · Gurugram',
    initials: 'AR',
    signatureTrait: 'Articulate · Credentialed · Model-Driven',
    sa200Role: 'Tests Skepticism against authority bias and pushes Professional Judgment on ECL models, provisions, and valuations.',
    bio: 'Representing India’s fast-growth CFOs, Founders, and Chief Risk Officers, this cohort leans on elite credentials, proprietary valuation models, and investor deadlines—daring junior and senior auditors alike to challenge their numbers.',
    openingLine:
      '“Our finance leadership built these models directly against Ind AS. Challenging our assumptions without clear rationale will only stall our funding timeline.”',
  },
  'board-chair': {
    id: 'board-chair',
    name: 'Harshvardhan Mehta & Board Governance',
    title: 'Audit Committee Chairs & Group Chairmen',
    group: 'client',
    location: 'Navi Mumbai · Kolkata · Mumbai',
    initials: 'HM',
    signatureTrait: 'Commanding · Zero-Error Expectations · Boardroom Pressure',
    sa200Role: 'Confronts you on Reasonable vs. Absolute Assurance, sampling scope, collusive fraud, and the Day 45 100% Accuracy Certificate.',
    bio: 'Board elders and Audit Committee Chairs hold statutory auditors to fierce accountability. When fraud surfaces or lenders demand certainty before an AGM, they test whether you can calmly defend SA 200’s reasonable assurance boundary.',
    openingLine:
      '“Shareholders and banks read your signature as certainty. Explain to this Board why your audit does not guarantee every single rupee.”',
  },
};

export const FIRM_TEAM_IDS: CharacterId[] = [
  'meera-eqcr',
  'ravi-partner',
  'arjun-manager',
];

export const CLIENT_ARCHETYPE_IDS: CharacterId[] = [
  'promoter-md',
  'corporate-cfo',
  'board-chair',
];
