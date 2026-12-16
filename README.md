# ai-standards

One shared set of skills, code-smell rules and global instructions, installed into **Claude Code** and/or **Cursor** on any computer. The only requirement is **Docker**.

## What it manages

| Source in this repo | Claude Code | Cursor |
|---|---|---|
| `skills/<name>/**` | `~/.claude/skills/<name>/**` | `~/.cursor/skills/<name>/**` |
| `rules/<x>.md` | `~/.claude/rules/<x>.md` | `~/.cursor/rules/<x>.mdc` (same content) |
| `global/instructions.md` | a marked block inside `~/.claude/CLAUDE.md` | `~/.cursor/rules/ai-standards-global.mdc` (always applied) |

Not managed: credentials, history, memory, settings, plugins, MCP config, built-in or synced skills. Files you add yourself to those folders are never touched.

Not installed: `setup/<skill>/**` holds one-time setup guides and templates for a skill (for example `setup/stacked-pr-delivery/SETUP.md`). Read and apply them from this repo.

## Install

Get the repo onto the machine (`git clone` or a zip download), then from its folder:

```bash
./ai-standards.sh install --tools claude,cursor
```

```powershell
.\ai-standards.ps1 install --tools claude,cursor
```

## Commands

```
<wrapper> <command> --tools <claude|cursor|claude,cursor> [--force]

  install     write skills, rules and global instructions for the chosen tools
  update      same as install (idempotent)
  uninstall   remove what was installed for the chosen tools
  status      list each file as: current | outdated | edited | missing | not-installed | untracked-same | untracked-different | stale

Exit codes: 0 ok, 1 error, 2 finished but some files were skipped
            (status: 2 when anything is not "current")
```

`--tools` is required on every command. In a terminal it prompts if omitted; elsewhere it is an error.

## Updating

`update` does not run `git pull`. Update the repo first, then run the command:

```bash
git pull && ./ai-standards.sh update --tools claude,cursor
```

## Local edits and `--force`

The installer records a hash of every file it writes in `~/.ai-standards/manifest.json`.

- A file you edited locally is **skipped and reported** (exit 2). It is not overwritten.
- A file that already exists but was not installed by ai-standards is skipped too, unless it is identical to the repo version (then it is adopted).
- `--force` overwrites or removes those files **after copying the old version** to `~/.ai-standards/backup/<timestamp>/<tool>/<path>`.
- A skill or rule deleted from the repo is removed on the next `update` if unedited; if edited it is kept and reported.

On a machine that already has these files, the first `install` will skip any that differ. Run it once with `--force` to adopt them (backups are kept).

## The CLAUDE.md block

The global instructions live between these markers in `~/.claude/CLAUDE.md`; everything outside is yours and is preserved byte for byte:

```
<!-- ai-standards:begin -->
...
<!-- ai-standards:end -->
```

`uninstall` removes the block, and the file too if nothing else is in it.

## Changing content

The repo is the only place to make changes. Edit files under `skills/`, `rules/` or `global/`, commit, and run `update` on each machine. Skill text must work in both tools: no tool-specific slash commands, and no project-specific names.

## Tests

```bash
docker build -t ai-standards:local .
docker run --rm -v "$PWD:/src:ro" --entrypoint node ai-standards:local --test "/app/test/*.test.mjs"
./scripts/smoke.sh        # bash
.\scripts\smoke.ps1       # PowerShell
```

In Git Bash on Windows prefix the `docker run` with `MSYS_NO_PATHCONV=1` and use `$(cygpath -m "$PWD")` for the mount path.
