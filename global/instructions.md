## Code smell rules

Language rules live in `{{RULES_DIR}}`, one file per smell per language:

- `csharp-<smell>{{RULES_EXT}}` — C# (`.cs`)
- `typescript-<smell>{{RULES_EXT}}` — TypeScript and JavaScript (`.ts`, `.tsx`, `.js`, `.jsx`)
- `sql-<smell>{{RULES_EXT}}` — SQL (`.sql`)
- `fsharp-<smell>{{RULES_EXT}}` — F# (`.fs`, `.fsx`, `.fsi`)

Each file has frontmatter with `globs` matching its language, and a short body: the smell,
its signs, and the fix. Filenames and `name:` use the kebab-case smell slug, for example
`csharp-long-method{{RULES_EXT}}`, `typescript-imperative-loops{{RULES_EXT}}`, `sql-duplicated-code{{RULES_EXT}}`.

When writing, reviewing, or refactoring code:

- Read the smells that apply to the language and concern the code in hand, then check the
  change against them. Do not read the whole set for every task.
- Flag a smell only when it makes the code harder to read or change. Do not restructure clean
  code to satisfy a rule.
- When you fix a smell, name the smell in the explanation and say what you changed.
- Exit rules for **Imperative Loops**: prefer a functional or set-based style wherever the
  language supports it. C# and TypeScript have full collection pipelines; F# is
  functional-first, with `List`/`Seq`/`Array` functions and recursion; SQL has no pipeline,
  so the set-based statement (joins, `GROUP BY`, window functions, recursive CTEs) is the
  functional equivalent and cursors or `WHILE` loops are the smell. A loop or cursor is
  justified by real side effects, early exits a pipeline would obscure, or a measured
  performance reason; say which when it is not obvious.
- `Inappropriate Static` is deliberately not covered.

## Git

- Rebase instead of merging: bring a branch up to date with `git rebase <target>` (for example
  `git fetch origin && git rebase origin/main`), never `git merge <target>` into the branch.
  This also applies to stacked branches: rebase the child onto the parent's new tip.
- A rebased branch that is already pushed is pushed with `git push --force-with-lease`, never a
  bare `--force`.
