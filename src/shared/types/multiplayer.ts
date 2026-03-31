export type GradeBand = "A" | "B" | "C";

export type MasteryBand = "starter" | "developing" | "secure";

export type RankTier =
  | "warrior"
  | "master"
  | "grandmaster"
  | "epic"
  | "legend"
  | "mythic";

export type MatchMode = "duel_1v1" | "class_timed";

export type MatchScope = "class" | "school";

export type MatchState = "queued" | "matched" | "active" | "finished" | "cancelled";

export type MatchResult = "win" | "loss" | "draw";

export type SoloRunState = "active" | "completed" | "abandoned";

export interface LearnerProfile {
  id: string;
  schoolId: string;
  classId: string;
  displayName: string;
  gradeBand: GradeBand;
  masteryBand: MasteryBand;
  createdAt: string;
  updatedAt: string;
}

export interface RankProtectionState {
  demotionGracePoints: number;
  floorProtected: boolean;
}

export interface RankProfile {
  learnerId: string;
  rankTier: RankTier;
  rankPoints: number;
  seasonId: string;
  protectionState: RankProtectionState;
  lastUpdatedAt: string;
}

export interface Match {
  id: string;
  mode: MatchMode;
  scope: MatchScope;
  schoolId: string;
  classId: string | null;
  gradeBand: GradeBand;
  questionSetId: string;
  state: MatchState;
  startedAt: string | null;
  endedAt: string | null;
  resultVersion: number;
}

export interface MatchParticipant {
  matchId: string;
  learnerId: string;
  team: string | null;
  score: number;
  correctCount: number;
  wrongCount: number;
  avgResponseMs: number;
  result: MatchResult;
}

export interface LeaderboardEntry {
  seasonId: string;
  scope: MatchScope;
  scopeId: string;
  learnerId: string;
  rankTier: RankTier;
  rankPoints: number;
  wins: number;
  matchesPlayed: number;
  updatedAt: string;
}

export interface RankTierConfig {
  tier: RankTier;
  minPoints: number;
  maxPoints: number | null;
  promotionChallengeRequired: boolean;
  demotionGracePoints: number;
}

export interface SoloRun {
  id: string;
  learnerId: string;
  chapterId: string;
  missionId: string;
  state: SoloRunState;
  score: number;
  correctCount: number;
  wrongCount: number;
  hintUsageCount: number;
  startedAt: string;
  endedAt: string | null;
}

export interface SoloProgress {
  learnerId: string;
  unlockedChapterIds: string[];
  missionStars: Record<string, number>;
  masteryByOperation: Record<"addition" | "subtraction" | "multiplication" | "division", number>;
  updatedAt: string;
}
