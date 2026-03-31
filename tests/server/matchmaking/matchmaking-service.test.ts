import assert from "node:assert/strict";
import test from "node:test";

import {
  scorePairing,
  selectBestOpponent,
  type QueueRequest,
} from "../../../server/domains/matchmaking/matchmaking-service.ts";

function makeQueueRequest(overrides: Partial<QueueRequest> = {}): QueueRequest {
  return {
    learnerId: "learner_a",
    schoolId: "school_1",
    classId: "class_1",
    gradeBand: "B",
    masteryBand: "developing",
    rankPoints: 500,
    mode: "duel_1v1",
    scope: "class",
    queuedAt: "2026-03-31T00:00:00.000Z",
    ...overrides,
  };
}

test("scorePairing rejects grade-band mismatch", () => {
  const a = makeQueueRequest({ gradeBand: "A" });
  const b = makeQueueRequest({ learnerId: "learner_b", gradeBand: "C" });

  assert.equal(scorePairing(a, b), Number.NEGATIVE_INFINITY);
});

test("scorePairing favors same class for class scope", () => {
  const seeker = makeQueueRequest();
  const sameClass = makeQueueRequest({ learnerId: "learner_b", classId: "class_1" });
  const otherClass = makeQueueRequest({ learnerId: "learner_c", classId: "class_2" });

  assert.ok(scorePairing(seeker, sameClass) > scorePairing(seeker, otherClass));
});

test("selectBestOpponent returns highest scoring candidate", () => {
  const seeker = makeQueueRequest({ learnerId: "seeker" });
  const candidates: QueueRequest[] = [
    makeQueueRequest({ learnerId: "best", rankPoints: 505, classId: "class_1" }),
    makeQueueRequest({ learnerId: "ok", rankPoints: 700, classId: "class_1" }),
    makeQueueRequest({ learnerId: "bad", gradeBand: "C" }),
  ];

  const result = selectBestOpponent(seeker, candidates);
  assert.ok(result);
  assert.equal(result?.learnerId, "best");
});
