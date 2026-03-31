# PRODUCT.md

## Product Goal
Create an engaging story-based math game that improves primary students' mastery of addition, subtraction, multiplication, and division.

Delivery mode: web-based game playable in modern browsers on desktop, tablet, and mobile.

## Audience
- Primary learners (ages ~6-12)
- Parents/teachers as progress observers

## Learning Outcomes
- Build fluency in four operations.
- Increase confidence through guided retries and hints.
- Improve transfer from visual models to symbolic math.

## Scope
In scope:
- Story missions tied directly to operation practice
- Solo play mode (full progression without multiplayer requirement)
- Adaptive difficulty by learner performance
- Rewards (stars, XP, collectibles)
- Progress tracking by operation
- Multiplayer competition within school/class groups
- Ranked tiers for competitive progression

Out of scope (initially):
- Open-ended content authoring tools

## Grade Bands
- Band A: single-digit operations, concrete visuals
- Band B: double-digit operations, carrying/borrowing introduction
- Band C: mixed operations and short word problems

## Success Metrics
- Practice completion rate per session
- Accuracy per operation over time
- Hint dependency trend (should decrease with mastery)
- Return rate for daily/weekly play
- Weekly participation in class/school competitions
- Match completion rate in multiplayer modes

## Non-Negotiables
- Child-safe language and tone
- No shaming for mistakes
- Short sessions (1-3 minute mission segments)
- Mobile/tablet usability

## Feature Pillars
1. Story missions
2. Solo progression mode
3. Question engine
4. Feedback and hints
5. Progression and rewards
6. Multiplayer and ranking
7. Parent/teacher visibility (basic dashboard)

## Solo Mode Model
- Solo mode is always available.
- Learners can complete chapters, quests, and rewards without joining any match queue.
- Solo practice contributes to learning mastery and mission unlocks.
- Ranked points are earned from competitive multiplayer only.
- Solo milestones can grant non-ranked rewards (story badges, cosmetics, chapter keys).

## Multiplayer Competition Model
- Competition boundaries:
  - Class-only competition (default)
  - School-wide competition (optional)
- Modes:
  - Live quiz duel (1v1)
  - Timed class challenge (many players, same question set)
  - Weekly school cup (aggregate points)
- Fair play:
  - Matchmaking by grade band and mastery band
  - Anti-streak protection to avoid repeated mismatch pairs

## Rank System
Rank tiers (lowest to highest):
1. Warrior
2. Master
3. Grandmaster
4. Epic
5. Legend
6. Mythic

Ranking rules (initial):
- Win multiplayer matches to gain rank points.
- Lose or quit to lose small rank points (with floor protection for younger bands).
- Promotion requires crossing point threshold and completing a short promotion challenge.
- Demotion is buffered to prevent frustration (grace zone per rank).

## School and Class Identity
- Players join by school and class code managed by teacher/admin.
- Leaderboards are visible only within configured school/class scopes by default.
- Public global leaderboard is disabled for initial release.

## Release Milestones
1. Core math engine for all four operations
2. Full Chapter 1 (Addition Valley)
3. Solo mode loop with save state and chapter progression
4. Multiplayer class duel and rank points
5. Remaining chapters (subtraction, multiplication, division)
6. School/class leaderboard and basic progress dashboard
