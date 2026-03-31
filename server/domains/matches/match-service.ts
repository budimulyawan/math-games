import type { Match, MatchParticipant } from "../../../src/shared/types/multiplayer.ts";

export interface RecordMatchResultInput {
  match: Match;
  participants: MatchParticipant[];
  expectedResultVersion: number;
  nowIso: string;
}

export interface RecordMatchResultOutput {
  match: Match;
  participants: MatchParticipant[];
}

export function recordMatchResult(
  input: RecordMatchResultInput,
): RecordMatchResultOutput {
  if (input.match.resultVersion !== input.expectedResultVersion) {
    throw new Error("result_version_conflict");
  }

  const endedMatch: Match = {
    ...input.match,
    state: "finished",
    endedAt: input.nowIso,
    resultVersion: input.match.resultVersion + 1,
  };

  return {
    match: endedMatch,
    participants: input.participants,
  };
}
