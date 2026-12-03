#!/usr/bin/env bash
# Renders the status line for each fixture, as Claude Code would (stdin JSON -> one line).
cd "$(dirname "$0")"
for f in tests/fixtures/*.json; do printf '%-28s ' "$f:"; node statusline.js < "$f"; done
