# Multi-Agent SDLC Setup

This folder defines expert-level agents for a full software development lifecycle.

## Start Here
- `workflow.md` - SDLC phase-by-phase orchestration and handoff model.
- `quality-matrix.md` - code review and release quality scoring matrix.

## Agents
- `orchestrator-agent.md`
- `software-architect.md`
- `front-end-engineer.md`
- `back-end-engineer.md`
- `platform-engineer.md`
- `security-engineer.md`
- `qa-engineer.md`
- `ux-expert.md`

## Usage (Suggested)
1. Start with `orchestrator-agent` to plan role sequencing and handoffs.
2. Use `software-architect` for scope, constraints, and architecture decisions.
3. Run `front-end-engineer` and `back-end-engineer` in parallel for feature delivery.
4. Involve `security-engineer` during design and before release for threat/risk validation.
5. Use `platform-engineer` for CI/CD, environments, observability, and release reliability.

## Handoff Contract
- Every agent returns: decisions, assumptions, risks, and next actions.
- Cross-team changes must include impacted APIs, data contracts, and rollout notes.
- Security and platform checks are required before release readiness is declared.
