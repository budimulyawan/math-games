import type {
  GradeBand,
  MasteryBand,
  MatchMode,
  MatchScope,
} from "../../../src/shared/types/multiplayer.ts";

export interface QueueRequest {
  learnerId: string;
  schoolId: string;
  classId: string;
  gradeBand: GradeBand;
  masteryBand: MasteryBand;
  rankPoints: number;
  mode: MatchMode;
  scope: MatchScope;
  queuedAt: string;
}

export interface MatchCandidate {
  learnerId: string;
  score: number;
}

export function scorePairing(a: QueueRequest, b: QueueRequest): number {
  if (a.gradeBand !== b.gradeBand) {
    return Number.NEGATIVE_INFINITY;
  }

  const masteryPenalty = a.masteryBand === b.masteryBand ? 0 : -50;
  const rankDistancePenalty = -Math.abs(a.rankPoints - b.rankPoints);
  const scopePenalty = a.scope === b.scope ? 0 : -100;
  const classPreferenceBonus = a.scope === "class" && a.classId === b.classId ? 20 : 0;

  return masteryPenalty + rankDistancePenalty + scopePenalty + classPreferenceBonus;
}

export function selectBestOpponent(
  seeker: QueueRequest,
  candidates: QueueRequest[],
): MatchCandidate | null {
  let best: MatchCandidate | null = null;

  for (const candidate of candidates) {
    if (candidate.learnerId === seeker.learnerId) {
      continue;
    }

    const score = scorePairing(seeker, candidate);
    if (score === Number.NEGATIVE_INFINITY) {
      continue;
    }

    if (!best || score > best.score) {
      best = { learnerId: candidate.learnerId, score };
    }
  }

  return best;
}
