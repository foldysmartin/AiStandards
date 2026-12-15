#!/usr/bin/env bash
# Smoke test: install, status, uninstall for both tools against a scratch home.
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SCRATCH="$(mktemp -d)"
export AI_STANDARDS_HOST_HOME="$SCRATCH"
trap 'rm -rf "$SCRATCH"' EXIT

expect() { # expect <code> <command...>
  local want="$1"; shift
  "$@" >/dev/null; local got=$?
  if [ "$got" -ne "$want" ]; then echo "FAIL: '$*' exited $got, expected $want" >&2; exit 1; fi
  echo "ok: $* -> $got"
}

expect 2 "$ROOT/ai-standards.sh" status --tools claude,cursor
expect 0 "$ROOT/ai-standards.sh" install --tools claude,cursor
expect 0 "$ROOT/ai-standards.sh" status --tools claude,cursor
expect 0 "$ROOT/ai-standards.sh" update --tools claude,cursor
expect 0 "$ROOT/ai-standards.sh" uninstall --tools claude,cursor
[ -e "$SCRATCH/.claude/skills/iterative-spec/SKILL.md" ] && { echo "FAIL: skills left after uninstall" >&2; exit 1; }
[ -e "$SCRATCH/.claude/CLAUDE.md" ] && { echo "FAIL: CLAUDE.md left after uninstall" >&2; exit 1; }
echo "smoke ok"
