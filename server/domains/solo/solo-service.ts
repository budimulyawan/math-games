import type { SoloProgress, SoloRun } from "../../../src/shared/types/multiplayer.ts";

export interface StartSoloRunInput {
  learnerId: string;
  chapterId: string;
  missionId: string;
  nowIso: string;
}

export interface StartSoloRunOutput {
  run: SoloRun;
  questionIds: string[];
}

export interface CompleteSoloRunOutput {
  run: SoloRun;
  rewards: {
    starsEarned: number;
    chapterKeyUnlocked: boolean;
  };
  progress: SoloProgress;
}

export function startSoloRun(input: StartSoloRunInput): StartSoloRunOutput {
  const run: SoloRun = {
    id: `solo_${input.learnerId}_${Date.now()}`,
    learnerId: input.learnerId,
    chapterId: input.chapterId,
    missionId: input.missionId,
    state: "active",
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    hintUsageCount: 0,
    startedAt: input.nowIso,
    endedAt: null,
  };

  return {
    run,
    questionIds: [],
  };
}

export function completeSoloRun(
  run: SoloRun,
  progress: SoloProgress,
  nowIso: string,
): CompleteSoloRunOutput {
  const completedRun: SoloRun = {
    ...run,
    state: "completed",
    endedAt: nowIso,
  };

  return {
    run: completedRun,
    rewards: {
      starsEarned: 1,
      chapterKeyUnlocked: false,
    },
    progress: {
      ...progress,
      updatedAt: nowIso,
    },
  };
}
