import type {
  GradeBand,
  MatchResult,
  RankProfile,
  RankTier,
} from "../../../src/shared/types/multiplayer.ts";
import { RANK_TIER_CONFIG } from "./rank-config.ts";

export interface RankUpdateInput {
  current: RankProfile;
  result: MatchResult;
  opponentTierDelta: number;
  quickForfeit: boolean;
  learnerGradeBand: GradeBand;
  nowIso: string;
}

export interface RankUpdateOutput {
  next: RankProfile;
  pointsDelta: number;
}

const BASE_POINTS: Record<MatchResult, number> = {
  win: 20,
  draw: 8,
  loss: -10,
};

function clampOpponentModifier(opponentTierDelta: number): number {
  return Math.max(-5, Math.min(5, opponentTierDelta));
}

function computeTier(points: number): RankTier {
  for (const tier of RANK_TIER_CONFIG) {
    if (points >= tier.minPoints && (tier.maxPoints === null || points <= tier.maxPoints)) {
      return tier.tier;
    }
  }

  return "warrior";
}

function applyFloorProtection(points: number, gradeBand: GradeBand): number {
  if (gradeBand === "A") {
    return Math.max(0, points);
  }

  return points;
}

export function updateRank(input: RankUpdateInput): RankUpdateOutput {
  const base = BASE_POINTS[input.result];
  const opponentMod = clampOpponentModifier(input.opponentTierDelta);
  const forfeitPenalty = input.quickForfeit ? -10 : 0;
  const pointsDelta = base + opponentMod + forfeitPenalty;

  const rawNextPoints = input.current.rankPoints + pointsDelta;
  const nextPoints = applyFloorProtection(rawNextPoints, input.learnerGradeBand);
  const nextTier = computeTier(nextPoints);

  return {
    next: {
      ...input.current,
      rankPoints: nextPoints,
      rankTier: nextTier,
      lastUpdatedAt: input.nowIso,
    },
    pointsDelta,
  };
}
