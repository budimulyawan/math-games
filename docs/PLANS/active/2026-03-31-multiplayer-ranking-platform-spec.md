# Multiplayer Ranking Platform Spec

Date: 2026-03-31
Status: Draft (active)
Owner: Agents + maintainers

## Objective
Implement a web-based multiplayer system for school/class competition with ranked tiers:
- Warrior
- Master
- Grandmaster
- Epic
- Legend
- Mythic

The system must remain child-safe, fairness-aware, and aligned with math-learning outcomes.

## Scope
In scope:
- Solo mode with full chapter progression
- Class and school scoped competition
- 1v1 live duel and timed class challenge
- Rank points and tier progression
- Class/school leaderboards
- Deterministic result recording and retry-safe rank updates

Out of scope (phase 1):
- Cross-school global leaderboards
- Student chat/direct messaging
- Cosmetic marketplace/economy

## High-Level Architecture
Client (web):
- Solo mission UI and chapter progression flow
- Match queue UI
- Live question/answer loop
- Rank and leaderboard UI

Backend:
- REST API for auth/session/profile/solo-progress/rank/leaderboard
- Realtime service (WebSocket) for queue, match state, timer, and submissions
- Persistence for profiles, matches, rankings, and snapshots
- Worker jobs for season rollover and leaderboard snapshots

## Core Data Models

### LearnerProfile
- `id` (string)
- `schoolId` (string)
- `classId` (string)
- `displayName` (string)
- `gradeBand` (enum: A, B, C)
- `masteryBand` (enum: starter, developing, secure)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

### RankProfile
- `learnerId` (string, PK/FK)
- `rankTier` (enum: warrior, master, grandmaster, epic, legend, mythic)
- `rankPoints` (int)
- `seasonId` (string)
- `protectionState` (json: grace counters, floor flags)
- `lastUpdatedAt` (timestamp)

### SoloRun
- `id` (string)
- `learnerId` (string)
- `chapterId` (string)
- `missionId` (string)
- `state` (enum: active, completed, abandoned)
- `score` (int)
- `correctCount` (int)
- `wrongCount` (int)
- `hintUsageCount` (int)
- `startedAt` (timestamp)
- `endedAt` (nullable timestamp)

### SoloProgress
- `learnerId` (string)
- `unlockedChapterIds` (string[])
- `missionStars` (record)
- `masteryByOperation` (record)
- `updatedAt` (timestamp)

### Match
- `id` (string)
- `mode` (enum: duel_1v1, class_timed)
- `scope` (enum: class, school)
- `schoolId` (string)
- `classId` (nullable string)
- `gradeBand` (enum)
- `questionSetId` (string)
- `state` (enum: queued, matched, active, finished, cancelled)
- `startedAt` (nullable timestamp)
- `endedAt` (nullable timestamp)
- `resultVersion` (int, optimistic concurrency)

### MatchParticipant
- `matchId` (string)
- `learnerId` (string)
- `team` (nullable string)
- `score` (int)
- `correctCount` (int)
- `wrongCount` (int)
- `avgResponseMs` (int)
- `result` (enum: win, loss, draw)

### LeaderboardEntry
- `seasonId` (string)
- `scope` (enum: class, school)
- `scopeId` (string)
- `learnerId` (string)
- `rankTier` (enum)
- `rankPoints` (int)
- `wins` (int)
- `matchesPlayed` (int)
- `updatedAt` (timestamp)

### RankTierConfig
- `tier` (enum)
- `minPoints` (int)
- `maxPoints` (int or null)
- `promotionChallengeRequired` (bool)
- `demotionGracePoints` (int)

## Ranking Rules (Phase 1)
- Base points per duel:
  - Win: +20
  - Draw: +8
  - Loss: -10
- Adjustment factors:
  - Opponent tier delta modifier: -5 to +5
  - Quick-forfeit penalty: additional -10
- Floors and grace:
  - Band A has no demotion below Warrior floor.
  - Each tier has grace zone before demotion applies.
- Promotion:
  - Crossing threshold sets `promotionChallengeRequired=true`.
  - Promotion challenge is 5 questions in the target operation mix.

All rank updates are computed server-side from authoritative match results.

## Matchmaking Rules
- Primary keys for pairing:
  - `scope` (class default, school optional)
  - `gradeBand`
  - `masteryBand`
  - near `rankPoints`
- Anti-mismatch policy:
  - Avoid pairings with large mastery delta.
  - Avoid repeating same opponent >2 times in short window.
- Queue timeout:
  - After timeout, widen rank window gradually but keep grade band locked.

## API Endpoints (REST)

### Session and profile
- `POST /api/v1/session/join`
  - input: class/school code + learner nickname
  - output: session token + learner profile

### Queue and match
- `POST /api/v1/matchmaking/queue`
  - input: mode, scope
  - output: queue ticket
- `POST /api/v1/matchmaking/leave`
  - input: queue ticket
  - output: ok
- `GET /api/v1/matches/{matchId}`
  - output: match snapshot

### Solo mode
- `POST /api/v1/solo/runs/start`
  - input: chapterId, missionId
  - output: run snapshot + question batch
- `POST /api/v1/solo/runs/{runId}/answer`
  - input: questionId, answer
  - output: correctness + hint/retry payload
- `POST /api/v1/solo/runs/{runId}/complete`
  - output: rewards + updated solo progress
- `GET /api/v1/solo/progress/me`
  - output: chapter unlocks + mastery map

### Ranking and leaderboard
- `GET /api/v1/rank/me`
  - output: current tier, points, next threshold
- `GET /api/v1/leaderboard/class/{classId}`
- `GET /api/v1/leaderboard/school/{schoolId}`

### Teacher/admin (phase 1 basic)
- `POST /api/v1/admin/classes/{classId}/members`
- `POST /api/v1/admin/schools/{schoolId}/classes`

## Realtime Events (WebSocket)

Client -> server:
- `queue.join`
- `queue.leave`
- `match.answer.submit` (questionId, answer, sentAt)
- `match.heartbeat`

Server -> client:
- `queue.status`
- `match.found`
- `match.start`
- `match.question`
- `match.answer.result`
- `match.score.update`
- `match.end`
- `rank.update`

Event payloads must be schema-validated and versioned.

## Security and Child Privacy
- Use minimal identifiers; do not expose personal data in leaderboards.
- Class/school scope checks enforced server-side on every leaderboard request.
- No free text chat between students.
- Rate-limit match submission endpoints to reduce abuse.

## Fairness and Learning Alignment
- Competitive mode must not replace learning mode; story/practice remains core.
- Loss messaging is supportive and suggests practice missions.
- Reward effort metrics (completion, improvement streak) alongside wins.
- Solo mode must provide first-class progression for students who prefer non-competitive play.

## Observability
Track:
- Queue wait time
- Match completion rate
- Reconnect rate
- Rank distribution by class/school
- Hint usage in competitive contexts

Alert on:
- Match result write conflicts
- Realtime disconnect spikes
- Leaderboard update lag

## Rollout Plan
1. Internal test with mock classrooms.
2. Single-school pilot (limited classes).
3. Expand to school-wide scope.
4. Enable weekly school cup.

Feature flags:
- `multiplayer_enabled`
- `school_scope_enabled`
- `ranked_mode_enabled`

## Testing Plan
- Unit tests:
  - rank calculation function
  - promotion/demotion grace logic
  - matchmaking filters
  - solo reward and chapter unlock logic
- Integration tests:
  - queue -> match -> submit -> finish -> rank update
  - class/school leaderboard authorization
  - solo run start -> answer -> complete -> progress update
- E2E tests:
  - two-browser duel flow
  - reconnect and resume behavior
  - single-player chapter progression flow

## Risks and Mitigations
- Risk: unhealthy competition behavior
  - Mitigation: positive feedback language + non-ranked practice incentives
- Risk: mismatch frustration
  - Mitigation: strict grade/mastery matching + widening only after timeout
- Risk: rank inflation
  - Mitigation: season resets and configurable point economy
- Risk: privacy leakage
  - Mitigation: scoped queries, minimal identifiers, audit logging

## Open Decisions
- Exact season length (weekly vs monthly)
- Tie-break policy priority (speed vs accuracy)
- Whether class challenge contributes full or partial rank points
- Whether solo achievements should grant small seasonal participation bonus (non-rank points)

## Decision Log
- 2026-03-31: Adopt class-scoped competition as default for safety and fairness.
- 2026-03-31: Use six fixed rank tiers from Warrior to Mythic.
