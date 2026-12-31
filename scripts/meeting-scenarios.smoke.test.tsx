import React from 'react';
import { test, expect } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { MEETING_SCENARIOS, buildLiveAttendeesFromLedger } from '../src/data/corp/meetingScenarios';
import { createSeedLedger } from '../src/data/corp/ledgerSeed';
import { MeetingRoomWorkbench } from '../src/components/corp-engine/MeetingRoomWorkbench';
import { computeMeetingQuorum } from '../src/components/corp-engine/QuorumEngine';
import { tallyVotes } from '../src/components/corp-engine/VotingTabulator';
import { evaluateNoticeCheck } from '../src/components/corp-engine/NoticeValidator';
import { evaluateMinutes } from '../src/components/corp-engine/MinutesRecorder';
import { getMeetingTypeById } from '../src/data/corp/meetingCatalogue';

const NEW_SCENARIO_IDS = [
  'mtg-s8-class-meeting',
  'mtg-s9-creditors-sec230',
  'mtg-s10-postal-ballot',
  'mtg-s11-buyback-meeting',
  'mtg-s12-coc-meeting',
];

test('MEETING_SCENARIOS has at least 12 scenarios including all 5 new ones with valid engine rules', () => {
  expect(MEETING_SCENARIOS.length).toBeGreaterThanOrEqual(12);

  const ledger = createSeedLedger();

  for (const id of NEW_SCENARIO_IDS) {
    const scenario = MEETING_SCENARIOS.find((s) => s.id === id);
    expect(scenario, `missing scenario ${id}`).toBeDefined();
    if (!scenario) continue;

    // Catalogue lookup resolves
    expect(getMeetingTypeById(scenario.meetingTypeId), `missing catalogue entry for ${id}`).toBeDefined();

    // Defective notice / procedural trap present
    expect(scenario.notice.hasDeliberateDefect).toBe(true);
    const defectiveIds = scenario.notice.lines.filter((l) => l.isDefective).map((l) => l.id);
    expect(defectiveIds.length, `expected defective lines in ${id}`).toBeGreaterThanOrEqual(1);
    const noticeRes = evaluateNoticeCheck(scenario, defectiveIds);
    expect(noticeRes.score, `notice score mismatch in ${id}`).toBe(20);

    // Silhouette attendees present
    expect(scenario.attendees.length, `expected attendees in ${id}`).toBeGreaterThanOrEqual(3);
    expect(scenario.attendees.some((a) => Boolean(a.objection)), `expected objection in ${id}`).toBe(true);

    // Quorum rule consistency
    const correctAdj = scenario.quorumRule.adjournmentOptions.filter((o) => o.isCorrect);
    expect(correctAdj.length, `expected 1 correct adjournment option in ${id}`).toBe(1);
    expect(correctAdj[0].id).toBe(scenario.quorumRule.adjournmentCorrectOptionId);

    const { attendees } = buildLiveAttendeesFromLedger(scenario, ledger);
    const quorum = computeMeetingQuorum(scenario, attendees, ledger);
    expect(quorum.quorumMet, `quorum mismatch in ${id}`).toBe(scenario.quorumRule.expectedQuorumMet);

    // Voting consistency
    const tally = tallyVotes(scenario, attendees, scenario.voting.expectedMode);
    expect(tally.computedResult, `voting result mismatch in ${id}`).toBe(scenario.voting.expectedResult);

    // Minutes model answer scores 20/20
    const mins = evaluateMinutes(scenario, scenario.minutesExpectations.modelMinutes);
    expect(mins.score, `model minutes score mismatch in ${id}: ${mins.note}`).toBe(20);
  }
});

test('all core Meeting Room scenarios open without console errors', () => {
  const errors: string[] = [];
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    errors.push(String(args[0]).slice(0, 180));
  };

  const ledger = createSeedLedger();
  const problems: string[] = [];

  try {
    // Also verify the hub view renders all 12 cards
    errors.length = 0;
    const hub = render(
      <MeetingRoomWorkbench
        ledger={ledger}
        role="CM"
        onCommitMutations={() => {}}
      />
    );
    for (const sc of MEETING_SCENARIOS) {
      if (!hub.container.textContent?.includes(sc.code)) {
        problems.push(`hub missing scenario code ${sc.code}`);
      }
    }
    if (errors.length > 0) {
      problems.push(`hub console error: ${errors[0]}`);
    }
    cleanup();

    // Open each individual scenario
    for (const sc of MEETING_SCENARIOS) {
      errors.length = 0;
      const view = render(
        <MeetingRoomWorkbench
          ledger={ledger}
          role="CM"
          onCommitMutations={() => {}}
          initialScenarioId={sc.id}
        />
      );
      const text = view.container.textContent || '';
      if (!text.includes(sc.title)) {
        problems.push(`${sc.id}: title not rendered`);
      }
      if (view.container.querySelectorAll('button').length === 0) {
        problems.push(`${sc.id}: no buttons rendered`);
      }
      if (errors.length > 0) {
        problems.push(`${sc.id}: console error ${errors[0]}`);
      }
      cleanup();
    }
  } finally {
    console.error = origError;
  }

  console.log(`Meeting scenarios opened: ${MEETING_SCENARIOS.length}, problems: ${problems.length}`);
  expect(problems).toEqual([]);
});
