import assert from "node:assert/strict";
import test from "node:test";

import { recordMatchResult } from "../../../server/domains/matches/match-service.ts";
import type { Match, MatchParticipant } from "../../../src/shared/types/multiplayer.ts";

function makeMatch(overrides: Partial<Match> = {}): Match {
  return {
    id: "match_1",
    mode: "duel_1v1",
    scope: "class",
    schoolId: "school_1",
    classId: "class_1",
    gradeBand: "B",
    questionSetId: "set_1",
    state: "active",
    startedAt: "2026-03-31T00:00:00.000Z",
    endedAt: null,
    resultVersion: 2,
    ...overrides,
  };
}

function makeParticipants(): MatchParticipant[] {
  return [
    {
      matchId: "match_1",
      learnerId: "a",
      team: null,
      score: 10,
      correctCount: 3,
      wrongCount: 1,
      avgResponseMs: 500,
      result: "win",
    },
    {
      matchId: "match_1",
      learnerId: "b",
      team: null,
      score: 8,
      correctCount: 2,
      wrongCount: 2,
      avgResponseMs: 650,
      result: "loss",
    },
  ];
}

test("recordMatchResult transitions match to finished and increments version", () => {
  const output = recordMatchResult({
    match: makeMatch(),
    participants: makeParticipants(),
    expectedResultVersion: 2,
    nowIso: "2026-03-31T01:00:00.000Z",
  });

  assert.equal(output.match.state, "finished");
  assert.equal(output.match.resultVersion, 3);
  assert.equal(output.match.endedAt, "2026-03-31T01:00:00.000Z");
});

test("recordMatchResult throws on optimistic concurrency conflict", () => {
  assert.throws(() => {
    recordMatchResult({
      match: makeMatch({ resultVersion: 1 }),
      participants: makeParticipants(),
      expectedResultVersion: 2,
      nowIso: "2026-03-31T01:00:00.000Z",
    });
  }, /result_version_conflict/);
});
