#!/usr/bin/env sh
# POSIX wrapper for B9 public showcase verification (delegates to PowerShell when available).
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_ROOT=$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)
PS1="$SCRIPT_DIR/verify-public-showcase.ps1"

if [ ! -f "$PS1" ]; then
  echo "verify-public-showcase.sh: missing $PS1" >&2
  exit 1
fi

if command -v pwsh >/dev/null 2>&1; then
  exec pwsh -NoProfile -ExecutionPolicy Bypass -File "$PS1" "$@"
fi

if command -v powershell >/dev/null 2>&1; then
  exec powershell -NoProfile -ExecutionPolicy Bypass -File "$PS1" "$@"
fi

echo "verify-public-showcase.sh: PowerShell (pwsh/powershell) not found." >&2
echo "Install PowerShell or run from Windows:" >&2
echo "  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify-public-showcase.ps1" >&2
exit 1