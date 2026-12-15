---
name: iterative-spec
description: >-
  Develop a thorough, developer-ready specification by asking one multiple-choice
  question at a time, checking the codebase before asking, and building on prior
  answers. Use when the user wants to spec an idea, write a handoff spec, do
  iterative discovery, or asks to develop a step-by-step specification.
disable-model-invocation: true
---

# Iterative Spec

## Goal

Produce a detailed specification the user can hand off to a developer. Work iteratively: dig into every relevant detail, one question at a time.

## Workflow

1. Read the user's idea (and any linked context).
2. Before each question, search the source code for the answer.
   - If the code already answers it, state what you found (with a short code citation or example) and move on — do not ask.
   - Only ask when the code cannot settle the decision.
3. Ask **exactly one** question per turn. Use your question tool if available, with the options as choices; otherwise format them as A, B, C, … in prose.
4. Each question must build on the user's previous answers.
5. Pose every question as options **A, B, C, …** (add an "Other / describe" option when useful).
6. Include brief code examples when they clarify the choice (existing patterns, proposed API shapes, data models, etc.).
7. Continue until the idea is fully specified.
8. When discovery is complete, **do not** output the handoff spec yet. Tell the user discovery is done and ask whether they want the final spec now (e.g. yes / keep refining / wait). Only produce the deliverable after they explicitly ask for it.

## Question format

```markdown
**Q<n>. <short topic>**

<one sentence of context, including what you already found in code if relevant>

A. …
B. …
C. …
D. Other — describe what you want
```

## Final deliverable

When the user asks for the handoff spec (after discovery is complete), output a developer-ready spec covering at least:

- Problem / goal
- Scope (in / out)
- Behavior and user flows
- Data model / contracts
- API / integration points (with examples where helpful)
- Edge cases and error handling
- Permissions / auth (if relevant)
- Acceptance criteria
- Open questions (only if truly unresolved)

## User prompt template

Paste this to start a session (or invoke this skill and supply the idea):

```
Ask me one question at a time so we can develop a thorough, step-by-step spec for this idea. Each question should build on my previous answers, and our end goal is to have a detailed specification I can hand off to a developer. Let’s do this iteratively and dig into every relevant detail. Before asking a question, check if the answer can be found in the source code. Remember, only one question at a time. Pose questions as option A, B, C etc. Provide code examples where appropriate. When discovery is complete, ask me before writing the final handoff spec — do not produce it automatically.

Here is the idea:

[PASTE IDEA HERE]
```
