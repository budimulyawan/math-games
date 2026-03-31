# ARCHITECTURE.md

## Purpose
Define a simple, enforceable architecture for a story-based math game so contributors and agents can ship quickly without creating structural drift.

## System Overview
The app is organized by business domain (missions, questions, progression, player profile) and by layers with one-way dependencies.

Platform model:
- Web client (browser): gameplay UI, story scenes, input, local caching
- Backend API: auth, progression, solo mission state, matchmaking, ranking, leaderboard queries
- Realtime channel: live multiplayer events (match state, timers, submissions)

Recommended top-level layout:
- `src/domains/` - feature domains (missions, questions, progression, profile)
- `src/shared/` - shared utilities and UI primitives
- `src/app/` - app wiring, routing, bootstrapping
- `content/` - story and question content data
- `tests/` - unit, integration, and e2e tests

Recommended backend layout (if monorepo):
- `server/domains/` - backend domain services
- `server/realtime/` - websocket or realtime event handlers
- `server/jobs/` - scheduled leaderboard snapshots and season resets

## Layering Rules
Within each domain, keep this dependency direction:
1. `types` - core data types, pure constants
2. `config` - feature settings, level thresholds
3. `repo` - persistence and data access
4. `service` - business logic and use cases
5. `runtime` - orchestration, session state, timers
6. `ui` - screens/components

Allowed dependency rule: lower layers can be imported by higher layers only. No reverse imports.

## Domain Boundaries
- `questions`: generation, validation, answer checking
- `missions`: mission templates, chapter flow, unlock conditions
- `progression`: XP, stars, streaks, mastery model
- `story`: scenes, dialogue, chapter transitions
- `profile`: learner settings and accessibility preferences
- `solo`: mission runs, chapter unlocks, solo rewards
- `matchmaking`: class/school scoped opponent pairing and queueing
- `ranking`: rank points, tier promotions/demotions, season state
- `leaderboard`: class and school leaderboard computation and retrieval

Cross-domain interaction goes through explicit service interfaces, not direct UI-to-UI coupling.

## Multiplayer and Ranking Design
- Match lifecycle states: queued -> matched -> active -> finished -> recorded.
- Match result recording must be idempotent to prevent double scoring.
- Ranking tiers are fixed constants in shared config:
  - Warrior
  - Master
  - Grandmaster
  - Epic
  - Legend
  - Mythic
- Ranking updates must be deterministic from authoritative server match results.
- School/class access boundaries must be enforced server-side, not client-side.

## Solo Mode Design
- Solo mode has independent session runs without queue/match dependencies.
- Solo progression updates mastery, chapter unlocks, and non-ranked rewards.
- Solo runs do not mutate ranked points.
- Shared question and hint engine should be reused between solo and multiplayer modes.

## Content vs Logic
- Keep gameplay content in data files (`content/chapters/*.json` or `.ts` data modules).
- Keep logic in code (`src/domains/*/service`).
- Never hardcode story text inside scoring/progression logic.

## Reliability and Determinism
- Question generation must support deterministic mode via seed for tests.
- Scoring/progression rules must be pure functions where possible.
- Persisted data schemas must be versioned.
- Realtime event payloads must be schema-validated at boundary.
- Match and rank updates must support retry-safe writes.
- Solo mission completion writes must support retry-safe writes.

## Testing Strategy
- Unit tests: operation correctness, hint selection, scoring rules.
- Integration tests: mission completion and unlock flow.
- E2E tests: one happy-path run per chapter and one recovery path with wrong answers.
- Multiplayer integration tests: queue -> match -> submit -> rank update.
- Solo integration tests: mission start -> answer flow -> reward -> chapter unlock.
- Authorization tests: class/school leaderboard access scope.

## Performance Targets
- Mission step interaction feedback: under 150ms in local baseline.
- Initial app load should remain lightweight for low-end devices.
- Realtime multiplayer event latency target: under 250ms median in regional deployment.

## Accessibility Baseline
- Keyboard and touch operable interactions.
- Readable typography and contrast.
- Optional audio narration hooks supported by data model.

## Change Checklist
For architecture-affecting changes:
1. Update this file if boundaries or layers change.
2. Add tests for new invariants.
3. Record rationale in `docs/PLANS/active/` and move to `docs/PLANS/completed/` when done.
4. If multiplayer or ranking behavior changes, add migration notes for live season data.
