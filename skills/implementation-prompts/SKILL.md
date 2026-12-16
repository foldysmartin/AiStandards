---
name: implementation-prompts
description: >-
  Turn a specification into a right-sized implementation blueprint, then output
  a series of markdown-separated prompts for a code-generation LLM to implement
  each step incrementally, either standard or test-first (TDD). Use when the
  user wants an implementation plan, step-by-step build chunks, code-generation
  prompts from a spec, a TDD plan, or red-green-refactor prompts.
disable-model-invocation: true
---

# Implementation Prompts

## Modes

| Mode | Use when |
|------|----------|
| **standard** | The user wants a non-TDD plan; each prompt implements one step. |
| **tdd** | The user wants test-driven steps; each prompt writes failing tests first. |

If the user does not say which mode, ask once (use your question tool if available, otherwise options A and B in prose), then continue.

## Goal

From a solid spec, produce a detailed build blueprint, iteratively right-size the steps for safe incremental progress, then output a sequenced series of prompts a code-generation LLM can run — each prompt building on prior work and wiring things together.

## Workflow

1. Read `<SPEC>` (and check the codebase for existing structure, patterns, and integration points). In **tdd** mode also check existing test patterns.
2. Draft a detailed, step-by-step blueprint for building the project.
3. Break the blueprint into small, iterative chunks that build on each other.
4. Do another round: break those chunks into smaller steps.
5. Review until steps are small enough to implement safely (in **tdd** mode: with strong testing), but big enough to move the project forward. Iterate until the sizing feels right.
6. From that foundation, produce a series of prompts for a code-generation LLM that implements each step (in **tdd** mode: in a test-driven manner).
7. Prioritize best practices and incremental progress (in **tdd** mode: and early testing). Ensure no big jumps in complexity at any stage.
8. Each prompt must build on previous prompts, end by wiring things together, and end with the quality pass. No hanging or orphaned code that isn't integrated into a previous step.
9. Separate each prompt section with markdown. Tag each prompt as text using code fences. Output prompts, but include enough context that each can stand alone in sequence.

## Quality pass

Every generated prompt ends with this pass, run after the tests pass, on the step's changes:

1. If the repository already has coverage or mutation tooling configured (for example coverlet or `dotnet test --collect`, Vitest or Jest coverage, c8 or nyc, Stryker or Stryker.NET), run it scoped to the changed lines and files. Never add tooling; if none is configured, skip this and say so.
2. For each uncovered changed line or surviving mutant, write a test that reaches it through the existing public interface; if no input can reach it, delete it. Never widen visibility, add parameters or add test-only hooks just for coverage. If neither is safe, report it as an open question.
3. Review the change against the code smell rules that apply to its language, fix the smells that make the code harder to read or change, and re-run the tests. Do not use a built-in code review tool.
4. Report coverage before and after for the changed lines.

## Output format

````markdown
# Blueprint
...

# Right-sized steps
1. ...
2. ...

# Implementation prompts

## Prompt 1: <title>
Context: ...
```
<full prompt text for the code-generation LLM>
```

## Prompt 2: <title>
Context: ...
```
<full prompt text for the code-generation LLM>
```
````

In **tdd** mode each prompt should instruct: write failing tests first → implement → refactor → integrate with prior steps → confirm tests pass → quality pass.

## User prompt templates

Paste one of these with the completed spec (or invoke this skill and supply `<SPEC>`):

### Standard mode template

```
NonTDD Plan
Draft a detailed, step-by-step blueprint for building this project. Then, once you have a solid plan, break it down into small, iterative chunks that build on each other. Look at these chunks and then go another round to break it into small steps. review the results and make sure that the steps are small enough to be implemented safely, but big enough to move the project forward. Iterate until you feel that the steps are right sized for this project.

From here you should have the foundation to provide a series of prompts for a code-generation LLM that will implement each step. Prioritize best practices, and incremental progress, ensuring no big jumps in complexity at any stage. Make sure that each prompt builds on the previous prompts, and ends with wiring things together. There should be no hanging or orphaned code that isn't integrated into a previous step.

Make sure and separate each prompt section. Use markdown. Each prompt should be tagged as text using code tags. The goal is to output prompts, but context, etc is important as well.

End each prompt with a quality pass: if the repository has coverage or mutation tooling, cover the changed lines through the public interface or delete code no input can reach, without changing public interfaces for coverage; then review the change against the code smell rules and fix the issues. Do not use a built-in code review tool.

<SPEC>
```

### TDD mode template

```
TDD plan
Draft a detailed, step-by-step blueprint for building this project. Then, once you have a solid plan, break it down into small, iterative chunks that build on each other. Look at these chunks and then go another round to break it into small steps. Review the results and make sure that the steps are small enough to be implemented safely with strong testing, but big enough to move the project forward. Iterate until you feel that the steps are right sized for this project.

From here you should have the foundation to provide a series of prompts for a code-generation LLM that will implement each step in a test-driven manner. Prioritize best practices, incremental progress, and early testing, ensuring no big jumps in complexity at any stage. Make sure that each prompt builds on the previous prompts, and ends with wiring things together. There should be no hanging or orphaned code that isn't integrated into a previous step.

Make sure and separate each prompt section. Use markdown. Each prompt should be tagged as text using code tags. The goal is to output prompts, but context, etc is important as well.

End each prompt with a quality pass: if the repository has coverage or mutation tooling, cover the changed lines through the public interface or delete code no input can reach, without changing public interfaces for coverage; then review the change against the code smell rules and fix the issues. Do not use a built-in code review tool.

<SPEC>
```
