#!/usr/bin/env bash
# Open the project in its dev container with the bot's credentials.
# Usage: open-sandbox.sh [command ...]   (from the project root)
#   no command: open a new VS Code window inside the container (Claude Code extension included)
#   command:    run it in the container's terminal instead, e.g. open-sandbox.sh cursor-agent
set -euo pipefail

readonly SERVICE=stacked-pr-delivery
readonly VSCODE_DATA_DIR="$HOME/.config/stacked-pr-delivery/vscode"

require_tools() {  # require_tools <tool>...
  local tool missing=0
  for tool in secret-tool curl "$@"; do
    command -v "$tool" >/dev/null || { echo "$tool missing (see SETUP step 6)" >&2; missing=1; }
  done
  [ "$missing" -eq 0 ] || exit 1
}

secret_for() {  # secret_for <key> <prompt>
  local value answer
  value="$(secret-tool lookup service "$SERVICE" key "$1" || true)"
  if [ -z "$value" ]; then
    printf '%s (input hidden): ' "$2" >&2
    read -rs value
    printf '\n' >&2
    if [ -z "$value" ]; then
      echo "No value given for $1." >&2
      exit 1
    fi
    read -rp 'Store it in the keyring? [y/N] ' answer
    if [ "$answer" = y ]; then
      printf '%s' "$value" | secret-tool store --label="$SERVICE $1" service "$SERVICE" key "$1"
    fi
  fi
  printf '%s' "$value"
}

json_field() {  # json_field <name> <json>: first string or number value of a top-level field
  grep -o "\"$1\": *\"\{0,1\}[^\",}]*" <<<"$2" | head -n 1 | sed 's/.*: *"\{0,1\}//'
}

bot_identity() {  # bot_identity <token>; prints "<login> <id>"
  local response status body answer
  response="$(curl -sS -w '\n%{http_code}' -H "Authorization: Bearer $1" https://api.github.com/user)"
  status="${response##*$'\n'}"
  body="${response%$'\n'*}"
  if [ "$status" = 401 ]; then
    echo "Bot token invalid or expired - create a new one (SETUP step 2)." >&2
    read -rp 'Remove it from the keyring? [y/N] ' answer
    [ "$answer" != y ] || secret-tool clear service "$SERVICE" key bot-token
    exit 1
  fi
  if [ "$status" != 200 ]; then
    echo "GitHub API returned HTTP $status for the bot token." >&2
    exit 1
  fi
  printf '%s %s' "$(json_field login "$body")" "$(json_field id "$body")"
}

export_sandbox_env() {  # the container's remoteEnv reads these through ${localEnv:...}
  local bot_token claude_token identity login id email
  bot_token="$(secret_for bot-token 'Bot GitHub token')"
  claude_token="$(secret_for claude-token 'Claude Code token (claude setup-token)')"
  identity="$(bot_identity "$bot_token")"
  read -r login id <<<"$identity"
  email="$id+$login@users.noreply.github.com"

  export STACKED_PR_BOT_TOKEN="$bot_token"
  export CLAUDE_CODE_OAUTH_TOKEN="$claude_token"
  export STACKED_PR_BOT_LOGIN="$login"
  export GIT_AUTHOR_NAME="$login" GIT_AUTHOR_EMAIL="$email"
  export GIT_COMMITTER_NAME="$login" GIT_COMMITTER_EMAIL="$email"
  export STACKED_PR_CLAUDE_HISTORY="$(claude_history_dir)"
  unset SSH_AUTH_SOCK
}

claude_history_dir() {  # this project's Claude history on the host, mounted into the container
  local dir
  dir="$HOME/.claude/projects/$(pwd -P | sed 's/[^A-Za-z0-9]/-/g')"
  mkdir -p "$dir"
  printf '%s' "$dir"
}

write_vscode_settings() {  # your host settings, plus: keep host git config and credentials out of the container
  local host_user_dir="$HOME/.config/Code/User" profile_user_dir="$VSCODE_DATA_DIR/User"
  mkdir -p "$profile_user_dir"
  [ ! -f "$host_user_dir/keybindings.json" ] || cp "$host_user_dir/keybindings.json" "$profile_user_dir/"
  python3 - "$host_user_dir/settings.json" "$profile_user_dir/settings.json" <<'PY'
import json, re, sys
source, target = sys.argv[1:]
string_or = lambda tail: re.compile(r'("(?:\\.|[^"\\])*")|' + tail, re.S)
try:
    text = open(source).read()
except FileNotFoundError:
    text = "{}"
text = string_or(r'//[^\n]*|/\*.*?\*/').sub(lambda m: m.group(1) or "", text)
text = string_or(r',(\s*[}\]])').sub(lambda m: m.group(1) or m.group(2), text)
settings = json.loads(text or "{}")
settings["dev.containers.copyGitConfig"] = False
settings["dev.containers.gitCredentialHelperConfigLocation"] = "none"
json.dump(settings, open(target, "w"), indent=2)
PY
}

open_vscode() {
  local folder folder_hex
  folder="$(pwd -P)"
  folder_hex="$(printf '%s' "$folder" | xxd -p | tr -d '\n')"
  write_vscode_settings
  # A separate user-data-dir starts its own VS Code process, so it inherits the
  # exported tokens even when another VS Code window is already running.
  exec code --user-data-dir "$VSCODE_DATA_DIR" --new-window \
    --folder-uri "vscode-remote://dev-container+$folder_hex/workspaces/$(basename "$folder")"
}

run_in_container() {
  env -u SSH_AUTH_SOCK devcontainer up --workspace-folder . >/dev/null
  exec env -u SSH_AUTH_SOCK devcontainer exec --workspace-folder . "$@"
}

main() {
  if [ "$#" -gt 0 ]; then
    require_tools devcontainer
  else
    require_tools code xxd python3
  fi
  export_sandbox_env
  if [ "$#" -gt 0 ]; then
    run_in_container "$@"
  else
    open_vscode
  fi
}

main "$@"
