import assert from "node:assert/strict";
import test from "node:test";

import { updateRank } from "../../../server/domains/ranking/rank-service.ts";
import type { RankProfile } from "../../../src/shared/types/multiplayer.ts";

function makeRankProfile(overrides: Partial<RankProfile> = {}): RankProfile {
  return {
    learnerId: "learner_1",
    rankTier: "warrior",
    rankPoints: 100,
    seasonId: "season_1",
    protectionState: {
      demotionGracePoints: 0,
      floorProtected: true,
    },
    lastUpdatedAt: "2026-03-31T00:00:00.000Z",
    ...overrides,
  };
}

test("updateRank applies win points and updates timestamp", () => {
  const current = makeRankProfile();

  const result = updateRank({
    current,
    result: "win",
    opponentTierDelta: 0,
    quickForfeit: false,
    learnerGradeBand: "B",
    nowIso: "2026-03-31T01:00:00.000Z",
  });

  assert.equal(result.pointsDelta, 20);
  assert.equal(result.next.rankPoints, 120);
  assert.equal(result.next.lastUpdatedAt, "2026-03-31T01:00:00.000Z");
});

test("updateRank clamps opponent modifier and quick forfeit penalty", () => {
  const current = makeRankProfile({ rankPoints: 500, rankTier: "master" });

  const result = updateRank({
    current,
    result: "loss",
    opponentTierDelta: 99,
    quickForfeit: true,
    learnerGradeBand: "B",
    nowIso: "2026-03-31T01:00:00.000Z",
  });

  assert.equal(result.pointsDelta, -15);
  assert.equal(result.next.rankPoints, 485);
});

test("updateRank applies floor protection for grade band A", () => {
  const current = makeRankProfile({ rankPoints: 3 });

  const result = updateRank({
    current,
    result: "loss",
    opponentTierDelta: -5,
    quickForfeit: true,
    learnerGradeBand: "A",
    nowIso: "2026-03-31T01:00:00.000Z",
  });

  assert.equal(result.next.rankPoints, 0);
  assert.equal(result.next.rankTier, "warrior");
});
