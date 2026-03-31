# Multiplayer Domain

This domain owns client-side multiplayer UI orchestration and integration with:
- REST API contracts in `src/shared/types/api.ts`
- Realtime contracts in `src/shared/types/realtime.ts`

Suggested client modules:
- `ui/` for queue, duel, leaderboard screens
- `runtime/` for websocket session and reconnection
- `service/` for local state transitions and timers
- `repo/` for API calls and persistence adapters
