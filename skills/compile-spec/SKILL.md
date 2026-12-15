---
name: compile-spec
description: >-
  Compile brainstorming findings into a comprehensive, developer-ready
  specification covering requirements, architecture, data handling, error
  handling, and a testing plan. Always writes the spec to a markdown file under
  temp/. Use when brainstorming is done, the user asks to compile findings into
  a spec, or wants a handoff document for implementation.
disable-model-invocation: true
---

# Compile Spec

## Goal

Turn completed brainstorming / discovery notes into one comprehensive, developer-ready specification so a developer can begin implementation immediately.

## Workflow

1. Gather all prior findings from the conversation (and any linked docs or code context).
2. Check the source code for existing patterns, constraints, and integration points that should shape the spec.
3. Compile a single cohesive specification — do not re-ask discovery questions unless something critical is genuinely missing.
4. Call out open questions only if they block implementation; otherwise make a clear, documented assumption.
5. **Always write the finished specification to a file under `temp/`** in the workspace root (create `temp/` if it does not exist). Do not only paste the spec in chat.

### Output file

- Path: `temp/<kebab-case-feature-or-topic>-spec.md` (e.g. `temp/user-invite-spec.md`)
- If a name cannot be inferred, use `temp/spec.md`
- Overwrite an existing file with the same name only when updating the same topic in the same conversation; otherwise pick a distinct name
- After writing, tell the user the file path

## Spec structure

Produce markdown covering at least:

- **Summary** — problem, goal, and success criteria
- **Requirements** — functional and non-functional
- **Scope** — in / out
- **Architecture** — choices, components, and how they fit the existing codebase
- **Data handling** — models, persistence, validation, migrations if relevant
- **APIs / contracts** — endpoints, events, payloads (with examples)
- **Error handling** — strategies, user-safe responses, logging
- **Permissions / auth** — if relevant
- **Edge cases**
- **Testing plan** — unit, integration, and acceptance coverage
- **Acceptance criteria**
- **Assumptions & open questions**

## User prompt template

Paste this after brainstorming (or invoke this skill with the findings / prior chat context):

```
Now that we’ve wrapped up the brainstorming process, can you compile our findings into a comprehensive, developer-ready specification? Include all relevant requirements, architecture choices, data handling details, error handling strategies, and a testing plan so a developer can immediately begin implementation.
```
