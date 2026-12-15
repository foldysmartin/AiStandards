#!/usr/bin/env bash
# Runs the ai-standards installer in Docker. Only Docker is required on the host.
# Usage: ./ai-standards.sh <install|update|uninstall|status> --tools <claude|cursor|claude,cursor> [--force]
set -u

IMAGE="ai-standards:local"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
HOST_HOME="${AI_STANDARDS_HOST_HOME:-$HOME}"

fail() { echo "error: $1" >&2; exit 1; }

command -v docker >/dev/null 2>&1 || fail "docker not found. Install Docker and try again."
docker info >/dev/null 2>&1 || fail "docker is installed but not running. Start Docker and try again."

mkdir -p "$HOST_HOME/.claude" "$HOST_HOME/.cursor" "$HOST_HOME/.ai-standards"

user_args=()
case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*)
    # Git Bash: keep Docker from rewriting paths, and hand it Windows-style paths.
    export MSYS_NO_PATHCONV=1
    SCRIPT_DIR="$(cygpath -m "$SCRIPT_DIR")"
    HOST_HOME="$(cygpath -m "$HOST_HOME")"
    ;;
  *)
    user_args=(--user "$(id -u):$(id -g)")
    ;;
esac

tty_args=()
if [ -t 0 ] && [ -t 1 ]; then tty_args=(-it); fi

docker build -q -t "$IMAGE" "$SCRIPT_DIR" >/dev/null || fail "docker build failed."

exec docker run --rm "${tty_args[@]}" "${user_args[@]}" \
  -v "$SCRIPT_DIR:/src:ro" \
  -v "$HOST_HOME/.claude:/home/.claude" \
  -v "$HOST_HOME/.cursor:/home/.cursor" \
  -v "$HOST_HOME/.ai-standards:/home/.ai-standards" \
  "$IMAGE" "$@"
