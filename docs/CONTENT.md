# CONTENT.md

## Purpose
Define how math questions, hints, and difficulty should be authored for consistent learning quality.

## Question Families by Operation
- Addition: combine sets, missing addend, number line jumps
- Subtraction: take away, compare difference, missing part
- Multiplication: equal groups, arrays, repeated addition
- Division: sharing equally, grouping, simple remainder interpretation

## Difficulty Tiers
- Tier 1: concrete visuals, small numbers, guided prompts
- Tier 2: mixed visuals/symbols, moderate numbers, less prompting
- Tier 3: symbolic and word problems, mixed operations in context

## Hint Model (3 Tiers)
1. Clue: short nudge toward strategy
2. Visual: model with groups/arrays/number line
3. Steps: explicit step-by-step solve path

Rules:
- Never reveal final answer immediately at hint tier 1.
- Reward retry after hint usage.
- Track hint tier usage for mastery signals.

## Question Authoring Rules
- One primary concept per question.
- Use age-appropriate vocabulary.
- Keep distractors plausible but fair.
- Validate all generated answers with deterministic checks.

## Word Problem Guidance
- Use familiar contexts: snacks, toys, pets, school items.
- Keep sentence structure simple.
- Do not include culturally narrow references requiring background knowledge.

## Data Format Recommendation
Store templates as data with fields such as:
- `operation`
- `difficultyTier`
- `templateText`
- `variables`
- `answerRule`
- `hintTier1`
- `hintTier2`
- `hintTier3`

## Review Checklist
- Is operation alignment clear?
- Is language age-appropriate?
- Are hints helpful and progressive?
- Is answer validation correct?
