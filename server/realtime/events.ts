import type { ClientEvent, ServerEvent } from "../../src/shared/types/realtime.ts";

export interface RealtimeContext {
  learnerId: string;
  sessionId: string;
}

export type RealtimeSender = (event: ServerEvent) => void;

export type RealtimeEventHandler = (
  ctx: RealtimeContext,
  event: ClientEvent,
  send: RealtimeSender,
) => Promise<void>;

export const handleRealtimeEvent: RealtimeEventHandler = async (
  _ctx,
  event,
  _send,
) => {
  switch (event.type) {
    case "queue.join":
    case "queue.leave":
    case "match.answer.submit":
    case "match.heartbeat":
      return;
    default: {
      const _exhaustive: never = event;
      return _exhaustive;
    }
  }
};
