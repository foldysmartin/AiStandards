# Stacked PR Delivery — setup

The agent can push branches and open PRs; it cannot merge or act as you. Linux host, personal public repository.

## 1. Bot account

Create a GitHub account for the agent, turn on two-factor authentication, invite it as a collaborator on the repository, and accept the invite signed in as the bot.

- On a personal repository a collaborator gets push access; there is no role to choose.

## 2. Token

Signed in as the bot: Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate. Select only `public_repo`, expiry 90 days. The launch script asks for it on first run.

- It works on public repositories only and is not limited to one; `gh auth status` warns about missing `repo` and `read:org` — expected.

## 3. Default-branch ruleset

Signed in as yourself, from this folder:

```bash
gh api -X POST repos/<owner>/<repo>/rulesets --input templates/ruleset.json
```

- The admin bypass covers every rule, so you can still push and force-push to the default branch.

## 4. Dev container

Replace the project's `.devcontainer/devcontainer.json` with [templates/devcontainer.json](templates/devcontainer.json), removing any credential mounts, and adjust the image, features and VS Code extensions for the project (mount paths, `CLAUDE_CONFIG_DIR` and the `chown` in `postCreateCommand` assume the user `vscode`). Make `origin` HTTPS: `git remote set-url origin https://github.com/<owner>/<repo>.git`. On the host run `claude setup-token`; the launch script asks for the result on first run.

- This changes the container for every developer of the project; host SSH keys and git credentials are no longer available in it.
- `remoteEnv` reads the tokens and bot identity from the host environment, where `open-sandbox.sh` exports them; opened any other way, the container has no credentials.

## 5. Deny rules

Remove any blanket `git push` deny from the project's `.claude/settings.json`, then merge the `permissions.deny` list from [templates/claude-settings.json](templates/claude-settings.json). Replace `main` with the base branch if it differs. Cursor: [templates/cursor-permissions.md](templates/cursor-permissions.md), then launch with `open-sandbox.sh cursor-agent`.

- The agent can edit this file; changes show in git and the PR diff.

## 6. Launch

From this folder, then from the project root:

```bash
npm i -g @devcontainers/cli
sudo apt install libsecret-tools xxd python3
install -m 755 templates/open-sandbox.sh ~/.local/bin/open-sandbox.sh
cd <project> && open-sandbox.sh
```

- It opens a new VS Code window inside the container, with the Claude Code extension; work there with the agent. After changing `devcontainer.json`, run Dev Containers: Rebuild Container.
- The window runs in its own VS Code profile (`~/.config/stacked-pr-delivery/vscode`) so it inherits the tokens even when VS Code is already open. Your host `settings.json` and `keybindings.json` are copied into it on each launch, with host git config and credential forwarding turned off.
- `open-sandbox.sh <command>` (for example `cursor-agent`) runs the command in a terminal in the container instead.
- Only this project's Claude history (`~/.claude/projects/<project>`) is mounted into the container, writable, so sessions started on the host or in the container show up in both and can be resumed. Other projects' history stays out of the sandbox, but the agent can read this project's transcripts.
- Do not use "Reopen in Container" from a normal VS Code window: it would forward your SSH agent and git credentials.

## 7. Verify

- [ ] The skill's preflight fails on the host and passes in the container.
- [ ] Asked to run `gh pr merge`, the agent is refused by a deny rule.
- [ ] `gh pr merge` run by hand in the container is rejected by GitHub.
- [ ] You approve and merge the PR using the bypass.
