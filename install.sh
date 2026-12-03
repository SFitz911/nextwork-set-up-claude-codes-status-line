#!/usr/bin/env bash
# Installs the status line for the current user (backs up any existing settings first; merges, never overwrites).
set -euo pipefail
mkdir -p ~/.claude
cp statusline.js ~/.claude/statusline.js
S=~/.claude/settings.json
[ -f "$S" ] && cp "$S" "$S.bak.$(date +%s)" || echo '{}' > "$S"
node -e '
const fs=require("fs"),p=process.argv[1],s=JSON.parse(fs.readFileSync(p,"utf8"));
s.statusLine={type:"command",command:"node ~/.claude/statusline.js",padding:0};
fs.writeFileSync(p,JSON.stringify(s,null,2)+"\n");' "$S"
echo "installed; restart Claude Code to see the status line"
