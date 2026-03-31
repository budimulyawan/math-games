# Server Skeleton

Phase-1 server scaffolding for multiplayer ranking.

## Structure
- `server/api/routes.ts`: typed handler contracts for REST endpoints
- `server/realtime/events.ts`: typed realtime event handler shell
- `server/domains/matchmaking/`: queue pairing logic
- `server/domains/matches/`: authoritative match state transitions
- `server/domains/ranking/`: rank config and rank update rules

## Next Implementation Steps
1. Choose runtime framework and wire route handlers.
2. Add persistence adapters (DB repositories) per domain.
3. Implement auth/session middleware.
4. Add schema validation at API and websocket boundaries.
5. Add unit and integration tests for rank/matchmaking/match flows.
