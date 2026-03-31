# QUALITY.md

## Quality Goals
Ship fast without sacrificing correctness, child safety, accessibility, or maintainability.

## Required Checks
- Unit tests for core math logic and scoring
- Integration tests for mission flow and unlocks
- Lint/type checks (when configured in repo)
- Basic accessibility verification for changed UI

Policy:
- Every implementation PR must include tests for new behavior or a documented reason why tests are not applicable.
- Bug fixes must include a regression test that fails before the fix and passes after the fix.

## Test Priorities
1. Operation correctness (addition, subtraction, multiplication, division)
2. Difficulty adaptation behavior
3. Hint progression and retry flow
4. Progress persistence and restore

## Accessibility Baseline
- Readable font sizes for primary learners
- Sufficient contrast for text and controls
- Keyboard navigation for critical paths
- Touch-friendly target sizing on tablet/mobile

## Reliability Checks
- No uncaught exceptions in mission flow
- Recover gracefully from invalid content payloads
- Preserve progress after app reload
- Ensure multiplayer match completion writes exactly one result record

## Content Safety Checks
- Age-appropriate language
- No shaming or punitive response patterns
- Encouraging feedback for incorrect answers

## Multiplayer Safety and Fairness
- Leaderboard visibility is scoped to class/school by role.
- No direct student-to-student private messaging in initial release.
- Matchmaking should avoid repeated strong-vs-weak pairings.
- Ranking changes are transparent and explainable in UI.
- Provide non-competitive practice mode with equal progression value for core learning.

## Child Privacy for School Competition
- Use minimal student identifiers.
- Teacher/admin controls classroom membership and visibility.
- Do not expose personal data on leaderboard beyond approved display name.

## Definition of Done
Before marking complete:
1. Feature maps to product/story requirement.
2. Relevant tests pass.
3. Docs updated if behavior or decisions changed.
4. Known limitations are explicitly documented.
5. For ranked features, fairness and privacy checks are included in test/QA notes.
