#!/bin/sh
# Install the ai-agent-playbook skill.
# Usage: sh install.sh [--project] [--force] [--dir PATH]
#   default        install to ~/.claude/skills/ai-agent-playbook
#   --project      install to ./.claude/skills/ai-agent-playbook
#   --dir PATH     install to PATH/ai-agent-playbook (any agent that reads SKILL.md folders)
#   --force        replace an existing install
set -eu

REPO="https://github.com/gwaghmar/ai-agent-playbook"
NAME="ai-agent-playbook"
BASE="${HOME}/.claude/skills"
FORCE=0

while [ $# -gt 0 ]; do
  case "$1" in
    --project) BASE="$(pwd)/.claude/skills" ;;
    --force) FORCE=1 ;;
    --dir)
      shift
      [ $# -gt 0 ] || { echo "error: --dir needs a path" >&2; exit 2; }
      BASE="$1" ;;
    -h|--help) sed -n '2,8p' "$0"; exit 0 ;;
    *) echo "error: unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done

DEST="${BASE}/${NAME}"

if [ -e "$DEST" ]; then
  if [ "$FORCE" -ne 1 ]; then
    echo "error: $DEST already exists. Re-run with --force to replace it." >&2
    exit 1
  fi
  rm -rf "$DEST"
fi

mkdir -p "$BASE"

# If this script sits inside a checkout of the repo, copy it. Otherwise clone.
SRC="$(cd "$(dirname "$0")" 2>/dev/null && pwd || true)"
if [ -n "$SRC" ] && [ -f "$SRC/SKILL.md" ]; then
  mkdir -p "$DEST"
  for item in SKILL.md references evals assets LICENSE README.md; do
    [ -e "$SRC/$item" ] && cp -R "$SRC/$item" "$DEST/"
  done
  echo "Copied from $SRC"
else
  command -v git >/dev/null 2>&1 || { echo "error: git is required to clone" >&2; exit 1; }
  git clone --depth 1 "$REPO" "$DEST"
  rm -rf "$DEST/.git"
fi

echo
echo "Installed: $DEST"
echo
echo "Next steps:"
echo "  1. Start a new Claude Code session (or your agent of choice)."
echo "  2. Ask: \"Run a quick check on my agent\" or \"Review this agent for safety\"."
echo "  3. Update later by running this script again with --force."
