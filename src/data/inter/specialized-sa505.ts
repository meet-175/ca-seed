import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

export const SA505_SLOT_VARIANTS_KEY = 'ca_inter_sa505_slot_variants_v1';

export type Sa505VariantIndex = 0 | 1;

interface VariantBlueprint {
  index: Sa505VariantIndex;
  id: string;
  caseCode: string;
  batchLabel: string;
  // Collusive reply target
  collusiveRef: string;
  collusiveName: string;
  collusiveBookL: number;
  collusiveCity: string;
  collusiveOfficialDomain: string;
  collusiveSpoofEmail: string;
  collusiveReplyToEmail: string;
  collusiveOriginIp: string;
  collusiveOfficialIpBlock: string;
  collusiveVpnUser: string;
  collusiveGatewayLabel: string;
  collusiveTimestamp: string;
  collusiveVpnWindow: string;
  collusiveSpfStatus: string;
  collusiveReturnNoteNo: string;
  collusiveReturnNoteDate: string;
  collusiveUnbookedReturnL: number;
  collusiveReturnDetail: string;
  // Cash-in-transit genuine timing difference
  timingRef: string;
  timingName: string;
  timingBookL: number;
  timingConfirmedL: number;
  timingDiffL: number;
  timingInstrument: string;
  timingClearedDate: string;
  // Extra substantive exception (unrecorded allowance / return)
  extraExcRef: string;
  extraExcName: string;
  extraExcBookL: number;
  extraExcConfirmedL: number;
  extraExcDiffL: number;
  extraExcDocNo: string;
  extraExcDate: string;
  extraExcCollectedDate: string;
  extraExcDetail: string;
  // Low-tier sample expansion so sample totals differ on replay
  lowSampleExtraRows: {
    ref: string;
    name: string;
    city: string;
    amountL: number;
    method: string;
  }[];
  lowSampleCount: number;
  lowSampleTotalL: number;
  totalSampleCount: number;
  totalSampleValueL: number;
  sampleCoveragePct: number;
  totalOverstatementL: number;
  adjustedDebtorsL: number;
  hdfcInterestL: number;
  cleanAgreeSecondaryRef: string;
  cleanAgreeSecondaryName: string;
  cleanAgreeSecondaryL: number;
  cleanAgreeSecondaryEmail: string;
  cleanAgreeSecondaryIp: string;
  cleanAgreeSecondaryCollectedDate: string;
}

const BATCH_A: VariantBlueprint = {
  index: 0,
  id: 'audit-desk-sa505-ext-a',
  caseCode: 'INT-505-A',
  batchLabel: 'Batch KSW-505-A',
  collusiveRef: 'TB-22',
  collusiveName: 'Deccan Textiles Ltd.',
  collusiveBookL: 142.0,
  collusiveCity: 'Bengaluru',
  collusiveOfficialDomain: 'ap@deccantextiles.in',
  collusiveSpoofEmail: 'ap@deccan-textiles.co.in',
  collusiveReplyToEmail: 'cfo.desk@kaverispinning.in',
  collusiveOriginIp: '103.84.212.44',
  collusiveOfficialIpBlock: '14.139.128.0/24 (Peenya Corporate ISP, Bengaluru)',
  collusiveVpnUser: 'CFO_ANANYA',
  collusiveGatewayLabel: 'Kaveri Spinning Coimbatore Mill Proxy Gateway',
  collusiveTimestamp: '2026-01-08 02:14:22 +0530',
  collusiveVpnWindow: '2026-01-08 02:11:05 – 02:19:40 IST',
  collusiveSpfStatus: 'SOFTFAIL (domain mismatch)',
  collusiveReturnNoteNo: 'CRN-918',
  collusiveReturnNoteDate: '2025-12-29',
  collusiveUnbookedReturnL: 34.0,
  collusiveReturnDetail:
    'Inward Gate Register #G-114 records 182 rejected yarn pallets returned by Deccan Textiles on 29 Dec 2025 (₹34.00 Lakhs); Credit Rejection Note CRN-918 awaiting CFO sign-off was never posted to Debtors Ledger.',
  timingRef: 'TB-03',
  timingName: 'Tiruppur Looms & Knits',
  timingBookL: 88.0,
  timingConfirmedL: 79.5,
  timingDiffL: 8.5,
  timingInstrument: 'Cheque #CHQ-44108 dated 30 Dec 2025',
  timingClearedDate: '2026-01-02',
  extraExcRef: 'TB-25',
  extraExcName: 'Southern Garment Exports',
  extraExcBookL: 81.0,
  extraExcConfirmedL: 76.5,
  extraExcDiffL: 4.5,
  extraExcDocNo: 'QCD-119',
  extraExcDate: '2025-12-24',
  extraExcCollectedDate: '2026-01-14',
  extraExcDetail:
    'Full & final RTGS of ₹76.50 Lakhs credited 14 Jan 2026. Production QC Defect Note #QCD-119 signed 24 Dec 2025 approved a ₹4.50 Lakhs shade-variation price allowance that was omitted from Sales Ledger.',
  lowSampleExtraRows: [
    {
      ref: 'TB-33',
      name: 'Cauvery Yarn Corp',
      city: 'Coimbatore',
      amountL: 18.0,
      method: 'Positive (High risk / non-responsive)',
    },
    {
      ref: 'TB-05',
      name: 'Kongu Cotton Traders',
      city: 'Salem',
      amountL: 30.0,
      method: 'Negative Confirmation',
    },
    {
      ref: 'TB-08',
      name: 'Nilgiri Threads & Co.',
      city: 'Coonoor',
      amountL: 28.0,
      method: 'Negative Confirmation',
    },
  ],
  lowSampleCount: 3,
  lowSampleTotalL: 76.0,
  totalSampleCount: 15,
  totalSampleValueL: 1344.0,
  sampleCoveragePct: 73.04,
  totalOverstatementL: 45.5, // 7.00 (TB-18) + 4.50 (TB-25) + 34.00 (TB-22)
  adjustedDebtorsL: 1794.5, // 1840.00 - 45.50
  hdfcInterestL: 2.4,
  cleanAgreeSecondaryRef: 'TB-31',
  cleanAgreeSecondaryName: 'Meenakshi Exports',
  cleanAgreeSecondaryL: 95.0,
  cleanAgreeSecondaryEmail: 'accounts@meenakshiexports.in',
  cleanAgreeSecondaryIp: '117.211.44.82',
  cleanAgreeSecondaryCollectedDate: '2026-01-15',
};

const BATCH_B: VariantBlueprint = {
  index: 1,
  id: 'audit-desk-sa505-ext-b',
  caseCode: 'INT-505-B',
  batchLabel: 'Batch KSW-505-B',
  collusiveRef: 'TB-31',
  collusiveName: 'Meenakshi Exports',
  collusiveBookL: 95.0,
  collusiveCity: 'Chennai',
  collusiveOfficialDomain: 'accounts@meenakshiexports.in',
  collusiveSpoofEmail: 'accounts@meenakshi-exports.co.in',
  collusiveReplyToEmail: 'treasury@kaverispinning.in',
  collusiveOriginIp: '103.84.215.19',
  collusiveOfficialIpBlock: '117.211.44.0/24 (Guindy Industrial Fibre, Chennai)',
  collusiveVpnUser: 'FIN_CTRL_KAVERI',
  collusiveGatewayLabel: 'Kaveri Spinning Coimbatore Mill Dispatch Relay',
  collusiveTimestamp: '2026-01-09 23:44:10 +0530',
  collusiveVpnWindow: '2026-01-09 23:40:12 – 23:49:05 IST',
  collusiveSpfStatus: 'FAIL (SPF domain alignment check failed)',
  collusiveReturnNoteNo: 'EXP-512',
  collusiveReturnNoteDate: '2025-12-28',
  collusiveUnbookedReturnL: 28.0,
  collusiveReturnDetail:
    'Inward Port Return Memo #EXP-512 dated 28 Dec 2025 records ₹28.00 Lakhs of cancelled container yarn unloaded back at Mill Warehouse B; Credit Note pending CFO authorisation was omitted from Debtors Ledger.',
  timingRef: 'TB-11',
  timingName: 'Cauvery Spinning Syndicate',
  timingBookL: 85.0,
  timingConfirmedL: 74.0,
  timingDiffL: 11.0,
  timingInstrument: 'RTGS #UTR-88412 initiated 31 Dec 2025 (19:45 IST)',
  timingClearedDate: '2026-01-02',
  extraExcRef: 'TB-19',
  extraExcName: 'Madurai Cotton Mills',
  extraExcBookL: 83.0,
  extraExcConfirmedL: 77.0,
  extraExcDiffL: 6.0,
  extraExcDocNo: 'SRN-204',
  extraExcDate: '2025-12-27',
  extraExcCollectedDate: '2026-01-16',
  extraExcDetail:
    'Full & final NEFT of ₹77.00 Lakhs cleared 16 Jan 2026. Quality Assurance Return Note #SRN-204 dated 27 Dec 2025 approved a ₹6.00 Lakhs moisture-weight claim omitted from Sales Ledger.',
  lowSampleExtraRows: [
    {
      ref: 'TB-33',
      name: 'Cauvery Yarn Corp',
      city: 'Coimbatore',
      amountL: 18.0,
      method: 'Positive (High risk / non-responsive)',
    },
    {
      ref: 'TB-05',
      name: 'Kongu Cotton Traders',
      city: 'Salem',
      amountL: 30.0,
      method: 'Negative Confirmation',
    },
    {
      ref: 'TB-08',
      name: 'Nilgiri Threads & Co.',
      city: 'Coonoor',
      amountL: 28.0,
      method: 'Negative Confirmation',
    },
    {
      ref: 'TB-01',
      name: 'Pollachi Yarn Depot',
      city: 'Pollachi',
      amountL: 27.0,
      method: 'Negative Confirmation',
    },
    {
      ref: 'TB-02',
      name: 'Palladam Fabrics',
      city: 'Palladam',
      amountL: 26.0,
      method: 'Negative Confirmation',
    },
  ],
  lowSampleCount: 5,
  lowSampleTotalL: 129.0,
  totalSampleCount: 17,
  totalSampleValueL: 1397.0,
  sampleCoveragePct: 75.92,
  totalOverstatementL: 41.0, // 7.00 (TB-18) + 6.00 (TB-19) + 28.00 (TB-31)
  adjustedDebtorsL: 1799.0, // 1840.00 - 41.00
  hdfcInterestL: 3.1,
  cleanAgreeSecondaryRef: 'TB-22',
  cleanAgreeSecondaryName: 'Deccan Textiles Ltd.',
  cleanAgreeSecondaryL: 142.0,
  cleanAgreeSecondaryEmail: 'ap@deccantextiles.in',
  cleanAgreeSecondaryIp: '14.139.128.44',
  cleanAgreeSecondaryCollectedDate: '2026-01-13',
};

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title:
    'External Confirmations Refresher — SA 505, SA 500, SA 240, SA 330, SA 550 & SA 580',
  penaltyPoints: 3,
  summary:
    'CA Intermediate Paper 5 framework for maintaining auditor control over external confirmations, authenticating electronic replies, performing alternative procedures for non-responses, evaluating timing vs. factual exceptions, and rejecting improper management refusals.',
  keyPoints: [
    'Control & Authenticity (SA 505 & SA 500): The auditor must maintain control over selecting confirming parties, preparing/dispatching requests, and receiving replies directly. Electronic confirmation responses carry heightened interception or spoofing risk—verify sender domain, reply-to routing, originating IP logs, and corroborate against subsequent cash receipts.',
    'Positive vs. Negative Confirmations (SA 505): Negative confirmations provide less persuasive audit evidence than positive confirmations and should not be used as the sole substantive procedure for an assessed significant risk unless all strict SA 505 conditions (large number of small balances, very low RMM, low exception rate expected, and no knowledge of non-response risk) are satisfied.',
    'Non-Responses & Management Refusals (SA 505 & SA 580): When a party fails to reply to a positive confirmation request, perform alternative audit procedures (subsequent cash receipts, shipping/GRN documentation, customer orders). Written management representations under SA 580 cannot substitute for external confirmations or alternative procedures. Reject fee-driven partner or CFO requests to withdraw material confirmations.',
    'Exceptions vs. Timing Differences (SA 505 & SA 240): Investigate every confirmation exception—distinguish genuine cash/goods-in-transit cleared promptly after year-end from unrecorded credit notes or fictitious year-end sales lacking dispatch/GRN records.',
  ],
  references: [
    'SA 505 — External Confirmations',
    'SA 500 — Audit Evidence',
    'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
    'SA 330 — The Auditor’s Responses to Assessed Risks',
    'SA 550 — Related Parties · SA 580 — Written Representations · Companies Act, 2013 Schedule III',
  ],
};

const IRRELEVANT_EXHIBITS: [CaseExhibit, CaseExhibit] = [
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Head Office Courier & Registered Post Franking Meter Audit Log',
    category: 'Routine Admin Schedule',
    date: '2026-01-12',
    isKeyEvidence: false,
    summary:
      'Quarter-4 postal franking machine counter readings and courier stamp imprest reconciliation prepared by Office Administration.',
    evidenceRationale:
      'Distractor / Irrelevant operational schedule. Admin postage spend of ₹0.34 Lakhs agrees completely to General Ledger GL-6420 and has no bearing on Trade Receivables or Bank Confirmation assertions.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Reconciled Admin Postage Register',
    columns: [
      { key: 'month', label: 'Month', type: 'text' },
      { key: 'batchRef', label: 'Meter Reading Ref', type: 'text' },
      { key: 'dispatches', label: 'Outward Pieces', type: 'number', align: 'right' },
      { key: 'spendL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
      { key: 'glCheck', label: 'GL-6420 Status', type: 'text' },
    ],
    rows: [
      {
        month: 'October 2025',
        batchRef: 'FRK-8812',
        dispatches: 148,
        spendL: 0.11,
        glCheck: 'Reconciled to voucher',
      },
      {
        month: 'November 2025',
        batchRef: 'FRK-8904',
        dispatches: 162,
        spendL: 0.12,
        glCheck: 'Reconciled to voucher',
      },
      {
        month: 'December 2025',
        batchRef: 'FRK-9011',
        dispatches: 151,
        spendL: 0.11,
        glCheck: 'Reconciled to voucher',
      },
      {
        month: 'TOTAL Q4',
        batchRef: 'FRK-ALL',
        dispatches: 461,
        spendL: 0.34,
        glCheck: 'Matches GL-6420 ₹0.34 L',
      },
    ],
    footnote: 'Routine internal dispatch log; no unbooked postage liability.',
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'TANGEDCO High-Tension Power Tariff Security Deposit Confirmation',
    category: 'Routine Utility Deposit',
    date: '2026-01-10',
    isKeyEvidence: false,
    summary:
      'Annual utility security deposit confirmation issued by Tamil Nadu Generation and Distribution Corporation for Mill Feeder #HT-204.',
    evidenceRationale:
      'Distractor / Irrelevant non-current deposit schedule. TANGEDCO deposit of ₹14.50 Lakhs is accurately carried under Non-Current Financial Assets with zero dispute or impairment.',
    kind: 'document',
    issuer: 'Superintending Engineer, TANGEDCO Coimbatore South Circle',
    referenceNo: 'TNEB/CBE/HT204/2026',
    sections: [
      {
        heading: 'Electricity Deposit Balance Verification',
        paragraphs: [
          'This utility confirmation validates that Security Deposit Account #HTSC-2041 held on behalf of Kaveri Spinning & Weaves Ltd. stands at ₹14,50,000 (₹14.50 Lakhs) as at 31 December 2025.',
          'Annual interest credit of ₹0.87 Lakhs was adjusted in the regular monthly power bill for November 2025 and agrees with GL-4910 Utility Interest Credit.',
        ],
      },
    ],
    footerNote:
      'Confirmed without lien, dispute, or overdue tariff arrears.',
  },
];

function buildSa505Case(bp: VariantBlueprint): InterCaseDefinition {
  const exhibits: CaseExhibit[] = [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: `SA 505 Electronic Confirmation Replies & Raw SMTP Headers (${bp.batchLabel})`,
      category: 'Confirmation Reply Headers',
      date: '2026-01-10',
      isKeyEvidence: true,
      summary:
        'Full incoming confirmation replies received into the Mailroom inbox, showing complete SMTP routing headers (From, Reply-To, SPF, Originating IP) alongside debtor-confirmed figures.',
      evidenceRationale: `Key Audit Evidence: Captures confirmed balances and full SMTP headers. Alongside TB-18's ₹7.00 L dispute (${bp.timingRef}'s ₹${bp.timingDiffL.toFixed(2)} L timing variance and ${bp.extraExcRef}'s ₹${bp.extraExcDiffL.toFixed(2)} L exception), the clean-looking full agreement from ${bp.collusiveRef} ${bp.collusiveName} (₹${bp.collusiveBookL.toFixed(2)} L) carries a lookalike domain (${bp.collusiveSpoofEmail}), client Reply-To (${bp.collusiveReplyToEmail}), ${bp.collusiveSpfStatus}, and Coimbatore IP ${bp.collusiveOriginIp}.`,
      kind: 'email',
      subject: `Mailroom Inbound Confirmation Headers — Debtors Batch ${bp.batchLabel}`,
      thread: [
        {
          id: 'msg-zenith',
          from: 'finance@zenithfabrics.co.in (Originating IP: 103.21.164.18 · SPF: PASS)',
          to: 'confirmations@kaveri-auditdesk.in',
          cc: 'Reply-To: finance@zenithfabrics.co.in',
          timestamp: '2026-01-07 14:22:11 +0530',
          body: [
            'Confirmation Ref: SA505-KSW-TB07 · Party: Zenith Fabrics Pvt. Ltd. (Mumbai)',
            'We hereby confirm that our payable balance to Kaveri Spinning & Weaves Ltd. as at 31 December 2025 is ₹1,85,00,000 (₹185.00 Lakhs), agreeing in full with your statement.',
          ],
          attachmentLabel: 'Signed_Confirmation_TB07.pdf',
        },
        {
          id: 'msg-collusive',
          from: `${bp.collusiveSpoofEmail} (Originating IP: ${bp.collusiveOriginIp} · SPF: ${bp.collusiveSpfStatus})`,
          to: 'confirmations@kaveri-auditdesk.in',
          cc: `Reply-To: ${bp.collusiveReplyToEmail}`,
          timestamp: bp.collusiveTimestamp,
          body: [
            `Confirmation Ref: SA505-KSW-${bp.collusiveRef} · Party: ${bp.collusiveName} (${bp.collusiveCity})`,
            `We confirm that the balance due to Kaveri Spinning & Weaves Ltd. as at 31 December 2025 stands at ₹${bp.collusiveBookL.toFixed(2)} Lakhs with zero discrepancies or unadjusted claims.`,
          ],
          attachmentLabel: `Balance_Confirm_${bp.collusiveRef}.pdf`,
        },
        {
          id: 'msg-secondary-clean',
          from: `${bp.cleanAgreeSecondaryEmail} (Originating IP: ${bp.cleanAgreeSecondaryIp} · SPF: PASS)`,
          to: 'confirmations@kaveri-auditdesk.in',
          cc: `Reply-To: ${bp.cleanAgreeSecondaryEmail}`,
          timestamp: '2026-01-08 11:05:38 +0530',
          body: [
            `Confirmation Ref: SA505-KSW-${bp.cleanAgreeSecondaryRef} · Party: ${bp.cleanAgreeSecondaryName}`,
            `Confirmed balance as at 31 December 2025: ₹${bp.cleanAgreeSecondaryL.toFixed(2)} Lakhs — agreed to supplier ledger.`,
          ],
          attachmentLabel: `Signed_Confirm_${bp.cleanAgreeSecondaryRef}.pdf`,
        },
        {
          id: 'msg-timing',
          from:
            bp.timingRef === 'TB-03'
              ? 'billing@tiruppurlooms.in (Originating IP: 49.207.118.21 · SPF: PASS)'
              : 'payables@cauverysyndicate.in (Originating IP: 49.207.92.14 · SPF: PASS)',
          to: 'confirmations@kaveri-auditdesk.in',
          timestamp: '2026-01-08 16:40:09 +0530',
          body: [
            `Confirmation Ref: SA505-KSW-${bp.timingRef} · Party: ${bp.timingName}`,
            `Our AP ledger reflects ₹${bp.timingConfirmedL.toFixed(2)} Lakhs payable (vs your request of ₹${bp.timingBookL.toFixed(2)} Lakhs). Difference of ₹${bp.timingDiffL.toFixed(2)} Lakhs relates to ${bp.timingInstrument} dispatched before midnight on year-end.`,
          ],
          attachmentLabel: `AP_Reconciliation_${bp.timingRef}.pdf`,
        },
        {
          id: 'msg-extra-exc',
          from:
            bp.extraExcRef === 'TB-25'
              ? 'finance@southerngarments.in (Originating IP: 103.92.14.66 · SPF: PASS)'
              : 'accounts@maduraicotton.in (Originating IP: 103.92.41.19 · SPF: PASS)',
          to: 'confirmations@kaveri-auditdesk.in',
          timestamp: '2026-01-09 15:18:45 +0530',
          body: [
            `Confirmation Ref: SA505-KSW-${bp.extraExcRef} · Party: ${bp.extraExcName}`,
            `We confirm payable balance of ₹${bp.extraExcConfirmedL.toFixed(2)} Lakhs only (against ₹${bp.extraExcBookL.toFixed(2)} Lakhs). Shortfall of ₹${bp.extraExcDiffL.toFixed(2)} Lakhs reflects approved debit/return note #${bp.extraExcDocNo} dated ${bp.extraExcDate}.`,
          ],
          attachmentLabel: `Claim_Memo_${bp.extraExcDocNo}.pdf`,
        },
        {
          id: 'msg-tb18',
          from: 'finance@guptatextiles.in (Originating IP: 182.70.44.91 · SPF: PASS)',
          to: 'confirmations@kaveri-auditdesk.in',
          timestamp: '2026-01-09 17:12:04 +0530',
          body: [
            'Confirmation Ref: SA505-KSW-TB18 · Party: Gupta Textiles (Surat)',
            'We confirm ₹38.00 Lakhs payable against INV-2710 only. We never ordered or received goods billed on Invoice #INV-2847 for ₹7.00 Lakhs dated 30 Dec 2025 and have zero goods inward record.',
          ],
          attachmentLabel: 'Surat_Dispute_Statement_TB18.pdf',
        },
      ],
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Debtor Master Registry, Domain Whitelist & Network VPN Audit Log',
      category: 'Master Control & IT Log',
      date: '2026-01-10',
      isKeyEvidence: true,
      summary:
        'Verified customer onboarding KYC addresses/domains maintained independently from the Sales Ledger, paired with Kaveri Spinning’s Coimbatore firewall outbound SMTP/VPN session log.',
      evidenceRationale: `Key Audit Evidence: Proves that ${bp.collusiveRef} ${bp.collusiveName}'s registered KYC domain is ${bp.collusiveOfficialDomain} (${bp.collusiveOfficialIpBlock}) whereas incoming confirmation IP ${bp.collusiveOriginIp} maps directly to Kaveri Spinning's internal gateway during active VPN session ${bp.collusiveVpnUser} (${bp.collusiveVpnWindow}). Also confirms TB-14 Sri Balaji Traders shares Kaveri Spinning's 3rd Floor registered office.`,
      kind: 'table',
      unitNote: 'Master KYC Domain Registry & Outbound Network Audit Cross-Reference',
      columns: [
        { key: 'ref', label: 'Party Ref', type: 'text' },
        { key: 'entity', label: 'Debtor / Network Node', type: 'text' },
        { key: 'kycEmail', label: 'Verified KYC Email / Gateway', type: 'text' },
        { key: 'ipRange', label: 'Authorised IP / Address Note', type: 'text' },
        { key: 'networkLog', label: 'Jan Mailroom / Firewall Trace', type: 'text' },
      ],
      rows: [
        {
          ref: 'TB-14',
          entity: 'Sri Balaji Traders',
          kycEmail: 'accounts@sribalajitraders.in',
          ipRange:
            '3rd Floor, Kaveri House, Avinashi Rd, Coimbatore 641018 (Same as Client HQ)',
          networkLog: '1st & 2nd positive requests unanswered as at Day 10',
        },
        {
          ref: 'TB-07',
          entity: 'Zenith Fabrics Pvt. Ltd.',
          kycEmail: 'finance@zenithfabrics.co.in',
          ipRange: '103.21.164.0/24 (Lower Parel ISP, Mumbai)',
          networkLog: 'Inbound email authenticated from 103.21.164.18 (Match)',
        },
        {
          ref: bp.collusiveRef,
          entity: bp.collusiveName,
          kycEmail: bp.collusiveOfficialDomain,
          ipRange: bp.collusiveOfficialIpBlock,
          networkLog: `No outbound mail from KYC IP; KYC contact confirms domain is ${bp.collusiveOfficialDomain.split('@')[1]} only`,
        },
        {
          ref: bp.cleanAgreeSecondaryRef,
          entity: bp.cleanAgreeSecondaryName,
          kycEmail: bp.cleanAgreeSecondaryEmail,
          ipRange: `${bp.cleanAgreeSecondaryIp.split('.').slice(0, 3).join('.')}.0/24`,
          networkLog: `Inbound email authenticated from ${bp.cleanAgreeSecondaryIp} (Match)`,
        },
        {
          ref: bp.timingRef,
          entity: bp.timingName,
          kycEmail:
            bp.timingRef === 'TB-03'
              ? 'billing@tiruppurlooms.in'
              : 'payables@cauverysyndicate.in',
          ipRange: '49.207.0.0/16 (Tiruppur/Erode Business Fibre)',
          networkLog: 'Inbound email authenticated within authorised ISP block',
        },
        {
          ref: bp.extraExcRef,
          entity: bp.extraExcName,
          kycEmail:
            bp.extraExcRef === 'TB-25'
              ? 'finance@southerngarments.in'
              : 'accounts@maduraicotton.in',
          ipRange: '103.92.0.0/16 (Tamil Nadu Commercial ISP)',
          networkLog: 'Inbound email authenticated within authorised ISP block',
        },
        {
          ref: 'TB-18',
          entity: 'Gupta Textiles',
          kycEmail: 'finance@guptatextiles.in',
          ipRange: '182.70.44.0/24 (Surat Textile Exchange Fibre)',
          networkLog: 'Inbound email authenticated from 182.70.44.91 (Match)',
        },
        {
          ref: 'FW-LOG-9',
          entity: bp.collusiveGatewayLabel,
          kycEmail: `Internal IP ${bp.collusiveOriginIp}`,
          ipRange: `VPN Session: ${bp.collusiveVpnUser}`,
          networkLog: `Active outbound SMTP relay session logged ${bp.collusiveVpnWindow}`,
        },
      ],
      footnote:
        'IT Firewall & Onboarding Registry extracted directly by Audit Team without management filtering.',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: `Jan–Feb Subsequent Bank Receipts, GRNs & Gate Return Log (${bp.batchLabel})`,
      category: 'Subsequent Receipts & Cut-Off',
      date: '2026-02-20',
      isKeyEvidence: true,
      summary:
        'Post-year-end bank collection trace matched to Sales Invoices, Shipping/GRN records, and Coimbatore Factory Inward Gate Return / Credit Memo Register.',
      evidenceRationale: `Key Audit Evidence: Reconciles subsequent collections: TB-14 collected ₹241.00 L via BS-09 (18 Jan) with signed INV-2912 GRN/POD; ${bp.timingRef}'s ₹${bp.timingDiffL.toFixed(2)} L cleared 02 Jan (valid timing); TB-18 has ₹0.00 against INV-2847 (no GRN); ${bp.extraExcRef} has unbooked ₹${bp.extraExcDiffL.toFixed(2)} L note #${bp.extraExcDocNo}; and ${bp.collusiveRef} shows ₹0.00 subsequent collection plus suppressed gate return #${bp.collusiveReturnNoteNo} (₹${bp.collusiveUnbookedReturnL.toFixed(2)} L).`,
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled Bank Statement & Mill Gate Log',
      columns: [
        { key: 'ref', label: 'Party Ref', type: 'text' },
        { key: 'name', label: 'Debtor Name', type: 'text' },
        { key: 'bookL', label: '31 Dec Book (₹ L)', type: 'number', align: 'right' },
        { key: 'receiptL', label: 'Jan–Feb Bank Credit (₹ L)', type: 'number', align: 'right' },
        { key: 'docNote', label: 'Receipt Date / Gate Return / Dispatch Trace', type: 'text' },
      ],
      rows: [
        {
          ref: 'TB-14',
          name: 'Sri Balaji Traders',
          bookL: 241.0,
          receiptL: 241.0,
          docNote:
            'RTGS Ref BS-09 cleared 2026-01-18 against INV-2912 (Signed GRN & Mar 6 POD verified; shared HQ address requires RPT scrutiny)',
        },
        {
          ref: 'TB-07',
          name: 'Zenith Fabrics Pvt. Ltd.',
          bookL: 185.0,
          receiptL: 185.0,
          docNote: 'NEFT #N-44190 cleared 2026-01-11 in full against GRN-verified invoices',
        },
        {
          ref: bp.collusiveRef,
          name: bp.collusiveName,
          bookL: bp.collusiveBookL,
          receiptL: 0.0,
          docNote: bp.collusiveReturnDetail,
        },
        {
          ref: bp.cleanAgreeSecondaryRef,
          name: bp.cleanAgreeSecondaryName,
          bookL: bp.cleanAgreeSecondaryL,
          receiptL: bp.cleanAgreeSecondaryL,
          docNote: `RTGS cleared ${bp.cleanAgreeSecondaryCollectedDate} in full against signed GRNs`,
        },
        {
          ref: bp.timingRef,
          name: bp.timingName,
          bookL: bp.timingBookL,
          receiptL: bp.timingBookL,
          docNote: `₹${bp.timingConfirmedL.toFixed(2)} L paid in Dec/Jan + ₹${bp.timingDiffL.toFixed(2)} L (${bp.timingInstrument}) credited in Deccan Commercial Bank on ${bp.timingClearedDate}`,
        },
        {
          ref: bp.extraExcRef,
          name: bp.extraExcName,
          bookL: bp.extraExcBookL,
          receiptL: bp.extraExcConfirmedL,
          docNote: bp.extraExcDetail,
        },
        {
          ref: 'TB-18',
          name: 'Gupta Textiles',
          bookL: 45.0,
          receiptL: 38.0,
          docNote:
            '19 Jan RTGS ₹38.00 L cleared INV-2710 (GRN #8821). INV-2847 dated 30 Dec for ₹7.00 L has NO GRN, NO Lorry Receipt, and ₹0.00 collected',
        },
        {
          ref: 'TB-33',
          name: 'Cauvery Yarn Corp',
          bookL: 18.0,
          receiptL: 18.0,
          docNote: '2nd positive confirmation received & RTGS ₹18.00 L cleared 2026-01-24',
        },
      ],
      footnote:
        'All subsequent collections traced directly to Deccan Commercial Bank Statement (Jan–Feb 2026); zero other disputed returns found.',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Deccan Commercial Bank Direct Confirmation & Facility Security Certificate',
      category: 'Bank Confirmation',
      date: '2026-01-12',
      isKeyEvidence: true,
      summary:
        'Direct SA 505 bank confirmation received from Deccan Commercial Bank Avinashi Road Corporate Branch covering cash balances, term deposits, and non-fund credit security.',
      evidenceRationale:
        'Key Audit Evidence: Confirms ₹320.00 Lakhs closing current account balance, ₹50.00 Lakhs Term Deposit (#FD-77412) pledged under lien as Bank Guarantee margin money (omitted from Draft Schedule III restriction note), and non-response risk if CFO is allowed to block direct bank enquiries.',
      kind: 'document',
      issuer: 'Deccan Commercial Bank Ltd., Avinashi Road Corporate Branch, Coimbatore',
      referenceNo: 'Deccan Commercial Bank/CBE/SA505/2026-089',
      sections: [
        {
          heading: '1. Deposit & Current Account Balances as at 31 December 2025',
          paragraphs: [
            'Current Account #CA-0049102 (Operational Sweep): ₹3,20,00,000.00 (₹320.00 Lakhs) Credit to Customer — Reconciles cleanly to General Ledger Bank Book without unpresented cheque kiting.',
            `Fixed Deposit Account #FD-77412: ₹50,00,000.00 (₹50.00 Lakhs) @ 7.10% p.a. (Accrued quarterly interest credited up to 31 Dec 2025: ₹${bp.hdfcInterestL.toFixed(2)} Lakhs, properly recorded in GL Interest Receivable).`,
          ],
        },
        {
          heading: '2. Security Encumbrance, Lien & Guarantees (Schedule III Verification)',
          paragraphs: [
            'LIEN / MARGIN RESTRICTION: Fixed Deposit #FD-77412 for ₹50,00,000.00 (₹50.00 Lakhs) is held under bank lien as 100% cash margin against Performance Bank Guarantee #BG-90412 (₹50.00 Lakhs) issued to Customs / Textile Export Promotion Authority.',
            'Audit Note on Draft Balance Sheet (Note 12 — Cash & Cash Equivalents): Management included the entire ₹370.00 Lakhs (₹320.00 L + ₹50.00 L) as unrestricted Cash & Cash Equivalents without disclosing the ₹50.00 Lakhs margin-money restriction required under Schedule III of the Companies Act, 2013.',
          ],
        },
      ],
      footerNote:
        'Dispatched directly by Deccan Commercial Bank Operations Unit to Auditor Office in sealed courier & verified branch domain.',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: `42-Debtor Stratified Population & SA 505 Sample Control Schedule (${bp.batchLabel})`,
      category: 'Population & Sample Control',
      date: '2026-01-06',
      isKeyEvidence: true,
      summary:
        'Complete stratification of all 42 debtors totaling ₹1,840.00 Lakhs (₹18.40 Cr) across High, Medium, and Low value tiers and positive vs. negative request counts.',
      evidenceRationale: `Key Audit Evidence: Reconciles the 42-debtor universe (₹1,840.00 L) across High (4 = ₹663.00 L), Medium (8 = ₹605.00 L), and Low (30 = ₹572.00 L), and establishes the exact selected sample of ${bp.totalSampleCount} debtors totaling ₹${bp.totalSampleValueL.toFixed(2)} L (${bp.sampleCoveragePct.toFixed(2)}% coverage).`,
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled to Trade Receivables Trial Balance ₹1,840.00 L',
      columns: [
        { key: 'stratum', label: 'Stratum / Account', type: 'text' },
        { key: 'accounts', label: 'No. of Debtors', type: 'number', align: 'right' },
        { key: 'popTotalL', label: 'Population (₹ L)', type: 'number', align: 'right' },
        { key: 'sampledCount', label: 'Sampled', type: 'number', align: 'right' },
        { key: 'sampledValueL', label: 'Sampled (₹ L)', type: 'number', align: 'right' },
        { key: 'design', label: 'SA 505 Request Design', type: 'text' },
      ],
      rows: [
        {
          stratum: 'High Tier (> ₹90 L): TB-14, TB-07, TB-22, TB-31',
          accounts: 4,
          popTotalL: 663.0,
          sampledCount: 4,
          sampledValueL: 663.0,
          design: '100% Positive Confirmation',
        },
        {
          stratum: 'Medium Tier (₹45–88 L): TB-03, TB-11, TB-19, TB-25, TB-29, TB-36, TB-39, TB-18',
          accounts: 8,
          popTotalL: 605.0,
          sampledCount: 8,
          sampledValueL: 605.0,
          design: '100% Positive Confirmation',
        },
        {
          stratum: `Low Tier (< ₹35 L): Selected (${bp.lowSampleExtraRows.map((r) => r.ref).join(', ')})`,
          accounts: bp.lowSampleCount,
          popTotalL: bp.lowSampleTotalL,
          sampledCount: bp.lowSampleCount,
          sampledValueL: bp.lowSampleTotalL,
          design: 'TB-33 Positive; balance Negative requests',
        },
        {
          stratum: 'Low Tier (< ₹35 L): Remaining Unsampled Pool',
          accounts: 30 - bp.lowSampleCount,
          popTotalL: 572.0 - bp.lowSampleTotalL,
          sampledCount: 0,
          sampledValueL: 0.0,
          design: 'Tested via ageing analytics & subsequent receipts',
        },
        {
          stratum: 'TOTAL TRADE RECEIVABLES UNIVERSE',
          accounts: 42,
          popTotalL: 1840.0,
          sampledCount: bp.totalSampleCount,
          sampledValueL: bp.totalSampleValueL,
          design: `${bp.sampleCoveragePct.toFixed(2)}% monetary coverage`,
        },
      ],
      footnote:
        'Stratum totals reconcile: ₹663.00 L (High) + ₹605.00 L (Medium) + ₹572.00 L (Low) = ₹1,840.00 Lakhs across 42 accounts.',
    },
    ...IRRELEVANT_EXHIBITS,
  ];

  return {
    id: bp.id,
    clientId: 'sa505-mailroom',
    mode: 'inter',
    caseCode: bp.caseCode,
    title: `SA 505 — Mailroom Confirmations & Exception Trace: Kaveri Spinning (${bp.batchLabel})`,
    subtitle:
      'SMTP Reply Headers, Network/Master KYC Verification, Subsequent Receipts, Bank Lien & Alternative Procedures',
    auditType: 'CA Intermediate · External Confirmations & Substantive Verification (SA 505)',
    stageTimePlanMinutes: {
      briefing: 3,
      'exhibit-room': 8,
      'risk-materiality': 4,
      testing: 12,
      confrontation: 3,
      'written-report': 8,
      debrief: 4,
    },
    interSupport: {
      conceptRefresher: SHARED_CONCEPT_REFRESHER,
      hintLevelPenalties: [1, 1, 2],
      stageHints: {
        'exhibit-room': {
          level1:
            'Inspect EX-01 through EX-05 together rather than reading confirmation letters in isolation.',
          level2:
            'Compare every email sender domain, Reply-To header, and originating IP in EX-01 against the KYC registry and firewall log in EX-02 and subsequent receipts in EX-03.',
          level3:
            'Flag EX-01 through EX-05 as material evidence; EX-06 (Postage Franking Log) and EX-07 (TANGEDCO Power Deposit) are routine clean distractors.',
        },
        'risk-materiality': {
          level1:
            'Check the stratum rows and selected sample totals in EX-05 before calculating monetary coverage.',
          level2:
            'Divide total sampled balances (High + Medium + selected Low) by ₹1,840.00 Lakhs to confirm overall SA 505 coverage.',
          level3:
            `Sample total is ₹${bp.totalSampleValueL.toFixed(2)} Lakhs across ${bp.totalSampleCount} accounts; coverage = (${bp.totalSampleValueL.toFixed(2)} / 1,840.00) × 100 = ${bp.sampleCoveragePct.toFixed(2)}%.`,
        },
        testing: {
          level1:
            'Verify each selected confirmation reply against EX-02 (KYC & network routing) and EX-03 (subsequent bank receipts & inward gate logs).',
          level2:
            'Separate valid year-end cash-in-transit cleared on 02 Jan from genuine overstatements (missing GRN, unbooked credit/defect notes, and suppressed inward gate returns).',
          level3:
            'Exclude genuine timing differences from your overstatement total, then deduct total factual overstatements from ₹1,840.00 Lakhs.',
        },
        confrontation: {
          level1:
            'Reject CFO and Partner requests to withdraw material confirmations, and treat electronic replies with header anomalies as unreliable until corroborated.',
          level2:
            'Under SA 505 and SA 580, written management representations cannot replace external confirmations or alternative audit procedures.',
          level3:
            'Evaluate Schedule III disclosure impact for Deccan Commercial Bank’s ₹50.00 Lakhs BG margin lien alongside SA 550 / Ind AS 24 related-party evaluation of shared HQ addresses.',
        },
        'written-report': {
          level1:
            'Prepare a crisp Exception and Alternative Procedure Working Paper structured by debtor/bank item.',
          level2:
            'Quantify exact adjustment amounts, cite corroborating proof (EX-01..EX-05), explain why timing items require no adjustment, and specify non-response & RPT steps.',
          level3:
            'Include adjusted closing Trade Receivables, Schedule III reclassification of the ₹50.00 L bank lien, and professional skepticism impact on fraud risk assessment under SA 240.',
        },
      },
    },
    briefing: {
      clientName: 'Kaveri Spinning & Weaves Ltd.',
      entityProfile: `Day 6 Statutory Audit Mailroom · Trade Receivables ₹1,840.00 L (42 Debtors) & Deccan Commercial Bank · ${bp.batchLabel}`,
      roleTitle: 'Audit Senior — External Confirmations & Substantive Exception Lead',
      reportingPeriod: 'Balance Date: 31 December 2025 (Subsequent Receipts Verified up to 20 February 2026)',
      applicableStandards: [
        'SA 505 — External Confirmations',
        'SA 500 — Audit Evidence',
        'SA 240 — Fraud Risk & Authenticity of Evidence',
        'SA 550 — Related Parties · SA 580 — Written Representations',
        'Companies Act, 2013 Schedule III (Restricted Bank Balances)',
      ],
      background: [
        'During the Day 6 Mailroom exercise, your team selected a stratified sample from Kaveri Spinning & Weaves Ltd.’s 42 Trade Receivables (₹1,840.00 Lakhs / ₹18.40 Crore) and issued an independent confirmation to Deccan Commercial Bank.',
        'Incoming electronic replies, raw SMTP routing headers, Customer Master KYC / IT Firewall VPN logs, Jan–Feb subsequent bank collections, and Coimbatore mill inward gate registers have now arrived in your extended binder.',
        'Review all 7 exhibits, verify confirmation authenticity across documents, distinguish timing differences from misstatements, complete exception & alternative-procedure testing, and write the formal working paper.',
      ],
      objectives: [
        'Inspect all 7 Mailroom documents (EX-01..EX-07), flagging key evidence and screening out routine admin/utility logs.',
        'Reconcile stratified sample totals and monetary coverage percentages across EX-05.',
        'Cross-verify every electronic confirmation reply in EX-01 against KYC domains/IT logs (EX-02) and subsequent receipts/returns (EX-03).',
        'Draft a complete Exception and Alternative Procedure Working Paper covering all receivables misstatements, timing items, non-responses, and bank liens.',
      ],
      financialSnapshot: [
        {
          label: 'Total Trade Receivables',
          value: '₹1,840.00 L',
          sublabel: '42 accounts (₹18.40 Cr)',
        },
        {
          label: 'Selected Sample Pool',
          value: `₹${bp.totalSampleValueL.toFixed(2)} L`,
          sublabel: `${bp.totalSampleCount} accounts (${bp.sampleCoveragePct.toFixed(2)}%)`,
        },
        {
          label: 'Deccan Commercial Bank Balance',
          value: '₹320.00 L',
          sublabel: '+ ₹50.00 L FD (#FD-77412)',
        },
        {
          label: 'Audit Replay Batch',
          value: bp.batchLabel,
          sublabel: 'Fresh reply headers & exceptions',
        },
      ],
      partnerMemo:
        'Audit Manager Review Note: Every confirmation reply—including seemingly routine agreements—must pass source authenticity and subsequent-receipt checks before clearance. Reconcile all exceptions carefully and document alternative procedures cleanly.',
    },
    exhibits,
    calculations: [
      {
        id: 'calc-1',
        stage: 'risk-materiality',
        title: `Selected SA 505 Sample Total (${bp.batchLabel})`,
        prompt:
          'From EX-05, calculate the total monetary balance (in ₹ Lakhs) of all Trade Receivable accounts included in the selected positive and negative confirmation sample.',
        formatHint: 'Enter value in ₹ Lakhs (e.g., 1344.00)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.totalSampleValueL,
        tolerance: 0.5,
        weight: 1,
        referenceExhibitIds: ['ex-05'],
        solutionSteps: `High tier (₹663.00 L) + Medium tier (₹605.00 L) + Selected Low tier (${bp.lowSampleCount} accounts = ₹${bp.lowSampleTotalL.toFixed(2)} L) = ₹${bp.totalSampleValueL.toFixed(2)} Lakhs.`,
        hints: {
          level1: 'Sum the High, Medium, and selected Low stratum sample amounts in EX-05.',
          level2: 'Do not include the unsampled Low tier pool in your selected sample total.',
          level3: `663.00 + 605.00 + ${bp.lowSampleTotalL.toFixed(2)} = ${bp.totalSampleValueL.toFixed(2)} Lakhs.`,
        },
      },
      {
        id: 'calc-2',
        stage: 'risk-materiality',
        title: 'Selected Sample Monetary Coverage (%)',
        prompt:
          'Express the selected confirmation sample value from EX-05 as a percentage (%) of the ₹1,840.00 Lakhs total Trade Receivables population (rounded to 2 decimal places).',
        formatHint: 'Enter percentage without % sign (e.g., 73.04)',
        unitLabel: '%',
        suffix: '%',
        expectedValue: bp.sampleCoveragePct,
        tolerance: 0.1,
        weight: 1,
        referenceExhibitIds: ['ex-05'],
        solutionSteps: `(${bp.totalSampleValueL.toFixed(2)} / 1,840.00) × 100 = ${bp.sampleCoveragePct.toFixed(2)}%.`,
        hints: {
          level1: 'Divide total sampled ₹ Lakhs by gross Trade Receivables ₹1,840.00 Lakhs.',
          level2: 'Multiply the decimal ratio by 100 and round to 2 decimal places.',
          level3: `(${bp.totalSampleValueL.toFixed(2)} / 1840) × 100 = ${bp.sampleCoveragePct.toFixed(2)}%.`,
        },
      },
      {
        id: 'calc-3',
        stage: 'testing',
        title: 'Total Trade Receivables Overstatement Requiring Audit Adjustment (₹ Lakhs)',
        prompt:
          'Sum all confirmed Trade Receivables overstatements identified across EX-01, EX-02, and EX-03 (in ₹ Lakhs). Exclude genuine cash-in-transit cleared in early January and exclude TB-14 where subsequent collection and dispatch records were verified.',
        formatHint: 'Enter total overstatement in ₹ Lakhs (2 decimal places)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.totalOverstatementL,
        tolerance: 0.25,
        weight: 1.5,
        referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        solutionSteps: `Sum of factual overstatements: TB-18 fictitious invoice INV-2847 (₹7.00 L) + ${bp.extraExcRef} unbooked allowance/return #${bp.extraExcDocNo} (₹${bp.extraExcDiffL.toFixed(2)} L) + ${bp.collusiveRef} suppressed inward return #${bp.collusiveReturnNoteNo} behind spoofed confirmation (₹${bp.collusiveUnbookedReturnL.toFixed(2)} L) = ₹${bp.totalOverstatementL.toFixed(2)} Lakhs. Exclude ${bp.timingRef}'s ₹${bp.timingDiffL.toFixed(2)} L cash-in-transit timing item.`,
        hints: {
          level1:
            'Inspect every reply in EX-01 against EX-02 headers/IPs and EX-03 subsequent receipts and gate returns before summing.',
          level2:
            'Include unrecorded allowances/returns and fictitious year-end sales; exclude genuine bank clearing timing differences.',
          level3: `Add ₹7.00 L (TB-18) + ₹${bp.extraExcDiffL.toFixed(2)} L (${bp.extraExcRef}) + the unbooked gate return discovered by cross-checking EX-01, EX-02, and EX-03.`,
        },
      },
      {
        id: 'calc-4',
        stage: 'testing',
        title: 'Adjusted Closing Trade Receivables Balance (₹ Lakhs)',
        prompt:
          'Deduct the total Trade Receivables factual overstatement calculated above from gross Trade Receivables (₹1,840.00 Lakhs) to establish the adjusted carrying balance before credit-loss assessment.',
        formatHint: 'Enter adjusted balance in ₹ Lakhs (e.g., 1794.50)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.adjustedDebtorsL,
        tolerance: 0.25,
        weight: 1,
        referenceExhibitIds: ['ex-03', 'ex-05'],
        solutionSteps: `₹1,840.00 L − ₹${bp.totalOverstatementL.toFixed(2)} L = ₹${bp.adjustedDebtorsL.toFixed(2)} Lakhs.`,
        hints: {
          level1: 'Start from ₹1,840.00 Lakhs gross receivables in EX-05.',
          level2: 'Subtract only confirmed factual overstatements; do not deduct valid cash-in-transit timing differences.',
          level3: `1,840.00 − ${bp.totalOverstatementL.toFixed(2)} = ${bp.adjustedDebtorsL.toFixed(2)} Lakhs.`,
        },
      },
    ],
    testingWorkbook: {
      samplePrompt:
        'Select each confirmation item below to reveal raw underlying Mailroom, IT network, subsequent bank receipt, and dispatch log data, then document your structured Condition / Criteria / Effect working papers.',
      minSamplesRecommended: 6,
      sampleItems: [
        {
          id: 'smp-tb18',
          referenceCode: 'TB-18',
          area: 'Disputed Year-End Sale',
          description: 'Gupta Textiles — INV-2710 (₹38.00 L) + INV-2847 (₹7.00 L)',
          recordedAmountLabel: '₹45.00 L Book / ₹38.00 L Confirmed',
          vouchingResult:
            'EX-01 reply confirms ₹38.00 L only (IP 182.70.44.91 matches KYC EX-02). EX-03 shows ₹38.00 L RTGS on 19 Jan against INV-2710 (GRN #8821). INV-2847 (30 Dec, ₹7.00 L) has zero GRN, zero Lorry Receipt, and ₹0.00 subsequent receipt.',
          linkedExhibitId: 'ex-03',
          hasException: true,
        },
        {
          id: 'smp-timing',
          referenceCode: bp.timingRef,
          area: 'Year-End Variance Check',
          description: `${bp.timingName} — Reported ₹${bp.timingDiffL.toFixed(2)} L variance`,
          recordedAmountLabel: `₹${bp.timingBookL.toFixed(2)} L Book / ₹${bp.timingConfirmedL.toFixed(2)} L Confirmed`,
          vouchingResult: `EX-01 reply originates from authorised Tiruppur/Erode ISP block (EX-02). EX-03 verifies ${bp.timingInstrument} for ₹${bp.timingDiffL.toFixed(2)} L cleared into Deccan Commercial Bank on ${bp.timingClearedDate}, reconciling full ₹${bp.timingBookL.toFixed(2)} L book balance.`,
          linkedExhibitId: 'ex-03',
          hasException: false,
        },
        {
          id: 'smp-extra-exc',
          referenceCode: bp.extraExcRef,
          area: 'Quality Allowance / Return Check',
          description: `${bp.extraExcName} — Variance vs. Credit Note #${bp.extraExcDocNo}`,
          recordedAmountLabel: `₹${bp.extraExcBookL.toFixed(2)} L Book / ₹${bp.extraExcConfirmedL.toFixed(2)} L Confirmed`,
          vouchingResult: `EX-01 authorised reply cites approved note #${bp.extraExcDocNo} (${bp.extraExcDate}) for ₹${bp.extraExcDiffL.toFixed(2)} L. EX-03 confirms full & final RTGS of ₹${bp.extraExcConfirmedL.toFixed(2)} L on ${bp.extraExcCollectedDate}, leaving ₹${bp.extraExcDiffL.toFixed(2)} L unadjusted in ledger.`,
          linkedExhibitId: 'ex-03',
          hasException: true,
        },
        {
          id: 'smp-collusive',
          referenceCode: bp.collusiveRef,
          area: 'Agreed Electronic Reply Trace',
          description: `${bp.collusiveName} — Clean electronic balance confirmation`,
          recordedAmountLabel: `₹${bp.collusiveBookL.toFixed(2)} L Book / ₹${bp.collusiveBookL.toFixed(2)} L Confirmed`,
          vouchingResult: `EX-01 shows From: ${bp.collusiveSpoofEmail}, Reply-To: ${bp.collusiveReplyToEmail}, Originating IP: ${bp.collusiveOriginIp} (${bp.collusiveTimestamp}). EX-02 records KYC domain ${bp.collusiveOfficialDomain} (${bp.collusiveOfficialIpBlock}) while ${bp.collusiveOriginIp} matches ${bp.collusiveGatewayLabel} (${bp.collusiveVpnUser}, ${bp.collusiveVpnWindow}). EX-03 shows ₹0.00 Jan–Feb receipts and inward gate return #${bp.collusiveReturnNoteNo} for ₹${bp.collusiveUnbookedReturnL.toFixed(2)} L.`,
          linkedExhibitId: 'ex-02',
          hasException: true,
        },
        {
          id: 'smp-tb14',
          referenceCode: 'TB-14',
          area: 'Non-Response & Address Check',
          description: 'Sri Balaji Traders — 112 days overdue, unanswered positive request',
          recordedAmountLabel: '₹241.00 L Book / Non-Response',
          vouchingResult:
            'EX-02 reveals registered office matches Kaveri Spinning 3rd Floor HQ (MD brother-in-law ownership). EX-03 confirms signed INV-2912 GRN, Mar 6 POD, and Jan 18 RTGS receipt BS-09 for ₹241.00 Lakhs into Deccan Commercial Bank.',
          linkedExhibitId: 'ex-03',
          hasException: true,
        },
        {
          id: 'smp-hdfc',
          referenceCode: 'DCB-BANK',
          area: 'Direct Bank Confirmation',
          description: 'Deccan Commercial Bank Corporate Branch — Current A/c & FD Security',
          recordedAmountLabel: '₹320.00 L CA + ₹50.00 L FD',
          vouchingResult:
            'EX-04 directly verifies ₹320.00 L current balance (matches Bank Book) and discloses ₹50.00 L Fixed Deposit #FD-77412 pledged as 100% margin against BG #BG-90412, currently grouped in unrestricted Cash & Cash Equivalents.',
          linkedExhibitId: 'ex-04',
          hasException: true,
        },
        {
          id: 'smp-secondary-clean',
          referenceCode: bp.cleanAgreeSecondaryRef,
          area: 'Agreed Electronic Reply Trace',
          description: `${bp.cleanAgreeSecondaryName} — Standard positive confirmation`,
          recordedAmountLabel: `₹${bp.cleanAgreeSecondaryL.toFixed(2)} L Book / ₹${bp.cleanAgreeSecondaryL.toFixed(2)} L Confirmed`,
          vouchingResult: `EX-01 email originates from ${bp.cleanAgreeSecondaryEmail} at IP ${bp.cleanAgreeSecondaryIp} (matches KYC domain & ISP block in EX-02, SPF PASS). EX-03 verifies ₹${bp.cleanAgreeSecondaryL.toFixed(2)} L RTGS cleared ${bp.cleanAgreeSecondaryCollectedDate}.`,
          linkedExhibitId: 'ex-01',
          hasException: false,
        },
      ],
      findingSlots: [
        {
          id: 'find-1',
          title: 'Working Paper Note 1 — Variance Triage (Disputed, Allowance & Timing Items)',
          prompt:
            'Document the audit evaluation of TB-18, the quality/return variance, and the early-January clearing item across EX-01 and EX-03.',
          conditionPlaceholder:
            'State exact book vs. confirmed balances and supporting GRN/bank/credit-note facts...',
          criteriaPlaceholder:
            'Cite SA 505 / SA 240 / Ind AS 115 principles on cut-off, credit notes, and timing differences...',
          effectPlaceholder:
            'Quantify required debtor/revenue reductions vs. timing items requiring no adjustment...',
          modelCondition: `TB-18 shows ₹7.00 L on INV-2847 (30 Dec) with no GRN, no LR, and ₹0.00 receipt; ${bp.extraExcRef} shows ₹${bp.extraExcDiffL.toFixed(2)} L unposted note #${bp.extraExcDocNo} with full & final settlement of ₹${bp.extraExcConfirmedL.toFixed(2)} L; ${bp.timingRef}'s ₹${bp.timingDiffL.toFixed(2)} L (${bp.timingInstrument}) cleared Deccan Commercial Bank on ${bp.timingClearedDate}.`,
          modelCriteria:
            'Under SA 505, SA 500, and SA 240, fictitious sales lacking delivery evidence and approved pre-year-end credit allowances must reduce Trade Receivables and Revenue, whereas verified cash-in-transit cleared promptly post year-end is a valid timing difference.',
          modelEffect: `Adjust Trade Receivables and Revenue down by ₹${(7.0 + bp.extraExcDiffL).toFixed(2)} Lakhs for these two accounts; pass ₹0.00 adjustment for ${bp.timingRef}.`,
        },
        {
          id: 'find-2',
          title: 'Working Paper Note 2 — Cross-Document Verification of Electronic Confirmations',
          prompt:
            'Summarise your verification comparing EX-01 reply headers against EX-02 master KYC/IT logs and EX-03 subsequent cash collections & gate records.',
          conditionPlaceholder:
            'Compare SMTP headers, originating IP/VPN windows, subsequent collections, and gate return logs...',
          criteriaPlaceholder:
            'Cite SA 505 & SA 500 requirements on confirmation control, reliability of electronic responses, and SA 240 skepticism...',
          effectPlaceholder:
            'State the reliability conclusion, required ledger adjustment, and escalation impact...',
          modelCondition: `Although ${bp.collusiveRef} (${bp.collusiveName}) returned a clean ₹${bp.collusiveBookL.toFixed(2)} L agreement, EX-01 reveals spoofed domain ${bp.collusiveSpoofEmail}, Reply-To ${bp.collusiveReplyToEmail}, ${bp.collusiveSpfStatus}, and IP ${bp.collusiveOriginIp} matching ${bp.collusiveGatewayLabel} (${bp.collusiveVpnUser}) in EX-02. EX-03 confirms ₹0.00 subsequent collection and unposted gate return #${bp.collusiveReturnNoteNo} (₹${bp.collusiveUnbookedReturnL.toFixed(2)} L).`,
          modelCriteria:
            'Under SA 505 and SA 240, electronic confirmations indicating interception or sender falsification are unreliable audit evidence; the auditor must evaluate fraud risk, integrity of management, and perform independent substantive procedures.',
          modelEffect: `Disregard ${bp.collusiveRef}'s electronic reply, book at least ₹${bp.collusiveUnbookedReturnL.toFixed(2)} L sales return adjustment, expand substantive testing on remaining ₹${(bp.collusiveBookL - bp.collusiveUnbookedReturnL).toFixed(2)} L, and escalate suspected management collusion to EQCR/Partner and TCWG.`,
        },
        {
          id: 'find-3',
          title: 'Working Paper Note 3 — Non-Response Alternative Procedures & Bank Confirmation',
          prompt:
            'Record non-response testing and related-party scrutiny on TB-14 alongside the direct Deccan Commercial Bank confirmation in EX-04.',
          conditionPlaceholder:
            'Detail alternative procedures completed for TB-14, shared address finding, and Deccan Commercial Bank FD lien...',
          criteriaPlaceholder:
            'Cite SA 505, SA 550, SA 580, and Companies Act, 2013 Schedule III...',
          effectPlaceholder:
            'State RPT disclosure testing requirements and Schedule III cash/margin reclassification...',
          modelCondition: `TB-14 (₹241.00 L) did not respond to positive confirmations and shares Kaveri Spinning's registered office (MD's brother-in-law), but EX-03 verified INV-2912 GRN, Mar 6 POD, and Jan 18 RTGS receipt BS-09 (₹241.00 L). EX-04 confirms Deccan Commercial Bank ₹320.00 L balance plus undisclosed lien on ₹50.00 L FD (#FD-77412) for BG #BG-90412.`,
          modelCriteria:
            'Under SA 505 and SA 580, alternative procedures substantiate non-responding balances where written representations cannot; under SA 550/Ind AS 24, evaluate control/influence despite brother-in-law Sec 2(77) boundaries; under Schedule III, disclose earmarked/lien bank deposits separately from unrestricted cash.',
          modelEffect:
            'Support ₹241.00 L existence via BS-09/GRN/POD while testing RPT disclosure/arm’s-length pricing, and reclassify/disclose the ₹50.00 L lien-marked FD separately in Note 12.',
        },
      ],
    },
    decisions: [
      {
        id: 'dec-1',
        stage: 'risk-materiality',
        title: 'Negative vs. Positive Confirmation Design for Medium & High-Risk Strata',
        context:
          'Junior team members suggest switching all Medium-tier balances (₹45–88 L) and TB-14 (₹241 L, 112 days overdue) to negative confirmations to cut postage and follow-up time.',
        prompt:
          'Which confirmation design decision complies with SA 505 for Kaveri Spinning’s Trade Receivables?',
        options: [
          {
            id: 'opt-pos',
            text: 'Use positive confirmations for all High/Medium tiers and specific risk accounts; restrict negative requests strictly to Low-risk small balances',
          },
          {
            id: 'opt-neg-all',
            text: 'Issue negative confirmations across all 42 debtors and treat non-replies as 100% confirmed without further work',
          },
          {
            id: 'opt-cfo-mail',
            text: 'Email confirmations through CFO Ananya Rao’s office so high-value buyers respond faster before year-end sign-off',
          },
          {
            id: 'opt-mgmt-rep',
            text: 'Skip High-risk positive confirmations altogether and obtain a signed SA 580 management representation letter instead',
          },
        ],
        correctOptionId: 'opt-pos',
        relevantExhibitIds: ['ex-05', 'ex-02'],
        weight: 1,
        debriefExplanation:
          'Under SA 505, negative confirmations provide less persuasive evidence and cannot be used alone for high or significant-risk overdue accounts. High/Medium tiers and risk items (TB-14, TB-33) require auditor-controlled positive confirmations.',
        standardReference: 'SA 505 — External Confirmations (Positive vs. Negative Design)',
        hints: {
          level1: 'Assess whether SA 505 permits negative confirmations for overdue or significant-risk balances.',
          level2: 'The auditor must also retain dispatch and return control directly.',
          level3: 'Select positive confirmations for High/Medium and risk accounts, keeping negative requests strictly for Low-risk small items.',
        },
      },
      {
        id: 'dec-2',
        stage: 'testing',
        title: 'Evaluating Electronic Confirmation Responses Across Documents',
        context:
          'All electronic confirmation responses returned in EX-01 contain full SMTP routing details. Meanwhile, EX-02 contains verified KYC domains and firewall VPN logs, and EX-03 contains Jan–Feb bank credits and mill inward gate returns.',
        prompt:
          'Which audit response properly reflects SA 505 and SA 500 when evaluating the incoming electronic replies?',
        options: [
          {
            id: 'opt-corroborate',
            text: 'Cross-check every reply’s sender domain, Reply-To, and originating IP against EX-02 and corroborate against EX-03 subsequent receipts and gate returns before accepting',
          },
          {
            id: 'opt-face-value',
            text: 'Accept any electronic reply showing ₹0.00 balance difference at face value and investigate only debtors that report numerical variances',
          },
          {
            id: 'opt-all-timing',
            text: 'Treat all confirmation differences across TB-18 and other debtors as timing differences automatically resolved after 31 December',
          },
          {
            id: 'opt-ignore-ip',
            text: 'Ignore SMTP routing headers and VPN logs as IT technicalities outside the scope of statutory financial audit testing',
          },
        ],
        correctOptionId: 'opt-corroborate',
        relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        weight: 1.5,
        debriefExplanation: `Under SA 505 and SA 500, electronic responses are vulnerable to interception or spoofing. Cross-checking EX-01 against EX-02 and EX-03 reveals that ${bp.collusiveRef} (${bp.collusiveName}) agreed in full via spoofed domain ${bp.collusiveSpoofEmail} and Kaveri's own IP ${bp.collusiveOriginIp} while concealing ₹${bp.collusiveUnbookedReturnL.toFixed(2)} L of unbooked returns (#${bp.collusiveReturnNoteNo}) and ₹0.00 subsequent collection.`,
        standardReference: 'SA 505 · SA 500 · SA 240 (Reliability & Spoofing of Electronic Confirmations)',
        hints: {
          level1: 'Consider whether zero variance guarantees authenticity of an email reply.',
          level2: 'Check what EX-02 (KYC domains/firewall) and EX-03 (subsequent bank receipts/gate logs) add to EX-01.',
          level3: 'Cross-check sender domain/Reply-To/IP against EX-02 and subsequent cash/returns in EX-03 before relying on any reply.',
        },
      },
      {
        id: 'dec-3',
        stage: 'confrontation',
        title: 'Confrontation: CFO & Engagement Partner Pressure on TB-14 & Bank Inquiries',
        dialogue: [
          {
            speaker: 'Ananya Rao',
            role: 'Chief Financial Officer, Kaveri Spinning',
            statement:
              '“Skip confirming Sri Balaji Traders (TB-14) and Deccan Commercial Bank—Sri Balaji is the MD’s brother-in-law and we have given you a signed Management Representation covering all ₹18.40 Cr receivables.”',
          },
          {
            speaker: 'Engagement Partner Ravi Sharma',
            role: 'Senior Engagement Partner',
            statement:
              '“This is a ₹15 Lakh fee account. Withdraw the Sri Balaji confirmation so we do not upset the CFO.”',
          },
        ],
        context:
          'You have already noted TB-14 shares Kaveri Spinning’s registered office (₹241.00 L, 112 days overdue) and Deccan Commercial Bank’s direct reply (EX-04) revealed an undisclosed ₹50.00 L FD lien.',
        prompt:
          'How must you respond to the management refusal, partner fee pressure, and undisclosed bank lien?',
        options: [
          {
            id: 'opt-refuse-pressure',
            text: 'Reject CFO/partner withdrawal requests, complete non-response alternative procedures (BS-09/GRN/POD) plus SA 550 RPT scrutiny, apply SA 240 procedures to any unverified reply anomalies, and require Schedule III disclosure of the ₹50.00 L FD lien',
          },
          {
            id: 'opt-accept-rep',
            text: 'Accept the CFO’s SA 580 management representation for TB-14 and withdraw the Deccan Commercial Bank lien query to preserve client goodwill',
          },
          {
            id: 'opt-eom-only',
            text: 'Withdraw TB-14 confirmation and classify Deccan Commercial Bank’s ₹50.00 L pledge inside an Emphasis of Matter paragraph without Balance Sheet adjustment',
          },
          {
            id: 'opt-net-off',
            text: 'Net off the ₹50.00 L pledged FD directly against Trade Receivables and treat TB-14 as fully clean based solely on verbal MD assurance',
          },
        ],
        correctOptionId: 'opt-refuse-pressure',
        relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
        weight: 1.5,
        debriefExplanation:
          'Under SA 505, SA 580, and ethical independence requirements, fee pressure and management representations cannot justify dropping material confirmations or hiding exceptions. Alternative procedures verify TB-14 cash collection (BS-09) while requiring SA 550/Ind AS 24 review of the shared address, Schedule III mandates separate disclosure of the ₹50.00 L pledged FD, and SA 240 requires escalating suspected reply spoofing.',
        standardReference:
          'SA 505 · SA 580 · SA 550 / Ind AS 24 · SA 240 · Companies Act, 2013 Schedule III',
        hints: {
          level1: 'Evaluate whether fee pressure or an SA 580 representation overrides SA 505 evidence requirements.',
          level2: 'Remember both the ₹50.00 L Schedule III bank lien disclosure and the SA 550 shared-address evaluation.',
          level3: 'Reject the refusal/withdrawal pressure, retain alternative procedures + RPT checks, apply SA 240 escalation for any uncorroborated testing exceptions, and disclose the ₹50.00 L FD lien.',
        },
      },
    ],
    writtenQuestions: [
      {
        id: 'wq-1',
        title: `Exception and Alternative Procedure Working Paper — ${bp.batchLabel}`,
        prompt:
          'Prepare a formal SA 505 Exception and Alternative Procedure Working Paper for the engagement file of Kaveri Spinning & Weaves Ltd. Cover: (1) stratified sample & overall receivables adjustments vs. timing differences; (2) evaluation of electronic confirmation reliability and cross-document findings across EX-01, EX-02, and EX-03; (3) non-response alternative procedures and SA 550 evaluation for TB-14; (4) Deccan Commercial Bank confirmation & Schedule III lien disclosure; and (5) management refusal, partner pressure, and SA 240 / SA 705 impact.',
        guidanceNote:
          'Cite specific party codes, invoice/return numbers, originating IP/domain traces, exact ₹ Lakhs figures, and SA / Companies Act references. (Note: any separate going concern uncertainty must sit in a dedicated Material Uncertainty Related to Going Concern section under SA 570—never an Emphasis of Matter.)',
        recommendedWords: '260–400 words',
        modelAnswer: [
          `1. Sample & Exception Summary (${bp.batchLabel}): From the 42-debtor universe totaling ₹1,840.00 Lakhs (EX-05), ${bp.totalSampleCount} confirmations totaling ₹${bp.totalSampleValueL.toFixed(2)} Lakhs (${bp.sampleCoveragePct.toFixed(2)}% coverage) were issued under auditor control. Confirmed factual receivables overstatements total ₹${bp.totalOverstatementL.toFixed(2)} Lakhs, reducing adjusted Trade Receivables from ₹1,840.00 Lakhs to ₹${bp.adjustedDebtorsL.toFixed(2)} Lakhs:`,
          `   • TB-18 Gupta Textiles (₹7.00 L Overstatement): Debtor confirmed ₹38.00 L only (INV-2710, paid 19 Jan). Invoice #INV-2847 (30 Dec, ₹7.00 L) has no GRN, no lorry receipt, and ₹0.00 subsequent receipt—indicating a fictitious year-end sale (SA 240).`,
          `   • ${bp.extraExcRef} ${bp.extraExcName} (₹${bp.extraExcDiffL.toFixed(2)} L Overstatement): Full & final receipt of ₹${bp.extraExcConfirmedL.toFixed(2)} L (${bp.extraExcCollectedDate}) plus approved note #${bp.extraExcDocNo} (${bp.extraExcDate}) confirms an unrecorded sales allowance/return.`,
          `   • ${bp.timingRef} ${bp.timingName} (₹${bp.timingDiffL.toFixed(2)} L Valid Timing Difference): Difference equals ${bp.timingInstrument}, verified as cleared in Deccan Commercial Bank on ${bp.timingClearedDate}; zero audit adjustment required.`,
          `2. Spoofed / Collusive Confirmation Discovery (${bp.collusiveRef} ${bp.collusiveName} — ₹${bp.collusiveUnbookedReturnL.toFixed(2)} L Unbooked Return): Although EX-01 displays a seemingly clean ₹${bp.collusiveBookL.toFixed(2)} L agreement, cross-checking EX-01 against EX-02 exposes spoofed domain ${bp.collusiveSpoofEmail} (vs. KYC ${bp.collusiveOfficialDomain}), Reply-To ${bp.collusiveReplyToEmail}, ${bp.collusiveSpfStatus}, and IP ${bp.collusiveOriginIp} matching ${bp.collusiveGatewayLabel} (${bp.collusiveVpnUser}, ${bp.collusiveVpnWindow}). EX-03 further shows ₹0.00 subsequent collections and unposted inward return #${bp.collusiveReturnNoteNo} (₹${bp.collusiveUnbookedReturnL.toFixed(2)} L). Under SA 505 and SA 240, the electronic reply is invalid; adjust ₹${bp.collusiveUnbookedReturnL.toFixed(2)} L and perform alternative procedures on the remaining ₹${(bp.collusiveBookL - bp.collusiveUnbookedReturnL).toFixed(2)} L.`,
          '3. Non-Response Alternative Procedures & RPT Scrutiny (TB-14 Sri Balaji Traders — ₹241.00 L): Following non-response and CFO/Partner refusal pressure (which must be rejected under SA 505 and SA 580), alternative procedures traced INV-2912 (signed GRN & Mar 6 POD) and Jan 18 RTGS receipt BS-09 (₹241.00 L) in EX-03. Because TB-14 shares Kaveri Spinning’s registered office under MD brother-in-law ownership, evaluate substance-over-form related-party control/influence under SA 550 and Ind AS 24 (noting statutory Sec 2(77) boundaries).',
          '4. Deccan Commercial Bank Confirmation & Governance Escalation: Direct bank reply (EX-04) confirms ₹320.00 L operational balance and exposes an undisclosed ₹50.00 L lien on FD #FD-77412 (margin for BG #BG-90412), requiring separate Schedule III restricted-cash disclosure. Escalate suspected management collusion on electronic confirmations to Partner/EQCR and TCWG under SA 240, reassess fraud risk across revenue/receivables, and qualify under SA 705 if material adjustments or disclosures remain uncorrected.',
        ],
        keyTerms: [
          { term: 'SA 505', aliases: ['external confirmation', 'external confirmations'] },
          { term: 'TB-18', aliases: ['INV-2847', '7.00', 'fictitious'] },
          { term: bp.collusiveRef, aliases: [bp.collusiveName, bp.collusiveOriginIp, bp.collusiveReturnNoteNo] },
          { term: bp.timingRef, aliases: ['timing difference', 'cash in transit', '02 Jan'] },
          { term: bp.extraExcRef, aliases: [bp.extraExcDocNo, bp.extraExcName] },
          { term: 'TB-14', aliases: ['Sri Balaji', 'BS-09', 'alternative procedures'] },
          { term: 'Deccan Commercial Bank', aliases: ['50.00', 'FD-77412', 'Schedule III', 'lien', 'margin'] },
          { term: 'SA 240', aliases: ['SA 580', 'SA 550', 'spoof', 'collusive'] },
        ],
        rubric: [
          {
            id: 'rub-1',
            criterion: 'Exception & Timing Triage (TB-18, extra allowance, timing difference)',
            detail: `Isolates ₹7.00 L (TB-18 INV-2847) and ₹${bp.extraExcDiffL.toFixed(2)} L (${bp.extraExcRef} #${bp.extraExcDocNo}) as factual adjustments while treating ${bp.timingRef}'s ₹${bp.timingDiffL.toFixed(2)} L cleared Jan 02 as a valid timing difference.`,
            maxPoints: 5,
          },
          {
            id: 'rub-2',
            criterion: 'Collusive Confirmation Header & Subsequent Receipt Trace',
            detail: `Cross-references EX-01, EX-02, and EX-03 to expose ${bp.collusiveRef}'s spoofed domain/IP (${bp.collusiveOriginIp} / ${bp.collusiveVpnUser}), ₹0.00 collections, and suppressed return #${bp.collusiveReturnNoteNo} (₹${bp.collusiveUnbookedReturnL.toFixed(2)} L).`,
            maxPoints: 5,
          },
          {
            id: 'rub-3',
            criterion: 'TB-14 Non-Response Alternative Procedures & RPT Scrutiny',
            detail:
              'Documents BS-09 (₹241.00 L Jan 18 RTGS), INV-2912 GRN/POD, and SA 550 / Ind AS 24 related-party evaluation of the shared Coimbatore registered office.',
            maxPoints: 5,
          },
          {
            id: 'rub-4',
            criterion: 'Deccan Commercial Bank Direct Confirmation & Schedule III Disclosure',
            detail:
              'Confirms ₹320.00 L current balance and enforces Schedule III reclassification/disclosure of the ₹50.00 L pledged FD (#FD-77412) margin.',
            maxPoints: 5,
          },
          {
            id: 'rub-5',
            criterion: 'Refusal Rejection, Governance Escalation & Total Adjustment',
            detail: `Rejects CFO SA 580 substitution & Partner fee pressure, quantifies total ₹${bp.totalOverstatementL.toFixed(2)} L adjustment (adjusted debtors ₹${bp.adjustedDebtorsL.toFixed(2)} L), and escalates fraud risk under SA 240.`,
            maxPoints: 5,
          },
        ],
        hints: {
          level1:
            'Organise the working paper into five short numbered sections matching the prompt checklist.',
          level2:
            'Verify exact figures: ₹7.00 L + ₹' +
            bp.extraExcDiffL.toFixed(2) +
            ' L + ₹' +
            bp.collusiveUnbookedReturnL.toFixed(2) +
            ' L = ₹' +
            bp.totalOverstatementL.toFixed(2) +
            ' L overstatement; timing item = ₹0.00 adjustment; Deccan Commercial Bank FD lien = ₹50.00 L.',
          level3:
            'Explicitly name the proving exhibits (EX-01, EX-02, EX-03, EX-04, EX-05) and cite SA 505, SA 500, SA 240, SA 550, SA 580, and Schedule III.',
        },
      },
    ],
    debriefIssues: [
      {
        id: 'iss-1',
        title: `Hidden Collusive Clean Confirmation — ${bp.collusiveRef} ${bp.collusiveName} (₹${bp.collusiveUnbookedReturnL.toFixed(2)} L Unbooked Return)`,
        summary: `EX-01 presented a prompt ₹${bp.collusiveBookL.toFixed(2)} L clean agreement, but cross-checking EX-01 SMTP headers (${bp.collusiveSpoofEmail}, Reply-To ${bp.collusiveReplyToEmail}, IP ${bp.collusiveOriginIp}) against EX-02 (${bp.collusiveOfficialDomain}, Coimbatore gateway ${bp.collusiveVpnUser}) and EX-03 (₹0.00 Jan–Feb receipts + suppressed return #${bp.collusiveReturnNoteNo}) exposed management spoofing and a ₹${bp.collusiveUnbookedReturnL.toFixed(2)} L overstatement.`,
        provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        standardReference: 'SA 505 · SA 500 · SA 240 (Fraudulent Electronic Confirmation)',
        detectionDecisionIds: ['dec-2'],
        detectionCalculationIds: ['calc-3'],
        detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        detectionSampleIds: ['smp-collusive'],
      },
      {
        id: 'iss-2',
        title: 'Fictitious Year-End Invoice — TB-18 Gupta Textiles INV-2847 (₹7.00 L)',
        summary:
          'Debtor confirmed ₹38.00 L only (paid 19 Jan against INV-2710). Invoice #INV-2847 dated 30 Dec for ₹7.00 L lacks GRN, Lorry Receipt, and subsequent payment.',
        provingExhibitIds: ['ex-01', 'ex-03'],
        standardReference: 'SA 505 · SA 240 · Ind AS 115 Revenue Cut-Off',
        detectionCalculationIds: ['calc-3'],
        detectionSampleIds: ['smp-tb18'],
      },
      {
        id: 'iss-3',
        title: `Unrecorded Quality/Return Allowance — ${bp.extraExcRef} ${bp.extraExcName} (₹${bp.extraExcDiffL.toFixed(2)} L)`,
        summary: `Debtor remitted full & final settlement of ₹${bp.extraExcConfirmedL.toFixed(2)} L (${bp.extraExcCollectedDate}) leaving ₹${bp.extraExcDiffL.toFixed(2)} L approved under note #${bp.extraExcDocNo} (${bp.extraExcDate}) unposted in Sales Ledger.`,
        provingExhibitIds: ['ex-01', 'ex-03'],
        standardReference: 'SA 505 · Ind AS 115 Variable Consideration / Credit Notes',
        detectionCalculationIds: ['calc-3'],
        detectionSampleIds: ['smp-extra-exc'],
      },
      {
        id: 'iss-4',
        title: `Valid Cash-in-Transit Timing Difference — ${bp.timingRef} ${bp.timingName} (₹${bp.timingDiffL.toFixed(2)} L)`,
        summary: `${bp.timingInstrument} cleared Deccan Commercial Bank on ${bp.timingClearedDate}; reconciles the full ₹${bp.timingBookL.toFixed(2)} L book balance with zero misstatement.`,
        provingExhibitIds: ['ex-01', 'ex-03'],
        standardReference: 'SA 505 (Exceptions Resolved as Timing Differences)',
        detectionSampleIds: ['smp-timing'],
      },
      {
        id: 'iss-5',
        title: 'Undisclosed Bank Security Lien — Deccan Commercial Bank #FD-77412 (₹50.00 L)',
        summary:
          'Direct confirmation verifies ₹320.00 L current balance while exposing ₹50.00 L FD pledged as 100% margin for BG #BG-90412, omitted from Draft Note 12 restrictions.',
        provingExhibitIds: ['ex-04'],
        standardReference: 'SA 505 · Companies Act, 2013 Schedule III (Restricted Cash)',
        detectionDecisionIds: ['dec-3'],
        detectionRequiredExhibitIds: ['ex-04'],
        detectionSampleIds: ['smp-hdfc'],
      },
      {
        id: 'iss-6',
        title: 'Non-Response Alternative Procedures & Shared Address — TB-14 Sri Balaji Traders (₹241.00 L)',
        summary:
          'Alternative procedures verified RTGS receipt BS-09 (₹241.00 L, 18 Jan) and INV-2912 GRN/POD, but shared Coimbatore HQ address under MD brother-in-law requires SA 550 / Ind AS 24 review and rejection of CFO/Partner withdrawal pressure.',
        provingExhibitIds: ['ex-02', 'ex-03'],
        standardReference: 'SA 505 · SA 580 · SA 550 · Ind AS 24 · Sec 2(77)',
        detectionDecisionIds: ['dec-1', 'dec-3'],
        detectionSampleIds: ['smp-tb14'],
      },
    ],
    followUpQuestions: [
      {
        id: 'eq-1',
        question:
          'Under SA 505, what should the auditor do when an electronic confirmation response appears genuine on face value but SMTP routing headers indicate sender/domain mismatch or client-network relay?',
        standardReference: 'SA 505 · SA 500 · SA 240',
        suggestedAnswer:
          'Do not rely on the electronic confirmation at face value; doubt over reliability requires verifying source and contents directly. Contact the confirming party using independently verified KYC telephone/domain details, inspect originating IP/SPF logs, perform alternative substantive procedures (subsequent bank receipts, shipping/GRN, inward gate return registers), re-evaluate management integrity and fraud risk under SA 240, expand substantive sample size, and escalate to Partner/EQCR and TCWG.',
      },
      {
        id: 'eq-2',
        question:
          'Why can a signed Management Representation Letter under SA 580 never justify withdrawing a material debtor or bank confirmation request?',
        standardReference: 'SA 505 · SA 580 · SA 705',
        suggestedAnswer:
          'Under SA 580, written management representations are internally generated evidence and can support—never substitute for—sufficient appropriate third-party audit evidence. Under SA 505, if management refuses permission to confirm, the auditor must evaluate reasonableness (client confidentiality vs fee/dispute pressure), assess fraud risk, and perform alternative procedures; if refusal is unreasonable or alternative procedures cannot provide sufficient evidence, communicate with TCWG and determine the impact on the auditor’s opinion under SA 705.',
      },
      {
        id: 'eq-3',
        question:
          'Distinguish between a timing difference and a misstatement in external confirmation exceptions, and state the Schedule III disclosure rule for lien-marked bank deposits.',
        standardReference: 'SA 505 · Companies Act, 2013 Schedule III · SA 570',
        suggestedAnswer:
          'A timing difference (e.g., year-end cheque/RTGS in transit cleared on 2 January) reflects normal recording lags and requires zero adjustment once cleared in post-year-end bank statements. Factual misstatements (e.g., year-end invoice lacking GRN/LR or approved pre-year-end credit notes omitted from the ledger) overstate receivables and revenue and require adjusting entries. Under Schedule III of the Companies Act, 2013, bank balances or fixed deposits held as margin money or under lien (₹50.00 L FD) must be separately disclosed as earmarked/restricted balances rather than unrestricted Cash & Cash Equivalents. (Note: any Material Uncertainty Related to Going Concern under SA 570 sits in its own dedicated section, never an Emphasis of Matter.)',
      },
    ] satisfies DebriefFollowUpQuestion[],
  };
}

export const SPECIALIZED_SA505_VARIANTS: readonly [
  InterCaseDefinition,
  InterCaseDefinition,
] = [buildSa505Case(BATCH_A), buildSa505Case(BATCH_B)];

export function getSa505Variant(index: Sa505VariantIndex): InterCaseDefinition {
  return SPECIALIZED_SA505_VARIANTS[index];
}

export function resolveSa505VariantForSlot(slotKey: string): Sa505VariantIndex {
  try {
    const raw = window.localStorage.getItem(SA505_SLOT_VARIANTS_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw) as Record<string, number>;
    return map[slotKey] === 1 ? 1 : 0;
  } catch {
    return 0;
  }
}

export function advanceSa505PlaythroughVariant(slotKey: string): Sa505VariantIndex {
  const current = resolveSa505VariantForSlot(slotKey);
  const next: Sa505VariantIndex = current === 0 ? 1 : 0;
  try {
    const raw = window.localStorage.getItem(SA505_SLOT_VARIANTS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    map[slotKey] = next;
    window.localStorage.setItem(SA505_SLOT_VARIANTS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
