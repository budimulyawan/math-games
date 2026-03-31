import type { Match, MatchState, RankProfile } from "./multiplayer.ts";

export interface QueueJoinEvent {
  type: "queue.join";
  payload: {
    mode: "duel_1v1" | "class_timed";
    scope: "class" | "school";
  };
}

export interface QueueLeaveEvent {
  type: "queue.leave";
  payload: {
    queueTicket: string;
  };
}

export interface MatchAnswerSubmitEvent {
  type: "match.answer.submit";
  payload: {
    matchId: string;
    questionId: string;
    answer: string;
    sentAt: string;
  };
}

export interface MatchHeartbeatEvent {
  type: "match.heartbeat";
  payload: {
    matchId: string;
    sentAt: string;
  };
}

export type ClientEvent =
  | QueueJoinEvent
  | QueueLeaveEvent
  | MatchAnswerSubmitEvent
  | MatchHeartbeatEvent;

export interface QueueStatusEvent {
  type: "queue.status";
  payload: {
    queueTicket: string;
    position: number;
    estimatedWaitSeconds: number;
  };
}

export interface MatchFoundEvent {
  type: "match.found";
  payload: {
    matchId: string;
  };
}

export interface MatchStartEvent {
  type: "match.start";
  payload: {
    match: Match;
    serverTime: string;
  };
}

export interface MatchQuestionEvent {
  type: "match.question";
  payload: {
    matchId: string;
    questionId: string;
    prompt: string;
    timeLimitMs: number;
  };
}

export interface MatchAnswerResultEvent {
  type: "match.answer.result";
  payload: {
    matchId: string;
    questionId: string;
    correct: boolean;
    scoreDelta: number;
  };
}

export interface MatchScoreUpdateEvent {
  type: "match.score.update";
  payload: {
    matchId: string;
    state: MatchState;
    scores: Array<{ learnerId: string; score: number }>;
  };
}

export interface MatchEndEvent {
  type: "match.end";
  payload: {
    matchId: string;
    winnerLearnerId: string | null;
  };
}

export interface RankUpdateEvent {
  type: "rank.update";
  payload: {
    learnerId: string;
    rank: RankProfile;
  };
}

export type ServerEvent =
  | QueueStatusEvent
  | MatchFoundEvent
  | MatchStartEvent
  | MatchQuestionEvent
  | MatchAnswerResultEvent
  | MatchScoreUpdateEvent
  | MatchEndEvent
  | RankUpdateEvent;
