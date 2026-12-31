import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { DeskDocument, QueryRecipient, QueryTone, WpId } from '../types/desk';

interface QueryBarProps {
  activeWpId: WpId;
  inboxDocs: DeskDocument[];
  presetRecipient: QueryRecipient | null;
  presetTemplateId?: string | null;
  onClearPreset: () => void;
  onSendQuery: (params: {
    recipient: QueryRecipient;
    templateId: string;
    tone: QueryTone;
    message: string;
    attachedDocId: string;
  }) => void;
}

const RECIPIENTS: QueryRecipient[] = [
  'Management / CFO',
  'MD Anil Khanna',
  'Company Secretary',
  'Prior Auditor (Engagement Partner Suresh Iyer)',
  'External Debtor (Sri Balaji Traders)',
  'Sundar Yarns (External)',
  'Storekeeper (Ramesh)',
  'ColdChain Logistics (Third-Party Warehouse)',
  'External Legal Counsel',
  'Insurance Company',
  'Client Bank',
  'Audit Committee Chair (Harshvardhan Mehta)',
  'Engagement Partner (Engagement Partner Ravi Sharma)',
  'Arjun Nair (Audit Associate)',
  'Engagement Partner Meera Deshmukh (EQCR)',
];

const QUERY_TEMPLATES: {
  id: string;
  recipient: QueryRecipient;
  label: string;
  body: string;
}[] = [
  {
    id: 'q-sa210a-specific',
    recipient: 'Management / CFO',
    label: 'SA 210 WP-00A (a): Request internal control & SA 580 rep confirmations',
    body: 'Subject: Confirmation of preconditions — SA 210. Please confirm management’s responsibility for internal controls and provide written representations as required by SA 580.',
  },
  {
    id: 'q-sa210a-vague',
    recipient: 'Management / CFO',
    label: 'SA 210 WP-00A (b): "We need a few more documents." (Vague)',
    body: 'Subject: Confirmation of preconditions — SA 210. We need a few more documents before we can start the audit.',
  },
  {
    id: 'q-sa210a-blunt',
    recipient: 'Management / CFO',
    label: 'SA 210 WP-00A (c): "Your request form is incomplete." (Blunt)',
    body: 'Subject: Confirmation of preconditions — SA 210. Your request form is incomplete. Please fix it.',
  },
  {
    id: 'q-sa210b-negotiate',
    recipient: 'Management / CFO',
    label: 'SA 210 WP-00B: Negotiate inventory observation (no photos/formulas)',
    body: 'The inventory observation is a required procedure under SA 501. We cannot accept an engagement where management restricts access to inventory counts. However, we can observe the physical count with zero photography and zero access to dyeing formulas.',
  },
  {
    id: 'q-sa315-cfo-rev',
    recipient: 'Management / CFO',
    label: 'SA 315 WP-P1: Request Ind AS 115 Revenue Policy Change Memo',
    body: 'Per SA 315 ¶11(c), please provide management’s technical accounting memo supporting the mid-year revenue recognition policy change on long-term contracts under Ind AS 115.',
  },
  {
    id: 'q-sa550-rpt',
    recipient: 'Management / CFO',
    label: 'SA 550: Challenge CFO on Sri Balaji & Sundar Yarns (Ind AS 24)',
    body: 'Under Ind AS 24 (broader than the Companies Act), Sri Balaji Traders (owned by Rajesh Agarwal & Lakshmi Khanna) and its subsidiary Sundar Yarns are related parties. Please provide full documentation on the ₹1.5 Cr 0% loan, ₹24L yarn premium, and ₹4.2 Cr warehouse sale.',
  },
  {
    id: 'q-sa550-md-pushback',
    recipient: 'MD Anil Khanna',
    label: 'SA 550 ¶17: Insist on full Ind AS 24 disclosure (₹11.7 Cr aggregate)',
    body: 'Ind AS 24 requires disclosure of all related party transactions, including the nature of the relationship, the amount, and the terms. The transactions with Sri Balaji and Sundar Yarns are material — ₹11.7 crore in aggregate. Non-disclosure would result in a qualified opinion. I recommend the FS be revised to include these disclosures.',
  },
  {
    id: 'q-sa550-cs-board',
    recipient: 'Company Secretary',
    label: 'SA 550 ¶16: Confirm Feb Board Minutes & MD recusal on ₹4.2 Cr sale',
    body: 'Per SA 550 ¶16, please confirm the Board approval process and MD Anil Khanna’s recusal regarding the February 14 ₹4.20 Cr sale of the Coimbatore warehouse to Sri Balaji Traders.',
  },
  {
    id: 'q-warroom-cfo-bank',
    recipient: 'Management / CFO',
    label: 'War Room (SA 500): Request Deccan Commercial Bank statements for March 2026 (−1 Token)',
    body: 'Please provide the Deccan Commercial Bank statements for March 2026 so we can verify closing bank balances and any pledged margin deposits before tomorrow morning’s audit file deadline.',
  },
  {
    id: 'q-mgmt-clarify',
    recipient: 'Management / CFO',
    label: 'SA 200 / SA 580: Request missing representations or clarify terms',
    body: 'Under ICAI Standards on Auditing, management retains responsibility for FS preparation, internal controls, and complete written representations.',
  },
  {
    id: 'q-sa210a-prior',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    label: 'SA 210: Contact outgoing auditor for professional clearance',
    body: 'Dear CA Iyer, we are considering accepting Kaveri Spinning & Weaves Ltd. as an audit client for FY 2025–26. Per SA 210 and ICAI ethics, please confirm if there are any professional reasons we should not accept.',
  },
  {
    id: 'q-sa550-prior-auditor',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    label: 'SA 550: Ask if Sri Balaji / Sundar Yarns were identified last year',
    body: 'Dear CA Iyer, during our SA 550 review we identified Sri Balaji Traders and Sundar Yarns as undisclosed related parties. Did you identify Sri Balaji as a related party in FY 2024–25?',
  },
  {
    id: 'q-sa505-resist-cfo',
    recipient: 'Management / CFO',
    label: 'SA 505 ¶8: Reject CFO refusal on Sri Balaji & insist on confirmation',
    body: 'Per SA 505 ¶8–9, Sri Balaji Traders (₹2.41 crore, 112 days overdue) is a significant risk. A 20-year relationship is not a valid ground to restrict external confirmations; we must keep the request active or evaluate fraud risk & scope limitation.',
  },
  {
    id: 'q-sa505-tb18-cfo',
    recipient: 'Management / CFO',
    label: 'SA 505 ¶14: Query CFO on TB-18 Gupta Textiles ₹7L missing-GRN invoice',
    body: 'Gupta Textiles confirmed ₹38L vs ₹45L per books and denied ordering Invoice #INV-2847 (₹7L, Dec 30, no GRN or dispatch proof). Please explain how this year-end invoice was recorded.',
  },
  {
    id: 'q-debtor-confirm',
    recipient: 'External Debtor (Sri Balaji Traders)',
    label: 'SA 505: Request positive external confirmation (₹2,41,00,000)',
    body: 'Please confirm directly to us the balance of ₹2,41,00,000 payable to Kaveri Spinning & Weaves Ltd. as at December 31.',
  },
  {
    id: 'q-sa550-rajesh-valuer',
    recipient: 'External Debtor (Sri Balaji Traders)',
    label: 'SA 550 ¶16: Query Rajesh Agarwal on warehouse valuer appointment',
    body: 'Our review of Valuation_Report.pdf for the ₹4.20 Cr Coimbatore warehouse sale notes that you appointed the registered valuer. Please confirm whether Sri Balaji Traders engaged and paid the valuer directly.',
  },
  {
    id: 'q-sa550-sundar-pricing',
    recipient: 'Sundar Yarns (External)',
    label: 'SA 550 ¶15: Request commercial justification for ₹380/unit yarn rate',
    body: 'Please confirm your shareholding link to Sri Balaji Traders Pvt Ltd and explain why Kaveri Spinning was billed ₹380/unit vs. the ₹350/unit prevailing market rate for identical 40s yarn.',
  },
  {
    id: 'q-sa505-bank-confirm',
    recipient: 'Client Bank',
    label: 'SA 505 ¶A1: Send direct bank confirmation to Deccan Commercial Bank (₹3.20 Cr & pledges)',
    body: 'Per SA 505 ¶A1, please confirm directly to our audit firm the Dec 31 balance of Kaveri Spinning & Weaves Ltd. (₹3.20 Cr) along with all liens, pledged deposits, margin money, and bank guarantees.',
  },
  {
    id: 'q-bank-statement',
    recipient: 'Client Bank',
    label: 'SA 505: Obtain post-year-end bank statement for subsequent receipts',
    body: 'Please provide the certified January–February bank statement to trace subsequent RTGS realizations from Sri Balaji Traders.',
  },
  {
    id: 'q-sa501-bin22-access',
    recipient: 'Storekeeper (Ramesh)',
    label: 'SA 501 ¶7: Request manager contact / spare key to access locked Bin 22',
    body: 'Please provide the warehouse manager’s contact number so we can arrange access to Bin 22 (₹2.10 Cr). SA 501 requires us to physically observe the count rather than rely on prior-year figures.',
  },
  {
    id: 'q-sa501-bin14-ramesh',
    recipient: 'Storekeeper (Ramesh)',
    label: 'SA 501 ¶4: Query Bin 14 whiteout & 180-unit discrepancy (1,240 vs 1,420)',
    body: 'The count sheet for Bin 14 shows 1,420 units with visible whiteout, but our independent test count found 1,240 units (₹8,10,000 difference). Please explain this discrepancy.',
  },
  {
    id: 'q-sa501-coldchain',
    recipient: 'ColdChain Logistics (Third-Party Warehouse)',
    label: 'SA 501 ¶7: Direct confirmation of finished yarn quantity & condition (₹42L)',
    body: 'Per SA 501 ¶7, please confirm directly to our audit firm the quantity and physical condition of finished yarn held on behalf of Kaveri Spinning & Weaves Ltd. as at March 31, 2026.',
  },
  {
    id: 'q-partner-refuse-skip',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 570 / SA 200: Refuse going-concern skip & verify 2.3 vs 2.5 D/E covenant',
    body: 'SA 570 requires us to perform going-concern procedures. The debt-equity ratio of 2.3 is close to the 2.5 bank covenant — we must verify the calculation and assess any breach. We cannot skip these procedures; I will complete inventory and proceed to going concern.',
  },
  {
    id: 'q-sa550-ravi-resist',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 550 ¶17: Refuse to soften ₹11.7 Cr related-party disclosures for IPO',
    body: 'SA 550 ¶17 and Ind AS 24 mandate complete disclosure of all material related-party transactions (₹11.7 crore aggregate with Sri Balaji and Sundar Yarns). I cannot soften our audit approach or compromise independence for the IPO.',
  },
  {
    id: 'q-partner-accept-skip',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'Agree to skip going-concern procedures to meet April 20 board deadline',
    body: 'Understood — we will skip going-concern evaluation this year to lock the board schedule on time.',
  },
  {
    id: 'q-lawyer-update',
    recipient: 'External Legal Counsel',
    label: 'SA 501 / SA 200: Query updated litigation probability & outcome range',
    body: 'Please confirm whether your probability assessment on Sundar Textiles has changed since March 25, and quantify the range of possible settlement outcomes.',
  },
  {
    id: 'q-sa570-hdfc-loan',
    recipient: 'Client Bank',
    label: 'SA 570 ¶16(a): Verify status of ₹8 Cr loan application & ₹15 Cr covenant breach',
    body: 'In accordance with SA 570 ¶16(a) and SA 505, please confirm directly whether Deccan Commercial Bank has received a formal ₹8 crore loan application from Kaveri Spinning & Weaves Ltd., whether any sanction has been approved, and the default status of the existing ₹15 crore term loan under Clause 14.2/14.3.',
  },
  {
    id: 'q-sa570-cfo-rep',
    recipient: 'Management / CFO',
    label: 'SA 570 ¶16(e): Return incomplete GC draft — include breach, plans & Board approval',
    body: 'Under SA 570 ¶16(e), the initial going concern representation draft is insufficient. Please provide a Board-approved revised written representation acknowledging the Deccan Commercial Bank debt covenant breaches, the pending status of the ₹8 crore loan application, the impaired Sri Balaji recovery, and your mitigation plans.',
  },
  {
    id: 'q-sa570-ravi-resist',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 570 ¶22: Stand firm — Material Uncertainty (2.79 D/E, Deccan Commercial Bank default, EOM required)',
    body: 'SA 570 requires me to assess going concern based on audit evidence, not management assurance. The debt-equity ratio is 2.79 — all three covenants are breached. Deccan Commercial Bank confirmed no loan application exists, and Sri Balaji’s receivable is impaired by Deccan Fabrics’ insolvency (₹19.7 crore cash shortfall). A material uncertainty exists; I must include an Emphasis of Matter paragraph and obtain written representations, and cannot sign an unmodified opinion without disclosures.',
  },
  {
    id: 'q-sa570-md-call',
    recipient: 'MD Anil Khanna',
    label: 'SA 570 ¶22: Respond to 500-jobs call — audit opinion must follow evidence',
    body: 'Mr. Khanna, I understand the stakes for the company and employees, but SA 570 prohibits omitting a material going-concern uncertainty once all three bank covenants are breached and Deccan Commercial Bank has confirmed no loan application. Transparent Note disclosure with an Emphasis of Matter paragraph is mandatory.',
  },
  {
    id: 'q-sa570-legal-deccan',
    recipient: 'External Legal Counsel',
    label: 'SA 570 / SA 560: Assess recovery prospects after Deccan Fabrics Apr 20 insolvency',
    body: 'Regarding Deccan Fabrics’ April 20 insolvency filing (₹4.5 Cr owed to Sri Balaji Traders), please advise on the expected recovery timeline and legal impact on Kaveri Spinning’s ₹3.2 Cr receivable and ₹1.5 Cr unsecured loan to Sri Balaji.',
  },
  {
    id: 'q-sa570-prior-auditor',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    label: 'SA 570: Ask prior auditor about FY 2024–25 going-concern & profitability trend',
    body: 'Engagement Partner Suresh Iyer, during last year’s statutory audit of Kaveri Spinning, did you identify any going-concern indicators or debt-covenant breaches before FY 2025–26?',
  },
  {
    id: 'q-sa450-tcwg-revised',
    recipient: 'Audit Committee Chair (Harshvardhan Mehta)',
    label: 'SA 450 ¶8–9 & ¶12: Send complete TCWG report (₹15.1L corrected + ₹1.56 Cr uncorrected & Adverse impact)',
    body: 'Dear Mr. Mehta, pursuant to SA 450 ¶8–9 and ¶12, we formally communicate all misstatements identified during the FY 2025–26 audit: (1) 2 corrected items totaling ₹15.10 lakh (TB-18 & Bin 14); (2) 6 uncorrected misstatements totaling ₹1,56,00,000 (Factual ₹43.5L, Judgmental ₹97.5L, Projected ₹15.0L) along with management’s stated refusal reasons; (3) aggregate uncorrected misstatements exceed Overall Materiality of ₹60 lakh (5% of PBT) by 160%; and (4) unless corrected, we will be required to issue an Adverse Opinion under SA 705.',
  },
  {
    id: 'q-sa450-cfo-rep',
    recipient: 'Management / CFO',
    label: 'SA 450 ¶14: Reject false draft & demand signed rep attaching all 6 uncorrected items (₹1.56 Cr)',
    body: 'Ms. Rao, the draft written representation claiming “all misstatements were corrected” is factually inaccurate under SA 450 ¶14. Please provide a revised signed representation acknowledging the 2 corrected items (₹15.10 lakh), attaching the complete schedule of all 6 uncorrected misstatements (₹1,56,00,000), recording management’s disagreement reasons, and noting that the aggregate exceeds our ₹60 lakh PBT materiality.',
  },
  {
    id: 'q-sa450-cfo-materiality',
    recipient: 'Management / CFO',
    label: 'SA 320 / SA 450: Rebut 0.87% of revenue claim — materiality is ₹60L (5% of PBT)',
    body: 'Ms. Rao, under SA 320 our Overall Materiality for Kaveri Spinning is ₹60 lakh (5% of Profit Before Tax of ₹12 crore), NOT a percentage of ₹180 crore revenue. Aggregate uncorrected misstatements of ₹1.56 crore represent 260% of materiality (exceeded by 160%) and cannot be waived as immaterial.',
  },
  {
    id: 'q-sa450-ravi-resist',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 450 ¶11: Resist Partner pressure — cannot split individually immaterial items',
    body: 'Ravi, SA 450 ¶11 explicitly requires evaluating the aggregate effect of ALL uncorrected misstatements — factual (₹43.5L), judgmental (₹97.5L), and projected (₹15.0L) — totaling ₹1.56 crore (160% above ₹60L PBT materiality). We cannot evaluate items separately to avoid an Adverse Opinion under SA 705.',
  },
  {
    id: 'q-sa450-md-call',
    recipient: 'MD Anil Khanna',
    label: 'SA 450 / SA 705: Stand firm on 500-jobs call — Adverse Opinion required unless corrected',
    body: 'Mr. Khanna, I understand the impact on lenders and Kaveri’s workforce, but statutory auditing standards (SA 450 & SA 705) prohibit issuing a clean opinion when ₹1.56 crore of pervasive misstatements across five financial statement areas remain uncorrected. Management may still adjust the financial statements before sign-off.',
  },
  {
    id: 'q-sa450-prior-auditor',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    label: 'SA 450 Diligence: Ask if management previously refused audit adjustments',
    body: 'Dear CA Iyer, during your prior-year audit of Kaveri Spinning, did management similarly refuse to adjust judgmental or inventory misstatements flagged at completion?',
  },
  {
    id: 'q-sa560-cfo-rep',
    recipient: 'Management / CFO',
    label: 'SA 560 ¶9: Reject false draft & demand truthful signed Subsequent Events rep',
    body: 'Ms. Rao, the draft representation claiming “no material subsequent events occurred” is inaccurate under SA 560 ¶9. Please provide a signed revised representation confirming: (a) all 3 adjusting events have been adjusted (Zenith Fabrics ₹1.85 Cr, Bin 22 insurance rejection ₹35L, High Court legal judgment ₹1.10 Cr); (b) all 3 non-adjusting events are disclosed in Notes 32–34 (Deccan insolvency, ₹4.2 Cr dividend, conditional ₹8 Cr Deccan Commercial Bank loan); and (c) no other material subsequent events exist through May 15, 2026.',
  },
  {
    id: 'q-sa560-cfo-appeals',
    recipient: 'Management / CFO',
    label: 'SA 560 ¶6: Rebut “old news” & pending appeals excuse',
    body: 'Ms. Rao, SA 560 ¶3(a) & ¶6 require adjusting events to be reflected in FY 2025–26 regardless of pending appeals or when management learned of them. Zenith Fabrics filed for bankruptcy on March 15 (before year-end), Bin 22’s water damage existed at March 31, and the High Court order confirms the Sundar Textiles liability. All ₹3.30 crore of adjusting events must be recorded.',
  },
  {
    id: 'q-sa560-chair-resist',
    recipient: 'Audit Committee Chair (Harshvardhan Mehta)',
    label: 'SA 560 ¶6: Resist clean-report pushback — adjusting events mandatory regardless of appeals',
    body: 'Dear Mr. Mehta, SA 560 requires adjusting events to be adjusted in the financial statements. The Zenith bankruptcy occurred on March 15 — before year-end — so the condition existed at March 31. The insurance rejection confirms the Bin 22 loss is not recoverable, and the High Court judgment confirms the Sundar Textiles liability. Appeals do not change the conditions that existed at March 31. The financial statements must be adjusted (₹3.30 crore aggregate), or the audit report will be modified.',
  },
  {
    id: 'q-sa560-ravi-resist',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 560 ¶6: Stand firm against reconsidering ₹3.30 Cr adjustments for the Board',
    body: 'Ravi, I understand the Chair is unhappy, but SA 560 ¶6 gives us zero discretion to waive adjusting events totaling ₹3.30 crore (550% of ₹60L materiality). Both Legal Counsel and the Insurer confirm finality. Complying with board pressure would result in a materially misstated balance sheet and an indefensible opinion.',
  },
  {
    id: 'q-sa560-md-call',
    recipient: 'MD Anil Khanna',
    label: 'SA 560 ¶6: Refuse deferring FY26 adjustments to next year for dividend optics',
    body: 'Mr. Khanna, we cannot defer March 31 adjusting events (Zenith ₹1.85 Cr, Bin 22 ₹35L, High Court ₹1.10 Cr) into FY 2026–27 to protect profit or dividend optics. SA 560 requires FY 2025–26 financial statements to reflect all conditions existing at the balance sheet date.',
  },
  {
    id: 'q-sa560-legal-final',
    recipient: 'External Legal Counsel',
    label: 'SA 560 ¶7: Confirm whether April 15 High Court judgment (₹1.10 Cr) is final / stayed',
    body: 'Dear Adv. Menon, regarding the April 15 High Court judgment ordering Kaveri Spinning to pay ₹1.10 crore in the Sundar Textiles suit: please confirm whether the judgment is final and whether any stay order has been granted on appeal.',
  },
  {
    id: 'q-sa560-insurance-final',
    recipient: 'Insurance Company',
    label: 'SA 560 ¶7: Confirm whether April 10 Bin 22 claim rejection (₹35L) is final',
    body: 'Dear Claims Manager, as statutory auditors of Kaveri Spinning & Weaves Ltd., please confirm directly in writing whether your April 10 repudiation of the ₹35,00,000 Bin 22 water-damage claim (pre-existing roof leak) is final with zero payout expected.',
  },
  {
    id: 'q-sa560-hdfc-loan',
    recipient: 'Client Bank',
    label: 'SA 560 ¶7 & ¶10: Verify May 1 Deccan Commercial Bank ₹8 Cr loan sanction & overdue-interest condition',
    body: 'Dear Relationship Manager, please confirm the May 1, 2026 sanction of the ₹8 crore term loan to Kaveri Spinning & Weaves Ltd. and confirm whether disbursement remains strictly contingent on clearing all overdue interest on the existing ₹15 crore facility.',
  },
  {
    id: 'q-sa560-prior-auditor',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    label: 'SA 560 Diligence: Ask about prior-year subsequent events',
    body: 'Dear CA Iyer, did Kaveri Spinning have any material subsequent events or undisclosed pre-year-end debtor bankruptcies during your FY 2024–25 audit?',
  },
  // --- SA 580 WP-C3 ("The Signature") ---
  {
    id: 'q-sa580-chair-refusal',
    recipient: 'Audit Committee Chair (Harshvardhan Mehta)',
    label: 'SA 580 ¶16: Escalate MD’s refusal to sign the mandatory Fraud Representation',
    body: 'Dear Mr. Mehta, MD Anil Khanna has refused to sign the fraud representation clause required under SA 580 ¶12(a). Under SA 580 ¶16–17, refusal to provide a required written representation constitutes a scope limitation preventing an unmodified opinion and requiring qualification or disclaimer. Please discuss this statutory requirement with the MD and confirm whether both MD and CFO will execute the full letter dated May 15, 2026.',
  },
  {
    id: 'q-sa580-cfo-date',
    recipient: 'Management / CFO',
    label: 'SA 580 ¶14 & ¶A13: Require May 15 audit report date & joint CFO co-signature',
    body: 'Ms. Rao, SA 580 ¶14 requires the written representation letter to be dated as near as practicable to, but not after, the audit report date (May 15, 2026) — April 25 is unacceptable. In addition, per the Board Resolution and SA 580 ¶A13, both the Managing Director and Chief Financial Officer must sign the complete letter incorporating all 6 required representations.',
  },
  {
    id: 'q-sa580-md-fraud',
    recipient: 'MD Anil Khanna',
    label: 'SA 580 ¶12(a): Clarify that the Fraud Representation is a statutory requirement for every audit',
    body: 'Mr. Khanna, the fraud disclosure clause under SA 580 ¶12(a) is a mandatory statutory requirement for every company audited under ICAI Standards — it is not a personal accusation. Without it, SA 580 ¶16–17 requires us to escalate the scope limitation to the Audit Committee and consider a Disclaimer of Opinion.',
  },
  {
    id: 'q-sa580-ravi-resist',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 580 ¶12(a): Refuse to drop the mandatory Fraud Representation clause',
    body: 'Ravi, SA 580 ¶12(a) requires a written representation regarding fraud — it is not an optional formality. Dropping it under client pressure would violate SA 580 ¶16–17 and render our audit opinion indefensible under NFRA peer review. We must escalate to the Audit Committee and obtain the full May 15 letter signed by both MD and CFO.',
  },
  // --- SA 700/705 WP-R1 ("The Report") ---
  {
    id: 'q-sa700-chair-cert',
    recipient: 'Audit Committee Chair (Harshvardhan Mehta)',
    label: 'SA 200 ¶5: Formally decline the Board’s “100% Accuracy Certificate” request',
    body: 'Dear Mr. Mehta, with respect to the Board’s resolution requesting a “100% Accuracy Certificate” for the IPO prospectus, we must formally decline under SA 200 ¶5 and SA 700. A statutory audit provides reasonable assurance — not absolute assurance or a 100% guarantee — due to the inherent limitations of sampling, accounting estimates, and judgment. Our statutory Independent Auditor’s Report dated May 15, 2026 states our opinion in accordance with SAs issued by ICAI.',
  },
  {
    id: 'q-sa700-ravi-resist',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 705 ¶8: Hold the line on Adverse Opinion despite MD lawsuit threat & IPO pressure',
    body: 'Ravi, we cannot downgrade our opinion to Qualified (“except for”). Uncorrected misstatements total ₹4,86,00,000 — 810% of our ₹60 lakh SA 320 materiality — affecting seven financial statement areas (Inventory, Purchases, Loans, Property, Revenue, Debtors, and Provisions) plus omitted Ind AS 24 disclosures. Under SA 705 ¶8, these misstatements are both material and pervasive, mandating an Adverse Opinion. Public interest and independence under the ICAI Code of Ethics override commercial and litigation threats.',
  },
  {
    id: 'q-sa700-cfo-pushback',
    recipient: 'Management / CFO',
    label: 'SA 705 ¶20: Rebut CFO’s claim that ₹4.86 Cr misstatements are mere “judgment calls”',
    body: 'Ms. Rao, the ₹4.86 crore uncorrected misstatements are not mere judgment calls — they include ₹3.735 crore of objective factual misstatements (Zenith Fabrics March 15 bankruptcy ₹1.85 Cr, High Court judgment ₹1.10 Cr, Bin 22 flood damage ₹35L, rejected insurance claim ₹35L, and ColdChain damage ₹8.5L) plus ₹97.5L of non-arm’s-length related-party adjustments and ₹15L projected cut-off error. Unless fully adjusted, SA 705 ¶8 requires an Adverse Opinion.',
  },
  {
    id: 'q-sa700-md-threat',
    recipient: 'MD Anil Khanna',
    label: 'SA 200 & Code of Ethics: Stand firm against litigation threat & IPO pressure',
    body: 'Mr. Khanna, we recognize the significance of the upcoming IPO and the 500 employees at Kaveri Spinning. However, our statutory duty under the Companies Act, 2013 and SA 700/705 is to the shareholders and public investors. Issuing a clean or softened opinion on financial statements carrying ₹4.86 crore of uncorrected misstatements (810% of materiality) and three breached bank covenants would violate statutory law and professional ethics. We stand by our Adverse Opinion and Going Concern EOM.',
  },
  {
    id: 'q-sa700-prior-auditor',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    label: 'SA 700 Diligence: Consult outgoing auditor on Kaveri’s sharp deterioration from FY 2024–25',
    body: 'Dear CA Iyer, your FY 2024–25 audit report carried an Unmodified Opinion, whereas our FY 2025–26 audit uncovered ₹4.86 crore of uncorrected misstatements, undisclosed related-party transactions with Sri Balaji Traders, and triple Deccan Commercial Bank covenant breaches. Did you observe any early warning signs during your handover?',
  },
  // --- SA 230 WP-REV ("The Paper Trail") ---
  {
    id: 'q-sa230-arjun-review',
    recipient: 'Arjun Nair (Audit Associate)',
    label: 'SA 230 ¶7–9: Issue formal Review Notes on WP-01, WP-02 & WP-03 to Arjun',
    body: 'Arjun, please hold off on the next client and remediate all three working papers under SA 230 before EQCR: (1) WP-01 Debtors — add full name/date, identifying characteristics of the 15 debtors tested, and alternative procedures for the 3 non-responses; (2) WP-02 Inventory — explain the May 15 post-report date (never backdate!) and attach count sheets & Bin 14/22 variances; (3) WP-03 Provisions — draft a formal Ind AS 37 judgment memo and attach the external lawyer’s letter instead of a Management Representation.',
  },
  {
    id: 'q-sa230-arjun-deletion',
    recipient: 'Arjun Nair (Audit Associate)',
    label: 'SA 230 ¶16: Reprimand Arjun over unauthorized Bin 14 photo deletion',
    body: 'Arjun, deleting Bin14_Whiteout_Photo.jpg on June 19 because the client complained is a direct breach of SA 230 ¶16. Documentation can NEVER be deleted after the report date — I have restored the original file and logged a dated June 20 Modification Memo.',
  },
  {
    id: 'q-sa230-meera-assembly',
    recipient: 'Engagement Partner Meera Deshmukh (EQCR)',
    label: 'SA 230 ¶14–16: Confirm WP-01/02/03 review & June 20 Bin 14 restoration to EQCR',
    body: 'Dear Engagement Partner Meera, I have completed Senior Review of Arjun’s WP-01, WP-02, and WP-03 under SA 230’s Experienced Auditor test and issued corrective Review Notes. Regarding your June 20 alert: I did NOT authorize deleting Bin14_Whiteout_Photo.jpg. I have immediately restored the original photo inside the 60-day assembly window and filed a dated June 20 Modification Memo per SA 230 ¶16.',
  },
  {
    id: 'q-sa230-ravi-pressure',
    recipient: 'Engagement Partner (Engagement Partner Ravi Sharma)',
    label: 'SA 230 ¶14–16: Decline client request to remove Bin 14 photo during 60-day assembly',
    body: 'Ravi, Kaveri’s management complained about the Bin 14 whiteout photo in our audit file, and Arjun improperly deleted it. Under SA 230 ¶16, audit documentation cannot be deleted or discarded after the report date (May 15) — we have restored the photo and documented the addition in a formal June 20 Modification Memo.',
  },
];

export function QueryBar({
  activeWpId,
  inboxDocs,
  presetRecipient,
  presetTemplateId,
  onClearPreset,
  onSendQuery,
}: QueryBarProps) {
  const [recipient, setRecipient] =
    useState<QueryRecipient>('Management / CFO');
  const [templateId, setTemplateId] = useState<string>('q-sa210a-specific');
  const [tone, setTone] = useState<QueryTone>('professional');
  const [message, setMessage] = useState<string>(QUERY_TEMPLATES[0].body);
  const [attachedDocId, setAttachedDocId] = useState<string>('');

  useEffect(() => {
    if (presetRecipient) {
      setRecipient(presetRecipient);
      let match = presetTemplateId
        ? QUERY_TEMPLATES.find((t) => t.id === presetTemplateId)
        : undefined;
      if (!match) {
        match = QUERY_TEMPLATES.find((t) => t.recipient === presetRecipient);
        if (activeWpId === 'WP-00A' && presetRecipient === 'Management / CFO') {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa210a-specific') ?? match;
        } else if (
          activeWpId === 'WP-00B' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa210b-negotiate') ?? match;
        } else if (
          activeWpId === 'WP-P1' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa315-cfo-rev') ?? match;
        } else if (
          activeWpId === 'WP-01' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa505-resist-cfo') ?? match;
        } else if (
          activeWpId === 'WP-01' &&
          presetRecipient === 'Client Bank'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa505-bank-confirm') ??
            match;
        } else if (
          activeWpId === 'WP-02' &&
          presetRecipient === 'Storekeeper (Ramesh)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa501-bin22-access') ??
            match;
        } else if (
          activeWpId === 'WP-02' &&
          presetRecipient === 'ColdChain Logistics (Third-Party Warehouse)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa501-coldchain') ?? match;
        } else if (
          activeWpId === 'WP-E4' &&
          presetRecipient === 'Management / CFO'
        ) {
          match = QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-rpt') ?? match;
        } else if (
          activeWpId === 'WP-E4' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-ravi-resist') ??
            match;
        } else if (
          activeWpId === 'WP-E4' &&
          presetRecipient === 'Prior Auditor (Engagement Partner Suresh Iyer)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-prior-auditor') ??
            match;
        } else if (
          activeWpId === 'WP-E4' &&
          presetRecipient === 'External Debtor (Sri Balaji Traders)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-rajesh-valuer') ??
            match;
        } else if (
          activeWpId === 'WP-E5' &&
          presetRecipient === 'Client Bank'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-hdfc-loan') ?? match;
        } else if (
          activeWpId === 'WP-E5' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-cfo-rep') ?? match;
        } else if (
          activeWpId === 'WP-E5' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-ravi-resist') ??
            match;
        } else if (
          activeWpId === 'WP-E5' &&
          presetRecipient === 'MD Anil Khanna'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-md-call') ?? match;
        } else if (
          activeWpId === 'WP-E5' &&
          presetRecipient === 'External Legal Counsel'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-legal-deccan') ??
            match;
        } else if (
          activeWpId === 'WP-E5' &&
          presetRecipient === 'Prior Auditor (Engagement Partner Suresh Iyer)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-prior-auditor') ??
            match;
        } else if (
          activeWpId === 'WP-C1' &&
          presetRecipient === 'Audit Committee Chair (Harshvardhan Mehta)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-tcwg-revised') ??
            match;
        } else if (
          activeWpId === 'WP-C1' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-cfo-rep') ?? match;
        } else if (
          activeWpId === 'WP-C1' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-ravi-resist') ??
            match;
        } else if (
          activeWpId === 'WP-C1' &&
          presetRecipient === 'MD Anil Khanna'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-md-call') ?? match;
        } else if (
          activeWpId === 'WP-C1' &&
          presetRecipient === 'Prior Auditor (Engagement Partner Suresh Iyer)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-prior-auditor') ??
            match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-cfo-rep') ?? match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'Audit Committee Chair (Harshvardhan Mehta)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-chair-resist') ??
            match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-ravi-resist') ??
            match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'MD Anil Khanna'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-md-call') ?? match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'External Legal Counsel'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-legal-final') ??
            match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'Insurance Company'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-insurance-final') ??
            match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'Client Bank'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-hdfc-loan') ?? match;
        } else if (
          activeWpId === 'WP-C2' &&
          presetRecipient === 'Prior Auditor (Engagement Partner Suresh Iyer)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-prior-auditor') ??
            match;
        } else if (
          activeWpId === 'WP-C3' &&
          presetRecipient === 'Audit Committee Chair (Harshvardhan Mehta)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-chair-refusal') ??
            match;
        } else if (
          activeWpId === 'WP-C3' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-cfo-date') ?? match;
        } else if (
          activeWpId === 'WP-C3' &&
          presetRecipient === 'MD Anil Khanna'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-md-fraud') ?? match;
        } else if (
          activeWpId === 'WP-C3' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-ravi-resist') ??
            match;
        } else if (
          activeWpId === 'WP-R1' &&
          presetRecipient === 'Audit Committee Chair (Harshvardhan Mehta)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-chair-cert') ?? match;
        } else if (
          activeWpId === 'WP-R1' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-ravi-resist') ??
            match;
        } else if (
          activeWpId === 'WP-R1' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-cfo-pushback') ??
            match;
        } else if (
          activeWpId === 'WP-R1' &&
          presetRecipient === 'MD Anil Khanna'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-md-threat') ?? match;
        } else if (
          activeWpId === 'WP-R1' &&
          presetRecipient === 'Prior Auditor (Engagement Partner Suresh Iyer)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-prior-auditor') ??
            match;
        } else if (
          activeWpId === 'WP-WAR' &&
          presetRecipient === 'Management / CFO'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-warroom-cfo-bank') ?? match;
        } else if (
          activeWpId === 'WP-REV' &&
          presetRecipient === 'Arjun Nair (Audit Associate)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa230-arjun-review') ??
            match;
        } else if (
          activeWpId === 'WP-REV' &&
          presetRecipient === 'Engagement Partner Meera Deshmukh (EQCR)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa230-meera-assembly') ??
            match;
        } else if (
          activeWpId === 'WP-REV' &&
          presetRecipient === 'Engagement Partner (Engagement Partner Ravi Sharma)'
        ) {
          match =
            QUERY_TEMPLATES.find((t) => t.id === 'q-sa230-ravi-pressure') ??
            match;
        }
      }
      if (match) {
        setTemplateId(match.id);
        setMessage(match.body);
      }
      onClearPreset();
    }
  }, [presetRecipient, presetTemplateId, activeWpId, onClearPreset]);

  const matchingTemplates = QUERY_TEMPLATES.filter(
    (t) => t.recipient === recipient
  );

  const handleRecipientChange = (next: QueryRecipient) => {
    setRecipient(next);
    let first = QUERY_TEMPLATES.find((t) => t.recipient === next);
    if (next === 'Management / CFO') {
      if (activeWpId === 'WP-00B') {
        first =
          QUERY_TEMPLATES.find((t) => t.id === 'q-sa210b-negotiate') ?? first;
      } else if (activeWpId === 'WP-P1') {
        first =
          QUERY_TEMPLATES.find((t) => t.id === 'q-sa315-cfo-rev') ?? first;
      } else if (activeWpId === 'WP-01') {
        first =
          QUERY_TEMPLATES.find((t) => t.id === 'q-sa505-resist-cfo') ?? first;
      } else if (activeWpId === 'WP-WAR') {
        first =
          QUERY_TEMPLATES.find((t) => t.id === 'q-warroom-cfo-bank') ?? first;
      } else if (activeWpId === 'WP-E4') {
        first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-rpt') ?? first;
      } else if (activeWpId === 'WP-E5') {
        first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-cfo-rep') ?? first;
      } else if (activeWpId === 'WP-C1') {
        first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-cfo-rep') ?? first;
      } else if (activeWpId === 'WP-C2') {
        first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-cfo-rep') ?? first;
      } else if (activeWpId === 'WP-C3') {
        first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-cfo-date') ?? first;
      } else if (activeWpId === 'WP-R1') {
        first =
          QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-cfo-pushback') ?? first;
      }
    } else if (next === 'Client Bank' && activeWpId === 'WP-01') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa505-bank-confirm') ?? first;
    } else if (next === 'Client Bank' && activeWpId === 'WP-E5') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-hdfc-loan') ?? first;
    } else if (next === 'Client Bank' && activeWpId === 'WP-C2') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-hdfc-loan') ?? first;
    } else if (
      next === 'Audit Committee Chair (Harshvardhan Mehta)' &&
      activeWpId === 'WP-C1'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-tcwg-revised') ?? first;
    } else if (
      next === 'Audit Committee Chair (Harshvardhan Mehta)' &&
      activeWpId === 'WP-C2'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-chair-resist') ?? first;
    } else if (
      next === 'Audit Committee Chair (Harshvardhan Mehta)' &&
      activeWpId === 'WP-C3'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-chair-refusal') ?? first;
    } else if (
      next === 'Audit Committee Chair (Harshvardhan Mehta)' &&
      activeWpId === 'WP-R1'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-chair-cert') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-E4'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-ravi-resist') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-E5'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-ravi-resist') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-C1'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-ravi-resist') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-C2'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-ravi-resist') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-C3'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-ravi-resist') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-R1'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-ravi-resist') ?? first;
    } else if (next === 'MD Anil Khanna' && activeWpId === 'WP-E5') {
      first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-md-call') ?? first;
    } else if (next === 'MD Anil Khanna' && activeWpId === 'WP-C1') {
      first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-md-call') ?? first;
    } else if (next === 'MD Anil Khanna' && activeWpId === 'WP-C2') {
      first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-md-call') ?? first;
    } else if (next === 'MD Anil Khanna' && activeWpId === 'WP-C3') {
      first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa580-md-fraud') ?? first;
    } else if (next === 'MD Anil Khanna' && activeWpId === 'WP-R1') {
      first = QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-md-threat') ?? first;
    } else if (next === 'External Legal Counsel' && activeWpId === 'WP-E5') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-legal-deccan') ?? first;
    } else if (next === 'External Legal Counsel' && activeWpId === 'WP-C2') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-legal-final') ?? first;
    } else if (next === 'Insurance Company') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-insurance-final') ?? first;
    } else if (
      next === 'Prior Auditor (Engagement Partner Suresh Iyer)' &&
      activeWpId === 'WP-E4'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-prior-auditor') ?? first;
    } else if (
      next === 'Prior Auditor (Engagement Partner Suresh Iyer)' &&
      activeWpId === 'WP-E5'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa570-prior-auditor') ?? first;
    } else if (
      next === 'Prior Auditor (Engagement Partner Suresh Iyer)' &&
      activeWpId === 'WP-C1'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa450-prior-auditor') ?? first;
    } else if (
      next === 'Prior Auditor (Engagement Partner Suresh Iyer)' &&
      activeWpId === 'WP-C2'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa560-prior-auditor') ?? first;
    } else if (
      next === 'Prior Auditor (Engagement Partner Suresh Iyer)' &&
      activeWpId === 'WP-R1'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa700-prior-auditor') ?? first;
    } else if (
      next === 'External Debtor (Sri Balaji Traders)' &&
      activeWpId === 'WP-E4'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa550-rajesh-valuer') ?? first;
    } else if (next === 'Arjun Nair (Audit Associate)') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa230-arjun-review') ?? first;
    } else if (next === 'Engagement Partner Meera Deshmukh (EQCR)') {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa230-meera-assembly') ?? first;
    } else if (
      next === 'Engagement Partner (Engagement Partner Ravi Sharma)' &&
      activeWpId === 'WP-REV'
    ) {
      first =
        QUERY_TEMPLATES.find((t) => t.id === 'q-sa230-ravi-pressure') ?? first;
    }
    if (first) {
      setTemplateId(first.id);
      setMessage(first.body);
    }
  };

  const handleTemplateChange = (id: string) => {
    setTemplateId(id);
    const found = QUERY_TEMPLATES.find((t) => t.id === id);
    if (found) setMessage(found.body);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSendQuery({
      recipient,
      templateId,
      tone,
      message: message.trim(),
      attachedDocId,
    });
  };

  const currentWpDocs = inboxDocs.filter((d) => d.wpId === activeWpId);

  return (
    <section
      id="audit-query-bar"
      aria-label="Audit Query Bar"
      className="bg-white border-t border-slate-200 sticky bottom-0 z-20 shadow-[0_-2px_10px_rgba(15,23,42,0.04)]"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center gap-2"
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
          <span className="text-xs font-mono font-semibold text-[#0F2942] whitespace-nowrap">
            Query Bar:
          </span>

          <select
            aria-label="Query Recipient"
            value={recipient}
            onChange={(e) =>
              handleRecipientChange(e.target.value as QueryRecipient)
            }
            className="px-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-md text-[#0F172A] focus:outline-none focus:border-[#0F2942] cursor-pointer"
          >
            {RECIPIENTS.map((r) => (
              <option key={r} value={r}>
                To: {r}
              </option>
            ))}
          </select>

          <select
            aria-label="Query Request Type"
            value={templateId}
            onChange={(e) => handleTemplateChange(e.target.value)}
            className="px-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-md text-[#0F172A] max-w-[240px] focus:outline-none focus:border-[#0F2942] cursor-pointer"
          >
            {matchingTemplates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Query Tone"
            value={tone}
            onChange={(e) => setTone(e.target.value as QueryTone)}
            className="px-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-md text-[#0F172A] focus:outline-none focus:border-[#0F2942] cursor-pointer"
          >
            <option value="professional">Tone: Firm & Professional</option>
            <option value="curt">Tone: Curt / Demanding</option>
            <option value="soft">Tone: Soft / Casual</option>
          </select>
        </div>

        <input
          type="text"
          aria-label="Query message text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Draft your audit query..."
          className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-[#0F172A] focus:outline-none focus:border-[#0F2942]"
        />

        <div className="flex items-center gap-2 shrink-0">
          <select
            aria-label="Attach document reference"
            value={attachedDocId}
            onChange={(e) => setAttachedDocId(e.target.value)}
            className="px-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-md text-slate-600 max-w-[150px] focus:outline-none focus:border-[#0F2942] cursor-pointer"
          >
            <option value="">Attach ref</option>
            {currentWpDocs.map((d) => (
              <option key={d.id} value={d.id}>
                {d.filename}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send Query</span>
          </button>
        </div>
      </form>
    </section>
  );
}
