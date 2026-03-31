# Shared Type Contracts

Central TypeScript contracts for client/server consistency.

Files:
- `multiplayer.ts`: core domain entities and enums
- `api.ts`: REST request/response shapes
- `realtime.ts`: websocket client/server events

Guidelines:
- Prefer additive versioning to avoid breaking clients.
- Keep contracts framework-agnostic.
- Validate payloads at runtime when crossing network boundaries.
