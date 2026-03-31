import assert from "node:assert/strict";
import test from "node:test";

import {
  completeSoloRun,
  startSoloRun,
} from "../../../server/domains/solo/solo-service.ts";
import type { SoloProgress } from "../../../src/shared/types/multiplayer.ts";

function makeProgress(overrides: Partial<SoloProgress> = {}): SoloProgress {
  return {
    learnerId: "learner_1",
    unlockedChapterIds: ["chapter_1"],
    missionStars: { mission_1: 2 },
    masteryByOperation: {
      addition: 0.4,
      subtraction: 0.2,
      multiplication: 0.1,
      division: 0.05,
    },
    updatedAt: "2026-03-31T00:00:00.000Z",
    ...overrides,
  };
}

test("startSoloRun initializes active run with defaults", () => {
  const output = startSoloRun({
    learnerId: "learner_1",
    chapterId: "chapter_1",
    missionId: "mission_2",
    nowIso: "2026-03-31T01:00:00.000Z",
  });

  assert.equal(output.run.state, "active");
  assert.equal(output.run.score, 0);
  assert.equal(output.run.chapterId, "chapter_1");
  assert.equal(output.run.missionId, "mission_2");
});

test("completeSoloRun marks run completed and updates progress timestamp", () => {
  const start = startSoloRun({
    learnerId: "learner_1",
    chapterId: "chapter_1",
    missionId: "mission_2",
    nowIso: "2026-03-31T01:00:00.000Z",
  });
  const progress = makeProgress();

  const output = completeSoloRun(start.run, progress, "2026-03-31T01:05:00.000Z");

  assert.equal(output.run.state, "completed");
  assert.equal(output.run.endedAt, "2026-03-31T01:05:00.000Z");
  assert.equal(output.rewards.starsEarned, 1);
  assert.equal(output.progress.updatedAt, "2026-03-31T01:05:00.000Z");
});
