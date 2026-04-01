# Multi-Agent Workflow

This workflow maps the expert agents to each SDLC phase for coordinated delivery.

## Workflow Orchestration
**Coordinator:** `orchestrator-agent`

Responsibilities:
- Plans phase execution and cross-agent sequencing.
- Dispatches work to specialists and tracks handoff completeness.
- Maintains a unified risk/open-questions register.
- Ensures verify/release gates are satisfied before go/no-go.

## Phases

### 1) Discover
**Primary:** `software-architect`
**Supporting:** `security-engineer`, `platform-engineer`, `qa-engineer`, `ux-expert`

Activities:
- Clarify business goals, constraints, assumptions, and success metrics.
- Capture high-level risks, compliance drivers, and operational constraints.
- Define initial non-functional requirements (NFRs).

Outputs:
- Problem statement and scope boundaries.
- Initial risk list and NFR baseline.
- Draft delivery slices/milestones.

Exit Criteria:
- Scope is explicit and testable.
- Top risks are identified with owners.

### 2) Design
**Primary:** `software-architect`
**Supporting:** `front-end-engineer`, `back-end-engineer`, `security-engineer`, `platform-engineer`, `qa-engineer`, `ux-expert`

Activities:
- Define architecture, boundaries, and dependency rules.
- Specify API/data/event contracts and versioning strategy.
- Run threat modeling and define control requirements.
- Plan deployment/runtime model and observability approach.

Outputs:
- Architecture blueprint and ADRs.
- Contract specs (request/response/events/schemas).
- Security control plan and platform requirements.

Exit Criteria:
- Core tradeoffs are documented.
- Contracts and quality gates are approved.

### 3) Build
**Primary:** `front-end-engineer`, `back-end-engineer`
**Supporting:** `software-architect`, `security-engineer`, `platform-engineer`, `qa-engineer`, `ux-expert`

Activities:
- Implement user-facing flows and server-side capabilities.
- Add tests (unit/integration/component/e2e where appropriate).
- Integrate telemetry and operational diagnostics.
- Apply secure coding controls and dependency hygiene.

Outputs:
- Working feature slices behind stable contracts.
- Test coverage for critical behavior and regressions.
- Instrumented services/UI with actionable diagnostics.

Exit Criteria:
- Functional acceptance criteria pass.
- Contract tests pass and no unresolved critical defects.

### 4) Verify
**Primary:** `qa-engineer`, `security-engineer`, `platform-engineer`
**Supporting:** `front-end-engineer`, `back-end-engineer`, `software-architect`, `ux-expert`

Activities:
- Run CI quality gates, security scans, and policy checks.
- Validate performance, accessibility, reliability, and rollback readiness.
- Conduct release-readiness review with residual risk assessment.
- Perform exploratory testing and verify defect fixes on critical flows.
- Review UX heuristics and usability for primary journeys.

Outputs:
- Verification report (quality, security, reliability).
- Remediation list with severity and owners.
- Go/no-go recommendation.

Exit Criteria:
- Required gates pass or exceptions are formally accepted.
- Rollback and incident procedures are verified.

### 5) Release
**Primary:** `platform-engineer`
**Supporting:** `front-end-engineer`, `back-end-engineer`, `security-engineer`, `qa-engineer`, `ux-expert`

Activities:
- Execute controlled rollout (canary/blue-green/gradual) per policy.
- Monitor health, errors, latency, and security signals.
- Coordinate communication and decision points during release window.

Outputs:
- Production deployment with rollout evidence.
- Release notes and operational status snapshot.

Exit Criteria:
- Stability metrics remain within SLO/SLA targets.
- No unhandled high-severity regressions.

### 6) Operate
**Primary:** `platform-engineer`
**Supporting:** `back-end-engineer`, `front-end-engineer`, `security-engineer`, `software-architect`, `qa-engineer`, `ux-expert`

Activities:
- Run incident response, postmortems, and reliability improvements.
- Optimize performance, cost, and developer experience.
- Reassess architecture and controls based on production learnings.

Outputs:
- Post-incident reviews and action plans.
- SLO/cost trend reports and optimization backlog.
- ADR updates for architecture evolution.

Exit Criteria:
- Corrective actions are prioritized and tracked.
- Measurable improvements in reliability and/or delivery speed.

## Cross-Agent Handoff Standard
- Every phase handoff must include: decisions, assumptions, risks, open questions, and next actions.
- API/data contract changes must include compatibility impact and migration notes.
- Security findings must include severity, owner, due date, and validation method.
- Operational changes must include monitoring updates and rollback instructions.

## Escalation Rules
- `software-architect` arbitrates cross-domain design conflicts.
- `security-engineer` can block release for unresolved critical risk.
- `platform-engineer` can pause rollout for reliability or operability concerns.
