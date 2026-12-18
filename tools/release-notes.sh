#!/usr/bin/env bash
# Print the CHANGELOG.md entry for one version: tools/release-notes.sh 4
set -euo pipefail
cd "$(dirname "$0")/.."
awk -v v="$1" '$0 ~ "^## V"v" " {on=1; next} on && /^## V/ {exit} on' CHANGELOG.md | sed '/./,$!d'
