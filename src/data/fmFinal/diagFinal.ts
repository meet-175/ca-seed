/**
 * Quick diagnostic script for CA Final AFM Advisory Desk (`npm run diag:final`).
 * Verifies mandate registry counts, chapter coverage, and runs a 4-cycle L1 simulation.
 */

import { ALL_400_MANDATES } from './mandateRegistry';
import { createNewAdvisoryCareer } from '../../components/fm-final/engine/advisoryCareerStore';
import { runFullAdvisoryCycle } from '../../components/fm-final/engine/cyclePipelineEngine';

function main() {
  const byChapter = new Map<number, number>();
  for (const m of ALL_400_MANDATES) {
    byChapter.set(m.chapterTag, (byChapter.get(m.chapterTag) ?? 0) + 1);
  }

  console.log(`=== CA Final AFM Advisory Desk Diagnostic ===`);
  console.log(`Total mandates: ${ALL_400_MANDATES.length}`);
  console.log(`Chapters covered: ${byChapter.size} / 15`);

  // Run 4-cycle L1 progression test (high performance)
  let state = createNewAdvisoryCareer({
    startLevel: 1,
    firmTier: 'T1_BOUTIQUE_ADVISORY',
    firmName: 'Diag Advisory LLP',
    hasPriorCareerOverride: true,
  });

  const sample = ALL_400_MANDATES[0];
  for (let i = 0; i < 4; i++) {
    state = {
      ...state,
      career: { ...state.career, reputation: 70, cleanBookScore: 92 },
      activeMandates: [
        ...state.activeMandates,
        {
          mandateId: sample.mandateId,
          status: 'SUBMITTED',
          enteredCycle: state.currentCycle,
          submittedCycle: state.currentCycle,
          clientId: sample.client.clientId,
          chapterTag: sample.chapterTag,
          processQualityScore: 88,
          recommendationQualityScore: 86,
          clientSatisfactionDelta: 8,
          feeEarnedCr: 1.5,
          feePendingCr: 0,
          commissionSplitCr: 0,
          feeWriteOffCr: 0,
          teamAssigned: [],
          seniorReviewOutcome: 'ACCEPTED',
        },
      ],
      bookOfMandates:
        state.bookOfMandates.length < 2
          ? [
              ...state.bookOfMandates,
              {
                memoId: `DIAG-MEMO-${i + 1}`,
                mandateId: sample.mandateId,
                cycle: state.currentCycle,
                type: sample.requiredDeliverable,
                content: {},
                qualityScore: 88,
                rubricBreakdown: {
                  calculationAccuracy: 22,
                  methodAppropriateness: 18,
                  clientFit: 18,
                  recommendation: 17,
                  documentation: 13,
                },
                clientSatisfactionImpact: 8,
              },
            ]
          : state.bookOfMandates,
    };
    const res = runFullAdvisoryCycle(state);
    state = res.nextState;
    console.log(
      `Cycle ${res.postMortem.completedCycle} → ${res.postMortem.nextCycle}: L${res.postMortem.careerProgress.previousLevel}→L${res.postMortem.careerProgress.newLevel}, PP=${res.postMortem.careerProgress.totalPp}, Promoted=${res.postMortem.careerProgress.promoted}, Warnings=${res.postMortem.careerProgress.totalWarnings}, Net P&L=₹${res.postMortem.firmPnl.netPnlCr.toFixed(2)} Cr`
    );
  }
}

main();
