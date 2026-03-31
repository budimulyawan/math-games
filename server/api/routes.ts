import type {
  GetLeaderboardResponse,
  GetMyRankResponse,
  GetSoloProgressResponse,
  JoinSessionRequest,
  JoinSessionResponse,
  QueueJoinRequest,
  QueueJoinResponse,
  QueueLeaveRequest,
  QueueLeaveResponse,
  SoloAnswerRequest,
  SoloAnswerResponse,
  SoloRunCompleteResponse,
  SoloRunStartRequest,
  SoloRunStartResponse,
} from "../../src/shared/types/api.ts";

// NOTE: These are handler signatures only.
// Wire them into your framework of choice (Express/Fastify/Hono/etc).

export type JoinSessionHandler = (
  body: JoinSessionRequest,
) => Promise<JoinSessionResponse>;

export type QueueJoinHandler = (
  learnerId: string,
  body: QueueJoinRequest,
) => Promise<QueueJoinResponse>;

export type QueueLeaveHandler = (
  learnerId: string,
  body: QueueLeaveRequest,
) => Promise<QueueLeaveResponse>;

export type GetMyRankHandler = (learnerId: string) => Promise<GetMyRankResponse>;

export type GetClassLeaderboardHandler = (
  classId: string,
) => Promise<GetLeaderboardResponse>;

export type GetSchoolLeaderboardHandler = (
  schoolId: string,
) => Promise<GetLeaderboardResponse>;

export type SoloRunStartHandler = (
  learnerId: string,
  body: SoloRunStartRequest,
) => Promise<SoloRunStartResponse>;

export type SoloRunAnswerHandler = (
  learnerId: string,
  runId: string,
  body: SoloAnswerRequest,
) => Promise<SoloAnswerResponse>;

export type SoloRunCompleteHandler = (
  learnerId: string,
  runId: string,
) => Promise<SoloRunCompleteResponse>;

export type GetSoloProgressHandler = (
  learnerId: string,
) => Promise<GetSoloProgressResponse>;
