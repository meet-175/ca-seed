import { makePublicDecision, makePublicModule } from './pcModuleHelper';
import type { PublicSectionModule } from './types';

export const PUBLIC_PC1B_MODULES: PublicSectionModule[] = [
  // PC-1B.1 — Sec 23, 26, 31–32 — Prospectus, Shelf Prospectus & RHP
  makePublicModule({
    id: 'pc-1b.1',
    chapter: 'III',
    section: 'Sec 23, 26, 31–32',
    title: 'Public Offer Prospectus, Shelf & Red Herring Prospectus',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec26-31-32'],
    briefing:
      'Vindhya Tech Limited plans a ₹150 Cr public issue of equity shares and non-convertible debentures. Verify Sec. 23 public offer modes, Sec. 26 ROC filing timing, Shelf Prospectus validity & PAS-2 updates, and Red Herring Prospectus (RHP) rules.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-1b.1-cm-d1',
        prompt: 'Under Sec. 26(4), when must a copy of the prospectus signed by directors/proposed directors be delivered to the ROC?',
        caseContext: 'Vindhya public offer — pre-publication filing & 90-day issue clock',
        requiredCitations: ['Sec. 26(4)', 'Sec. 26(8)'],
        correct: [
          'On or before publication; issued within 90 days of ROC delivery.',
          'Sec. 26(4) & (8)',
          'Correct. Post-2019 amendment, a signed copy of the prospectus must be delivered to the ROC for filing on or before the date of publication, and issued to the public within 90 days of that delivery.',
        ],
        distractors: [
          [
            'Within 30 days after allotment closes, alongside Form PAS-3 filing.',
            'Sec. 26(4)',
            'Filing must occur on or before publication, never after allotment closes.',
          ],
          [
            'Only after SEBI completes final listing trading approval on exchanges.',
            'Sec. 26(4)',
            'ROC filing precedes public publication and cannot wait until after listing.',
          ],
          [
            'Within 180 days before opening, with zero expiry on issue timeline.',
            'Sec. 26(8)',
            'A prospectus ceases to be valid if not issued within 90 days of ROC delivery.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.1-cm-d2',
        prompt: 'What is the maximum validity of a Shelf Prospectus u/s 31, and what must be filed before each subsequent offer?',
        caseContext: 'Multiple tranche NCD offer — Information Memorandum in Form PAS-2',
        requiredCitations: ['Sec. 31(1)–(2)', 'Form PAS-2'],
        correct: [
          'Valid 1 year from 1st offer opening; file PAS-2 within 1 month prior.',
          'Sec. 31 · Form PAS-2',
          'Correct. A Shelf Prospectus remains valid for up to 1 year from the opening date of the first offer; for second and subsequent offers, an Information Memorandum in Form PAS-2 must be filed within 1 month prior to the issue.',
        ],
        distractors: [
          [
            'Valid 3 years from Board date; file PAS-6 every six months later.',
            'Sec. 31(1)',
            'Validity is strictly 1 year (not 3 years), and updates use Form PAS-2 (not PAS-6).',
          ],
          [
            'Valid 6 months from ROC filing; refile full prospectus every tranche.',
            'Sec. 31(1)',
            'Shelf validity is 1 year from first offer open and uses PAS-2, not a full new prospectus.',
          ],
          [
            'Valid indefinitely until full authorised capital gets subscribed once.',
            'Sec. 31(1)',
            'Sec. 31 caps shelf prospectus validity strictly at 1 year.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.1-cm-d3',
        prompt: 'How many days before the opening of the subscription list and offer must a Red Herring Prospectus (RHP) be filed with the ROC?',
        caseContext: 'Sec. 32 book-built equity issue — price/quantum left open',
        requiredCitations: ['Sec. 32(2)', 'Sec. 32(4)'],
        correct: [
          'At least 3 days before opening of subscription list and offer.',
          'Sec. 32(2)',
          'Correct. Under Sec. 32(2), the Red Herring Prospectus (which omits complete particulars of quantum or price) must be filed with the ROC at least 3 days prior to opening of the subscription list and offer, followed by final prospectus after close.',
        ],
        distractors: [
          [
            'At least 21 clear days before opening, like an AGM notice period.',
            'Sec. 32(2)',
            '21 clear days applies to GM notices u/s 101; RHP filing is at least 3 days prior.',
          ],
          [
            'Within 15 days after closing the book-building price discovery round.',
            'Sec. 32(2)',
            'RHP must be filed at least 3 days BEFORE opening; final prospectus follows close.',
          ],
          [
            'At least 60 days prior, exclusively after shareholders pass a ballot.',
            'Sec. 32(2)',
            'Sec. 32 prescribes at least 3 days prior to opening, not 60 days.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Public Offer Prospectus Filing Pack — Sec. 23, 26, 31–32',
      content:
        'Vindhya Tech Limited public offer checklist: (1) Sec. 23(1)(a) public offer via prospectus (demat mandatory u/s 29); (2) Sec. 26(4) deliver signed prospectus to ROC on or before publication date; issue within 90 days (Sec. 26(8)); (3) Shelf Prospectus (Sec. 31, eligible class notified by SEBI): valid 1 year from first offer opening — file Form PAS-2 Information Memorandum within 1 month prior to each subsequent offer; (4) RHP (Sec. 32, book-building): omits quantum/price; file with ROC ≥3 days before opening; file final prospectus with ROC & SEBI upon closing.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-1b.1-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Prospectus Filing Pack. Are 90-day issue, 1-yr shelf/PAS-2, and 3-day RHP timelines right?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 26', 'Sec. 31', 'Sec. 32'],
        isHandoffCheck: true,
        correct: [
          'Confirm: 90d post-filing issue, 1-yr shelf + PAS-2, 3d prior RHP.',
          'Sec. 26, 31 & 32',
          'Correct. All three statutory clocks (90 days from ROC delivery, 1-year shelf validity with PAS-2 1 month prior, and 3 days prior RHP filing) are verified accurately.',
        ],
        distractors: [
          [
            'Approve issuing the signed prospectus 120 days after ROC delivery.',
            'Sec. 26(8)',
            'Prospectus becomes invalid after 90 days from ROC delivery; must refile.',
          ],
          [
            'Skip PAS-2 filing on tranche two because net worth rose this year.',
            'Sec. 31(2)',
            'PAS-2 Information Memorandum is mandatory before every subsequent tranche, disclosing material changes.',
          ],
          [
            'File the RHP with ROC only after the subscription list closes out.',
            'Sec. 32(2)',
            'RHP must be filed at least 3 days BEFORE subscription list opens.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.1-bm-d2',
        prompt: 'During the RHP stage, Vindhya’s marketing team wants to skip highlighting material changes before closing tranche two under the Shelf Prospectus. What must the Board require?',
        caseContext: 'Sec. 31(2) — new charges created & financial position changes',
        requiredCitations: ['Sec. 31(2) proviso'],
        correct: [
          'Disclose all new charges & financial changes; let applicants withdraw.',
          'Sec. 31(2) proviso',
          'Correct. PAS-2 must capture all material facts (new charges created and changes in financial position since the previous offer). If advance application money was received, applicants must be intimated and refunded within 15 days if they withdraw.',
        ],
        distractors: [
          [
            'Disclose changes orally at roadshows without filing Form PAS-2.',
            'Sec. 31(2)',
            'Oral roadshow remarks never replace mandatory written PAS-2 ROC filing.',
          ],
          [
            'Forfeit advance application money from investors who decide to exit.',
            'Sec. 31(2) proviso',
            'If an applicant opts to withdraw after changes, refund must be made within 15 days.',
          ],
          [
            'Wait until the annual report AGM to mention newly created charges.',
            'Sec. 31(2)',
            'Material charges must be disclosed before each subsequent offer under the shelf.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-1b.1-bm-standalone-d1',
      prompt: 'Standalone Board Review — When is an abridged prospectus NOT required to accompany an application form u/s 33?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 33(1) proviso'],
      correct: [
        'Bona fide underwriting invitation or shares not offered to public.',
        'Sec. 33(1) proviso',
        'Correct. Under Sec. 33(1) proviso, no abridged prospectus is required when forms are issued for a bona fide invitation to enter an underwriting agreement, OR in relation to securities NOT offered to the public.',
      ],
      distractors: [
        [
          'Whenever the public equity offer size remains below ₹500 crore.',
          'Sec. 33(1)',
          'There is no ₹500 Cr monetary exemption from attaching an abridged prospectus.',
        ],
        [
          'Whenever promoters already hold more than 51% equity voting stake.',
          'Sec. 33(1)',
          'Promoter shareholding percentage never waives the abridged prospectus rule.',
        ],
        [
          'Whenever the company pays a flat ₹50,000 fee to skip disclosure.',
          'Sec. 33(3)',
          'No fee waives Sec. 33; breach attracts ₹50,000 penalty per default instead.',
        ],
      ],
    }),
    verifyFlags: ['Sec 26', 'Sec 31', 'Sec 32', 'PAS-2'],
  }),

  // PC-1B.2 — Sec 25 & 34–35 — Deemed Prospectus & Liability Defences
  makePublicModule({
    id: 'pc-1b.2',
    chapter: 'III',
    section: 'Sec 25 & 34–35',
    title: 'Deemed Prospectus & Director Liability Defences',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec25-34-35'],
    briefing:
      'Vindhya Tech Limited allotted shares to an intermediary issue house, which re-offered them to the public 4 months later. Separately, a draft prospectus contains an overstated revenue figure. Test Sec. 25 Offer-for-Sale presumption and Sec. 34/35 liability defences.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-1b.2-cm-d1',
        prompt: 'Under Sec. 25(2), when is an allotment to an issue house presumed to be a "deemed prospectus" (Offer for Sale)?',
        caseContext: '4-month gap between allotment and public offer',
        requiredCitations: ['Sec. 25(1)–(2)'],
        correct: [
          'If offered to public within 6 months, or whole sum not yet received.',
          'Sec. 25(2)',
          'Correct. Sec. 25(2) creates a statutory presumption that allotment was with a view to offer to the public if: (a) offer is made within 6 months of allotment/agreement, OR (b) whole consideration to the company was not yet received on the offer date.',
        ],
        distractors: [
          [
            'Only if offered to public within 30 days at a premium over face value.',
            'Sec. 25(2)',
            'The statutory presumption window is 6 months, regardless of issue price.',
          ],
          [
            'Only if offered to public after 12 months with SEBI written consent.',
            'Sec. 25(2)',
            'The presumption triggers within 6 months, not after 12 months.',
          ],
          [
            'Never applies when the intermediary is a registered domestic bank.',
            'Sec. 25(1)',
            'Offer-for-sale deemed prospectus applies regardless of intermediary bank status.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.2-cm-d2',
        prompt: 'What criminal liability u/s 34 applies to every person authorising issue of a prospectus with an untrue or misleading statement?',
        caseContext: 'Sec. 34 links directly to Sec. 447 fraud penalties',
        requiredCitations: ['Sec. 34', 'Sec. 447'],
        correct: [
          'Liable u/s 447 fraud unless immaterial or reasonable belief shown.',
          'Sec. 34 · Sec. 447',
          'Correct. Under Sec. 34, any person authorising such prospectus faces Sec. 447 fraud liability — EXCEPT if they prove the statement/omission was immaterial OR they had reasonable grounds to believe (and did believe) it was true up to issue.',
        ],
        distractors: [
          [
            'Simple ₹10,000 administrative compounding fee with zero jail risk.',
            'Sec. 34',
            'Sec. 34 invokes serious Sec. 447 fraud imprisonment and fines, not ₹10,000.',
          ],
          [
            'Liability hits only the merchant banker and never company directors.',
            'Sec. 34',
            'Every person authorising issue (incl. directors & experts) can face Sec. 34.',
          ],
          [
            'Only omission of facts triggers Sec. 447; misstatements are civil.',
            'Sec. 34',
            'BOTH untrue/misleading statements AND misleading omissions trigger Sec. 34.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Prospectus Liability & Sec. 25 Assessment Memo',
      content:
        'Vindhya Tech Limited — Sec. 25 / 34 / 35 review: (1) Allotment to issue house re-offered after 4 months (≤6 months) IS presumed a deemed prospectus u/s 25(2) — must add net consideration & inspection details u/s 25(3) and be signed by ≥2 directors (or ≥50% partners if firm); (2) Sec. 34 Criminal Liability → Sec. 447 fraud (defence: immaterial OR reasonable belief true); (3) Sec. 35 Civil Liability → compensate subscriber loss (defences: withdrew consent before issue, issued without knowledge/consent + prompt public notice, OR relied on expert with reasonable belief). Note: Sec. 36 covers fraudulent inducement to invest.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-1b.2-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Liability Memo. Does a 4-month issue-house resale escape Sec. 25 deemed prospectus rules?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 25(2)–(3)'],
        isHandoffCheck: true,
        correct: [
          'Confirm: 4 months ≤ 6 months, so Sec. 25 deemed prospectus applies.',
          'Sec. 25(2)–(3)',
          'Correct. Since 4 months is within the 6-month statutory presumption, the Offer-for-Sale document carries full prospectus disclosures, extra Sec. 25(3) particulars, and full civil/criminal liability.',
        ],
        distractors: [
          [
            'Treat the resale purely as a private placement exempt from Sec. 26.',
            'Sec. 25(1)',
            'Sec. 25 expressly deems the OFS document to be a company-issued prospectus.',
          ],
          [
            'Waive director signatures since the issue house printed the document.',
            'Sec. 25(4)',
            'Sec. 25(4) requires signature by ≥2 directors of a company (or half of partners).',
          ],
          [
            'Assume Sec. 25 only applies if the company received cash on day one.',
            'Sec. 25(2)(b)',
            'Unpaid consideration at offer date is an INDEPENDENT trigger for deemed prospectus.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.2-bm-d2',
        prompt: 'An independent director never consented to the overstated draft prospectus and only learnt of it after publication. How can she claim the Sec. 35(2) civil defence?',
        caseContext: 'Sec. 35(2)(b) — prompt reasonable public notice defence',
        requiredCitations: ['Sec. 35(2)(b)'],
        correct: [
          'Give reasonable public notice right away that it lacked her consent.',
          'Sec. 35(2)(b)',
          'Correct. Under Sec. 35(2)(b), a director escapes civil liability by proving the prospectus was issued without her knowledge or consent AND that on becoming aware she forthwith gave reasonable public notice stating so.',
        ],
        distractors: [
          [
            'Resign quietly through email to the MD without notifying the public.',
            'Sec. 35(2)(b)',
            'Silent resignation does not satisfy the statutory public-notice requirement.',
          ],
          [
            'Wait until the next annual AGM to object verbally before members.',
            'Sec. 35(2)(b)',
            'Notice must be given forthwith upon becoming aware, not months later at AGM.',
          ],
          [
            'Sign the final prospectus anyway and rely solely on board indemnity.',
            'Sec. 35(2)',
            'Signing with knowledge defeats both absence-of-consent and good-faith defences.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-1b.2-bm-standalone-d1',
      prompt: 'Standalone Board Review — When does Sec. 35(3) impose unlimited personal liability on directors without any defence?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 35(3)'],
      correct: [
        'When issued with intent to defraud applicants or for fraudulent purpose.',
        'Sec. 35(3)',
        'Correct. Under Sec. 35(3), where it is proved that a prospectus was issued with intent to defraud applicants or for any fraudulent purpose, every responsible director/promoter/expert is personally liable without limitation of liability for all losses.',
      ],
      distractors: [
        [
          'Whenever share trading price falls 20% within six months of listing.',
          'Sec. 35(3)',
          'Normal market price decline without fraud never triggers unlimited Sec. 35(3) liability.',
        ],
        [
          'Whenever an underwriting agency declines to buy unsubscribed shares.',
          'Sec. 35(3)',
          'Undersubscription triggers Sec. 39 refund duties, not unlimited fraud liability.',
        ],
        [
          'Whenever ROC raises a formatting query regarding font size in PAS-3.',
          'Sec. 35(3)',
          'Clerical formatting queries do not constitute fraudulent intent u/s 35(3).',
        ],
      ],
    }),
    verifyFlags: ['Sec 25', 'Sec 34', 'Sec 35'],
  }),

  // PC-1B.3 — Sec 39–40 — Minimum Subscription, Listing & Separate Bank Account
  makePublicModule({
    id: 'pc-1b.3',
    chapter: 'III',
    section: 'Sec 39–40',
    title: 'Minimum Subscription (90%), Listing & Separate Bank Account',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec39-40'],
    briefing:
      'Vindhya Tech Limited opens its ₹150 Cr IPO on 10 June. Check Sec. 39 minimum subscription (90% / 30 days / 15-day refund at 15% p.a.), Sec. 40 prior listing permission, separate scheduled bank account rules, and PAS-3 allotment return.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-1b.3-cm-d1',
        prompt: 'What happens under Sec. 39(3) if minimum subscription (90% per SEBI) is NOT received within 30 days of prospectus issue?',
        caseContext: 'Refund window and statutory penal interest rate',
        requiredCitations: ['Sec. 39(1)–(3)', 'Rule 11 PAS Rules'],
        correct: [
          'Refund entire application money in 15 days; else 15% p.a. interest.',
          'Sec. 39(3) · Rule 11',
          'Correct. If stated minimum subscription (90% per SEBI ICDR) is not received within 30 days (or SEBI-specified period), all application money must be repaid within 15 days from closure of issue — failing which directors in default are jointly & severally liable with 15% p.a. interest.',
        ],
        distractors: [
          [
            'Keep funds for 60 extra days until promoters arrange bridge funding.',
            'Sec. 39(3)',
            'No allotment may occur below minimum subscription; refund must occur in 15 days.',
          ],
          [
            'Allot shares on pro-rata basis to applicants and refund the balance.',
            'Sec. 39(1)',
            'Sec. 39(1) strictly bars ANY allotment unless minimum subscription is received.',
          ],
          [
            'Refund within 45 days carrying simple statutory interest of 6% p.a.',
            'Rule 11 PAS Rules',
            'Rule 11 mandates refund in 15 days from closure, else 15% p.a. interest.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.3-cm-d2',
        prompt: 'Under Sec. 40(1)–(3), what are the two mandatory safeguards BEFORE Vindhya can touch public-offer application monies?',
        caseContext: 'Exchange permission & ring-fenced scheduled bank account',
        requiredCitations: ['Sec. 40(1)–(3)'],
        correct: [
          'Prior exchange permission + keep money in separate scheduled bank a/c.',
          'Sec. 40(1)–(3)',
          'Correct. Every company making a public offer must apply to ≥1 recognised stock exchange(s) and obtain permission BEFORE offer (else allotment is void), AND keep all application money in a separate bank account in a scheduled bank used ONLY for allotment adjustment or refund.',
        ],
        distractors: [
          [
            'Post-allotment exchange filing + keep funds in main operating cash.',
            'Sec. 40(1)',
            'Exchange permission is a pre-condition (void if refused), and funds cannot mix with operating cash.',
          ],
          [
            'Board approval alone + invest idle money in short-term equity funds.',
            'Sec. 40(3)',
            'Application money cannot be used for equity trading or working capital.',
          ],
          [
            'ROC approval alone + hold cash in any foreign private bank account.',
            'Sec. 40(3)',
            'Sec. 40(3) specifically requires a separate account in a SCHEDULED bank.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'IPO Allotment, Listing & PAS-3 Control Sheet — Sec. 39–40',
      content:
        'Vindhya ₹150 Cr public offer: (1) Sec. 40(1) apply & obtain listing permission from ≥1 recognised stock exchange before public offer (refusal renders ALL allotments void); (2) Sec. 40(3) hold application money exclusively in a separate scheduled bank a/c (adjustment against allotment OR refund ONLY); (3) Sec. 39(1)–(3) receive ≥90% min subscription within 30 days (else refund in 15 days from closure; default = 15% p.a. + ₹1,000/day capped ₹1L u/s 39(5)); (4) Sec. 39(4) file Return of Allotment in Form PAS-3 within 30 days of allotment; (5) Underwriting commission (Sec. 40(6) / Rule 13): max 5% shares / 2.5% debentures (or lower AOA rate).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-1b.3-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Control Sheet. Can treasury borrow ₹12 Cr from the IPO bank account for urgent vendor bills?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 40(3)', 'Sec. 40(5)'],
        isHandoffCheck: true,
        correct: [
          'Reject: account is strictly for allotment adjustment or refunds only.',
          'Sec. 40(3) & (5)',
          'Correct. Sec. 40(3) restricts the separate scheduled bank account strictly to adjustment against allotment OR repayment where securities cannot be allotted. Breach triggers Sec. 40(5) fines (₹5L–₹50L co; ₹50k–₹3L officers).',
        ],
        distractors: [
          [
            'Approve for 10 days provided Vindhya pays 12% internal interest back.',
            'Sec. 40(3)',
            'No temporary borrowing or vendor diversion is allowed even with interest.',
          ],
          [
            'Approve once 50% of subscribers have submitted valid online bids.',
            'Sec. 40(3)',
            'Restriction continues until actual allotment adjustment/listing completes.',
          ],
          [
            'Approve solely with Audit Committee chairperson email confirmation.',
            'Sec. 40(3)',
            'No committee email can override the statutory Sec. 40(3) ring-fence.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.3-bm-d2',
        prompt: 'Under Sec. 40(6) & Rule 13, what maximum underwriting commission may Vindhya pay on public issue of shares vs debentures?',
        caseContext: 'AOA authorization + Rule 13 caps (5% / 2.5%)',
        requiredCitations: ['Sec. 40(6)', 'Rule 13 PAS Rules'],
        correct: [
          'Lower of AOA rate or 5% on shares and 2.5% on debentures issue price.',
          'Sec. 40(6) · R.13',
          'Correct. Commission requires AOA authorization, must be paid only out of issue proceeds or profits, and cannot exceed 5% of issue price for shares or 2.5% for debentures (or lower AOA limit). Zero commission on non-public issues.',
        ],
        distractors: [
          [
            'Flat 10% on equity shares and 7.5% on secured debentures in all cos.',
            'Rule 13 PAS Rules',
            'Rule 13 strictly caps underwriting commission at 5% (shares) and 2.5% (debentures).',
          ],
          [
            'Any rate agreed with underwriters regardless of Articles of Assn.',
            'Rule 13 PAS Rules',
            'Articles of Association MUST authorise payment of commission.',
          ],
          [
            '2.5% on equity shares and 5% on debentures, paid before ROC filing.',
            'Rule 13 PAS Rules',
            'Percentages are reversed: 5% max for shares and 2.5% max for debentures.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-1b.3-bm-standalone-d1',
      prompt: 'Standalone Board Review — What is the Form PAS-3 Return of Allotment filing deadline u/s 39(4) & Rule 12?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 39(4)', 'Rule 12 PAS Rules'],
      correct: [
        'Within 30 days of allotment, with list of allottees & valuation.',
        'Sec. 39(4) · PAS-3',
        'Correct. Whenever a company with share capital makes any allotment of securities, it must file Return of Allotment in Form PAS-3 with ROC within 30 days of allotment along with prescribed list of allottees (and valuation report for non-cash consideration).',
      ],
      distractors: [
        [
          'Within 15 days of allotment, matching private-offer refund window.',
          'Rule 12 PAS Rules',
          'PAS-3 is 30 days from allotment (15 days is the Sec. 39(3)/42 refund clock).',
        ],
        [
          'Within 60 days of allotment, combined with annual Form MGT-7 file.',
          'Rule 12 PAS Rules',
          'Statutory deadline for Form PAS-3 is 30 days from allotment date.',
        ],
        [
          'Within 90 days after the end of the financial year of allotment.',
          'Rule 12 PAS Rules',
          'PAS-3 is an event-based 30-day filing, not a post-year-end annual return.',
        ],
      ],
    }),
    verifyFlags: ['Sec 39', 'Sec 40', 'PAS-3'],
  }),

  // PC-1B.4 — Rule 9A & PAS-6 (contrast with Rule 9B) — Mandatory Demat
  makePublicModule({
    id: 'pc-1b.4',
    chapter: 'III',
    section: 'Rule 9A & PAS-6',
    title: 'Mandatory Demat (Unlisted Public vs Rule 9B Private Cos)',
    effectiveFrom: '2025-02-12',
    lawRefIds: ['pub-rule9a-pas6'],
    briefing:
      'Vindhya’s unlisted public subsidiary and a separate non-small private group company are issuing and transferring securities. Apply Rule 9A (unlisted public cos + half-yearly PAS-6) and contrast it with the amended Rule 9B private-company deadline (30 Jun 2025 + 18-month rolling rule).',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-1b.4-cm-d1',
        prompt: 'Under Rule 9A (unlisted public companies), what must happen BEFORE a holder transfers shares or subscribes to a rights/bonus issue?',
        caseContext: 'Sec. 29 & Rule 9A PAS Rules — ISIN & demat lock',
        requiredCitations: ['Sec. 29', 'Rule 9A(3)–(4) PAS'],
        correct: [
          'Securities must be in demat form first, with company ISIN secured.',
          'Rule 9A(3)–(4)',
          'Correct. Every unlisted public company must secure an ISIN and facilitate demat. Any holder wishing to transfer securities OR subscribe to any issue (private placement, bonus, or rights) must ensure existing holdings are dematerialised beforehand.',
        ],
        distractors: [
          [
            'Physical share certificates remain freely transferable without ISIN.',
            'Rule 9A(3)',
            'Rule 9A(3)(a) bars transfer of securities held in physical form.',
          ],
          [
            'Only promoters must dematerialise; minority investors stay physical.',
            'Rule 9A(3)',
            'Promoters/directors/KMP must demat before ANY company issue, AND any subscriber must hold existing shares in demat.',
          ],
          [
            'Rule 9A applies strictly to listed companies exceeding ₹500 Cr PU.',
            'Rule 9A(1)',
            'Rule 9A governs UNLISTED public companies (excl. Nidhi, Govt co, WOS).',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.4-cm-d2',
        prompt: 'Which reconciliation form must an unlisted public company file under Rule 9A(8), and by what deadlines?',
        caseContext: 'Half-yearly Share Capital Audit Report in Form PAS-6',
        requiredCitations: ['Rule 9A(8) PAS', 'Form PAS-6'],
        correct: [
          'Half-yearly Form PAS-6 within 60 days of each half-year end.',
          'Rule 9A(8) · PAS-6',
          'Correct. Rule 9A(8) mandates filing Form PAS-6 (certified by a PCS or PCA) within 60 days from the conclusion of each half-year — i.e. 30 May (for 31 Mar) and 29 November (for 30 Sep).',
        ],
        distractors: [
          [
            'Annual Form PAS-3 within 30 days after holding the annual AGM.',
            'Rule 9A(8)',
            'PAS-3 is Return of Allotment; demat reconciliation is half-yearly PAS-6.',
          ],
          [
            'Quarterly Form DPT-3 within 15 days of every calendar quarter end.',
            'Rule 9A(8)',
            'DPT-3 is an annual deposit return; PAS-6 is half-yearly within 60 days.',
          ],
          [
            'One-time Form INC-20A filed once inside 180 days of incorporation.',
            'Rule 9A(8)',
            'INC-20A is commencement declaration; PAS-6 repeats every half-year.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.4-cm-d3',
        prompt: 'Contrast Rule 9A with Rule 9B (non-small private companies): what is the extended compliance deadline and rolling rule (eff. 12 Feb 2025)?',
        caseContext: 'PAS Amendment Rules, 2025 — 30 Jun 2025 + 18-month rolling rule',
        requiredCitations: ['Rule 9B(2) PAS'],
        correct: [
          'Extended to 30 Jun 2025; later non-small cos get 18m from FY close.',
          'Rule 9B(2) (2025)',
          'Correct. Under the 12 Feb 2025 amendment, non-small private cos (as on 31 Mar 2023) received an extended deadline of 30 June 2025 (from 30 Sep 2024). Any private co that ceases to be a Small Company (≥₹10 Cr PU or ≥₹100 Cr TO eff. 1 Dec 2025) after 31 Mar 2023 gets 18 months from that FY close.',
        ],
        distractors: [
          [
            'Permanent deadline stayed 30 Sep 2024 with zero rolling grace time.',
            'Rule 9B(2)',
            'The 12 Feb 2025 amendment explicitly extended the initial deadline to 30 June 2025.',
          ],
          [
            'Rule 9B forces Small Companies and Govt cos to demat within 30 days.',
            'Rule 9B(1)',
            'Small Companies (excl. holding/subsidiary) and Govt companies are exempt from Rule 9B.',
          ],
          [
            'Deadline pushed to 31 Dec 2029 with no half-yearly PAS-6 obligation.',
            'Rule 9B(2)',
            'Initial deadline was 30 June 2025 (plus 18-month rolling window), not 2029.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Demat Compliance Comparison — Rule 9A vs Rule 9B',
      content:
        'Rule 9A (Unlisted Public Cos, excl. Nidhi/Govt/WOS): ISIN required; all new issues in demat only; promoters/directors/KMP holdings demat pre-issue; transfers & rights/bonus subscriptions require demat; file half-yearly PAS-6 (PCS/PCA certified) within 60 days of 31 Mar (by 30 May) and 30 Sep (by 29 Nov). Contrast Alpha Tech Pvt Ltd (WOS of Vindhya — note: Rule 9B applies to non-small private cos; small cos ≤₹10 Cr PU & ≤₹100 Cr TO eff. 1 Dec 2025 are exempt EXCEPT holding/subsidiaries!). Rule 9B deadline: 30 Jun 2025 for existing non-small cos + 18-month rolling window from FY close for newly non-small cos (eff. 12 Feb 2025).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-1b.4-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Demat Comparison. Is Alpha Tech Pvt Ltd (100% subsidiary of Vindhya) exempt as a "Small Company"?',
        caseContext: 'Cross-role verification — Sec. 2(85) proviso & Rule 9B',
        requiredCitations: ['Sec. 2(85) proviso', 'Rule 9B'],
        isHandoffCheck: true,
        correct: [
          'No: subsidiaries cannot be Small Companies, so Rule 9B applies.',
          'Sec. 2(85) · R.9B',
          'Correct. Alpha Tech is a wholly-owned subsidiary of Vindhya Tech Limited (and deemed public u/s 2(71) proviso). A subsidiary can NEVER be a Small Company u/s 2(85) proviso, even if capital/turnover sit below ₹10 Cr / ₹100 Cr (though Rule 9A(11) specifically exempts WOS from Rule 9A — verify entity class carefully).',
        ],
        distractors: [
          [
            'Yes: every subsidiary below ₹10 Cr paid-up capital stays exempt.',
            'Sec. 2(85) proviso',
            'Holding and subsidiary companies are expressly barred from Small Company status.',
          ],
          [
            'Exempt until its half-yearly PAS-6 balance crosses ₹100 crore.',
            'Rule 9B',
            'No ₹100 Cr PAS-6 balance exemption exists.',
          ],
          [
            'Rule 9B applies exclusively to companies incorporated after 2025.',
            'Rule 9B(2)',
            'Rule 9B covers existing non-small private companies too (30 Jun 2025 deadline).',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-1b.4-bm-d2',
        prompt: 'Under Rule 9A(11), which three unlisted public company classes are exempt from mandatory Rule 9A dematerialisation?',
        caseContext: 'Rule 9A(11) — Nidhi, Government Co, and WOS',
        requiredCitations: ['Rule 9A(11) PAS'],
        correct: [
          'Nidhi companies, Government companies, and wholly-owned subsidiaries.',
          'Rule 9A(11) PAS',
          'Correct. Rule 9A(11) exempts Nidhi companies, Government companies, and wholly-owned subsidiaries (WOS) from mandatory dematerialisation and half-yearly PAS-6 filing.',
        ],
        distractors: [
          [
            'All IT startups, Section 8 charities, and manufacturing SMEs alike.',
            'Rule 9A(11)',
            'Only Nidhi, Government companies, and WOS are listed in Rule 9A(11).',
          ],
          [
            'Any public company with fewer than 50 shareholders on its register.',
            'Rule 9A(11)',
            'Shareholder count below 50 does not exempt an unlisted public company.',
          ],
          [
            'Companies declaring zero dividend during the preceding three years.',
            'Rule 9A(11)',
            'Dividend history has zero bearing on Rule 9A(11) exemption.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-1b.4-bm-standalone-d1',
      prompt: 'Standalone Board Review — What happens if a private company stays physical past its Rule 9B deadline and tries to allot a rights issue?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 9B(3)–(4) PAS'],
      correct: [
        'Cannot offer securities until promoter/director/KMP shares demat.',
        'Rule 9B(3) PAS',
        'Correct. Before making any offer for issue of securities, buy-back, bonus, or rights offer after the Rule 9B deadline, the company must ensure the entire holdings of its promoters, directors, and KMP are dematerialised.',
      ],
      distractors: [
        [
          'May issue physical certificates freely after paying ₹5,000 stamp fee.',
          'Rule 9B(3)',
          'Post-deadline issues must be in demat form only; stamp fee never waives Rule 9B.',
        ],
        [
          'Only listed stock exchange orders can stop an unlisted rights issue.',
          'Rule 9B(3)',
          'Statutory bar applies directly under PAS Rules without exchange intervention.',
        ],
        [
          'Physical share allotments remain valid if approved via Special Res.',
          'Rule 9B(3)',
          'Shareholders cannot waive Rule 9B dematerialisation via Special Resolution.',
        ],
      ],
    }),
    verifyFlags: ['Rule 9A', 'Rule 9B', 'PAS-6'],
  }),
];
