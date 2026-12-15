---
name: pr-line-comments
description: >-
  Formats code-review findings as copy-pasteable GitHub PR line comments with
  Place-on targets and optional suggestion blocks. Use when the user asks for
  git comments, PR line comments, review comments with suggestions, or to turn
  a review/spec/issues list into GitHub-ready inline comments.
---

# PR Line Comments

Turn review findings into **few, actionable, copy-pasteable** GitHub PR comments.

## Workflow

1. Resolve exact file paths and line numbers from the branch under review (read the files; do not guess).
2. **Merge dependent findings** into one comment (same design change spanning domain/port/handler/infra = one comment). Prefer one primary anchor file; mention the other touchpoints in the body.
3. Skip **doc-only** comments (Swagger/`///`/markdown-only). If docs must change with a code fix, one short bullet inside the code comment is enough — do not emit a separate docs comment.
4. Emit the final set only (no draft formatting experiments). Prefer **fewer high-signal** comments over exhaustive nits.

## Output rules

For each comment, use this exact structure:

```markdown
### <n> — <short actionable title>

**Place on:** `path/to/file.ext` lines **start–end**

````markdown
<comment body for GitHub>
````
```

- **Place on** must include repo-relative path and line range (or a single line). Optionally note “(or PR general)” only for cross-cutting test/coverage asks with no better anchor.
- Outer copy fence is **four backticks** + `markdown` so nested ` ```suggestion ` blocks stay intact.
- Inside the copy body:
  - Lead with **Design:** / **Bug:** / **Test coverage:** when useful.
  - Be directive and concrete; name symbols/APIs to change.
  - Include a GitHub ` ```suggestion ` block when a concrete replacement for the **selected** lines is clear.
  - If the suggestion belongs on a different file than **Place on**, say so explicitly (e.g. “Apply this try-body on `FooHandler` ~L110”) instead of splitting into another comment.
  - Do not nest broken fences; do not wrap the whole response in an extra outer fence.

## Merge heuristics

Merge into one comment when findings share one remediation:

| Merge | Examples |
|-------|----------|
| Domain + entity + callers | Drop a field; update eligibility; remove FK writes |
| Port + infra + handler | Replace a repository method and its only consumer |
| Persist path | Remove special-case `SplitAsync`; extend `UpdateAsync`; change handler calls |
| Parse boundary | New VO + command shape + API `TryTo*` + matcher input |
| Tests | One coverage comment listing required cases |

Do **not** merge unrelated severities/topics just to reduce count.

## Suggestion quality

- Suggestion must be valid for the **Place on** selection (same indentation/context) when possible.
- Incomplete sketches are OK if labeled as sketch and not inside `suggestion`.
- Never invent APIs or line numbers; re-read the file before emitting.

## Anti-patterns

- Separate comments that only say “update the docs”
- One comment per file for the same change set
- Nested ` ```markdown ` inside ` ```markdown ` (breaks rendering) — use four-backtick outer fences
- Dumping the full handoff spec again; comments are the deliverable unless the user asks for both
