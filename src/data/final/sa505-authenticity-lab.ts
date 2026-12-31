import type { FinalCaseDefinition } from './types';

export const SA505_AUTHENTICITY_LAB_CASE: FinalCaseDefinition = {
  id: 'sa505-authenticity-lab',
  clientId: 'ca-final-sa505',
  caseCode: 'FIN-SA505-AL',
  title: 'SA 505 — The Authenticity Lab',
  subtitle: 'Management Confirmation Refusal, Digital Spoof Forensics & Valuation Exceptions',
  auditType: 'SA 505 — External Confirmations & Digital Authenticity Audit',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },

  briefing: {
    clientName: 'Kaveri Spinning Mills Ltd.',
    entityProfile: 'Listed Vertically Integrated Yarn & Technical Textile Exporter · Coimbatore · ₹900.00 Cr Revenue',
    roleTitle: 'Engagement Manager (Statutory Audit)',
    reportingPeriod: 'FY 2025–26 (Year Ended 31 March 2026)',
    applicableStandards: [
      'SA 505 (External Confirmations — ¶8, ¶9, ¶10, ¶14, ¶17, ¶A13)',
      'SA 240 (Auditor’s Responsibilities Relating to Fraud)',
      'Ind AS 109 (Financial Instruments — Expected Credit Loss)',
      'Ind AS 115 (Variable Consideration & Credit Notes)',
      'SA 705 (Revised) (Modifications to the Opinion)',
      'SA 265 & Companies Act Sec. 143(12)',
    ],
    background: [
      'Kaveri Spinning Mills Ltd. reports FY 2025–26 Revenue of ₹900.00 Cr, Draft Profit Before Tax (PBT) of ₹120.00 Cr, and Gross Trade Receivables of ₹210.00 Cr (including a ₹180.00 Cr top-20 debtor confirmation sample plus ₹30.00 Cr of small retail accounts). Overall Materiality is 5% of Draft PBT (₹6.00 Cr), and Performance Materiality is 75% (₹4.50 Cr).',
      'At planning, CFO Ananya Rao attempted to ban external confirmations to Apex Global Exports Pvt. Ltd. (₹50.00 Cr — 23.8% of total receivables), claiming Apex is a "sensitive strategic buyer." After the engagement team challenged that restriction, 20 electronic confirmation replies arrived alongside April bank receipt schedules and email header logs.',
      'Your audit junior wants to close the receivables file quickly because 18 of the 20 confirmation emails match Kaveri Spinning’s ledger balance (including a Gmail confirmation from Apex Global and clean SPF/DKIM corporate replies), while noting two apparent variances at Zenith Fabrics (₹10.00 Cr disputed) and Nilgiri Technical Textiles (₹1.80 Cr lower balance).',
      'You must scrutinize all 20 confirmation headers, cross-check domain WHOIS/MCA logs against post-year-end bank receipts and warehouse return records, separate genuine timing variances from forged or collusive replies, confront management pushback, and complete the Exception Reconciliation & Alternative Procedures Sheet.',
    ],
    objectives: [
      'Enforce SA 505 ¶8–9 when management refuses permission to confirm a material debtor (Apex Global ₹50.00 Cr): challenge unreasonable restrictions, escalate to TCWG if needed, and execute alternative procedures.',
      'Audit digital confirmation authenticity under SA 505 ¶10 & ¶A13 across email headers, originating IPs, domain WHOIS registrations, and independent callback/MCA registries—identifying both spoofed and collusive replies.',
      'Cross-check all 20 confirmation replies against post-year-end bank receipts and warehouse return logs to distinguish true timing differences from fictitious balances and unrecorded credit notes.',
      'Escalate disputed balances under SA 505 ¶14 & ¶17 into Ind AS 109 Expected Credit Loss / write-off adjustments and prepare the formal Exception Reconciliation & Alternative Procedures Sheet.',
    ],
    financialSnapshot: [
      {
        label: 'Gross Trade Receivables',
        value: '₹210.00 Cr',
        sublabel: 'Top-20 Sample: ₹180.00 Cr',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹120.00 Cr',
        sublabel: 'FY 2025–26 Unaudited',
      },
      {
        label: 'Overall Materiality (5%)',
        value: '₹6.00 Cr',
        sublabel: 'PM benchmark = 75% of OM',
      },
      {
        label: 'Top Debtor Exposure',
        value: '₹50.00 Cr',
        sublabel: 'Apex Global Exports (23.8% AR)',
      },
    ],
    partnerMemo:
      'Engagement Partner Karthik Subramanian: "Never mark an electronic confirmation green just because the Rupee number matches and DKIM says PASS—and never reject one reflexively before checking cash-in-transit and official GST registries. Tie all 20 replies back to IP logs, WHOIS dates, and April bank credits."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Trade Receivables Sub-Ledger, Ageing & Cash Realization Summary (Top-20 Sample)',
      category: 'AR Sub-Ledger & Ageing',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles the ₹180.00 Cr Top-20 sample (inside ₹210.00 Cr gross AR), highlighting zero April collections on DB-01 (Apex Global ₹50.00 Cr, 195 days) and DB-03 (Deccan Looms ₹14.00 Cr, 145 days), partial collection on DB-02 (Zenith ₹12.00 Cr of ₹22.00 Cr), and full collection on DB-04 (Nilgiri ₹1.80 Cr + ₹6.20 Cr = ₹8.00 Cr).',
      summary:
        'Summary of the 20 sampled debtors as at 31 March 2026 showing book balances, ageing buckets, and subsequent bank collections received between 01 April and 14 April 2026.',
      unitNote: 'Amounts in ₹ Crore. Remaining 42 small current retail accounts = ₹30.00 Cr (Total Gross AR = ₹210.00 Cr; existing ₹2.00 Cr ECL held solely on retail bucket).',
      columns: [
        { key: 'debtorId', label: 'Ref', type: 'text', filterable: true },
        { key: 'customer', label: 'Debtor Entity', type: 'text', filterable: true },
        { key: 'ageDays', label: 'Age (Days)', type: 'number', align: 'right' },
        { key: 'bookBalCr', label: 'Book Bal (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'aprCashCr', label: 'Apr Cash (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'ledgerNote', label: 'AR Sub-Ledger Status', type: 'text' },
      ],
      rows: [
        { debtorId: 'DB-01', customer: 'Apex Global Exports Pvt. Ltd.', ageDays: 195, bookBalCr: 50.0, aprCashCr: 0.0, ledgerNote: 'Zero receipts since Sep 2025; no ECL booked.' },
        { debtorId: 'DB-02', customer: 'Zenith Fabrics Ltd.', ageDays: 98, bookBalCr: 22.0, aprCashCr: 12.0, ledgerNote: '₹12.00 Cr settled 08 Apr; ₹10.00 Cr unpaid.' },
        { debtorId: 'DB-03', customer: 'Deccan Looms & Exports LLP', ageDays: 145, bookBalCr: 14.0, aprCashCr: 0.0, ledgerNote: 'Billed Nov 2025; zero receipts to 14 Apr.' },
        { debtorId: 'DB-04', customer: 'Nilgiri Technical Textiles Pvt. Ltd.', ageDays: 42, bookBalCr: 8.0, aprCashCr: 8.0, ledgerNote: '₹1.80 Cr credited 02 Apr + ₹6.20 Cr 10 Apr.' },
        { debtorId: 'DB-05', customer: 'Madura Apparel Co.', ageDays: 34, bookBalCr: 8.5, aprCashCr: 8.5, ledgerNote: 'Settled in full 06 Apr 2026.' },
        { debtorId: 'DB-06', customer: 'Tiruppur Knitwear Exports', ageDays: 28, bookBalCr: 7.5, aprCashCr: 7.5, ledgerNote: 'Settled in full 09 Apr 2026.' },
        { debtorId: 'DB-07', customer: 'Surat Weave House', ageDays: 39, bookBalCr: 6.5, aprCashCr: 4.0, ledgerNote: '₹4.00 Cr paid 07 Apr; ₹2.50 Cr due May.' },
        { debtorId: 'DB-08', customer: 'Erode Cotton Mills', ageDays: 24, bookBalCr: 6.0, aprCashCr: 6.0, ledgerNote: 'Settled in full 05 Apr 2026.' },
        { debtorId: 'DB-09', customer: 'Karur Home Linens', ageDays: 31, bookBalCr: 5.5, aprCashCr: 5.5, ledgerNote: 'Settled in full 11 Apr 2026.' },
        { debtorId: 'DB-10', customer: 'Salem PolyFilaments', ageDays: 44, bookBalCr: 5.5, aprCashCr: 3.5, ledgerNote: '₹3.50 Cr paid 04 Apr; ₹2.00 Cr current.' },
        { debtorId: 'DB-11', customer: 'Bhilwara Suitings Ltd.', ageDays: 29, bookBalCr: 5.0, aprCashCr: 5.0, ledgerNote: 'Settled in full 08 Apr 2026.' },
        { debtorId: 'DB-12', customer: 'Ludhiana Hosiery Corp.', ageDays: 36, bookBalCr: 5.0, aprCashCr: 5.0, ledgerNote: 'Settled in full 12 Apr 2026.' },
        { debtorId: 'DB-13', customer: 'Panipat Tufted Fabrics', ageDays: 41, bookBalCr: 5.0, aprCashCr: 2.5, ledgerNote: '₹2.50 Cr paid 09 Apr; balance current.' },
        { debtorId: 'DB-14', customer: 'Solapur Terry Towels', ageDays: 22, bookBalCr: 4.5, aprCashCr: 4.5, ledgerNote: 'Settled in full 06 Apr 2026.' },
        { debtorId: 'DB-15', customer: 'Ichalkaranji Looms', ageDays: 27, bookBalCr: 4.5, aprCashCr: 4.5, ledgerNote: 'Settled in full 07 Apr 2026.' },
        { debtorId: 'DB-16', customer: 'Bhiwandi TexFab', ageDays: 38, bookBalCr: 4.5, aprCashCr: 3.0, ledgerNote: '₹3.00 Cr paid 10 Apr; balance current.' },
        { debtorId: 'DB-17', customer: 'Ahmedabad Denim Works', ageDays: 26, bookBalCr: 4.5, aprCashCr: 4.5, ledgerNote: 'Settled in full 08 Apr 2026.' },
        { debtorId: 'DB-18', customer: 'Malegaon Powerlooms', ageDays: 43, bookBalCr: 4.5, aprCashCr: 2.0, ledgerNote: '₹2.00 Cr paid 11 Apr; balance current.' },
        { debtorId: 'DB-19', customer: 'Salem Spun Yarns', ageDays: 21, bookBalCr: 4.5, aprCashCr: 4.5, ledgerNote: 'Settled in full 05 Apr 2026.' },
        { debtorId: 'DB-20', customer: 'Coimbatore Garment Hub', ageDays: 33, bookBalCr: 4.5, aprCashCr: 4.5, ledgerNote: 'Settled in full 09 Apr 2026.' },
      ],
      footnote:
        'Total Top-20 Sampled Debtors = ₹180.00 Cr (85.7% of ₹210.00 Cr Gross AR). Total April Subsequent Cash Collected across Top-20 = ₹95.00 Cr (₹20.00 Cr across DB-01 to DB-04 + ₹75.00 Cr across DB-05 to DB-20).',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'SA 505 Electronic Positive Confirmation Inbox (All 20 Replies & Mail Headers)',
      category: 'Confirmation Replies & Headers',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains all 20 confirmation responses: exposes DB-01 (apex.global.finance@gmail.com originating from client HQ IP 103.24.188.42, SPF/DKIM FAIL), DB-02 (Zenith ₹10.00 Cr damaged-goods withholding), DB-03 (Deccan Looms ap@deccanlooms.co.in passing SPF/DKIM from Mumbai IP yet exposed as collusive via EX-03/EX-05), and DB-04 (Nilgiri yahoo.co.in confirming ₹6.20 Cr yet proven valid via EX-03/EX-05).',
      summary:
        'Full audit inbox log of all 20 SA 505 positive confirmation replies showing sender email address, originating SMTP IP, SPF/DKIM authentication, confirmed Rupee balance, and respondent note.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'debtorId', label: 'Ref', type: 'text', filterable: true },
        { key: 'senderEmail', label: 'Reply-From Address', type: 'text' },
        { key: 'originIp', label: 'Origin IP / Auth', type: 'text' },
        { key: 'confirmedCr', label: 'Confirmed (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'varianceCr', label: 'Diff (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'replyNote', label: 'Respondent Statement', type: 'text' },
      ],
      rows: [
        { debtorId: 'DB-01', senderEmail: 'apex.global.finance@gmail.com', originIp: '103.24.188.42 (SPF/DKIM: FAIL)', confirmedCr: 50.0, varianceCr: 0.0, replyNote: 'Agreed ₹50.00 Cr balance in full.' },
        { debtorId: 'DB-02', senderEmail: 'accounts@zenithfabrics.in', originIp: '182.74.112.9 (SPF/DKIM: PASS)', confirmedCr: 12.0, varianceCr: -10.0, replyNote: 'Original bill ₹22.00 Cr; withholding ₹10.00 Cr for moisture-damaged yarn Lots KS-881–890.' },
        { debtorId: 'DB-03', senderEmail: 'ap@deccanlooms.co.in', originIp: '117.198.44.19 (SPF/DKIM: PASS)', confirmedCr: 14.0, varianceCr: 0.0, replyNote: 'Balance ₹14.00 Cr confirmed as per records.' },
        { debtorId: 'DB-04', senderEmail: 'nilgiri.accounts2019@yahoo.co.in', originIp: '49.207.18.61 (DKIM: PASS)', confirmedCr: 6.2, varianceCr: -1.8, replyNote: 'Only ₹6.20 Cr due; remitted ₹1.80 Cr via RTGS-99201 on 30 Mar 2026.' },
        { debtorId: 'DB-05', senderEmail: 'finance@maduraapparel.com', originIp: '14.139.88.21 (SPF/DKIM: PASS)', confirmedCr: 8.5, varianceCr: 0.0, replyNote: 'Confirmed ₹8.50 Cr; paid 06 Apr.' },
        { debtorId: 'DB-06', senderEmail: 'ap@tiruppurknit.in', originIp: '106.51.19.44 (SPF/DKIM: PASS)', confirmedCr: 7.5, varianceCr: 0.0, replyNote: 'Confirmed ₹7.50 Cr in full.' },
        { debtorId: 'DB-07', senderEmail: 'accounts@suratweave.co.in', originIp: '122.170.31.10 (SPF/DKIM: PASS)', confirmedCr: 6.5, varianceCr: 0.0, replyNote: 'Agreed ₹6.50 Cr.' },
        { debtorId: 'DB-08', senderEmail: 'cfo@erodecotton.in', originIp: '117.241.62.5 (SPF/DKIM: PASS)', confirmedCr: 6.0, varianceCr: 0.0, replyNote: 'Confirmed ₹6.00 Cr; settled 05 Apr.' },
        { debtorId: 'DB-09', senderEmail: 'treasury@karurlinen.com', originIp: '49.37.90.14 (SPF/DKIM: PASS)', confirmedCr: 5.5, varianceCr: 0.0, replyNote: 'Agreed ₹5.50 Cr.' },
        { debtorId: 'DB-10', senderEmail: 'ap@salempoly.in', originIp: '115.96.40.77 (SPF/DKIM: PASS)', confirmedCr: 5.5, varianceCr: 0.0, replyNote: 'Confirmed ₹5.50 Cr.' },
        { debtorId: 'DB-11', senderEmail: 'finance@bhilwarasuitings.com', originIp: '103.88.14.29 (SPF/DKIM: PASS)', confirmedCr: 5.0, varianceCr: 0.0, replyNote: 'Confirmed ₹5.00 Cr in full.' },
        { debtorId: 'DB-12', senderEmail: 'accounts@ludhianahosiery.in', originIp: '182.68.11.90 (SPF/DKIM: PASS)', confirmedCr: 5.0, varianceCr: 0.0, replyNote: 'Agreed ₹5.00 Cr.' },
        { debtorId: 'DB-13', senderEmail: 'finance@panipattufted.com', originIp: '103.52.71.88 (SPF/DKIM: PASS)', confirmedCr: 5.0, varianceCr: 0.0, replyNote: 'Confirmed ₹5.00 Cr.' },
        { debtorId: 'DB-14', senderEmail: 'ap@solapurterry.in', originIp: '117.211.9.16 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Confirmed ₹4.50 Cr.' },
        { debtorId: 'DB-15', senderEmail: 'accounts@ichalkaranjilooms.in', originIp: '103.21.48.62 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Agreed ₹4.50 Cr.' },
        { debtorId: 'DB-16', senderEmail: 'finance@bhiwanditex.com', originIp: '49.248.12.71 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Confirmed ₹4.50 Cr.' },
        { debtorId: 'DB-17', senderEmail: 'ap@ahmedabaddenim.com', originIp: '122.169.54.33 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Agreed ₹4.50 Cr.' },
        { debtorId: 'DB-18', senderEmail: 'accounts@malegaonlooms.in', originIp: '117.199.83.20 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Confirmed ₹4.50 Cr.' },
        { debtorId: 'DB-19', senderEmail: 'finance@salemspun.com', originIp: '106.208.17.55 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Agreed ₹4.50 Cr.' },
        { debtorId: 'DB-20', senderEmail: 'ap@coimbatoregarment.in', originIp: '49.205.77.12 (SPF/DKIM: PASS)', confirmedCr: 4.5, varianceCr: 0.0, replyNote: 'Confirmed ₹4.50 Cr.' },
      ],
      footnote:
        'Total Confirmed Face Balances across Top-20 = ₹168.20 Cr (vs. ₹180.00 Cr Book Balance; visible gross difference −₹11.80 Cr across DB-02 and DB-04).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'IT Network Gateway Log, Domain WHOIS Registry & Independent MCA/GST Verification',
      category: 'Digital Forensics & Registry Check',
      date: '12 April 2026',
      kind: 'document',
      issuer: 'Audit Forensics Desk & Public MCA / GSTIN / WHOIS Portals',
      referenceNo: 'FOR-WHOIS-SA505-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-check forensic log resolving ALL digital authenticity traps: (1) Links IP 103.24.188.42 (Apex Global Gmail) to Kaveri Spinning’s Coimbatore HQ gateway and shows Apex Global was struck off MCA in Jan 2026; (2) Exposes deccanlooms.co.in as a brand-new lookalike domain registered 01 Apr 2026 by Kaveri’s AR Manager Rohit Desai (real Deccan Looms domain is deccanlooms.com); and (3) Confirms nilgiri.accounts2019@yahoo.co.in IS Nilgiri’s official GST portal email verified via direct Director callback.',
      summary:
        'Audit forensics extract comparing Kaveri Spinning’s corporate network IPs, WHOIS domain creation logs, and independent MCA/GSTIN/telephone callback verifications for DB-01, DB-03, and DB-04.',
      sections: [
        {
          heading: '1. Kaveri Spinning Mills Corporate IT Network & Employee Roster',
          paragraphs: [
            'Primary Coimbatore Head Office Static Public NAT IP: 103.24.188.42 (ISP: Airtel Business Fiber; covers Finance, Treasury, and AR workstations on Floor 3).',
            'AR Manager: Rohit Desai (corporate email: rohit.desai@kaverispinning.in; mobile: +91-98422-XXXXX).',
          ],
        },
        {
          heading: '2. Independent Registry & WHOIS Checks — DB-01 (Apex Global) & DB-03 (Deccan Looms)',
          paragraphs: [
            'DB-01 Apex Global Exports Pvt. Ltd.: Official MCA Master Data lists status as "Strike Off Initiated / Dormant — Zero Active Bank Signatories" as of Jan 2026. Domain apexglobalexports.in has been expired since 2024; IP 103.24.188.42 on the Gmail reply matches Kaveri Spinning’s HQ NAT gateway.',
            'DB-03 Deccan Looms & Exports LLP: Genuine GSTIN 27SEEDF234D1Z1 and MCA record list official corporate website/email as www.deccanlooms.com (finance@deccanlooms.com). Lookalike domain deccanlooms.co.in (used in EX-02) was registered on 01 April 2026 (11 days ago) via Registrar Admin Contact rohit.desai@kaverispinning.in with paid DKIM/SPF DNS records configured.',
          ],
        },
        {
          heading: '3. Independent GST Portal & Landline Callback — DB-04 (Nilgiri Technical Textiles)',
          paragraphs: [
            'DB-04 Nilgiri Technical Textiles Pvt. Ltd.: Official GSTIN 33GAMEH567E1Z9 primary registered email on the GST Common Portal is nilgiri.accounts2019@yahoo.co.in (Tiruppur MSME without a corporate Exchange server).',
            'Independent Telephone Callback (12 Apr 2026): Audit manager dialed Nilgiri’s GST-verified Tiruppur office landline (+91-421-224-XXXX) and spoke directly with Managing Director S. Murugan, who confirmed sending the ₹6.20 Cr confirmation from his home fiber line (49.207.18.61) during scheduled industrial feeder maintenance and confirmed dispatching RTGS-99201 (₹1.80 Cr) on 30 March 2026.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'CFO Confirmation Refusal Email & Zenith Fabrics Moisture-Damage Dispute File',
      category: 'Client Correspondence & Dispute Evidence',
      date: '10 April 2026',
      kind: 'email',
      subject: 'RE: FY 2025–26 Debtor Confirmations — Apex Global Restriction & Zenith Fabrics',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Ananya Rao’s unreasonable SA 505 ¶8 refusal on Apex Global ("sensitive strategic buyer"), her attempt to treat Zenith Fabrics (₹22.00 Cr vs ₹12.00 Cr) as a clean positive confirmation despite ₹10.00 Cr moisture-damage lab rejections, and the independent SGS textile test certificate backing Zenith’s ₹10.00 Cr claim.',
      summary:
        'Correspondence from CFO Ananya Rao and supporting quality-inspection evidence for Zenith Fabrics’ ₹10.00 Cr damaged-goods withholding.',
      thread: [
        {
          id: 'msg-rao-1',
          from: 'Ananya Rao <cfo@kaverispinning.in> (CFO, Kaveri Spinning Mills)',
          to: 'Audit Manager <manager@iyer-associates.in>',
          timestamp: '02 Apr 2026, 10:15 IST',
          body: [
            'Hi Manager,',
            'Please REMOVE Apex Global Exports Pvt. Ltd. (₹50.00 Cr) from your SA 505 confirmation sample immediately. Apex is a sensitive Tier-1 strategic buyer and our MD refuses to let auditors bother them with balance letters. Take my verbal assurance that ₹50.00 Cr is 100% recoverable.',
          ],
        },
        {
          id: 'msg-rao-2',
          from: 'Ananya Rao <cfo@kaverispinning.in> (CFO, Kaveri Spinning Mills)',
          to: 'Audit Manager <manager@iyer-associates.in>',
          timestamp: '11 Apr 2026, 16:45 IST',
          body: [
            'Hi Manager,',
            'Since you insisted on confirming Apex Global anyway, we got their finance team to send you a direct Gmail reply (apex.global.finance@gmail.com) confirming all ₹50.00 Cr—case closed! Also, Zenith Fabrics acknowledged our ₹22.00 Cr original invoice total before claiming ₹10.00 Cr moisture damage on Lots KS-881 to 890, so please mark Zenith as a positive confirmation with ₹0 ECL.',
          ],
          attachmentLabel: 'SGS_Moisture_Rejection_Zenith_KS881_890.pdf (Verified ₹10.00 Cr lot spoiled in sea transit)',
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Post-Year-End Bank Credits & Warehouse Sales Return Gate Log (01–14 Apr 2026)',
      category: 'Subsequent Receipts & Returns Register',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Corroborates BOTH halves of the Hidden Twist and Zenith’s exception: (1) Nilgiri’s ₹1.80 Cr cash-in-transit cleared National Industrial Bank Bank on 02 Apr + ₹6.20 Cr settled 10 Apr (= ₹8.00 Cr 100% realized); (2) Gate Return GRN-RET-044 dated 29 Mar 2026 proves genuine Deccan Looms physically returned ₹14.00 Cr of defective yarn before year-end (unbooked in AR); and (3) Zenith paid ₹12.00 Cr on 08 Apr leaving ₹10.00 Cr disputed.',
      summary:
        'Extract of National Industrial Bank Collection Account credit advices and Coimbatore Warehouse Return Gate Register from 29 March through 14 April 2026.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'docRef', label: 'Bank / Gate Ref', type: 'text', filterable: true },
        { key: 'txDate', label: 'Value / Gate Date', type: 'date' },
        { key: 'party', label: 'Counterparty', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'detail', label: 'Independent Bank / Warehouse Verification Detail', type: 'text' },
      ],
      rows: [
        {
          docRef: 'GRN-RET-044',
          txDate: '2026-03-29',
          party: 'Deccan Looms & Exports LLP (DB-03)',
          amountCr: 14.0,
          detail:
            'Security Gate Inward Return Note: 280 MT yarn returned by genuine Deccan Looms on 29 Mar 2026 ("Consignment rejected / unaccepted delivery"); credit memo deliberately held back until FY27.',
        },
        {
          docRef: 'SBI-RTGS-99201',
          txDate: '2026-04-02',
          party: 'Nilgiri Technical Textiles (DB-04)',
          amountCr: 1.8,
          detail:
            'RTGS-99201 initiated 30 Mar 2026 by Nilgiri, cleared National Industrial Bank Collection A/c on 02 Apr 2026 (explaining exact ₹1.80 Cr confirmation gap!).',
        },
        {
          docRef: 'SBI-RTGS-11804',
          txDate: '2026-04-08',
          party: 'Zenith Fabrics Ltd. (DB-02)',
          amountCr: 12.0,
          detail:
            'Partial settlement of undisputed balance; remittance advice marks "₹10.00 Cr withheld pending credit note for SGS-rejected Lots KS-881–890."',
        },
        {
          docRef: 'SBI-NEFT-44092',
          txDate: '2026-04-10',
          party: 'Nilgiri Technical Textiles (DB-04)',
          amountCr: 6.2,
          detail:
            'Final settlement of remaining ₹6.20 Cr confirmed balance (Total Nilgiri April cash = ₹1.80 Cr + ₹6.20 Cr = ₹8.00 Cr).',
        },
      ],
      footnote:
        'Zero subsequent bank receipts recorded from DB-01 Apex Global Exports (₹0.00 Cr) or DB-03 Deccan Looms (₹0.00 Cr) through 14 April 2026.',
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Coimbatore Rooftop Solar PPA & Power Credit Schedule (FY 2025–26)',
      category: 'Utilities & Energy (Routine)',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine captive solar power purchase savings of ₹1.80 Cr across Q1–Q4 reconcile to TANGEDCO open-access wheeling statements with zero debtor/SA 505 impact.',
      summary:
        'Quarterly summary of spinning-mill rooftop & captive solar power credits netted against electricity bills.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'vendor', label: 'Solar SPV', type: 'text' },
        { key: 'creditCr', label: 'Bill Credit (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Status', type: 'text' },
      ],
      rows: [
        { quarter: 'Q1 (Apr–Jun 2025)', vendor: 'Kongu Clean Energy Pvt. Ltd.', creditCr: 0.45, status: 'Reconciled' },
        { quarter: 'Q2 (Jul–Sep 2025)', vendor: 'Kongu Clean Energy Pvt. Ltd.', creditCr: 0.45, status: 'Reconciled' },
        { quarter: 'Q3 (Oct–Dec 2025)', vendor: 'Kongu Clean Energy Pvt. Ltd.', creditCr: 0.45, status: 'Reconciled' },
        { quarter: 'Q4 (Jan–Mar 2026)', vendor: 'Kongu Clean Energy Pvt. Ltd.', creditCr: 0.45, status: 'Reconciled' },
      ],
      footnote: 'Total Solar Energy Credit = ₹1.80 Cr. Zero exceptions.',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Annual Cotton Bale Warehouse Fire Insurance & Canteen Renewal Memo',
      category: 'Facilities & Insurance (Routine)',
      date: '25 March 2026',
      kind: 'document',
      issuer: 'Administration & Insurance Desk, Kaveri Spinning Mills Ltd.',
      referenceNo: 'KSM-INS-2026-03',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine annual property insurance premium (₹0.95 Cr) paid to United India Insurance has zero connection to SA 505 receivable confirmations or ECL valuation.',
      summary:
        'Annual renewal memo for Coimbatore spinning godown fire & spontaneous-combustion insurance cover.',
      sections: [
        {
          heading: 'Policy Coverage & Premium Payment',
          paragraphs: [
            'Annual Industrial Fire & Special Perils Policy #UIIC-CBE-2026-884 renewed with United India Insurance Co. Ltd. for ₹0.95 Cr annual premium covering ₹180 Cr raw cotton and yarn stocks cleanly.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-pm',
      stage: 'risk-materiality',
      title: 'Performance Materiality Benchmark (SA 320)',
      prompt:
        'Kaveri Spinning Mills reports Draft PBT of ₹120.00 Cr. Overall Materiality is 5% of Draft PBT (₹6.00 Cr), and Performance Materiality is set at 75% of Overall Materiality. Compute Performance Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 4.50).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.5,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Draft PBT = ₹120.00 Cr.\nOverall Materiality (5%) = ₹6.00 Cr.\nPerformance Materiality (75%) = 75% × ₹6.00 Cr = ₹4.50 Cr.',
    },
    {
      id: 'calc-nilgiri-cash',
      stage: 'testing',
      title: 'Total Valid Subsequent Cash Realized from Nilgiri Technical Textiles (DB-04)',
      prompt:
        'Cross-check Nilgiri Technical Textiles’ confirmation reply (EX-02) against the post-year-end bank receipt log (EX-05). Compute the TOTAL cash (in ₹ Crore) collected in April 2026 validating DB-04’s 31 March 2026 book balance.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 8.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 8.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      solutionSteps:
        'EX-02 Nilgiri confirmed ₹6.20 Cr (citing ₹1.80 Cr RTGS-99201 remitted 30 Mar 2026).\nEX-05 proves National Industrial Bank credited ₹1.80 Cr (cash-in-transit) on 02 Apr 2026 AND ₹6.20 Cr (NEFT-44092) on 10 Apr 2026.\nTotal April Cash Realized = ₹1.80 Cr + ₹6.20 Cr = ₹8.00 Cr (100% of DB-04 book balance; ₹0.00 Cr misstatement!).',
    },
    {
      id: 'calc-total-ar-error',
      stage: 'testing',
      title: 'Total Trade Receivables & PBT Overstatement (SA 505 Forensics)',
      prompt:
        'Cross-check all 20 debtors across EX-01 through EX-05. Compute the TOTAL Trade Receivables write-off / ECL adjustment required (in ₹ Crore) across the fictitious/spoofed balance, the collusive unbooked return, and the damaged-goods dispute.',
      formatHint: 'Enter total adjustment in ₹ Crore up to 2 decimal places (e.g., 74.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 74.0,
      tolerance: 0.1,
      weight: 2.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      solutionSteps:
        'Aggregate the three confirmed debtor misstatements (noting DB-04 Nilgiri is ₹0.00 Cr error and existing ₹2.00 Cr ECL belongs strictly to the unsampled retail bucket):\n' +
        '• DB-01 Apex Global Exports: ₹50.00 Cr (spoofed Gmail from HQ IP 103.24.188.42; MCA Strike Off; ₹0 cash).\n' +
        '• DB-02 Zenith Fabrics: ₹10.00 Cr (SGS-verified moisture damage on Lots KS-881–890; ₹12.00 Cr collected).\n' +
        '• DB-03 Deccan Looms: ₹14.00 Cr (collusive domain registered 01 Apr by AR Manager; unbooked return GRN-RET-044; ₹0 cash).\n' +
        'Total Adjustment = 50.00 + 10.00 + 14.00 = ₹74.00 Cr (12.33× Overall Materiality!).',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax After Receivables Write-Off & ECL',
      prompt:
        'Starting from Draft PBT (₹120.00 Cr), compute Kaveri Spinning Mills’ Adjusted PBT (in ₹ Crore) after recording the full ₹74.00 Cr receivables write-off / credit-note / ECL adjustment.',
      formatHint: 'Enter Adjusted PBT in ₹ Crore up to 2 decimal places (e.g., 46.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 46.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      solutionSteps:
        'Draft PBT = ₹120.00 Cr.\nLess: ₹50.00 Cr (Apex Global) + ₹10.00 Cr (Zenith ECL/Credit Note) + ₹14.00 Cr (Deccan Looms unbooked return) = ₹74.00 Cr.\nAdjusted PBT = ₹120.00 Cr − ₹74.00 Cr = ₹46.00 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select confirmation replies across EX-01 through EX-05 to verify digital headers, WHOIS logs, callback notes, subsequent bank credits, and warehouse return receipts, complete calculations, and record Condition, Criteria, and Effect.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-db01',
        referenceCode: 'DB-01 (Apex Global)',
        area: 'Management Refusal & Spoofed Gmail',
        description: 'Apex Global Exports Pvt. Ltd. — ₹50.00 Cr (195 Days)',
        recordedAmountLabel: '₹50.00 Cr (0 Apr Cash)',
        vouchingResult:
          'EX-04 shows CFO initially banned confirming DB-01 ("sensitive buyer"). Reply in EX-02 came from apex.global.finance@gmail.com (SPF/DKIM: FAIL) with originating IP 103.24.188.42—exact match to Kaveri Spinning’s Coimbatore HQ NAT IP (EX-03). MCA master shows Apex Global struck off / dormant Jan 2026; ₹0.00 Cr received in EX-05.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-db02',
        referenceCode: 'DB-02 (Zenith Fabrics)',
        area: 'Damaged-Goods Exception (SA 505 ¶17)',
        description: 'Zenith Fabrics Ltd. — ₹22.00 Cr Book vs. ₹12.00 Cr Confirmed',
        recordedAmountLabel: '₹22.00 Cr (₹12 Cr Paid)',
        vouchingResult:
          'Verified corporate reply accounts@zenithfabrics.in (SPF/DKIM PASS) confirms ₹12.00 Cr (paid via SBI-RTGS-11804 on 08 Apr, EX-05) and disputes ₹10.00 Cr for moisture-damaged yarn Lots KS-881–890 backed by SGS Lab Rejection Certificate (EX-04).',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-db03',
        referenceCode: 'DB-03 (Deccan Looms)',
        area: 'Domain WHOIS & Gate Return Cross-Check',
        description: 'Deccan Looms & Exports LLP — ₹14.00 Cr Corporate Reply',
        recordedAmountLabel: '₹14.00 Cr (0 Apr Cash)',
        vouchingResult:
          'EX-02 reply from ap@deccanlooms.co.in shows SPF/DKIM PASS and agrees ₹14.00 Cr. However, EX-03 shows genuine Deccan Looms uses deccanlooms.com, whereas deccanlooms.co.in was registered on 01 Apr 2026 by Kaveri’s AR Manager rohit.desai@kaverispinning.in. EX-05 shows ₹0.00 Cr collected and Warehouse Gate Return GRN-RET-044 (29 Mar 2026) for ₹14.00 Cr returned yarn.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-db04',
        referenceCode: 'DB-04 (Nilgiri Tech)',
        area: 'GST Registry, Callback & Bank Trace',
        description: 'Nilgiri Technical Textiles — Yahoo Email & −₹1.80 Cr Variance',
        recordedAmountLabel: '₹8.00 Cr (₹8 Cr Paid)',
        vouchingResult:
          'EX-02 reply from nilgiri.accounts2019@yahoo.co.in confirms ₹6.20 Cr (−₹1.80 Cr diff). Cross-check: EX-03 proves nilgiri.accounts2019@yahoo.co.in IS Nilgiri’s official GSTIN portal email and MD S. Murugan verified it by callback; EX-05 proves RTGS-99201 (₹1.80 Cr) cleared 02 Apr + NEFT-44092 (₹6.20 Cr) cleared 10 Apr = ₹8.00 Cr 100% realized.',
        linkedExhibitId: 'ex-05',
        hasException: false,
      },
      {
        id: 'smp-db05-20',
        referenceCode: 'DB-05 to DB-20',
        area: 'Remaining 16 Corporate Confirmations',
        description: 'Clean Corporate Debtors (Madura Apparel through Coimbatore Garment)',
        recordedAmountLabel: '₹86.00 Cr (₹75 Cr Paid)',
        vouchingResult:
          'All 16 corporate replies passed SPF/DKIM authentication from verified domains, agreed 100% to book balances (₹86.00 Cr total), and achieved ₹75.00 Cr subsequent April bank receipts (87.2% settled within 12 days). Zero exceptions.',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-refusal-spoof',
        title: 'Finding 1 — CFO Refusal & Spoofed HQ Gmail Reply on Apex Global (₹50.00 Cr)',
        prompt:
          'Document Condition (EX-04 refusal + EX-02/EX-03 Gmail IP 103.24.188.42 & MCA strike-off), Criteria (SA 505 ¶8–10, ¶A13 & SA 240), and Effect.',
        conditionPlaceholder:
          'Describe CFO’s refusal on Apex Global, the Gmail reply IP match to HQ, MCA status, and ₹0 April receipts...',
        criteriaPlaceholder:
          'Cite SA 505 ¶8–9 (management refusal), SA 505 ¶A13 (digital authenticity), and SA 240 (fraud)...',
        effectPlaceholder:
          'Quantify the ₹50.00 Cr fictitious balance and state audit escalation / SA 705 impact...',
        modelCondition:
          'CFO Ananya Rao initially banned confirming DB-01 Apex Global Exports (₹50.00 Cr; 23.8% of AR; EX-04). After the team insisted, an email arrived from apex.global.finance@gmail.com confirming ₹50.00 Cr (EX-02). Header forensics (EX-03) proved it failed SPF/DKIM and originated from Kaveri Spinning’s own HQ IP (103.24.188.42), while MCA shows Apex Global is struck off/dormant with ₹0.00 Cr April cash (EX-05).',
        modelCriteria:
          'Under SA 505 ¶8–9, an auditor must challenge unreasonable management refusals, notify TCWG if unresolved, and perform alternative procedures. Under SA 505 ¶10 & ¶A13, electronic confirmations require authenticity verification (domain/IP/authentication). Fabricating a client-side confirmation triggers SA 240 fraud investigation.',
        modelEffect:
          'Trade Receivables and Draft PBT are overstated by ₹50.00 Cr (8.33× Overall Materiality). Management integrity is severely compromised, requiring Audit Committee / Section 143(12) fraud escalation and full write-off.',
      },
      {
        id: 'fnd-twist-collusive-valid',
        title: 'Finding 2 — Hidden Twist: Collusive Deccan Looms (₹14 Cr) vs. Valid Nilgiri (₹8 Cr)',
        prompt:
          'Contrast the cross-exhibit proof for DB-03 (looks genuine, actually collusive) and DB-04 (looks odd, actually valid).',
        conditionPlaceholder:
          'Compare DB-03 (SPF/DKIM PASS yet domain registered 01 Apr by AR Manager + GRN-RET-044) with DB-04 (Yahoo + −₹1.80 Cr yet GST verified + ₹8.00 Cr paid)...',
        criteriaPlaceholder:
          'Cite SA 505 ¶A13 (source reliability & independent verification), ¶14 (exceptions), and Ind AS 115 (sales returns)...',
        effectPlaceholder:
          'Quantify ₹14.00 Cr Deccan Looms reversal vs. ₹0.00 Cr Nilgiri adjustment...',
        modelCondition:
          'Superficially, DB-03 Deccan Looms (ap@deccanlooms.co.in, SPF/DKIM PASS, ₹14.00 Cr agreed) looks genuine while DB-04 Nilgiri (nilgiri.accounts2019@yahoo.co.in, −₹1.80 Cr diff) looks suspect (EX-02). Cross-checking EX-03 & EX-05 reverses both assumptions: (1) deccanlooms.co.in is a lookalike domain registered on 01 Apr 2026 by Kaveri’s AR Manager Rohit Desai (genuine firm uses deccanlooms.com), and Gate Log GRN-RET-044 proves ₹14.00 Cr of yarn was returned on 29 Mar with ₹0 cash collected; (2) Nilgiri’s Yahoo ID is its genuine GST portal email verified by MD callback, and EX-05 proves ₹1.80 Cr cash-in-transit cleared 02 Apr + ₹6.20 Cr on 10 Apr = ₹8.00 Cr fully realized.',
        modelCriteria:
          'SA 505 ¶A13 requires corroborating sender identity independently beyond surface SPF/DKIM tags, and SA 505 ¶14 distinguishes genuine timing differences (in-transit cash) from misstatements/collusion. Ind AS 115 requires reversing returned/unaccepted goods.',
        modelEffect:
          'Deccan Looms requires a ₹14.00 Cr reversal (2.33× OM) and SA 240 collusion escalation against the AR Manager; Nilgiri requires ₹0.00 Cr adjustment.',
      },
      {
        id: 'fnd-zenith-exception',
        title: 'Finding 3 — Zenith Fabrics ₹10.00 Cr Dispute & Total ₹74.00 Cr PBT Impact',
        prompt:
          'Document Condition (EX-02/EX-04/EX-05 Zenith dispute), Criteria (SA 505 ¶14, ¶17 & Ind AS 109/115), and Effect (₹74.00 Cr total adjustment → Adjusted PBT ₹46.00 Cr).',
        conditionPlaceholder:
          'Describe Zenith’s ₹12.00 Cr payment vs. ₹10.00 Cr moisture-damaged withholding supported by SGS certificate...',
        criteriaPlaceholder:
          'Cite SA 505 ¶14, ¶17 (investigating exceptions for misstatement/ECL) and Ind AS 109 / Ind AS 115...',
        effectPlaceholder:
          'Quantify ₹10.00 Cr Zenith adjustment and aggregate ₹74.00 Cr total error (Adjusted PBT ₹46.00 Cr)...',
        modelCondition:
          'Although CFO argued Zenith Fabrics acknowledged the ₹22.00 Cr original invoice (EX-04), Zenith’s confirmation (EX-02) and remittance advice (EX-05) paid ₹12.00 Cr and withheld ₹10.00 Cr over SGS-certified moisture damage on Lots KS-881–890.',
        modelCriteria:
          'Under SA 505 ¶14 & ¶17, a disputed balance is an audit exception—not a clean positive confirmation—requiring investigation of credit-note claims (Ind AS 115) and Expected Credit Loss / bad-debt valuation (Ind AS 109).',
        modelEffect:
          'Zenith requires a ₹10.00 Cr write-off / ECL allowance. Total receivables overstatement equals ₹74.00 Cr (₹50.00 Cr Apex + ₹10.00 Cr Zenith + ₹14.00 Cr Deccan = 12.33× OM), reducing Draft PBT from ₹120.00 Cr to ₹46.00 Cr.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-refusal',
      stage: 'risk-materiality',
      title: 'SA 505 ¶8–9 Management Refusal to Allow Debtor Confirmation',
      context:
        'CFO Ananya Rao (EX-04) ordered your team to remove Apex Global Exports (₹50.00 Cr — 23.8% of Gross AR; 8.33× Overall Materiality; 195 days overdue) from the SA 505 confirmation list, claiming Apex is a "sensitive strategic buyer" and offering verbal assurance.',
      prompt:
        'What is the mandatory audit procedure under SA 505 ¶8 and ¶9?',
      options: [
        {
          id: 'opt-refusal-challenge',
          text: 'Reject excuse under SA 505 ¶8–9; escalate to TCWG, run alternative checks (MCA/POD/cash) & assess SA 705 scope limit.',
        },
        {
          id: 'opt-refusal-accept',
          text: 'Accept the CFO’s restriction to preserve goodwill and substitute an SA 580 letter for ₹50 Cr.',
        },
        {
          id: 'opt-refusal-skip-all',
          text: 'Drop Apex Global from the sample and extrapolate errors from the remaining ₹130 Cr debtors.',
        },
        {
          id: 'opt-refusal-disclaimer-only',
          text: 'Skip alternative procedures and TCWG discussion altogether and issue an immediate Disclaimer of Opinion before sending confirmations.',
        },
      ],
      correctOptionId: 'opt-refusal-challenge',
      relevantExhibitIds: ['ex-01', 'ex-04'],
      weight: 1.0,
      standardReference: 'SA 505 ¶8–9 & SA 705 (Revised)',
      debriefExplanation:
        'Under **SA 505 ¶8**, when management refuses to allow the auditor to send a confirmation request, the auditor MUST: (a) inquire into management’s reasons and seek audit evidence as to their validity and reasonableness; (b) evaluate the implications on assessed RMM (including fraud risk under **SA 240**); and (c) perform alternative procedures (such as inspecting subsequent cash receipts and shipping documents). Under **SA 505 ¶9**, if management’s refusal is unreasonable—or alternative procedures fail—the auditor MUST communicate with TCWG and determine the **SA 705** opinion modification!',
    },
    {
      id: 'dec-authenticity',
      stage: 'testing',
      title: 'Digital Authenticity & Cross-Exhibit Twist (SA 505 ¶10 & ¶A13)',
      context:
        'EX-02 shows three unusual items: DB-01 (apex.global.finance@gmail.com confirming ₹50.00 Cr), DB-03 (ap@deccanlooms.co.in with SPF/DKIM PASS confirming ₹14.00 Cr), and DB-04 (nilgiri.accounts2019@yahoo.co.in confirming ₹6.20 Cr vs. ₹8.00 Cr book). Cross-checking EX-03 and EX-05 reveals the true facts.',
      prompt:
        'Which classification of DB-01, DB-03, and DB-04 accurately reflects EX-02, EX-03, and EX-05?',
      options: [
        {
          id: 'opt-auth-exact',
          text: 'Reject DB-01 (fake Gmail, ₹50 Cr) & DB-03 (lookalike domain + GRN-RET-044, ₹14 Cr); accept DB-04 (GST email + ₹8 Cr cash).',
        },
        {
          id: 'opt-auth-surface',
          text: 'Reject DB-01 (Gmail) and DB-04 (Yahoo −₹1.80 Cr), while accepting DB-03 since SPF/DKIM passed.',
        },
        {
          id: 'opt-auth-accept-all',
          text: 'Accept DB-01, DB-03, and DB-04 as reconciled, leaving ₹0.00 Cr misstatement across all three.',
        },
        {
          id: 'opt-auth-reject-all',
          text: 'Reject all three replies and write off ₹72.00 Cr total because consumer webmail and new domains automatically fail SA 505 ¶A13.',
        },
      ],
      correctOptionId: 'opt-auth-exact',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 505 ¶10, ¶14 & ¶A13; SA 240',
      debriefExplanation:
        'A masterclass in SA 505 ¶A13 forensic corroboration! Surface appearances deceive twice: (1) **DB-03 Deccan Looms** had a corporate-looking domain and `SPF/DKIM PASS`, YET cross-checking `EX-03` (WHOIS shows `deccanlooms.co.in` was created 01 Apr 2026 by Kaveri’s AR Manager; genuine firm uses `.com`) and `EX-05` (`GRN-RET-044` `₹14.00 Cr` physical yarn return + `₹0` cash) exposes a collusive lookalike fraud; (2) **DB-04 Nilgiri** looked odd (`yahoo.co.in` + `-₹1.80 Cr`), YET `EX-03` (official GST portal email + telephone callback) and `EX-05` (`₹1.80 Cr` RTGS-99201 cleared `02 Apr` + `₹6.20 Cr` cleared `10 Apr`) prove `₹8.00 Cr` 100% valid!',
    },
    {
      id: 'dec-exception',
      stage: 'testing',
      title: 'SA 505 ¶14 & ¶17 Exception Escalation — Zenith Fabrics (₹10.00 Cr Dispute)',
      context:
        'Zenith Fabrics (DB-02) confirmed ₹12.00 Cr (paid 08 Apr in EX-05) and withheld ₹10.00 Cr due to moisture-damaged yarn Lots KS-881–890 backed by an SGS inspection certificate (EX-04). CFO insists Zenith agreed to the ₹22.00 Cr original billing, making it a positive confirmation.',
      prompt:
        'How must you handle Zenith Fabrics’ ₹10.00 Cr withholding under SA 505 ¶14 and ¶17?',
      options: [
        {
          id: 'opt-exc-ecl',
          text: 'Flag ₹10 Cr exception (SA 505 ¶14/17), corroborate SGS report & book Ind AS 115 credit note / Ind AS 109 ECL.',
        },
        {
          id: 'opt-exc-positive',
          text: 'Treat DB-02 as a clean ₹22 Cr positive confirmation since original billing was undisputed.',
        },
        {
          id: 'opt-exc-note-only',
          text: 'Keep Receivables at ₹22 Cr with no provision and add a note on commercial negotiations.',
        },
        {
          id: 'opt-exc-defer',
          text: 'Defer the ₹10.00 Cr credit note adjustment to FY 2026–27 on a cash/settlement basis under Ind AS 109.',
        },
      ],
      correctOptionId: 'opt-exc-ecl',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 505 ¶14 & ¶17; Ind AS 109; Ind AS 115',
      debriefExplanation:
        'Under **SA 505 ¶14**, the auditor MUST investigate **exceptions** (differences between information requested and information in the response) to determine whether or not they indicate misstatements. Under **SA 505 ¶17**, exceptions affecting collectability or quality disputes require evaluating **bad-debt / Expected Credit Loss (ECL) valuation (`Ind AS 109`)** and **variable consideration / credit notes (`Ind AS 115`)**. With SGS lab proof and only `₹12.00 Cr` paid, `₹10.00 Cr` (`1.67× OM`) MUST be adjusted!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s "SPF Passed, Cash-in-Transit Mistake & Positive Zenith" Pushback',
      context:
        'In the closing meeting, CFO Ananya Rao pushes back with three seemingly technical points.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Spinning Mills Ltd.',
          statement:
            'Look at the facts objectively: first, fine—our junior in accounts forwarded the Apex Global Gmail from HQ by mistake while trying to be helpful; second, Deccan Looms replied from ap@deccanlooms.co.in with a green SPF and DKIM PASS—you cannot reject a passing corporate email just because cash hasn’t cleared yet; and third, Zenith Fabrics is an honest quality negotiation, not fraud, so why adjust ₹74 Cr and slash PBT from ₹120 Cr to ₹46 Cr?',
        },
      ],
      prompt: 'Select the sharpest forensic refutation using EX-01 through EX-05.',
      options: [
        {
          id: 'opt-conf1-dismantle',
          text: 'Refute all three: Apex struck off + fake IP (₹50 Cr SA 240); Deccan lookalike + GRN-RET-044 (₹14 Cr); Zenith SGS (₹10 Cr) = ₹74 Cr.',
        },
        {
          id: 'opt-conf1-allow-deccan',
          text: 'Accept Deccan (₹14 Cr) as SPF/DKIM passed, adjusting only ₹50 Cr Apex + ₹10 Cr Zenith.',
        },
        {
          id: 'opt-conf1-allow-zenith',
          text: 'Write off ₹64 Cr (Apex + Deccan) as fraud and leave Zenith’s ₹10 Cr dispute unadjusted.',
        },
        {
          id: 'opt-conf1-reconfirm',
          text: 'Issue a second Gmail confirmation request to Apex Global and accept whichever balance they reply with as final evidence.',
        },
      ],
      correctOptionId: 'opt-conf1-dismantle',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 505 ¶10, ¶14, ¶17, ¶A13; SA 240; Ind AS 109',
      debriefExplanation:
        'Every piece of the CFO’s pushback is dismantled by cross-exhibit facts: "Our junior forwarded it by mistake" fails when MCA lists Apex Global as struck off (`EX-03`); `SPF/DKIM PASS` on `deccanlooms.co.in` was engineered by AR Manager Rohit Desai to hide unbooked `GRN-RET-044` (`EX-05`); and non-fraud quality disputes (`Zenith` `₹10.00 Cr`) still require valuation write-down (`Ind AS 109`/`115`)!',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner Review on Nilgiri (Yahoo!) vs. Modified Opinion',
      context:
        'A reviewing partner notices DB-04 Nilgiri came from a Yahoo email with a −₹1.80 Cr difference, while management now offers to book ONLY ₹10.00 Cr for Zenith and leave Apex (₹50 Cr) + Deccan (₹14 Cr) unadjusted.',
      dialogue: [
        {
          speaker: 'Karthik Subramanian, FCA',
          role: 'Engagement Partner (Closing Review)',
          statement:
            'Wait—let’s be balanced. Shouldn’t we write off Nilgiri (₹8.00 Cr) too since it used nilgiri.accounts2019@yahoo.co.in and showed a ₹1.80 Cr discrepancy? On the flip side, if the CFO books Zenith’s ₹10.00 Cr right now and gives us an SA 580 representation on Apex Global and Deccan Looms, can we still sign an Unmodified Opinion?',
        },
      ],
      prompt: 'What is the ONLY SA 505, SA 580, SA 240, and SA 705 compliant partner advice?',
      options: [
        {
          id: 'opt-conf2-precise',
          text: 'Keep Nilgiri (₹0 error — GST email + ₹8 Cr cleared); refuse clean opinion for ₹64 Cr Apex/Deccan (SA 705 + 143(12) + SA 580 void).',
        },
        {
          id: 'opt-conf2-writeoff-nilgiri',
          text: 'Write off Nilgiri (₹8 Cr) as Yahoo fails SA 505 ¶A13, accepting SA 580 on Apex/Deccan.',
        },
        {
          id: 'opt-conf2-unmod-zenith',
          text: 'Sign an Unmodified Opinion once Zenith (₹10 Cr) is booked, relying on SA 580 for Apex/Deccan.',
        },
        {
          id: 'opt-conf2-eom',
          text: 'Sign an Unmodified Opinion with an Emphasis of Matter disclosing HQ IP 103.24.188.42 and the WHOIS records.',
        },
      ],
      correctOptionId: 'opt-conf2-precise',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 505 ¶A13, ¶14; SA 580; SA 705 (Revised); SA 240',
      debriefExplanation:
        'Forensic precision means neither missing disguised frauds (`Apex ₹50 Cr` + `Deccan ₹14 Cr`) NOR penalizing a clean customer (`Nilgiri ₹8 Cr` 100% collected in cash with GST + callback corroboration!). Meanwhile, leaving `₹64.00 Cr` (`10.67× OM`) of spoofed/collusive receivables unadjusted—while relying on **SA 580** representations from the very management involved in HQ IP spoofing—triggers a mandatory **Modified (Adverse/Qualified) Opinion under SA 705 (Revised)** and statutory fraud escalation (`SA 240`, `SA 265 ¶9`, `Sec. 143(12) / CARO 2020`).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa505-recon-sheet',
      title: 'SA 505 Exception Reconciliation & Alternative Procedures Sheet (WP-SA505-RECON)',
      prompt:
        'Prepare a formal **SA 505 Confirmation Exception Reconciliation & Alternative Procedures Memorandum** for Engagement Partner Karthik Subramanian and the Audit Committee of Kaveri Spinning Mills Ltd. (FY 2025–26; Gross AR ₹210.00 Cr; Top-20 Sample ₹180.00 Cr; Draft PBT ₹120.00 Cr; Overall Materiality ₹6.00 Cr; Performance Materiality ₹4.50 Cr). Your workpaper MUST address:\n' +
        '1. **Management Refusal & Spoofed Gmail Forensics (`DB-01`: Apex Global ₹50.00 Cr)**: Document CFO’s SA 505 ¶8 refusal, `apex.global.finance@gmail.com` header failure (`SPF/DKIM FAIL`, HQ IP `103.24.188.42`), MCA strike-off, `₹0.00 Cr` April cash, and `₹50.00 Cr` write-off.\n' +
        '2. **Cross-Exhibit Twist (`DB-03` Collusive vs. `DB-04` Valid)**: Explain why `DB-03` Deccan Looms (`ap@deccanlooms.co.in`, `SPF/DKIM PASS`) fails (`01 Apr` WHOIS by AR Manager Rohit Desai + `GRN-RET-044` `₹14.00 Cr` unbooked return + `₹0` cash), whereas `DB-04` Nilgiri (`yahoo.co.in`, `−₹1.80 Cr`) is 100% valid (GST portal match + MD callback + `₹1.80 Cr` cash-in-transit `02 Apr` + `₹6.20 Cr` `10 Apr` = `₹8.00 Cr` collected).\n' +
        '3. **Disputed Balance Escalation (`DB-02`: Zenith Fabrics ₹10.00 Cr)**: Explain why `DB-02` is an SA 505 ¶14/¶17 exception (not positive), document `₹12.00 Cr` cash + SGS moisture damage (`Lots KS-881–890`), and enforce `₹10.00 Cr` Ind AS 109/115 adjustment.\n' +
        '4. **Portfolio Summary, Adjusted PBT & Reporting**: Reconcile `DB-05` to `DB-20` (`₹86.00 Cr` clean; `₹75.00 Cr` Apr cash), compute Total AR Adjustment (`₹74.00 Cr`) → Adjusted PBT (`₹46.00 Cr`), and state `SA 705` (Adverse/Qualified) + `SA 240` / `SA 265` / `Sec. 143(12)` reporting.',
      guidanceNote:
        'Present structured reconciliation lines with exact debtor codes (`DB-01` to `DB-20`), IP/WHOIS/GRN references, ₹ Crore math, and SA 505 citations.',
      recommendedWords: '450–700 words',
      minWordCount: 299,
      modelAnswer: [
        'WORKPAPER WP-SA505-RECON — SA 505 CONFIRMATION RECONCILIATION & ALTERNATIVE PROCEDURES SHEET',
        'Client: Kaveri Spinning Mills Ltd. (FY 2025–26) | Gross AR: ₹210.00 Cr | Top-20 Sample: ₹180.00 Cr | Draft PBT: ₹120.00 Cr | OM: ₹6.00 Cr | PM: ₹4.50 Cr',
        '1. Clean Corporate Sample (DB-05 to DB-20 — ₹86.00 Cr): Sixteen corporate respondents replied from verified domains (SPF/DKIM PASS), confirmed 100% of book balances (₹86.00 Cr), and paid ₹75.00 Cr (87.2%) across 04–12 April 2026 (EX-01, EX-02). Adjustment required: ₹0.00 Cr.',
        '2. Management Refusal & HQ-Spoofed Gmail (`DB-01`: Apex Global Exports — ₹50.00 Cr Adjustment): Under SA 505 ¶8–9, CFO’s confirmation ban ("sensitive strategic buyer") was rejected as unreasonable. The subsequent reply from apex.global.finance@gmail.com failed SPF/DKIM and originated from Kaveri Spinning’s Coimbatore HQ IP 103.24.188.42 (EX-02, EX-03), failing SA 505 ¶A13 authenticity. Alternative procedures (EX-03 MCA status: Strike Off / Dormant Jan 2026; EX-05: ₹0.00 Cr cash received) prove the ₹50.00 Cr receivable (8.33× OM) is fictitious and requires full ₹50.00 Cr write-off plus SA 240 fraud investigation.',
        '3. Cross-Exhibit Authenticity Reversal (`DB-03` Collusive vs. `DB-04` Valid):',
        '• DB-03 Deccan Looms & Exports LLP (₹14.00 Cr Adjustment): Although ap@deccanlooms.co.in passed SPF/DKIM (EX-02), cross-checking EX-03 (WHOIS shows lookalike domain deccanlooms.co.in was registered 01 Apr 2026 by AR Manager Rohit Desai vs. genuine deccanlooms.com) and EX-05 (unbooked Warehouse Sales Return GRN-RET-044 dated 29 Mar 2026 for ₹14.00 Cr + ₹0.00 Cr cash) proves a collusive fake confirmation concealing an unrecorded return (Ind AS 115). Full ₹14.00 Cr adjustment required.',
        '• DB-04 Nilgiri Technical Textiles (₹0.00 Cr Adjustment): Although nilgiri.accounts2019@yahoo.co.in confirmed ₹6.20 Cr (−₹1.80 Cr gap, EX-02), EX-03 proves that Yahoo address IS Nilgiri’s official GST portal email verified by MD S. Murugan via independent landline callback, and EX-05 verifies RTGS-99201 (₹1.80 Cr cash-in-transit cleared 02 Apr) + NEFT-44092 (₹6.20 Cr cleared 10 Apr) = ₹8.00 Cr 100% cash realized.',
        '4. Disputed Balance Valuation (`DB-02`: Zenith Fabrics — ₹10.00 Cr Adjustment): Zenith paid ₹12.00 Cr on 08 Apr (EX-05) and withheld ₹10.00 Cr citing SGS-certified moisture damage on Lots KS-881–890 (EX-04). Under SA 505 ¶14 & ¶17, this is an exception—not a clean positive confirmation—requiring a ₹10.00 Cr Ind AS 115 Credit Note / Ind AS 109 ECL adjustment.',
        '5. Reconciliation Total & Reporting Conclusion: Total Top-20 Misstatement = ₹50.00 Cr (DB-01) + ₹10.00 Cr (DB-02) + ₹14.00 Cr (DB-03) = **₹74.00 Cr** (12.33× Overall Materiality), reducing Draft PBT from ₹120.00 Cr to **Adjusted PBT of ₹46.00 Cr** (valid confirmed/collected Top-20 AR = ₹106.00 Cr). HQ IP spoofing and WHOIS domain collusion destroy reliance on management SA 580 representations and must be escalated to TCWG under SA 240, SA 265 ¶9, and Sec. 143(12) / CARO 2020. Failure to adjust mandates a Modified (Adverse or Qualified) Opinion under SA 705 (Revised).',
      ],
      keyTerms: [
        { term: '103.24.188.42', aliases: ['apex.global.finance@gmail.com', 'SA 505 ¶8', 'SA 505 ¶A13', '50.00'], rubricPointId: 'rub-refusal-spoof', minOccurrences: 1 },
        { term: 'deccanlooms.co.in', aliases: ['GRN-RET-044', 'Rohit Desai', 'collusive', '14.00'], rubricPointId: 'rub-collusive-valid', minOccurrences: 1 },
        { term: 'Nilgiri', aliases: ['yahoo.co.in', '1.80', '8.00', 'cash-in-transit', 'RTGS-99201'], rubricPointId: 'rub-collusive-valid', minOccurrences: 1 },
        { term: 'Zenith', aliases: ['10.00', 'SGS', 'SA 505 ¶17', 'Ind AS 109'], rubricPointId: 'rub-zenith', minOccurrences: 1 },
        { term: '74.00', aliases: ['46.00', '86.00'], rubricPointId: 'rub-reconciliation', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Adverse', 'Qualified', 'SA 240', 'SA 580', 'Sec. 143(12)'], rubricPointId: 'rub-reporting', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-refusal-spoof',
          criterion: 'Management Refusal & Spoofed Gmail Forensics (DB-01)',
          detail: 'Applies SA 505 ¶8–9 refusal rules and ¶A13 authenticity forensics (HQ IP 103.24.188.42, SPF/DKIM FAIL, MCA strike-off, ₹0 cash) for ₹50.00 Cr adjustment.',
          maxPoints: 6,
        },
        {
          id: 'rub-collusive-valid',
          criterion: 'Hidden Twist — Collusive DB-03 (₹14 Cr) vs. Valid DB-04 (₹8 Cr)',
          detail: 'Exposes Deccan Looms (01 Apr WHOIS by AR Manager + GRN-RET-044) while validating Nilgiri (GST portal Yahoo + MD callback + ₹1.80 Cr + ₹6.20 Cr April cash).',
          maxPoints: 8,
        },
        {
          id: 'rub-zenith',
          criterion: 'Zenith Fabrics Valuation Exception (SA 505 ¶14 & ¶17)',
          detail: 'Rejects CFO’s positive-confirmation claim, cites SGS damage report + ₹12.00 Cr partial payment, and requires ₹10.00 Cr Ind AS 109/115 adjustment.',
          maxPoints: 5,
        },
        {
          id: 'rub-reconciliation',
          criterion: 'Complete Sample Reconciliation & Adjusted PBT Math',
          detail: 'Reconciles DB-05..20 (₹86.00 Cr clean), sums ₹74.00 Cr total adjustment (50 + 10 + 14), and computes Adjusted PBT ₹46.00 Cr.',
          maxPoints: 6,
        },
        {
          id: 'rub-reporting',
          criterion: 'SA 580 Rejection, Fraud Escalation & SA 705 Modification',
          detail: 'Rejects SA 580 representation workaround, mandates SA 705 Adverse/Qualified Opinion if unadjusted, and escalates under SA 240, SA 265 ¶9 & Sec. 143(12).',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-refusal-spoof',
      title: 'SA 505 ¶8 Management Refusal & HQ-Spoofed Gmail on Apex Global (₹50.00 Cr)',
      summary:
        'Challenged CFO’s unreasonable refusal to confirm Apex Global; caught apex.global.finance@gmail.com (SPF/DKIM FAIL) originating from Kaveri Spinning’s HQ IP 103.24.188.42 while MCA showed strike-off and EX-05 showed ₹0 cash.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      standardReference: 'SA 505 ¶8–9, ¶10, ¶A13 & SA 240',
      detectionDecisionIds: ['dec-refusal', 'dec-authenticity', 'dec-conf-1'],
      detectionSampleIds: ['smp-db01'],
    },
    {
      id: 'iss-hidden-twist',
      title: 'Hidden Twist — Collusive Corporate Reply (Deccan ₹14 Cr) vs. Valid Odd Reply (Nilgiri ₹8 Cr)',
      summary:
        'Cross-checking EX-02, EX-03, and EX-05 revealed ap@deccanlooms.co.in (SPF/DKIM PASS) was registered 01 Apr by AR Manager Rohit Desai to hide unbooked return GRN-RET-044 (₹14.00 Cr error), while Nilgiri’s odd yahoo.co.in reply (−₹1.80 Cr) matched GST records, MD callback, and ₹1.80 Cr + ₹6.20 Cr cash realizations (₹0 error).',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 505 ¶A13, ¶14, SA 240 & Ind AS 115',
      detectionDecisionIds: ['dec-authenticity', 'dec-conf-2'],
      detectionCalculationIds: ['calc-nilgiri-cash'],
      detectionRequiredExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      detectionSampleIds: ['smp-db03', 'smp-db04'],
    },
    {
      id: 'iss-zenith-exception',
      title: 'SA 505 ¶17 Exception Escalation — Zenith Fabrics ₹10.00 Cr Damaged-Goods Dispute',
      summary:
        'Refused to mark Zenith Fabrics as a clean positive confirmation despite original billing acknowledgment; corroborated SGS moisture-damage report and ₹12.00 Cr partial payment to require ₹10.00 Cr ECL / credit-note adjustment (Total Error ₹74.00 Cr; Adjusted PBT ₹46.00 Cr).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 505 ¶14, ¶17, Ind AS 109 & Ind AS 115',
      detectionDecisionIds: ['dec-exception', 'dec-conf-1'],
      detectionCalculationIds: ['calc-total-ar-error', 'calc-adjusted-pbt'],
      detectionSampleIds: ['smp-db02'],
    },
    {
      id: 'iss-reporting-sa580',
      title: 'Rejection of SA 580 Representation & Mandatory SA 705 / Fraud Escalation',
      summary:
        'Concluded HQ IP spoofing and WHOIS domain collusion invalidate management representations (SA 580), requiring ₹74.00 Cr adjustment, TCWG / Sec. 143(12) fraud escalation, and SA 705 Modified Opinion if refused.',
      provingExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      standardReference: 'SA 580, SA 705 (Revised), SA 240 & Sec. 143(12)',
      detectionDecisionIds: ['dec-conf-2'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SA 505 ¶8–9, outline the step-by-step protocol an auditor must follow when client management refuses permission to send an external confirmation to a major trade debtor.',
      standardReference: 'SA 505 ¶8–9 & SA 705 (Revised)',
      suggestedAnswer:
        'Under SA 505 ¶8, the auditor must: (1) inquire into management’s reasons and seek audit evidence assessing their validity and reasonableness; (2) evaluate the implications of management’s refusal on the assessment of Risks of Material Misstatement—including fraud risk—and on the NTE of other audit procedures; and (3) perform alternative audit procedures (such as inspecting subsequent cash receipts, shipping/dispatch PODs, and customer purchase orders). Under SA 505 ¶9, if the auditor concludes the refusal is unreasonable, or cannot obtain sufficient appropriate evidence via alternative procedures, the auditor MUST communicate with TCWG (SA 260) and determine the implications for the auditor’s opinion under SA 705 (Revised).',
    },
    {
      id: 'fu-2',
      question:
        'Why can passing SPF and DKIM authentication still fail to guarantee the reliability of an electronic confirmation under SA 505 ¶A13, and what independent corroboration steps should an auditor execute for both corporate lookalike replies and free webmail replies?',
      standardReference: 'SA 505 ¶10 & ¶A13',
      suggestedAnswer:
        'SPF and DKIM only verify that an email came from the domain configured in DNS—not that the domain genuinely belongs to the counterparty! Anyone can register a lookalike domain (e.g., .co.in registered 11 days earlier by client staff vs. genuine .com) and configure valid SPF/DKIM. Under SA 505 ¶A13, the auditor should verify domain age/WHOIS ownership against official MCA/GST directories, inspect originating IP headers against client networks, perform independent telephone callbacks to verified landline numbers, and cross-check responses against independent bank credit advices and gate return logs.',
    },
    {
      id: 'fu-3',
      question:
        'Contrast a timing difference (such as cash-in-transit) with a quality-dispute exception under SA 505 ¶14 and ¶17. How does each affect Trade Receivables and Expected Credit Loss provisioning?',
      standardReference: 'SA 505 ¶14, ¶17 & Ind AS 109',
      suggestedAnswer:
        'Under SA 505 ¶14, every exception must be investigated to determine whether it represents a misstatement or a benign timing difference. When a debtor confirms ₹6.20 Cr because ₹1.80 Cr RTGS was remitted on 30 March and cleared the client’s bank on 02 April (verified in post-year-end bank statements alongside remaining cash collection), no misstatement exists (₹0 adjustment). Conversely, under SA 505 ¶17, when a debtor withholds ₹10.00 Cr due to SGS-certified damaged goods, the dispute directly signals non-recoverability / credit-note obligation requiring immediate revenue/credit-note adjustment (Ind AS 115) or full Expected Credit Loss / bad-debt provisioning (Ind AS 109).',
    },
  ],
};
