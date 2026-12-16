---
name: stacked-pr-delivery
description: >-
  Deliver a spec or implementation-prompts output as stacked GitHub pull
  requests, built in parallel by subagents in git worktrees, under a bot
  identity that can only open PRs. On "sync", rebase the stack after merges and
  fix review comments and failing CI. Use when the user wants stacked PRs,
  parallel PR delivery, or to sync a PR stack.
disable-model-invocation: false
---

# Stacked PR Delivery

## Goal

Turn a plan into a stack of small, reviewable pull requests. Each PR is based on the PR it depends on, independent PRs are built at the same time, and the stack is kept current by rebasing as PRs merge. The agent can open PRs but never merge them: that is enforced by GitHub and the sandbox, set up once with the setup guide `setup/stacked-pr-delivery/SETUP.md` in the ai-standards repository (it is not installed with this skill).

## Input

A path to a spec, or to the output of the implementation-prompts skill. When it is implementation-prompts output, use its mode (standard or tdd) and do not ask again. Do no discovery: if the input cannot be planned, say what is missing and stop.

## Base branch

`<base>` is the repository default branch. Resolve it with `git symbolic-ref --short refs/remotes/origin/HEAD` (prints `origin/<base>`); if that fails, use `main`, then `master`. Use the user's choice if they name a different base.

## Workflow

1. **Preflight** — always first.
2. **Plan** — then stop for approval.
3. **Run** — after approval, every wave without pausing.
4. **Sync** — only when the user says "sync".

### 1. Preflight

Run every check. On any failure, stop before planning, list the failed checks and the step of the setup guide that fixes each.

| Check | How | Fails when |
|-------|-----|------------|
| In the sandbox | `echo "$STACKED_PR_SANDBOX"` | not `1` |
| Bot identity | `gh api user --jq .login` | differs from `$STACKED_PR_BOT_LOGIN`, or either is empty |
| No forwarded SSH agent | `echo "$SSH_AUTH_SOCK"`; `ls /tmp/vscode-ssh-auth*.sock /tmp/ssh-*/agent.* 2>/dev/null` | the variable is set or any socket exists |
| No private keys | `grep -l "PRIVATE KEY" ~/.ssh/* 2>/dev/null`; `ls ~/.git-credentials` | any match or the file exists; `known_hosts` and `config` alone pass |
| Only the gh credential helper | `git config --show-origin --get-all credential.helper` | any helper other than `gh auth git-credential` |
| gh uses the bot token | `gh auth status` | logged in by anything other than `GH_TOKEN`; scope warnings are not failures |
| Bot is not admin | `gh api repos/{owner}/{repo} --jq .permissions.admin` | `true` |
| Base is protected | `gh api repos/{owner}/{repo}/rules/branches/<base>` | no `pull_request` rule |
| Clean tree | `git status --porcelain` | output is not empty |

### 2. Plan

1. Read the input and the codebase structure.
2. Map prompts (or spec steps) to PRs. Group small consecutive prompts into one PR; split a step too large to review.
3. Build the dependency graph. A PR's **parent** is the PR it builds on, or the base branch.
4. Group PRs with no dependency on each other into **waves**.
5. A PR that needs two unmerged PRs is planned on one of them and marked "waits for PR-n merge"; it starts once the other is merged into the base.
6. Write the **stack plan** to `temp/<feature>-stack.md`. It is the only record of the stack. If `temp/` and `.worktrees/` are not already ignored, add them to `.git/info/exclude`.
7. Present the plan and **stop for approval**.

Stack plan format:

```markdown
# Stack: <feature>
Base: <base>
Source: <input path> (mode: standard | tdd)
Approved: <date>

## Todo
- [ ] Wave 1: PR-1, PR-2
- [ ] Wave 2: PR-3

## PRs
| Id   | Prompts | Branch                      | Parent                      | Parent tip | PR  | Status  |
|------|---------|-----------------------------|-----------------------------|------------|-----|---------|
| PR-1 | 1       | user-invite/01-invite-model | <base>                      | a1b2c3d    | #41 | open    |
| PR-3 | 3, 4    | user-invite/03-invite-api   | user-invite/01-invite-model | e4f5a6b    | #43 | open    |
```

`Parent tip` is the commit of the parent branch the PR was last based on. Sync needs it to rebase after the parent is squash- or rebase-merged; update it after every rebase. `Status` is one of `planned`, `open`, `merged`, `closed`, `blocked`.

### 3. Run

The user's approval of the plan covers every wave. Run each wave as soon as its parents have branches; later waves build on unmerged PRs and never wait for GitHub review or merge. This overrides any "stop after each step" instruction for this skill only. Stop only when preflight fails, a blocker cannot be resolved, or the plan is done.

For each PR:

1. `git worktree add .worktrees/<branch> -b <branch> <parent>`
2. Give one subagent the [subagent prompt](#subagent-prompt). PRs in a wave run in parallel; if the tool has no subagents, run them one at a time in their worktrees.
3. Record the PR number, parent tip and status in the stack plan.

A PR that cannot be finished is marked `blocked`; its descendants are skipped, the rest of the graph continues.

End with a report:

| Id | PR | Branch | Base | Status | Open questions |
|----|----|--------|------|--------|----------------|

#### Quality pass

Run after the tests pass, on the PR's diff against its parent:

1. If the repository already has coverage or mutation tooling configured (for example coverlet or `dotnet test --collect`, Vitest or Jest coverage, c8 or nyc, Stryker or Stryker.NET), run it scoped to the changed lines and files. Never add tooling; if none is configured, skip this and say so in the PR body.
2. For each uncovered changed line or surviving mutant, write a test that reaches it through the existing public interface; if no input can reach it, delete it. Never widen visibility, add parameters or add test-only hooks just for coverage. If neither is safe, add it to Questions for reviewer.
3. Review the diff against the code smell rules that apply to its language, fix the smells that make the code harder to read or change, and re-run the tests. Do not use a built-in code review tool.
4. Report coverage before and after for the changed lines in the PR body.

#### Subagent prompt

```
You implement one pull request of a stack. Work only in <worktree>; do not touch other worktrees.

Branch: <branch>   Parent: <parent>   Mode: <standard | tdd>

Implement:
<implementation prompt(s) for this PR, verbatim>

Steps:
1. Implement (tdd: failing tests first). Run the tests until they pass.
2. Quality pass:
<quality pass text>
3. Commit on <branch>.
4. git push -u origin <branch>
5. gh pr create --base <parent> --head <branch> --title "<title>" --body-file <body file>
   using the PR body template below.

When you cannot settle something from the spec or the code, implement the most reasonable choice
and add it to Questions for reviewer. Never guess silently.

Never: merge or close a PR, push to <base>, use git push --force (only --force-with-lease),
delete branches, edit .github/workflows, change repository settings, use a built-in code review
tool.

Return: PR URL, test command and result, coverage before → after, list of questions.

PR body template:
<PR body template>
```

#### PR body

```markdown
## Summary
<what and why, 2–4 lines>

**Implements:** prompt(s) <n> of <source>
**Stacked on:** #<parent PR> (or <base>)

## Tests
<commands run and result>

## Coverage
<before → after on changed lines; surviving mutants; or "no coverage tooling configured">

## Questions for reviewer
- <question> — implemented: <assumption>
```

### 4. Sync

Runs only when the user says "sync" or invokes the skill again with the stack plan. Never poll GitHub. If the stack plan is missing, stop and ask for its path.

`git fetch origin`, then walk the PRs in plan order. For each PR, handle in this order:

1. **Parent merged.** Rebase onto the base, using the recorded parent tip:

   ```bash
   git rebase --onto origin/<base> <parent tip> <branch>
   # resolve conflicts, run tests and the quality pass
   git push --force-with-lease
   gh pr edit <n> --base <base>
   ```

   Resolve every conflict. List resolutions you are unsure of under Questions for reviewer and in a PR comment. Update parent and parent tip in the stack plan. Then rebase each child onto this PR's new tip with `git rebase --onto <branch> <child's recorded parent tip> <child branch>`, push it with `--force-with-lease`, and update its parent tip.
2. **Review threads.** For each unresolved thread, a subagent fixes it in the PR's worktree, pushes, and replies in the thread naming the commit; then rebase the PRs stacked above. If a comment is unclear, reply with a question and change nothing.
3. **Failing checks.** A subagent fixes the failure in the PR's worktree and pushes. A flaky or infrastructure failure gets a PR comment with the job and reason, not a code change.

End with the report table.

GitHub commands, all as the bot over HTTPS:

| Purpose | Command |
|---------|---------|
| PR state | `gh pr view <n> --json state,mergedAt,baseRefName,headRefOid,statusCheckRollup` |
| Retarget | `gh pr edit <n> --base <parent>` |
| Review threads | `gh api graphql` with `pullRequest { reviewThreads(first: 100) { nodes { id isResolved comments(first: 20) { nodes { body path line } } } } }` |
| Reply to a thread | `gh api graphql` with mutation `addPullRequestReviewThreadReply(input: {pullRequestReviewThreadId: <id>, body: <text>})` |
| PR comment | `gh pr comment <n> --body-file <file>` |
| Failed CI log | `gh run view <run id> --log-failed` |

## Error handling

| Situation | Behaviour |
|-----------|-----------|
| Preflight fails | Stop before planning; list failed checks and the setup guide step for each. |
| Stack plan missing on sync | Stop and ask for its path; do not rebuild it from GitHub. |
| A PR cannot be finished | Mark it `blocked`, skip its descendants, continue the rest, report it. |
| Tests fail after the quality pass | Fix or revert the quality-pass change; never push failing tests. |
| `--force-with-lease` rejected | Someone else pushed: fetch, rebase onto the remote branch, retry once, else mark `blocked`. |
| Push rejected for a workflow file | Expected: the bot has no Workflows permission. Drop that change and add a question to the PR. |
| PR closed without merge | Mark it `closed`; report its descendants as needing the user's decision; do not touch them. |

## Edge cases

- Parent squash- or rebase-merged: `--onto` with the recorded parent tip replays only the child's commits.
- A human pushed to a stack branch: `--force-with-lease` refuses; rebase onto their commits.
- Parent merged and new review comments on the child: rebase first, then fix the comments.
- Coverage tooling configured but broken: report it in the PR; do not repair the tooling.
- Uncovered code that is part of a public interface: never change or delete it; add a question.

## Never

- Merge or close a PR, or push to `<base>`.
- `git push --force`; only `--force-with-lease`.
- Delete branches outside the stack, edit `.github/workflows`, or change repository settings.
- Use a built-in code review tool.

## User prompt template

Paste this with the input path (or invoke this skill and supply it):

```
Deliver this as stacked pull requests. Run the preflight, then plan the PRs: map the
steps to small PRs, build the dependency graph, group independent PRs into waves, write the stack
plan to temp/<feature>-stack.md and wait for my approval. After I approve, run every wave without
pausing: one subagent per PR in its own git worktree, each implementing, testing, running the
quality pass (coverage or mutation if configured, then the code smell rules; no built-in code
review tool), pushing and opening a PR against its parent. Put anything you cannot decide under
"Questions for reviewer" in the PR. Never merge. When I say "sync", rebase PRs whose parents
merged, fix my review comments and failing CI, and reply in each thread.

<INPUT PATH>
```
