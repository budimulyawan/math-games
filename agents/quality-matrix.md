# Code Quality Matrix

Use this matrix during implementation and review to evaluate code quality consistently across agents.

## Scoring Model
- Scale: `0` (not met), `1` (partially met), `2` (fully met)
- Release threshold: no `0` in critical criteria; overall score >= 80%
- Critical criteria are marked with `(Critical)`

## Matrix

| Dimension | Criteria | Owner | Evidence | Score (0-2) |
|---|---|---|---|---|
| Correctness | Feature behavior matches acceptance criteria (Critical) | front-end-engineer, back-end-engineer | Unit/integration/E2E results, acceptance checklist |  |
| Correctness | Edge cases and error paths covered (Critical) | qa-engineer, back-end-engineer | Test cases for invalid inputs, timeout/failure cases |  |
| Architecture | Design follows boundaries and dependency rules (Critical) | software-architect | ADR alignment, module dependency review |  |
| Architecture | Contracts are versioned and backward compatible | software-architect, back-end-engineer | API/schema changelog, contract test report |  |
| Security | AuthN/AuthZ controls correctly enforced (Critical) | security-engineer, back-end-engineer | Access tests, policy validation |  |
| Security | Input validation and output encoding in place (Critical) | security-engineer, front-end-engineer, back-end-engineer | Validation tests, code review evidence |  |
| Security | No unresolved critical/high vulnerabilities (Critical) | security-engineer | SAST/SCA/container/IaC scan report |  |
| Reliability | Retries/timeouts/idempotency for unstable operations | back-end-engineer | Resilience tests, service behavior notes |  |
| Reliability | Observability is sufficient for troubleshooting (Critical) | platform-engineer | Logs/metrics/traces dashboards and alerts |  |
| Performance | Meets latency and throughput targets | platform-engineer, back-end-engineer | Load/perf test report |  |
| Performance | Front-end performance budgets respected | front-end-engineer | Lighthouse/Web Vitals/bundle analysis |  |
| UX | Primary user journeys are intuitive and efficient (Critical) | ux-expert, front-end-engineer | Task walkthrough results, heuristic review notes |  |
| UX | Error states and recovery paths are clear and actionable (Critical) | ux-expert, qa-engineer | UX review evidence, exploratory test notes |  |
| UX | Visual hierarchy and readability reduce cognitive load | ux-expert | UI review checklist and annotated findings |  |
| Accessibility | Keyboard, semantics, and contrast requirements met (Critical) | front-end-engineer, qa-engineer | Accessibility checks and manual walkthrough |  |
| Test Quality | Automated regression coverage for critical journeys (Critical) | qa-engineer | Coverage matrix, CI results |  |
| Test Quality | Defects are reproducible, triaged, and verified | qa-engineer | Defect log with severity, status, retest evidence |  |
| Operability | Rollback and runbook steps are ready (Critical) | platform-engineer | Runbook and rollback drill record |  |
| Maintainability | Code readability and complexity are acceptable | software-architect, qa-engineer | Review notes, complexity metrics |  |
| Maintainability | Documentation updated for behavior/contract changes | software-architect, front-end-engineer, back-end-engineer | Updated docs, release notes |  |

## Review Procedure
1. `front-end-engineer` and `back-end-engineer` complete self-assessment before merge.
2. `qa-engineer` validates test evidence and fills test/accessibility/defect rows.
3. `security-engineer` validates security rows and records accepted residual risks.
4. `platform-engineer` validates reliability/operability/performance evidence.
5. `ux-expert` validates UX rows and prioritizes usability remediations.
6. `software-architect` signs off architecture and maintainability alignment.

## Decision Rules
- **Approve:** all critical rows score `>= 1`, no open critical vulnerabilities, total score >= 80%.
- **Conditional Approve:** one non-critical row at `0` with remediation ticket and due date.
- **Reject:** any critical row at `0`, or unresolved critical security/risk issue.

## Current UX Review (2026-04-01)

Scope reviewed:
- `index.html`
- `web/main.js`
- `web/styles.css`

### UX Row Scores

| Dimension | Criteria | Score (0-2) | Notes |
|---|---|---|---|
| UX | Primary user journeys are intuitive and efficient (Critical) | 1 | Core flow is simple and guided, but extra actions are visually equal priority and increase decision load. |
| UX | Error states and recovery paths are clear and actionable (Critical) | 1 | Wrong-answer messaging is supportive and hints exist, but no inline input validation for non-numeric/empty answer edge cases. |
| UX | Visual hierarchy and readability reduce cognitive load | 1 | Friendly style and readable typography, but prompt size is very large and competes with controls on small screens. |

UX subtotal: **3/6 (50%)**

### Findings (UX Expert)
- **High:** Modal does not manage keyboard focus or close affordances; users can tab to background controls while dialog is open (`web/main.js:378`, `web/main.js:398`).
- **High:** `Change Name` relies on `window.prompt`, creating a disruptive native flow inconsistent with in-app UI (`web/main.js:247`).
- **Medium:** Action buttons in `.actions` have equal visual weight, making primary next step less obvious (`web/main.js:342`, `web/styles.css:187`).
- **Medium:** Answer input accepts numeric type, but there is no explicit in-context validation messaging beyond generic wrong-attempt feedback (`web/main.js:338`, `web/main.js:223`).
- **Low:** Prompt text is oversized for dense question content on smaller viewports, increasing scan effort (`web/styles.css:153`, `web/styles.css:296`).

### Recommended Remediation
- Quick wins (this week):
  - Add modal focus trap + initial focus on continue button + `Escape` close behavior.
  - Replace `window.prompt` with an in-app editable name field/modal consistent with existing UI.
  - Make `Submit` clearly primary and demote utility actions with lower emphasis styling.
  - Add explicit inline validation states/messages for empty and invalid answers.
- Deeper fixes (next iteration):
  - Introduce a lightweight UX checklist in PR template for focus management, error recovery, and action hierarchy.
  - Run usability pass for mobile first, tuning prompt typography and spacing by breakpoint.
