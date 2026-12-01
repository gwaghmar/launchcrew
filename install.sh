#!/bin/sh
# Install the launchcrew skills (every folder under skills/).
# Usage: sh install.sh [--host claude|codex|cursor|gemini] [--project] [--force] [--dir PATH]
#   default        install to ~/.claude/skills (host claude)
#   --host NAME    pick the default base dir: claude ~/.claude/skills,
#                  codex ${CODEX_HOME:-~/.codex}/skills, cursor ~/.cursor/skills,
#                  gemini ~/.gemini/skills. Only claude is tested.
#   --project      install to ./.claude/skills
#   --dir PATH     install into PATH (overrides --host and --project)
#   --force        replace skills that already exist (checked per skill)
set -eu

REPO="https://github.com/gwaghmar/launchcrew"
BASE="${HOME}/.claude/skills"
FORCE=0
DIR_ARG=""

while [ $# -gt 0 ]; do
  case "$1" in
    --host)
      shift
      [ $# -gt 0 ] || { echo "error: --host needs a name" >&2; exit 2; }
      case "$1" in
        claude) BASE="${HOME}/.claude/skills" ;;
        codex) BASE="${CODEX_HOME:-${HOME}/.codex}/skills" ;;
        cursor) BASE="${HOME}/.cursor/skills" ;;
        gemini) BASE="${HOME}/.gemini/skills" ;;
        *) echo "error: unknown host: $1 (use claude, codex, cursor or gemini)" >&2; exit 2 ;;
      esac ;;
    --project) BASE="$(pwd)/.claude/skills" ;;
    --force) FORCE=1 ;;
    --dir)
      shift
      [ $# -gt 0 ] || { echo "error: --dir needs a path" >&2; exit 2; }
      DIR_ARG="$1" ;;
    -h|--help)
      cat <<'HELP'
Install the launchcrew skills (every folder under skills/).
Usage: sh install.sh [--host claude|codex|cursor|gemini] [--project] [--force] [--dir PATH]
  default        install to ~/.claude/skills (host claude)
  --host NAME    pick the default base dir: claude ~/.claude/skills,
                 codex ${CODEX_HOME:-~/.codex}/skills, cursor ~/.cursor/skills,
                 gemini ~/.gemini/skills. Only claude is tested.
  --project      install to ./.claude/skills
  --dir PATH     install into PATH (overrides --host and --project)
  --force        replace skills that already exist (checked per skill)
HELP
      exit 0 ;;
    *) echo "error: unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done
[ -z "$DIR_ARG" ] || BASE="$DIR_ARG"

# Find the skills source: a checkout next to this script, else clone to a temp dir.
SRC="$(cd "$(dirname "$0")" 2>/dev/null && pwd || true)"
TMP=""
if [ -n "$SRC" ] && [ -f "$SRC/skills/launchcrew/SKILL.md" ]; then
  SKILLS="$SRC/skills"
  echo "Copying from $SRC"
else
  command -v git >/dev/null 2>&1 || { echo "error: git is required to clone" >&2; exit 1; }
  TMP="$(mktemp -d)"
  trap 'rm -rf "$TMP"' EXIT
  git clone --depth 1 "$REPO" "$TMP/repo"
  SKILLS="$TMP/repo/skills"
fi

# Check for clashes first so a failed run changes nothing.
for d in "$SKILLS"/*/; do
  name="$(basename "$d")"
  if [ -e "$BASE/$name" ] && [ "$FORCE" -ne 1 ]; then
    echo "error: $BASE/$name already exists. Re-run with --force to replace it." >&2
    exit 1
  fi
done

mkdir -p "$BASE"
for d in "$SKILLS"/*/; do
  name="$(basename "$d")"
  rm -rf "${BASE:?}/$name"
  cp -R "${d%/}" "$BASE/$name"
  # launchcrew evals hold expected answers; keep them out of the installed copy
  [ "$name" = "launchcrew" ] && rm -rf "${BASE:?}/$name/evals"
  echo "Installed: $BASE/$name"
done

echo
echo "Next steps:"
echo "  1. Start a new Claude Code session."
echo "  2. Say: /launchcrew"
echo "  3. Update later by running this script again with --force."
