# AGENT.md

This file is the agent entrypoint for the repository. Keep it short, stable, and actionable.

## 1) Mission
Build a story-based math game for primary students (ages ~6-12) focused on:
- Addition
- Subtraction
- Multiplication
- Division

Primary goal: improve math mastery through playful, repeatable quests.
Secondary goal: maintain an agent-friendly codebase with clear architecture and reliable automation.

## 2) Agent Operating Model
- Humans steer, agents execute.
- Prefer small, reviewable changes over large rewrites.
- Treat repository docs as source of truth; avoid hidden knowledge in chat-only decisions.
- If a rule is important repeatedly, encode it in code, tests, or linting.

## 3) Repository Knowledge Map
Use progressive disclosure: start here, then go deeper in `docs/`.

Expected structure:
- `AGENT.md` (this file): table of contents and hard rules
- `ARCHITECTURE.md`: domain boundaries and dependency directions
- `docs/PRODUCT.md`: game goals, age bands, operation scope
- `docs/STORY.md`: world, characters, chapter arcs
- `docs/CONTENT.md`: question templates, difficulty tiers, hint patterns
- `docs/QUALITY.md`: test policy, reliability checks, accessibility checks
- `docs/PLANS/active/` and `docs/PLANS/completed/`: execution plans and logs

If a file above does not exist yet, create it during related work instead of expanding this file.

## 4) Product Rules (Non-Negotiable)
- Every feature must reinforce one of the four operations.
- Story must be kid-safe, encouraging, and non-shaming.
- Sessions should be short (1-3 minutes per mission segment).
- Wrong answers must provide help: clue -> visual -> step-by-step.
- UX must work on desktop and tablet/mobile.

## 5) Story Game Framework
Core chapter arc:
- Chapter 1: Addition Valley
- Chapter 2: Subtraction Forest
- Chapter 3: Multiplication Mountain
- Chapter 4: Division Harbor

Core loop:
1. Receive mission.
2. Solve operation-focused challenges.
3. Get immediate feedback and hints.
4. Earn stars/items and unlock next narrative beat.

## 6) Architecture Guardrails
- Separate game content data from game logic.
- Keep modules small and single-purpose.
- Prefer deterministic logic for scoring/progression.
- Validate input boundaries for all external or persisted data.
- Add tests for generated question correctness and difficulty scaling.

## 7) Quality Gates
A task is done when:
- Behavior is implemented and traceable to a product/story requirement.
- Tests pass for logic touched by the change.
- Accessibility basics are preserved (readable text, contrast, keyboard/touch usability).
- Docs are updated if decisions or patterns changed.

## 8) Execution Workflow for Agents
For each scoped task:
1. Read relevant docs from this map.
2. Write a short plan (in PR description or `docs/PLANS/active/`).
3. Implement minimal viable change.
4. Run tests/checks.
5. Update docs and plan log.
6. Open/prepare PR with concise rationale.

## 9) Style and Content Constraints
- Use clear, child-friendly language in user-facing text.
- Prefer concrete examples over abstract instructions.
- Avoid fear-based failure messaging.
- Minimize cognitive load: one concept per interaction when possible.

## 10) Privacy and Safety
- Do not collect sensitive child personal data unless explicitly required and documented.
- Track only learning-relevant metrics (accuracy, hint usage, mastery progress).
- Keep analytics minimal and explainable.
