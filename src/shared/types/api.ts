import type {
  LearnerProfile,
  LeaderboardEntry,
  Match,
  MatchMode,
  MatchScope,
  RankProfile,
  SoloProgress,
  SoloRun,
} from "./multiplayer.ts";

export interface JoinSessionRequest {
  schoolCode: string;
  classCode: string;
  displayName: string;
}

export interface JoinSessionResponse {
  token: string;
  learner: LearnerProfile;
}

export interface QueueJoinRequest {
  mode: MatchMode;
  scope: MatchScope;
}

export interface QueueJoinResponse {
  queueTicket: string;
  estimatedWaitSeconds: number;
}

export interface QueueLeaveRequest {
  queueTicket: string;
}

export interface QueueLeaveResponse {
  ok: true;
}

export interface GetMatchResponse {
  match: Match;
}

export interface GetMyRankResponse {
  rank: RankProfile;
  nextTierMinPoints: number | null;
}

export interface GetLeaderboardResponse {
  entries: LeaderboardEntry[];
}

export interface SoloRunStartRequest {
  chapterId: string;
  missionId: string;
}

export interface SoloRunStartResponse {
  run: SoloRun;
  questionIds: string[];
}

export interface SoloAnswerRequest {
  questionId: string;
  answer: string;
}

export interface SoloAnswerResponse {
  correct: boolean;
  scoreDelta: number;
  hintTierSuggested: 0 | 1 | 2 | 3;
}

export interface SoloRunCompleteResponse {
  run: SoloRun;
  rewards: {
    starsEarned: number;
    chapterKeyUnlocked: boolean;
  };
  progress: SoloProgress;
}

export interface GetSoloProgressResponse {
  progress: SoloProgress;
}
