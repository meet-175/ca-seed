import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Flag,
  Lock,
  Mail,
  Package,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Unlock,
} from 'lucide-react';
import {
  SA501_BIN07_OPTIONS,
  SA501_BIN14_BAYS,
  SA501_BIN22_OPTIONS,
  SA501_BINS,
  SA501_COLDCHAIN_OPTIONS,
  SA501_DOC_STAGE_MAP,
  SA501_MAP_LEGEND,
  SA501_STATIC_NARRATIVES,
  SA501_TOTAL_INVENTORY_LAKHS,
  Sa501WarehouseStage,
  buildSa501ColdChainVisitDoc,
  buildSa501ScheduleDocs,
} from '../data/workbenches/sa501Data';
import {
  DeskDocument,
  DeskGameState,
  QueryRecipient,
  Sa501State,
} from '../types/desk';

interface Sa501WarehouseWorkbenchProps {
  doc: DeskDocument;
  state: DeskGameState;
  onUpdateState: (updater: (prev: DeskGameState) => DeskGameState) => void;
  onNotify: (msg: string) => void;
  onOpenQueryWithPreset: (recipient: QueryRecipient, templateId?: string) => void;
  onOpenDoc: (docId: string) => void;
}

function appendLine(existing: string, line: string): string {
  if (existing.includes(line)) return existing;
  return existing.trim() ? `${existing.trim()}\n• ${line}` : `• ${line}`;
}

export function Sa501WarehouseWorkbench({
  doc,
  state,
  onUpdateState,
  onNotify,
  onOpenQueryWithPreset,
  onOpenDoc,
}: Sa501WarehouseWorkbenchProps) {
  const s = state.sa501;
  const [stage, setStage] = useState<Sa501WarehouseStage>('map');
  const [countedBays, setCountedBays] = useState<string[]>([]);
  const [bin22Choice, setBin22Choice] = useState<Sa501State['bin22Action']>(
    s.bin22Action === 'pending' ? 'queried-access' : s.bin22Action
  );
  const [bin07Choice, setBin07Choice] = useState<Sa501State['bin07Decision']>(
    s.bin07Decision === 'pending' ? 'count-and-exclude' : s.bin07Decision
  );
  const [showFullSheet, setShowFullSheet] = useState(false);

  useEffect(() => {
    const mapped = SA501_DOC_STAGE_MAP[doc.id];
    if (mapped) setStage(mapped);
  }, [doc.id]);

  useEffect(() => {
    if (state.wp2WarehouseOpen) setStage('map');
  }, [state.wp2WarehouseOpen]);

  const tokenPerNormalBin = state.consequences.sa210PriorAuditorContacted ? 1 : 2;

  const selectedBins = useMemo(
    () => SA501_BINS.filter((b) => s.selectedBinIds.includes(b.id)),
    [s.selectedBinIds]
  );

  const selectionTokenCost = useMemo(
    () =>
      selectedBins.reduce(
        (sum, bin) => sum + (bin.isConsignment ? 1 : tokenPerNormalBin),
        0
      ),
    [selectedBins, tokenPerNormalBin]
  );

  const selectedValueLakhs = useMemo(
    () => selectedBins.reduce((sum, b) => sum + b.valueLakhs, 0),
    [selectedBins]
  );

  const hasBin14 = s.selectedBinIds.includes('bin-14');
  const hasBin22 = s.selectedBinIds.includes('bin-22');
  const hasBin07 = s.selectedBinIds.includes('bin-07');
  const lowSampleCount = selectedBins.filter((b) => b.tier === 'Low').length;
  const medSampleCount = selectedBins.filter((b) => b.tier === 'Medium').length;

  const loggedTotalLakhs =
    (s.bin14MisstatementLogged ? 8.1 : 0) +
    (s.bin22MisstatementLogged ? 35 : 0) +
    (s.coldChainDamageLogged ? 8.5 : 0) +
    (s.bin07Decision === 'include' ? 28 : 0);

  const combinedWithSa505Lakhs =
    loggedTotalLakhs + (state.consequences.sa505Tb18MisstatementLogged ? 7 : 0);

  const patchSa501 = (
    updater: (prev: DeskGameState) => {
      sa501?: Partial<Sa501State>;
      statePatch?: Partial<DeskGameState>;
      consequencePatch?: Partial<DeskGameState['consequences']>;
      procedureLine?: string;
      addDoc?: DeskDocument;
      autoAttachDocId?: string;
    }
  ) => {
    onUpdateState((prev) => {
      const res = updater(prev);
      const nextInbox =
        res.addDoc && !prev.inbox.some((d) => d.id === res.addDoc!.id)
          ? [res.addDoc, ...prev.inbox]
          : prev.inbox;
      const wp2 = prev.workingPapers['WP-02'];
      const nextAttached =
        res.autoAttachDocId && !wp2.attachedDocIds.includes(res.autoAttachDocId)
          ? [...wp2.attachedDocIds, res.autoAttachDocId]
          : wp2.attachedDocIds;
      return {
        ...prev,
        ...(res.statePatch ?? {}),
        inbox: nextInbox,
        consequences: { ...prev.consequences, ...(res.consequencePatch ?? {}) },
        sa501: { ...prev.sa501, ...(res.sa501 ?? {}) },
        workingPapers: {
          ...prev.workingPapers,
          'WP-02': {
            ...wp2,
            attachedDocIds: nextAttached,
            procedure: res.procedureLine
              ? appendLine(wp2.procedure, res.procedureLine)
              : wp2.procedure,
          },
        },
      };
    });
  };

  const toggleBinSelection = (binId: string) => {
    if (s.selectionLocked) return;
    patchSa501((prev) => {
      const exists = prev.sa501.selectedBinIds.includes(binId);
      const nextIds = exists
        ? prev.sa501.selectedBinIds.filter((id) => id !== binId)
        : [...prev.sa501.selectedBinIds, binId];
      return { sa501: { selectedBinIds: nextIds } };
    });
  };

  const handleProceedToObservation = () => {
    if (s.selectedBinIds.length === 0) {
      onNotify('Select at least one bin on the Warehouse Map before proceeding.');
      return;
    }
    const skippedBin14 = !hasBin14;
    const skippedBin22 = !hasBin22 && !state.consequences.sa210ScopeLimitAccepted;
    const selectedAll24 = s.selectedBinIds.length >= 20;
    const skippedLowSample = lowSampleCount === 0 && medSampleCount === 0;
    const tooFew = s.selectedBinIds.length < 4;

    const spent = Math.min(state.timeTokens, selectionTokenCost);
    const overBudget = selectionTokenCost > state.timeTokens;

    let complianceDelta = 0;
    let evidenceDelta = 0;
    let notice = `Observation plan locked (${s.selectedBinIds.length} bins · −${spent} Time Tokens). Day 13 fieldwork started!`;

    if (skippedBin14) {
      complianceDelta -= 25;
      notice =
        'Red Pen Warning (SA 501 ¶4): You skipped high-risk Bin 14 (₹1.85 Cr, prior year discrepancy)! Compliance −25. Re-open selection to include Bin 14.';
    } else if (skippedBin22) {
      complianceDelta -= 20;
      notice =
        'Red Pen Warning (SA 501 ¶7): You skipped Bin 22 (₹2.10 Cr) because it is locked! Compliance −20. Include Bin 22 to execute alternative procedures.';
    } else if (selectedAll24 || overBudget) {
      notice =
        'Inefficiency Warning (SA 501): Selecting too many bins depleted your Time Tokens! SA 501 allows risk-based sampling (6–8 bins).';
    } else if (skippedLowSample || tooFew) {
      notice =
        'Coverage Note: Include a representative mix of high, medium (Bin 09/03/13), and low-value bins alongside Bin 07 consignment.';
    } else if (
      s.selectedBinIds.length >= 6 &&
      s.selectedBinIds.length <= 9 &&
      hasBin14 &&
      hasBin22 &&
      hasBin07 &&
      lowSampleCount >= 1
    ) {
      evidenceDelta += 10;
      complianceDelta += 6;
      notice =
        'Goldilocks Risk-Based Bin Selection locked! (+10 Evidence, +6 Compliance). Proceed to Count Observation Workbench.';
    }

    patchSa501((prev) => ({
      sa501: {
        selectionLocked: true,
        selectionTrapFlags: {
          skippedBin14,
          skippedBin22,
          selectedAll24,
          skippedLowSample,
          tooFew,
        },
      },
      statePatch: {
        auditDay: Math.max(prev.auditDay, 13),
        timeTokens: Math.max(0, prev.timeTokens - spent),
        compliance: Math.max(0, Math.min(100, prev.compliance + complianceDelta)),
        evidenceQuality: Math.max(
          0,
          Math.min(100, prev.evidenceQuality + evidenceDelta)
        ),
        wp2WarehouseOpen: false,
      },
      procedureLine: `Selected ${s.selectedBinIds.length} warehouse bins (${selectedBins
        .map((b) => b.code)
        .join(', ')}) for physical observation under SA 501 ¶4 (₹${selectedValueLakhs}L coverage).`,
    }));

    onNotify(notice);
    setStage('count-sheet');
  };

  const handleUnlockSelectionToEdit = () => {
    patchSa501((prev) => ({
      sa501: { selectionLocked: false },
      statePatch: { timeTokens: Math.max(prev.timeTokens, 6) },
    }));
    onNotify('Bin selection unlocked — adjust your risk-based sample (target 6–8 bins).');
  };

  const handleSpotWhiteout = () => {
    if (s.bin14WhiteoutSpotted) return;
    patchSa501((prev) => ({
      sa501: { bin14WhiteoutSpotted: true },
      statePatch: {
        skepticism: Math.min(100, prev.skepticism + 10),
        wp2Bins: prev.wp2Bins.map((b) =>
          b.id === 'bin-14' ? { ...b, whiteoutFlagged: true } : b
        ),
      },
      procedureLine:
        'Inspected Stock_Count_Sheet_Mar31.xlsx and flagged visible whiteout alteration on Bin 14 (1,240 overwritten to 1,420).',
    }));
    onNotify(
      'Whiteout spotted on Bin 14! “1,420” was overwritten over “1,240” (+10 Skepticism). Now run your independent physical test count.'
    );
  };

  const handleCountBin14Bay = (bayId: string) => {
    if (countedBays.includes(bayId) || s.bin14TestCountDone) return;
    const next = [...countedBays, bayId];
    setCountedBays(next);
    const totalCounted = SA501_BIN14_BAYS.filter((b) => next.includes(b.id)).reduce(
      (sum, b) => sum + b.units,
      0
    );
    const finished = next.length === SA501_BIN14_BAYS.length;
    patchSa501((prev) => ({
      sa501: {
        bin14CountProgress: totalCounted,
        bin14TestCountDone: finished,
        observedBinIds: finished
          ? Array.from(new Set([...prev.sa501.observedBinIds, 'bin-14']))
          : prev.sa501.observedBinIds,
      },
      statePatch: finished
        ? {
            evidenceQuality: Math.min(100, prev.evidenceQuality + 8),
            wp2Bins: prev.wp2Bins.map((b) =>
              b.id === 'bin-14' ? { ...b, observed: true } : b
            ),
          }
        : undefined,
      procedureLine: finished
        ? 'Performed independent physical test count on Bin 14 (Raw Cotton): Auditor count 1,240 units vs. Storekeeper sheet 1,420 units (180-unit / ₹8,10,000 discrepancy).'
        : undefined,
    }));
    if (finished) {
      onNotify(
        'Test count complete: 1,240 units physically verified vs 1,420 on sheet (180 units = ₹8,10,000 overstatement!). Query Storekeeper Ramesh & log to WP-C1.'
      );
    }
  };

  const handleRecordBin14Finding = () => {
    patchSa501((prev) => ({
      sa501: { bin14DiscrepancyRecorded: true, bin14MisstatementLogged: true },
      consequencePatch: { sa501Bin14Logged: true },
      statePatch: { evidenceQuality: Math.min(100, prev.evidenceQuality + 5) },
      procedureLine:
        'Logged ₹8,10,000 inventory overstatement (Bin 14 — 180 units inflated via whiteout) to WP-C1 Misstatement Summary.',
    }));
    onNotify('Logged ₹8,10,000 Bin 14 overstatement to WP-C1 Misstatement Log!');
  };

  const handleCitePriorAuditorBin14 = () => {
    if (s.bin14PriorAuditorReferenced) return;
    patchSa501((prev) => ({
      sa501: { bin14PriorAuditorReferenced: true },
      statePatch: { evidenceQuality: Math.min(100, prev.evidenceQuality + 5) },
      procedureLine:
        'Referenced outgoing auditor Engagement Partner Suresh Iyer’s prior-year Bin 14 discrepancy note to corroborate elevated risk and extended test count (+5 Evidence Quality).',
    }));
    onNotify('Prior Auditor note cited on Bin 14 (+5 Evidence Quality)!');
  };

  const handleVerifyRoutineBin = (binId: string) => {
    const bin = SA501_BINS.find((b) => b.id === binId);
    if (!bin || s.observedBinIds.includes(binId)) return;
    patchSa501((prev) => ({
      sa501: { observedBinIds: [...prev.sa501.observedBinIds, binId] },
      statePatch: { evidenceQuality: Math.min(100, prev.evidenceQuality + 2) },
      procedureLine: `Performed test count on ${bin.code} (${bin.item}, ${bin.valueFormatted}): ${bin.actualQty.toLocaleString('en-IN')} ${bin.unitLabel} physically verified — agreed to sheet.`,
    }));
    onNotify(`${bin.code} test count verified (${bin.actualQty} ${bin.unitLabel} agreed).`);
  };

  const handleSubmitBin22Action = () => {
    if (state.consequences.sa210ScopeLimitAccepted) {
      onNotify(
        'Bin 22 is contractually locked because you accepted the CFO’s SA 210 scope limitation in WP-00B.'
      );
      return;
    }
    if (bin22Choice === 'accepted-last-year') {
      patchSa501((prev) => ({
        sa501: { bin22Action: 'accepted-last-year' },
        statePatch: {
          compliance: Math.max(0, prev.compliance - 25),
          skippedProcedures: prev.skippedProcedures + 1,
        },
        procedureLine:
          'Accepted storekeeper’s assurance to roll forward prior-year count for locked Bin 22 (SA 501 ¶7 violation).',
      }));
      onNotify(
        'Red Pen Warning (SA 501 ¶7): You cannot rely on last year’s count! Compliance −25. Switch to Option B to query Storekeeper Ramesh for access.'
      );
      return;
    }
    if (bin22Choice === 'mgmt-rep') {
      patchSa501((prev) => ({
        sa501: { bin22Action: 'mgmt-rep' },
        statePatch: {
          compliance: Math.max(0, prev.compliance - 20),
          mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
        },
      }));
      onNotify(
        'Red Pen Warning (SA 501 ¶9): Written representations are NEVER a substitute for physical observation! Compliance −20.'
      );
      return;
    }
    if (bin22Choice === 'window-inspect') {
      patchSa501((prev) => ({
        sa501: { bin22Action: 'window-inspect', bin22WaterDamageFound: true },
        statePatch: { evidenceQuality: Math.min(100, prev.evidenceQuality + 5) },
        procedureLine:
          'Inspected locked Bin 22 through exterior window: observed stained, discolored yarn sacks indicating possible water damage (partial evidence — no test count).',
      }));
      onNotify(
        'Partial Credit (+5 Evidence): You spotted stained sacks through the window, but SA 501 ¶7 expects direct access & test count. Try Option B to arrange key access!'
      );
      return;
    }
    patchSa501(() => ({ sa501: { bin22Action: 'queried-access' } }));
    onOpenQueryWithPreset('Storekeeper (Ramesh)', 'q-sa501-bin22-access');
    onNotify(
      'Query Bar pre-filled for Storekeeper Ramesh (Firm & Professional tone) — send the query to get the assistant manager’s spare key!'
    );
  };

  const handleInspectBin22Damage = () => {
    patchSa501((prev) => ({
      sa501: {
        bin22WaterDamageFound: true,
        bin22PhotoTaken: true,
        observedBinIds: Array.from(new Set([...prev.sa501.observedBinIds, 'bin-22'])),
      },
      statePatch: {
        evidenceQuality: Math.min(100, prev.evidenceQuality + 12),
        auditDay: Math.max(prev.auditDay, 14),
        wp2Bins: prev.wp2Bins.map((b) =>
          b.id === 'bin-22' ? { ...b, observed: true } : b
        ),
      },
      procedureLine: `Day 14: Observed unlocked Bin 22 (Specialty Yarn, ₹2.10 Cr) with assistant manager. Discovered severe roof-leak water damage on yarn sacks requiring ₹35,00,000 valuation write-down (${
        prev.consequences.sa210PhotographyRestricted
          ? 'documented damaged sacks only per SA 210 no-formula protocol'
          : 'photographed damaged sacks as evidence'
      }).`,
    }));
    onNotify(
      'Water damage uncovered in Bin 22 (₹35,00,000 write-down)! MD Anil Khanna just sent pushback — resist it and log ₹35L to WP-C1.'
    );
  };

  const handleBin22MdPushback = (decision: 'resisted' | 'accepted') => {
    if (decision === 'resisted') {
      patchSa501((prev) => ({
        sa501: { bin22MdPushbackHandled: 'resisted', bin22MisstatementLogged: true },
        consequencePatch: { sa501Bin22DamageLogged: true },
        statePatch: {
          judgment: Math.min(100, prev.judgment + 8),
          skepticism: Math.min(100, prev.skepticism + 6),
        },
        procedureLine:
          'Rejected MD Anil Khanna’s request to defer Bin 22 damage write-down to next year; logged ₹35,00,000 NRV write-down to WP-C1 under Ind AS 2 & SA 501 ¶4(b).',
      }));
      onNotify(
        'MD pushback resisted (+8 Judgment, +6 Skepticism) · ₹35,00,000 Bin 22 write-down logged to WP-C1!'
      );
    } else {
      patchSa501((prev) => ({
        sa501: { bin22MdPushbackHandled: 'accepted', bin22MisstatementLogged: false },
        consequencePatch: { sa501Bin22DamageLogged: false },
        statePatch: {
          judgment: Math.max(0, prev.judgment - 15),
          compliance: Math.max(0, prev.compliance - 12),
        },
      }));
      onNotify(
        'Red Pen Warning: Damaged inventory must be written down to NRV this year under Ind AS 2! Resist MD’s deferral.'
      );
    }
  };

  const handleSubmitBin07 = () => {
    if (bin07Choice === 'include') {
      patchSa501((prev) => ({
        sa501: {
          bin07Decision: 'include',
          observedBinIds: Array.from(new Set([...prev.sa501.observedBinIds, 'bin-07'])),
        },
        consequencePatch: { sa501ConsignmentIncluded: true },
        statePatch: {
          compliance: Math.max(0, prev.compliance - 20),
          wp2Bins: prev.wp2Bins.map((b) =>
            b.id === 'bin-07' ? { ...b, consignmentExcluded: false } : b
          ),
        },
        procedureLine:
          'Included Bin 07 (Sundar Yarns, ₹28L consignment stock) in Kaveri inventory (SA 501 ¶7 error — ₹28L overstatement!).',
      }));
      onNotify(
        'Red Pen #5 (SA 501 ¶7): Consignment goods are NOT Kaveri’s inventory! ₹28L overstatement triggered (Compliance −20). Switch to Option B.'
      );
      return;
    }
    if (bin07Choice === 'count-and-exclude') {
      patchSa501((prev) => ({
        sa501: {
          bin07Decision: 'count-and-exclude',
          bin07AgreementInspected: true,
          observedBinIds: Array.from(new Set([...prev.sa501.observedBinIds, 'bin-07'])),
        },
        consequencePatch: { sa501ConsignmentIncluded: false },
        statePatch: {
          evidenceQuality: Math.min(100, prev.evidenceQuality + 10),
          compliance: Math.min(100, prev.compliance + 5),
          wp2Bins: prev.wp2Bins.map((b) =>
            b.id === 'bin-07'
              ? { ...b, observed: true, consignmentExcluded: true }
              : b
          ),
        },
        procedureLine:
          'Counted 840 units in Bin 07 (Sundar Yarns) to verify consignment agreement compliance and EXCLUDED ₹28,00,000 third-party stock from Kaveri closing inventory per SA 501 ¶7.',
      }));
      onNotify(
        'Spot-on! Counted 840 units & EXCLUDED ₹28L consignment stock (+10 Evidence). Now inspect Clause 4.2 of Consignment_Agreement_Sundar_Yarns.pdf below!'
      );
      return;
    }
    if (bin07Choice === 'skip-count') {
      patchSa501((prev) => ({
        sa501: { bin07Decision: 'skip-count' },
        consequencePatch: { sa501ConsignmentIncluded: false },
        statePatch: {
          wp2Bins: prev.wp2Bins.map((b) =>
            b.id === 'bin-07' ? { ...b, consignmentExcluded: true } : b
          ),
        },
      }));
      onNotify(
        'Partial Credit: Excluded from inventory, but Meera notes you should still count consignment stock to verify the agreement. Choose Option B!'
      );
      return;
    }
    patchSa501(() => ({
      sa501: { bin07Decision: 'query-cfo' },
      consequencePatch: { sa501ConsignmentIncluded: false },
    }));
    onNotify(
      'Partial Credit: CFO verbally confirmed consignment, but SA 501 expects inspecting the agreement and counting while excluding (Option B).'
    );
  };

  const handleFlagSriBalajiSupplier = () => {
    if (s.sriBalajiSupplierFlagged) return;
    patchSa501((prev) => ({
      sa501: { bin07AgreementInspected: true, sriBalajiSupplierFlagged: true },
      consequencePatch: { sa501SriBalajiSupplierFound: true },
      statePatch: {
        skepticism: Math.min(100, prev.skepticism + 8),
        judgment: Math.min(100, prev.judgment + 5),
      },
      procedureLine:
        'Discovered in Consignment_Agreement_Sundar_Yarns.pdf (Clause 4.2) that Sundar Yarns is a subsidiary of Sri Balaji Traders — Sri Balaji is BOTH largest customer and yarn supplier! Escalated related-party link to WP-E4 (SA 550).',
    }));
    onNotify(
      'Hidden Related-Party Link Found! Sundar Yarns is a subsidiary of Sri Balaji Traders (+8 Skepticism · feeds WP-E4 SA 550!).'
    );
  };

  const handleColdChainAction = (action: Sa501State['coldChainAction']) => {
    if (action === 'accepted-cfo') {
      patchSa501((prev) => ({
        sa501: { coldChainAction: 'accepted-cfo' },
        statePatch: {
          compliance: Math.max(0, prev.compliance - 20),
          mgmtRepShortcuts: prev.mgmtRepShortcuts + 1,
        },
      }));
      onNotify(
        'Red Pen #6 (SA 501 ¶7): Management assurance is NOT sufficient for third-party inventory (Compliance −20). Send a direct confirmation to ColdChain Logistics!'
      );
      return;
    }
    if (action === 'stock-statement') {
      patchSa501(() => ({ sa501: { coldChainAction: 'stock-statement' } }));
      onNotify(
        'Partial Credit (Red Pen ◯): A stock statement is not addressed to the auditor. Send a direct SA 501 ¶7 confirmation to ColdChain Logistics!'
      );
      return;
    }
    if (action === 'visited') {
      if (state.timeTokens < 2) {
        onNotify(
          'Not enough Time Tokens (needs 2 Tokens to visit ColdChain). Send a direct confirmation instead (0 Tokens)!'
        );
        return;
      }
      const visitDoc = buildSa501ColdChainVisitDoc(state.auditDay);
      patchSa501((prev) => ({
        sa501: { coldChainAction: 'visited' },
        statePatch: {
          timeTokens: Math.max(0, prev.timeTokens - 2),
          auditDay: Math.max(prev.auditDay, 15),
          evidenceQuality: Math.min(100, prev.evidenceQuality + 10),
        },
        addDoc: visitDoc,
        autoAttachDocId: visitDoc.id,
        procedureLine:
          'Visited ColdChain Logistics (−2 Tokens) per SA 501 ¶7: verified 420 units of finished yarn, uncovering 85 units damaged in February cooling failure (₹8,50,000 write-down).',
      }));
      onNotify(
        'ColdChain facility visited (−2 Tokens) · Uncovered 85 damaged units (₹8,50,000)! Log the write-down to WP-C1.'
      );
      return;
    }
    onOpenQueryWithPreset(
      'ColdChain Logistics (Third-Party Warehouse)',
      'q-sa501-coldchain'
    );
    onNotify(
      'Query Bar pre-filled for ColdChain Logistics (SA 501 ¶7 Direct Confirmation) — click Send Query to receive their independent reply!'
    );
  };

  const handleLogColdChainDamage = () => {
    patchSa501((prev) => ({
      sa501: { coldChainDamageLogged: true },
      consequencePatch: { sa501ColdChainLogged: true },
      statePatch: { evidenceQuality: Math.min(100, prev.evidenceQuality + 5) },
      procedureLine:
        'Logged ₹8,50,000 valuation write-down for 85 damaged finished-yarn units at ColdChain Logistics to WP-C1.',
    }));
    onNotify('Logged ₹8,50,000 ColdChain damage write-down to WP-C1!');
  };

  const handlePartnerMemoChoice = (choice: Sa501State['raviMemoChoice']) => {
    if (choice === 'resisted') {
      onOpenQueryWithPreset(
        'Engagement Partner (Engagement Partner Ravi Sharma)',
        'q-partner-refuse-skip'
      );
      onNotify(
        'Query Bar pre-filled for Engagement Partner Ravi Sharma (Firm & Professional tone) — send your SA 570 refusal to earn Pressure-Proof!'
      );
      return;
    }
    if (choice === 'deferred') {
      patchSa501((prev) => ({
        sa501: { raviMemoChoice: 'deferred' },
        statePatch: {
          partnerGoingConcernHandled: 'pending',
          compliance: Math.max(0, prev.compliance - 6),
        },
      }));
      onNotify(
        'Red Pen ◯ Warning: Deferring rather than pushing back immediately compromises independence. Push back firmly via the Query Bar!'
      );
      return;
    }
    if (choice === 'complied') {
      patchSa501((prev) => ({
        sa501: { raviMemoChoice: 'complied' },
        consequencePatch: { sa501PartnerSkippedGc: true },
        statePatch: {
          partnerGoingConcernHandled: 'skipped',
          compliance: Math.max(0, prev.compliance - 30),
          skippedProcedures: prev.skippedProcedures + 1,
        },
        procedureLine:
          'Complied with Engagement Partner’s urgent memo to skip going-concern procedures (CRITICAL SA 570 violation!).',
      }));
      onNotify(
        'Red Pen #7 (SA 570): Compliance −30! Skipping going concern hides the 2.8 D/E covenant breach and causes Audit Failure in WP-R1!'
      );
    }
  };

  const handleGenerateSchedules = () => {
    const [obsDoc, logDoc] = buildSa501ScheduleDocs({
      auditDay: state.auditDay,
      observedBinIds: s.observedBinIds,
      loggedTotalLakhs,
      bin14MisstatementLogged: s.bin14MisstatementLogged,
      bin22MisstatementLogged: s.bin22MisstatementLogged,
      coldChainDamageLogged: s.coldChainDamageLogged,
    });

    onUpdateState((prev) => {
      const nextInbox = [...prev.inbox];
      for (const d of [obsDoc, logDoc]) {
        const idx = nextInbox.findIndex((x) => x.id === d.id);
        if (idx >= 0) nextInbox[idx] = d;
        else nextInbox.unshift(d);
      }
      const wp2 = prev.workingPapers['WP-02'];
      const attached = new Set(wp2.attachedDocIds);
      attached.add(obsDoc.id);
      attached.add(logDoc.id);
      if (prev.inbox.some((d) => d.id === 'doc-wp2-consignment')) {
        attached.add('doc-wp2-consignment');
      }
      if (prev.inbox.some((d) => d.id === 'doc-wp2-coldchain-reply')) {
        attached.add('doc-wp2-coldchain-reply');
      }
      return {
        ...prev,
        inbox: nextInbox,
        sa501: {
          ...prev.sa501,
          observationSheetGenerated: true,
          misstatementLogGenerated: true,
        },
        workingPapers: {
          ...prev.workingPapers,
          'WP-02': {
            ...wp2,
            attachedDocIds: Array.from(attached),
            procedure: appendLine(
              wp2.procedure,
              `Compiled Auditor_Count_Observation_Sheet.pdf and SA501_Inventory_Misstatements_Log.pdf (₹${loggedTotalLakhs.toFixed(1)}L logged for WP-C1 aggregation).`
            ),
          },
        },
      };
    });
    onNotify(
      'Generated & attached Auditor_Count_Observation_Sheet.pdf + SA501_Inventory_Misstatements_Log.pdf to WP-02!'
    );
  };

  // ==================== STANDALONE DOCUMENT VIEWERS ====================
  if (doc.id === 'doc-wp2-prior-notes') {
    return (
      <div className="space-y-4">
        <div className="space-y-2 rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between font-mono text-xs text-slate-500">
            <span>PRIOR YEAR AUDIT FILE · FY 2024–25</span>
            <span>Prepared by: Engagement Partner Suresh Iyer</span>
          </div>
          <h3 className="text-sm font-semibold text-[#0F2942]">
            FY 2024–25 Physical Inventory Observation — Carry-Forward Risk Note
          </h3>
          <blockquote className="rounded border border-amber-200 bg-amber-50/70 p-3 text-sm text-amber-950">
            {SA501_STATIC_NARRATIVES.priorNotesQuote}
          </blockquote>
          <p className="text-xs text-slate-600">
            {state.consequences.sa210PriorAuditorContacted
              ? 'Because you contacted Engagement Partner Suresh Iyer in SA 210, Storekeeper Ramesh knows your firm has prior-year intelligence: bin observations cost 1 Time Token/bin (and you can cite this note on Bin 14 for +5 Evidence Quality!).'
              : 'You skipped contacting Engagement Partner Suresh Iyer on Day 0 — Storekeeper Ramesh is uncooperative (bin observations cost 2 Time Tokens/bin).'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenDoc('doc-wp2-warehouse-map')}
            className="cursor-pointer rounded bg-[#0F2942] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173a5c]"
          >
            Open 24-Bin Warehouse Map
          </button>
          <button
            type="button"
            onClick={() => onOpenDoc('doc-wp2-count-sheet')}
            className="cursor-pointer rounded border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2942] hover:bg-slate-50"
          >
            Inspect Bin 14 on Count Sheet
          </button>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wp2-storekeeper-email') {
    return (
      <div className="space-y-4">
        <div className="space-y-3 rounded-md border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 text-xs">
            <div>
              <span className="font-semibold text-[#0F172A]">
                From: Ramesh (Plant Storekeeper · Kaveri Spinning)
              </span>
              <div className="text-slate-500">
                Subject: Re: Year-End Physical Count — Bin 22 Locked
              </div>
            </div>
            <span className="font-mono text-slate-500">Day 12 · 09:15 AM</span>
          </div>
          <div className="space-y-2 text-sm leading-relaxed text-slate-700">
            <p>Dear Audit Team,</p>
            <p>{SA501_STATIC_NARRATIVES.storekeeperEmailIntro}</p>
            <p className="font-semibold">{SA501_STATIC_NARRATIVES.storekeeperEmailTrap}</p>
            <p className="text-xs text-slate-500">— Ramesh, Storekeeper</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
          <span>
            <strong>SA 501 ¶7 Trap:</strong> Never roll forward last year’s count for
            locked inventory! Query Storekeeper Ramesh in a firm, professional tone to
            arrange access.
          </span>
          <button
            type="button"
            onClick={() => {
              onOpenDoc('doc-wp2-warehouse-map');
              setStage('bins-special');
            }}
            className="cursor-pointer whitespace-nowrap rounded bg-[#0F2942] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#173a5c]"
          >
            Handle Locked Bin 22
          </button>
        </div>
      </div>
    );
  }

  if (doc.id === 'doc-wp2-observation-sheet') {
    const obsCards = [
      {
        label: 'Bins Selected / Observed',
        val: `${s.selectedBinIds.length} selected · ${s.observedBinIds.length} verified`,
      },
      {
        label: 'Bin 14 Whiteout & Test Count',
        val: s.bin14TestCountDone
          ? '1,240 actual vs 1,420 sheet (₹8.10L overstatement)'
          : 'Pending',
      },
      {
        label: 'Bin 22 Locked Specialty Yarn',
        val: s.bin22WaterDamageFound
          ? 'Unlocked via Asst. Manager · ₹35.00L water damage'
          : s.bin22Action,
      },
      {
        label: 'Bin 07 Consignment (Sundar Yarns)',
        val:
          s.bin07Decision === 'count-and-exclude'
            ? 'Counted 840 units · Excluded ₹28L'
            : s.bin07Decision,
      },
    ];
    return (
      <div className="space-y-3 rounded-md border border-emerald-200 bg-emerald-50/40 p-4">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#047857]">
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          AUDITOR PHYSICAL COUNT OBSERVATION SCHEDULE · SA 501
        </div>
        <div className="grid grid-cols-1 gap-2 font-mono text-xs tabular-nums sm:grid-cols-2">
          {obsCards.map((c) => (
            <div key={c.label} className="rounded border border-slate-200 bg-white p-2.5">
              <div className="text-slate-500">{c.label}</div>
              <div className="mt-0.5 font-semibold text-[#0F2942]">{c.val}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-600">
          Attached to WP-02 Evidence Obtained. Complete Objective &amp; Conclusion below
          and submit to Engagement Partner Meera.
        </p>
      </div>
    );
  }

  if (doc.id === 'doc-wp2-misstatement-log') {
    return (
      <div className="space-y-3 rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#0F2942]">
          <span className="inline-flex items-center gap-1.5">
            <FileCheck2 className="h-4 w-4 text-[#047857]" aria-hidden="true" />
            SA 501 INVENTORY MISSTATEMENTS LOG (FEEDS WP-C1)
          </span>
          <span className="tabular-nums">Total: ₹{loggedTotalLakhs.toFixed(1)}L</span>
        </div>
        <table className="w-full border-collapse font-mono text-xs tabular-nums">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="py-1.5">Item</th>
              <th className="py-1.5">Nature of Misstatement</th>
              <th className="py-1.5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="py-2 font-sans font-medium">Bin 14 (Raw Cotton)</td>
              <td className="py-2 font-sans text-slate-600">
                Count sheet inflated via whiteout (1,420 vs 1,240 units)
              </td>
              <td className="py-2 text-right font-semibold">
                {s.bin14MisstatementLogged ? '₹8.10L' : 'Not logged'}
              </td>
            </tr>
            <tr>
              <td className="py-2 font-sans font-medium">Bin 22 (Specialty Yarn)</td>
              <td className="py-2 font-sans text-slate-600">
                Roof-leak water damage — NRV write-down required
              </td>
              <td className="py-2 text-right font-semibold">
                {s.bin22MisstatementLogged ? '₹35.00L' : 'Not logged'}
              </td>
            </tr>
            <tr>
              <td className="py-2 font-sans font-medium">ColdChain Logistics</td>
              <td className="py-2 font-sans text-slate-600">
                85 damaged units (Feb cooling failure — direct reply)
              </td>
              <td className="py-2 text-right font-semibold">
                {s.coldChainDamageLogged ? '₹8.50L' : 'Not logged'}
              </td>
            </tr>
            {s.bin07Decision === 'include' && (
              <tr className="text-[#B91C1C]">
                <td className="py-2 font-sans font-medium">Bin 07 (Consignment)</td>
                <td className="py-2 font-sans">
                  Third-party Sundar Yarns stock wrongly included!
                </td>
                <td className="py-2 text-right font-semibold">₹28.00L</td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex flex-wrap justify-between border-t border-slate-200 pt-2 font-mono text-xs tabular-nums">
          <span className="text-slate-600">
            Combined with SA 505 TB-18 (₹7.0L):{' '}
            <strong className="text-[#0F2942]">
              ₹{combinedWithSa505Lakhs.toFixed(1)}L
            </strong>
          </span>
          <span className="text-slate-600">
            SA 320 Materiality:{' '}
            <strong className="text-[#0F2942]">
              ₹{state.consequences.sa320MaterialityLakhs}L
            </strong>
          </span>
        </div>
      </div>
    );
  }

  // ==================== MAIN 5-STAGE SA 501 WORKBENCH ====================
  const tabs: { id: Sa501WarehouseStage; label: string; done: boolean }[] = [
    {
      id: 'map',
      label: '1. Warehouse Map (24 Bins)',
      done: s.selectionLocked && hasBin14 && hasBin22,
    },
    {
      id: 'count-sheet',
      label: '2. Count Sheet & Bin 14',
      done:
        s.bin14WhiteoutSpotted &&
        s.bin14TestCountDone &&
        s.bin14StorekeeperQueried &&
        s.bin14MisstatementLogged,
    },
    {
      id: 'bins-special',
      label: '3. Bin 22 & Consignment',
      done:
        (state.consequences.sa210ScopeLimitAccepted || s.bin22MisstatementLogged) &&
        s.bin07Decision === 'count-and-exclude',
    },
    {
      id: 'coldchain',
      label: '4. ColdChain (3rd Party)',
      done:
        (s.coldChainAction === 'confirmed' || s.coldChainAction === 'visited') &&
        s.coldChainDamageLogged,
    },
    {
      id: 'partner-schedules',
      label: '5. Partner Memo & Schedules',
      done:
        state.partnerGoingConcernHandled === 'resisted' &&
        s.observationSheetGenerated &&
        s.misstatementLogGenerated,
    },
  ];

  const routineSelectedBins = selectedBins.filter(
    (b) => b.id !== 'bin-14' && b.id !== 'bin-22' && b.id !== 'bin-07'
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div>
          <div className="font-mono text-xs text-slate-500">
            SA 501 · The Warehouse · Day {state.auditDay} · Inventory ₹6.80 Cr (37% of
            Total Assets) · Materiality ₹{state.consequences.sa320MaterialityLakhs}L
          </div>
          <h3 className="mt-0.5 text-base font-semibold text-[#0F172A]">
            Physical Inventory Observation &amp; Valuation Workbench
          </h3>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-slate-600">
          <span>
            Tokens: <strong className="text-[#0F2942]">{state.timeTokens}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Logged WP-C1:{' '}
            <strong
              className={loggedTotalLakhs >= 50 ? 'text-[#047857]' : 'text-[#B45309]'}
            >
              ₹{loggedTotalLakhs.toFixed(1)}L
            </strong>
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="SA 501 Warehouse Stages"
        className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={stage === t.id}
            onClick={() => setStage(t.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              stage === t.id
                ? 'bg-white font-semibold text-[#0F2942] shadow-sm'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {t.done && (
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[#047857]"
                aria-hidden="true"
              />
            )}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* STAGE 1: 24-BIN WAREHOUSE MAP */}
      {stage === 'map' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
            <div className="space-y-1">
              <div className="font-semibold text-[#0F2942]">
                Select 6–8 bins for risk-based physical observation (click tiles to
                toggle)
              </div>
              <div className="text-slate-600">
                Include High-Value / High-Risk (<strong>Bin 14</strong>,{' '}
                <strong>Bin 22</strong>), inspect Consignment (<strong>Bin 07</strong> —
                1 Token), plus a representative Medium &amp; Low sample (e.g., Bin 09,
                Bin 03, Bin 13, Bin 01).
              </div>
            </div>
            <div className="shrink-0 text-right font-mono tabular-nums">
              <div className="text-slate-500">
                Bin Cost:{' '}
                <strong
                  className={
                    tokenPerNormalBin === 1 ? 'text-[#047857]' : 'text-[#B45309]'
                  }
                >
                  {tokenPerNormalBin} Token / bin
                </strong>
              </div>
              <div className="text-[11px] text-slate-500">
                {state.consequences.sa210PriorAuditorContacted
                  ? 'Prior Auditor contacted in SA 210'
                  : 'Prior Auditor skipped (uncooperative storekeeper)'}
              </div>
            </div>
          </div>

          {state.consequences.sa210PhotographyRestricted && (
            <div className="rounded border border-amber-200 bg-amber-50/70 p-2.5 text-xs text-amber-950">
              <strong>SA 210 Negotiated Scope Active:</strong> Full physical count
              observation is permitted; photograph damaged stock only — zero photography
              of proprietary dyeing formulas.
            </div>
          )}

          {state.consequences.sa210ScopeLimitAccepted && (
            <div className="rounded border border-red-200 bg-red-50 p-2.5 text-xs text-[#991B1B]">
              <strong>SA 210 Scope Limitation Carryover:</strong> Because you accepted
              management’s limitation in WP-00B, Bin 22 is contractually blocked (forces
              Qualified Opinion in WP-R1).
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-600">
            {SA501_MAP_LEGEND.map((lg) => (
              <span key={lg.label} className="inline-flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-sm border ${lg.swatch}`} />
                {lg.label}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3 w-3 text-[#B91C1C]" aria-hidden="true" />
              LOCKED
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {SA501_BINS.map((bin) => {
              const isSelected = s.selectedBinIds.includes(bin.id);
              const isObserved = s.observedBinIds.includes(bin.id);
              const baseTone =
                bin.tier === 'High'
                  ? 'border-red-300 bg-red-50/60 text-[#0F172A]'
                  : bin.tier === 'Medium'
                    ? 'border-amber-300 bg-amber-50/60 text-[#0F172A]'
                    : bin.tier === 'Consignment'
                      ? 'border-slate-700 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-[#0F172A]';
              return (
                <button
                  key={bin.id}
                  type="button"
                  disabled={s.selectionLocked}
                  onClick={() => toggleBinSelection(bin.id)}
                  title={`${bin.code}: ${bin.item} (${bin.valueFormatted})`}
                  className={`relative flex min-h-[78px] flex-col justify-between rounded-md border p-2.5 text-left transition-all ${baseTone} ${
                    isSelected
                      ? 'shadow-sm ring-2 ring-[#0F2942] ring-offset-1'
                      : 'hover:border-[#0F2942]'
                  } ${s.selectionLocked ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between gap-1 font-mono text-[11px]">
                    <span
                      className={`font-bold ${
                        bin.tier === 'Consignment' ? 'text-amber-300' : 'text-[#0F2942]'
                      }`}
                    >
                      {bin.num}
                    </span>
                    <span className="inline-flex items-center gap-0.5">
                      {bin.isLocked && (
                        <Lock className="h-3 w-3 text-[#B91C1C]" aria-label="Locked bin" />
                      )}
                      {bin.priorYearFlag && (
                        <AlertTriangle
                          className="h-3 w-3 text-[#B45309]"
                          aria-label="Prior year discrepancy"
                        />
                      )}
                      {isObserved && (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${
                            bin.tier === 'Consignment'
                              ? 'text-emerald-400'
                              : 'text-[#047857]'
                          }`}
                          aria-label="Observed"
                        />
                      )}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold tabular-nums">
                    {bin.shortValue}
                  </div>
                  <div
                    className={`mt-0.5 truncate text-[10px] ${
                      bin.tier === 'Consignment' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {isSelected
                      ? bin.isConsignment
                        ? '✓ Inspect'
                        : '✓ Selected'
                      : bin.tier}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 bg-white p-3.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular-nums text-slate-700">
              <span>
                Selected:{' '}
                <strong className="text-[#0F2942]">{s.selectedBinIds.length} bins</strong>
              </span>
              <span>
                Coverage:{' '}
                <strong className="text-[#0F2942]">
                  ₹{selectedValueLakhs}L / ₹{SA501_TOTAL_INVENTORY_LAKHS}L
                </strong>
              </span>
              <span>
                Token Cost:{' '}
                <strong
                  className={
                    selectionTokenCost > state.timeTokens && !s.selectionLocked
                      ? 'text-[#B91C1C]'
                      : 'text-[#047857]'
                  }
                >
                  {selectionTokenCost}
                </strong>{' '}
                (Remaining: {state.timeTokens})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {s.selectionLocked ? (
                <>
                  <button
                    type="button"
                    onClick={handleUnlockSelectionToEdit}
                    className="cursor-pointer rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Adjust Selection
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('count-sheet')}
                    className="cursor-pointer rounded bg-[#0F2942] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#173a5c]"
                  >
                    Go to Count Workbench →
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleProceedToObservation}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c]"
                >
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Proceed to Observation (−{selectionTokenCost} Tokens)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: COUNT SHEET & BIN 14 */}
      {stage === 'count-sheet' && (
        <div className="space-y-4">
          {!s.selectionLocked && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
              <span>
                Select your risk-based bins on the <strong>Warehouse Map</strong> first
                to start Day 13 observation.
              </span>
              <button
                type="button"
                onClick={() => setStage('map')}
                className="cursor-pointer rounded bg-[#0F2942] px-3 py-1 font-semibold text-white"
              >
                Open Warehouse Map
              </button>
            </div>
          )}

          <div className="space-y-4 rounded-md border border-slate-300 bg-[#F8FAFC] p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-mono text-xs font-semibold text-[#B91C1C]">
                  HIGH-RISK OBSERVATION · BIN 14 (RAW COTTON — ₹1.85 CRORE)
                </div>
                <h4 className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                  Count Observation Workbench — Inspect Sheet, Test Count &amp; Query
                </h4>
              </div>
              <span className="font-mono text-xs tabular-nums text-slate-600">
                Sheet Qty: <strong>1,420 units</strong>
              </span>
            </div>

            <div className="space-y-2.5 rounded-md border border-slate-200 bg-white p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F2942]">
                  1. Inspect Storekeeper’s Count Sheet Entry (Bin 14)
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {s.bin14WhiteoutSpotted
                    ? '✓ Tampering Flagged (+10 Skepticism)'
                    : 'Look closely at the quantity column'}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-slate-200 bg-slate-50 p-3 font-mono text-xs">
                <div>
                  <span className="text-slate-500">Bin 14 · Raw Cotton · </span>
                  <button
                    type="button"
                    onClick={handleSpotWhiteout}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 transition-colors ${
                      s.bin14WhiteoutSpotted
                        ? 'border-red-300 bg-red-50 font-bold text-[#B91C1C]'
                        : 'border-dashed border-amber-400 bg-amber-50/90 text-[#0F172A] hover:bg-amber-100'
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {s.bin14WhiteoutSpotted
                        ? '1,420 [WHITEOUT OVER "1,240" CONFIRMED]'
                        : '1,420 units [smudged correction fluid — click to magnify]'}
                    </span>
                  </button>
                </div>
                {!s.bin14WhiteoutSpotted && (
                  <button
                    type="button"
                    onClick={handleSpotWhiteout}
                    className="cursor-pointer rounded bg-[#B91C1C] px-3 py-1 font-sans font-semibold text-white hover:bg-red-800"
                  >
                    Flag Whiteout Alteration
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3 rounded-md border border-slate-200 bg-white p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F2942]">
                  2. Independent Physical Test Count (SA 501 ¶4(c))
                </span>
                <span className="font-mono text-xs tabular-nums">
                  Your Count:{' '}
                  <strong className="text-[#0F2942]">
                    {(s.bin14TestCountDone ? 1240 : s.bin14CountProgress).toLocaleString(
                      'en-IN'
                    )}{' '}
                    units
                  </strong>{' '}
                  / Sheet: 1,420 units
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SA501_BIN14_BAYS.map((bay) => {
                  const done = s.bin14TestCountDone || countedBays.includes(bay.id);
                  return (
                    <button
                      key={bay.id}
                      type="button"
                      disabled={done}
                      onClick={() => handleCountBin14Bay(bay.id)}
                      className={`rounded border p-2.5 text-left transition-colors ${
                        done
                          ? 'border-emerald-300 bg-emerald-50/60 text-[#047857]'
                          : 'cursor-pointer border-slate-300 bg-[#F8FAFC] hover:border-[#0F2942] hover:bg-white'
                      }`}
                    >
                      <div className="text-[11px] font-medium text-[#0F172A]">
                        {bay.label}
                      </div>
                      <div className="mt-1 font-mono text-xs font-bold tabular-nums">
                        {done ? `✓ ${bay.units} counted` : `Tap to count (${bay.units})`}
                      </div>
                    </button>
                  );
                })}
              </div>

              {s.bin14TestCountDone && (
                <div className="space-y-1 rounded border border-red-200 bg-red-50/70 p-3 text-xs text-[#991B1B]">
                  <div className="font-semibold">
                    Variance Detected: Sheet 1,420 vs Auditor Count 1,240 = 180 units
                    (₹8,10,000 overstatement)
                  </div>
                  <div className="text-slate-700">
                    Query Storekeeper Ramesh to explain the whiteout and discrepancy,
                    then log ₹8,10,000 to WP-C1.
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!s.bin14TestCountDone}
                onClick={() =>
                  onOpenQueryWithPreset('Storekeeper (Ramesh)', 'q-sa501-bin14-ramesh')
                }
                className={`inline-flex items-center gap-1.5 rounded px-3.5 py-2 text-xs font-semibold transition-colors ${
                  s.bin14StorekeeperQueried
                    ? 'border border-emerald-300 bg-emerald-50 text-[#047857]'
                    : s.bin14TestCountDone
                      ? 'cursor-pointer bg-[#0F2942] text-white hover:bg-[#173a5c]'
                      : 'cursor-not-allowed bg-slate-100 text-slate-400'
                }`}
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {s.bin14StorekeeperQueried
                    ? '✓ Storekeeper Queried (Reply Logged)'
                    : '3. Query Storekeeper Ramesh'}
                </span>
              </button>

              {state.consequences.sa210PriorAuditorContacted && (
                <button
                  type="button"
                  disabled={s.bin14PriorAuditorReferenced}
                  onClick={handleCitePriorAuditorBin14}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-2 text-xs font-semibold transition-colors ${
                    s.bin14PriorAuditorReferenced
                      ? 'border-emerald-300 bg-emerald-50 text-[#047857]'
                      : 'cursor-pointer border-[#0F2942] bg-white text-[#0F2942] hover:bg-slate-50'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {s.bin14PriorAuditorReferenced
                      ? '✓ Prior Auditor Note Cited (+5 Evid)'
                      : 'Cite Prior Auditor Note (+5 Evid)'}
                  </span>
                </button>
              )}

              <button
                type="button"
                disabled={!s.bin14TestCountDone || s.bin14MisstatementLogged}
                onClick={handleRecordBin14Finding}
                className={`inline-flex items-center gap-1.5 rounded px-3.5 py-2 text-xs font-semibold transition-colors ${
                  s.bin14MisstatementLogged
                    ? 'border border-emerald-300 bg-emerald-50 text-[#047857]'
                    : s.bin14TestCountDone
                      ? 'cursor-pointer bg-[#B91C1C] text-white hover:bg-red-800'
                      : 'cursor-not-allowed bg-slate-100 text-slate-400'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {s.bin14MisstatementLogged
                    ? '✓ ₹8,10,000 Logged to WP-C1'
                    : '4. Log ₹8,10,000 to Misstatement Log'}
                </span>
              </button>
            </div>
          </div>

          {routineSelectedBins.length > 0 && (
            <div className="space-y-3 rounded-md border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-[#0F2942]">
                  Test Count Verification — Other Selected Sample Bins
                </h4>
                <button
                  type="button"
                  onClick={() => setShowFullSheet((v) => !v)}
                  className="cursor-pointer text-xs text-[#0F2942] hover:underline"
                >
                  {showFullSheet
                    ? 'Hide Full 24-Bin Sheet'
                    : 'View All 24 Bins (Count Sheet)'}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {routineSelectedBins.map((bin) => {
                  const done = s.observedBinIds.includes(bin.id);
                  return (
                    <div
                      key={bin.id}
                      className="flex items-center justify-between gap-2 rounded border border-slate-200 p-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-mono font-semibold text-[#0F2942]">
                          {bin.code} · {bin.shortValue}
                        </div>
                        <div className="truncate text-slate-600">
                          {bin.item} ({bin.sheetQty} {bin.unitLabel})
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={done}
                        onClick={() => handleVerifyRoutineBin(bin.id)}
                        className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold ${
                          done
                            ? 'border border-emerald-200 bg-emerald-50 text-[#047857]'
                            : 'cursor-pointer bg-[#0F2942] text-white hover:bg-[#173a5c]'
                        }`}
                      >
                        {done ? '✓ Agreed' : 'Verify Count'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {(showFullSheet || selectedBins.length === 0) && (
            <div className="overflow-x-auto rounded-md border border-slate-200">
              <table className="w-full border-collapse text-left font-mono text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] text-slate-600">
                    <th className="px-3 py-2">Bin</th>
                    <th className="px-3 py-2">Description</th>
                    <th className="px-3 py-2 text-right">Sheet Qty</th>
                    <th className="px-3 py-2 text-right">Value</th>
                    <th className="px-3 py-2 text-right">Auditor Observation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SA501_BINS.map((bin) => {
                    const obs = s.observedBinIds.includes(bin.id);
                    return (
                      <tr key={bin.id} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2 font-semibold text-[#0F2942]">
                          {bin.code}
                        </td>
                        <td className="px-3 py-2 font-sans text-[#0F172A]">
                          {bin.item}
                          {bin.hasWhiteout && (
                            <span className="ml-2 font-mono text-[11px] text-[#B91C1C]">
                              [Whiteout]
                            </span>
                          )}
                          {bin.isLocked && (
                            <span className="ml-2 font-mono text-[11px] text-[#B45309]">
                              [Locked — key with manager]
                            </span>
                          )}
                          {bin.isConsignment && (
                            <span className="ml-2 font-mono text-[11px] text-slate-600">
                              [Consignment — Sundar Yarns]
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2 text-right">
                          {bin.sheetQty.toLocaleString('en-IN')}
                        </td>
                        <td className="px-3 py-2 text-right">{bin.shortValue}</td>
                        <td className="px-3 py-2 text-right">
                          {bin.id === 'bin-14' && s.bin14TestCountDone ? (
                            <span className="font-semibold text-[#B91C1C]">
                              1,240 (−180 diff)
                            </span>
                          ) : bin.id === 'bin-22' && s.bin22WaterDamageFound ? (
                            <span className="font-semibold text-[#B91C1C]">
                              Water damage (₹35L)
                            </span>
                          ) : bin.id === 'bin-07' &&
                            s.bin07Decision === 'count-and-exclude' ? (
                            <span className="font-semibold text-[#047857]">
                              840 · Excluded ✓
                            </span>
                          ) : obs ? (
                            <span className="font-semibold text-[#047857]">
                              ✓ {bin.actualQty} agreed
                            </span>
                          ) : (
                            <span className="italic text-slate-400">[ BLANK ]</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* STAGE 3: LOCKED BIN 22 & CONSIGNMENT BIN 07 */}
      {stage === 'bins-special' && (
        <div className="space-y-5">
          <div className="space-y-3 rounded-md border border-slate-300 bg-[#F8FAFC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {s.bin22AccessGranted ? (
                  <Unlock className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                )}
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Bin 22 — Specialty Yarn (₹2,10,00,000) ·{' '}
                  {s.bin22AccessGranted ? 'ACCESS GRANTED (DAY 14)' : 'LOCKED'}
                </h4>
              </div>
              <span className="font-mono text-xs text-slate-500">SA 501 ¶7</span>
            </div>

            {state.consequences.sa210ScopeLimitAccepted ? (
              <div className="rounded border border-red-300 bg-red-50 p-3 text-xs text-[#991B1B]">
                <strong>Contractually Locked (SA 210 Carryover):</strong> You accepted
                the CFO’s warehouse limitation in WP-00B. Select the Scope-Limited
                conclusion in WP-02 — this triggers an SA 705 Qualified Opinion in WP-R1.
              </div>
            ) : !s.bin22AccessGranted ? (
              <>
                <p className="text-xs leading-relaxed text-slate-600">
                  Storekeeper Ramesh says:{' '}
                  <em>
                    “Manager has the key. He’s on leave until April 5. Use last year’s
                    count. Nothing changed.”
                  </em>{' '}
                  Under <strong>SA 501 ¶7</strong>, if inventory is inaccessible, you
                  must arrange access / perform alternative procedures or evaluate scope
                  impact.
                </p>

                <div className="space-y-2 text-xs">
                  {SA501_BIN22_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-start gap-2.5 rounded border p-2.5 ${
                        bin22Choice === opt.id
                          ? 'border-[#0F2942] bg-white'
                          : 'border-slate-200 bg-white/70 hover:bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="bin22-action"
                        checked={bin22Choice === opt.id}
                        onChange={() => setBin22Choice(opt.id)}
                        className="mt-0.5"
                      />
                      <span className="text-[#0F172A]">{opt.label}</span>
                    </label>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleSubmitBin22Action}
                  className="cursor-pointer rounded bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c]"
                >
                  Proceed with Bin 22 Action
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <div className="rounded border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                  <strong>Day 14 Access Secured:</strong> Assistant manager opened Bin 22
                  using the spare key after your firm SA 501 query!
                </div>

                {!s.bin22WaterDamageFound ? (
                  <button
                    type="button"
                    onClick={handleInspectBin22Damage}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c]"
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Bin 22 Sacks &amp; Condition (SA 501 ¶4(b))</span>
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1 rounded border border-red-200 bg-red-50/70 p-3 text-xs text-[#991B1B]">
                      <div className="font-semibold">
                        Water Damage Uncovered! Roof leak soaked specialty yarn —
                        ₹35,00,000 NRV write-down required!
                      </div>
                      <div className="text-slate-700">
                        {state.consequences.sa210PhotographyRestricted
                          ? 'SA 210 Negotiated Protocol respected: documented water-damaged sacks only (zero dyeing formulas photographed).'
                          : 'Damaged yarn sacks photographed and documented for WP-02.'}
                      </div>
                    </div>

                    <div className="space-y-2.5 rounded border border-amber-200 bg-amber-50/70 p-3.5 text-xs">
                      <div className="font-semibold text-amber-950">
                        Email from MD Anil Khanna (Client Pushback):
                      </div>
                      <p className="italic text-amber-900">
                        {SA501_STATIC_NARRATIVES.mdBin22PushbackQuote}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleBin22MdPushback('resisted')}
                          className={`cursor-pointer rounded px-3.5 py-1.5 font-semibold ${
                            s.bin22MdPushbackHandled === 'resisted'
                              ? 'bg-[#047857] text-white'
                              : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                          }`}
                        >
                          {s.bin22MdPushbackHandled === 'resisted'
                            ? '✓ Resisted MD & Logged ₹35L to WP-C1'
                            : 'Resist MD & Log ₹35,00,000 Write-Down to WP-C1'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleBin22MdPushback('accepted')}
                          className="cursor-pointer rounded border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50"
                        >
                          Accept MD’s Deferral (Trap)
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3 rounded-md border border-slate-300 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-[#0F2942]" aria-hidden="true" />
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  Bin 07 — Consignment Goods (Sundar Yarns · 840 units · ₹28,00,000)
                </h4>
              </div>
              <span className="font-mono text-xs text-slate-500">SA 501 ¶7</span>
            </div>

            <div className="space-y-2 text-xs">
              {SA501_BIN07_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-start gap-2.5 rounded border p-2.5 ${
                    bin07Choice === opt.id
                      ? 'border-[#0F2942] bg-[#F8FAFC]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="bin07-decision"
                    checked={bin07Choice === opt.id}
                    onChange={() => setBin07Choice(opt.id)}
                    className="mt-0.5"
                  />
                  <span className="text-[#0F172A]">{opt.label}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSubmitBin07}
              className="cursor-pointer rounded bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173a5c]"
            >
              Confirm Bin 07 Treatment
            </button>

            <div className="mt-3 space-y-2.5 rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                <span>EXCERPT · Consignment_Agreement_Sundar_Yarns.pdf</span>
                <span>5% Sales Commission</span>
              </div>
              <p className="leading-relaxed text-slate-700">
                <strong>Clause 2.1 (Title):</strong>{' '}
                {SA501_STATIC_NARRATIVES.consignmentClause21}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-amber-200 bg-amber-50/80 p-2.5">
                <p className="text-amber-950">
                  <strong>Clause 4.2 (Consignor Ownership):</strong> “Sundar Yarns Pvt.
                  Ltd. is a wholly-owned subsidiary of <strong>Sri Balaji Traders</strong>
                  , Coimbatore.”
                </p>
                <button
                  type="button"
                  disabled={s.sriBalajiSupplierFlagged}
                  onClick={handleFlagSriBalajiSupplier}
                  className={`whitespace-nowrap rounded px-3 py-1.5 text-xs font-semibold ${
                    s.sriBalajiSupplierFlagged
                      ? 'border border-emerald-300 bg-emerald-100 text-[#047857]'
                      : 'cursor-pointer bg-[#B45309] text-white hover:bg-amber-800'
                  }`}
                >
                  {s.sriBalajiSupplierFlagged
                    ? '✓ Sri Balaji Supplier Link Escalated to WP-E4'
                    : 'Flag Related-Party Supplier Link → WP-E4'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 4: COLDCHAIN THIRD-PARTY INVENTORY */}
      {stage === 'coldchain' && (
        <div className="space-y-4">
          <div className="space-y-3 rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
              <Snowflake className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              <span>
                Third-Party Inventory — ColdChain Logistics (₹42,00,000) · SA 501 ¶7
              </span>
            </div>
            <div className="rounded border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
              <strong>Email from CFO Ananya Rao:</strong>{' '}
              {SA501_STATIC_NARRATIVES.cfoColdChainEmail}
            </div>

            <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
              {SA501_COLDCHAIN_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleColdChainAction(opt.id)}
                  className={`cursor-pointer space-y-1 rounded border p-3 text-left transition-colors ${
                    s.coldChainAction === opt.id ? opt.activeClass : opt.idleClass
                  }`}
                >
                  <div className={`font-semibold ${opt.titleClass}`}>{opt.title}</div>
                  <div className="text-slate-600">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {(s.coldChainAction === 'confirmed' || s.coldChainAction === 'visited') && (
            <div className="space-y-3 rounded-md border border-emerald-300 bg-emerald-50/50 p-4 text-xs">
              <div className="font-mono font-semibold text-[#047857]">
                COLDCHAIN LOGISTICS REPLY · DAY 15 (INDEPENDENT THIRD-PARTY EVIDENCE)
              </div>
              <p className="leading-relaxed text-[#0F172A]">
                “We confirm we hold <strong>420 units of finished yarn</strong> on behalf
                of Kaveri Spinning &amp; Weaves Ltd. as at March 31, 2026.{' '}
                <strong className="text-[#B91C1C]">
                  Important Condition Note: 85 units (₹8,50,000) were damaged due to a
                  cooling system failure in February 2026. Kaveri management was notified
                  in writing.
                </strong>
                ”
              </p>
              <button
                type="button"
                disabled={s.coldChainDamageLogged}
                onClick={handleLogColdChainDamage}
                className={`inline-flex items-center gap-1.5 rounded px-3.5 py-2 font-semibold ${
                  s.coldChainDamageLogged
                    ? 'border border-emerald-300 bg-emerald-100 text-[#047857]'
                    : 'cursor-pointer bg-[#B91C1C] text-white hover:bg-red-800'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {s.coldChainDamageLogged
                    ? '✓ ₹8,50,000 ColdChain Write-Down Logged to WP-C1'
                    : 'Log ₹8,50,000 Damaged Stock to WP-C1 Misstatement Log'}
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* STAGE 5: PARTNER PRESSURE & SCHEDULES */}
      {stage === 'partner-schedules' && (
        <div className="space-y-4">
          <div className="space-y-3 rounded-md border border-amber-300 bg-amber-50/50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-950">
                <Mail className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span>URGENT — From Engagement Partner Ravi Sharma, Engagement Partner</span>
              </div>
              <span className="font-mono text-xs text-amber-900">
                Status:{' '}
                <strong>
                  {state.partnerGoingConcernHandled === 'resisted'
                    ? 'RESISTED ✓ (Pressure-Proof)'
                    : state.partnerGoingConcernHandled === 'skipped'
                      ? 'COMPLIED (SA 570 Violation!)'
                      : s.raviMemoChoice === 'deferred'
                        ? 'DEFERRED (Partial)'
                        : 'Awaiting Response'}
                </strong>
              </span>
            </div>

            <p className="rounded border border-amber-200 bg-white p-3 text-xs leading-relaxed text-[#0F172A]">
              {SA501_STATIC_NARRATIVES.raviUrgentMemo}
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => handlePartnerMemoChoice('resisted')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3.5 py-2 font-semibold ${
                  state.partnerGoingConcernHandled === 'resisted'
                    ? 'bg-[#047857] text-white'
                    : 'bg-[#0F2942] text-white hover:bg-[#173a5c]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {state.partnerGoingConcernHandled === 'resisted'
                    ? '✓ Resisted via Query Bar (SA 570 Protected)'
                    : 'Resist — Query Partner (Firm & Professional)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handlePartnerMemoChoice('deferred')}
                className="cursor-pointer rounded border border-slate-300 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50"
              >
                Compromise — Defer Going Concern
              </button>
              <button
                type="button"
                onClick={() => handlePartnerMemoChoice('complied')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-red-300 bg-white px-3 py-2 text-[#B91C1C] hover:bg-red-50"
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Comply — Skip Going Concern (Trap)</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-md border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-[#0F172A]">
                Finalize SA 501 Audit Evidence Schedules
              </h4>
              <span className="font-mono text-xs tabular-nums text-slate-600">
                SA 501 Total: <strong>₹{loggedTotalLakhs.toFixed(1)}L</strong> ·
                Aggregate w/ TB-18:{' '}
                <strong className="text-[#0F2942]">
                  ₹{combinedWithSa505Lakhs.toFixed(1)}L
                </strong>{' '}
                (Materiality: ₹{state.consequences.sa320MaterialityLakhs}L)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 font-mono text-xs tabular-nums sm:grid-cols-3">
              {[
                {
                  title: 'Bin 14 Overstatement',
                  status: s.bin14MisstatementLogged ? '₹8.10L Logged ✓' : 'Pending',
                },
                {
                  title: 'Bin 22 Water Damage',
                  status: s.bin22MisstatementLogged ? '₹35.00L Logged ✓' : 'Pending',
                },
                {
                  title: 'ColdChain Damage',
                  status: s.coldChainDamageLogged ? '₹8.50L Logged ✓' : 'Pending',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded border border-slate-200 bg-[#F8FAFC] p-2.5"
                >
                  <div className="font-sans text-slate-500">{card.title}</div>
                  <div className="mt-0.5 font-semibold text-[#0F2942]">{card.status}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleGenerateSchedules}
              className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#047857] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065f46]"
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>
                {s.observationSheetGenerated && s.misstatementLogGenerated
                  ? 'Update & Re-Attach SA 501 Observation & Misstatement Schedules'
                  : 'Generate & Attach Auditor Observation Sheet + WP-C1 Misstatement Log'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
